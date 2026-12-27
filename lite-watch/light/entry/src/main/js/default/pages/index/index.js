import file from '@system.file';

var SAVE_URI = 'internal://app/wd_save.json';
var REALM = ['炼气', '筑基', '结晶', '金丹', '具灵', '元婴', '化神', '悟道', '羽化', '登仙'];
var SUB = ['初期', '中期', '后期', '圆满'];
var MODES = [
  { k: 'normal', n: '普通模式', d: '真实修仙，死亡即终' },
  { k: 'longaotian', n: '龙傲天', d: '属性更高，成长更快' },
  { k: 'honghuang', n: '洪荒模式', d: '资源稀缺，寿元减半' }
];
var ORIG = [
  { n: '农家子', d: '道心+2', e: { dx: 2 } },
  { n: '猎户之后', d: '气血上限+20', e: { mq: 20 } },
  { n: '商贾之家', d: '灵石+200', e: { ls: 200 } },
  { n: '书香门第', d: '悟性+3', e: { wx: 3 } },
  { n: '方外遗孤', d: '资质+2', e: { zz: 2 } }
];
var LGEN = [
  { n: '天灵根', c: 2.0, a: '金' },
  { n: '地灵根', c: 1.6, a: '木' },
  { n: '真灵根', c: 1.3, a: '水' },
  { n: '伪灵根', c: 1.0, a: '土' }
];
var PHYS = ['凡体', '先天道体', '剑灵体', '混沌体'];
var PHYSD = ['无特殊', '修炼效率+30%', '战斗伤害+20%', '修炼效率+30%'];
var LOCS = ['青岳·山脚', '天机坊市', '后山剑冢', '南疆·赤炎'];
var SHOP = [
  { k: 'juqi', n: '聚气丹', p: 20, d: '回气血20/灵力15' },
  { k: 'huixue', n: '回血丹', p: 80, d: '回气血60' },
  { k: 'huiling', n: '回灵丹', p: 70, d: '回灵力50' },
  { k: 'peiyuan', n: '培元丹', p: 600, d: '永久资质+1' },
  { k: 'ningshen', n: '凝神丹', p: 600, d: '永久悟性+1' },
  { k: 'zhuji', n: '筑基丹', p: 400, d: '大突破成功率+15%' }
];
var S = null;
var CG = null;
var SCREEN = 'title';
var TOAST = '';
var HAS_SAVE = false;
var STATUS_OPEN = false;
var NAMES = ['李长生', '楚凌霄', '叶青云', '林玄机', '苏观海', '墨听松', '萧逐月', '顾紫虚'];
var DAO = ['清微', '玄霄', '云舟', '太初', '灵墟', '忘机', '明尘', '扶摇'];

function rnd(n) { return Math.floor(Math.random() * n); }
function rr(a, b) { return a + rnd(b - a + 1); }
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function lgOf(s) { return LGEN[s.lg]; }
function season(m) { return ['春', '夏', '秋', '冬'][Math.floor((m % 12) / 3)]; }
function needXw() { return Math.round(80 * (S.realm + 1) * Math.pow(1.35, S.sub)); }
function realmName() { return REALM[S.realm] + '·' + SUB[S.sub]; }
function addLog(t) { S.log.unshift(t); if (S.log.length > 6) S.log.length = 6; }
function toast(t) { TOAST = t || ''; }

function newGame() {
  CG = {
    mode: 'normal', name: '', dao: '', age: 16, origin: 0, lg: 0, phys: 0
  };
  randomCG();
}

function randomCG() {
  var r = MODES[rnd(MODES.length)];
  CG.mode = r.k;
  CG.name = NAMES[rnd(NAMES.length)];
  CG.dao = DAO[rnd(DAO.length)];
  CG.age = rr(16, 24);
  CG.origin = rnd(ORIG.length);
  CG.lg = rnd(LGEN.length);
  CG.phys = rnd(PHYS.length);
}

