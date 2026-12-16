"""Verify local MP4 review copies with Python 3.9+ and FFmpeg 7.x. No uploads."""
import argparse
from fractions import Fraction
import hashlib
import json
import os
from pathlib import Path
import re
import struct
import subprocess
import sys


HERE = Path(__file__).resolve().parent
DEFAULT_MAX_BYTES = 4_000_000
DEFAULT_SIZE = "1280x720"


class Rejected(ValueError):
    """A file does not meet the delivery profile."""


def require(condition, error):
    if not condition:
        raise Rejected(error)


def inspect_boxes(data):
    """Walk just the ISO BMFF top-level boxes, including large and open-ended sizes."""
    start = 0
    boxes = []
    while start < len(data):
        remaining = len(data) - start
        require(remaining >= 8, "truncated MP4 box")
        size, name = struct.unpack_from(">I4s", data, start)
        header = 8
        if size == 1:
            require(remaining >= 16, "truncated extended MP4 box")
            size, = struct.unpack_from(">Q", data, start + 8)
            header = 16
        elif size == 0:
            size = remaining
        require(header <= size <= remaining, "invalid MP4 box length")
        boxes.append(name)
        start += size
    require(boxes[:1] == [b"ftyp"], "missing leading ftyp box")
    require(boxes.count(b"moov") == 1 and b"mdat" in boxes, "missing or invalid MP4 index")
    require(boxes.index(b"moov") < boxes.index(b"mdat"), "use -movflags +faststart")
    require(b"moof" not in boxes, "use a non-fragmented delivery file")


def track_info(table, field):
    values = re.findall(r"^#" + re.escape(field) + r": (.+)$", table, re.M)
    require(len(values) == 1, f"expected one {field} header")
    return values[0]


def packets(table, stream):
    # Use the machine-readable muxer output. Audio and video log messages on
    # stderr can be interleaved in a concurrent decode.
    for line in table.splitlines():
        if line.startswith(stream + ","):
            fields = line.split(",")
            require(len(fields) >= 6, "truncated framehash row")
            yield int(fields[2]), int(fields[3])


def read_track(table, fps, size):
    base = Fraction(track_info(table, "tb 0"))
    require(base > 0 and track_info(table, "dimensions 0") == size, "unexpected video dimensions")
    require(track_info(table, "sar 0") == "1/1", "expected square pixels")
    count = 0
    for pts, duration in packets(table, "0"):
        require(pts * base == count / fps, f"timestamp mismatch at frame {count}")
        require(duration * base == 1 / fps, f"duration mismatch at frame {count}")
        count += 1
    require(count, "no video frames found")
    return count


def read_audio(table, log):
    require(track_info(table, "tb 1") == "1/48000" and
            track_info(table, "sample_rate 1") == "48000" and
            track_info(table, "channel_layout_name 1") == "stereo", "expected 48 kHz stereo")
    samples = 0
    for pts, count in packets(table, "1"):
        require(count > 0 and pts == samples, f"audio gap or overlap at sample {samples}")
        samples += count
    require(samples, "no decoded audio")
    overall = re.findall(r"^\s*I:\s*(-?[\d.]+) LUFS", log, re.M)
    peak = re.findall(r"^\s*Peak:\s*(-?[\d.]+) dBFS", log, re.M)
    require(overall and peak, "missing EBU R128 summary")
    return samples, float(overall[-1]), float(peak[-1])


def decode(path):
    command = [
        os.getenv("FFMPEG", "ffmpeg"), "-nostdin", "-nostats", "-hide_banner", "-xerror",
        "-threads", "2", "-filter_threads", "1", "-protocol_whitelist", "file",
        "-f", "mov", "-i", str(path.resolve()), "-map", "0:v:0", "-map", "0:a:0",
        "-fps_mode", "passthrough", "-enc_time_base:v", "demux", "-c:v", "rawvideo",
        "-threads:v", "1", "-c:a", "pcm_s16le", "-f", "framehash", "-hash", "adler32", "pipe:1",
        "-map", "0:a:0", "-af", "ebur128=peak=true", "-f", "null", "-",
    ]
    proc = subprocess.run(command, stdout=subprocess.PIPE, stderr=subprocess.PIPE,
                          encoding="utf-8", errors="replace", timeout=80)
    require(proc.returncode == 0, "decoding failed, check the file and FFmpeg build")
    header = proc.stderr.split("Stream mapping:", 1)[0]
    streams = re.findall(r"^\s*Stream #0:\d+.*?: (Video|Audio|Data|Subtitle|Attachment): (\w+)",
                         header, re.M)
    require(sorted(streams) == [("Audio", "aac"), ("Video", "h264")], "expected just H.264 and AAC")
    require(re.search(r"Video: h264.*? yuv420p\([^)]*progressive", header), "expected progressive yuv420p")
    return proc.stdout, proc.stderr


