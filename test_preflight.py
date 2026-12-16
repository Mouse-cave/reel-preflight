"""Run with python3 -m unittest -v. Integration tests use local FFmpeg."""
import contextlib
from fractions import Fraction
from io import StringIO
import json
import os
from pathlib import Path
import struct
import subprocess
from tempfile import TemporaryDirectory
from types import SimpleNamespace
import unittest

from preflight import DEFAULT_MAX_BYTES, HERE, Rejected, inspect, inspect_boxes, main, read_audio, read_track


def box(code, body=b""):
    return struct.pack(">I4s", 8 + len(body), code) + body


class ContainerTests(unittest.TestCase):
    def test_extended_and_open_ended_boxes(self):
        inspect_boxes(box(b"ftyp") + struct.pack(">I4sQ", 1, b"moov", 16) +
                      struct.pack(">I4s", 0, b"mdat") + b"data")

    def test_atom_name_inside_payload_is_not_an_index(self):
        with self.assertRaisesRegex(Rejected, "faststart"):
            inspect_boxes(box(b"ftyp") + box(b"free", b"moov") + box(b"mdat") + box(b"moov"))

    def test_corrupt_atom_lengths(self):
        for suffix in [b"foo", struct.pack(">I4s", 3, b"mdat"), struct.pack(">I4s", 1, b"mdat"),
                       struct.pack(">I4sQ", 1, b"mdat", 2**56)]:
            with self.subTest(suffix=suffix), self.assertRaises(Rejected):
                inspect_boxes(box(b"ftyp") + box(b"moov") + suffix)

    def test_no_fragmented_movie(self):
        with self.assertRaisesRegex(Rejected, "fragmented"):
            inspect_boxes(box(b"ftyp") + box(b"moov") + box(b"moof") + box(b"mdat"))


class TimingTests(unittest.TestCase):
    pic = ("#tb 0: 1/30000\n#dimensions 0: 1280x720\n#sar 0: 1/1\n"
           "0, 0, 0, 1001, 40, 1\n0, 1001, 1001, 1001, 40, 2\n")
    sound = ("#tb 1: 1/48000\n#sample_rate 1: 48000\n#channel_layout_name 1: stereo\n"
             "1, 0, 0, 1024, 40, 1\n1, 1024, 1024, 512, 40, 2\n")
    summary = "  I: -18.7 LUFS\n  Peak: -3.1 dBFS\n"

    def test_ntsc_fraction(self):
        self.assertEqual(read_track(self.pic, Fraction(30000, 1001), "1280x720"), 2)

    def test_off_by_one_tick(self):
        text = self.pic.replace("0, 1001, 1001,", "0, 1001, 1002,")
        with self.assertRaisesRegex(Rejected, "timestamp"):
            read_track(text, Fraction(30000, 1001), "1280x720")

    def test_audio_gap_or_overlap(self):
        self.assertEqual(read_audio(self.sound, self.summary), (1536, -18.7, -3.1))
        for n in [1023, 1025]:
            changed = self.sound.replace("1, 1024, 1024,", f"1, 1024, {n},")
            with self.subTest(pts=n), self.assertRaisesRegex(Rejected, "audio gap or overlap"):
                read_audio(changed, self.summary)


