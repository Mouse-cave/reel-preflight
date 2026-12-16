'use strict';

const items = [
  {
    id:'ticket-048', frames:264, lufs:'−17.2', peak:'−3.1',
    en:{
      title:'The Midnight Clerk',
      story:'Ticket 048 is ready. Please arrive yesterday.',
      notes:'A service bell wakes the lion. Watch the last digit turn, then listen for three short feeds as the rollers push the slip past its teeth. At 0:06 the browser model takes over. Its 43 joints drive the eyes, the paper and the moving parts across 29,556 triangles.',
      cues:[[0,'Bell'],[1.292,'Digits'],[2.084,'Rollers'],[3.834,'Desk'],[6,'Wireframe'],[9.5,'Back']]
    },
    zh:{
      title:'夜班取号兽',
      story:'请 048 号到窗口办理。请于昨日到场。',
      notes:'先看个位数翻过去，再听牙齿后面的滚轮分三次送纸。第 6 秒切到浏览器，左边重放出票，右边从线框转到机背。实时模型用 43 根骨骼带动眼睛、票纸和机件，共 29,556 个三角面。',
      cues:[[0,'按铃'],[1.292,'翻号'],[2.084,'走纸'],[3.834,'柜台'],[6,'线框'],[9.5,'机背']]
    }
  },
  {
    id:'nell-and-grove', frames:480, lufs:'−19.1', peak:'−4.7',
    en:{
      title:'Nell & Grove Keeper',
      story:'Nell waves hello and leads a stretch. A tiny guardian made of acorns takes the last four seconds for a walk.',
      notes:'Nell has 52 facial controls and 14 speech shapes. The opening uses Blender. Everything after the wave plays in Three.js, including the three views of her movement. The score is original.',
      cues:[[0,'Wave'],[4,'Face'],[8,'Poses'],[12,'Mesh'],[16,'Keeper']]
    },
    zh:{
      title:'Nell 与橡果守卫',
      story:'Nell 挥手，带着观众一起拉伸。最后四秒，一颗小橡果迈开步子走进画面。',
      notes:'Nell 有 52 项面部控制和 14 个发音口型。开头由 Blender 渲染，随后用 Three.js 演示表情、三种姿态、线框和守卫的步态。配乐为原创合成。',
      cues:[[0,'挥手'],[4,'表情'],[8,'姿态'],[12,'线框'],[16,'守卫']]
    }
  },
  {
    id:'fossil-turn', frames:96, lufs:'−16.0', peak:'−5.7',
    en:{
      title:'Fossil Turn',
      story:'The neck dips, the head swings around and the jaw opens. A low rumble gives the fossil its voice.',
      notes:'Eight joints drive the motion. The last twenty frames hold the pose while the sound decays. The bones, surface and voice are original interpretations of a theropod.',
      cues:[[0,'Turn'],[1.6,'Roar'],[76/24,'Hold']]
    },
    zh:{
      title:'化石转身',
      story:'颈部微沉，头骨转向观众，下颌张开。一阵低沉的轰鸣让化石有了声音。',
      notes:'八个关节带动动作，最后二十帧保持姿势，让声音慢慢消退。造型、表面质感和声音均为原创演绎。',
      cues:[[0,'转身'],[1.6,'张颌'],[76/24,'定格']]
    }
  },
  {
    id:"yesterday-please",
    frames:1152,
    en:{
      title:"Yesterday, Please",
      story:"She hits send at midnight, just as Mom’s birthday ends. The lion at the counter prints a ticket that reads “Please arrive yesterday.”",
      notes:"When the bell rings, the number wheel rolls from 047 to 048. Listen for a long whir and two short ones. When the clock runs backwards, her message slips back into the text field.",
      cues:[[0,"Midnight"],[9.42,"Bell"],[15.042,"Ticket"],[21.21,"Rewind"],[28.42,"Send"],[35.38,"Candle"]],
      subtitles:[[0,43,"Mom · I saved you a slice of cake."],[43,102,"12:00 AM · Happy birthday, Mom!"],[361,423,"No. 048 · Please arrive yesterday."],[636,682,"11:59 PM · Unsent"],[683,718,"Happy birthday, Mom!"],[718,745,"Mom is typing…"],[745,805,"Blow out the candle for me?"]]
    },
    zh:{
      title:"请于昨日到场",
      story:"她按完发送，才发现妈妈的生日已经过了。取号狮慢吞吞吐出一张票，请她昨天就来。",
      notes:"按铃后，047 翻到 048。送纸马达响了一长两短。再看墙上的钟，秒针往回走时，她刚发出去的那句话也退回了输入框。",
      cues:[[0,"零点"],[9.42,"按铃"],[15.042,"纸条"],[21.21,"倒转"],[28.42,"重发"],[35.38,"蜡烛"]]
    },
    lufs:"−18.9",
    peak:"−4.3"
  },
  {
    id:"sun-relay",
    frames:384,
    portrait:true,
    captionLine:69,
    en:{
      title:"Sun Relay",
      story:"At 6:01 the sun calls in sick. A sleepy courier gets one minute to deliver a new day.",
      notes:"The phone’s two bells cut across a brass riff. Follow the sun emblem from the dial to the courier’s belt. Nine animated comic panels share one skyline, a clock and a 120 BPM score.",
      cues:[[0,"6:01"],[2,"Call"],[5,"On it"],[7,"Launch"],[10,"Release"],[11,"Dawn"],[13,"Cover"]]
    },
    zh:{
      title:"太阳替班员",
      story:"早上六点零一分，太阳请了病假。睡眼惺忪的快递员只剩一分钟，得赶紧把白天送到。",
      notes:"电话里的双铃打断了铜管乐。看看拨号盘，再看看快递员的腰带。九幅动态漫画共用同一座城市、同一个钟面和每分钟 120 拍的原创配乐。",
      cues:[[0,"六点零一分"],[2,"来电"],[5,"交给我"],[7,"起跳"],[10,"送出"],[11,"天亮"],[13,"封面"]],
      subtitles:[[0,43,"早上六点零一分，太阳请病假了。"],[48,73,"铃铃铃！"],[84,120,"能帮我顶个班吗？"],[120,144,"交给我！"],[200,224,"嗖——"],[247,259,"轰！"],[288,307,"六点零二分，准时送达。"],[324,383,"《太阳替班员》明天轮到谁？"]]
    },
    lufs:"−18.4",
    peak:"−6.4"
  },
  {
    id:"one-tiny-change",
    frames:240,
    portrait:true,
    captionLine:48,
    en:{
      title:"One Tiny Change",
      story:"The poster is approved. A little office moth finally has time to take a sip.",
      notes:"Follow the eyes from version to version. The fingers and the cup share one motion path. The music stops for the sip, then the very first notification returns. This is a fictional review screen.",
      cues:[[0,"Files"],[2,"Review"],[3,"Click"],[4.5,"Approved"],[6.5,"Tea"],[7.29,"Message"]]
    },
    zh:{
      title:"再改一点点",
      story:"海报总算定稿了。小飞蛾终于可以喝口茶，客户那头又响了一声。",
      notes:"眼睛先看向下一个文件，头再跟上。手指和杯把同步移动，喝茶时音乐突然停了，开头的提示音又响起来。界面为剧情自制。",
      cues:[[0,"版本"],[2,"送审"],[3,"点击"],[4.5,"通过"],[6.5,"喝茶"],[7.29,"来信"]],
      subtitles:[[0,47,"客户问，哪份是最终版？"],[48,75,"海报第九版 · 请客户确认"],[76,95,"已发送"],[96,109,"审核中"],[109,164,"审核通过"],[181,238,"客户说，再改一点点……"]]
    },
    lufs:"−18.5",
    peak:"−3.3"
  },
  {
    id:"vesper",
    frames:432,
    portrait:false,
    captionLine:88,
    en:{
      title:"Vesper",
      story:"The keeper of the last ferry changes her uniform before the night shift. See three outfits, three palettes and the same figure at map scale.",
      notes:"The ceremonial outfit uses 21,952 triangles. The lower mesh uses 9,410. Both share 52 joints and four materials. Five shape controls run across their own ranges. The last view calibrates the projected height to 100 pixels, then magnifies it four times.",
      cues:[[0,"Vesper"],[3,"Wardrobe"],[6,"Shape keys"],[9,"Dyes"],[12,"Detail"],[15,"Map view"]]
    },
    zh:{
      title:"渡灯人",
      story:"末班船开航前，渡灯人换上礼服。看同一个角色如何更换装束、染色，再到俯视地图里认出她。",
      notes:"礼服造型使用 21,952 个三角面，低精度版使用 9,410 个。两个版本共用 52 个关节和四种材质。体型百分比采用本样机的相对控制范围。末段将角色投影高度校准至 100 像素，右侧放大四倍显示。",
      cues:[[0,"渡灯人"],[3,"换装"],[6,"形态键"],[9,"染色"],[12,"细节层次"],[15,"地图视角"]],
      subtitles:[[0,72,"渡灯人，末班船的守夜人。"],[72,144,"发型、上装、手套、裤子和靴子共用一副骨架。"],[144,216,"外套、腰带和衣摆随体型一起变化。"],[216,288,"三种颜色分别控制外套、披肩与头发。"],[288,360,"完整礼服有两档网格精度，共用四种材质。"],[360,432,"俯视 35°，左侧原尺寸，右侧放大四倍。"]]
    },
    lufs:"−18.6",
    peak:"−7.2"
  },
  {
    id:"lot-50",
    frames:1200,
    portrait:true,
    en:{
      title:"Lot 50",
      story:"A collector bids nine million dollars for the last star. Then he ignores a small sign below the glass.",
      notes:"The waltz leaves two beats open for taps on the glass. As the bell jar lifts, watch the two characters trade places along separate arcs.",
      cues:[[0,"Lot 49"],[7.3,"Bid"],[13.1,"Warning"],[18.17,"Tap"],[24.96,"Trade"],[35.21,"Again"]]
    },
    zh:{
      title:"第 50 号拍品",
      story:"收藏家花九百万美元拍下最后一颗星星，却没听玻璃罩前那句劝。",
      notes:"圆舞曲故意空出了两拍，由敲玻璃的声音填上。钟罩升起时，两个角色分别沿弧线交换位置。",
      cues:[[0,"星星"],[7.3,"竞价"],[13.1,"警示"],[18.17,"敲击"],[24.96,"交换"],[35.21,"再出价"]],
      subtitles:[[0,68,"49 号拍品 · 最后一颗星星\n900 万美元"],[175,216,"出价"],[255,313,"成交 · 900 万美元"],[314,375,"请勿敲击玻璃"],[727,784,"50 号拍品 · 最后一位收藏家\n1 美元"],[845,886,"出价"],[910,948,"成交 · 1 美元"],[1131,1171,"第 50 号拍品"]]
    },
    lufs:"−18.2",
    peak:"−3.0"
  },
  {
    id:"dusk",
    frames:360,
    portrait:false,
    captionLine:4,
    en:{
      title:"Dusk",
      story:"Two orange tabs, a brass socket and a quarter turn. Watch the light come on from inside the lamp.",
      notes:"The section view follows one tab under the brass lip. The angle readout uses the same motion curve as the model. The stop lands on frame 213 and the light starts to rise after frame 243, counting from zero. An original Blender concept study with synthesized sound.",
      cues:[[0,"Dusk"],[2,"Align"],[4,"Lower"],[5.375,"Cutaway"],[7,"Turn"],[10.125,"Light"]]
    },
    zh:{
      title:"暮灯",
      story:"两枚橙色卡耳对准黄铜底座。转动四分之一圈，看看灯是怎么亮起来的。",
      notes:"剖面展示卡耳如何沉到压环下方。角度读数和模型使用同一条动画曲线。从第 0 帧算起，卡耳在第 213 帧到达止挡，灯光在第 243 帧后渐亮。这是用 Blender 创作的概念演示，配有原创合成音效。",
      cues:[[0,"暮灯"],[2,"对准"],[4,"落座"],[5.375,"剖面"],[7,"旋转"],[10.125,"亮灯"]],
      subtitles:[[5,40,"暮灯 · 旋转锁扣台灯"],[47,85,"第一步　对准两侧缺口"],[92,124,"第二步　垂直放下"],[130,164,"剖面 · 卡耳落到压环下方"],[172,221,"第三步　旋转 90° 至止挡"],[228,260,"已锁定"],[311,358,"暮灯 · 轻转四分之一圈，点亮灯光"]]
    },
    lufs:"−18.6",
    peak:"−3.8"
  },
  {
    id:"last-tram",
    frames:360,
    portrait:true,
    captionLine:76,
    en:{
      title:"Last Tram",
      story:"The last tram leaves at 23:59. Find three lost items without waking the station cat.",
      notes:"A real playthrough of our original hidden object game. We modeled the station in Blender, wrote the game in JavaScript and recorded four clicks, including a hint. The clockwork waltz, sound effects and tap markers were added for the short. The game itself stays offline.",
      cues:[[0,"Search"],[1.5,"Umbrella"],[4.25,"Camera"],[7,"Hint"],[9.8,"Duck"],[11,"Ticket"]],
      subtitles:[[0,40,"Find three lost items."],[46,103,"Two more to go."],[110,170,"Just one left!"],[182,237,"Look on the old suitcase."],[246,266,"All aboard!"],[279,354,"We caught the last tram!"]]
    },
    zh:{
      title:"末班车",
      story:"23:59 发车。找回三件失物，别吵醒柜台上的猫站长。",
      notes:"原创找物小游戏通关实录。先用 Blender 做车站和道具，再用 JavaScript 实现拾取、提示和检票。四次点击完成一局，三次找物，一次看提示。后期配上手势、原创圆舞曲和音效。公开版仅供观看。",
      cues:[[0,"找物"],[1.5,"红雨伞"],[4.25,"蓝相机"],[7,"提示"],[9.8,"小黄鸭"],[11,"车票"]]
    },
    lufs:"−18.3",
    peak:"−4.8"
  },
  {
    id:'midnight-clerk', frames:246, lufs:'−19.4', peak:'−2.7',
    en:{
      title:'Clerk · first model',
      story:'A tap on the bell wakes a sleepy ticket machine. Number 047 flips to 048. The slip asks you to arrive yesterday.',
      notes:'The eyes move first. The counter follows, then the paper curls out between the teeth. The last shot shows the same action in a browser, including the wireframe.',
      cues:[[0,'Bell'],[2.55,'Ticket'],[6.25,'Turntable']]
    },
    zh:{
      title:'取号兽初版',
      story:'铃响，值夜班的小狮子睁开眼。号码从 047 翻到 048，纸条上写着“请于昨日到场”。',
      notes:'视线先动，数字翻页，再让纸条沿着弧线从牙齿间滑出。片尾切入浏览器中的实时模型，展示同一动作和线框。',
      cues:[[0,'响铃'],[2.55,'出票'],[6.25,'转台']]
    }
  }
];

