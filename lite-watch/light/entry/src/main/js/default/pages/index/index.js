import file from '@system.file';
import router from '@ohos.router';

var SAVE_URI = 'internal://app/wd_save.json';
var REALM = ['炼气', '筑基', '结晶', '金丹', '具灵', '元婴', '化神', '悟道', '羽化', '登仙'];
var SUB = ['初期', '中期', '后期', '圆满'];
var MODES = [
  { k: 'normal', n: '普通', d: '真实修仙，死亡即终', cap: 20, tp: 2 },
  { k: 'longaotian', n: '龙傲天', d: '绑定系统，成长更快', cap: 30, tp: 3 },
  { k: 'honghuang', n: '洪荒', d: '资源稀缺，寿元减半', cap: 20, tp: 2 }
];
var ORIG = [
  { n: '农家子', d: '道心+2' },
  { n: '猎户之后', d: '气血+20' },
  { n: '商贾之家', d: '灵石+300 仙缘+1' },
  { n: '官宦子弟', d: '声望+20' },
  { n: '将门之后', d: '道心+1 悟性+1' },
  { n: '没落世家', d: '家传功法 修炼+15%' },
  { n: '市井孤儿', d: '遁速+2' },
  { n: '书香门第', d: '悟性+3' },
  { n: '方外遗孤', d: '资质+2' },
  { n: '妖族后裔', d: '仙缘≥12可觉醒妖族' }
];
var LGEN = [
  { n: '天灵根', c: 2.0, ne: 1 },
  { n: '地灵根', c: 1.6, ne: 2 },
  { n: '真灵根', c: 1.3, ne: 3 },
  { n: '伪灵根', c: 1.0, ne: 4 }
];
var MUT = ['雷', '风', '冰'];
var WX = ['金', '木', '水', '火', '土'];
var PHYS = ['凡体', '先天道体', '剑灵体', '九阳圣体', '冰魄灵体', '玄阴体', '纯阳体', '混沌体'];
var PHYSD = ['无特殊', '修炼+50%', '剑悟+30%', '战伤+15%', '受伤-10%', '灵力+30', '灵力+30', '修炼+30%'];
var PATHS = [
  { n: '问道飞升', d: '悟道奇遇+50%' },
  { n: '逍遥长生', d: '情缘事件+60%' },
  { n: '快意恩仇', d: '战斗掉落提升' },
  { n: '守护所爱', d: '治疗灵药机缘提升' },
  { n: '问鼎天下', d: '声望加快' },
  { n: '随心所欲', d: '奇遇均衡' }
];
var TALENTS = [
  { n: '天资聪颖', d: '资质+3', cost: 1 },
  { n: '过目不忘', d: '悟性+3', cost: 1 },
  { n: '身轻如燕', d: '遁速+3', cost: 1 },
  { n: '天生道心', d: '道心+3', cost: 1 },
  { n: '气运加身', d: '仙缘+3', cost: 1 },
  { n: '神识过人', d: '神识+3', cost: 1 },
  { n: '百脉俱通', d: '灵力+50', cost: 1 },
  { n: '钢筋铁骨', d: '气血+80', cost: 1 },
  { n: '药理通神', d: '聚气丹+5', cost: 1 },
  { n: '桃花运', d: '仙缘+2', cost: 1 },
  { n: '体弱多病', d: '气血-50 回2点', cost: -2 }
];
var STATS = [['zz', '资质'], ['wx', '悟性'], ['ss', '神识'], ['ds', '遁速'], ['dx', '道心'], ['xy', '仙缘']];
var LOCS = ['青岳·山脚', '天机坊市', '后山剑冢', '南疆·赤炎'];
var SHOP = [
  { k: 'juqi', n: '聚气丹', p: 20, d: '气血20/灵力15' },
  { k: 'huixue', n: '回血丹', p: 80, d: '气血60' },
  { k: 'huiling', n: '回灵丹', p: 70, d: '灵力50' },
  { k: 'peiyuan', n: '培元丹', p: 600, d: '资质+1' },
  { k: 'ningshen', n: '凝神丹', p: 600, d: '悟性+1' },
  { k: 'zhuji', n: '筑基丹', p: 400, d: '大突破+15%' }
];
// ====== 剑修 ======
var JIAN_N = ['未入门', '剑势', '剑气', '剑心', '剑丹', '剑婴', '剑意', '剑尊'];
var JIAN_T = [0, 100, 300, 800, 2000, 5000, 12000, 30000];
var JIAN_P = {
  fan: { n: '凡剑', d: '剑招伤害+10%' },
  xian: { n: '仙剑', d: '伤害随功德提升' },
  mo: { n: '魔剑', d: '剑招伤害+20%' }
};
var INTENTS = [
  { k: 'haoran', n: '浩然剑意' },
  { k: 'xuesha', n: '血煞剑意' },
  { k: 'wuji', n: '无情剑意' },
  { k: 'tianhe', n: '天地剑意' },
  { k: 'jiesha', n: '诛邪剑意' }
];
var FLY = [
  { id: 'qingfeng', n: '青锋剑', atk: 15 },
  { id: 'zixiao', n: '紫霄剑', atk: 30 },
  { id: 'bingxin', n: '冰心剑', atk: 28 },
  { id: 'chiyao', n: '赤焰剑', atk: 32 },
  { id: 'zhuxian', n: '诛仙剑', atk: 90 }
];