class IntegrationTests(unittest.TestCase):
    def invoke(self, *args):
        with contextlib.redirect_stdout(StringIO()) as stream:
            code = main(["--json", *map(str, args)])
        return code, json.loads(stream.getvalue())

    def test_all_approved_copies(self):
        rc, items = self.invoke()
        self.assertEqual(rc, 0, items)
        self.assertEqual([item["frames"] for item in items], [264, 246, 480, 96, 1152, 384, 240, 432, 1200, 360, 360])

    def test_manifest_dimensions_and_explicit_override(self):
        source = HERE / "dist/media/fossil-turn.mp4"
        ref = dict(json.loads((HERE / "samples.json").read_text())[source.name], size="720x1280")
        opts = SimpleNamespace(max_bytes=None, fps=Fraction(24), size=None)
        with self.assertRaisesRegex(Rejected, "unexpected video dimensions"):
            inspect(source, opts, ref)
        opts.size = "1280x720"
        self.assertEqual(inspect(source, opts, ref)["size"], "1280x720")
        opts.size = None
        for bad in ["", "0x720", "1280X720", 720, None, True]:
            ref["size"] = bad
            with self.subTest(bad=bad), self.assertRaisesRegex(Rejected, "invalid expected width"):
                inspect(source, opts, ref)
        self.assertEqual(self.invoke(source, "--size", "720x1280")[0], 1)

    def test_bad_input_does_not_hide_a_good_file(self):
        clip = HERE / "dist/media/fossil-turn.mp4"
        with TemporaryDirectory() as tmp:
            other = Path(tmp) / "bad.mp4"
            other.write_bytes(clip.read_bytes()[:-77])
            rc, rows = self.invoke(other, clip, "--frames", 96)
            self.assertEqual(rc, 1)
            self.assertEqual([x["passed"] for x in rows], [False, True])
            self.assertNotIn(str(tmp), json.dumps(rows))

    def test_real_exports_with_a_gap_wrong_rate_and_short_audio(self):
        source = HERE / "dist/media/fossil-turn.mp4"
        with TemporaryDirectory() as tmp:
            clips = []
            for key, args in [
                ("missing", ["-vf", "select=not(eq(n\\,30))"]),
                ("rate", ["-vf", "fps=25"]),
                ("audio", ["-af", "atrim=duration=3.5"]),
            ]:
                path = Path(tmp) / (key + ".mp4")
                clips.append(path)
                subprocess.run([os.getenv("FFMPEG", "ffmpeg"), "-nostdin", "-v", "error", "-threads", "2",
                                "-i", str(source), *args, "-c:v", "libx264", "-preset", "ultrafast",
                                "-threads:v", "2", "-fps_mode", "passthrough", "-crf", "29", "-c:a", "aac",
                                "-movflags", "+faststart", str(path)], check=True, timeout=45)
            rc, rows = self.invoke("--max-bytes", 12000000, *clips)
            self.assertEqual(rc, 1)
            for item, pattern in zip(rows, ["timestamp|duration", "duration", "audio and picture"]):
                self.assertRegex(item["error"], pattern)

    def test_changed_length_and_byte_limit(self):
        clip = HERE / "dist/media/fossil-turn.mp4"
        for args in [("--frames", 95), ("--max-bytes", 200)]:
            self.assertEqual(self.invoke(clip, *args)[0], 1)

    def test_override_applies_to_every_sample(self):
        rc, rows = self.invoke("--max-bytes", 3000)
        self.assertEqual(rc, 1)
        self.assertTrue(rows)
        for row in rows:
            self.assertEqual(row["error"], "file exceeds 3000 bytes")

    def test_manifest_limit_is_local_to_one_copy(self):
        opts = SimpleNamespace(max_bytes=None)
        with TemporaryDirectory() as tmp:
            path = Path(tmp) / "oversize.mp4"
            with path.open("wb") as handle:
                handle.truncate(DEFAULT_MAX_BYTES + 1)
            # A larger per-film budget gets as far as container checks.
            with self.assertRaises(Rejected) as bad_box:
                inspect(path, opts, {"max_bytes": DEFAULT_MAX_BYTES + 1})
            self.assertNotIn("file exceeds", str(bad_box.exception))
            for ref in (None, {"frames": 1}):
                with self.assertRaisesRegex(Rejected, f"file exceeds {DEFAULT_MAX_BYTES} bytes"):
                    inspect(path, opts, ref)
            for value in (0, -1, 2.5, "4000000", True, None):
                with self.subTest(value=value), self.assertRaisesRegex(Rejected, "invalid byte limit"):
                    inspect(path, opts, {"max_bytes": value})


if __name__ == "__main__":
    unittest.main()