const copy = {
  en:{
    title:'Motion studies', all:'Play all', stop:'Stop all', library:'Eleven films',
    notes:'Production notes', play:'Play', cue:'Shot cues', select:'Film selection',
    measure:['Picture','Frames','Loudness','True peak'],
    credit:'Animation by Mouse Cave Automation with Codex, an AI assistant. Watermarked previews feature original 3D and drawn characters, animation and synthesized sound.',
    error:'Playback could not start. Try the play button or open the MP4 file in the media folder.'
  },
  zh:{
    title:'动画短片', all:'全部播放', stop:'停止连播', library:'十一部短片',
    notes:'制作笔记', play:'播放', cue:'跳转至镜头', select:'选片',
    measure:['画面','帧数','综合响度','真峰值'],
    credit:'Mouse Cave Automation 使用 AI 助手 Codex 独立制作。这里展示原创三维动画、动态漫画与合成音效，均为带水印的预览。',
    error:'当前无法播放。可以重试，或直接打开 media 里的 MP4 文件。'
  }
};

const el = id => document.getElementById(id);
const video = el('film');
const start = el('start');
const all = el('all');
el('total').textContent = (items.reduce((sum, film) => sum + film.frames, 0)/24).toFixed(2) + ' s';
let current = 0;
let lang = 'en';
let continuous = false;
let request = 0;