var S = null;
var CG = null;
var SCREEN = 'title';
var TOAST = '';
var HAS_SAVE = false;
var STATUS_OPEN = false;
var NAMES = ['李长生', '楚凌霄', '叶青云', '林玄机', '苏观海', '墨听松', '萧逐月', '顾紫虚'];
var DAO = ['清微', '玄霄', '云舟', '太初', '灵墟', '忘机', '明尘', '扶摇', '青崖', '寒舟'];
var SYS8 = ['签到系统', '返利系统', '神级选择', '暴击系统', '万物解析', '无限推演', '轮回重生', '回收系统'];

function rnd(n) { return Math.floor(Math.random() * n); }
function rr(a, b) { return a + rnd(b - a + 1); }
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function season(m) { return ['春', '夏', '秋', '冬'][Math.floor((m % 12) / 3)]; }
function needXw() { return Math.round(80 * (S.realm + 1) * Math.pow(1.35, S.sub)); }
function realmName() { return REALM[S.realm] + '·' + SUB[S.sub]; }
function addLog(t) { S.log.unshift(t); if (S.log.length > 6) S.log.length = 6; }
function toast(t) { TOAST = t || ''; }
function modeObj(k) { for (var i = 0; i < MODES.length; i++) if (MODES[i].k === k) return MODES[i]; return MODES[0]; }
function jianName() { return JIAN_N[S.jian] || '未入门'; }
function intentName(k) { for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].k === k) return INTENTS[i].n; return ''; }
function flyById(id) { for (var i = 0; i < FLY.length; i++) if (FLY[i].id === id) return FLY[i]; return null; }
function flyByName(n) { for (var i = 0; i < FLY.length; i++) if (FLY[i].n === n) return FLY[i]; return null; }
function ensureSw() {
  if (!S.sw) S.sw = { zhao: {}, zl: {}, fly: '', flys: [], tomb: 0 };
  if (!S.sw.zhao) S.sw.zhao = {};
  if (!S.sw.zl) S.sw.zl = {};
  if (!S.sw.flys) S.sw.flys = [];
  return S.sw;
}
function flyAtk() {
  var f = S.sw && S.sw.fly ? flyById(S.sw.fly) : null;
  return f ? f.atk : 0;
}

// ====== 创角 ======
function newGame() {
  CG = { mode: 'normal', name: '', dao: '', gender: '男', age: 16, origin: 0, path: 0, lgi: 0, phys: 0, els: [], st: { zz: 1, wx: 1, ss: 1, ds: 1, dx: 1, xy: 1 }, pts: 60, tal: [] };
  applyLgi(); randomCG();
}
function cgCap() { return modeObj(CG.mode).cap; }
function cgTpts() { return modeObj(CG.mode).tp; }
function cgUsed() {
  var u = 0;
  for (var i = 0; i < CG.tal.length; i++) u += TALENTS[CG.tal[i]].cost;
  return u;
}
function applyLgi() {
  if (CG.lgi < 4) {
    CG.lg = CG.lgi; CG.mutant = false; CG.mut = '';
    CG.els = [];
    for (var i = 0; i < LGEN[CG.lg].ne; i++) CG.els.push(WX[i]);
  } else {
    CG.mutant = true; CG.mut = MUT[CG.lgi - 4]; CG.els = [];
  }
}
function cgLgText() {
  return CG.mutant ? ('变异·' + CG.mut + ' 系数1.8') : (LGEN[CG.lg].n + '·' + CG.els.join('') + ' 系数' + LGEN[CG.lg].c);
}
function randomCG() {
  CG.mode = MODES[rnd(MODES.length)].k;
  CG.name = NAMES[rnd(NAMES.length)];
  CG.dao = DAO[rnd(DAO.length)];
  CG.gender = ['男', '女', '自定义'][rnd(3)];
  CG.age = rr(16, 24);
  CG.origin = rnd(ORIG.length);
  CG.path = rnd(PATHS.length);
  CG.lgi = rnd(4 + MUT.length);
  applyLgi();
  CG.phys = rnd(PHYS.length);
  CG.st = { zz: 1, wx: 1, ss: 1, ds: 1, dx: 1, xy: 1 };
  CG.pts = 60;
  var cap = cgCap();
  while (CG.pts > 0) {
    var k = STATS[rnd(STATS.length)][0];
    if (CG.st[k] < cap) { CG.st[k]++; CG.pts--; }
  }
  CG.tal = [];
  var tp = cgTpts();
  for (var i = 0; i < TALENTS.length; i++) {
    if (TALENTS[i].cost > 0 && tp >= TALENTS[i].cost && rnd(100) < 40) { CG.tal.push(i); tp -= TALENTS[i].cost; }
  }
}