function finalize() {
  S = {
    name: CG.name, dao: CG.dao, mode: CG.mode, origin: CG.origin, lg: CG.lg, phys: CG.phys,
    t: 0, age: CG.age, realm: 0, sub: 0, xw: 0,
    mq: 100, qx: 100, ml: 60, ll: 60,
    sy: 100, ls: 50, gd: 0, yl: 0,
    zz: 5, wx: 5, ss: 5, ds: 5, dx: 30, xy: 5,
    inv: { '聚气丹': 3 }, loc: 0, log: [], battle: null, dead: false, cause: '', zj: 0,
    view: 'story', title: '青岳山脚', text: '入道之年，你立于青岳山脚石屋前。\n怀中一部《聚气诀》、三枚聚气丹、五十块灵石。前路漫漫，且行且看。', choices: []
  };
  if (S.mode === 'longaotian') { S.zz += 3; S.wx += 3; S.dx += 10; S.xy += 3; S.ls += 100; }
  if (S.mode === 'honghuang') { S.sy = 50; S.zz += 2; S.wx += 2; }
  var o = ORIG[S.origin].e;
  if (o.dx) S.dx += o.dx;
  if (o.mq) { S.mq += o.mq; S.qx += o.mq; }
  if (o.ls) S.ls += o.ls;
  if (o.wx) S.wx += o.wx;
  if (o.zz) S.zz += o.zz;
  S.mq += S.origin === 1 ? 0 : 0;
  S.qx = S.mq; S.ll = S.ml;
  if (S.phys === 1 || S.phys === 3) { S.mq += 20; S.qx = S.mq; }
  addLog('踏入仙门，道号「' + S.dao + '」');
  SCREEN = 'game'; S.view = 'story';
  save();
}

function areaOf() { return ['青岳山脚', '天机坊市', '后山剑冢', '南疆赤炎'][S.loc]; }

function advanceMonth() {
  S.t++;
  var m = S.t % 12;
  if (m === 0) S.age++;
  if (S.age >= S.sy) { S.dead = true; S.cause = '寿元耗尽，坐化而亡'; return false; }
  return true;
}

function checkDead() {
  if (S.dead) { S.battle = null; S.view = 'story'; return true; }
  return false;
}

function gainXw(base) {
  var coef = lgOf(S).c * (1 + S.wx * 0.015);
  if (S.phys === 1 || S.phys === 3) coef *= 1.3;
  var g = Math.max(1, Math.round(base * coef * (0.85 + Math.random() * 0.3)));
  S.xw += g;
  return g;
}

function cultivate(mult) {
  if (!advanceMonth()) return;
  var g = gainXw((8 + S.realm * 4) * mult);
  S.view = 'story';
  S.title = areaOf();
  S.text = '你盘膝打坐，吐纳灵气，修为 +' + g + '。\n（修为 ' + S.xw + ' / ' + needXw() + '）';
  S.choices = [];
  addLog('修炼一月，修为+' + g);
  save();
}

function rest() {
  if (!advanceMonth()) return;
  S.qx = S.mq; S.ll = S.ml;
  S.view = 'story'; S.title = '调息'; S.text = '你调息养气，气血与灵力尽复。'; S.choices = [];
  addLog('调息一月，气血灵力回满');
  save();
}

function dogood() {
  if (!advanceMonth()) return;
  var g = rr(1, 3);
  S.gd += g;
  S.view = 'story'; S.title = '行善'; S.text = '你周济乡里、救助路人，功德 +' + g + '。'; S.choices = [];
  addLog('行善一月，功德+' + g);
  save();
}

function biguan() {
  for (var i = 0; i < 6; i++) { if (!advanceMonth()) break; if (S.dead) break; }
  if (S.dead) return;
  var g = gainXw((8 + S.realm * 4) * 2.6);
  S.view = 'story'; S.title = '闭关'; S.text = '你闭关六月，潜心苦修，修为 +' + g + '。\n（修为 ' + S.xw + ' / ' + needXw() + '）'; S.choices = [];
  addLog('闭关六月，修为+' + g);
  save();
}