function node(tag, text, cls) {
  const element = document.createElement(tag);
  if (text !== null) element.textContent = text;
  if (cls) element.className = cls;
  return element;
}

function sequence(on) {
  continuous = on;
  all.querySelector('span').textContent = copy[lang][on ? 'stop' : 'all'];
  all.setAttribute('aria-pressed', String(on));
}

function markShot() {
  const shots = items[current][lang].cues;
  let active = 0;
  shots.forEach(([t], i) => { if (video.currentTime + .0001 >= t) active = i; });
  Array.from(el('cues').children).forEach((button, i) => {
    button.setAttribute('aria-current', String(i === active));
  });
}

// A separate local track per short keeps stale subtitle choices out of the player.
function translate(item) {
  const old = video.querySelector('track');
  if (old && old.dataset.film === item.id) {
    old.track.mode = old.srclang === lang ? 'showing' : 'disabled';
    return;
  }
  if (old) old.remove();
  const code = ['en', 'zh'].find(c => item[c].subtitles);
  if (!code) return;
  const timestamp = f => new Date(Math.round(f*1000/24)).toISOString().slice(11,23);
  const cues = item[code].subtitles.map(([start, end, text]) =>
    timestamp(start) + ' --> ' + timestamp(end) + ` line:${item.captionLine ?? (item.portrait ? 9 : 12)}%` + '\n' + text
  );
  const tag = node('track');
  tag.kind = 'subtitles';
  tag.label = code === 'zh' ? '画面文字' : 'On-screen text';
  tag.srclang = code;
  tag.dataset.film = item.id;
  tag.src = 'data:text/vtt;charset=utf-8,' + encodeURIComponent('WEBVTT\n\n' + cues.join('\n\n') + '\n');
  video.append(tag);
  tag.track.mode = code === lang ? 'showing' : 'disabled';
}