function finalize() {
  var nm = (CG.name || '').trim() || NAMES[rnd(NAMES.length)];
  S = {
    name: nm, dao: CG.dao || DAO[rnd(DAO.length)], mode: CG.mode, origin: CG.origin, path: CG.path,
    lg: CG.lg, mutant: CG.mutant, mut: CG.mut, els: CG.els.slice(), lgCoef: CG.mutant ? 1.8 : LGEN[CG.lg].c,
    phys: CG.phys, t: 0, age: CG.age, realm: 0, sub: 0, xw: 0,
    mq: 100, qx: 100, ml: 60, ll: 60,
    sy: 100, ls: 50, gd: 0, yl: 0, rep: 0,
    zz: CG.st.zz, wx: CG.st.wx, ss: CG.st.ss, ds: CG.st.ds, dx: CG.st.dx, xy: CG.st.xy,
    jian: 0, jianwu: 0, jianPath: '', swordIntent: '', gf: '', yao: false,
    sw: { zhao: {}, zl: {}, fly: '', flys: [], tomb: 0 },
    inv: { '聚气丹': 3 }, loc: 0, log: [], battle: null, dead: false, cause: '', view: 'story',
    title: '青岳山脚', text: '入道之年，你立于青岳山脚石屋前。\n怀中一部《聚气诀》、三枚聚气丹、五十块灵石。', choices: []
  };
  var o = S.origin;
  if (o === 0) S.dx += 2;
  else if (o === 1) S.mq += 20;
  else if (o === 2) { S.ls += 300; S.xy += 1; }
  else if (o === 3) S.rep += 20;
  else if (o === 4) { S.dx += 1; S.wx += 1; }
  else if (o === 5) S.gf = '玄阶功法·家传';
  else if (o === 6) S.ds += 2;
  else if (o === 7) S.wx += 3;
  else if (o === 8) S.zz += 2;
  else if (o === 9) {
    if (S.xy >= 12 && rnd(100) < 40) { S.yao = true; addLog('妖族血脉觉醒'); }
    else { S.origin = 6; S.ds += 2; addLog('血脉微弱，流落市井'); }
  }
  if (S.phys === 5 || S.phys === 6) S.ml += 30;
  for (var i = 0; i < CG.tal.length; i++) {
    var ti = CG.tal[i];
    if (ti === 0) S.zz += 3;
    else if (ti === 1) S.wx += 3;
    else if (ti === 2) S.ds += 3;
    else if (ti === 3) S.dx += 3;
    else if (ti === 4) S.xy += 3;
    else if (ti === 5) S.ss += 3;
    else if (ti === 6) S.ml += 50;
    else if (ti === 7) S.mq += 80;
    else if (ti === 8) S.inv['聚气丹'] = (S.inv['聚气丹'] || 0) + 5;
    else if (ti === 9) S.xy += 2;
    else if (ti === 10) S.mq = Math.max(10, S.mq - 50);
  }
  if (S.mode === 'longaotian') {
    S.zz += 3; S.wx += 3; S.dx += 10; S.xy += 3; S.ls += 100;
    S.sys8 = SYS8[rnd(SYS8.length)];
    addLog('龙傲天模式：绑定「' + S.sys8 + '」');
  }
  if (S.mode === 'honghuang') { S.sy = 50; S.zz += 2; S.wx += 2; }
  if (S.age > S.sy - 30) S.age = Math.max(16, S.sy - 30);
  S.qx = S.mq; S.ll = S.ml;
  addLog('踏入仙门，道号「' + S.dao + '」');
  SCREEN = 'game'; S.view = 'story';
  save();
}

function areaOf() { return LOCS[S.loc]; }
function openSword() {
  if (S) save();
  try { router.push({ uri: 'pages/sword/sword' }); } catch (e) { toast('打开失败'); }
}