function tryBreak() {
  var need = needXw();
  if (S.xw < need) { toast('修为不足，尚需 ' + (need - S.xw)); return; }
  var isBig = S.sub === 3;
  var rate;
  if (isBig) {
    rate = 55 - S.realm * 4 + S.dx * 0.2 + S.gd * 0.1 - S.yl * 0.1;
    if (S.inv['筑基丹'] > 0) { rate += 15; S.inv['筑基丹']--; if (S.inv['筑基丹'] <= 0) delete S.inv['筑基丹']; toast('服下筑基丹，成功率+15%'); }
  } else {
    rate = 90 - S.sub * 12 + S.dx * 0.3;
  }
  rate = clamp(Math.round(rate), 10, 95);
  S.view = 'story';
  if (Math.random() * 100 < rate) {
    S.xw = 0;
    if (isBig) {
      S.realm++; S.sub = 0;
      S.mq += 20 + S.realm * 10; S.ml += 10 + S.realm * 5;
      S.sy += 80; S.qx = S.mq; S.ll = S.ml;
      S.title = '大境界突破！';
      S.text = '轰然一声，桎梏破碎，你踏入「' + REALM[S.realm] + '」之境！\n气血与灵力上限大增，寿元 +80。';
      addLog('突破大境界：' + REALM[S.realm]);
    } else {
      S.sub++;
      S.qx = Math.min(S.mq, S.qx + 20);
      S.title = '小境界突破！';
      S.text = '气息流转，你成功步入「' + REALM[S.realm] + '·' + SUB[S.sub] + '」。';
      addLog('突破至 ' + realmName());
    }
  } else {
    var lose = Math.floor(S.xw * 0.3);
    S.xw -= lose;
    S.qx = Math.max(1, S.qx - Math.floor(S.mq * 0.2));
    S.title = '突破失败';
    S.text = '冲击失败（成功率 ' + rate + '%），气机反噬，修为 -' + lose + '，气血受损。';
    addLog('突破失败，修为-' + lose);
  }
  S.choices = [];
  save();
}

function randomEvents() {
  var r = rnd(100);
  if (r < 25) { startBattle(0); return; }
  triggerEvent(rnd(EVENTS.length));
}

function explore() {
  if (!advanceMonth()) return;
  if (checkDead()) return;
  if (rnd(100) < 35) { startBattle(0); return; }
  triggerEvent(rnd(EVENTS.length));
}

function triggerEvent(i) {
  var ev = EVENTS[i];
  S.view = 'event';
  S.event = ev;
  save();
}

function chooseEvent(i) {
  var ev = S.event;
  if (!ev || !ev.c[i]) { S.view = 'story'; return; }
  var msg = ev.c[i].f();
  if (S.view === 'battle') { S.event = null; S.choices = []; addLog(ev.t); save(); return; }
  S.title = ev.t;
  S.text = msg || '你做出了选择。';
  addLog(ev.t + '：' + msg);
  S.choices = [];
  S.view = 'story';
  S.event = null;
  save();
}

function startBattle(kind) {
  var r = S.realm;
  var names = [['青鳞狼', '赤眼猪妖', '铁背蜈蚣'], ['黑袍散修', '山匪修士', '使刀游修'], ['赤炎妖狼', '黑水巨蟒', '玄甲熊妖'], ['血魔宗杀手', '南疆蛊修', '炎魔']];
  var lv = clamp(S.loc + (kind || 0), 0, 3);
  var pool = names[lv];
  var n = pool[rnd(pool.length)];
  var hp = Math.round((40 + r * 25) * (0.85 + Math.random() * 0.4));
  S.battle = { n: n, hp: hp, max: hp, atk: Math.round(7 + r * 4.5), log: ['遭遇 ' + n + '！'], lv: lv };
  S.view = 'battle';
  S.choices = [];
  addLog('遭遇' + n);
  save();
}

function endBattle(win) {
  if (win) {
    var g = Math.round(10 + S.realm * 6) + rnd(6);
    S.xw += g;
    var ls = rr(10, 30) + S.realm * 10;
    S.ls += ls;
    S.title = '战斗胜利';
    S.text = '你击败了「' + S.battle.n + '」，获得修为 +' + g + '、灵石 +' + ls + '。';
    addLog('击败' + S.battle.n);
  } else {
    S.dead = true;
    S.cause = '死于「' + S.battle.n + '」之手，身死道消';
    addLog('身死于' + S.battle.n);
  }
  S.battle = null; S.view = 'story'; S.choices = [];
  save();
}

