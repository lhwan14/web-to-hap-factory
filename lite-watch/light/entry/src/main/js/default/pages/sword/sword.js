import file from '@system.file';
import router from '@ohos.router';

var SAVE_URI = 'internal://app/wd_save.json';
var JIAN_N = ['未入门', '剑势', '剑气', '剑心', '剑丹', '剑婴', '剑意', '剑尊'];
var JIAN_T = [0, 100, 300, 800, 2000, 5000, 12000, 30000];
var JIAN_P = {
  fan: { n: '凡剑', d: '剑招伤害+10%' },
  xian: { n: '仙剑', d: '伤害随功德提升' },
  mo: { n: '魔剑', d: '剑招伤害+20%' }
};
var INTENTS = [
  { k: 'haoran', n: '浩然剑意', d: '气血上限+10%' },
  { k: 'xuesha', n: '血煞剑意', d: '剑招伤害+15%' },
  { k: 'wuji', n: '无情剑意', d: '受伤-15%' },
  { k: 'tianhe', n: '天地剑意', d: '剑招耗灵-20%' },
  { k: 'jiesha', n: '诛邪剑意', d: '剑招伤害+10%' }
];
var SZ = [
  { id: 'ci_jian', n: '刺剑式', lv: 2, cost: 6, pow: 1.0, d: '一刺快准' },
  { id: 'liao_jian', n: '撩剑式', lv: 2, cost: 9, pow: 1.15, d: '自下撩起' },
  { id: 'pi_shan', n: '劈山式', lv: 3, cost: 11, pow: 1.25, d: '力劈如山' },
  { id: 'liu_yun', n: '流云剑', lv: 4, cost: 14, pow: 1.55, d: '剑走流云' },
  { id: 'duan_shui', n: '断水式', lv: 4, cost: 16, pow: 1.65, d: '一剑分水' },
  { id: 'jing_lei', n: '惊雷剑', lv: 5, cost: 18, pow: 1.85, d: '剑出如雷' },
  { id: 'luo_xing', n: '落星剑', lv: 6, cost: 26, pow: 2.25, d: '剑如流星' },
  { id: 'lie_kong', n: '裂空斩', lv: 7, cost: 30, pow: 2.55, d: '一剑裂空' },
  { id: 'tai_xu', n: '太虚剑典', lv: 8, cost: 42, pow: 3.10, d: '太虚一击' },
  { id: 'wan_jian_gui', n: '万剑归墟', lv: 9, cost: 60, pow: 4.0, d: '万剑成空' },
  { id: 'tian_wai', n: '天外飞仙', lv: 9, cost: 70, pow: 4.5, d: '剑从天来' }
];
var FLY = [
  { id: 'qingfeng', n: '青锋剑', atk: 15, p: 600, d: '入门飞剑' },
  { id: 'zixiao', n: '紫霄剑', atk: 30, p: 2400, d: '雷属性' },
  { id: 'bingxin', n: '冰心剑', atk: 28, p: 2400, d: '冰属性' },
  { id: 'chiyao', n: '赤焰剑', atk: 32, p: 2800, d: '火属性' },
  { id: 'zhuxian', n: '诛仙剑', atk: 90, p: 15000, d: '四剑之首' }
];
var TOMB = [
  { f: 1, n: '入门剑灵', hp: 80, atk: 12, drop: '青锋剑' },
  { f: 2, n: '凡剑守卫', hp: 150, atk: 20, drop: '' },
  { f: 3, n: '气剑使者', hp: 240, atk: 30, drop: '紫霄剑' },
  { f: 4, n: '心剑试炼', hp: 360, atk: 42, drop: '' },
  { f: 5, n: '丹剑守护', hp: 520, atk: 58, drop: '冰心剑' },
  { f: 6, n: '婴剑卫', hp: 720, atk: 78, drop: '' },
  { f: 7, n: '意剑执事', hp: 980, atk: 105, drop: '赤焰剑' },
  { f: 8, n: '尊剑使', hp: 1300, atk: 140, drop: '' },
  { f: 9, n: '剑仙守门', hp: 1700, atk: 190, drop: '诛仙剑' },
  { f: 10, n: '剑圣残影', hp: 2400, atk: 260, drop: '' }
];
var REALM = ['炼气', '筑基', '结晶', '金丹', '具灵', '元婴', '化神', '悟道', '羽化', '登仙'];
var SUB = ['初期', '中期', '后期', '圆满'];

var S = null;
var VIEW = 'sword';
var TOAST = '';
var READY = false;