def inspect(path, options, reference=None):
    require(path.is_file() and path.suffix.lower() == ".mp4", "expected a local MP4")
    size = path.stat().st_size
    limit = options.max_bytes
    if limit is None:
        limit = (reference or {}).get("max_bytes", DEFAULT_MAX_BYTES)
    require(type(limit) is int and limit > 0, "invalid byte limit")
    require(size <= limit, f"file exceeds {limit} bytes")
    data = path.read_bytes()
    inspect_boxes(data)
    digest = hashlib.sha256(data).hexdigest()
    if reference:
        require(digest == reference["sha256"], "SHA-256 differs from approved copy")
    dimensions = options.size
    if dimensions is None:
        dimensions = (reference or {}).get("size", DEFAULT_SIZE)
    require(isinstance(dimensions, str) and re.fullmatch(r"[1-9]\d*x[1-9]\d*", dimensions),
            "invalid expected width and height")
    table, log = decode(path)
    frames = read_track(table, options.fps, dimensions)
    duration = frames / options.fps
    samples, lufs, peak = read_audio(table, log)
    # Decoders may retain the tail of the last 1024-sample AAC-LC packet.
    delta = samples - duration * 48000
    require(abs(delta) <= 1024, "audio and picture differ by more than one AAC packet")
    require(-23 <= lufs <= -15, "integrated loudness outside -23 to -15 LUFS")
    require(peak <= -1, "true peak above -1 dBTP")
    expected = reference["frames"] if reference else options.frames
    if expected is not None:
        require(frames == expected, f"expected {expected} frames, got {frames}")
    return dict(file=path.name, passed=True, size=dimensions, fps=str(options.fps),
                frames=frames, seconds=round(float(duration), 6), bytes=size, sha256=digest,
                audio_delta_samples=round(float(delta), 2), lufs=lufs, peak_dbtp=peak)


def main(argv=None):
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("files", type=Path, nargs="*", help="Omit to verify the bundled portfolio")
    args.add_argument("--fps", default=Fraction(24), type=Fraction, help="24 or a ratio like 30000/1001")
    args.add_argument("--size", help="Override each file's dimensions (default 1280x720 or manifest entry)")
    args.add_argument("--frames", type=int, help="Expected frame count for each supplied file")
    args.add_argument("--max-bytes", type=int, help="Override each file's limit (default 4000000 or manifest entry)")
    args.add_argument("--json", action="store_true")
    options = args.parse_args(argv)
    if options.fps <= 0 or any(x is not None and x <= 0 for x in (options.max_bytes, options.frames)):
        args.error("use positive values")
    if options.files:
        jobs = [(path, None) for path in options.files]
    else:
        if options.frames is not None:
            args.error("--frames needs one or more files")
        samples = json.loads((HERE / "samples.json").read_text(encoding="utf-8"))
        jobs = [(HERE / "dist" / "media" / name, spec) for name, spec in samples.items()]
        if not jobs or any(p.parent != HERE / "dist" / "media" for p, _ in jobs):
            args.error("invalid sample manifest")
    results = []
    for path, reference in jobs:
        try:
            result = inspect(path, options, reference)
        except FileNotFoundError:
            result = dict(file=path.name, passed=False, error="FFmpeg executable or input is unavailable")
        except (OSError, subprocess.TimeoutExpired, ValueError, ZeroDivisionError) as exc:
            result = dict(file=path.name, passed=False,
                          error=str(exc) if isinstance(exc, Rejected) else type(exc).__name__)
        results.append(result)
    if options.json:
        print(json.dumps(results, indent=2))
    else:
        for r in results:
            if r["passed"]:
                print(f"OK    {r['file']}   {r['frames']} frames   {r['seconds']} s   "
                      f"{r['lufs']} LUFS   {r['peak_dbtp']} dBTP")
            else:
                print(f"FAIL  {r['file']}   {r['error']}")
    return int(any(not x["passed"] for x in results))


if __name__ == "__main__":
    sys.exit(main())