function battleAct(a) {
  var b = S.battle;
  if (!b) { S.view = 'story'; return; }
  if (a === 'atk') {
    var base = 10 + S.realm * 6 + S.zz * 1.2;
    if (S.phys === 2) base *= 1.2;
    var dmg = Math.max(1, Math.round(base * (0.8 + Math.random() * 0.4)));
    b.hp -= dmg;
    b.log.push('你出手，造成 ' + dmg + ' 点伤害');
    if (b.hp <= 0) { endBattle(true); return; }
    enemyTurn();
  } else if (a === 'def') {
    b.log.push('你凝神防御，本回合伤害减半');
    b.guard = true;
    enemyTurn();
  } else if (a === 'dan') {
    if (S.inv['聚气丹'] > 0) {
      S.inv['聚气丹']--;
      if (S.inv['聚气丹'] <= 0) delete S.inv['聚气丹'];
      S.qx = Math.min(S.mq, S.qx + 20); S.ll = Math.min(S.ml, S.ll + 15);
      b.log.push('服下聚气丹，气血+20 灵力+15');
      enemyTurn();
    } else { toast('没有聚气丹了'); }
  } else if (a === 'flee') {
    if (rnd(100) < 55) {
      S.battle = null; S.view = 'story'; S.title = areaOf(); S.text = '你寻隙遁走，脱身而去。'; S.choices = [];
      addLog('从战斗中遁走');
      save();
    } else {
      b.log.push('遁走失败！');
      enemyTurn();
    }
  }
  if (S.battle && S.battle.log.length > 3) S.battle.log.splice(0, S.battle.log.length - 3);
}

function enemyTurn() {
  var b = S.battle;
  if (!b) return;
  var dmg = Math.max(1, Math.round(b.atk * (0.8 + Math.random() * 0.4)));
  if (b.guard) { dmg = Math.max(1, Math.floor(dmg / 2)); b.guard = false; }
  S.qx -= dmg;
  b.log.push(b.n + '反击，你受到 ' + dmg + ' 点伤害');
  if (S.qx <= 0) { S.qx = 0; endBattle(false); return; }
  save();
}

function useItem(name) {
  if (!S.inv[name]) return;
  if (name === '聚气丹') { S.qx = Math.min(S.mq, S.qx + 20); S.ll = Math.min(S.ml, S.ll + 15); }
  else if (name === '回血丹') { S.qx = Math.min(S.mq, S.qx + 60); }
  else if (name === '回灵丹') { S.ll = Math.min(S.ml, S.ll + 50); }
  else if (name === '培元丹') { S.zz = Math.min(99, S.zz + 1); }
  else if (name === '凝神丹') { S.wx = Math.min(99, S.wx + 1); }
  else if (name === '筑基丹') { toast('筑基丹在突破时自动使用'); return; }
  S.inv[name]--;
  if (S.inv[name] <= 0) delete S.inv[name];
  addLog('服下' + name);
  toast('已服用 ' + name);
  save();
}

function buy(id) {
  var it = null;
  for (var i = 0; i < SHOP.length; i++) if (SHOP[i].k === id) it = SHOP[i];
  if (!it) return;
  if (S.ls < it.p) { toast('灵石不足'); return; }
  S.ls -= it.p;
  S.inv[it.n] = (S.inv[it.n] || 0) + 1;
  addLog('购入' + it.n);
  toast('已购入 ' + it.n);
  save();
}

function travel(i) {
  if (i === S.loc) { toast('已在此地'); return; }
  if (!advanceMonth()) return;
  S.loc = i;
  S.view = 'story'; S.title = areaOf();
  S.text = '你一路行来，抵达「' + areaOf() + '」。';
  S.choices = [];
  addLog('前往' + areaOf());
  save();
}

function save() {
  if (!S) return;
  try {
    file.writeText({
      uri: SAVE_URI,
      text: JSON.stringify(S, function (k, v) { if (k === 'event' || typeof v === 'function') return undefined; return v; }),
      success: function () { HAS_SAVE = true; },
      fail: function () {}
    });
  } catch (e) {}
}

function load() {
  try {
    file.readText({
      uri: SAVE_URI,
      success: function (d) {
        if (d && d.text) {
          try {
            var s = JSON.parse(d.text);
            if (s && s.name && s.mq) {
              S = s; S.dead = false; S.battle = null; S.view = 'story'; S.choices = []; S.event = null; if (!S.text) S.text = ''; if (!S.title) S.title = areaOf();
              SCREEN = 'game';
              toast('读取存档成功');
            }
          } catch (e) {}
        } else { toast('没有存档'); }
      },
      fail: function () { toast('没有存档'); }
    });
  } catch (e) {}
}