function display() {
  const dict = copy[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  document.querySelectorAll('[data-text]').forEach(t => {
    t.textContent = dict[t.dataset.text];
  });
  ['en', 'zh'].forEach(id => el(id).setAttribute('aria-pressed', String(id === lang)));
  const item = items[current];
  const words = item[lang];
  document.title = words.title + ' · ' + dict.title + ' · Mouse Cave Automation';
  document.querySelector('.room').classList.toggle('portrait', Boolean(item.portrait));
  translate(item);
  video.setAttribute('aria-label', words.title);
  start.setAttribute('aria-label', dict.play + ' ' + words.title);
  el('error').textContent = dict.error;
  el('title').textContent = words.title;
  el('story').textContent = words.story;
  const alternate = el('alternate');
  const newer = item.id === 'ticket-048';
  alternate.hidden = !newer && item.id !== 'midnight-clerk';
  if (!alternate.hidden) {
    const target = newer ? 'midnight-clerk' : 'ticket-048';
    alternate.textContent = lang === 'zh'
      ? (newer ? '对照初版' : '回到新版')
      : (newer ? 'Watch the first model' : 'Watch the new model');
    alternate.onclick = () => {
      sequence(false);
      choose(items.findIndex(film => film.id === target));
      if (video.getBoundingClientRect().top < 0) video.scrollIntoView({block:'center'});
      play();
    };
  } else {
    alternate.onclick = null;
  }
  el('process').textContent = words.notes;
  el('length').textContent = (item.frames/24).toFixed(2) + ' s';
  const stats = [(item.portrait ? '9∶16' : '16∶9') + ' · 24 fps', String(item.frames), item.lufs + ' LUFS', item.peak + ' dBTP'];
  el('facts').replaceChildren(...dict.measure.map((name, i) => {
    const row = node('div');
    row.append(node('dt', name), node('dd', stats[i]));
    return row;
  }));
  el('films').setAttribute('aria-label', dict.select);
  items.forEach((film, i) => {
    const button = el('films').children[i];
    button.querySelector('.clip-name').textContent = film[lang].title;
    button.setAttribute('aria-current', String(i === current));
  });
  el('cues').setAttribute('aria-label', dict.cue);
  el('cues').replaceChildren(...words.cues.map(([t, label]) => {
    const button = node('button', null, 'cue');
    const time = node('time', '0:' + String(Math.floor(t)).padStart(2, '0'));
    time.dateTime = 'PT' + t.toFixed(3) + 'S';
    button.append(time, document.createTextNode(label));
    button.onclick = () => { video.currentTime = t; play(); };
    return button;
  }));
  markShot();
  sequence(continuous);
}

async function play() {
  const serial = ++request;
  el('error').hidden = true;
  start.hidden = true;
  video.controls = true;
  try {
    await video.play();
  } catch (err) {
    if (serial !== request || err.name === 'AbortError') return;
    sequence(false);
    start.hidden = false;
    video.controls = false;
    el('error').hidden = false;
  }
}

// Only known film names can select a file. Fragments stay in the browser.
function loadLink() {
  const key = location.hash.slice(1);
  const chinese = key.startsWith('zh/');
  const id = chinese ? key.slice(3) : key;
  const index = items.findIndex(item => item.id === id);
  lang = chinese ? 'zh' : 'en';
  sequence(false);
  choose(index === -1 ? 0 : index, false);
}

function updateLink() {
  if (!['http:', 'https:'].includes(location.protocol)) return;
  const key = '#' + (lang === 'zh' ? 'zh/' : '') + items[current].id;
  if (location.hash !== key) history.replaceState(null, '', key);
}

function choose(index, update = true) {
  request++;
  current = index;
  video.pause();
  video.src = 'media/' + items[index].id + '.mp4';
  video.preload = 'metadata';
  video.poster = 'media/' + items[index].id + '.webp';
  video.load();
  el('error').hidden = true;
  video.controls = false;
  start.hidden = false;
  display();
  if (update) updateLink();
}

el('films').replaceChildren(...items.map((item, i) => {
  const button = node('button', null, 'clip');
  const img = node('img');
  img.src = 'media/' + item.id + '.webp';
  img.alt = '';
  const name = node('span', '', 'clip-name');
  const meta = node('span', null, 'clip-meta');
  meta.append(node('span', (item.frames/24).toFixed(2) + ' s', 'mono'));
  const cell = node('span');
  cell.append(name, meta);
  button.append(img, cell);
  button.onclick = () => {
    sequence(false);
    choose(i);
    if (el('screen').getBoundingClientRect().top < 0) el('screen').scrollIntoView({block:'center'});
    play();
  };
  return button;
}));

for (const code of ['zh', 'en']) {
  el(code).onclick = () => { lang = code; display(); updateLink(); };
}
start.onclick = () => { play(); video.focus({preventScroll:true}); };
all.onclick = () => {
  if (continuous) {
    sequence(false);
    choose(current);
  } else {
    sequence(true);
    choose(0);
    play();
  }
};
video.onended = () => {
  if (continuous && current + 1 < items.length) {
    choose(current + 1);
    play();
  } else {
    sequence(false);
    video.controls = false;
    start.hidden = false;
  }
};
video.ontimeupdate = markShot;
video.onplay = () => { start.hidden = true; video.controls = true; };
window.addEventListener('hashchange', loadLink);
loadLink();