function gainJw(g) {
  S.jianwu += g;
  while (S.jian < 7 && S.jianwu >= JIAN_T[S.jian + 1]) {
    S.jian++;
    addLog('剑道精进，臻至「' + JIAN_N[S.jian] + '」');
    if (S.jian === 3 && !S.jianPath) addLog('剑心初成，可择剑路');
    if (S.jian === 6 && !S.swordIntent) addLog('剑意将成，可觉醒剑意');
  }
}
function monthlyJian() {
  var g = (2 + rnd(4)) * (1 + S.wx * 0.03);
  if (S.phys === 2) g *= 1.3;
  if (S.loc === 2) g *= 2;
  gainJw(Math.round(g));
}

function advanceMonth() {
  S.t++;
  if (S.t % 12 === 0) S.age++;
  if (S.age >= S.sy) { S.dead = true; S.cause = '寿元耗尽，坐化而亡'; return false; }
  monthlyJian();
  return true;
}

function gainXw(base) {
  var coef = (S.lgCoef || 1) * (1 + S.wx * 0.015);
  if (S.phys === 1) coef *= 1.5;
  if (S.phys === 7) coef *= 1.3;
  if (S.gf) coef *= 1.15;
  var g = Math.max(1, Math.round(base * coef * (0.85 + Math.random() * 0.3)));
  S.xw += g;
  return g;
}

function cultivate(mult) {
  if (!advanceMonth()) return;
  var g = gainXw((8 + S.realm * 4) * mult);
  S.view = 'story'; S.title = areaOf();
  S.text = '你盘膝打坐，吐纳灵气，修为 +' + g + '。\n（修为 ' + S.xw + ' / ' + needXw() + '）';
  S.choices = [];
  addLog('修炼一月，修为+' + g);
  save();
}

function cultivateSword() {
  if (!advanceMonth()) return;
  var g = Math.round((20 + rnd(30)) * (1 + S.wx * 0.05) * (S.phys === 2 ? 1.3 : 1) * (S.loc === 2 ? 2 : 1));
  gainJw(g);
  S.view = 'story'; S.title = '修剑悟剑';
  S.text = '你潜心修剑一月，剑道感悟 +' + g + '。\n剑境：' + jianName() + '（剑悟 ' + S.jianwu + (S.jian < 7 ? '/' + JIAN_T[S.jian + 1] : '') + '）';
  S.choices = [];
  addLog('修剑一月，剑悟+' + g);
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
      S.text = '轰然一声，桎梏破碎，你踏入「' + REALM[S.realm] + '」之境！\n气血灵力上限大增，寿元 +80。';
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
    S.text = '冲击失败（成功率 ' + rate + '%），气机反噬，修为 -' + lose + '。';
    addLog('突破失败，修为-' + lose);
  }
  S.choices = [];
  save();
}

function explore() {
  if (!advanceMonth()) return;
  if (S.dead) { S.battle = null; S.view = 'story'; return; }
  if (rnd(100) < 35) { startBattle(0); return; }
  triggerEvent(rnd(EVENTS.length));
}

function triggerEvent(i) {
  S.view = 'event';
  S.event = EVENTS[i];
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
  var b = S.battle;
  if (!b) return;
  if (win) {
    var sw = ensureSw();
    if (b.tomb) {
      var f = b.tomb, jw = 30 * f, ls = 20 * f;
      S.ls += ls;
      gainJw(jw);
      if (sw.tomb < f) sw.tomb = f;
      var extra = '';
      if (b.drop) {
        var fd = flyByName(b.drop);
        if (fd && sw.flys.indexOf(fd.id) < 0) { sw.flys.push(fd.id); extra = '，得飞剑「' + b.drop + '」'; }
      }
      S.title = '剑冢第' + f + '层通过';
      S.text = '击败「' + b.n + '」，剑悟+' + jw + ' 灵石+' + ls + extra + '。';
      addLog('剑冢第' + f + '层通过');
    } else {
      var g = Math.round(10 + S.realm * 6) + rnd(6);
      S.xw += g;
      var ls2 = rr(10, 30) + S.realm * 10;
      S.ls += ls2;
      S.title = '战斗胜利';
      S.text = '击败「' + b.n + '」，修为+' + g + ' 灵石+' + ls2 + '。';
      addLog('击败' + b.n);
    }
  } else {
    S.dead = true;
    S.cause = '死于「' + b.n + '」之手，身死道消';
    addLog('身死于' + b.n);
  }
  S.battle = null; S.view = 'story'; S.choices = [];
  save();
}