function revives() {
  S = null; SCREEN = 'title'; NAMES = NAMES; toast('已返回标题');
}

// ====== 事件表 ======
var EVENTS = [
  { t: '悬崖古洞', x: '绝壁之下，藤蔓后藏着一个古洞，石台上有一枚蒙尘玉简。', c: [
    { l: '参悟玉简', f: function () { var g = gainXw(30); S.wx += 1; return '玉简记载无名心法，修为 +' + g + '，悟性 +1。'; } },
    { l: '搜刮暗格', f: function () { var z = rr(30, 80); S.ls += z; return '暗格中藏有灵石 ' + z + ' 块。'; } },
    { l: '转身离开', f: function () { return '你谨慎离去，未生事端。'; } }
  ] },
  { t: '灵泉浴身', x: '林间一口灵泉雾气蒸腾，灵气逼人。', c: [
    { l: '沐浴灵气', f: function () { S.mq += 10; S.qx = S.mq; S.ml += 5; S.ll = S.ml; return '灵气入体，气血上限+10、灵力上限+5，状态回满。'; } },
    { l: '汲取泉水', f: function () { S.ls += rr(20, 50); return '你取泉水售与坊市，得灵石若干。'; } }
  ] },
  { t: '施救伤修', x: '路旁一名散修重伤垂危，向你求救。', c: [
    { l: '出手相救', f: function () { S.gd += 3; S.xw += 15; return '你耗费灵力救下此人，功德+3、修为+15。'; } },
    { l: '夺其储物袋', f: function () { S.ls += rr(50, 120); S.yl += 3; return '你取其财物而去，灵石入袋，业力+3。'; } },
    { l: '视而不见', f: function () { return '你摇了摇头，继续赶路。'; } }
  ] },
  { t: '妖兽袭扰', x: '一头妖兽拦住去路，龇牙低吼！', c: [
    { l: '迎战', f: function () { startBattle(0); return ''; } },
    { l: '避其锋芒', f: function () { S.qx = Math.max(1, S.qx - 15); return '你狼狈躲避，气血-15。'; } }
  ] },
  { t: '落魄老者', x: '城门下，一位衣衫褴褛的老者向你伸手。', c: [
    { l: '施舍灵石', f: function () { if (S.ls >= 10) { S.ls -= 10; S.gd += 2; S.xy += 1; return '老者微笑收下，你功德+2、仙缘+1。'; } return '你囊中羞涩，只能作罢。'; } },
    { l: '无视离去', f: function () { return '你径直离去。'; } }
  ] },
  { t: '古剑遗冢', x: '剑冢深处，一柄残剑插在石中，剑意森然。', c: [
    { l: '感悟剑意', f: function () { S.xw += 25; S.dx += 1; return '剑意入心，修为+25、道心+1。'; } },
    { l: '拔剑', f: function () { if (rnd(100) < 60) { S.xw += 40; return '残剑入手，锋芒犹存，修为+40。'; } S.qx = Math.max(1, S.qx - 20); return '剑意反噬，气血-20。'; } }
  ] },
  { t: '坊市赌石', x: '路边赌石摊前人声鼎沸，摊主吆喝着「一刀穷一刀富」。', c: [
    { l: '花50灵石赌一块', f: function () { if (S.ls < 50) return '灵石不足。'; S.ls -= 50; if (rnd(100) < 40) { S.ls += 120; return '一刀见绿！得灵石120。'; } S.zz += 1; return '石中空空，只余些许感悟，资质+1。'; } },
    { l: '走开', f: function () { return '你不为所动。'; } }
  ] },
  { t: '神秘残卷', x: '旧书摊上，一卷残破古书引起了你的注意。', c: [
    { l: '花30灵石买下', f: function () { if (S.ls < 30) return '灵石不足。'; S.ls -= 30; if (rnd(100) < 50) { S.wx += 1; return '残卷记载修行心得，悟性+1。'; } return '残卷内容晦涩，一无所获。'; } },
    { l: '离开', f: function () { return '你转身离开。'; } }
  ] },
  { t: '月夜悟道', x: '月华如水，你静坐山崖，心中忽有所感。', c: [
    { l: '沉心参悟', f: function () { var g = gainXw(45); S.dx += 1; return '你悟得一丝天机，修为+' + g + '，道心+1。'; } },
    { l: '回去歇息', f: function () { return '夜深露重，你回屋歇息。'; } }
  ] },
  { t: '天雷淬体', x: '雷雨交加，一道天雷近在咫尺，雷意激荡。', c: [
    { l: '引雷淬体', f: function () { if (rnd(100) < 65) { S.qx = S.mq; S.ll = S.ml; S.mq += 5; return '雷力淬体，气血上限+5，状态回满！'; } S.qx = Math.max(1, S.qx - 30); return '雷力过猛，气血-30。'; } },
    { l: '避入山洞', f: function () { return '你躲入山洞，静待雨歇。'; } }
  ] }
];