function rnd(n) { return Math.floor(Math.random() * n); }
function toast(t) { TOAST = t || ''; }
function addLog(t) { if (S) { S.log.unshift(t); if (S.log.length > 6) S.log.length = 6; } }
function realmName() { return REALM[S.realm] + '·' + SUB[S.sub]; }
function needXw() { return Math.round(80 * (S.realm + 1) * Math.pow(1.35, S.sub)); }
function jianName() { return JIAN_N[S.jian] || '未入门'; }
function intentName(k) { for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].k === k) return INTENTS[i].n; return ''; }
function flyById(id) { for (var i = 0; i < FLY.length; i++) if (FLY[i].id === id) return FLY[i]; return null; }
function flyByName(n) { for (var i = 0; i < FLY.length; i++) if (FLY[i].n === n) return FLY[i]; return null; }
function zhaoById(id) { for (var i = 0; i < SZ.length; i++) if (SZ[i].id === id) return SZ[i]; return null; }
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
function gainJw(g) {
  S.jianwu += g;
  while (S.jian < 7 && S.jianwu >= JIAN_T[S.jian + 1]) {
    S.jian++;
    addLog('剑道精进，臻至「' + JIAN_N[S.jian] + '」');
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
function save() {
  if (!S) return;
  try {
    file.writeText({
      uri: SAVE_URI,
      text: JSON.stringify(S, function (k, v) { if (k === 'event' || typeof v === 'function') return undefined; return v; }),
      success: function () {}, fail: function () {}
    });
  } catch (e) {}
}
function zhaoCost(z) { return Math.round(z.cost * (S.swordIntent === 'tianhe' ? 0.8 : 1)); }
function zhaoDmg(z) {
  var sw = ensureSw();
  var lv = sw.zl[z.id] || 0;
  var base = 10 + S.realm * 6 + S.zz * 1.2 + S.jianwu * 0.08 + flyAtk() * 0.6;
  if (S.phys === 3) base *= 1.15;
  var m = 1;
  if (S.jianPath === 'fan') m *= 1.1;
  else if (S.jianPath === 'mo') m *= 1.2;
  else if (S.jianPath === 'xian') m *= 1 + Math.min(0.5, S.gd / 200);
  if (S.swordIntent === 'xuesha') m *= 1.15;
  else if (S.swordIntent === 'jiesha') m *= 1.1;
  return Math.max(1, Math.round(base * z.pow * (1 + lv * 0.12) * m * (0.85 + Math.random() * 0.3)));
}

function endBattle(win) {
  var b = S.battle;
  if (!b) return;
  var sw = ensureSw();
  if (win) {
    var f = b.tomb, jw = 30 * f, ls = 20 * f;
    S.ls += ls;
    gainJw(jw);
    if (sw.tomb < f) sw.tomb = f;
    var extra = '';
    if (b.drop) {
      var fd = flyByName(b.drop);
      if (fd && sw.flys.indexOf(fd.id) < 0) { sw.flys.push(fd.id); extra = '，得飞剑「' + b.drop + '」'; }
    }
    S.battle = null; VIEW = 'result';
    S.title = '剑冢第' + f + '层通过';
    S.text = '击败「' + b.n + '」，剑悟+' + jw + ' 灵石+' + ls + extra + '。';
    addLog('剑冢第' + f + '层通过');
  } else {
    S.dead = true;
    S.cause = '死于「' + b.n + '」之手，身死道消';
    S.battle = null; VIEW = 'result';
    S.title = '结局 · 道消';
    S.text = S.cause + '\n境界：' + realmName() + '\n享年：' + S.age + '岁';
    addLog('身死于' + b.n);
  }
  save();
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

function battleAct(a) {
  var b = S.battle;
  if (!b) { VIEW = 'sword'; return; }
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
    } else toast('没有聚气丹了');
  } else if (a.indexOf('z:') === 0) {
    var z = zhaoById(a.slice(2));
    if (!z || !ensureSw().zhao[z.id]) return;
    var c = zhaoCost(z);
    if (S.ll < c) { toast('灵力不足'); return; }
    S.ll -= c;
    var zd = zhaoDmg(z);
    b.hp -= zd;
    b.log.push('「' + z.n + '」造成 ' + zd + ' 伤害');
    if (b.hp <= 0) { endBattle(true); return; }
    enemyTurn();
  } else if (a === 'flee') {
    if (rnd(100) < 55) { S.battle = null; VIEW = 'sword'; addLog('从战斗中遁走'); save(); }
    else { b.log.push('遁走失败！'); enemyTurn(); }
  }
  if (S.battle && S.battle.log.length > 3) S.battle.log.splice(0, S.battle.log.length - 3);
}

function cultivateSword() {
  if (!advanceMonth()) { save(); return; }
  var g = Math.round((20 + rnd(30)) * (1 + S.wx * 0.05) * (S.phys === 2 ? 1.3 : 1) * (S.loc === 2 ? 2 : 1));
  gainJw(g);
  addLog('修剑一月，剑悟+' + g);
  S.title = '修剑悟剑';
  S.text = '你潜心修剑一月，剑道感悟 +' + g + '。\n剑境：' + jianName() + '（剑悟 ' + S.jianwu + (S.jian < 7 ? '/' + JIAN_T[S.jian + 1] : '') + '）';
  toast('剑悟+' + g);
  save();
}

function startTomb(f) {
  var L = null;
  for (var i = 0; i < TOMB.length; i++) if (TOMB[i].f === f) L = TOMB[i];
  if (!L) return;
  if (f > ensureSw().tomb + 1) { toast('需先通关上一层'); return; }
  S.battle = { n: '第' + f + '层·' + L.n, hp: L.hp, max: L.hp, atk: L.atk, log: ['守关者：' + L.n], tomb: f, drop: L.drop };
  VIEW = 'battle';
  addLog('挑战剑冢第' + f + '层');
  save();
}

function learnZhao(id) {
  var z = zhaoById(id);
  if (!z) return;
  var sw = ensureSw();
  if (sw.zhao[id]) {
    var lv = sw.zl[id] || 1;
    if (lv >= 5) { toast('已至圆满'); return; }
    var c1 = (lv + 1) * 300, j1 = (lv + 1) * 80;
    if (S.ls < c1 || S.jianwu < j1) { toast('灵石或剑悟不足'); return; }
    S.ls -= c1; S.jianwu -= j1; sw.zl[id] = lv + 1;
    toast('「' + z.n + '」精进至Lv.' + (lv + 1));
    addLog('剑招精进：' + z.n);
  } else {
    if (S.jian < z.lv) { toast('剑境不足，需「' + JIAN_N[z.lv] + '」'); return; }
    var c2 = z.lv * 260, j2 = z.lv * 80;
    if (S.ls < c2 || S.jianwu < j2) { toast('灵石或剑悟不足'); return; }
    S.ls -= c2; S.jianwu -= j2; sw.zhao[id] = 1; sw.zl[id] = 1;
    toast('习得「' + z.n + '」');
    addLog('习得剑招：' + z.n);
  }
  save();
}
function flyAction(id) {
  var f = flyById(id);
  if (!f) return;
  var sw = ensureSw();
  if (sw.flys.indexOf(id) >= 0) { sw.fly = id; toast('已装备「' + f.n + '」'); }
  else {
    if (S.ls < f.p) { toast('灵石不足，需' + f.p); return; }
    S.ls -= f.p; sw.flys.push(id); sw.fly = id;
    toast('购入并装备「' + f.n + '」');
    addLog('获得飞剑：' + f.n);
  }
  save();
}
function setPath(k) {
  if (!JIAN_P[k]) return;
  if (S.jian < 3) { toast('剑心境方可择剑路'); return; }
  if (S.jianPath === k) { toast('已是此剑路'); return; }
  if (S.jianPath && S.ls < 500) { toast('重择需500灵石'); return; }
  if (S.jianPath) S.ls -= 500;
  S.jianPath = k;
  addLog('择定剑路：' + JIAN_P[k].n);
  toast('剑路：' + JIAN_P[k].n);
  save();
}
function setIntent(k) {
  var ok = false;
  for (var i = 0; i < INTENTS.length; i++) if (INTENTS[i].k === k) ok = true;
  if (!ok) return;
  if (S.jian < 6) { toast('剑意境方可觉醒剑意'); return; }
  if (S.swordIntent === k) { toast('已是此剑意'); return; }
  if (S.swordIntent && S.ls < 500) { toast('重择需500灵石'); return; }
  if (S.swordIntent) S.ls -= 500;
  S.swordIntent = k;
  if (k === 'haoran') { S.mq = Math.round(S.mq * 1.1); S.qx = Math.min(S.mq, S.qx + Math.round(S.mq * 0.1)); }
  addLog('觉醒剑意：' + intentName(k));
  toast('剑意：' + intentName(k));
  save();
}

function act(a) {
  if (!a || !S) return;
  try {
    if (a === 'sw') cultivateSword();
    else if (a === 'back') VIEW = 'sword';
    else if (a.indexOf('view:') === 0) VIEW = a.slice(5);
    else if (a.indexOf('sz:') === 0) learnZhao(a.slice(3));
    else if (a.indexOf('fly:') === 0) flyAction(a.slice(4));
    else if (a.indexOf('tomb:') === 0) startTomb(parseInt(a.slice(5), 10));
    else if (a.indexOf('path:') === 0) setPath(a.slice(5));
    else if (a.indexOf('intent:') === 0) setIntent(a.slice(7));
    else if (a.indexOf('bat:') === 0) battleAct(a.slice(4));
  } catch (e) { toast('异常: ' + (e && e.message ? e.message : e)); }
}

function buildVM() {
  var vm = { ready: READY, toast: TOAST, title: '剑修', text: '', items: [], screen: 'sword' };
  TOAST = '';
  if (!S) {
    vm.title = '剑修';
    vm.text = '没有存档，请先从主界面进入游戏。';
    vm.items = [{ tag: '返回', label: '返回主界面', act: 'exit' }];
    return vm;
  }
  var sw = ensureSw();
  if (S.dead) {
    vm.title = '结局 · 道消';
    vm.text = S.cause + '\n天资有限，来世再修。';
    vm.items = [{ tag: '返回', label: '返回主界面', act: 'exit' }];
    return vm;
  }
  if (VIEW === 'battle' && S.battle) {
    var b = S.battle;
    vm.screen = 'battle';
    vm.title = '战斗·' + b.n;
    vm.text = '你（' + realmName() + '）VS ' + b.n + '\n气血' + Math.max(0, Math.ceil(S.qx)) + '/' + S.mq + ' 灵力' + Math.ceil(S.ll) + '/' + S.ml + ' 敌血' + Math.max(0, b.hp) + '/' + b.max + '\n' + b.log.join('\n');
    vm.items = [
      { tag: '攻', label: '出手攻击', act: 'bat:atk' },
      { tag: '守', label: '凝神防御', act: 'bat:def' },
      { tag: '丹', label: '聚气丹（余' + (S.inv['聚气丹'] || 0) + '）', act: 'bat:dan' }
    ];
    for (var i = 0; i < SZ.length; i++) {
      var z = SZ[i];
      if (sw.zhao[z.id] && S.ll >= zhaoCost(z)) vm.items.push({ tag: '剑', label: z.n + '（' + zhaoCost(z) + '灵）', sub: '威x' + z.pow + ' Lv.' + (sw.zl[z.id] || 1), act: 'bat:z:' + z.id });
    }
    vm.items.push({ tag: '遁', label: '寻隙遁走', act: 'bat:flee' });
    return vm;
  }
  if (VIEW === 'result') {
    vm.title = S.title || '剑修';
    vm.text = S.text || '';
    vm.items = [{ tag: '继续', label: '返回剑修', act: 'back' }];
    return vm;
  }
  if (VIEW === 'swordz') {
    vm.title = '剑招谱';
    vm.text = '灵石' + S.ls + ' 剑悟' + S.jianwu + '\n学/精进耗灵石+剑悟，Lv上限5';
    for (var zi = 0; zi < SZ.length; zi++) {
      var zz = SZ[zi];
      var got = !!sw.zhao[zz.id], zlv = sw.zl[zz.id] || 0, can = S.jian >= zz.lv;
      vm.items.push({ tag: got ? (zlv >= 5 ? '圆满' : 'Lv.' + zlv) : (can ? '可学' : '未达'), label: zz.n + ' 需' + JIAN_N[zz.lv] + ' ' + zz.cost + '灵 x' + zz.pow, sub: zz.d + (got ? '' : ' 学:' + (zz.lv * 260) + '石/' + (zz.lv * 80) + '悟'), act: 'sz:' + zz.id });
    }
    vm.items.push({ tag: '返回', label: '返回', act: 'back' });
    return vm;
  }
  if (VIEW === 'swordf') {
    vm.title = '飞剑';
    vm.text = '灵石' + S.ls + ' 攻击+' + flyAtk() + '\n可购买或用剑冢掉落';
    for (var fi = 0; fi < FLY.length; fi++) {
      var f = FLY[fi];
      var owned = sw.flys.indexOf(f.id) >= 0;
      vm.items.push({ tag: sw.fly === f.id ? '主剑' : (owned ? '持有' : f.p + '石'), label: f.n + ' 攻+' + f.atk, sub: f.d, act: 'fly:' + f.id });
    }
    vm.items.push({ tag: '返回', label: '返回', act: 'back' });
    return vm;
  }
  if (VIEW === 'swordt') {
    vm.title = '剑冢挑战';
    vm.text = '胜得剑悟/灵石/飞剑\n最高第' + sw.tomb + '层';
    for (var ti = 0; ti < TOMB.length; ti++) {
      var L = TOMB[ti];
      var open = L.f === sw.tomb + 1;
      vm.items.push({ tag: L.f <= sw.tomb ? '已过' : (open ? '挑战' : '未开'), label: '第' + L.f + '层 ' + L.n, sub: 'HP' + L.hp + ' 攻' + L.atk + (L.drop ? ' 掉' + L.drop : ''), act: open ? 'tomb:' + L.f : 'none' });
    }
    vm.items.push({ tag: '返回', label: '返回', act: 'back' });
    return vm;
  }
  if (VIEW === 'swordp') {
    vm.title = '剑道之路';
    vm.text = '剑心境后可择剑路，重择500石\n当前：' + (S.jianPath ? JIAN_P[S.jianPath].n : '未择定');
    var pk = ['fan', 'xian', 'mo'];
    for (var pi = 0; pi < pk.length; pi++) {
      vm.items.push({ tag: S.jianPath === pk[pi] ? '当前' : (S.jian >= 3 ? '选择' : '未达'), label: JIAN_P[pk[pi]].n, sub: JIAN_P[pk[pi]].d, act: 'path:' + pk[pi] });
    }
    vm.items.push({ tag: '返回', label: '返回', act: 'back' });
    return vm;
  }
  if (VIEW === 'swordi') {
    vm.title = '剑意';
    vm.text = '剑意境后觉醒，重择500石\n当前：' + (S.swordIntent ? intentName(S.swordIntent) : '未觉醒');
    for (var ii = 0; ii < INTENTS.length; ii++) {
      var itn = INTENTS[ii];
      vm.items.push({ tag: S.swordIntent === itn.k ? '当前' : (S.jian >= 6 ? '觉醒' : '未达'), label: itn.n, sub: itn.d, act: 'intent:' + itn.k });
    }
    vm.items.push({ tag: '返回', label: '返回', act: 'back' });
    return vm;
  }
  var ff = sw.fly ? flyById(sw.fly) : null;
  vm.title = '剑修';
  vm.text = '剑境：' + jianName() + '（剑悟' + S.jianwu + (S.jian < 7 ? '/' + JIAN_T[S.jian + 1] : '') + '）\n剑路：' + (S.jianPath ? JIAN_P[S.jianPath].n : '未择定') + ' 剑意：' + (S.swordIntent ? intentName(S.swordIntent) : '未觉醒') + '\n飞剑：' + (ff ? ff.n + ' 攻+' + ff.atk : '无') + ' 剑冢：' + sw.tomb + '层';
  vm.items = [
    { tag: '修剑', label: '修剑悟剑（一月）', sub: '大量剑悟', act: 'sw' },
    { tag: '剑招', label: '剑招谱', sub: '习得/精进', act: 'view:swordz' },
    { tag: '飞剑', label: '飞剑', sub: '装备/购买', act: 'view:swordf' },
    { tag: '剑冢', label: '剑冢挑战', sub: '逐层挑战', act: 'view:swordt' },
    { tag: '剑路', label: '剑道之路', sub: '剑心后可择', act: 'view:swordp' },
    { tag: '剑意', label: '剑意', sub: '剑意后可觉醒', act: 'view:swordi' }
  ];
  return vm;
}

export default {
  data: { vm: buildVM() },
  onInit() {
    var vm = this;
    try {
      file.readText({
        uri: SAVE_URI,
        success: function (d) {
          try {
            if (d && d.text) { var x = JSON.parse(d.text); if (x && x.name) { S = x; ensureSw(); } }
          } catch (e) {}
          READY = true;
          vm.vm = buildVM();
        },
        fail: function () { READY = true; vm.vm = buildVM(); }
      });
    } catch (e) { READY = true; vm.vm = buildVM(); }
    this.vm = buildVM();
  },
  tap(i) {
    var it = this.vm.items[i];
    if (!it) return;
    if (it.act === 'exit') { if (S) save(); try { router.back(); } catch (e) {} return; }
    act(it.act);
    this.vm = buildVM();
  },
  exit() { if (S) save(); try { router.back(); } catch (e) {} }
};