function battleAct(a) {
  var b = S.battle;
  if (!b) { S.view = 'story'; return; }
  if (a === 'atk') {
    var base = 10 + S.realm * 6 + S.zz * 1.2 + flyAtk() * 0.6;
    if (S.phys === 3) base *= 1.15;
    var dmg = Math.max(1, Math.round(base * (0.8 + Math.random() * 0.4)));
    b.hp -= dmg;
    b.log.push('你出手，造成 ' + dmg + ' 点伤害');
    if (b.hp <= 0) { endBattle(true); return; }
    enemyTurn();
  } else if (a === 'def') {
    b.log.push('你凝神防御，伤害减半');
    b.guard = true;
    enemyTurn();
  } else if (a === 'dan') {
    if (S.inv['聚气丹'] > 0) {
      S.inv['聚气丹']--;
      if (S.inv['聚气丹'] <= 0) delete S.inv['聚气丹'];
      S.qx = Math.min(S.mq, S.qx + 20); S.ll = Math.min(S.ml, S.ll + 15);
      b.log.push('服丹，气血+20 灵力+15');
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
  if (S.swordIntent === 'wuji') dmg = Math.max(1, Math.round(dmg * 0.85));
  if (S.phys === 4) dmg = Math.max(1, Math.round(dmg * 0.9));
  if (b.guard) { dmg = Math.max(1, Math.floor(dmg / 2)); b.guard = false; }
  S.qx -= dmg;
  b.log.push(b.n + '反击，你受到 ' + dmg + ' 点伤害');
  if (S.qx <= 0) { S.qx = 0; endBattle(false); return; }
  save();
}

function useItem(name) {
  if (!S.inv[name]) return;
  if (name === '聚气丹') { S.qx = Math.min(S.mq, S.qx + 20); S.ll = Math.min(S.ml, S.ll + 15); }
  else if (name === '回血丹') S.qx = Math.min(S.mq, S.qx + 60);
  else if (name === '回灵丹') S.ll = Math.min(S.ml, S.ll + 50);
  else if (name === '培元丹') S.zz = Math.min(99, S.zz + 1);
  else if (name === '凝神丹') S.wx = Math.min(99, S.wx + 1);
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

function normS(s) {
  if (!s) return s;
  if (s.jian == null) s.jian = 0;
  if (s.jianwu == null) s.jianwu = 0;
  if (!s.jianPath) s.jianPath = '';
  if (!s.swordIntent) s.swordIntent = '';
  if (s.rep == null) s.rep = 0;
  if (!s.els) s.els = [];
  if (s.lgCoef == null) s.lgCoef = LGEN[s.lg || 0].c;
  if (s.path == null) s.path = 0;
  if (s.mutant == null) s.mutant = false;
  ensureSw();
  return s;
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
              S = s; normS(S); S.dead = false; S.battle = null; S.view = 'story'; S.choices = []; S.event = null;
              if (!S.text) S.text = '';
              if (!S.title) S.title = areaOf();
              SCREEN = 'game';
              toast('读取存档成功');
            } else toast('没有存档');
          } catch (e) { toast('存档损坏'); }
        } else toast('没有存档');
      },
      fail: function () { toast('没有存档'); }
    });
  } catch (e) {}
}

// ====== 事件表（精简版） ======
var EVENTS = [
  { t: '悬崖古洞', x: '绝壁藤蔓后藏着一个古洞，石台上有一枚蒙尘玉简。', c: [
    { l: '参悟玉简', f: function () { var g = gainXw(30); S.wx += 1; return '修为+' + g + ' 悟性+1'; } },
    { l: '搜刮暗格', f: function () { var z = rr(30, 80); S.ls += z; return '得灵石' + z; } },
    { l: '离开', f: function () { return '你谨慎离去。'; } }
  ] },
  { t: '灵泉浴身', x: '林间灵泉雾气蒸腾，灵气逼人。', c: [
    { l: '沐浴', f: function () { S.mq += 10; S.qx = S.mq; S.ml += 5; S.ll = S.ml; return '气血上限+10 灵力上限+5，状态回满。'; } },
    { l: '取水换石', f: function () { S.ls += rr(20, 50); return '得灵石若干。'; } }
  ] },
  { t: '施救伤修', x: '路旁一名散修重伤垂危，向你求救。', c: [
    { l: '出手相救', f: function () { S.gd += 3; S.xw += 15; return '功德+3 修为+15'; } },
    { l: '夺其储物袋', f: function () { S.ls += rr(50, 120); S.yl += 3; return '灵石入袋，业力+3'; } },
    { l: '视而不见', f: function () { return '你继续赶路。'; } }
  ] },
  { t: '妖兽袭扰', x: '一头妖兽拦住去路，龇牙低吼！', c: [
    { l: '迎战', f: function () { startBattle(0); return ''; } },
    { l: '躲避', f: function () { S.qx = Math.max(1, S.qx - 15); return '气血-15'; } }
  ] },
  { t: '古剑遗冢', x: '剑冢深处，一柄残剑插在石中，剑意森然。', c: [
    { l: '感悟剑意', f: function () { S.xw += 25; S.dx += 1; gainJw(30); return '修为+25 道心+1 剑悟+30'; } },
    { l: '拔剑', f: function () { if (rnd(100) < 60) { S.xw += 40; gainJw(50); return '修为+40 剑悟+50'; } S.qx = Math.max(1, S.qx - 20); return '剑意反噬，气血-20'; } }
  ] },
  { t: '月夜悟道', x: '月华如水，你静坐山崖，心中忽有所感。', c: [
    { l: '沉心参悟', f: function () { var g = gainXw(45); S.dx += 1; return '修为+' + g + ' 道心+1'; } },
    { l: '歇息', f: function () { return '夜深露重，回屋歇息。'; } }
  ] }
];