// ====== 视图模型 ======
function buildVM() {
  var vm = { screen: SCREEN, toast: TOAST, hasSave: HAS_SAVE, statusOpen: STATUS_OPEN, statusRows: [], create: {}, top: { time: '', loc: '' }, qs: [], title: '', text: '', items: [], log: [], battle: null, dead: false };
  TOAST = '';
  if (SCREEN === 'title') {
    return vm;
  }
  if (SCREEN === 'create' && CG) {
    vm.create = {
      name: CG.name, dao: CG.dao, age: CG.age,
      modeName: modeName(CG.mode), modeDesc: modeDesc(CG.mode),
      origin: ORIG[CG.origin].n + ' · ' + ORIG[CG.origin].d,
      lg: LGEN[CG.lg].n + ' · 系数' + LGEN[CG.lg].c + ' · ' + LGEN[CG.lg].a + '系',
      phys: PHYS[CG.phys] + ' · ' + PHYSD[CG.phys]
    };
    return vm;
  }
  if (!S) return vm;
  if (STATUS_OPEN) {
    vm.statusRows = [
      { k: '道号', v: S.dao + '（' + S.name + '）' },
      { k: '境界', v: realmName() },
      { k: '修为', v: S.xw + '/' + needXw() },
      { k: '气血', v: Math.ceil(S.qx) + '/' + S.mq },
      { k: '灵力', v: Math.ceil(S.ll) + '/' + S.ml },
      { k: '寿元', v: S.age + '/' + S.sy + '岁' },
      { k: '灵石', v: '' + S.ls },
      { k: '功德/业力', v: S.gd + ' / ' + S.yl },
      { k: '资质', v: '' + S.zz },
      { k: '悟性', v: '' + S.wx },
      { k: '神识', v: '' + S.ss },
      { k: '遁速', v: '' + S.ds },
      { k: '道心', v: '' + S.dx },
      { k: '仙缘', v: '' + S.xy },
      { k: '灵根', v: LGEN[S.lg].n },
      { k: '体质', v: PHYS[S.phys] },
      { k: '出身', v: ORIG[S.origin].n }
    ];
  }
  vm.top = { time: (Math.floor(S.t / 12) + 1) + '年' + (S.t % 12 + 1) + '月·' + season(S.t) + ' 第' + (S.t + 1) + '回合', loc: areaOf() };
  vm.qs = [
    { k: '气血', v: Math.ceil(S.qx) + '/' + S.mq },
    { k: '灵力', v: Math.ceil(S.ll) + '/' + S.ml },
    { k: '修为', v: S.xw + '/' + needXw() },
    { k: '灵石', v: '' + S.ls }
  ];
  vm.log = S.log.slice();
  if (S.dead) {
    vm.dead = true;
    vm.title = '结局 · 道消';
    vm.text = S.cause + '\n\n道号：' + S.dao + '\n境界：' + realmName() + '\n享年：' + S.age + ' 岁\n功德 ' + S.gd + '　业力 ' + S.yl + '\n\n' + (S.phys >= 0 ? '大道无情，来世再修。' : '');
    vm.items = [
      { tag: '转世', label: '转世重修（新开一局）', act: 'renew' },
      { tag: '返回', label: '返回标题', act: 'title' }
    ];
    return vm;
  }
  if (S.view === 'battle' && S.battle) {
    var b = S.battle;
    vm.title = '战斗 · ' + b.n;
    vm.text = '你（' + realmName() + '） VS ' + b.n + '\n气血 ' + Math.max(0, Math.ceil(S.qx)) + '/' + S.mq + '　敌气血 ' + Math.max(0, b.hp) + '/' + b.max + '\n\n' + b.log.join('\n');
    vm.battle = true;
    vm.items = [
      { tag: '攻', label: '出手攻击', act: 'bat:atk' },
      { tag: '守', label: '凝神防御', act: 'bat:def' },
      { tag: '丹', label: '服食聚气丹（余' + (S.inv['聚气丹'] || 0) + '）', act: 'bat:dan' },
      { tag: '遁', label: '寻隙遁走', act: 'bat:flee' }
    ];
    return vm;
  }
  if (S.view === 'event' && S.event) {
    var ev = S.event;
    vm.title = ev.t; vm.text = ev.x;
    for (var i = 0; i < ev.c.length; i++) vm.items.push({ tag: '抉择', label: ev.c[i].l, act: 'ev:' + i });
    return vm;
  }
  if (S.view === 'shop') {
    vm.title = '天机坊市'; vm.text = '灵石：' + S.ls + '\n丹药法器，明码标价。';
    for (var i = 0; i < SHOP.length; i++) {
      var it = SHOP[i];
      vm.items.push({ tag: it.p + '石', label: it.n, sub: it.d, act: 'buy:' + it.k });
    }
    vm.items.push({ tag: '返回', label: '返回', act: 'back' });
    return vm;
  }
  if (S.view === 'bag') {
    vm.title = '乾坤袋'; vm.text = '物品与丹药（点击服食）';
    var keys = Object.keys(S.inv);
    if (!keys.length) vm.items.push({ tag: '空', label: '袋中空空', act: 'back' });
    for (var j = 0; j < keys.length; j++) {
      var nm = keys[j];
      vm.items.push({ tag: '×' + S.inv[nm], label: nm, act: 'use:' + nm });
    }
    vm.items.push({ tag: '返回', label: '返回', act: 'back' });
    return vm;
  }
  if (S.view === 'map') {
    vm.title = '云游四方'; vm.text = '择一地前往（耗时一月）\n当前：' + areaOf();
    for (var k = 0; k < LOCS.length; k++) {
      if (k !== S.loc) vm.items.push({ tag: '前往', label: LOCS[k], act: 'travel:' + k });
    }
    vm.items.push({ tag: '返回', label: '返回', act: 'back' });
    return vm;
  }
  if (S.view === 'more') {
    vm.title = '更多'; vm.text = '修行之路，劳逸结合。';
    vm.items = [
      { tag: '坊市', label: '前往天机坊市', sub: S.loc === 1 ? '已在此地' : '耗时一月', act: 'travel:1' },
      { tag: '云游', label: '云游四方', act: 'view:map' },
      { tag: '背包', label: '乾坤袋', act: 'view:bag' },
      { tag: '存档', label: '手动存档', act: 'save' },
      { tag: '读档', label: '读取存档', act: 'load' },
      { tag: '帮助', label: '玩法帮助', act: 'help' },
      { tag: '返回', label: '返回主界面', act: 'back' }
    ];
    return vm;
  }
  if (S.view === 'help') {
    vm.title = '玩法帮助';
    vm.text = '· 一月一步：打坐修炼/外出历练/行善/调息都会推进一个月。\n· 修为满后可突破，小境界直接冲击；大境界「圆满」后突破为「大突破」，可用筑基丹提升成功率。\n· 天机坊市可买丹药，其他地点需先云游前往。\n· 外出历练可能触发奇遇或战斗；战斗中可攻击、防御、服丹或遁走。\n· 寿元耗尽或战死即「道消」，可转世重修。\n· 手动存档在「更多」里，每次行动也会自动存档。';
    vm.items = [{ tag: '返回', label: '返回', act: 'back' }];
    return vm;
  }
  // story / 主界面
  vm.title = S.title || areaOf();
  vm.text = S.text || '';
  var full = S.xw >= needXw();
  vm.items = [
    { tag: '修炼', label: full ? '打坐修炼（修为已满，可突破）' : '打坐修炼一月', act: 'cult' },
    { tag: '历练', label: '外出历练（一月）', act: 'adv' },
    { tag: '闭关', label: '闭关苦修（六月）', act: 'bg' },
    { tag: '调息', label: '调息回血回灵（一月）', act: 'rest' },
    { tag: '行善', label: '行善积德（一月）', act: 'good' }
  ];
  if (full) {
    vm.items.push({ tag: '突破', label: S.sub < 3 ? '冲击小境界突破' : '大境界突破（渡劫）', act: 'brk' });
  }
  vm.items.push({ tag: '坊市', label: '天机坊市', act: 'view:shop' });
  vm.items.push({ tag: '背包', label: '乾坤袋', act: 'view:bag' });
  vm.items.push({ tag: '云游', label: '云游四方', act: 'view:map' });
  vm.items.push({ tag: '更多', label: '更多', act: 'view:more' });
  return vm;
}