// ====== 视图模型 ======
function makeBattleItems() {
  var items = [
    { tag: '攻', label: '出手攻击', act: 'bat:atk' },
    { tag: '守', label: '凝神防御', act: 'bat:def' },
    { tag: '丹', label: '聚气丹（余' + (S.inv['聚气丹'] || 0) + '）', act: 'bat:dan' }
  ];
  items.push({ tag: '遁', label: '寻隙遁走', act: 'bat:flee' });
  return items;
}

function buildVM() {
  var vm = { screen: SCREEN, toast: TOAST, hasSave: HAS_SAVE, statusOpen: STATUS_OPEN, statusRows: [], create: {}, top: { time: '', loc: '' }, qs: [], title: '', text: '', items: [], log: [], battle: null, dead: false };
  TOAST = '';
  if (SCREEN === 'title') return vm;
  if (SCREEN === 'create' && CG) {
    vm.title = '开局创角';
    var ci = [];
    ci.push({ tag: '模式', label: modeObj(CG.mode).n, sub: modeObj(CG.mode).d + ' 上限' + cgCap(), act: 'c:mode' });
    ci.push({ tag: '姓名', label: CG.name + '·' + CG.dao, sub: '点按随机', act: 'c:name' });
    ci.push({ tag: '性别', label: CG.gender, sub: '点按切换', act: 'c:gender' });
    ci.push({ tag: '年龄', label: CG.age + '岁', sub: '寿元' + (CG.mode === 'honghuang' ? 50 : 100) + '年', act: 'c:age' });
    ci.push({ tag: '出身', label: ORIG[CG.origin].n, sub: ORIG[CG.origin].d, act: 'c:origin' });
    ci.push({ tag: '道途', label: PATHS[CG.path].n, sub: PATHS[CG.path].d, act: 'c:path' });
    ci.push({ tag: '灵根', label: cgLgText(), sub: '天地真伪/变异雷风冰', act: 'c:lg' });
    ci.push({ tag: '体质', label: PHYS[CG.phys], sub: PHYSD[CG.phys], act: 'c:phys' });
    ci.push({ tag: '六维', label: '剩余 ' + CG.pts + ' 点', sub: '点各项+1 上限' + cgCap(), act: 'c:none' });
    for (var si = 0; si < STATS.length; si++) {
      var sk = STATS[si];
      ci.push({ tag: '加点', label: sk[1] + ' ' + CG.st[sk[0]], sub: '点按+1（剩' + CG.pts + '）', act: 'c:st:' + sk[0] });
    }
    ci.push({ tag: '重置', label: '重置六维', sub: '恢复60点', act: 'c:str' });
    ci.push({ tag: '天赋', label: '已用 ' + cgUsed() + '/' + cgTpts() + ' 点', sub: '点下方天赋选/取消', act: 'c:none' });
    for (var ti = 0; ti < TALENTS.length; ti++) {
      var tl = TALENTS[ti];
      ci.push({ tag: CG.tal.indexOf(ti) >= 0 ? '已选' : '天赋', label: tl.n + (tl.cost > 0 ? '(' + tl.cost + '点)' : '(+2点)'), sub: tl.d, act: 'c:tal:' + ti });
    }
    vm.items = ci;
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
      { k: '功德/业力', v: S.gd + '/' + S.yl },
      { k: '声望', v: '' + (S.rep || 0) },
      { k: '资质/悟性', v: S.zz + '/' + S.wx },
      { k: '神识/遁速', v: S.ss + '/' + S.ds },
      { k: '道心/仙缘', v: S.dx + '/' + S.xy },
      { k: '灵根', v: (S.mutant ? '变异·' + S.mut : LGEN[S.lg].n + '·' + (S.els || []).join('')) + ' x' + (S.lgCoef || 1) },
      { k: '体质', v: PHYS[S.phys] + (S.yao ? '·妖' : '') },
      { k: '出身/道途', v: ORIG[S.origin].n + '/' + PATHS[S.path || 0].n },
      { k: '剑境', v: jianName() + '（剑悟' + S.jianwu + '）' },
      { k: '剑路/剑意', v: (S.jianPath ? JIAN_P[S.jianPath].n : '无') + '/' + (S.swordIntent ? intentName(S.swordIntent) : '无') }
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
    vm.text = S.cause + '\n\n道号：' + S.dao + '\n境界：' + realmName() + '\n享年：' + S.age + ' 岁\n功德' + S.gd + ' 业力' + S.yl + '\n\n大道无情，来世再修。';
    vm.items = [
      { tag: '转世', label: '转世重修', act: 'renew' },
      { tag: '返回', label: '返回标题', act: 'title' }
    ];
    return vm;
  }
  if (S.view === 'battle' && S.battle) {
    var b = S.battle;
    vm.title = '战斗 · ' + b.n;
    vm.text = '你（' + realmName() + '） VS ' + b.n + '\n气血 ' + Math.max(0, Math.ceil(S.qx)) + '/' + S.mq + '　敌血 ' + Math.max(0, b.hp) + '/' + b.max + '\n\n' + b.log.join('\n');
    vm.battle = true;
    vm.items = makeBattleItems();
    return vm;
  }
  if (S.view === 'event' && S.event) {
    var ev = S.event;
    vm.title = ev.t; vm.text = ev.x;
    for (var i = 0; i < ev.c.length; i++) vm.items.push({ tag: '抉择', label: ev.c[i].l, act: 'ev:' + i });
    return vm;
  }
  if (S.view === 'shop') {
    vm.title = '天机坊市'; vm.text = '灵石：' + S.ls;
    for (var i2 = 0; i2 < SHOP.length; i2++) {
      var it = SHOP[i2];
      vm.items.push({ tag: it.p + '石', label: it.n, sub: it.d, act: 'buy:' + it.k });
    }
    vm.items.push({ tag: '返回', label: '返回', act: 'back' });
    return vm;
  }
  if (S.view === 'bag') {
    vm.title = '乾坤袋'; vm.text = '点按服食';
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
    vm.title = '云游四方'; vm.text = '耗时一月\n当前：' + areaOf();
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
      { tag: '剑冢', label: '前往后山剑冢', sub: S.loc === 2 ? '已在此地·修剑双倍' : '耗时一月', act: 'travel:2' },
      { tag: '剑修', label: '剑修面板', sub: '剑境/剑招/飞剑/剑冢', act: 'view:sword' },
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
    vm.text = '· 每月一行：修炼/修剑/历练/行善/调息推进一月。\n· 修为满可突破，圆满后为大突破。\n· 修剑得剑悟→升剑境；剑心择剑路，剑意觉醒剑意；剑招战斗中使用；剑冢逐层得飞剑。\n· 后山剑冢修剑剑悟翻倍。';
    vm.items = [{ tag: '返回', label: '返回', act: 'back' }];
    return vm;
  }
  // 主界面
  vm.title = S.title || areaOf();
  vm.text = S.text || '';
  var full = S.xw >= needXw();
  vm.items = [
    { tag: '修炼', label: full ? '打坐修炼（修为已满）' : '打坐修炼一月', act: 'cult' },
    { tag: '剑道', label: '修剑悟剑一月', sub: '剑悟+ 剑境精进', act: 'sw' },
    { tag: '历练', label: '外出历练（一月）', act: 'adv' },
    { tag: '闭关', label: '闭关苦修（六月）', act: 'bg' },
    { tag: '调息', label: '调息回血回灵（一月）', act: 'rest' },
    { tag: '行善', label: '行善积德（一月）', act: 'good' }
  ];
  if (full) vm.items.push({ tag: '突破', label: S.sub < 3 ? '冲击小境界突破' : '大境界突破', act: 'brk' });
  vm.items.push({ tag: '坊市', label: '天机坊市', act: 'view:shop' });
  vm.items.push({ tag: '背包', label: '乾坤袋', act: 'view:bag' });
  vm.items.push({ tag: '云游', label: '云游四方', act: 'view:map' });
  vm.items.push({ tag: '更多', label: '更多', act: 'view:more' });
  return vm;
}

function act(a) {
  if (!a) return;
  try {
    if (a === 'new') { newGame(); SCREEN = 'create'; }
    else if (a === 'reroll') randomCG();
    else if (a === 'confirm') finalize();
    else if (a === 'title') { S = null; SCREEN = 'title'; STATUS_OPEN = false; }
    else if (a === 'load') load();
    else if (a === 'save') { save(); toast('已存档'); }
    else if (a === 'help') S.view = 'help';
    else if (a === 'back') { S.view = 'story'; S.title = areaOf(); S.text = ''; S.choices = []; }
    else if (a === 'renew') { newGame(); SCREEN = 'create'; S = null; }
    else if (a === 'cult') { if (S && !S.dead) cultivate(1); }
    else if (a === 'sw') { if (S && !S.dead) cultivateSword(); }
    else if (a === 'adv') { if (S && !S.dead) explore(); }
    else if (a === 'bg') { if (S && !S.dead) biguan(); }
    else if (a === 'rest') { if (S && !S.dead) rest(); }
    else if (a === 'good') { if (S && !S.dead) dogood(); }
    else if (a === 'brk') { if (S && !S.dead) tryBreak(); }
    else if (a === 'view:sword') openSword();
    else if (a.indexOf('view:') === 0) S.view = a.slice(5);
    else if (a.indexOf('travel:') === 0) travel(parseInt(a.slice(7), 10));
    else if (a.indexOf('use:') === 0) useItem(a.slice(4));
    else if (a.indexOf('buy:') === 0) buy(a.slice(4));
    else if (a.indexOf('ev:') === 0) chooseEvent(parseInt(a.slice(3), 10));
    else if (a.indexOf('bat:') === 0) battleAct(a.slice(4));
    else if (a.indexOf('c:') === 0) createAct(a.slice(2));
    if (S && !S.dead && SCREEN === 'game') save();
  } catch (e) {
    toast('异常: ' + (e && e.message ? e.message : e));
  }
}