function modeName(k) { for (var i = 0; i < MODES.length; i++) if (MODES[i].k === k) return MODES[i].n; return ''; }
function modeDesc(k) { for (var i = 0; i < MODES.length; i++) if (MODES[i].k === k) return MODES[i].d; return ''; }

function act(a) {
  if (!a) return;
  try {
    if (a === 'new') { newGame(); SCREEN = 'create'; }
    else if (a === 'reroll') { randomCG(); }
    else if (a === 'confirm') { finalize(); }
    else if (a === 'title') { S = null; SCREEN = 'title'; STATUS_OPEN = false; }
    else if (a === 'load') { load(); }
    else if (a === 'save') { save(); toast('已存档'); }
    else if (a === 'help') { S.view = 'help'; }
    else if (a === 'back') { S.view = 'story'; S.title = areaOf(); S.text = ''; S.choices = []; }
    else if (a === 'renew') { newGame(); SCREEN = 'create'; S = null; }
    else if (a === 'cult') { if (S && !S.dead) cultivate(1); }
    else if (a === 'adv') { if (S && !S.dead) explore(); }
    else if (a === 'bg') { if (S && !S.dead) biguan(); }
    else if (a === 'rest') { if (S && !S.dead) rest(); }
    else if (a === 'good') { if (S && !S.dead) dogood(); }
    else if (a === 'brk') { if (S && !S.dead) tryBreak(); }
    else if (a.indexOf('view:') === 0) { S.view = a.slice(5); }
    else if (a.indexOf('travel:') === 0) { travel(parseInt(a.slice(7), 10)); }
    else if (a.indexOf('use:') === 0) { useItem(a.slice(4)); }
    else if (a.indexOf('buy:') === 0) { buy(a.slice(4)); }
    else if (a.indexOf('ev:') === 0) { chooseEvent(parseInt(a.slice(3), 10)); }
    else if (a.indexOf('bat:') === 0) { battleAct(a.slice(4)); }
    if (S && !S.dead && SCREEN === 'game') save();
  } catch (e) {
    toast('异常: ' + (e && e.message ? e.message : e));
  }
}

export default {
  data: {
    vm: buildVM(),
    statusOpen: false,
    statusRows: []
  },
  onInit() {
    var vm = this;
    try {
      file.readText({
        uri: SAVE_URI,
        success: function (d) { if (d && d.text && d.text.length > 10) { HAS_SAVE = true; vm.vm = buildVM(); } },
        fail: function () {}
      });
    } catch (e) {}
    this.vm = buildVM();
  },
  onShow() { this.vm = buildVM(); },
  onHide() { if (S && !S.dead) save(); },
  tap(i) {
    var it = this.vm.items[i];
    if (!it) return;
    act(it.act);
    this.refresh();
  },
  tapStr(a) { act(a); this.refresh(); },
  refresh() {
    if (STATUS_OPEN) {
      var vm0 = buildVM();
      this.statusRows = vm0.statusRows;
    }
    this.vm = buildVM();
  },
  toggleStatus() {
    STATUS_OPEN = !STATUS_OPEN;
    if (STATUS_OPEN) {
      var vm0 = buildVM();
      this.statusRows = vm0.statusRows;
    }
    this.vm = buildVM();
  },
  closeStatus() {
    STATUS_OPEN = false;
    this.vm = buildVM();
  },
  doNew() { act('new'); this.refresh(); },
  doReroll() { act('reroll'); this.refresh(); },
  doConfirm() { act('confirm'); this.refresh(); },
  doLoad() { act('load'); this.refresh(); },
  doCult() { act('cult'); this.refresh(); },
  doAdv() { act('adv'); this.refresh(); },
  doBrk() { act('brk'); this.refresh(); },
  doMore() { act('view:more'); this.refresh(); }
};