function createAct(b) {
  if (!CG) return;
  if (b === 'mode') {
    var mi = 0;
    for (var i = 0; i < MODES.length; i++) if (MODES[i].k === CG.mode) mi = i;
    CG.mode = MODES[(mi + 1) % MODES.length].k;
  } else if (b === 'name') {
    CG.name = NAMES[rnd(NAMES.length)];
    CG.dao = DAO[rnd(DAO.length)];
  } else if (b === 'gender') {
    var gs = ['男', '女', '自定义'];
    CG.gender = gs[(gs.indexOf(CG.gender) + 1) % 3];
  } else if (b === 'age') {
    var cap = Math.min(60, (CG.mode === 'honghuang' ? 50 : 100) - 30);
    CG.age = CG.age >= cap ? 16 : CG.age + 1;
  } else if (b === 'origin') CG.origin = (CG.origin + 1) % ORIG.length;
  else if (b === 'path') CG.path = (CG.path + 1) % PATHS.length;
  else if (b === 'lg') { CG.lgi = (CG.lgi + 1) % (4 + MUT.length); applyLgi(); }
  else if (b === 'phys') CG.phys = (CG.phys + 1) % PHYS.length;
  else if (b === 'str') {
    var keys = Object.keys(CG.st);
    for (var k = 0; k < keys.length; k++) CG.st[keys[k]] = 1;
    CG.pts = 60;
  } else if (b.indexOf('st:') === 0) {
    var sk = b.slice(3);
    if (CG.pts <= 0) { toast('点数已用完'); return; }
    if (CG.st[sk] >= cgCap()) { toast('已达模式上限'); return; }
    CG.st[sk]++; CG.pts--;
  } else if (b.indexOf('tal:') === 0) {
    var ti = parseInt(b.slice(4), 10);
    var pos = CG.tal.indexOf(ti);
    if (pos >= 0) CG.tal.splice(pos, 1);
    else {
      var tc = TALENTS[ti].cost;
      if (tc > 0 && cgUsed() + tc > cgTpts()) { toast('天赋点不足'); return; }
      CG.tal.push(ti);
    }
  }
}

export default {
  data: { vm: buildVM(), statusOpen: false, statusRows: [] },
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
  onShow() {
    var vm = this;
    if (SCREEN !== 'game') { this.vm = buildVM(); return; }
    try {
      file.readText({
        uri: SAVE_URI,
        success: function (d) {
          try {
            if (d && d.text) { var x = JSON.parse(d.text); if (x && x.name) { S = normS(x); S.battle = null; S.event = null; S.view = 'story'; S.choices = []; } }
          } catch (e) {}
          vm.vm = buildVM();
        },
        fail: function () { vm.vm = buildVM(); }
      });
    } catch (e) { this.vm = buildVM(); }
  },
  onHide() { if (S && !S.dead) save(); },
  tap(i) {
    var it = this.vm.items[i];
    if (!it) return;
    act(it.act);
    this.refresh();
  },
  tapStr(a) { act(a); this.refresh(); },
  refresh() {
    if (STATUS_OPEN) this.statusRows = buildVM().statusRows;
    this.vm = buildVM();
  },
  toggleStatus() {
    STATUS_OPEN = !STATUS_OPEN;
    if (STATUS_OPEN) this.statusRows = buildVM().statusRows;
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
