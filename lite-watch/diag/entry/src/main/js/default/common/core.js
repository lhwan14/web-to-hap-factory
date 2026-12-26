// ================= 手表端适配：浏览器 API 垫片 =================
// 原版网页代码的渲染函数依赖 DOM，这里提供无副作用的空壳对象，逻辑照常运行。
function __el() {
  var self = {};
  self.innerHTML = '';
  self.textContent = '';
  self.innerText = '';
  self.value = '';
  self.className = '';
  self.hidden = false;
  self.offsetWidth = 0;
  self.scrollTop = 0;
  self.scrollHeight = 0;
  self.disabled = false;
  self.files = [];
  self.dataset = {};
  self.children = [];
  self.style = { setProperty: function () {}, removeProperty: function () {} };
  self.classList = {
    add: function () {}, remove: function () {}, contains: function () { return false; }, toggle: function () {}
  };
  self.addEventListener = function () {};
  self.removeEventListener = function () {};
  self.appendChild = function () {};
  self.removeChild = function () {};
  self.setAttribute = function () {};
  self.getAttribute = function () { return ''; };
  self.removeAttribute = function () {};
  self.querySelector = function () { return __el(); };
  self.querySelectorAll = function () { return []; };
  self.contains = function () { return false; };
  self.focus = function () {};
  self.blur = function () {};
  self.insertAdjacentHTML = function () {};
  self.remove = function () {};
  self.scrollIntoView = function () {};
  self.closest = function () { return null; };
  self.parentElement = { style: { setProperty: function () {} } };
  self.parentNode = null;
  return self;
}
var __els = {};
var document = {
  hidden: false,
  body: __el(),
  documentElement: __el(),
  getElementById: function (id) { if (!__els[id]) __els[id] = __el(); return __els[id]; },
  querySelector: function () { return __el(); },
  querySelectorAll: function () { return []; },
  createElement: function () { return __el(); },
  addEventListener: function () {},
  removeEventListener: function () {}
};
var documentElement = document.documentElement;
var ext2Cmd = undefined;
var __mem = {};
var localStorage = {
  getItem: function (k) { return Object.prototype.hasOwnProperty.call(__mem, k) ? __mem[k] : null; },
  setItem: function (k, v) { __mem[k] = String(v); },
  removeItem: function (k) { delete __mem[k]; }
};
var window = {
  localStorage: localStorage,
  addEventListener: function () {},
  removeEventListener: function () {},
  scrollTo: function () {},
  prompt: function () { return null; },
  confirm: function () { return true; },
  console: console,
  location: { href: '' },
  __wendao: null
};
var navigator = { clipboard: null };
var getComputedStyle = function () { return { getPropertyValue: function () { return ''; } }; };
// ================= ES5 环境缺失 API 的 polyfill（JerryScript 没有 ES6 内置方法） =================
var __polyfills = (function () {
  if (typeof Object.assign !== "function") {
    Object.assign = function (target) {
      if (target == null) throw new TypeError("Cannot convert undefined or null to object");
      var to = Object(target);
      for (var i = 1; i < arguments.length; i++) {
        var src = arguments[i];
        if (src == null) continue;
        for (var k in src) { if (Object.prototype.hasOwnProperty.call(src, k)) to[k] = src[k]; }
      }
      return to;
    };
  }
  if (!Array.prototype.find) {
    Array.prototype.find = function (pred, thisArg) {
      for (var i = 0; i < this.length; i++) { if (pred.call(thisArg, this[i], i, this)) return this[i]; }
      return undefined;
    };
  }
  if (!Array.prototype.findIndex) {
    Array.prototype.findIndex = function (pred, thisArg) {
      for (var i = 0; i < this.length; i++) { if (pred.call(thisArg, this[i], i, this)) return i; }
      return -1;
    };
  }
  if (!Array.prototype.includes) {
    Array.prototype.includes = function (x, from) {
      var len = this.length; var i = from || 0;
      for (; i < len; i++) { if (this[i] === x || (x !== x && this[i] !== this[i])) return true; }
      return false;
    };
  }
  if (!String.prototype.includes) {
    String.prototype.includes = function (x, pos) { return this.indexOf(x, pos || 0) !== -1; };
  }
  if (!String.prototype.startsWith) {
    String.prototype.startsWith = function (x, pos) { pos = pos || 0; return this.substr(pos, x.length) === x; };
  }
  if (!String.prototype.endsWith) {
    String.prototype.endsWith = function (x) { return this.indexOf(x, this.length - x.length) !== -1; };
  }
  return true;
})();

// ================= 垫片结束 =================


// ================= 静态配置 =================
const REALMS=['炼气','筑基','结晶','金丹','具灵','元婴','化神','悟道','羽化','登仙'];
const SUBS=['初期','中期','后期','圆满'];
const SEASONS=['春','夏','秋','冬'];
const WUXING=['金','木','水','火','土'];
const WX_COLOR={金:'#C9A45C',木:'#6BA38E',水:'#5E8FAE',火:'#C05F55',土:'#B08A4E',雷:'#8B6FA8',风:'#7F9C9C',冰:'#7FA8C9'};
const SHOUYUAN=[100,200,300,500,800,1200,2000,5000,10000,50000];
const BASE_XW=[10,9,8.5,8,7.5,7,6,5,4,3];          // 月修为基数
const NEED=[100,200,350,500,700,1000,1600,2500,4000,6000]; // 每小阶修为需求
const XINJING=[40,60,80,100,130,160,200,260,320,400];
// 大突破成功率 [人道,地道,天道]，索引=当前境界
const BREAK=[[95,85,70],[90,78,62],[85,70,52],[75,60,42],[65,48,30],[55,38,22],[40,28,12],[30,18,8],[20,10,5]];
// 修炼系数
const GONGFA_COEF={黄:1.0,玄:1.3,地:1.7,天:2.2,仙:3.0};
const LINGQI_COEF={贫瘠:0.6,普通:1.0,浓郁:1.5,福地:2.0,洞天:2.5};
const LINGQI_ORDER=['贫瘠','普通','浓郁','福地','洞天'];

// 模式
const MODES={
 normal:{name:'普通模式',desc:'真实修仙，无外挂，死亡惩罚完整',cap:20,talentCap:2,qiyu:20,xiong:null},
 longaotian:{name:'龙傲天模式',desc:'随机绑定八大系统，成长更快有保底',cap:30,talentCap:3,qiyu:40,xiong:null},
 honghuang:{name:'洪荒模式',desc:'资源稀缺危机暴涨，悟道突破收益更高',cap:20,talentCap:2,qiyu:10,xiong:50}
};
// 出身
const ORIGINS=[
 {name:'农家子',d:'道心+2',f:s=>{s.stats.daoxin+=2}},
 {name:'猎户之后',d:'气血+20',f:s=>{s.maxQX+=20;s.qixue+=20}},
 {name:'商贾之家',d:'灵石+300，仙缘+1',f:s=>{s.lingshi+=300;s.stats.xianyuan+=1}},
 {name:'官宦子弟',d:'声望+20',f:s=>{s.rep+=20}},
 {name:'将门之后',d:'道心+1，悟性+1',f:s=>{s.stats.daoxin+=1;s.stats.wuxing+=1}},
 {name:'没落世家',d:'家传玄阶功法',f:s=>{addGongfa({name:'玄阶功法·家传',rank:'玄'})}},
 {name:'市井孤儿',d:'遁速+2',f:s=>{s.stats.dunsu+=2}},
 {name:'书香门第',d:'悟性+3',f:s=>{s.stats.wuxing+=3}},
 {name:'方外遗孤',d:'资质+2',f:s=>{s.stats.zizhi+=2}},
 {name:'妖族后裔',d:'稀有，需仙缘≥12，可走妖修',f:s=>{s.flags.yao=true;s.physique='半妖体质'}}
];
// 灵根
const LINGGEN=[
 {name:'天灵根',coef:2.0,n:1,d:'单系专精，万中无一'},
 {name:'地灵根',coef:1.6,n:2,d:'双系，主次分明'},
 {name:'真灵根',coef:1.3,n:3,d:'三系均衡'},
 {name:'伪灵根',coef:1.0,n:4,d:'四/五系，杂而不精'}
];
// 体质
const PHYSIQUES=[
 {name:'凡体',d:'无特殊',f:null},
 {name:'先天道体',d:'修炼效率+50%',f:s=>s.buffs.physique*=1.5},
 {name:'剑灵体',d:'剑道亲和，剑道感悟+30%',f:s=>s.buffs.jian*=1.3},
 {name:'九阳圣体',d:'火系威力+30%',f:s=>s.buffs.fire*=1.3},
 {name:'冰魄灵体',d:'冰系威力+30%',f:s=>s.buffs.ice*=1.3},
 {name:'玄阴体',d:'双修增益，情缘线',f:s=>s.buffs.shuangxiu*=1.3},
 {name:'纯阳体',d:'双修增益，情缘线',f:s=>s.buffs.shuangxiu*=1.3},
 {name:'混沌体',d:'传说，五行皆通，修炼+30%',f:s=>s.buffs.physique*=1.3}
];
// 天赋
const TALENTS=[
 {name:'天资聪颖',d:'资质+3',f:s=>s.stats.zizhi+=3,cost:1},
 {name:'过目不忘',d:'悟性+3',f:s=>s.stats.wuxing+=3,cost:1},
 {name:'身轻如燕',d:'遁速+3',f:s=>s.stats.dunsu+=3,cost:1},
 {name:'天生道心',d:'道心+3',f:s=>s.stats.daoxin+=3,cost:1},
 {name:'气运加身',d:'仙缘+3',f:s=>s.stats.xianyuan+=3,cost:1},
 {name:'神识过人',d:'神识+3',f:s=>s.stats.shenshi+=3,cost:1},
 {name:'百脉俱通',d:'灵力上限+50',f:s=>{s.maxLL+=50;s.lingli+=50},cost:1},
 {name:'钢筋铁骨',d:'气血上限+80',f:s=>{s.maxQX+=80;s.qixue+=80},cost:1},
 {name:'药理通神',d:'炼丹+1级',f:s=>s.skills.alchemy+=1,cost:1},
 {name:'桃花运',d:'初始情缘好感+20%',f:s=>s.buffs.taohua=1.2,cost:1},
 {name:'体弱多病',d:'负面，气血-50，换回2点',f:s=>{s.maxQX-=50;s.qixue-=50},cost:-2}
];
// 道途
const PATHS=['问道飞升','逍遥长生','快意恩仇','守护所爱','问鼎天下','随心所欲'];
const PATH_DESC=['自创功法参悟天机，悟道奇遇+50%','情缘事件+60%，道侣寿元减缓','战斗仇家事件+40%，击杀掉落提升','治疗灵药机缘权重提升','派系斗争权重提升，声望加快','全类型奇遇均匀分布'];
// 商店物品
const SHOP=[
 {id:'juqi',name:'聚气丹(下品)',desc:'回血20/灵力15',price:20,type:'pill',stock:10},
 {id:'huixue',name:'回血丹(中品)',desc:'回血60',price:90,type:'pill',stock:6},
 {id:'huiling',name:'回灵丹(中品)',desc:'回灵力50',price:80,type:'pill',stock:6},
 {id:'jiedu',name:'解毒丹',desc:'解除当前毒素',price:120,type:'pill',stock:4},
 {id:'peiyuan',name:'培元丹',desc:'永久资质+1（每月限3粒）',price:3000,type:'pill',stock:3},
 {id:'ningshen',name:'凝神丹',desc:'永久悟性+1（每月限3粒）',price:3000,type:'pill',stock:3},
 {id:'zhujidan',name:'筑基丹',desc:'人道突破筑基所需',price:500,type:'break',stock:3},
 {id:'qingfeng',name:'青锋剑',desc:'法器，攻击+15',price:1200,type:'weapon',stock:2},
 {id:'yupei',name:'温玉玉佩',desc:'法器，气血上限+50',price:1000,type:'weapon',stock:2},
 {id:'dunxue',name:'遁空靴',desc:'法器，遁速+3',price:800,type:'weapon',stock:2},
 {id:'xuan_fs',name:'玄阶法术',desc:'威力55，扩展手段',price:320,type:'fashu',stock:3},
 {id:'di_fs',name:'地阶法术',desc:'威力80',price:3500,type:'fashu',stock:1},
 {id:'fu',name:'攻击符箓×3',desc:'一次性，威力40',price:100,type:'fu',stock:8},
 {id:'lingcao',name:'野生灵草',desc:'炼丹材料',price:30,type:'mat',stock:20},
 {id:'lingye',name:'灵液',desc:'炼丹材料',price:80,type:'mat',stock:10},
 {id:'canggou',name:'神秘残卷',desc:'摊主称来历不明，或有隐藏机缘',price:500,type:'secret',stock:1},
 {id:'hunyan',name:'还魂丹',desc:'气血灵力全满，移除负面，下月免死一次',price:2500,type:'pill',stock:2},
 {id:'longxian',name:'龙涎丹',desc:'修为大幅提升，下月修炼双倍',price:5000,type:'pill',stock:1},
 {id:'jiuzhuan',name:'九转还魂丹',desc:'全属性永久+2，丹毒清零',price:12000,type:'pill',stock:1},
 {id:'foxin',name:'佛心莲',desc:'丹毒-8，悟性永久+1',price:1800,type:'pill',stock:3},
 {id:'xuantie',name:'玄铁丹',desc:'气血上限永久+30',price:1600,type:'pill',stock:3},
 {id:'bingxin',name:'冰心莲',desc:'丹毒-5，冰系威力+20%',price:2200,type:'pill',stock:2},
 {id:'xuanhuang',name:'玄黄丹',desc:'下次突破失败不扣丹毒',price:3000,type:'pill',stock:2}
];
// 情缘角色
const ROLES=[
 {id:'gu',name:'顾清玄',gender:'男',meta:'青云宗真传·温润剑修',like:'剑/清茶/山水',color:'var(--qingyu)',char:'顾',loc:'青云宗',region:'青岳'},
 {id:'yun',name:'云栖',gender:'女',meta:'天机坊市老板娘·聪慧狡黠',like:'灵石/奇闻/算计',color:'var(--liujin)',char:'云',loc:'天机坊市',region:'天阙'},
 {id:'xie',name:'谢无咎',gender:'男',meta:'血魔宗少主·亦正亦邪',like:'烈酒/杀戮/真心',color:'var(--zhusha)',char:'谢',loc:'南疆',region:'赤炎'},
 {id:'bai',name:'白凝霜',gender:'女',meta:'北原雪族圣女·清冷孤高',like:'雪/冰系灵植/独处',color:'var(--tianqing)',char:'白',loc:'北原',region:'寒渊'},
 {id:'mo',name:'墨尘',gender:'男',meta:'古妖山少主·化形妖族',like:'灵果/肉食/自由',color:'var(--zhuqing)',char:'墨',loc:'古妖山',region:'赤炎'},
 {id:'luo',name:'洛浅浅',gender:'女',meta:'合欢宗弟子·魅惑多情',like:'甜食/双修/新鲜事',color:'var(--taofen)',char:'洛',loc:'合欢宗',region:'天阙'},
 {id:'shen',name:'沈墨白',gender:'男',meta:'万剑山庄少庄主·孤傲剑痴',like:'名剑/武斗/冷月',color:'var(--xuanzi)',char:'沈',loc:'万剑山庄',region:'青岳'},
 {id:'su',name:'苏晚晴',gender:'女',meta:'天音阁琴修·温婉知礼',like:'古琴/诗词/灵茶',color:'var(--ziqi)',char:'苏',loc:'天音阁',region:'天阙'},
 {id:'ye',name:'叶灵溪',gender:'女',meta:'百草谷医修·善良灵动',like:'灵草/丹方/小动物',color:'var(--zhuqing)',char:'叶',loc:'百草谷',region:'赤炎'},
 {id:'xiao',name:'萧无尘',gender:'男',meta:'逍遥散人·放荡不羁',like:'酒/游历/江湖事',color:'var(--liujin)',char:'萧',loc:'流沙',region:'流沙'}
];
// 龙傲天八大系统
const SYS8=['签到系统','返利系统','神级选择','暴击系统','万物解析','无限推演','轮回重生','回收系统'];

// ================= 状态模型 =================
let S=null, CG=null;
function newState(){
 return {
  mode:'normal',name:'',daoHao:'',gender:'男',age:16,look:'',
  origin:0,path:0,lgType:0,lgEls:[],lgMut:null,lgCoef:1.0,mutant:false,mut:'雷',physique:0,talents:[],
  turn:0,year:1,month:0,realm:0,sub:0,xiuwei:0,
  maxQX:100,qixue:100,maxLL:100,lingli:100,shouyuan:100,
  lingshi:50,gongde:0,yeli:0,rep:0,
  jian:0,jianwu:0,jianPath:'',swordIntent:'',ganwu:0,wudian:0,wushu:{},weaponAtk:0,shopStock:{},petLv:1,fulu:{},
  stats:{zizhi:5,wuxing:5,shenshi:5,dunsu:5,daoxin:30,xianyuan:5},
  inv:[],fashu:[{name:'聚气弹',lv:1,exp:0}],gongfa:[{name:'聚气诀',rank:'黄',lv:1,exp:0}],
  dongfu:{lingqi:'普通',fac:{}},sect:null,favor:{},location:'青岳·山脚',
  flags:{},buffs:{physique:1,jian:1,fire:1,ice:1,shuangxiu:1,taohua:1},
  skills:{alchemy:0},status:{injury:0,poison:null,xinmo:0},
  la:{system:null,signed:-1,shenxuanCd:0,jifen:0},
  breakBonus:0,
  log:[],achieve:[],recentEvents:[],view:'story',battle:null,cycle:1,dead:false,busy:0
 };
}
// ================= 工具 =================
const rnd=n=>1+Math.floor(Math.random()*n);
const chance=p=>Math.random()*100<p;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
var _toastQ=[],_toastBusy=false;
function toast(t){
 if(t==null||t==='')return;
 if(_toastQ[_toastQ.length-1]===t)return;
 _toastQ.push(String(t));
 if(_toastQ.length>4)_toastQ.shift();
 if(!_toastBusy)_toastNext();
}
function _toastNext(){
 var e=document.getElementById('toast');
 if(!_toastQ.length){_toastBusy=false;e.classList.remove('show');return}
 _toastBusy=true;
 e.textContent=_toastQ.shift();
 e.classList.remove('show');
 void e.offsetWidth;
 e.classList.add('show');
 clearTimeout(e._t);
 e._t=setTimeout(function(){e.classList.remove('show');setTimeout(_toastNext,150)},1450);
}
function addLog(t){S.log.unshift(t);if(S.log.length>40)S.log.pop()}
function addItem(name,qty,rank,type){
 var f=S.inv.find(i=>i.name===name);
 if(f)f.qty+=qty;else S.inv.push({name,qty,rank:rank||'',type:type||''});
}
function removeItem(name,qty){
 var f=S.inv.find(i=>i.name===name);if(!f)return false;
 f.qty-=qty;if(f.qty<=0)S.inv=S.inv.filter(i=>i!==f);return true;
}
function hasItem(name){var f=S.inv.find(i=>i.name===name);return f?f.qty:0}
// 模式便捷
const isLA=()=>S.mode==='longaotian';
const isHH=()=>S.mode==='honghuang';
const modeCap=()=>MODES[S.mode].cap;
// 时节
const seasonOf=month=>SEASONS[Math.floor(month/3)];
// 剩余寿元
const leftSY=()=>S.shouyuan-S.age;
// ================= 视图切换 =================
function showView(id){document.querySelectorAll('.view').forEach(v=>v.classList.remove('show'));document.getElementById(id).classList.add('show');window.scrollTo(0,0)}
function goCreate(){CG=makeCG();renderCreate();showView('create')}
// ================= 存档 =================
function snapSave(){
 var s=JSON.parse(JSON.stringify(S));
 // 清理不可恢复的中间态，避免读档后卡在半拉子战斗/渡劫/奇遇
 s.battle=null;s.dujie=null;s.curEvent=null;s.pendingBattle=null;
 s._gaitian=null;s.biguanLeft=0;s.biguanTotal=0;s._reincKeep=null;
 s.view='story';s.dead=false;s.deadCause=null;s.flags.captive=false;
 return s;
}
var SAVE_KEY='wendao_save',SAVE_VER=2;
var _saveTimer=null;
/* 存档后端：优先 localStorage；file:// 下 localStorage 被浏览器禁掉时退回原生桥 __wendao。
   两条路都写，读的时候先 localStorage 再原生，保证存档不会凭空消失。 */
var Store=(function(){
 var lsOk=false;
 try{var _ls=window.localStorage;_ls.setItem('__probe','1');_ls.removeItem('__probe');lsOk=true}catch(e){lsOk=false}
 var mem={};
 function nat(){return (window.__wendao&&typeof window.__wendao.get==='function')?window.__wendao:null}
 return{
  lsOk:lsOk,
  get:function(k){
   if(lsOk){try{var v=window.localStorage.getItem(k);if(v!=null&&v!=='')return v}catch(e){}}
   var n=nat();
   if(n){try{var w=n.get(k);if(w!=null&&w!==''){mem[k]=w;return w}}catch(e){}}
   return Object.prototype.hasOwnProperty.call(mem,k)?mem[k]:null;
  },
  set:function(k,v){
   var ok=false;
   if(lsOk){try{window.localStorage.setItem(k,v);ok=true}catch(e){}}
   var n=nat();
   if(n){try{n.set(k,String(v));ok=true}catch(e){}}
   mem[k]=v;
   return ok;
  },
  remove:function(k){
   if(lsOk){try{window.localStorage.removeItem(k)}catch(e){}}
   var n=nat();if(n){try{n.remove(k)}catch(e){}}
   delete mem[k];
  }
 };
})();
function _writeSave(){
 try{
  var payload={v:SAVE_VER,t:Date.now(),s:snapSave()};
  return Store.set(SAVE_KEY,JSON.stringify(payload))!==false;
 }catch(e){
  return false;
 }
}
function saveGame(silent){
 if(S.dead){if(!silent)toast('身死道消，无法存档');return}
 if(_saveTimer){clearTimeout(_saveTimer);_saveTimer=null}
 var ok=_writeSave();
 if(!ok){if(!silent)toast('存档失败（空间不足或浏览器限制）');return}
 if(!silent)toast('已存档（'+REALMS[S.realm]+'·'+SUBS[S.sub]+'）')
}
// 自动存档：合并短时间内的多次请求，避免频繁写 localStorage
function autoSave(){
 if(!S||S.dead)return;
 if(_saveTimer)clearTimeout(_saveTimer);
 _saveTimer=setTimeout(function(){_saveTimer=null;_writeSave()},400);
}
function exportSave(){
 if(!S||S.dead){toast('当前无可导出的存档');return}
 var txt=JSON.stringify(snapSave());
 try{
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt);toast('存档已复制到剪贴板')}
  else{window.prompt('复制以下存档文本妥善保存：',txt)}
 }catch(e){window.prompt('复制以下存档文本妥善保存：',txt)}
}
function importSave(){
 var txt=window.prompt('粘贴存档文本（JSON）：');
 if(!txt)return;
 try{
  var data=JSON.parse(txt);
  var s=data&&data.s?data.s:data;
  if(!s||typeof s!=='object'||!s.name)throw new Error('bad');
  if(!window.confirm('导入后将覆盖当前存档，确定继续？'))return;
  S=normalizeState(s);
  Store.set(SAVE_KEY,JSON.stringify({v:SAVE_VER,t:Date.now(),s:snapSave()}));
  enterGame(true);toast('存档导入成功');
 }catch(e){toast('存档文本无法解析')}
}
function clearSave(){
 if(!hasSave()){toast('暂无存档');return}
 if(!window.confirm('确定删除本机存档？此操作不可撤销。'))return;
 Store.remove(SAVE_KEY);
 refreshTitle();toast('存档已删除');
}
function normalizeState(d){
 var def=newState();
 var s=Object.assign({},def,d);
 s.stats=Object.assign({},def.stats,d.stats||{});
 s.flags=Object.assign({},def.flags,d.flags||{});
 s.buffs=Object.assign({},def.buffs,d.buffs||{});
 s.status=Object.assign({},def.status,d.status||{});
 s.la=Object.assign({},def.la,d.la||{});
 // 旧档修补：仙界境界曾是字符串 'xianjie'，统一归零为数字
 if(s.immortal&&(typeof s.immortal.realm!=='number'||!isFinite(s.immortal.realm)))s.immortal.realm=0;
 if(s.immortal&&(typeof s.immortal.sub!=='number'||!isFinite(s.immortal.sub)))s.immortal.sub=0;
 s.dongfu=Object.assign({lingqi:'普通',fac:{}},d.dongfu||{});
 s.dongfu.fac=Object.assign({},(d.dongfu||{}).fac);
 s.inv=(d.inv||[]).map(it=>{
  if(!it.type&&new RegExp("丹").test(it.name))it.type='pill';
  if(!it.type&&new RegExp("符箓").test(it.name))it.type='fu';
  return it;
 });
 s.fashu=(d.fashu||[]).map(f=>typeof f==='string'?{name:f,lv:1,exp:0}:{name:f.name||'法术',lv:f.lv||1,exp:f.exp||0});
 s.gongfa=(d.gongfa||[]).map(g=>g.rank?g:{name:g.name||g,rank:g.rank||'黄',lv:g.lv||1,exp:g.exp||0});
 s.gongfa.forEach(g=>{if(g.lv==null)g.lv=1;if(g.exp==null)g.exp=0});
 s.favor=d.favor||{};s.log=d.log||[];s.achieve=d.achieve||[];
 s.wushu=d.wushu||{};s.skills=Object.assign({alchemy:0},d.skills||{});
 s.lgType=d.lgType!=null?d.lgType:0;s.lgEls=d.lgEls||[];s.lgMut=d.lgMut||null;s.lgCoef=d.lgCoef||(LINGGEN[s.lgType]||LINGGEN[0]).coef;
 // 旧档字段默认值（集中处理，避免散落的 if(null)）
 var _defs={weaponAtk:0,shopStock:{},petLv:1,breakBonus:0,jianPath:'',swordIntent:'',fulu:{}};
 Object.keys(_defs).forEach(function(k){if(s[k]==null)s[k]=_defs[k];});
 // 寿元随境界修正（旧存档可能缺此字段或与境界不符）
 var _sy=SHOUYUAN[s.realm]||100;
 if(s.mode==='honghuang')_sy=Math.round(_sy/2);
 if(!s.shouyuan||Math.abs(s.shouyuan-_sy)>50)s.shouyuan=_sy;
 if(s.age>s.shouyuan-1)s.age=Math.max(16,s.shouyuan-30);
 s.battle=null;s.dujie=null;s.curEvent=null;s.pendingBattle=null;
 s._gaitian=null;s.biguanLeft=0;s.biguanTotal=0;s._reincKeep=null;
 s.view='story';s.dead=false;s.deadCause=null;s.flags.captive=false;
 return s;
}
function loadGame(){
 var t=Store.get(SAVE_KEY);
 if(!t){toast('暂无存档');return false}
 var data;try{data=JSON.parse(t)}catch(e){toast('存档已损坏');return false}
 var raw=data&&data.s?data.s:data;
 S=normalizeState(raw);
 enterGame(true);toast('读档成功');return true
}
function hasSave(){try{var v=Store.get(SAVE_KEY);return !!(v&&v.length>2)}catch(e){return false}}
/* 退出前落盘（原生 onPause/onStop 会调用） */
window.__wendaoFlush=function(){try{if(typeof S!=='undefined'&&S&&!S.dead)_writeSave()}catch(e){}};

// ================= 创角 =================
const STAT_KEY=[['zizhi','资质'],['wuxing','悟性'],['shenshi','神识'],['dunsu','遁速'],['daoxin','道心'],['xianyuan','仙缘']];
function makeCG(){return{mode:'normal',name:'',gender:'男',age:16,look:'',origin:-1,path:-1,lgType:-1,els:[],mutant:false,mut:'雷',physique:-1,
 stat:{zizhi:1,wuxing:1,shenshi:1,dunsu:1,daoxin:1,xianyuan:1},statPts:60,talents:[]}}
function cgPts(){return CG.mode==='longaotian'?8:5}
function cgUsed(){return CG.talents.reduce((a,i)=>a+TALENTS[i].cost,0)}
function randomCG(){
 var surnames=['李','王','张','刘','陈','杨','赵','黄','周','吴','楚','叶','萧','林','苏','慕','墨','夜'];
 var givens=['长生','无极','青云','玄都','紫虚','玉清','凌霄','破军','天机','玄机','纯阳','太阴','飞星','逐月','听松','观海'];
 var modes=['normal','longaotian','honghuang'];
 var ri=n=>Math.floor(Math.random()*n);
 CG.mode=modes[ri(modes.length)];
 CG.name=surnames[ri(surnames.length)]+givens[ri(givens.length)];
 CG.gender=pick(['男','女','自定义']);
 var _lif=CG.mode==='honghuang'?50:100;CG.age=16+ri(Math.max(10,Math.min(45,_lif-30)));
 CG.origin=ri(ORIGINS.length);
 CG.path=ri(PATHS.length);
 CG.physique=ri(PHYSIQUES.length);
 CG.mutant=chance(25);
 if(CG.mutant){CG.mut=pick(['雷','风','冰']);CG.lgType=-1;CG.els=[]}
 else{CG.lgType=ri(LINGGEN.length);CG.els=[];var need=LINGGEN[CG.lgType].n;var avail=WUXING.slice();for(var i=0;i<need;i++){var w=avail.splice(ri(avail.length),1)[0];CG.els.push(w)}}
 CG.stat={zizhi:1,wuxing:1,shenshi:1,dunsu:1,daoxin:1,xianyuan:1};CG.statPts=60;
 var keys=Object.keys(CG.stat);
 while(CG.statPts>0){var k=keys[ri(keys.length)];var cap=MODES[CG.mode].cap;if(CG.stat[k]<cap){CG.stat[k]++;CG.statPts--}}
 CG.talents=[];var pts=cgPts();
 TALENTS.forEach(function(t,i){if(t.cost>0&&pts>=t.cost&&chance(40)){CG.talents.push(i);pts-=t.cost}});
 renderCreate();
}

function renderCreate(){
 var cap=MODES[CG.mode].cap;
 var h='';
 // 模式
 h+='<div class="cg-block"><div class="cg-label">一、开局模式（本局不可更改）</div><div class="opt-grid">';
 Object.keys(MODES).forEach(k=>{h+=`<button class="opt ${CG.mode===k?'sel':''}" onclick="cgSet('mode','${k}')"><b>${MODES[k].name}</b><span>${MODES[k].desc}</span></button>`});
 h+='</div></div>';
 // 基础信息
 h+='<div class="cg-block"><div class="cg-label">二、基础信息</div><div class="cg-row">';
 h+=`<input class="cg-input" placeholder="姓名（必填）" value="${CG.name}" oninput="CG.name=this.value"><button class="cg-btn-ai" onclick="llmGenerateName()">AI 起名</button>`;
 h+=`<input class="cg-input" placeholder="道号（可留空，由天道拟）" value="${CG.daoHao||''}" oninput="CG.daoHao=this.value">`;
 h+='</div><div class="cg-row" style="margin-top:9px">';
 ['男','女','自定义'].forEach(g=>{h+=`<button class="opt ${CG.gender===g?'sel':''}" style="flex:1;text-align:center" onclick="cgSet('gender','${g}')"><b>${g}</b></button>`});
 h+='</div><div class="cg-row" style="margin-top:9px">';
 var _lifNow=CG.mode==='honghuang'?50:100,_ageCap=Math.min(60,Math.max(16,_lifNow-30));
 if(CG.age>_ageCap)CG.age=_ageCap;
 h+=`<input class="cg-input" type="number" min="16" max="${_ageCap}" value="${CG.age}" oninput="CG.age=clamp(parseInt(this.value)||16,16,${_ageCap})" style="max-width:130px"><span style="font-family:var(--sans);font-size:13px;color:var(--muted)">年龄 16~${_ageCap}（寿元${_lifNow}年，${CG.mode==='honghuang'?'洪荒寿元减半':'影响寿元余量'}）</span>`;
 h+='</div><div class="cg-row" style="margin-top:9px">';
 h+=`<input class="cg-input" placeholder="相貌描述（如：眉目清秀，气质出尘）" value="${CG.look||''}" oninput="CG.look=this.value">`;
 h+='</div></div>';
 // 出身
 h+='<div class="cg-block"><div class="cg-label">三、出身（十选一）</div><div class="opt-grid">';
 ORIGINS.forEach((o,i)=>{h+=`<button class="opt ${CG.origin===i?'sel':''}" onclick="cgSet('origin',${i})"><b>${i+1}. ${o.name}</b><span>${o.d}</span></button>`});
 h+='</div></div>';
 // 道途
 h+='<div class="cg-block"><div class="cg-label">四、道途追求（六选一）</div><div class="opt-grid">';
 PATHS.forEach((p,i)=>{h+=`<button class="opt ${CG.path===i?'sel':''}" onclick="cgSet('path',${i})"><b>${p}</b><span>${PATH_DESC[i]}</span></button>`});
 h+='</div></div>';
 // 灵根
 h+='<div class="cg-block"><div class="cg-label">五、灵根（修仙根基）</div><div class="opt-grid">';
 LINGGEN.forEach((l,i)=>{h+=`<button class="opt ${(!CG.mutant&&CG.lgType===i)?'sel':''}" onclick="cgLG(${i})"><b>${l.name} 系数${l.coef}</b><span>${l.d}</span></button>`});
 h+=`<button class="opt ${CG.mutant?'sel':''}" onclick="cgMut()"><b>变异灵根 系数1.8</b><span>雷/风/冰，对应功法+20%</span></button>`;
 h+='</div>';
 if(CG.mutant){
  h+='<div class="cg-row" style="margin-top:9px">';
  ['雷','风','冰'].forEach(m=>{h+=`<button class="opt ${CG.mut===m?'sel':''}" style="flex:1;text-align:center" onclick="cgSet('mut','${m}')"><b>${m}</b></button>`});
  h+='</div>';
 } else if(CG.lgType>=0){
  var need=LINGGEN[CG.lgType].n, have=CG.els.length;
  h+=`<div class="alloc-info">选择 ${need} 个主五行（已选 ${have}）：</div><div class="cg-row">`;
  WUXING.forEach(w=>{var on=CG.els.includes(w);h+=`<button class="opt ${on?'sel':''}" style="flex:1;text-align:center;${on?'border-color:'+WX_COLOR[w]+';color:'+WX_COLOR[w]:''}" onclick="cgEl('${w}')"><b>${w}</b></button>`});
  h+='</div>';
 }
 h+='</div>';
 // 体质
 h+='<div class="cg-block"><div class="cg-label">六、先天体质</div><div class="opt-grid">';
 PHYSIQUES.forEach((p,i)=>{h+=`<button class="opt ${CG.physique===i?'sel':''}" onclick="cgSet('physique',${i})"><b>${p.name}</b><span>${p.d}</span></button>`});
 if(CG.mode==='honghuang'){['洪荒圣体','混沌霸体'].forEach(p=>{h+=`<button class="opt" disabled><b>${p}</b><span>洪荒机缘，游戏内觉醒</span></button>`})}
 h+='</div></div>';
 // 六维
 h+='<div class="cg-block"><div class="cg-label">七、六维分配（每维1点起，额外60点，上限'+cap+'）</div>';
 h+='<div class="stat-alloc">';
 STAT_KEY.forEach(function(__kv){var k=__kv[0],n=__kv[1];h+=`<div class="stat-line"><span class="sn">${n}</span><button class="step-btn" onclick="cgStat('${k}',-1)">−</button><span class="sv">${CG.stat[k]}</span><button class="step-btn" onclick="cgStat('${k}',1)">＋</button></div>`});
 h+='</div><div class="alloc-info">剩余可分配点数：<b>'+CG.statPts+'</b></div></div>';
 // 天赋
 h+='<div class="cg-block"><div class="cg-label">八、天赋（'+cgPts()+'点）</div><div class="opt-grid">';
 TALENTS.forEach((t,i)=>{var on=CG.talents.includes(i);h+=`<button class="opt ${on?'sel':''}" onclick="cgTalent(${i})"><b>${t.name} ${t.cost>0?'('+t.cost+'点)':'(+2点)'}</b><span>${t.d}</span></button>`});
 h+='</div><div class="alloc-info">已用点数：'+cgUsed()+' / '+cgPts()+'</div></div>';
 // 确认
 var ok=CG.name.trim()&&CG.origin>=0&&CG.path>=0&&CG.physique>=0&&(CG.mutant||(CG.lgType>=0&&CG.els.length===LINGGEN[CG.lgType].n));
 h+=`<button class="btn-main cg-start" style="margin-bottom:8px;background:#5a7a6a;color:#fff" onclick="randomCG()">🎲 随机生成角色（一键测试）</button>`;
 h+=`<button class="btn-main cg-start" ${ok?'':'disabled'} style="${ok?'':'opacity:.4'}" onclick="finalize()">确 认 创 角 · 踏 入 仙 门</button>`;
 if(!ok)h+='<div class="alloc-info" style="text-align:center">请补全：姓名、出身、道途、灵根（含五行）、体质</div>';
 document.getElementById('createBody').innerHTML=h;
}
function cgSet(k,v){CG[k]=v;renderCreate()}
function cgLG(i){CG.mutant=false;if(CG.lgType===i){CG.lgType=-1;CG.els=[]}else{CG.lgType=i;CG.els=[]}renderCreate()}
function cgMut(){CG.mutant=true;CG.lgType=-1;CG.els=[];renderCreate()}
function cgEl(w){
 var need=LINGGEN[CG.lgType].n,i=CG.els.indexOf(w);
 if(i>=0)CG.els.splice(i,1);else{if(CG.els.length>=need)return;CG.els.push(w)}
 renderCreate();
}
function cgStat(k,d){
 var cap=MODES[CG.mode].cap;
 if(d>0){if(CG.statPts<=0)return;if(CG.stat[k]>=cap){toast('已达模式上限');return}CG.stat[k]++;CG.statPts--}
 else{if(CG.stat[k]<=1)return;CG.stat[k]--;CG.statPts++}
 renderCreate();
}
function cgTalent(i){
 var t=TALENTS[i],j=CG.talents.indexOf(i);
 if(j>=0){CG.talents.splice(j,1)}
 else{
  if(t.cost>0){if(cgUsed()+t.cost>cgPts()){toast('天赋点不足');return}}
  CG.talents.push(i);
 }
 renderCreate();
}
// 道号库
const DAO=['清微','玄霄','云舟','太初','灵墟','子衿','忘机','明尘','扶摇','守拙','青崖','寒舟','照影','怀沙','长庚','栖梧'];
// ================= 生成角色 =================
function finalize(){
 var _keep=S&&S._reincKeep?S._reincKeep:null;
 var _cycle=S&&S.cycle?S.cycle:1;
 S=newState();
 S.cycle=_cycle;
 if(_keep)S._reincKeep=_keep;
 S.mode=CG.mode;S.name=CG.name.trim();S.daoHao=(CG.daoHao||'').trim()||daoHaoGen(S.name.trim());
 S.gender=CG.gender;S.age=CG.age;S.look=CG.look;
 S.origin=CG.origin;S.path=CG.path;S.physique=CG.physique;
 // 六维
 Object.keys(CG.stat).forEach(k=>S.stats[k]=CG.stat[k]);
 if(S._reincKeep)S.stats.xianyuan=Math.max(S.stats.xianyuan,S._reincKeep.xianyuan);
 // 灵根
 if(S._reincKeep){
  var k=S._reincKeep;
  S.mutant=!!k.mutant;
  if(k.mutant){S.lgMut=k.mut||'雷';S.lgCoef=1.8;S.lgEls=[];CG.mutant=true;CG.mut=k.mut||'雷'}
  else{S.lgMut=null;S.lgType=k.lgType;S.lgCoef=LINGGEN[k.lgType].coef;S.lgEls=k.lgEls.slice();CG.lgType=k.lgType;CG.els=k.lgEls.slice()}
  if(k.achieve&&k.achieve.length)S.achieve=k.achieve.slice();
 }
 else if(CG.mutant){S.lgMut=CG.mut;S.lgCoef=1.8;S.lgEls=[]}
 else{S.lgMut=null;S.lgCoef=LINGGEN[CG.lgType].coef;S.lgEls=CG.els.slice();S.lgType=CG.lgType}
 // 出身（妖族特殊）
 var originIdx=CG.origin;
 if(originIdx===9){
  if(S.stats.xianyuan<12||rnd(100)<60){originIdx=6;addLog('血脉微弱，未能觉醒妖族天赋，流落市井')}
  else{S.flags.yao=true;S.physique='半妖体质'}
 }
 ORIGINS[originIdx].f(S);S.origin=originIdx;
 // 体质
 var p=PHYSIQUES[CG.physique];if(p.f)p.f(S);
 // 天赋
 CG.talents.forEach(i=>TALENTS[i].f(S));S.talents=CG.talents.slice();
 // 初始资产
 addItem('聚气丹(下品)',3,'','pill');
 // 龙傲天
 if(isLA()){
  S.la.system=pick(SYS8);
  if(!S.lgMut){ // 灵根提阶
   if(CG.mutant){/*变异保留*/}
   else if(CG.lgType>0){S.lgType=CG.lgType-1;S.lgCoef=LINGGEN[S.lgType].coef}
  }
  if(chance(10)){S.lgMut=pick(['雷','风','冰']);S.lgCoef=Math.max(S.lgCoef,1.8)}
  S.lingshi+=50; // 翻倍（基础50→100）
  addGongfa({name:'玄阶功法·系统赠礼',rank:'玄'});addItem('聚气丹(下品)',10,'','pill');
 }
 // 洪荒
 if(isHH()){
  if(chance(5)){S.physique=pick(['洪荒圣体','混沌霸体']);S.buffs.physique=1.5;addLog('天降异禀，觉醒'+S.physique)}
 }
 // 寿元
 S.shouyuan=isHH()?SHOUYUAN[0]/2:SHOUYUAN[0];
 var _ageMax=Math.max(16,S.shouyuan-30);
 if(S.age>_ageMax)S.age=_ageMax;
 S.qixue=S.maxQX;S.lingli=S.maxLL;
 enterGame(false);
}

// ================= 进入游戏 =================
function enterGame(loaded){
 showView('game');
 if(!loaded&&S.turn===0&&!S.curEvent){
  addLog('踏入仙门，立于青岳山脚');
  S.sceneTitle='洞府主界面';
  S.sceneText='入道元年·春。\n你站在青岳山脚石屋前，远处青云宗山门云雾缭绕。\n风从山谷吹来，林间隐约有妖兽低吼，一名外门弟子路过，淡淡看了你一眼。\n\n你怀中仅有一部《聚气诀》、三枚聚气丹、五十块下品灵石，前路漫漫。天机坊市远在中州天阙，需前往地图方可买卖。';
  S.sceneChoices=[
   {tag:'ji',label:'上山拜入青云宗外门',go:'joinSect'},
   {tag:'ping',label:'暂不拜山，先在石屋静修（走散修之路）',go:'backToStory:散修一路，未必不能登仙。'}
  ];
 }
 renderAll();
}
function renderAll(){renderTop();renderStatus();renderCmds();renderScene()}
function navHome(){
  if(!S)return;
  if(S.view!=='story'){backToStory();}
  renderAll();
}
function toggleMore(){
  var m=document.getElementById('moreMenu');
  if(m.classList.contains('open')){m.classList.remove('open');}else{m.classList.add('open');}
}
document.addEventListener('click',function(e){
  var card=document.getElementById('statusCard');
  if(card&&card.classList.contains('open')){
    var tg=document.getElementById('statToggle');
    if(!card.contains(e.target)&&!(tg&&tg.contains(e.target))){card.classList.remove('open');}
  }
  var m=document.getElementById('moreMenu');
  var btn=document.querySelector('.nav-btn[onclick*="toggleMore"]');
  if(m&&m.classList.contains('open')&&!m.contains(e.target)&&!(btn&&btn.contains(e.target))){
    m.classList.remove('open');
  }
});
function closeStatus(){var c=document.getElementById('statusCard');if(c)c.classList.remove('open');}

document.addEventListener('click',function(e){
 var t=e.target;
 while(t&&t!==document.body){
  if(t.classList&&t.classList.contains('story-text')){ t.classList.toggle('open'); return; }
  if(t.tagName==='BUTTON')return;
  t=t.parentElement;
 }
});

function renderTop(){
 var turnNum=(S.year-1)*12+S.month+1;
 document.getElementById('topTime').textContent='入道'+S.year+'年'+(S.month+1)+'月·'+seasonOf(S.month%12)+'（第'+turnNum+'回合）';
 document.getElementById('topLoc').textContent=S.location;
  // 快捷状态栏
  var qsQ=document.getElementById('qsQixue'),qsL=document.getElementById('qsLingli'),qsX=document.getElementById('qsXiuwei'),qsS=document.getElementById('qsLingshi');
  if(qsQ)qsQ.textContent=Math.ceil(S.qixue)+'/'+S.maxQX;
  if(qsQ&&qsQ.parentElement)qsQ.parentElement.style.setProperty('--p',Math.min(100,Math.round(S.qixue/Math.max(1,S.maxQX)*100))+'%');
  if(qsL)qsL.textContent=Math.ceil(S.lingli)+'/'+S.maxLL;
  if(qsL&&qsL.parentElement)qsL.parentElement.style.setProperty('--p',Math.min(100,Math.round(S.lingli/Math.max(1,S.maxLL)*100))+'%');
  if(qsX)qsX.textContent=Math.floor(S.xiuwei)+'/'+NEED[S.realm];
  if(qsX&&qsX.parentElement)qsX.parentElement.style.setProperty('--p',Math.min(100,Math.round((S.xiuwei/Math.max(1,NEED[S.realm]||1))*100))+'%');
  if(qsS)qsS.textContent=S.lingshi;
}
// 进度条（10格）
function bar(cur,max,color){
 var p=clamp(max>0?(cur/max*100):0,0,100);
 return '<span class="bar-track"><span class="bar-fill" style="width:'+p.toFixed(1)+'%;background:'+color+'"></span></span>';
}
function xianzi(){
 var t=S.look||'';
 if(new RegExp("仙").test(t))return '仙姿';if(new RegExp("超凡|脱俗|绝世|倾城").test(t))return '超凡';
 if(new RegExp("俊秀|出众|俊美|美人|绝色").test(t))return '出众';if(new RegExp("清秀|端正|耐看|清丽").test(t))return '清秀';
 return '凡姿';
}
function linggenText(){
 if(S.lgMut){return '<span style="color:'+WX_COLOR[S.lgMut]+'">'+S.lgMut+'变异('+S.lgCoef+')</span>'}
 var t=LINGGEN[S.lgType]?LINGGEN[S.lgType].name:'灵根';
 var els=S.lgEls.map(e=>'<span style="color:'+WX_COLOR[e]+'">'+e+'</span>').join('');
 return t+' '+els;
}
function mainHint(){
 if(S.realm===0&&S.sub===0)return '先站稳脚跟，积累修为；五年后升仙大会';
 var x=NEED[S.realm]-S.xiuwei;
 if(x<=0)return '修为已满，可尝试'+(S.sub===3?'大境界突破':'小突破');
 return '距本阶圆满还需 '+Math.ceil(x)+' 修为';
}
// ================= 状态卡 =================
function renderStatus(){
 try{renderStatusInner();}
 catch(e){
  var col=document.getElementById('statusCol');
  if(col){
   col.innerHTML='<div class="sc-name">'+((S&&S.name)||'无名')+'</div><div class="sc-sub" id="scErrTip" style="color:var(--zhusha)"></div>';
   var tip=document.getElementById('scErrTip');
   if(tip)tip.textContent='状态卡读取异常：'+((e&&e.message)||String(e));
  }
 }
}

/* ---------- 属性雷达图（SVG） ---------- */
function radarSVG(){
 var keys=[['zizhi','资质'],['wuxing','悟性'],['shenshi','神识'],['dunsu','遁速'],['daoxin','道心'],['xianyuan','仙缘']];
 var cx=110,cy=104,R=74,n=6,out='';
 function pt(i,r){var a=-Math.PI/2+i*2*Math.PI/n;return [ (cx+Math.cos(a)*r).toFixed(1), (cy+Math.sin(a)*r).toFixed(1) ];}
 var rings='';
 [0.33,0.66,1].forEach(function(k){
  var ps=[];for(var i=0;i<n;i++)ps.push(pt(i,R*k).join(','));
  rings+='<polygon points="'+ps.join(' ')+'" fill="none" stroke="rgba(120,100,80,.16)" stroke-width="1"/>';
 });
 var mx=24; keys.forEach(function(k){ mx=Math.max(mx,(S.stats&&S.stats[k[0]])||0); });
 var axes='',labels='',poly=[];
 for(var i=0;i<n;i++){
  var e=pt(i,R);axes+='<line x1="'+cx+'" y1="'+cy+'" x2="'+e[0]+'" y2="'+e[1]+'" stroke="rgba(120,100,80,.16)" stroke-width="1"/>';
  var v=clamp((S.stats&&S.stats[keys[i][0]])||0,0,99)/mx;
  var q=pt(i,R*Math.max(v,0.06));poly.push(q.join(','));
  var l=pt(i,R+16);
  labels+='<text x="'+l[0]+'" y="'+(parseFloat(l[1])+4)+'" text-anchor="middle" font-size="10.5" fill="#8C8578" font-family="sans-serif">'+keys[i][1]+'</text>';
 }
 out='<svg class="radar" viewBox="0 0 220 208"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7B5CB8" stop-opacity=".55"/><stop offset="1" stop-color="#6FA698" stop-opacity=".45"/></linearGradient></defs>'
  +rings+axes
  +'<polygon points="'+poly.join(' ')+'" fill="url(#rg)" stroke="#7B5CB8" stroke-width="1.6" stroke-linejoin="round"/>'
  +labels+'</svg>';
 return out;
}

function renderStatusInner(){
 var st=S.status||{};var fl=S.flags||{};
 var abn=[];
 if(st.injury>0)abn.push('内伤'+st.injury+'月');
 if(st.poison)abn.push('中毒');
 if(st.xinmo>0)abn.push('心魔'+st.xinmo);
 if(fl.anji)abn.push('暗疾');
 try{if(leftSY()<Math.min(60,S.shouyuan*0.25))abn.push('寿元将尽');}catch(e){}
 var h='';
 // 名讳
 h+='<div class="sc-name">'+(S.name||'无名')+'</div>';
 h+='<div class="sc-sub">道号'+(S.daoHao||'—')+' · '+(S.gender||'—')+' · '+(S.age||0)+'岁</div>';
 h+='<div class="radar-wrap">'+radarSVG()+'</div>';
 var modeName=(MODES[S.mode]||{name:'普通模式'}).name;
 var realmName=REALMS[S.realm]||'炼气';
 var subName=SUBS[S.sub]||'初期';
 h+='<div class="sc-sub" style="color:var(--zijin)">'+modeName+'｜'+realmName+'·'+subName+'</div>';
 // 寿元
 var sy=0;try{sy=leftSY()}catch(e){}
 h+='<div class="sc-bar">'+bar(sy,S.shouyuan||1,'#5C8C6E')+'<span class="bv">'+sy+'/'+(S.shouyuan||0)+'</span></div>';
 // 三围
 h+='<div class="sc-bar">'+bar(S.qixue,S.maxQX,'var(--zhusha)')+'<span class="bv">气血 '+Math.ceil(S.qixue||0)+'/'+(S.maxQX||0)+'</span></div>';
 h+='<div class="sc-bar">'+bar(S.lingli,S.maxLL,'var(--tianqing)')+'<span class="bv">灵力 '+Math.ceil(S.lingli||0)+'/'+(S.maxLL||0)+'</span></div>';
 h+='<div class="sc-bar">'+bar(S.xiuwei,NEED[S.realm]||1,'#A87E2E')+'<span class="bv">修为 '+Math.floor(S.xiuwei||0)+'/'+(NEED[S.realm]||0)+'</span></div>';
 // 六维
 var stt=S.stats||{};
 h+='<div class="sc-div"></div>';
 h+='<div class="sc-kv" style="font-size:12px">';
 h+='<span>资'+(stt.zizhi||0)+'</span><span>悟'+(stt.wuxing||0)+'</span><span>神'+(stt.shenshi||0)+'</span>';
 h+='<span>遁'+(stt.dunsu||0)+'</span><span>心'+(stt.daoxin||0)+'</span><span>缘'+(stt.xianyuan||0)+'</span>';
 h+='</div>';
 // 灵根剑道
 h+='<div class="sc-div"></div>';
 try{h+='<div class="sc-sub">'+xianzi()+'｜'+linggenText()+'</div>';}catch(e){h+='<div class="sc-sub">灵根未知</div>';}
 var jianStr=JIAN_NAMES[S.jian]||'未入门';
 try{
  if(S.jianPath&&JIAN_PATH[S.jianPath]){
   var pn=JIAN_PATH[S.jianPath].name.split('·');
   jianStr+=' · '+(pn[1]||pn[0]).trim();
  }
  if(S.swordIntent&&JIAN_INTENT[S.swordIntent])jianStr+=' · '+JIAN_INTENT[S.swordIntent].name;
 }catch(e){}
 h+='<div class="sc-sub">剑道：'+jianStr+'（'+(S.jianwu||0)+'）</div>';
 // 资源
 h+='<div class="sc-div"></div>';
 h+='<div class="sc-kv" style="font-size:12px">';
 h+='<span class="c-lingshi">灵石'+(S.lingshi||0)+'</span>';
 h+='<span style="color:#6BA38E">功德'+(S.gongde||0)+'</span>';
 h+='<span style="color:#8E8578">业力'+(S.yeli||0)+'</span>';
 h+='<span>声望'+(S.rep||0)+'</span>';
 h+='</div>';
 // 宗门位置
 if(S.sect)h+='<div class="sc-sub" style="margin-top:4px">'+(S.sect.name||'散修')+'·'+(S.sect.position||'弟子')+'（贡献'+(S.sect.contribution||0)+'）</div>';
 h+='<div class="sc-sub" style="margin-top:2px">'+(S.location||'—')+'</div>';
 if(S.breakBonus>0)h+='<div class="sc-sub" style="color:#A87E2E">机缘傍身：下次突破 +'+S.breakBonus+'%</div>';
 if(abn.length)h+='<div class="sc-status">⚠ '+abn.join('、')+'</div>';
 var hint='';try{hint=mainHint()}catch(e){}
 h+='<div class="sc-div"></div><div class="sc-sub" style="line-height:1.5;font-size:12px">'+hint+'</div>';
 document.getElementById('statusCol').innerHTML=h;
}
function toggleStatus(){
 var card=document.getElementById('statusCard');
 if(card.classList.contains('open')){card.classList.remove('open');toast('状态卡已收起');}
 else{try{renderStatus()}catch(e){}card.classList.add('open');toast('状态卡已展开');}
}
// ================= 指令栏 =================
function renderCmds(){
  // 底部标签导航已固定在 HTML 里，更多菜单的静态部分也已写死。
  // 此函数保留以兼容扩展包调用，不再渲染底部按钮。
}
function saveOnly(){if(!S){toast('请先踏入仙门');return}saveGame(false)}

// ================= 场景渲染路由 =================
function closeMore(){var m=document.getElementById('moreMenu');if(m)m.classList.remove('open');}
function openView(v){S.view=v;closeStatus();closeMore();renderAll()}

/* ---------- 场景墨画横幅（公有领域古画素材） ---------- */
function sceneStrip(key){
 var h=0;
 for(var i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))>>>0;
 var n=(h%9)+1;
 return '<div class="scene-strip"><img src="scene-'+n+'.jpg" alt=""></div>';
}

function renderScene(){
 if(S.pendingBattle){S.battle=makeBattle(S.pendingBattle);S.pendingBattle=null}
 var panel=document.getElementById('scenePanel'),title=document.getElementById('sceneTitle'),body=document.getElementById('sceneBody');
 // 主题 class 重置
 panel.className='panel';
 if(S.dead){panel.classList.add('zhusha');renderDead(body);title.textContent='结局';return}
 if(S.battle){panel.classList.add('zhusha');renderBattle(body);title.textContent='战斗';return}
 if(S.dujie){panel.classList.add('xuanzi');renderDujie(body);title.textContent='渡劫';return}
 if(S.curEvent){renderEventView(panel,title,body);return}
 if(S.view&&S.view!=='story'){renderSubView(panel,title,body,S.view);return}
 // 主剧情
 panel.classList.add('qingyu');title.textContent=S.sceneTitle||'主界面';
 var h='';
 h+=sceneStrip((S.location||'青岳')+'|'+(S.sceneTitle||''));
 h+='<div class="story-text">'+esc(S.sceneText||'')+'</div>';
 if(S.sceneChoices&&S.sceneChoices.length){
  h+='<div class="choice-list">';
  S.sceneChoices.forEach((c,i)=>{h+=`<button class="choice" onclick="cmdGo('${c.go}')"><span class="tag tag-${c.tag}">〔${tagName(c.tag)}〕</span>${c.label}</button>`});
  h+='</div>';
 }
 // 常规行动选项（主场景自动渲染，闭关选择等特殊界面不渲染）
 var showActions=!S.sceneChoices||S.sceneChoices.length===0;
 var full=S.realm<9&&S.xiuwei>=NEED[S.realm];
 if(showActions){
 h+='<div class="choice-list">';
 h+=`<button class="choice" onclick="cmdGo('cultivate')"><span class="tag tag-ping">〔平和〕</span>${full?'打坐修炼（修为已满，建议突破）':'打坐修炼一月'}</button>`;
 h+=`<button class="choice" onclick="cmdGo('xiujian')"><span class="tag tag-ji">〔剑道〕</span>修剑悟剑一月</button>`;
 h+=`<button class="choice" onclick="cmdGo('dogood')"><span class="tag tag-ping">〔行善〕</span>行善积德一月</button>`;
 h+=`<button class="choice" onclick="cmdGo('rest')"><span class="tag tag-ping">〔调息〕</span>调息回血回灵</button>`;
 h+=`<button class="choice" onclick="cmdGo('adventure')"><span class="tag tag-feng">〔风险〕</span>外出历练机缘</button>`;
 h+=`<button class="choice" onclick="cmdGo('biguan')"><span class="tag tag-ji">〔闭关〕</span>闭关潜修</button>`;
 if(full){
  if(S.sub<3){
   var _sr=Math.round(smallRate()+(S.breakBonus||0));
   h+=`<button class="choice" onclick="cmdGo('breakthrough')"><span class="tag tag-ji">〔突破〕</span>修为已满·小境界突破（约${clamp(_sr,5,98)}%成功率）</button>`;
  }else{
   h+=`<button class="choice" onclick="cmdGo('breakthrough')"><span class="tag tag-ji">〔突破〕</span>修为已满·大境界突破（需择路线渡天劫）</button>`;
  }
 }
 h+='</div>';
 }
 h+=renderLog();
 body.innerHTML=h;
}
function tagName(t){return{ping:'平和',ji:'机缘',feng:'风险',qing:'情缘',mo:'魔道',xiong:'凶险',event:'天机'}[t]||''}
function esc(s){return s.replace(new RegExp("&", "g"),'&amp;').replace(new RegExp("<", "g"),'&lt;').replace(new RegExp(">", "g"),'&gt;')}
function renderLog(){
 if(!S.log.length)return '';
 var h='<div class="log-box">';
 S.log.slice(0,12).forEach(l=>{h+='<div class="le">· '+esc(l)+'</div>'});
 return h+'</div>';
}
// ================= 指令分发 =================
function cmdGo(go){
  closeMore();
  if(!S){toast('请先踏入仙门');return}
  if(S.dead)return;
  // 流程内部指令与存档始终放行（带参数前缀，保留前缀判断）
  if(go.indexOf('event:')===0){var p=go.split(':');return chooseEvent(p[1],parseInt(p[2]))}
  if(go.indexOf('backToStory:')===0){backToStory(go.slice(12));return renderAll()}
  if(go.indexOf('startBiguan:')===0)return startBiguan(parseInt(go.split(':')[1]))
  if(go.indexOf('startBiguanSword:')===0)return startBiguanSword(parseInt(go.split(':')[1]))
  if(go==='continueBiguan')return continueBiguan()
  if(go.indexOf('captive:')===0)return captiveAct(go.split(':')[1])
  if(go.indexOf('doGo:')===0)return doGo(go.slice(5))
  if(go==='saveOnly')return saveOnly();
  // 中间态守卫，避免战斗/渡劫/奇遇/囚禁时误推进时间
  if(S.battle||S.dujie){toast('战斗/渡劫进行中，请使用上方场景内指令');return}
  if(S.curEvent){toast('请先完成当前奇遇抉择');return}
  if(S.flags.captive){toast('你尚被囚禁，无法行动');return}
  // 精确匹配指令表
  var CMD={
   cultivate:cultivate,rest:rest,xiujian:cultivateSword,dogood:doGood,adventure:explore,
   trainGongfa:trainGongfa,cancelBiguan:cancelBiguan,biguan:askBiguan,breakthrough:breakthrough,
   wudao:wudao,sectCmd:sectCmd,explore:explore,laSystem:function(){openView('system')},
   laSign:laSign,back:function(){backToStory();return renderAll()}
  };
  if(CMD[go])return CMD[go]();
  if(go==='joinSect'){if(!atSectMountain()){if(S.location.indexOf('青岳')<0)return toast('青云宗坐落于青岳，你需先前往青岳方可拜山');S.location='青岳·青云宗';addLog('你沿山道而上，行至青云宗山门')}return joinSect()}
  if(go.indexOf('view:')===0)return openView(go.slice(5));
  if(go.indexOf('sword:')===0){
    var sub=go.slice(6);
    if(sub==='panel'){openView('sword');return true;}
    if(sub==='tomb'){openView('sword:tomb');return true;}
    if(sub==='wanjian'){openView('sword:wanjian');return true;}
    if(sub==='cultivate'){cultivateSword();return true;}
    if(sub==='jianchi'){swordJianChi();return true;}
    return true;
  }
  toast('暂无此指令');
}
// ================= 修炼系数 =================
function seasonCoef(){
 var s=seasonOf(S.month%12);
 if(s==='春')return 0.95;
 if(s==='夏'&&S.lgEls.includes('火'))return 1.1;
 return 1.0;
}
function calcCoef(){
 var zizhiC=1+S.stats.zizhi*0.08;
 var gfRank=S.gongfa[0]?S.gongfa[0].rank:'黄';
 var gfC=S.gongfa[0]?gongfaRealCoef(S.gongfa[0]):GONGFA_COEF[gfRank];
 var lqC=LINGQI_COEF[S.dongfu.lingqi];
 if(isHH())lqC=Math.min(lqC,1.5);
 var xj;
 if(S.stats.daoxin>=XINJING[S.realm])xj=1.2;
 else if(S.stats.daoxin>=XINJING[S.realm]*0.6)xj=1.0;
 else xj=0.5;
 var extra=1+(S.dongfu.fac.jingshi?0.15:0)+(S.flags.julingti?0.15:0);
 var wxC=1+S.stats.wuxing*0.04;
 return zizhiC*wxC*S.lgCoef*gfC*lqC*xj*S.buffs.physique*seasonCoef()*extra;
}
function monthGain(biguan){
 var base=BASE_XW[S.realm]*(isHH()?0.62:1);
 var bg=biguan?(seasonOf(S.month%12)==='冬'?2.3:2):1;
 var total=clamp(calcCoef()*bg,0,4.0);
 var g=base*total;
 if(S.status.injury>0)g*=0.5;
 return g;
}
// ================= 时间推进 =================
function advanceMonth(){
 S.month++;S.turn++;S.shopStock={};
 if(S.breakCd>0)S.breakCd--;
 if(S.month>=12){S.month=0;S.year++;S.age++}
 settleDebt();
 settleStatus();
 if(S.dead)return false;
 if(leftSY()<=0){die('shouyuan');return false}
 if(!S.status.poison){if(S.qixue<S.maxQX)S.qixue=Math.min(S.maxQX,S.qixue+S.maxQX*0.08)}
 if(S.lingli<S.maxLL)S.lingli=Math.min(S.maxLL,S.lingli+S.maxLL*0.1);
 if(S.flags.chongwu&&chance(15+(S.flags.qinshou?10:0))){
  if(chance(50)){addItem('年份灵草',1);addLog('雪灵兽寻回一株灵草')}
  else{S.lingshi+=20+rnd(30);addLog('雪灵兽寻回一些灵石')}
  if(chance(20)&&S.petLv<10){S.petLv++;addLog('雪灵兽成长，等级+'+S.petLv)}
 }
 if(S.turn%12===0)saveGame(true);
 return true;
}
function settleDebt(){
 if(S.lingshi>=0){
  if(S.flags.debt){S.flags.debt=false;addLog('你已还清负债，坊市商会撤销了悬赏')}
  return;
 }
 var rate=isHH()?0.1:0.05;
 var interest=Math.ceil(-S.lingshi*rate);
 S.lingshi-=interest;
 addLog('负债计息 '+interest+' 灵石');
 var cap=6000*2;
 if(-S.lingshi>cap){
  if(S.sect&&S.sect.contribution>0){var d=Math.floor(S.sect.contribution*0.3);S.sect.contribution-=d;S.lingshi+=d;addLog('宗门贡献抵扣负债 '+d)}
  if(-S.lingshi>cap){
   if(!S.flags.debt){addLog('坊市商会发布悬赏，限期偿债');S.flags.debt=true}
   if(chance(20)){S.pendingBattle='choujia';addLog('讨债修士上门逼债')}
  }
 }
}
function settleStatus(){
 // 毒素
 if(S.status.poison){
  var lv={微毒:[.05,3],轻毒:[.1,5],剧毒:[.2,8],断肠:[.35,3]}[S.status.poison];
  var eff=lv[0];if(chance(S.stats.shenshi*3))eff*=0.5;
  var dmg=S.maxQX*eff;S.qixue-=dmg;
  S.poisonTurn=(S.poisonTurn||lv[1])-1;
  if(S.poisonTurn<=0){S.status.poison=null;addLog('毒素已尽')}
  if(S.qixue<=0)return die('poison');
 }
 // 心魔
 if(S.status.xinmo>0){
  if(chance(20))addLog('心魔扰动，闭关效率受损');
  if(chance(8+S.stats.daoxin*0.35)){S.status.xinmo--;if(S.status.xinmo<=0)addLog('心魔已消，道心复明')}
 }
 if(S.yeli>=150&&chance(25)){triggerEvent('xinmo_event')}
}
// ================= 剑道系统 =================
var JIAN_PATH={
 fan:{name:'凡剑·执拙道',desc:'以凡人之躯铸巅峰之剑，稳扎稳打，无心魔业力之患',bonus:'剑招威力+10%'},
 xian:{name:'仙剑·浩然道',desc:'心存浩然正气，剑克魔妖，功德愈厚剑愈锋',bonus:'对魔妖伤害+50%，功德加成剑威'},
 mo:{name:'魔剑·血煞道',desc:'以杀戮养剑，吸血噬灵，威力绝伦但心魔日盛',bonus:'剑招吸血20%，心魔+'}
};
var JIAN_INTENT={
 none:{name:'无剑意',desc:'剑招平实'},
 haoran:{name:'浩然剑意',desc:'剑出正大光明，魔妖见之胆寒'},
 xuesha:{name:'血煞剑意',desc:'剑带血腥，伤及敌则自补气血'}
};
var JIAN_NAMES=['未入门','剑势','剑气','剑心','剑丹','剑婴','剑意','剑尊'];
function monthlyJian(){
 var g=(2+rnd(4))*(1+S.stats.wuxing*0.03)*S.buffs.jian;
 if(S.location.indexOf('剑冢')>=0)g*=2;
 S.jianwu+=Math.round(g);
 var th=[0,100,300,800,2000,5000,12000,30000];
 while(S.jian<7&&S.jianwu>=th[S.jian+1]){
  S.jian++;
  addLog('剑道精进，臻至「'+JIAN_NAMES[S.jian]+'」');
  // 剑心·选择分支路线
  if(S.jian===3&&!S.jianPath){
   S.jianPath=pick(['fan','xian','mo']);
   addLog('心剑初成，你择定剑道路线：'+JIAN_PATH[S.jianPath].name);
  }
  // 剑意觉醒
  if(S.jian===6&&!S.swordIntent){
   S.swordIntent=S.jianPath==='xian'?'haoran':S.jianPath==='mo'?'xuesha':'none';
   addLog('剑意觉醒：'+JIAN_INTENT[S.swordIntent].name);
  }
  // 剑丹·凝练考验
  if(S.jian===4){
   if(!chance(55+S.stats.wuxing*2)){
    S.jian--;S.jianwu=th[4];
    addLog('剑丹凝练失败，剑境跌落回「剑气」，需重新积累剑悟');
   }else{
    addLog('剑丹凝练成功，剑气化为实质剑丹！');
   }
  }
  // 剑婴·破茧考验
  if(S.jian===5){
   if(!chance(45+S.stats.wuxing*2)){
    S.jian--;S.jianwu=th[5];
    addLog('剑婴破茧失败，剑境跌落回「剑丹」，心魔滋生');
    S.status.xinmo=(S.status.xinmo||0)+3;
   }else{
    addLog('剑婴破茧成功，剑丹化为剑灵雏形！');
   }
  }
  // 剑尊考验
  if(S.jian===7){
   addLog('剑心通明，需渡剑尊考验！');
   S.flags.jianzunTest=true;
   triggerEvent('jianzun_test');
  }
 }
}
function swordPowerMult(){
 var m=1;
 if(S.jianPath==='fan')m*=1.1;
 if(S.jianPath==='xian')m*=1+Math.min(.5,S.gongde/200);
 if(S.jianPath==='mo')m*=1.2;
 if(S.flags.jianxintongming)m*=1.2;
 return m;
}
function afterMonthAction(wasBiguan){
 monthlyJian();
 // 五年升仙大会
 if(S.month===0&&S.year>0&&S.year%5===0&&!S.flags.dahuiThisYear){
  S.flags.dahuiThisYear=true;
  triggerEvent('shengxian_dahui');return true;
 }
 if(S.month!==0)S.flags.dahuiThisYear=false;
 // 修炼时功法与法术熟练度自然增长
 var g=S.gongfa[0];
 if(g&&g.lv<5){g.exp+=3;if(g.exp>=g.lv*50){g.lv++;g.exp=0;addLog('功法《'+g.name+'》自然参悟至第'+g.lv+'层')}}
 var f=S.fashu[0];
 if(f&&f.lv<5){f.exp+=2;if(f.exp>=f.lv*40){f.lv++;f.exp=0;addLog('法术《'+f.name+'》自然参悟至第'+f.lv+'层')}}
 if(S.curEvent)return true;
 var p=MODES[S.mode].qiyu;
 if(chance(p)){
  var id=rollEventId();
  if(wasBiguan){S.biguanLeft=Math.max(0,S.biguanLeft-1)}
  triggerEvent(id);return true;
 }
  // 剑修专属事件（8%概率）
  if(swordTryRandomEvent())return true;
  return false;
}
function cultivate(){
 if(S.flags.captive)return toast('囚禁中无法修炼');
 if(!advanceMonth())return;
 if(S.dead)return;
 if(S.xiuwei>=NEED[S.realm]){
  setStory('本月打坐','修为已满，继续打坐难有寸进，不如尝试突破。',[]);
 }else{
  var g=monthGain(false);S.xiuwei=Math.min(NEED[S.realm],S.xiuwei+g);
  addLog('打坐修炼，修为+'+g.toFixed(1));
 }
 if(afterMonthAction(false)){renderAll();return}
 backToStory('本月打坐，灵力运转一个周天。');
}
function askBiguan(){
 if(S.flags.captive)return toast('囚禁中无法闭关');
 S.sceneTitle='闭关潜修';
 S.sceneText='选择闭关时长，跳过平淡岁月，只保留关键事件。\n闭关期间修炼效率翻倍，但每月仍有奇遇判定，触发即会打断闭关。';
 S.sceneChoices=[
  {tag:'ping',label:'闭关修炼 3 月',go:'startBiguan:3'},
  {tag:'ping',label:'闭关修炼 6 月',go:'startBiguan:6'},
  {tag:'feng',label:'闭关修炼 12 月',go:'startBiguan:12'},
  {tag:'feng',label:'闭死关 24 月（寿元消耗如常）',go:'startBiguan:24'},
  {tag:'ji',label:'闭关修剑 3 月（剑悟翻倍）',go:'startBiguanSword:3'},
  {tag:'ji',label:'闭关修剑 6 月（剑悟翻倍）',go:'startBiguanSword:6'},
  {tag:'ji',label:'闭关修剑 12 月（剑悟翻倍）',go:'startBiguanSword:12'},
  {tag:'ping',label:'暂不闭关，返回',go:'cancelBiguan'}
 ];
 S.view='story';renderAll();
}
function cancelBiguan(){backToStory('你暂不闭关。')}
function startBiguan(n){S.biguanLeft=n;S.biguanTotal=n;doBiguan()}
function startBiguanSword(n){S.biguanLeft=n;S.biguanTotal=n;S._biguanSword=true;doBiguanSword()}
function doBiguanSword(){
 var interrupted=false,months=0;
 while(S.biguanLeft>0){
  if(!advanceMonth()){renderAll();return}
  if(S.dead)return;
  months++;
  // 闭关修剑：剑悟翻倍
  var g=Math.round((25+rnd(25))*(1+S.stats.wuxing*.08)*S.buffs.jian*2);
  if(S.location.indexOf('剑冢')>=0)g*=1.5;
  S.jianwu+=g;
  monthlyJian();
  S.biguanLeft--;
  var p=MODES[S.mode].qiyu;
  if(!S.curEvent&&chance(p)){interrupted=true;var id=rollEventId();triggerEvent(id);break}
 }
 if(!interrupted){
  S._biguanSword=false;
  addLog('闭关修剑结束，历时'+months+'月，剑悟大增');
  backToStory('你闭关潜修剑道'+months+'月，剑意愈发凝实。');
 }
 renderAll();
}
function doBiguan(){
 var interrupted=false,months=0;
 while(S.biguanLeft>0){
  if(!advanceMonth()){renderAll();return}
  if(S.dead)return;
  months++;
  if(S.xiuwei<NEED[S.realm]){var g=monthGain(true);S.xiuwei=Math.min(NEED[S.realm],S.xiuwei+g)}
  monthlyJian();
  S.biguanLeft--;
  var p=MODES[S.mode].qiyu;
  if(!S.curEvent&&chance(p)){interrupted=true;var id=rollEventId();triggerEvent(id);break}
 }
 if(!interrupted){
  S._biguanSword=false;
  addLog('闭关结束，历时'+months+'月');
  backToStory('闭关'+months+'月，修为有所精进。');
 }else{
  addLog('闭关第'+months+'月被奇遇打断，剩余'+S.biguanLeft+'月');
 }
 renderAll();
}
function explore(){
 if(!advanceMonth())return;
 if(S.dead)return;
 var s=seasonOf(S.month%12),bonus=s==='春'?10:0;
 var roll=rnd(100)+bonus;
 if(roll<=45){ // 遭遇妖兽/敌人
  startWildBattle();
 }else if(roll<=80){
  var id=rollEventId(true);triggerEvent(id);
 }else{
  addLog('外出历练，无所收获');
  backToStory('你在外围转了一圈，风平浪静，并无机缘。');
 }
 renderAll();
}
// 通用剧情设置
function setStory(title,text,choices){S.sceneTitle=title;S.sceneText=text;S.sceneChoices=choices;S.view='story'}
function backToStory(add){
 closeMore();
 S.view='story';S.sceneTitle='主界面';
 S.sceneText=(add?add+'\n\n':'')+'时节：'+seasonOf(S.month%12)+'｜所在：'+S.location+'\n可通过下方指令继续行动，或直接点击场景选项。';
 S.sceneChoices=defaultChoices();
}
function defaultChoices(){
 return [];
}

// ================= 奇遇事件系统 =================
function queueBattle(type){S.pendingBattle=type}
function triggerEvent(id){S.curEvent=id}

function renderEventView(panel,title,body){
 var ev=EVENTS[S.curEvent];
 if(!ev){S.curEvent=null;backToStory('奇遇已散。');renderAll();return}
 var theme={ji:'ziqi',feng:'liujin',qing:'taofen',mo:'xuanzi',xiong:'zhusha',ping:'qingyu'}[ev.tag]||'ziqi';
 panel.classList.add(theme);
 title.textContent=ev.title;
 var txt=(typeof ev.text==='function')?ev.text(S):ev.text;
 var h=sceneStrip('ev|'+ev.title);
 h+='<div class="story-text">'+esc(txt)+'</div><div class="choice-list">';
 ev.choices.forEach((c,i)=>{
  var tag=c.tag||ev.tag;
  h+=`<button class="choice" onclick="chooseEvent('${S.curEvent}',${i})"><span class="tag tag-${tag}">〔${tagName(tag)}〕</span>${c.label}</button>`;
 });
 h+='</div>';body.innerHTML=h;
}
function chooseEvent(id,i){
 var ev=EVENTS[id];if(!ev||!ev.choices[i]){S.curEvent=null;renderAll();return}
 var c=ev.choices[i];
 var msg=c.r(S);
 if(msg)addLog(msg);
 S.curEvent=null;
 if(S.dead){renderAll();return}
 if(S.pendingBattle||S.battle){S.view='story';renderAll();return}
 // 闭关接续
 if(S.biguanLeft>0){
  setStory('奇遇已了',(msg?msg+'\n\n':'')+'你尚有 '+S.biguanLeft+' 月闭关未完成。',[
   {tag:'ping',label:'继续闭关（接续剩余月份）',go:'continueBiguan'},
   {tag:'feng',label:'结束闭关，另行安排',go:'endBiguan'}
  ]);
 }else{
  backToStory(msg);
 }
 renderAll();
}
function endBiguan(){S.biguanLeft=0;S._biguanSword=false;backToStory('你结束了闭关。');renderAll()}
function continueBiguan(){
 if(S._biguanSword)return doBiguanSword();
 doBiguan();
}
// 事件池
var EVENT_POOL=['cave','dream','beast_master','old_sit','yujian','hurt_xiu','sanshow','bid_stone','lingcao','spring_wu','hushong','qigai','zhuguo','storbag','luonan','plague','jianwu_cave','leiyu','zhaoxin','zongmen_dabi','yaoshou_chao','heishi','qianbei_test','shanshen_miao','yaoshi_yi','songjian_lun','shanxia_jiu','jianzhong','yueye_fen','tianshu_can','wangchuan_du'];
// 事件情境：只在这些地点关键词出现时允许触发（缺省=任何地点）
var EVENT_CTX={
 bid_stone:['坊市','天阙'],
 heishi:['坊市','天阙','客栈','城门'],
 tianshu_can:['坊市','天阙','客栈'],
 zongmen_dabi:['青云宗'],
 shengxian_dahui:['天阙'],
 shanshen_miao:['青岳','赤炎','寒渊','流沙'],
 jianwu_cave:['剑冢','青岳'],
 jianzhong:['剑冢','青岳'],
 yaoshi_yi:['赤炎','百草谷','天阙','青岳'],
 songjian_lun:['青岳','天阙','赤炎'],
 shanxia_jiu:['青岳','天阙','城门']
};
function _eventAllowed(id){
 var ctx=EVENT_CTX[id];
 if(!ctx)return true;
 var loc=S.location||'';
 for(var i=0;i<ctx.length;i++){if(loc.indexOf(ctx[i])>=0)return true}
 return false;
}
function rollEventId(outdoor){
 var recent=S.recentEvents||[];
 var pool=EVENT_POOL.filter(function(id){return _eventAllowed(id)&&recent.indexOf(id)<0});
 if(!pool.length)pool=EVENT_POOL.filter(_eventAllowed);
 if(!pool.length)pool=EVENT_POOL.slice();
 // 外出历练更偏风险/机缘类
 var id;
 if(outdoor){var risky=pool.filter(function(x){var t=EVENTS[x]&&EVENTS[x].tag;return t==='feng'||t==='xiong'||t==='ji'});id=pick(risky.length?risky:pool)}
 else id=pick(pool);
 S.recentEvents=S.recentEvents||[];
 S.recentEvents.push(id);
 if(S.recentEvents.length>5)S.recentEvents.shift();
 return id;
}

// ================= 事件库 =================
var EVENTS={
// 悬崖古洞得传承
cave:{tag:'ji',title:'悬崖古洞',text:'你在一处绝壁下避雨，偶然发现藤蔓后藏着一个半人高的古洞。洞内石台上摆着一枚蒙尘的玉简，似是前辈修士遗留。洞壁年久失修，碎石不时簌簌落下。',
 choices:[
  {label:'小心取下玉简参悟',tag:'ji',r:s=>{if(chance(15)){s.qixue-=s.maxQX*.15;addLog('洞壁坍塌，受了些伤')}s.ganwu+=15;addItem('残缺玉简',1,'玄');return'得到残缺玉简，感悟+15'}},
  {label:'仔细搜查洞壁暗格',tag:'feng',r:s=>{if(chance(50)){s.lingshi+=80+rnd(120);return'在暗格中翻出前辈遗藏灵石+'+(80+rnd(120))}s.qixue-=s.maxQX*.1;return'暗格有毒烟，呛伤气血'}},
  {label:'风险太大，转身离开',tag:'ping',r:s=>'你选择稳妥，离开了古洞'}
 ]},
// 梦中仙人授法
dream:{tag:'ji',title:'梦中授法',text:'这一夜你梦见一位白衣老者立于云端，抬手间日月轮转。他淡淡看你一眼，屈指一弹，一点清光没入你眉心。',
 choices:[
  {label:'凝神记下梦中道法',tag:'ji',r:s=>{s.ganwu+=10+rnd(15);if(chance(20))addItem('梦中符箓',2,'黄');return'梦中悟道，感悟大增'}},
  {label:'追问老者名号来历',tag:'ji',r:s=>{s.stats.daoxin=Math.min(modeCap(),s.stats.daoxin+1);s.ganwu+=8;return'老者微微一笑消失无踪，你道心+1，感悟+8'}},
  {label:'凡梦而已，不必当真',tag:'ping',r:s=>{s.ganwu+=3;return'依稀记得几分，感悟+3'}}
 ]},
// 灵兽认主
beast_master:{tag:'ji',title:'灵兽认主',text:'你见一只受伤的小灵兽（似狐似貂，毛色雪白）被妖兽追赶，缩在树根下瑟瑟发抖，一双眼睛望着你。',
 choices:[
  {label:'救下它并为其疗伤',tag:'qing',r:s=>{s.qixue-=s.maxQX*.1;if(!s.flags.chongwu){s.flags.chongwu='雪灵兽';return'雪灵兽认你为主，常伴左右'}return'雪灵兽伤势渐好，与你亲近'}},
  {label:'任它自生自灭',tag:'mo',r:s=>'你转身离去'}
 ]},
// 前辈坐化留遗蜕
old_sit:{tag:'ji',title:'坐化遗蜕',text:'山林深处，你发现一位枯坐的老者，气息全无，已然坐化。其身前放着一只储物袋与一柄拂尘，面容安详。',
 choices:[
  {label:'叩首后取走遗物',tag:'ping',r:s=>{s.lingshi+=80+rnd(120);addItem('拂尘',1,'玄');s.gongde+=2;return'取走遗物，灵石+，功德+2（入土为安）'}},
  {label:'只取一件，余者陪葬',tag:'ping',r:s=>{s.lingshi+=50;return'只取少量灵石，余者陪葬'}}
 ]},
// 神秘玉简
yujian:{tag:'ji',title:'神秘玉简',text:'你在溪涧边捡到一枚温润的玉简，贴上眉心，隐约有无数文字流过，却看不真切。',
 choices:[
  {label:'花时间参悟',tag:'ji',r:s=>{var g=10+rnd(20);s.ganwu+=g;return'参悟玉简，感悟+'+g}},
  {label:'留待日后',tag:'ping',r:s=>{addItem('神秘玉简',1,'玄');return'收起玉简'}}
 ]},
// 受伤修士求救
hurt_xiu:{tag:'feng',title:'受伤修士',text:'一名浑身是血的修士跌落在你面前，抓住你衣袖：“道友救我……我乃青云宗弟子，必有厚报。”远处似有追杀者的气息逼近。',
 choices:[
  {label:'出手相救并藏匿',tag:'feng',r:s=>{if(chance(40)){s.qixue-=s.maxQX*.2;addLog('被追杀者波及受伤')}s.gongde+=10;s.lingshi+=100;if(!s.favor.gu)s.favor.gu=0;s.favor.gu=(s.favor.gu||0)+15;return'救下青云宗弟子，功德+10，好感+15，灵石谢礼'}},
  {label:'不愿惹祸，绕道而行',tag:'mo',r:s=>{s.yeli+=0;return'你选择明哲保身'}},
  {label:'趁火打劫',tag:'mo',r:s=>{s.lingshi+=60;s.yeli+=10;return'劫走其财物，业力+10'}}
 ]},
// 散修斗法被波及
sanshow:{tag:'xiong',title:'散修斗法',text:'前方两名散修正斗得难解难分，法术横飞。其中一人瞥见你，大喝：“道友助我，战利品平分！”',
 choices:[
  {label:'助其中一方',tag:'xiong',r:s=>{queueBattle('sanxiu');return'你卷入了斗法'}},
  {label:'远远避开',tag:'ping',r:s=>'你绕开了是非之地'}
 ]},
// 赌石
bid_stone:{tag:'feng',title:'坊市赌石',text:'坊市角落有人摆赌石摊，花 50 灵石可购一块原石，切开或有灵石矿、或一无所获。',
 choices:[
  {label:'花50灵石赌一块',tag:'feng',r:s=>{if(s.lingshi<50)return'灵石不足';s.lingshi-=50;var r=rnd(100);if(r<=50){return'原石切开，空空如也，亏了50'}else if(r<=85){s.lingshi+=120;return'切出灵石矿，净赚70'}else{s.lingshi+=400;return'切出上品灵玉，大赚350！'}}},
  {label:'不赌为赢',tag:'ping',r:s=>'你克制住了赌性'}
 ]},
// 灵草
lingcao:{tag:'ji',title:'崖边灵草',text:'你嗅到一缕药香，循声寻去，见崖缝里长着几株年份不浅的灵草，旁边却盘着一条花蛇（低阶妖兽）。',
 choices:[
  {label:'驱蛇采药',tag:'feng',r:s=>{if(chance(30)){s.qixue-=s.maxQX*.1;addLog('被蛇咬了一口')}addItem('年份灵草',2);s.ganwu+=2;return'采得灵草×2'}},
  {label:'投石惊蛇后速采',tag:'ji',r:s=>{addItem('年份灵草',1);if(chance(20)){s.status.poison='轻毒';return'惊蛇后采得灵草×1，但被蛇尾扫中毒'}return'趁蛇受惊，采得灵草×1'}},
  {label:'放弃',tag:'ping',r:s=>'你不愿冒险'}
 ]},
// 山泉悟道
spring_wu:{tag:'ji',title:'山泉悟道',text:'你在一处灵泉旁打坐，泉水叮咚，与吐纳隐隐相合，一时心有所感。',
 choices:[
  {label:'顺势参悟',tag:'ji',r:s=>{var g=8+rnd(12);s.ganwu+=g;s.lingli=Math.min(s.maxLL,s.lingli+20);return'灵泉悟道，感悟+'+g+'，灵力恢复'}},
  {label:'在泉边彻夜修行',tag:'feng',r:s=>{s.ganwu+=15;s.lingli=s.maxLL;s.qixue-=s.maxQX*.05;return'彻夜吐纳，感悟+15，灵力全满，但气血略有损耗'}},
  {label:'取些泉水便走',tag:'ping',r:s=>{s.lingli=Math.min(s.maxLL,s.lingli+30);return'灵力恢复'}}
 ]},

// 富商护送
hushong:{tag:'feng',title:'护送之托',text:'一位行商模样的人拦住你，愿出 150 灵石请你护送他穿过这片山林，途中恐有妖兽劫匪。',
 choices:[
  {label:'接下护送',tag:'feng',r:s=>{if(chance(35)){queueBattle('feitu');return'途中遭遇劫匪'}s.lingshi+=150;return'一路平安，得酬劳150灵石'}},
  {label:'婉拒',tag:'ping',r:s=>'你婉拒了委托'}
 ]},
// 乞丐高人
qigai:{tag:'ji',title:'疯癫乞丐',text:'一个蓬头垢面的老乞丐拦住你讨要吃食，嘴里念叨着旁人听不懂的口诀，眼神偶尔闪过一道精光。',
 choices:[
  {label:'赠他丹药/干粮，听他念叨',tag:'ji',r:s=>{if(hasItem('聚气丹(下品)')>0){removeItem('聚气丹(下品)',1)}var g=15+rnd(20);s.ganwu+=g;return'老乞丐传你几句口诀，感悟+'+g}},
  {label:'不予理会',tag:'ping',r:s=>'你绕开了他'}
 ]},
// 朱果
zhuguo:{tag:'ji',title:'朱果现世',text:'你见前方霞光隐隐，一株矮树上结着三枚火红的果子，药香扑鼻，竟是难得一见的朱果。',
 choices:[
  {label:'全部采下服食',tag:'ji',r:s=>{s.qixue=s.maxQX;s.lingli=s.maxLL;s.ganwu+=10;s.stats.zizhi=Math.min(modeCap(),s.stats.zizhi+1);return'服食朱果，气血灵力全满，资质+1'}},
  {label:'采下留用',tag:'ping',r:s=>{addItem('朱果',2,'','pill');return'朱果×2 入袋'}},
  {label:'只采一枚慢慢炼化',tag:'ji',r:s=>{s.ganwu+=20;s.stats.wuxing=Math.min(modeCap(),s.stats.wuxing+1);return'缓缓炼化一枚朱果，感悟+20，悟性+1'}}
 ]},
// 遗落储物袋
storbag:{tag:'feng',title:'遗落之物',text:'路旁草丛里有一只遗落的小袋，内有百来块灵石。四下无人，远处一个身影似乎正在寻找什么。',
 choices:[
  {label:'原地等候失主',tag:'ping',r:s=>{s.gongde+=5;s.lingshi+=30;return'失主感激，功德+5，谢礼30灵石'}},
  {label:'据为己有',tag:'mo',r:s=>{s.lingshi+=100;s.yeli+=3;return'灵石+100，业力+3'}},
  {label:'只取一半，放回原处',tag:'qing',r:s=>{s.lingshi+=50;s.gongde+=1;return'取五十灵石，放回五十，功德+1'}}
 ]},
// 落难情缘
luonan:{tag:'qing',title:'路遇落难',text:'你见一位风姿出众的年轻修士被妖兽所伤，倚树喘息，正是有过一面之缘的人物，其抬眼望向你。',
 choices:[
  {label:'为其疗伤，好言相慰',tag:'qing',r:s=>{var pool=ROLES.filter(r=>s.gender==='自定义'||r.gender!==s.gender);var rid=pick(pool).id;s.favor[rid]=(s.favor[rid]||0)+18;s.gongde+=2;if(hasItem('聚气丹(下品)')>0)removeItem('聚气丹(下品)',1);return'救下'+ROLES.find(r=>r.id===rid).name+'，好感+18'}},
  {label:'赠药后离去',tag:'ping',r:s=>{s.gongde+=3;return'赠药离去，功德+3'}}
 ]},
// 凡人瘟疫
plague:{tag:'feng',title:'山下瘟疫',text:'你路过一个凡人村落，村中爆发瘟疫，哀鸿遍野。村老跪在你面前，求“活神仙”垂怜。',
 choices:[
  {label:'出手救治（耗丹药灵力）',tag:'feng',r:s=>{s.gongde+=15;s.lingli=Math.max(0,s.lingli-s.maxLL*.3);s.lingshi+=40;if(s.path===0||s.path===3)s.ganwu+=8;return'救治村民，功德+15，感悟+8'}},
  {label:'凡人自有命数',tag:'mo',r:s=>'你叹息离去'}
 ]},
// 剑冢
jianwu_cave:{tag:'ji',title:'断剑谷',text:'你误入一片遍地断剑的山谷，残剑呜咽，似有无数未竟的剑意萦绕其间。',
 choices:[
  {label:'静坐感悟剑意',tag:'ji',r:s=>{var g=30+rnd(50);s.jianwu+=g;return'沉浸剑冢，剑道感悟+'+g}},
  {label:'拾一柄残剑',tag:'ping',r:s=>{addItem('残剑',1,'黄');return'拾得残剑一柄'}}
 ]},
// 心魔
xinmo_event:{tag:'mo',title:'心魔幻境',text:'眼前景象骤然扭曲，你坠入一片幻境。幻境中是你最深的执念——或为权势，或为旧人，或为对死亡的恐惧，一个“你”含笑招手。',
 choices:[
  {label:'守住本心，斩破幻象',tag:'mo',r:s=>{if(chance(clamp(40+s.stats.daoxin*2,0,90))){s.stats.daoxin=Math.min(modeCap(),s.stats.daoxin+2);s.ganwu+=15;return'勘破心魔，道心+2，感悟+15'}s.status.xinmo=3;s.qixue-=s.maxQX*.2;return'被心魔所趁，心魔缠身，气血受损'}},
  {label:'沉溺幻境',tag:'mo',r:s=>{s.qixue-=s.maxQX*.3;s.status.xinmo=4;return'沉溺幻象，大受损伤'}}
 ]},
// 雷雨悟道
leiyu:{tag:'ji',title:'雷雨之夜',text:'一夜雷雨交加，你立于檐下，看天雷裂空，忽有所感，似触摸到一丝天地法则。',
 choices:[
  {label:'观雷悟道',tag:'ji',r:s=>{var g=12+rnd(18);s.ganwu+=g;return'观雷有感，感悟+'+g}},
  {label:'闭门不出',tag:'ping',r:s=>{s.ganwu+=3;return'感悟+3'}}
 ]},
// 宗门招新
zhaoxin:{tag:'ping',title:'宗门招新',text:'山道上几名青云宗外门弟子设点招新，为首者见你有灵根，颔首道：“可愿随我上山，入我青云宗？”',
 choices:[
  {label:'愿意拜入青云宗',tag:'ping',r:s=>{joinSect(true,true);return'你随招新弟子上山'}},
  {label:'暂不入宗门',tag:'ping',r:s=>'你想再历练些时日'}
 ]},
zongmen_dabi:{tag:'event',title:'宗门大比',text:'青云宗三年一度的大比开赛，演武场上弟子云集，长老们端坐高台。',
 choices:[
  {label:'报名参赛',tag:'event',r:s=>{
    if(s.realm<1){s.rep+=5;return'你修为尚浅，初赛即被淘汰，声望+5'}
    var winRate=35+s.realm*8+s.jian*10+s.stats.wuxing*1.5;
    if(s.jianPath)winRate+=5;
    if(chance(winRate)){
     s.rep+=30;s.lingshi+=500;if(s.sect)s.sect.contribution+=200;
     if(s.jian>=6){s.ganwu+=30;s.rep+=20;return'你剑意纵横，一剑压尽全场，夺得剑尊魁首！声望+50，灵石+500，感悟+30，贡献+200'}
     if(s.jian>=4){s.ganwu+=15;return'你剑势凌厉，过关斩将夺得剑魁！声望+30，灵石+500，感悟+15，贡献+200'}
     return'你过关斩将夺得名次！声望+30，灵石+500，贡献+200'
    }
    s.rep+=10;return'你参赛虽败犹荣，声望+10'
  }},
  {label:'旁观高手对决',tag:'ji',r:s=>{s.jianwu+=25;return'你旁观高手对决，剑道感悟+25'}}
 ]},
yaoshou_chao:{tag:'event',title:'妖兽潮',text:'山林中妖兽躁动，一股妖兽潮正向修士聚居地涌来，凡人哭喊奔逃。',
 choices:[
  {label:'挺身而出抵御妖兽',tag:'event',r:s=>{s.rep+=20;s.pendingBattle='yaoshou';return'你加入抵御，声望+20，遭遇妖兽！'}},
  {label:'组织凡人撤离',tag:'qing',r:s=>{s.gongde+=15;s.rep+=10;return'你组织凡人撤离，功德+15，声望+10'}},
  {label:'事不关己远遁',tag:'event',r:s=>{s.yeli+=3;return'你远遁避开，业力+3'}}
 ]},
heishi:{tag:'mo',title:'黑市交易',text:'巷尾昏暗处，一个斗篷人拦住你，压低声音道："道友好眼力？我这有件来路不明的法器，便宜出。"他掀开一角，寒光一闪。',
 choices:[
  {label:'买下法器（灵石500）',tag:'mo',r:s=>{if(s.lingshi<500)return'你灵石不足';s.lingshi-=500;if(chance(60)){s.weaponAtk+=20;return'买到一件趁手法器，攻击+20'}s.yeli+=5;return'买到赃物法器，虽好用但业力+5，攻击+10'}},
  {label:'报官捉拿',tag:'ping',r:s=>{if(chance(50)){s.rep+=15;return'你举报了黑市贩子，声望+15'}s.yeli+=2;return'贩子逃脱，你反被记恨，业力+2'}},
  {label:'婉拒离开',tag:'ping',r:s=>'你不愿沾染黑市，转身离去'}
 ]},
qianbei_test:{tag:'ji',title:'前辈考验',text:'一棵老松下，白眉老者盘膝而坐，见你过来，睁眼道："小友，我有三问，答得上，传你一程。"他伸出一根手指。',
 choices:[
  {label:'问：何为道？',tag:'ji',r:s=>{if(s.stats.daoxin>=40){s.ganwu+=25;s.jianwu+=30;return'你答得恳切，老者点头，感悟+25，剑道感悟+30'}return'你答得含糊，老者摇摇头'}},
  {label:'问：何为长生？',tag:'ji',r:s=>{if(s.stats.wuxing>=8){s.stats.xianyuan=Math.min(modeCap(),s.stats.xianyuan+1);return'你悟性不凡，老者传你一丝机缘，仙缘+1'}return'你答得平庸，老者不语'}},
  {label:'推辞不敢受教',tag:'ping',r:s=>{s.gongde+=2;return'你谦逊推辞，老者微笑，功德+2'}}
 ]},
 // 剑尊考验
 jianzun_test:{tag:'ji',title:'剑尊考验',text:'剑心通明，天地间似有一道无形剑压降临。你眼前浮现一柄虚幻长剑，那是你剑道之路的执念所化。要登剑尊，必先斩破此念。',
 choices:[
  {label:'以剑破念，硬撼心剑',tag:'ji',r:s=>{
    var pow=30+s.jian*5+s.stats.wuxing*2;
    if(chance(pow)){s.jianwu+=500;s.ganwu+=30;s.flags.jianzunTest=false;return'你一剑斩破心剑，剑压散去！剑尊境界稳固，剑悟+500，感悟+30'}
    s.qixue=Math.max(1,s.qixue-s.maxQX*.3);s.flags.jianzunTest=false;return'心剑反噬，你口吐鲜血退去，剑尊考验失败，气血-30%（可继续积累剑悟后再来）'
  }},
  {label:'以功德镇压心魔',tag:'qing',r:s=>{
    if(s.gongde>=50){s.gongde-=50;s.jianwu+=300;s.flags.jianzunTest=false;return'你念诵功德，心剑化为流光散去！以功德换剑尊，剑悟+300，功德-50'}
    return'你功德不足，心剑纹丝不动。需积累功德50或提升剑道后再来'
  }},
  {label:'暂且退避，日后再试',tag:'ping',r:s=>{s.flags.jianzunTest=true;return'你按捺剑心，暂避锋芒，待剑悟更深厚时再行考验'}}
 ]},
 // 五年升仙大会
 shengxian_dahui:{tag:'feng',title:'五年升仙大会',text:'天阙城钟声大作，五年一度的升仙大会开幕。各路修士云集，擂台之上高手林立，据说登仙者可获宗门长老青睐、天材地宝与无上功法。',
 choices:[
  {label:'登台挑战（筑基以上方可）',tag:'feng',r:s=>{
    if(s.realm<1)return'你修为尚浅（需筑基），在台下观礼，见闻大涨，感悟+5';
    var rate=30+s.realm*10+s.jian*8+s.stats.wuxing*2;
    if(chance(rate)){s.rep+=50;s.lingshi+=2000;s.ganwu+=40;s.achieve.push('升仙大会夺魁');if(s.sect)s.sect.contribution+=500;return'你一路过关斩将，夺得升仙大会魁首！声望+50，灵石+2000，感悟+40，宗门贡献+500'}
    if(chance(50)){s.rep+=15;return'你虽未夺魁，但表现亮眼，声望+15'}
    s.qixue=Math.max(1,s.qixue-s.maxQX*.2);return'你在擂台上被击败，受了些伤，气血-20%'
  }},
  {label:'台下观礼，偷师学艺',tag:'ping',r:s=>{s.ganwu+=15;s.jianwu+=20;return'你在台下观摩高手斗法，感悟+15，剑悟+20'}},
  {label:'不凑热闹，回山修炼',tag:'ping',r:s=>{return'你对盛会无动于衷，继续苦修'}}
 ]},
// —— 荒庙神像 ——
shanshen_miao:{tag:'feng',title:'荒庙神像',text:'山道尽头一座土地庙，屋顶漏雨，土偶半塌，供桌上积着厚灰。奇怪的是，泥像怀里竟压着只完好的木匣。',
choices:[
 {label:'先洒扫供奉，再动木匣',tag:'ping',r:s=>{s.gongde+=3;if(chance(70)){s.lingshi+=40+rnd(60);addItem('护身符箓',1,'黄','fu');return'你拂去积尘、点香行礼，功德+3。木匣中得灵石与护身符箓一张'}return'你行礼供奉，功德+3，木匣却只余香灰'}},
 {label:'直接撬开木匣',tag:'feng',r:s=>{s.yeli+=2;var g=100+rnd(150);s.lingshi+=g;if(chance(25)){s.qixue-=s.maxQX*.08;return'木匣里有'+g+'灵石，泥像却因震动塌落，砸伤了你（气血-8%）'}return'撬开木匣，得灵石'+g+'，业力+2'}},
 {label:'不留痕迹，径自离开',tag:'ping',r:s=>'你拱手一礼，转身离开'}
 ]},
// —— 药铺义诊 ——
yaoshi_yi:{tag:'qing',title:'药铺义诊',text:'镇口药铺前跪着母子二人，孩子高热不退，妇人攥着几枚铜钱央求赊药。郎中皱眉摇头，算盘拨得噼啪作响。',
choices:[
 {label:'替他们付下药钱（60灵石）',tag:'qing',r:s=>{if(s.lingshi<60){s.gongde+=2;return'你身上灵石不够，只留下几枚碎银，功德+2'}s.lingshi-=60;s.gongde+=8;s.rep+=5;return'你付下药钱，孩子当日退热。功德+8，声望+5'}},
 {label:'赠一枚疗伤丹药',tag:'qing',r:s=>{var p=['回血丹','聚气丹'];for(var i=0;i<p.length;i++){if(hasItem(p[i])>0){removeItem(p[i],1);s.gongde+=5;s.rep+=3;return'你赠出'+p[i]+'，孩子服下转危为安。功德+5，声望+3'}}s.gongde+=1;return'你身上并无丹药，只得作罢'}},
 {label:'事不关己，走进药铺',tag:'ping',r:s=>{s.ganwu+=3;return'你只是来采买，感悟+3'}}
 ]},
// —— 松间论道 ——
songjian_lun:{tag:'ji',title:'松间论道',text:'松荫下几位修士围坐辩道，见你路过便招手：“道友可愿一试？败者请教，胜者指路。”满座目光投来。',
choices:[
 {label:'起身应辩，以理服人',tag:'ji',r:s=>{var rate=30+s.stats.wuxing*4+Math.floor(s.jianwu/50);if(chance(rate)){s.ganwu+=12;s.rep+=5;return'你三言破其立论，众人拱手称服。感悟+12，声望+5'}s.qixue-=s.maxQX*.1;s.ganwu+=5;return'你被问得哑口，脸上挂不住，但听得旁人机锋，感悟+5（气血-10%）'}},
 {label:'只听不言，默默记录',tag:'ping',r:s=>{s.ganwu+=8;return'你静听半日，把各家说法记在心里，感悟+8'}},
 {label:'抱拳借故离开',tag:'ping',r:s=>'你不想卷入是非，抱拳离去'}
 ]},
// —— 山下酒肆 ——
shanxia_jiu:{tag:'ping',title:'山下酒肆',text:'山下酒肆人声鼎沸，说书先生醒木一拍：“话说三百年前，青岳山有剑仙斩妖——”满堂哄然叫好。',
choices:[
 {label:'点一壶浊酒，听完整场（10灵石）',tag:'ping',r:s=>{if(s.lingshi<10)return'你摸摸空袖，悻悻作罢';s.lingshi-=10;s.ganwu+=10;if(chance(30)){addItem('年份灵草',1);return'酒喝到一半，听说后山有灵草出没，收获年份灵草一株，感悟+10'}return'你听完一场旧事，感悟+10'}},
 {label:'请邻桌散修喝一杯（30灵石）',tag:'qing',r:s=>{if(s.lingshi<30)return'囊中羞涩，你只添了一盏自饮';s.lingshi-=30;if(chance(50)){addItem('护身符箓',1,'黄','fu');return'那散修酒过三巡，塞给你一张护身符箓道谢'}return'散修与你碰杯，闲话几句，江湖气足'}},
 {label:'起身离去',tag:'ping',r:s=>'你听了一耳朵热闹，起身离去'}
 ]},
// —— 剑冢 ——
jianzhong:{tag:'ji',title:'剑冢',text:'荒谷深处插满断剑，锈迹斑斑，却有一股未散的锋锐之气。剑柄上刻着不同名号，是历代剑修埋剑之处。',
choices:[
 {label:'拔出一柄断剑，以气机相引',tag:'feng',r:s=>{if(s.jian>=2){s.jianwu+=60+rnd(60);return'断剑嗡鸣，剑意如水入体，剑悟大增'}s.qixue-=s.maxQX*.12;s.jianwu+=20;return'你剑道尚浅，剑气反噬，气血-12%，剑悟+20'}},
 {label:'为断剑扫尘立碑',tag:'qing',r:s=>{s.gongde+=6;s.jianwu+=15;return'你一一拂去断剑上的尘土，功德+6，剑悟+15'}},
 {label:'不碰这些戾气重的兵刃',tag:'ping',r:s=>'你不愿取他人旧剑，默默离开'}
 ]},
// —— 月夜孤坟 ——
yueye_fen:{tag:'xiong',title:'月夜孤坟',text:'月色昏黄，路旁一座孤坟无碑。坟头忽地冒出青烟，一个模糊人影缓缓起身，声音沙哑：“道友……可愿听我一言？”',
choices:[
 {label:'停步倾听',tag:'feng',r:s=>{s.ganwu+=15;s.status.xinmo=(s.status.xinmo||0)+1;return'你听了一夜旧事，感悟+15，心头却压上一层阴翳（心魔+1）'}},
 {label:'以功德为其超度',tag:'qing',r:s=>{if(s.gongde<10)return'你功德不足，超度之言苍白无力，青烟缓缓散去';s.gongde-=10;if(chance(40)){s.stats.xianyuan=Math.min(modeCap(),s.stats.xianyuan+1);s.ganwu+=10;return'你诵经一夜，青烟散尽，仙缘+1，感悟+10'}return'你诵经一夜，青烟散去，功德散尽，心中安宁'}},
 {label:'加快脚步离开',tag:'ping',r:s=>{s.stats.daoxin=Math.min(modeCap(),s.stats.daoxin+1);return'你目不斜视走过，道心+1'}}
 ]},
// —— 天书残页 ——
tianshu_can:{tag:'ji',title:'天书残页',text:'坊市角落，跛脚老者摊开一页泛黄薄绢：“天书残页，有缘者读得懂，无缘者白搭银子。”围观者摇头散去。',
choices:[
 {label:'花200灵石买下参悟',tag:'feng',r:s=>{if(s.lingshi<200)return'你掏不出两百灵石，老者摇头收摊';s.lingshi-=200;if(s.stats.wuxing>=8){s.ganwu+=30;s.stats.wuxing=Math.min(modeCap(),s.stats.wuxing+1);return'绢上文字竟自行转动，你一夜参透一句：感悟+30，悟性+1'}s.ganwu+=8;return'你盯着薄绢看了一夜，只识得三个字，感悟+8'}},
 {label:'摇头走开',tag:'ping',r:s=>'你不信这些故弄玄虚的东西，转身走开'}
 ]},
// —— 忘川渡口 ——
wangchuan_du:{tag:'xiong',title:'忘川渡口',text:'雾里传来摇橹声，一条没有船夫的小舟泊在岸边。舟头刻着两行小字：过河者，付三载春秋。',
choices:[
 {label:'登舟渡河',tag:'xiong',r:s=>{if(leftSY()<=5)return'你寿元已薄，登舟即恐不返，终究退了回来';s.shouyuan=Math.max(s.age+1,s.shouyuan-3);s.stats.xianyuan=Math.min(modeCap(),s.stats.xianyuan+1);s.ganwu+=20;return'河上三日如隔一世，你悟出几分天机：仙缘+1，感悟+20，寿元-3'}},
 {label:'折返，不渡此河',tag:'ping',r:s=>{s.stats.daoxin=Math.min(modeCap(),s.stats.daoxin+1);return'你退步回头，道心+1'}},
 {label:'问那雾里的声音是谁',tag:'ji',r:s=>{if(chance(35)){s.ganwu+=12;return'雾里传来一声轻笑：“我也是过河人。”你兀自立了半日，感悟+12'}return'没有回应，雾散了，你只听得水声'}}
 ]}
};

// ================= 突破系统 =================
function smallRate(){
 var base=clamp(55+S.stats.wuxing*1.8,0,95);
 if(isLA())base+=20;if(isHH())base-=20;return clamp(base,5,98);
}
function bigRate(route){
 var r=BREAK[S.realm][route];
 if(isLA()){r+=20;if(S.la.system==='神级选择')r+=10}if(isHH())r-=20;return clamp(r,3,99);
}
function breakthrough(){
 if(S.flags.captive)return toast('囚禁中无法突破');
 if(S.breakCd>0)return toast('突破冷却中，还需'+S.breakCd+'月');
 if(S.xiuwei<NEED[S.realm])return toast('修为未满（'+Math.floor(S.xiuwei)+'/'+NEED[S.realm]+'）');
 if(S.sub<3)doSmallBreak();
 else if(S.realm>=REALMS.length-1){toast('已登仙圆满，此界之巅，再无进阶之路');S.xiuwei=NEED[S.realm]}
 else chooseRouteView();
}
function doSmallBreak(){
 var rate=clamp(Math.round(smallRate()+(S.breakBonus||0)),5,98);
 if(chance(rate)){
  S.sub++;S.xiuwei=0;S.breakBonus=0;
  addLog('小突破成功，进阶'+REALMS[S.realm]+'·'+SUBS[S.sub]);
  // 小幅气血灵力成长
  S.maxQX+=10;S.maxLL+=10;S.qixue=S.maxQX;S.lingli=S.maxLL;
  backToStory('小突破成功，境界稳固，气血灵力上限提升。');
 }else{
  S.xiuwei=Math.floor(S.xiuwei*.7);S.breakCd=6;
  S.breakBonus=Math.min(20,(S.breakBonus||0)+5);
  if(chance(25))S.status.injury+=3;
  addLog('小突破失败，修为回落；下次突破+'+S.breakBonus+'%');
  backToStory('小突破失败，经脉受损，修为回落，需冷却6月。\n屡败反而摸到几分门道，下次突破成功率+'+S.breakBonus+'%。');
 }
 renderAll();
}
// 路线选择
function chooseRouteView(){S.view='breakroute';renderAll()}
function humanMatName(){return S.realm===0?'筑基丹':'突破丹药'}
function routeMat(route){
 if(route===0)return hasItem(humanMatName())>0;
 if(route===1)return hasItem('天材地宝')>0;
 return hasItem('天材地宝')>0&&hasItem('灵珠')>0;
}
function startDujie(route){
 if(!routeMat(route)){toast('材料不足，该路线不可行');return}
 // 消耗材料（文档：成功才消耗。此处先进入渡劫，失败返还——简化为成功后消耗，故暂不扣）
 var bolts=[2,3,4][route]+(S.yeli>=80?2:S.yeli>=30?1:0);
 S.dujie={route,rate:clamp(Math.round(bigRate(route)+(S.breakBonus||0)),3,99),bolts,cur:0,log:['天劫降临，乌云压顶，共'+bolts+'道天雷']};
 renderAll();
}
function dujieAct(a){
 var d=S.dujie,gdCost=[20,30,50][d.route];
 if(a==='gongde'){
  if(S.gongde<gdCost){toast('功德不足（需'+gdCost+'）');return}
  S.gongde-=gdCost;d.log.push('第'+(d.cur+1)+'道天雷：以'+gdCost+'功德抵消');
 }else{
  var hurt=S.maxQX*[.12,.17,.21][d.route];
  S.qixue-=hurt;d.log.push('第'+(d.cur+1)+'道天雷：硬抗，气血-'+Math.round(hurt));
 }
 d.cur++;
 if(S.qixue<=0){finishDujie(false);return}
 if(d.cur>=d.bolts){
  // 最终判定：功德/业力各浮动 ±12 个百分点
  var adjust=Math.min(12,Math.floor(S.gongde/25))-Math.min(12,Math.floor(S.yeli/25));
  d.rate=clamp(Math.round(d.rate+adjust),5,95);
  d.log.push('劫数判定：成功率 '+d.rate+'%');
  finishDujie(chance(d.rate));
 }else renderAll();
}
function finishDujie(ok){
 var d=S.dujie;
 if(ok){
  // 消耗材料
  if(d.route===0)removeItem(humanMatName(),1);
  if(d.route===1)removeItem('天材地宝',1);
  if(d.route===2){removeItem('天材地宝',1);removeItem('灵珠',1)}
  S.dujie=null;
  S.realm++;S.sub=0;S.xiuwei=0;S.breakBonus=0;
  var newSY=isHH()?SHOUYUAN[S.realm]/2:SHOUYUAN[S.realm];
  S.shouyuan=newSY;
  S.maxQX=Math.round(S.maxQX*1.25);S.maxLL=Math.round(S.maxLL*1.25);
  S.qixue=S.maxQX;S.lingli=S.maxLL;
  addLog('大突破成功，晋升'+REALMS[S.realm]);
  autoSave();
  // 逆天改命
  showGaitian();
 }else{
  S.dujie=null;
  bigBreakFail();
 }
 renderAll();
}
function bigBreakFail(){
 var r=S.realm;
 S.breakBonus=Math.min(20,(S.breakBonus||0)+8);
 if(isLA()){
  // 失败惩罚减半，最多跌一小境界
  if(S.sub>0)S.sub--;S.qixue=S.maxQX*.3;S.breakCd=6;
  addLog('龙傲天保底：大突破失败，跌落一小境界，未陨落');
  backToStory('系统金光护住心脉，你侥幸未死，仅跌落小境界。');return;
 }
 if(r<=2){
  S.qixue=S.maxQX*.2;S.status.injury+=6;S.breakCd=12;
  addLog('大突破失败，重伤内伤');
  backToStory('渡劫失败，你被天雷劈成重伤。');
 }else if(r<=4){
  if(S.sub>0)S.sub--;S.flags.anji=true;S.breakCd=24;S.qixue=S.maxQX*.2;
  addLog('大突破失败，倒退一级，留下永久暗疾');
  backToStory('渡劫失败，境界倒退，更留下永久暗疾。');
 }else{
  if(chance(isHH()?85:70)){die('dujie');return}
  S.flags.anji=true;S.realm=Math.max(0,S.realm-1);S.sub=0;S.qixue=S.maxQX*.15;
  addLog('大突破失败，倒退一大境界，险些陨落');
  backToStory('你在雷劫中侥幸保住残魂，却付出了惨痛代价。');
 }
}
// 逆天改命
var GAITIAN=[
 {name:'剑心通明',desc:'剑道威能额外+20%，战斗中剑法更凌厉',r:s=>s.flags.jianxintongming=true},
 {name:'丹药精通',desc:'炼丹等级+1，成丹率与品质提升',r:s=>s.skills.alchemy+=1},
 {name:'气运如虹',desc:'仙缘+2，奇遇暴击与掉落概率提升',r:s=>s.stats.xianyuan=Math.min(modeCap(),s.stats.xianyuan+2)},
 {name:'肉身成圣',desc:'气血上限永久+20%',r:s=>{s.maxQX=Math.round(s.maxQX*1.2);s.qixue=s.maxQX}},
 {name:'天眼通',desc:'神识+3，洞察敌人破绽，观察必暴击',r:s=>s.stats.shenshi=Math.min(modeCap(),s.stats.shenshi+3)},
 {name:'双修悟道',desc:'双修时感悟额外+8',r:s=>s.flags.shuangxiuWudao=true},
 {name:'聚灵体',desc:'洞府修炼效率额外+15%',r:s=>s.flags.julingti=true},
 {name:'心如磐石',desc:'道心+3，心境更稳，修炼效率提升',r:s=>s.stats.daoxin=Math.min(modeCap(),s.stats.daoxin+3)},
 {name:'万里神行',desc:'遁速+3，战斗中逃跑成功率提升',r:s=>s.stats.dunsu=Math.min(modeCap(),s.stats.dunsu+3)},
 {name:'灵兽亲和',desc:'更容易获得战宠，战宠助战伤害提升',r:s=>s.flags.qinshou=true},
 {name:'血魔噬魂',desc:'击杀敌人后回复20%气血',r:s=>s.flags.xuemoshi=true},
 {name:'大道之体',desc:'资质+1，修炼效率提升',r:s=>s.stats.zizhi=Math.min(modeCap(),s.stats.zizhi+1)}
];
function showGaitian(){
 // Fisher-Yates 洗牌后取前三，避免极端随机下死循环
 var pool=GAITIAN.slice();
 for(var i=pool.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var tmp=pool[i];pool[i]=pool[j];pool[j]=tmp}
 S._gaitian=pool.slice(0,3).map(g=>g.name);
 S.view='gaitian';
}
function pickGaitian(i){
 var name=S._gaitian[i],g=GAITIAN.find(x=>x.name===name);
 g.r(S);addLog('逆天改命，得天赋：'+name);
 S._gaitian=null;
 backToStory('突破功成，你悟得「'+name+'』。');
 renderAll();
}

function renderDujie(body){
 var d=S.dujie,gdCost=[20,30,50][d.route];
 var h='<div class="battle-log">'+d.log.map(l=>'· '+esc(l)).join('<br>')+'</div>';
 var liveRate=clamp(Math.round(d.rate+Math.min(12,Math.floor(S.gongde/25))-Math.min(12,Math.floor(S.yeli/25))),5,95);
 h+='<div style="font-size:14px;margin-top:6px">第 '+(d.cur+1)+' / '+d.bolts+' 道天雷　当前成功率 '+liveRate+'%<span style="font-family:var(--sans);font-size:12px;color:var(--muted)">（功德业力已计入）</span></div>';
 h+='<div class="sc-bar" style="margin-top:8px">'+bar(S.qixue,S.maxQX,'var(--zhusha)')+'<span class="bv c-qixue">'+Math.ceil(S.qixue)+'/'+S.maxQX+'</span></div>';
 h+='<div class="battle-cmds">';
 h+=`<button class="cmd" ${S.gongde<gdCost?'disabled':''} onclick="dujieAct('gongde')">功德抵消(${gdCost})</button>`;
 h+=`<button class="cmd sys" onclick="dujieAct('kang')">硬抗天雷</button>`;
 h+='</div>';body.innerHTML=h;
}
function renderBreakRoute(body){
 if(S.realm>=REALMS.length-1){body.innerHTML='<div class="si-desc">已登仙圆满，此界之巅。</div>';return}
 var mats=[humanMatName()+'×1','天材地宝×1','天材地宝×1 + 灵珠×1'];
 var names=['人道','地道','天道'];
 var h='<div style="font-size:14px">'+REALMS[S.realm]+'圆满，选择大突破路线（材料成功后才消耗）：</div><div class="choice-list">';
 for(var r=0;r<3;r++){
  var ok=routeMat(r),rate=bigRate(r);
  h+=`<button class="choice" ${ok?'':'disabled'} style="${ok?'':'opacity:.45'}" onclick="startDujie(${r})"><b>${names[r]}（成功率${rate}%）</b><br><span style="font-family:var(--sans);font-size:12px;color:var(--muted)">材料：${mats[r]} ${ok?'✓ 已备齐':'✗ 不足'}</span></button>`;
 }
 h+='</div>';body.innerHTML=h;
}
function renderGaitian(body){
 if(!S._gaitian||!S._gaitian.length){backToStory('逆天改命天赋已领取。');renderAll();return}
 var h='<div style="font-size:14px">突破功成，从三道逆天改命天赋中择一：</div><div class="choice-list">';
 S._gaitian.forEach((n,i)=>{var g=GAITIAN.find(x=>x.name===n);h+=`<button class="choice" onclick="pickGaitian(${i})"><b>${n}</b><br><span style="font-family:var(--sans);font-size:12px;color:var(--muted)">${g?g.desc:''}</span></button>`});
 h+='</div>';body.innerHTML=h;
}
// 子视图总路由
function renderSubView(panel,title,body,v){
 var map={bag:['背包','qingyu'],market:['坊市','liujin'],dongfu:['洞府','qingyu'],map:['九州舆图','tianqing'],qingyuan:['情缘','taofen'],help:['帮助','zijin'],system:['天道系统','zijin'],sect:['宗门','tianqing'],wudao:['悟道','qingyu'],breakroute:['大突破·路线','xuanzi'],gaitian:['逆天改命','zijin'],gongfa:['功法·武器·剑术','tianqing'],lianqi:['炼丹·炼器','liujin']};
 var info=map[v]||['面板','qingyu'];
 panel.classList.add(info[1]);title.textContent=info[0];
 if(v==='breakroute')return renderBreakRoute(body);
 if(v==='gaitian')return renderGaitian(body);
 var fn={bag:renderBag,market:renderMarket,dongfu:renderDongfu,map:renderMap,qingyuan:renderQY,help:renderHelp,system:renderSystem,sect:renderSect,wudao:renderWudao,gongfa:renderGongfa,lianqi:renderLianqi,ext3:renderExt3}[v];
 if(fn)fn(body);else body.innerHTML='建设中';
 if(v!=='map')body.innerHTML=sceneStrip('view|'+v)+body.innerHTML;
 body.innerHTML+='<div class="back-row"><button class="btn-back" onclick="cmdGo(\'back\')">返回主界面</button></div>';
}

// ================= 战斗系统 =================
const ENEMY_NAMES={
 yezhu:['青鳞狼','赤眼猪妖','花斑虎','铁背蜈蚣','黑水蛇'],
 sanxiu:['黑袍散修','使刀的游修','蒙面修士'],
 feitu:['山匪修士','劫道修','黑衣劫匪'],
 choujia:['仇家修士','追杀者'],
 mijing:['秘境妖物','守宝傀儡'],
 yaoshou:['妖狼首领','巨蟒妖','熊妖','妖鹤']
};
// 伪随机敌人名称（根据类型+境界组合，不抽固定库）
function enemyName(type,eRealm){
 var prefix=['赤','青','玄','白','黑','金','紫','苍','碧','幽'];
 var el=S.lgMut||(S.lgEls&&S.lgEls[0])||'金';
 var elChar={金:'金',木:'木',水:'水',火:'火',土:'土',雷:'雷',风:'风',冰:'冰'}[el]||'';
 var p=prefix[Math.floor(Math.random()*prefix.length)];
 var realmWord=['','凡','灵','真','玄','地','天','仙','神','圣'];
 var rw=realmWord[Math.min(9,eRealm)];
 if(type==='yezhu'){
  var beasts=['鳞狼','眼猪妖','斑虎','背蜈蚣','水蛇','角鹿','鬃狮','羽鹤'];
  return p+beasts[Math.floor(Math.random()*beasts.length)];
 }
 if(type==='sanxiu'){
  var titles=['袍散修','刀游修','面修士','剑客','符师','丹修'];
  return p+titles[Math.floor(Math.random()*titles.length)];
 }
 if(type==='feitu'){
  var bandits=['匪修士','道劫修','衣劫匪','面刀客','风盗'];
  return p+bandits[Math.floor(Math.random()*bandits.length)];
 }
 if(type==='choujia')return rw+'修'+(Math.floor(Math.random()*100)+1);
 if(type==='mijing')return rw+'境'+(elChar?elChar+'':'')+'妖物';
 if(type==='yaoshou'){
  var yaos=['狼首','蟒妖','熊妖','鹤妖','狐妖','蛛妖'];
  return p+rw+yaos[Math.floor(Math.random()*yaos.length)];
 }
 return p+'修士';
}
// 伪随机道号（根据名字组合）
function daoHaoGen(name){
 var first=name.charAt(0);
 var words=['微','霄','舟','初','墟','衿','机','尘','摇','拙','崖','舟','影','沙','庚','梧','清','玄','太','灵','云','忘','明','扶','守','青','寒','照','怀','长','栖'];
 var w=words[Math.floor(Math.random()*words.length)];
 return first+w+'子';
}
function llmGenerateName(){ CG.name = '问道' + rnd(9000); }
// 通用：调用本地小模型生成短名（失败返回 null，不阻塞流程）
function llmGenName(prompt,maxLen){ return ''; }
function startWildBattle(){S.battle=makeBattle('yezhu')}
function makeBattle(type){
 var pr=S.realm,ps=S.sub,eRealm=pr,eSub=rnd(4)-1;
 if(type==='choujia'){eRealm=pr+1}
 else if(type==='mijing'){eRealm=pr+(chance(40)?1:0)}
 else if(type==='yezhu'&&chance(12)){eRealm=pr+1;eSub=0}
 else if(type==='feitu'){eRealm=pr}
 else if(type==='yaoshou'){eRealm=pr+(chance(30)?1:0)}
 var hpMul=eRealm>pr?(1.5+0.3*(eRealm-pr)):(eRealm<pr?0.6:0.95);
 var atkMul=eRealm>pr?(2+0.5*(eRealm-pr)):(eRealm<pr?0.7:1);
 var maxHP=Math.round(S.maxQX*hpMul);
 var atk=Math.round(S.maxQX*0.13*atkMul);
 var name=enemyName(type,eRealm);
 var b={type,e:{name,maxHP,hp:maxHP,atk,eRealm,eSub},log:['遭遇 '+name+'（'+REALMS[Math.min(9,eRealm)]+'·'+SUBS[clamp(eSub,0,3)]+'）'],
  guard:false,observe:(isLA()&&S.la.system==='万物解析'),xushi:0,laSave:isLA(),turn:1};
 // 后台用本地模型刷新敌人名，失败静默保留本地随机名
 try{
  var tname={yezhu:'妖兽',sanxiu:'散修',feitu:'山匪',choujia:'仇家',mijing:'秘境妖物',yaoshou:'妖兽'}[type]||'修士';
  llmGenName('为一个修仙文字游戏生成一个'+tname+'的名字，只输出名字，不要任何解释，2-4个中文字',4).then(function(ai){
   if(ai&&b.e){b.e.name=ai;b.log[0]='遭遇 '+ai+'（'+REALMS[Math.min(9,eRealm)]+'·'+SUBS[clamp(eSub,0,3)]+'）';if(S.battle===b)try{renderAll()}catch(_){}}
  });
 }catch(e){}
 return b;
}
// 玩家伤害
function playerDamage(base,method){
 var b=S.battle,e=b.e;
 var realmDiff=S.realm-e.eRealm;
 var press=1;
 if(realmDiff<0)press=realmDiff===-1?.4:.1;
 else if(realmDiff>0)press=realmDiff===1?2.2:3.5;
 // 剑道威能
 var jianW=[0,.1,.25,.4,.6,.85,1.2,1.8][S.jian];
 if(S.flags.jianxintongming)jianW+=.2;
 var jianC=(1+jianW)*(1+(S.wushu.jian||0)*0.05);
 // 五行克制
 var wxC=chance(35)?1.3:1;
 var crit=(b.observe||chance(S.stats.xianyuan*1.2))?1.8:1;
 if(isLA()&&S.la.system==='暴击系统'&&chance(15))crit=2;
 var dmg=(base+S.weaponAtk)*press*jianC*wxC*crit;
 if(S.status.injury>0)dmg*=.9;
 return Math.round(dmg);
}
function bAct(a){
 var b=S.battle,e=b.e;b.guard=false;
 var myHit=true;
 if(a==='guard'){b.guard=true;b.log.push('你凝神防御，本回合减伤50%');enemyTurn();renderAll();return}
 if(a==='observe'){b.observe=true;b.log.push('你冷静观察对方破绽');enemyTurn();renderAll();return}
 if(a==='flee'){
  var rate=clamp(35+S.stats.dunsu*3-(e.eRealm>S.realm?20:0),5,90);
  if(chance(rate)){b.log.push('你成功脱身');addLog('战斗中遁走');S.battle=null;backToStory('你抽身退走，脱离了战斗。');autoSave();renderAll();return}
  b.log.push('遁走失败，被对方黏住');enemyTurn(true);renderAll();return;
 }
 if(a==='dan'){usePillInBattle();return}
 if(a==='talk'){
  if(chance(30)){b.log.push('对方战意动摇，但仍不肯退')}else b.log.push('对方不为所动');
  enemyTurn();renderAll();return;
 }
 var base=0,label='';
 if(a==='attack'){base=20;label='普攻'}
  if(a.indexOf('jian:')===0){
   var zid=a.slice(5);
   var z=SWORD_ZHAO.find(x=>x.id===zid);
   if(!z){var swx=swordEnsure();z=swx.customZhao&&swx.customZhao.find(function(c){return c.id===zid});}
   if(!z)return;
   var sw=swordEnsure();
   if(!sw.zhao[z.id]){toast('未习得此剑招');return}
   if(!swordZhaoUsable(z)){toast('剑招不可用或灵力不足');return}
   var dmg=swordApplyZhao(z,b.e);
   if(b.e.hp<=0){winBattle();return}
   enemyTurn();
   renderAll();
   return;
  }
 if(a==='fashu'){
  if(S.lingli<15){toast('灵力不足（需15）');return}
  S.lingli-=15;
  var mainF=S.fashu[0];
  var fLv=mainF?mainF.lv:1;
  base=Math.round((40+fLv*15)+Math.min(20,(S.fashu.length-1)*6));
  label='法术·'+(mainF?mainF.name:'聚气')+' Lv'+fLv;
 }
 if(a==='jueji'){
  if(b.xushi<2){b.xushi++;b.log.push('你蓄势（'+b.xushi+'/2）');enemyTurn();renderAll();return}
  if(S.lingli<30){toast('灵力不足，绝技需30灵力');b.log.push('灵力不济，绝技未能发出');enemyTurn();renderAll();return}
  b.xushi=0;S.lingli-=30;base=110;label='绝技'
 }
 if(a==='fu'){removeItem('攻击符箓×3',1);base=80+(S.wushu.fu||0)*10;label='符箓'}
 if(a==='chongwu'){base=45+(S.wushu.shou||0)*10+(S.flags.qinshou?15:0)+(S.petLv||1)*5;label='灵兽助攻'}
 var dmg=playerDamage(base);
 if(b.observe){b.observe=false}
 e.hp-=dmg;
 b.log.push(label+'命中，造成 '+dmg+' 伤害');
 if(e.hp<=0){winBattle();return}
 enemyTurn();
 renderAll();
}
function enemyTurn(extra){
 var b=S.battle,e=b.e;
 var zhenDef=1-Math.min(.4,(S.wushu.zhen||0)*0.03);
 var dmg=Math.round(e.atk*(b.guard?.5:1)*(b.xushi?1:1)*zhenDef);
 if(extra)dmg=Math.round(dmg*1.1);
 S.qixue-=dmg;b.log.push(e.name+'反击，你气血-'+dmg);
 b.turn++;
 if(S.qixue<=0)loseBattle();
}
function winBattle(){
 var b=S.battle,e=b.e;
 var drop=Math.round(20+rnd(60)*(e.eRealm>=S.realm?1.4:0.8));
 S.lingshi+=drop;
 addLog('击杀'+e.name+'，缴获灵石'+drop);
 if(chance(30)){addItem('天材地宝',1);addLog('还得到一件天材地宝')}
 if(S.flags.xuemoshi){S.qixue=Math.min(S.maxQX,S.qixue+S.maxQX*.2);b.log.push('血魔噬魂，回复气血')}
 S.battle=null;
  // 剑冢深渊奖励
  if(e.endless){swordEndlessAward(e);}
  // 剑冢挑战进度
  if(b.type==='tomb'){
    var sw=swordEnsure();
    sw.tombBest=Math.max(sw.tombBest||0,e.tombFloor||0);
    if(e.drop){sw.flyingList=sw.flyingList||[];if(sw.flyingList.indexOf(e.drop)<0){sw.flyingList.push(e.drop);addLog('剑冢守关剑灵留下飞剑：'+e.drop);}}
    if(e.tombFloor>=10&&e.tombFloor%10===0){sw.tombClear=(sw.tombClear||0)+1;addLog('剑冢第'+e.tombFloor+'层通关！');}
  }
 monthlyJian();
 autoSave();
 backToStory('你击杀了'+e.name+'，缴获灵石 '+drop+'。');
 renderAll();
}
function loseBattle(){
 var b=S.battle,e=b.e;
 // LA 保底
 if(b.laSave){b.laSave=false;S.qixue=1;S.battle=null;addLog('系统保底救场，保留1点气血');backToStory('濒死之际，系统金光护住心脉，你保下一命。');renderAll();return}
 var high=e.eRealm>S.realm;
 var dieP=high?85:60;
 if(chance(dieP)){die('battle')}
 else{
  S.battle=null;S.qixue=Math.round(S.maxQX*.15);
  if(chance(50)){ // 被俘
   S.flags.captive=true;S.lingshi=Math.max(0,S.lingshi-100);
   addLog('重伤被俘，被囚禁起来');
   setStory('被俘囚禁','你醒来时身处囚笼，灵力被封，身上财物被搜走。',[
    {tag:'feng',label:'隐忍，伺机逃脱',go:'captive:escape'},
    {tag:'feng',label:'假意归顺',go:'captive:gui'}
   ]);
  }else{
   addLog('重伤昏迷，侥幸未死');
   backToStory('你重伤倒地，许久才悠悠醒转，侥幸捡回一命。');
  }
  renderAll();
 }
}
function captiveAct(a){
 if(a==='escape'){
  var rate=clamp(25+(S.stats.shenshi+S.stats.dunsu),5,80);
  if(chance(rate)){S.flags.captive=false;addLog('你成功逃脱囚禁');backToStory('你寻得破绽，逃出了囚笼。')}
  else{addLog('逃脱失败，看管更严');S.qixue=Math.max(1,S.qixue-10);setStory('被俘囚禁','逃脱失败，对方加强了看管。',[{tag:'feng',label:'再次寻找机会',go:'captive:escape'},{tag:'ping',label:'假意归顺',go:'captive:gui'}])}
 }
 if(a==='gui'){S.flags.captive=false;S.yeli+=5;addLog('你假意归顺，伺机而动');backToStory('你低头归顺，对方暂时放松了警惕。')}
 renderAll();
}
// 战斗中丹药
function usePillInBattle(){
 var h='<div style="font-size:14px">选择丹药：</div><div class="sub-list">';
 var pills=S.inv.filter(i=>i.type==='pill');
 if(!pills.length){toast('没有丹药');return}
 pills.forEach((p,i)=>{var _no=new RegExp("筑基|突破丹药").test(p.name);h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${p.name}×${p.qty}</div><div class="si-desc">${_no?'需在大突破时使用':'战斗中服食'}</div></div><button class="si-btn" ${_no?'disabled':''} onclick="eatPillBattle('${p.name}')">服食</button></div>`});
 h+='</div><div class="back-row"><button class="btn-back" onclick="renderAll()">返回战斗</button></div>';
 document.getElementById('sceneBody').innerHTML=h;
}
function eatPillBattle(name){
 if(new RegExp("筑基|突破丹药").test(name)){toast(name+'需在大突破时使用，不可直接服食');return}
 removeItem(name,1);
 if(name.indexOf('回血')>=0||name.indexOf('聚气')>=0){S.qixue=Math.min(S.maxQX,S.qixue+(name.indexOf('中品')>=0?60:20))}
 if(name.indexOf('回灵')>=0)S.lingli=Math.min(S.maxLL,S.lingli+50);
 if(name.indexOf('解毒')>=0)S.status.poison=null;
 S.battle.log.push('服食'+name);enemyTurn();renderAll();
}

// ================= 坊市 =================
function marketItems(){
 var list=SHOP.slice();
 if(S.realm>=1)list.push({id:'breakpill',name:'突破丹药',desc:'人道大突破所需',price:1200+S.realm*700,type:'break2',stock:2});
 list.push({id:'tcdf',name:'天材地宝',desc:'地道/天道突破材料',price:800,type:'mat',stock:4});
 list.push({id:'lingzhu',name:'灵珠',desc:'天道突破材料',price:2200,type:'mat',stock:2});
 list.forEach(it=>{it.stock=S.shopStock[it.id]!=null?S.shopStock[it.id]:(it.stock!=null?it.stock:5)});
 return list;
}
function renderMarket(body){
 if(S.location.indexOf('坊市')<0){
  body.innerHTML='<div class="story-text">你当前在「'+S.location+'」，此处并无坊市。\n\n天机坊市位于中州·天阙，需前往地图「天阙·天机坊市」方可买卖丹药、法器与功法。</div><div class="choice-list"><button class="choice" onclick="openView(\'map\')"><b>前往地图</b></button></div>';
  return;
 }
 var h='<div class="section-mini">天机坊市（灵石：<span class="c-lingshi">'+S.lingshi+'</span>'+(isHH()?'，洪荒物价翻倍':'')+'）</div><div class="sub-list">';
 var disc=1-Math.min(.2,S.rep/500);
 marketItems().forEach(it=>{
  var price=Math.round(it.price*(isHH()?2:1)*disc);
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${it.name} <span class="si-desc">余${it.stock}</span></div><div class="si-desc">${it.desc}</div></div><div class="si-price">${price}</div><button class="si-btn" ${it.stock<=0?'disabled':''} onclick="buy('${it.id}')">买</button></div>`;
 });
 if(disc<1)h+='<div class="si-desc" style="margin-top:6px">声望折扣：'+Math.round((1-disc)*100)+'%</div>';
 h+='</div>';
 // 出售
 h+='<div class="section-mini">出售闲置</div><div class="sub-list">';
 var sellable=S.inv.filter(i=>['天材地宝','年份灵草','朱果','残缺玉简','神秘玉简','残剑','拂尘'].includes(i.name));
 if(!sellable.length)h+='<div class="si-desc" style="padding:6px">暂无可出售的杂物</div>';
 sellable.forEach(p=>{var sp=Math.max(10,Math.round(({天材地宝:400,朱果:200,年份灵草:60,'残缺玉简':120,'神秘玉简':150,残剑:30,拂尘:90}[p.name])||40));
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${p.name}×${p.qty}</div></div><div class="si-price">+${sp}</div><button class="si-btn sell" onclick="sell('${p.name}',${sp})">卖</button></div>`});
 h+='</div>';
 body.innerHTML=h;
}
function buy(id){
 var it=marketItems().find(x=>x.id===id);if(!it)return;
 if(it.stock<=0)return toast('此物本月已售罄，下月再来');
 var disc=1-Math.min(.2,S.rep/500);
 var price=Math.round(it.price*(isHH()?2:1)*disc);
 if(S.lingshi<price)return toast('灵石不足');
 S.lingshi-=price;S.shopStock[id]=it.stock-1;
 fanli(price);
 if(it.type==='pill')addItem(it.name,1,'','pill');
 else if(it.type==='fu')addItem(it.name,3,'','fu');
 else if(it.type==='break'||it.type==='break2')addItem(it.name,1);
 else if(it.type==='mat')addItem(it.name,1);
 else if(it.type==='gongfa'){var r=id==='xuan_gf'?'玄':'黄';addGongfa({name:gongfaName(r),rank:r})}
 else if(it.type==='fashu'){S.fashu.push({name:it.name,lv:1,exp:0})}
 else if(it.type==='weapon'){
  if(id==='qingfeng'){S.weaponAtk+=15;addLog('装备青锋剑，攻击+15')}
  else if(id==='yupei'){S.maxQX+=50;S.qixue+=50;addLog('佩戴温玉玉佩，气血上限+50')}
  else if(id==='dunxue'){S.stats.dunsu+=3;addLog('脚踏遁空靴，遁速+3')}
 }
 else if(it.type==='secret'){
  var roll=Math.random()*100;
  if(roll<30){addGongfa({name:gongfaName('玄'),rank:'玄'});addLog('残卷竟是功法秘籍！')}
  else if(roll<55){S.ganwu+=20;addLog('残卷记载修行心得，感悟+20')}
  else if(roll<75){S.lingshi+=300;addLog('残卷夹层中藏有灵石，+300')}
  else if(roll<90){S.jianwu+=100;addLog('残卷记载剑招图解，剑悟+100')}
  else{addLog('残卷残破不堪，毫无价值')}
 }
 addLog('购入 '+it.name);
 renderAll();
}
function sell(name,price){removeItem(name,1);var gain=(isLA()&&S.la.system==='回收系统')?Math.round(price*1.5):price;S.lingshi+=gain;addLog('出售 '+name+'，得'+gain);renderAll()}
function addGongfa(g){
 var order={仙:4,天:3,地:2,玄:1,黄:0};
 if(g.lv==null)g.lv=1;
 if(g.exp==null)g.exp=0;
 S.gongfa.push(g);
 S.gongfa.sort((a,b)=>order[b.rank]-order[a.rank]);
}
// 功法实际系数（含等级加成）
function gongfaRealCoef(g){
 var lv=g.lv||1;
 return (GONGFA_COEF[g.rank]||1)*(1+(lv-1)*0.1);
}
// 修炼功法提升熟练度
function trainGongfa(){
 if(S.flags.captive)return toast('囚禁中');
 if(!advanceMonth())return;
 if(S.dead)return;
 var g=S.gongfa[0];if(!g)return backToStory('你尚无功法。');
 g.exp+=15+rnd(15);
 var need=g.lv*50;
 var msg='你研读主修功法《'+g.name+'》，熟练度+';
 if(g.exp>=need&&g.lv<5){
  g.lv++;g.exp=0;
  msg+='功法突破至第'+g.lv+'层，修炼效率提升！';
  addLog('功法《'+g.name+'》升至第'+g.lv+'层');
 }else msg+='（'+g.exp+'/'+need+'）';
 backToStory(msg);renderAll();
}
function trainFashu(){
 if(S.flags.captive)return toast('囚禁中');
 if(!advanceMonth())return;
 if(S.dead)return;
 var f=S.fashu[0];if(!f)return backToStory('你尚无法术。');
 f.exp+=10+rnd(15);
 var need=f.lv*40;
 var msg='你参悟主修法术《'+f.name+'》，熟练度+';
 if(f.exp>=need&&f.lv<5){
  f.lv++;f.exp=0;
  msg+='法术突破至第'+f.lv+'层，威力大增！';
  addLog('法术《'+f.name+'》升至第'+f.lv+'层');
 }else msg+='（'+f.exp+'/'+need+'）';
 backToStory(msg);renderAll();
}
function setMainFashu(i){
 var f=S.fashu.splice(i,1)[0];S.fashu.unshift(f);addLog('主修法术切换为'+f.name);renderAll();
}
// 伪随机功法命名：根据品级+五行属性生成合理名称
function gongfaName(rank){
 var el=S.lgMut||(S.lgEls&&S.lgEls[0])||'金';
 var elWord={金:'金锋',木:'青木',水:'玄水',火:'火炎',土:'厚土',雷:'雷动',风:'风翔',冰:'冰心'}[el]||'太上';
 var suffix=['诀','经','录','法','章','术'];
 var names={黄:'黄阶·《'+elWord+'小'+pick(suffix)+'》',玄:'玄阶·《'+elWord+'大'+pick(suffix)+'》',地:'地阶·《'+elWord+'真'+pick(suffix)+'》',天:'天阶·《'+elWord+'玄'+pick(suffix)+'》',仙:'仙阶·《'+elWord+'无上'+pick(suffix)+'》'};
 return names[rank]||names['黄'];
}
// ================= 背包 =================
function renderBag(body){
 var h='<div class="section-mini">物品（乾坤袋）</div>';
 if(!S.inv.length)h+='<div class="si-desc">空空如也</div>';
 h+='<div class="sub-list">';
 S.inv.forEach(p=>{
  var canEat=p.type==='pill'&&!new RegExp("筑基|突破丹药").test(p.name);
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${p.name}×${p.qty} ${p.rank?'<span class="si-desc">['+p.rank+']</span>':''}</div></div>${canEat?`<button class="si-btn" onclick="eatSafe('${p.name}')">服食</button>`:''}</div>`;
 });
 h+='</div>';
 h+='<div class="section-mini">功法（主修取最高阶，修炼系数'+(S.gongfa.length?gongfaRealCoef(S.gongfa[0]).toFixed(2):'1.0')+'）</div><div class="si-desc">'+S.gongfa.map(g=>g.name+'['+g.rank+'阶·系数'+gongfaRealCoef(g).toFixed(2)+']').join('、')+'</div>';
 h+='<div class="section-mini">法术 / 手段（战斗中可用，多法连击增伤）</div><div class="si-desc">'+(S.fashu.length?S.fashu.map(f=>f.name+' Lv'+f.lv).join('、'):'暂无')+'</div>';
 if(S.flags.chongwu)h+='<div class="section-mini">战宠：雪灵兽 Lv.'+(S.petLv||1)+'（助战伤害+'+((S.petLv||1)*5)+'，每月概率寻物）</div>';
 body.innerHTML=h;
}
function eatSafe(name){
 var e=e2Ensure();
 if(name.indexOf('筑基')>=0||name.indexOf('突破丹药')>=0){toast(name+'需在大突破时使用，不可直接服食');return}
 removeItem(name,1);
 if(name.indexOf('回血')>=0){S.qixue=Math.min(S.maxQX,S.qixue+(name.indexOf('中品')>=0?60:20));toast('气血恢复')}
 else if(name.indexOf('回灵')>=0){S.lingli=Math.min(S.maxLL,S.lingli+50);toast('灵力恢复')}
 else if(name.indexOf('聚气')>=0){S.qixue=Math.min(S.maxQX,S.qixue+20);S.lingli=Math.min(S.maxLL,S.lingli+15);toast('气血灵力恢复')}
 else if(name.indexOf('解毒')>=0){S.status.poison=null;toast('毒素解除')}
 else if(name.indexOf('朱果')>=0){S.qixue=S.maxQX;S.lingli=S.maxLL;toast('气血灵力全满')}
 else if(name.indexOf('培元')>=0){S.stats.zizhi=Math.min(modeCap(),S.stats.zizhi+1);toast('资质永久+1')}
 else if(name.indexOf('凝神')>=0){S.stats.wuxing=Math.min(modeCap(),S.stats.wuxing+1);toast('悟性永久+1')}
 else if(name.indexOf('还魂丹')>=0){S.qixue=S.maxQX;S.lingli=S.maxLL;S.status.poison=null;S._hunyan=1;toast('气血灵力全满，负面移除，下月免死')}
 else if(name.indexOf('龙涎丹')>=0){S.xiuwei+=300;S._longxian=1;toast('修为大幅提升，下月修炼双倍')}
 else if(name.indexOf('九转')>=0){S.stats.zizhi=Math.min(99,S.stats.zizhi+2);S.stats.wuxing=Math.min(99,S.stats.wuxing+2);S.stats.dunsu=Math.min(99,S.stats.dunsu+2);S.stats.daoxin=Math.min(99,S.stats.daoxin+2);S.stats.xianyuan=Math.min(99,S.stats.xianyuan+2);e.dan.du=0;toast('全属性永久+2，丹毒清零')}
 else if(name.indexOf('佛心莲')>=0){e.dan.du=Math.max(0,e.dan.du-8);S.stats.wuxing=Math.min(99,S.stats.wuxing+1);toast('丹毒-8，悟性永久+1')}
 else if(name.indexOf('玄铁丹')>=0){S.maxQX+=30;S.qixue+=30;toast('气血上限永久+30')}
 else if(name.indexOf('冰心莲')>=0){e.dan.du=Math.max(0,e.dan.du-5);S.buffs.ice=(S.buffs.ice||1)*1.2;toast('丹毒-5，冰系威力+20%')}
 else if(name.indexOf('玄黄丹')>=0){S._xuanhuang=1;toast('下次突破失败不扣丹毒')}
 else toast('此物不可服食');
 renderAll();
}
// ================= 洞府 =================
var FAC_INFO={jingshi:['静室','闭关效率+15%',500],danfang:['丹房','炼丹+10%',800],qifang:['器坊','炼器+10%',800],lingtian:['灵田','灵植产出+30%',400],jinzhi:['禁制','降低60%被闯入',600]};
function renderDongfu(body){
 var h='<div class="section-mini">当前灵气：'+S.dongfu.lingqi+'（系数'+LINGQI_COEF[S.dongfu.lingqi]+'）</div>';
 var i=LINGQI_ORDER.indexOf(S.dongfu.lingqi);
 var upCost=[1000,3000,8000,20000][i];
 if(i<4&&!(isHH()&&S.dongfu.lingqi==='浓郁')){
  h+=`<div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">灵气升至 ${LINGQI_ORDER[i+1]}</div></div><div class="si-price">${upCost}</div><button class="si-btn" onclick="upLQ(${upCost})">升级</button></div></div>`;
 }else if(isHH())h+='<div class="si-desc">洪荒模式灵气最高为浓郁</div>';
 h+='<div class="section-mini">设施建造</div><div class="sub-list">';
 Object.keys(FAC_INFO).forEach(k=>{
  var f=FAC_INFO[k],built=S.dongfu.fac[k];
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${f[0]} <span class="si-desc">${f[1]}</span></div></div>${built?'<span class="si-desc">已建</span>':`<div class="si-price">${f[2]}</div><button class="si-btn" onclick="buildFac('${k}')">建造</button>`}</div>`;
 });
 h+='</div>';
 body.innerHTML=h;
}
function upLQ(cost){
 if(S.lingshi<cost)return toast('灵石不足');
 var i=LINGQI_ORDER.indexOf(S.dongfu.lingqi);
 if(i<0||i>=LINGQI_ORDER.length-1)return toast('灵气已至极致');
 S.lingshi-=cost;S.dongfu.lingqi=LINGQI_ORDER[i+1];
 addLog('洞府灵气升至'+S.dongfu.lingqi);renderAll();
}
function buildFac(k){
 var cost=FAC_INFO[k][2];if(S.lingshi<cost)return toast('灵石不足');
 S.lingshi-=cost;S.dongfu.fac[k]=true;addLog('建造'+FAC_INFO[k][0]);renderAll();
}
// ================= 地图 =================
var REGIONS=[
 ['青岳','东洲，炼气~筑基','新手区·青云宗坐落于此',0],['赤炎','南疆，筑基~结晶','火系灵脉妖兽横行',1],
 ['流沙','西漠，金丹~具灵','遗迹佛门，魔渊',2],['寒渊','北原，元婴~化神','冰系雪族幽冥殿',3],
 ['天阙','中州，筑基~登仙','修真界中心·天机坊市所在地',1]
];
var PLACES={
 '青岳':[['青云宗山门','宗门拜入与任务','青岳·青云宗'],['山脚石屋','修炼休整之处','青岳·山脚'],['后山剑冢','剑道感悟之地','青岳·剑冢']],
 '天阙':[['天机坊市','买卖丹药法器功法','天阙·坊市'],['客栈酒楼','打听消息结识修士','天阙·客栈'],['城门口','外出历练出发处','天阙·城门']],
 '赤炎':[['南疆密林','历练妖兽出没','赤炎·密林'],['百草谷','灵草丰富炼丹宝地','赤炎·百草谷']],
 '寒渊':[['北原雪族','雪族圣女情缘所在','寒渊·雪族'],['冰渊禁地','凶险之地机缘暗藏','寒渊·禁地']],
 '流沙':[['西漠佛窟','悟道参禅之所','流沙·佛窟'],['魔渊入口','极凶险大机缘','流沙·魔渊']]
};

/* ---------- 九州舆图（SVG 五方图） ---------- */
function worldMapSVG(){
 var nodes=[['青岳',248,118,0],['赤炎',150,200,1],['流沙',46,118,2],['寒渊',150,44,3],['天阙',150,118,1]];
 var cx=150,cy=118,lines='',circles='';
 nodes.forEach(function(nd){
  var name=nd[0],x=nd[1],y=nd[2];
  if(name!=='天阙'){
   lines+='<line x1="'+cx+'" y1="'+cy+'" x2="'+x+'" y2="'+y+'" stroke="rgba(120,100,80,.28)" stroke-width="1.2" stroke-dasharray="4 5"/>';
  }
  var here=(S.location||'').indexOf(name)===0||(S.location||'')===name;
  var danger=nd[3]>=2&&S.realm<nd[3];
  var r=here?19:15;
  var fill=here?'#7B5CB8':(danger?'#C4675C':'#8B8578');
  var opa=here?'.95':'.55';
  if(here)circles+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="#7B5CB8" stroke-opacity=".35" stroke-width="6"><animate attributeName="r" values="'+r+';'+(r+9)+';'+r+'" dur="2.2s" repeatCount="indefinite"/></circle>';
  circles+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" fill-opacity="'+opa+'"/>';
  circles+='<text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" font-size="12" font-family="serif" fill="#FFFDF9">'+name+'</text>';
  if(danger)circles+='<text x="'+x+'" y="'+(y-r-6)+'" text-anchor="middle" font-size="10" fill="#C4675C">⚠</text>';
 });
 return '<div class="worldmap"><svg viewBox="0 0 300 250"><rect x="6" y="6" width="288" height="238" rx="16" fill="url(#mapbg)"/>'
  +'<defs><radialGradient id="mapbg"><stop offset="0" stop-color="#F7F3EA"/><stop offset="1" stop-color="#EFE7D8"/></radialGradient></defs>'

  +lines+circles+'</svg></div>';
}

function renderMap(body){
 var h=worldMapSVG();
 h+='<div class="si-desc" style="margin-bottom:8px">当前所在：<b>'+S.location+'</b>。点选下方区域可前往。</div>';
 REGIONS.forEach(r=>{
  var danger=r[3]>=2&&S.realm<r[3];
  var _warn=(r[3]>=2&&S.realm<r[3])?'<span style="color:var(--zhusha);font-weight:600"> ⚠ 凶险（推荐'+REALMS[r[3]]+'以上）</span>':'';
  h+='<div class="section-mini">'+r[0]+' <span style="font-weight:400;font-size:12px;color:var(--muted)">'+r[2]+'</span>'+_warn+'</div>';
  h+='<div class="sub-list">';
  PLACES[r[0]].forEach(p=>{
   var here=S.location===p[2];
   h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${p[0]} ${here?'<span class="si-desc">· 在此</span>':''}</div><div class="si-desc">${p[1]}</div></div><button class="si-btn ${here?'':' '}" ${here?'disabled':''} onclick="goPlace('${r[0]}','${p[2]}')">${here?'在此':'前往'}</button></div>`;
  });
  h+='</div>';
 });
 h+='<div class="section-mini">秘境</div><div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">踏入秘境</div><div class="si-desc">'+(S.realm<2?'通灵秘境：炼气筑基可闯，凶险自珍':'高境秘境：大机缘与大凶险并存')+'</div></div><button class="si-btn" onclick="enterMijing()">进入（耗时一月）</button></div></div>';
 body.innerHTML=h;
}
function goPlace(region,loc){
 var need=0;REGIONS.forEach(r=>{if(loc.indexOf(r[0])>=0)need=r[3]});
 if(need>=2&&S.realm<need){
  setStory('危险之地','此地凶险异常，推荐'+REALMS[need]+'以上修士前往。你当前仅有'+REALMS[S.realm]+'修为。',[
   {tag:'xiong',label:'执意前往（后果自负）',go:'doGo:'+loc},
   {tag:'ping',label:'暂不前往',go:'back'}
  ]);renderAll();return;
 }
 S.location=loc;addLog('前往'+loc);
 backToStory('你来到'+loc+'。');renderAll();
}
function goRegion(name,need){
 if(need>=2&&S.realm<need){
  setStory('危险提示','你当前仅'+REALMS[S.realm]+'境界，而'+name+'凶险异常，修为不足贸然深入，九死一生！',[
   {tag:'xiong',label:'执意前往（后果自负）',go:'view:map'},
   {tag:'ping',label:'听从劝告，暂不前往',go:'back'}
  ]);renderAll();return;
 }
 openView('map');
}
function doGo(name){
 S.location=name;addLog('前往'+name);
 backToStory('你来到'+name+'。');renderAll();
}
// ================= 帮助 =================
function renderHelp(body){
 var h='';
 h+='<div class="section-mini">基础</div>';
 h+='<div class="sub-list">';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">一月一步</div><div class="si-desc">点主场景任一行动推进一个月，顶部显示年月；1 回合 = 1 月。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">突破与渡劫</div><div class="si-desc">修为满时主场景出现突破；小境界直接判定，大境界需择路线、备材料、渡天劫，失败会重伤甚至身死。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">生死</div><div class="si-desc">寿元有限，寿尽坐化；战斗、渡劫、秘境都可能死亡。请勤用「更多 → 存档」。</div></div></div>';
 h+='</div>';
 h+='<div class="section-mini">主界面行动</div>';
 h+='<div class="sub-list">';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">打坐修炼</div><div class="si-desc">积累修为，收益受灵根、功法、灵脉、道心、季节影响。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">修剑悟剑</div><div class="si-desc">积累剑道感悟与剑意，剑修路线的主增长点。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">行善积德</div><div class="si-desc">涨功德与道心，道心低于境界门槛会压修炼效率。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">调息 / 闭关</div><div class="si-desc">调息回气血灵力；闭关一次推多个月，收益高，可中断，但期间可能遇险。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">外出历练</div><div class="si-desc">触发奇遇或战斗；奇遇按地点过滤，战斗失败会受重伤。</div></div></div>';
 h+='</div>';
 h+='<div class="section-mini">修行三件套</div>';
 h+='<div class="sub-list">';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">功法</div><div class="si-desc">「更多 → 功法」修习与主修，主修功法直接乘进修炼系数。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">洞府</div><div class="si-desc">升灵脉、建设施，长期加成修炼与资源。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">悟道</div><div class="si-desc">涨悟性与道心，影响系数与突破成功率。</div></div></div>';
 h+='</div>';
 h+='<div class="section-mini">百艺五道</div>';
 h+='<div class="sub-list">';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">灵植园 / 炼器坊 / 驭兽苑</div><div class="si-desc">种灵草、造兵刃护甲法宝（凡灵宝仙四品）、养灵兽助战。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">阵道 / 符箓阁</div><div class="si-desc">布阵加修炼与战斗；画符（驱邪/护身/疾行/镇魂）战中可用。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">天机 / 宗门任务</div><div class="si-desc">每月一卦影响三月运势；宗门任务按月推进，回宗交差换贡献。</div></div></div>';
 h+='</div>';
 h+='<div class="section-mini">玄机四术</div>';
 h+='<div class="sub-list">';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">丹房</div><div class="si-desc">六种丹方，文火/常火/武火影响成丹率与双出；服丹积丹毒，丹毒压修炼。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">拍卖行 / 秘境洞天</div><div class="si-desc">坊市每月三件拍品；秘境闯层，守关大妖必掉星尘。残图可抵门票。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">傀儡术</div><div class="si-desc">木傀/铁傀/灵傀助战，耗耐久，损毁可用玄铁修。</div></div></div>';
 h+='</div>';
 h+='<div class="section-mini">剑修与江湖</div>';
 h+='<div class="sub-list">';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">剑修</div><div class="si-desc">剑冢、万剑阁、剑招、御剑、剑意、剑侍、剑阵、剑会，另有自创剑招。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">宗门 / 情缘 / 坊市</div><div class="si-desc">拜山入门、任务晋升、藏经阁；情缘好感与双修；坊市仅在天阙·天机坊市可用。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">地图</div><div class="si-desc">移动、探秘境、进入各地场景，不同地点触发不同奇遇。</div></div></div>';
 h+='</div>';
 h+='<div class="section-mini">后期</div>';
 h+='<div class="sub-list">';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">洪荒 / 仙界 / 跨界</div><div class="si-desc">洪荒是高难模式（寿元减半、资源稀缺）；登仙后可飞升仙界、参与跨界比试。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">神界 / 超脱 / 终焉</div><div class="si-desc">成神后进入神界、超脱、终焉线，最终可达成永恒结局。</div></div></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">万界商城 / 种族 / 命运</div><div class="si-desc">跨纪元商店、种族天赋、命运与轮回。未解锁时点进去只会提示条件。</div></div></div>';
 h+='</div>';
 h+='<div class="section-mini">存档管理</div><div class="sub-list">';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">导出存档</div><div class="si-desc">复制到剪贴板，可跨设备备份</div></div><button class="si-btn" onclick="exportSave()">导出</button></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">导入存档</div><div class="si-desc">粘贴备份文本覆盖当前存档</div></div><button class="si-btn sell" onclick="importSave()">导入</button></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">删除存档</div><div class="si-desc">清除本机存档（不可撤销）</div></div><button class="si-btn sell" onclick="clearSave()">删除</button></div>';
 h+='</div>';
 h+='<div class="story-text">【难度】\n普通 = 真实修仙，会死；\n龙傲天 = 绑定外挂系统、有保底；\n洪荒 = 高难，寿元减半、资源稀缺，凶险更多但收益更高。</div>';
 body.innerHTML=h;
}

// ================= 功法·武器·剑术 =================
function renderGongfa(body){
 var g0=S.gongfa[0];
 var h='<div class="section-mini">修炼功法（主修系数'+(g0?gongfaRealCoef(g0).toFixed(2):'1.0')+'）</div><div class="sub-list">';
 S.gongfa.forEach((g,i)=>{
  var lv=g.lv||1,exp=g.exp||0;
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${g.name} <span class="si-desc">${g.rank}阶 · 第${lv}层</span></div><div class="si-desc">效率×${gongfaRealCoef(g).toFixed(2)}${i===0?' · 主修':''}（熟练${exp}/${lv*50}）</div></div>${i===0?'<span class="si-desc">主修</span>':`<button class="si-btn" onclick="setMainGongfa(${i})">主修</button>`}</div>`;
 });
 h+='</div>';
 if(g0)h+=`<div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">研读主修功法</div><div class="si-desc">耗时一月，提升熟练度</div></div><button class="si-btn" onclick="trainGongfa()">研读</button></div></div>`;
 h+='<div class="section-mini">已学法术（'+S.fashu.length+'）</div><div class="sub-list">';
 if(!S.fashu.length)h+='<div class="si-desc">尚未习得法术，可在坊市或奇遇中获得。</div>';
 S.fashu.forEach((f,i)=>{
  var lv=f.lv||1,exp=f.exp||0;
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${f.name} <span class="si-desc">Lv${lv}</span></div><div class="si-desc">熟练${exp}/${lv*40}${i===0?' · 主修':''}</div></div>${i===0?'':'<button class="si-btn" onclick="setMainFashu('+i+')">主修</button>'}</div>`;
 });
 h+='</div>';
 if(S.fashu.length)h+=`<div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">参悟主修法术</div><div class="si-desc">耗时一月，提升法术熟练度</div></div><button class="si-btn" onclick="trainFashu()">参悟</button></div></div>`;
 h+='<div class="section-mini">剑道</div><div class="sub-list">';
 // 剑境进度
 var th=[0,100,300,800,2000,5000,12000,30000];
 var testInfo=['','','','剑心择路（自动）','剑丹凝练（成功率随悟性）','剑婴破茧（失败心魔+3）','剑意觉醒（自动）','剑尊考验（斩心剑/功德镇压）'];
 h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${JIAN_NAMES[S.jian]}（剑悟 ${S.jianwu}）</div><div class="si-desc">${S.jianPath?JIAN_PATH[S.jianPath].name:'尚未择定剑路（剑心自动择路）'}${S.swordIntent?' · 剑意：'+JIAN_INTENT[S.swordIntent].name:''}</div></div></div>`;
 // 升阶进度
 if(S.jian<7){
  var need=th[S.jian+1];
  var pct=Math.min(100,Math.round(S.jianwu/need*100));
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">下境「${JIAN_NAMES[S.jian+1]}」需剑悟 ${need}</div><div class="si-desc">当前进度 ${S.jianwu}/${need}（${pct}%）${testInfo[S.jian+1]?' · 考验：'+testInfo[S.jian+1]:''}</div></div></div>`;
 }else{
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">已臻剑尊之巅</div><div class="si-desc">剑道圆满，再无进阶</div></div></div>`;
 }
 // 全境列表
 h+=`<div class="sub-item"><div class="si-info"><div class="si-desc">剑境：未入门→剑势(100)→剑气(300)→剑心(800·择路)→剑丹(2000·凝练)→剑婴(5000·破茧)→剑意(12000·觉醒)→剑尊(30000·考验)</div></div></div>`;
 // 剑招
 var jianZhaos=[];
 if(S.jian>=2)jianZhaos.push({n:'剑气斩',d:'消耗10灵力，剑气伤人',need:'剑势Lv2'});
 if(S.jian>=5)jianZhaos.push({n:'万剑归宗',d:'消耗25灵力，群剑齐发',need:'剑婴Lv5'});
 if(S.jianPath==='mo')jianZhaos.push({n:'血煞剑法',d:'魔剑吸血20%',need:'魔剑路线'});
 if(S.jianPath==='xian')jianZhaos.push({n:'浩然一剑',d:'克魔妖伤害+50%',need:'仙剑路线'});
 if(S.jian>=6)jianZhaos.push({n:'剑意领域',d:'剑意压制敌手',need:'剑意Lv6'});
 jianZhaos.forEach(z=>{h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${z.n}</div><div class="si-desc">${z.d}（${z.need}）</div></div></div>`});
 h+='</div>';
 h+='<div class="section-mini">武器</div><div class="sub-list">';
 h+=`<div class="sub-item"><div class="si-info"><div class="si-name">当前法器攻击力：${S.weaponAtk}</div><div class="si-desc">可在坊市购买法器提升攻击</div></div></div>`;
 h+='</div>';
 body.innerHTML=h;
}
function setMainGongfa(i){
 var g=S.gongfa.splice(i,1)[0];S.gongfa.unshift(g);addLog('主修功法切换为'+g.name);renderAll();
}

// ================= 炼丹·炼器 =================
function renderLianqi(body){
 var h='<div class="section-mini">炼丹术等级：'+S.skills.alchemy+'（成功率'+Math.min(95,50+S.skills.alchemy*5)+'%）</div>';
 h+='<div class="si-desc" style="margin-bottom:8px">炼丹消耗灵石与时间（1月），成品比坊市购买便宜。</div><div class="sub-list">';
 var recipes=[
  {n:'聚气丹',cost:30,eff:'回血20/灵力15',mat:'灵草×1'},
  {n:'回血丹',cost:50,eff:'回血60',mat:'灵草×2'},
  {n:'培元丹',cost:1200,eff:'资质+1',mat:'灵草×5+灵液×1'},
  {n:'凝神丹',cost:1200,eff:'悟性+1',mat:'灵草×5+灵液×1'},
  {n:'筑基丹',cost:300,eff:'突破筑基必备',mat:'灵草×3+灵液×1'}
 ];
 recipes.forEach((r,i)=>{
  var lack=liandanCheck(i);
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${r.n}</div><div class="si-desc">${r.eff} · ${r.mat}${lack?' <span style="color:var(--zhusha)">（缺'+lack.replace('需','')+'）</span>':''}</div></div><div class="si-price">${r.cost}灵石</div><button class="si-btn" ${lack?'disabled':''} onclick="liandan(${i},${r.cost})">炼制</button></div>`;
 });
 h+='</div>';
 h+='<div class="section-mini">炼器（以天材地宝淬炼法剑）</div><div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">淬炼法器</div><div class="si-desc">需天材地宝×1 + 灵石300，耗时一月，成功攻击+8</div></div><button class="si-btn" onclick="doRefine()">炼器</button></div></div>';
 // 锤炼强化武器
 var enhanceCost=Math.round(500*(1+S.weaponAtk/20));
 h+='<div class="section-mini">锤炼法器（强化当前武器）</div>';
 h+='<div class="si-desc" style="margin-bottom:6px">当前攻击：'+S.weaponAtk+'。消耗灵石与时间锤炼强化，成功率随等级递减。</div><div class="sub-list">';
 h+=`<div class="sub-item"><div class="si-info"><div class="si-name">锤炼强化（攻击+3）</div><div class="si-desc">成功率${Math.max(30,90-S.weaponAtk)}%</div></div><div class="si-price">${enhanceCost}灵石</div><button class="si-btn" onclick="enhanceWeapon()">锤炼</button></div>`;
 h+='</div>';
 body.innerHTML=h;
}
var LIANDAN_MAT=[{lingcao:1},{lingcao:2},{lingcao:5,lingye:1},{lingcao:5,lingye:1},{lingcao:3,lingye:1}];
var LIANDAN_MAT_TXT=['年份灵草×1','年份灵草×2','年份灵草×5+灵液×1','年份灵草×5+灵液×1','年份灵草×3+灵液×1'];
function liandanCheck(i){
 var m=LIANDAN_MAT[i]||{};
 if(m.lingcao&&hasItem('年份灵草')<m.lingcao)return '需年份灵草×'+m.lingcao;
 if(m.lingye&&hasItem('灵液')<m.lingye)return '需灵液×'+m.lingye;
 return '';
}
function liandan(i,cost){
 if(S.lingshi<cost)return toast('灵石不足');
 var lack=liandanCheck(i);
 if(lack)return toast(lack);
 if(!advanceMonth())return;
 if(S.dead)return;
 var successRate=Math.min(95,50+S.skills.alchemy*5);
 S.lingshi-=cost;
 var m=LIANDAN_MAT[i]||{};
 if(m.lingcao)removeItem('年份灵草',m.lingcao);
 if(m.lingye)removeItem('灵液',m.lingye);
 var names=['聚气丹','回血丹','培元丹','凝神丹','筑基丹'];
 if(chance(successRate)){
  addItem(names[i],1,'','pill');
  S.skills.alchemy+=1;
  addLog('炼制'+names[i]+'成功，炼丹术+1');
  backToStory('你闭关炼丹一月，'+names[i]+'炼成。');
 }else{
  addLog('炼制'+names[i]+'失败，材料尽毁');
  backToStory('你炼丹一月，丹炉炸炉，'+names[i]+'炼制失败。');
 }
 renderAll();
}
function enhanceWeapon(){
 var cost=Math.round(500*(1+S.weaponAtk/20));
 if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
 if(!advanceMonth())return;
 if(S.dead)return;
 S.lingshi-=cost;
 var rate=Math.max(30,90-S.weaponAtk);
 if(chance(rate)){
  S.weaponAtk+=3;
  addLog('锤炼成功，法器攻击+3');
  backToStory('你取天地灵火，反复锤炼法器一月，攻击稳固提升。');
 }else{
  addLog('锤炼失败，法器出现裂纹');
  S.weaponAtk=Math.max(0,S.weaponAtk-1);
  backToStory('你锤炼法器一月，火候未控，法器裂纹，攻击-1。');
 }
 renderAll();
}

// ================= 宗门系统 =================
function atSectMountain(){return S.location.indexOf('青云宗')>=0}
function joinSect(quiet,bypassLoc){
 if(S.sect)return toast('已入宗门');
 if(!bypassLoc&&!atSectMountain())return toast('青云宗坐落于青岳，你需先前往青岳·青云宗方可拜入山门');
 S.sect={name:'青云宗',position:'外门弟子',contribution:0,faction:null};
 S.location='青岳·青云宗';
 addLog('拜入青云宗，成为外门弟子');
 if(quiet){renderAll();return}
 setStory('青云宗','你随那名弟子上山，穿过云雾，见到巍峨山门，正式成为青云宗外门弟子。',[
  {tag:'ping',label:'了解宗门事务',go:'view:sect'},
  {tag:'ping',label:'先回住处',go:'back'}
 ]);renderAll();
}
function sectCmd(){
 if(!S){toast('请先踏入仙门');return}
 if(!S.sect){
  var near=atSectMountain();
  setStory('宗门','你尚未加入任何宗门。青云宗坐落于青岳山，'+(near?'你已在青岳，可往山门求见。':'身在异乡，需先前往地图「青岳」，或在山道偶遇招新弟子。'),[
   {tag:'ping',label:near?'拜入青云宗':'前往青岳（地图）',go:near?'joinSect':'view:map'},
   {tag:'ping',label:'暂不入门，继续散修',go:'back'}
  ]);renderAll();return;
 }
 openView('sect');
}
const POS=['外门弟子','内门弟子','真传弟子','长老','掌门'];
function renderSect(body){
 if(!S.sect){
  body.innerHTML='<div class="story-text">你尚未加入任何宗门，仍是散修之身。\n\n修真界宗门林立：青云宗（青岳）、万剑山庄（青岳剑冢）、百花谷（赤炎）、玄机阁（天阙）、血煞门（流沙魔渊）。\n\n可前往对应地点拜入，或在山道偶遇招新弟子。</div><div class="choice-list"><button class="choice" onclick="joinSect()">拜入青云宗</button><button class="choice" onclick="openView(\'map\')">前往地图寻访宗门</button><button class="choice" onclick="cmdGo(\'back\')">继续散修</button></div>';
  return;
 }
 var h='<div class="section-mini">'+S.sect.name+' · '+S.sect.position+'（贡献 '+S.sect.contribution+'）</div>';
 h+='<div class="si-desc" style="margin-bottom:8px">每月可领一次宗门事务（耗时一月）</div><div class="sub-list">';
 [['cai','采药（贡献10~20，低风险）'],['xun','巡逻（贡献20~30）'],['lie','猎妖（贡献30~80，高风险）'],['song','护送商队（贡献40~60，灵石+）'],['duan','镇守山门（贡献15~25，声望+）']].forEach(t=>{
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${t[1]}</div></div><button class="si-btn" onclick="sectTask('${t[0]}')">执行</button></div>`;
 });
 h+='</div>';
 // 藏经阁
 h+='<div class="section-mini">藏经阁（消耗贡献学功法）</div><div class="sub-list">';
 var cang=[['黄阶功法',50,'黄'],['玄阶功法',200,'玄'],['地阶功法',500,'地']];
 cang.forEach(c=>{
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${c[0]}</div><div class="si-desc">修炼系数提升</div></div><div class="si-price">${c[1]}贡献</div><button class="si-btn" onclick="cangGe('${c[2]}',${c[1]})">研读</button></div>`;
 });
 h+='</div>';
 // 晋升
 var pr=promoteInfo();
 h+='<div class="section-mini">晋升</div>';
 if(pr){
  h+=`<div class="si-desc">${pr.req}</div><div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">晋升为${pr.to}</div></div><button class="si-btn" ${pr.ok?'':'disabled'} onclick="doPromote()">晋升</button></div></div>`;
 }else h+='<div class="si-desc">你已位至掌门</div>';
 // 派系
 if(!S.sect.faction){
  h+='<div class="section-mini">宗门派系</div><div class="sub-list">';
  ['剑修脉','丹脉','执法脉'].forEach(f=>{h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${f}</div></div><button class="si-btn" onclick="joinFaction('${f}')">加入</button></div>`});
  h+='</div>';
 }else h+='<div class="section-mini">所属派系：'+S.sect.faction+'</div>';
 h+='<div class="section-mini" style="color:var(--zhusha)">叛宗</div><div class="si-desc">叛离宗门将扣除大量声望，可能被追杀。</div><div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">叛出'+S.sect.name+'</div></div><button class="si-btn sell" onclick="leaveSect()">叛宗</button></div></div>';
 body.innerHTML=h;
}
function cangGe(rank,cost){
 if(S.sect.contribution<cost)return toast('贡献不足');
 S.sect.contribution-=cost;
 addGongfa({name:gongfaName(rank),rank:rank});
 addLog('藏经阁研读，习得'+gongfaName(rank));
 renderAll();
}
function sectTask(type){
 if(!atSectMountain())return toast('宗门事务须返回青岳·青云宗办理');
 if(!advanceMonth()){renderAll();return}
 if(S.dead)return;
 var gain;
 var repBonus=1+S.rep/300;
 if(type==='cai')gain=Math.round((10+rnd(10))*repBonus);
 else if(type==='xun')gain=Math.round((20+rnd(10))*repBonus);
 else{
  gain=Math.round((30+rnd(50))*repBonus);
  if(chance(40)){S.sect.contribution+=gain;addLog('猎妖任务遭遇妖兽');S.pendingBattle='yezhu';renderAll();return}
 }
 S.sect.contribution+=gain;
 addLog('完成宗门任务，贡献+'+gain);
 if(afterMonthAction(false)){renderAll();return}
 backToStory('任务完成，宗门贡献+'+gain+'。');renderAll();
}
function promoteInfo(){
 var pi=POS.indexOf(S.sect.position);
 if(pi<0||pi>=4)return null;
 var rules=[
  {to:'内门弟子',req:'需 筑基初期、贡献500、声望50',ok:S.realm>=1&&S.sect.contribution>=500&&S.rep>=50},
  {to:'真传弟子',req:'需 筑基圆满、贡献2000、声望200',ok:S.realm>=1&&S.sub>=3&&S.sect.contribution>=2000&&S.rep>=200},
  {to:'长老',req:'需 结晶以上、贡献5000、声望600',ok:S.realm>=2&&S.sect.contribution>=5000&&S.rep>=600},
  {to:'掌门',req:'需 金丹境界、声望1200',ok:S.realm>=3&&S.rep>=1200}
 ];
 return rules[pi];
}
function doPromote(){
 if(!atSectMountain())return toast('晋升须面见宗门长老，返回青岳·青云宗办理');
 var pr=promoteInfo();if(!pr.ok)return toast('条件不足');
 var pi=POS.indexOf(S.sect.position);S.sect.position=POS[pi+1];
 S.rep+=20;addLog('晋升为'+S.sect.position+'，声望+20');renderAll();
}
function joinFaction(f){
 if(!atSectMountain())return toast('入脉须在宗门内议定，返回青岳·青云宗');
 S.sect.faction=f;S.sect.contribution+=50;addLog('加入'+f+'，贡献+50');renderAll();
}
function leaveSect(){
 if(!S.sect)return toast('你并不在宗门中');
 if(!window.confirm('叛出'+S.sect.name+'将丢失全部宗门身份与贡献，声望-40，且可能被追杀。确定叛宗？'))return;
 S.sect=null;S.rep=Math.max(0,S.rep-40);S.location='青岳·山脚';
 if(chance(30)){addLog('宗门震怒，派出弟子追杀');S.pendingBattle='choujia'}
 addLog('叛出宗门，声望-40');
 backToStory('你叛出青云宗，前路再无依凭。');renderAll();
}
// ================= 悟道系统 =================
function wudao(){openView('wudao')}
const WUDAO_BRANCH=[['jian','剑道，剑威+5%'],['dan','丹道，炼丹+5%'],['qi','器道，炼器+5%'],['fu','符道，符箓+5%'],['zhen','阵道，阵法+5%'],['ti','体道，气血+4%'],['shou','御兽，灵兽+4%'],['wuqing','无情道，心魔抗+3/好感-10%'],['youqing','有情道，好感+10%']];
function renderWudao(body){
 var h='<div class="section-mini">感悟 '+S.ganwu+'　悟道点 '+S.wudian+'</div>';
 h+='<div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">凝神参悟（10感悟→1悟道点）</div></div><button class="si-btn" '+ (S.ganwu>=10?'':'disabled')+' onclick="condense()">凝练</button></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">外出与人论道（耗时一月，感悟2~5）</div></div><button class="si-btn" onclick="lundao()">论道</button></div></div>';
 h+='<div class="section-mini">悟道树（每点一级，上限20）</div><div class="sub-list">';
 WUDAO_BRANCH.forEach(b=>{var lv=S.wushu[b[0]]||0;
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name">${b[1]} <span class="si-desc">Lv.${lv}</span></div></div><button class="si-btn" ${S.wudian>0&&lv<20?'':'disabled'} onclick="addWudao('${b[0]}')">加点</button></div>`});
 h+='</div>';
 body.innerHTML=h;
}
function condense(){S.ganwu-=10;S.wudian++;renderAll()}
function addWudao(k){S.wudian--;S.wushu[k]=(S.wushu[k]||0)+1;
 if(k==='ti'){S.maxQX=Math.round(S.maxQX*1.04);S.qixue=S.maxQX}
 renderAll();
}
function lundao(){
 if(!advanceMonth()){renderAll();return}
 if(S.dead)return;
 var g=2+rnd(4)+(isHH()?Math.round((2+rnd(4))*.5):0);
 if(isLA()&&S.la.system==='无限推演'){g+=5;addLog('无限推演加持，额外感悟+5')}
 S.ganwu+=g;addLog('与人论道，感悟+'+g);
 if(afterMonthAction(false)){renderAll();return}
 backToStory('论道一场，感悟+'+g+'。');renderAll();
}

// ================= 情缘系统 =================
function favorStage(n){
 if(n>=100)return'生死相许';if(n>=80)return'道侣';if(n>=60)return'暧昧';
 if(n>=40)return'知己';if(n>=20)return'相识';return'陌生';
}
function nearRole(r){return S.location.indexOf(r.region)>=0}
function renderQY(body){
 var h='<div class="si-desc" style="margin-bottom:8px">需前往角色所在区域方可相见；好感达到阶段可解锁双修、道侣。</div>';
 var visible=ROLES.filter(r=>S.gender==='自定义'||r.gender!==S.gender);
 visible.forEach(r=>{
  var fv=S.favor[r.id]||0,near=nearRole(r);
  h+=`<div class="role-card" style="border-left:3px solid ${r.color}">
   <div class="rc-top"><span class="rc-name">${r.name}</span><span class="rc-stage" style="color:${r.color}">${favorStage(fv)} ${fv}</span></div>
   <div class="rc-loc">${r.loc} · ${r.meta}</div>
   <div class="rc-bar">${bar(fv,100,r.color)}</div>
   <div class="rc-actions">
    <button class="rc-btn" ${near?'':'disabled'} onclick="qyAct('${r.id}','talk')">交谈</button>
    <button class="rc-btn" ${near?'':'disabled'} onclick="qyAct('${r.id}','gift')">送礼(100灵石)</button>
    <button class="rc-btn" ${near?'':'disabled'} onclick="qyAct('${r.id}','yao')">邀约历练</button>
    <button class="rc-btn" ${near&&fv>=60?'':'disabled'} onclick="qyAct('${r.id}','sx')">双修</button>
   </div></div>`;
 });
 body.innerHTML=h;
}
function qyAct(id,act){
 var r=ROLES.find(x=>x.id===id);if(!r)return;
 if(!nearRole(r))return toast('你与'+r.name+'相隔异地，无法相见');
 var fv=S.favor[id]||0;
 if(act==='talk'){
  if(!advanceMonth()){renderAll();return}
  if(S.dead)return;
  var g=2+rnd(3);S.favor[id]=fv+g;
  if(e3Ensure(S).lovers.length)e3LoverGain(r.name,2);
  addLog('与'+r.name+'交谈，好感+'+g);
  if(fv+g>=20&&fv<20)addLog('与'+r.name+'结为相识');
  if(afterMonthAction(false)){renderAll();return}
  backToStory('你与'+r.name+'交谈了一月。');renderAll();return;
 }
 if(act==='gift'){
  if(S.lingshi<100)return toast('灵石不足');
  S.lingshi-=100;var gg=8+rnd(7);S.favor[id]=fv+gg;
  addLog('赠'+r.name+'礼物，好感+'+gg);renderAll();return;
 }
 if(act==='yao'){
  if(!advanceMonth()){renderAll();return}
  if(S.dead)return;
  var gy=10+rnd(10);S.favor[id]=(S.favor[id]||0)+gy;
  addLog('邀约'+r.name+'历练，好感+'+gy);
  if(afterMonthAction(false)){renderAll();return}
  backToStory('与'+r.name+'同行历练，感情升温。');renderAll();return;
 }
 if(act==='sx'){
  if(fv<60)return toast('好感不足');
  if(!advanceMonth()){renderAll();return}
  if(S.dead)return;
  var sg=12+rnd(10);S.favor[id]=(S.favor[id]||0)+sg;
  S.buffs.shuangxiu=6;S.ganwu+=8;
  if(S.flags.shuangxiuWudao)S.ganwu+=8;
  if(S.wushu.wuqing){S.favor[id]-=5}
  if(S.wushu.youqing)S.favor[id]+=5;
  addLog('与'+r.name+'双修，感悟+，好感+'+sg);
  if((S.favor[id])>=80&&fv<80)addLog('与'+r.name+'情投意合，可论道侣');
  if((S.favor[id])>=100&&fv<100){addLog('与'+r.name+'生死相许');S.achieve.push('生死相许·'+r.name);e3LoverAdd(r.name,'生死相许')}
  backToStory('一夜双修，灵力交融，彼此心意相通。');renderAll();return;
 }
}
// ================= 自由行动输入 =================
// 对话功能已移除（改为按钮直接操作）
function doRefine(){
 if(!hasItem('天材地宝'))return toast('炼器需天材地宝×1');
 if(S.lingshi<300)return toast('炼器需灵石300');
 removeItem('天材地宝',1);S.lingshi-=300;
 var sr=clamp(50+(S.wushu.qi||0)*5+(S.dongfu.fac.qifang?10:0),0,95);
 if(chance(sr)){S.weaponAtk+=8;addLog('炼器成功，法器攻击+8')}
 else addLog('炼器失败，材料损毁');
 if(!advanceMonth()){renderAll();return}
 backToStory('你炼器一月。');renderAll();
}
function healBiguan(){
 if(!advanceMonth()){renderAll();return}
 if(S.dead)return;
 if(S.status.injury>0){S.status.injury=Math.max(0,S.status.injury-2);addLog('闭关疗伤一月，内伤减轻')}
 else addLog('你并无内伤，这一月只作休整');
 S.qixue=Math.min(S.maxQX,S.qixue+S.maxQX*.3);
 backToStory('闭关疗伤，气血恢复。');renderAll();
}
function rest(){
 if(S.flags.captive)return toast('囚禁中无法调息');
 if(!advanceMonth())return;
 if(S.dead)return;
 S.qixue=Math.min(S.maxQX,S.qixue+S.maxQX*.5);
 S.lingli=Math.min(S.maxLL,S.lingli+S.maxLL*.5);
 if(S.status.injury>0){S.status.injury=Math.max(0,S.status.injury-1);addLog('调息间内伤略有好转')}
 backToStory('你静坐调息一月，气血灵力恢复。');renderAll();
}
function cultivateSword(){
 if(S.flags.captive)return toast('囚禁中无法修剑');
 if(!advanceMonth())return;
 if(S.dead)return;
 var g=Math.round((20+rnd(30))*(1+S.stats.wuxing*.05)*S.buffs.jian);
 if(S.location.indexOf('剑冢')>=0)g*=2;
 S.jianwu+=g;
 var extra='';
 if(S.jianPath==='mo'){S.status.xinmo=(S.status.xinmo||0)+1;extra='（魔剑嗜血，心魔+1）'}
 if(S.jianPath==='xian'&&S.gongde>0){extra='（浩然正气，剑心通明）'}
 backToStory('你潜心修剑一月，剑道感悟+'+g+extra);renderAll();
}
function doGood(){
 if(S.flags.captive)return toast('囚禁中无法行善');
 if(!advanceMonth())return;
 if(S.dead)return;
 var roll=rnd(100);
 if(roll<35){S.gongde+=3;backToStory('你在路边施舍凡人、救治伤者，功德+3');renderAll()}
 else if(roll<60){S.gongde+=5;S.rep+=5;backToStory('你出手击退一头伤人妖兽，百姓称颂，功德+5，声望+5');renderAll()}
 else if(roll<80){S.lingshi+=20;backToStory('你指路解惑，路人赠你二十灵石');renderAll()}
 else{S.gongde+=2;if(chance(30)){S.ganwu+=5;backToStory('你观凡人百态，有所感悟，功德+2，感悟+5')}else backToStory('你默默行善，功德+2');renderAll()}
}
function enterMijing(){
 if(!advanceMonth()){renderAll();return}
 if(S.dead)return;
 var roll=rnd(100);
 if(roll<=50){S.pendingBattle='mijing';addLog('秘境中遭遇守宝妖物');renderAll();return}
 else if(roll<=85){
  var g=20+rnd(60);S.ganwu+=g;S.lingshi+=100+rnd(200);
  if(chance(40))addItem('天材地宝',1);
  addLog('秘境机缘，感悟+'+g);
  backToStory('你在秘境中寻得机缘，收获颇丰。');renderAll();return;
 }else{
  S.qixue-=S.maxQX*.2;addLog('秘境机关重重，受了些伤');
  backToStory('秘境凶险，你仓促退出。');renderAll();
 }
}
function doAlchemy(){
 var lv=S.skills.alchemy+(S.dongfu.fac.danfang?1:0)+(S.wushu.dan||0);
 if(lv<=0)return toast('你不懂炼丹，需先获得炼丹能力');
 if(!hasItem('年份灵草'))return toast('缺少灵草');
 removeItem('年份灵草',1);
 var sr=clamp(40+lv*12,0,95);
 if(chance(sr)){addItem('回血丹(中品)',1,'','pill');addLog('炼丹成功，得回血丹(中品)')}
 else{addLog('炼丹失败，炸了一炉')}
 if(!advanceMonth()){renderAll();return}
 backToStory('你闭门炼丹一月。');renderAll();
}

// ================= 龙傲天系统 =================
const SYS_DESC={
 '签到系统':'每日/每月签到领奖励，签到奖励暴击概率提升',
 '返利系统':'任何灵石消费返还积分，积分可兑换灵石',
 '神级选择':'重大抉择时系统给出更优解，突破成功率额外加成',
 '暴击系统':'攻击/奖励有概率暴击，造成双倍效果',
 '万物解析':'战斗中自动解析敌人，观察必暴击',
 '无限推演':'悟道、论道时获得额外感悟',
 '轮回重生':'死亡后可携部分根基轮回，单场濒死保底一次',
 '回收系统':'出售物品价格提升50%'
};
function renderSystem(body){
 if(!isLA()){body.innerHTML='<div class="si-desc">仅龙傲天模式拥有天道系统。</div>';return}
 var h='<div class="section-mini">已绑定：'+S.la.system+'</div>';
 h+='<div class="si-desc">'+SYS_DESC[S.la.system]+'</div>';
 h+='<div class="section-mini">积分：'+S.la.jifen+'（消费/签到获得，1积分=10灵石）</div>';
 h+='<div class="sub-list">';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">每月签到</div></div><button class="si-btn" onclick="laSign()">签到</button></div>';
 h+='<div class="sub-item"><div class="si-info"><div class="si-name">积分兑换灵石（10积分起）</div></div><button class="si-btn" '+ (S.la.jifen>=10?'':'disabled')+' onclick="exJifen()">兑换</button></div>';
 h+='</div>';
 h+='<div class="section-mini">八大系统</div><div class="sub-list">';
 Object.keys(SYS_DESC).forEach(k=>{
  var on=k===S.la.system;
  h+=`<div class="sub-item"><div class="si-info"><div class="si-name" style="${on?'color:var(--zijin);font-weight:600':''}">${k} ${on?'[已激活]':''}</div><div class="si-desc">${SYS_DESC[k]}</div></div></div>`;
 });
 h+='</div>';
 body.innerHTML=h;
}
function laSign(){
 if(!isLA())return toast('仅龙傲天可签到');
 if(S.la.signed===S.turn)return toast('本月已签到');
 S.la.signed=S.turn;
 var base=50+rnd(100),critP=S.la.system==='签到系统'?30:10;
 var crit=chance(critP);
 if(crit)base*=2;
 S.lingshi+=base;S.la.jifen+=5;
 if(chance(30))addItem('聚气丹(下品)',1,'','pill');
 addLog('签到奖励：灵石+'+base+(crit?'（暴击双倍！）':''));
 renderAll();
}
function exJifen(){
 var n=Math.floor(S.la.jifen/10)*10;
 S.la.jifen-=n;S.lingshi+=n*10;addLog('积分兑换灵石'+n*10);renderAll();
}
// 消费返利钩子
function fanli(amount){if(isLA()&&S.la.system==='返利系统')S.la.jifen+=Math.max(1,Math.round(amount/50))}
// ================= 死亡 / 结局 =================
const DEAD_CAUSE={shouyuan:'寿元耗尽，坐化而终',battle:'斗法不敌，身死道消',dujie:'渡劫失败，灰飞烟灭',poison:'毒入膏肓，无药可解',xinmo:'心魔噬主，神魂俱灭'};
function die(cause){
 S.dead=true;S.deadCause=cause;
 addLog('【陨落】'+(DEAD_CAUSE[cause]||'身死道消'));
 renderAll();
}
function renderDead(body){
 var h='<div class="dead-screen">';
 h+='<div class="dead-title">道 消</div>';
 h+='<div class="dead-cause">'+(DEAD_CAUSE[S.deadCause]||'身死道消')+'</div>';
 h+='<div class="dead-summary">'+
  '道号：'+S.daoHao+'\n'+
  '境界：'+REALMS[S.realm]+'·'+SUBS[S.sub]+'\n'+
  '享年：'+S.age+' 岁（修道'+S.turn+'月）\n'+
  '轮回：第 '+S.cycle+' 世\n'+
  '功德：'+S.gongde+'　业力：'+S.yeli+'\n'+
  (S.achieve.length?'成就：'+S.achieve.join('、'):'成就：—')+
  '</div>';
 h+='<div class="dead-actions">';
 if(hasSave())h+='<button class="btn" onclick="continueGame()">读取存档</button>';
 if(isLA()&&S.la.system==='轮回重生'&&!S._rebornUsed){h+='<button class="btn sys" onclick="sysReborn()">系统轮回重生</button>'}
 h+='<button class="btn" onclick="reincarnate()">转世重修</button>';
 h+='<button class="btn" onclick="backTitle()">返回标题</button>';
 h+='</div></div>';
 body.innerHTML=h;
}
function sysReborn(){
 S._rebornUsed=true;
 // 继承大半，境界保留但清零修为，恢复气血
 S.dead=false;S.qixue=S.maxQX;S.lingli=S.maxLL;S.xiuwei=0;S.sub=0;
 addLog('系统发动轮回重生，你携境界重来');
 backToStory('时间仿佛倒流，系统将你从死亡线上拉回，境界尚在，根基需重新稳固。');renderAll();
}
function continueGame(){
 if(!hasSave()){toast('没有存档');return}
 loadGame();
}
function backTitle(){
 showView('title');
 refreshTitle();
}
function refreshTitle(){
 var b=document.getElementById('loadBtn');
 if(b)b.style.display=hasSave()?'':'none';
}
// 启动初始化
try{refreshTitle()}catch(e){}
window.addEventListener('beforeunload',function(){if(S&&!S.dead){try{_writeSave()}catch(e){}}});
document.addEventListener('visibilitychange',function(){if(document.hidden&&S&&!S.dead){try{_writeSave()}catch(e){}}});
window.addEventListener('error',function(ev){
 try{
  var m=ev&&ev.message?String(ev.message):'未知';
  var where=(ev&&ev.filename?ev.filename:'')+(ev&&ev.lineno?':'+ev.lineno:'');
  if(m==='Script error.'||m===''){ if(window.console)console.error('[wendao] 外部脚本错误 '+where); return; }
  if(window.console)console.error('[wendao] '+m+' @'+where);
  toast('脚本异常：'+m);
 }catch(e){}
});
refreshTitle();

/* js-anchor */
/* ===== 扩展包「百艺五道」 ===== */
/* =====================================================================
   扩展包「百艺五道」 ——  灵植 / 炼器 / 驭兽 / 阵道 / 符箓 + 天机 + 宗门任务
   状态统一挂在 S.ext，随存档序列化；通过包装原函数接入，不改动原逻辑。
   ===================================================================== */

var EXT_SEEDS={
  青灵草:{need:3,price:20,out:'灵草',qty:[1,2],desc:'三月一熟，炼丹基本料'},
  朱果  :{need:5,price:60,out:'朱果',qty:[1,2],desc:'五月一熟，可入血气丹'},
  玉髓芝:{need:7,price:150,out:'玉髓芝',qty:[1,1],desc:'七月一熟，服之增修为'},
  雪莲  :{need:9,price:260,out:'雪莲',qty:[1,1],desc:'九月一熟，服之补气血'}
};
var EXT_MATS={
  玄铁:{price:90,desc:'铸兵之基'},
  妖骨:{price:140,desc:'护甲之材'},
  寒玉:{price:190,desc:'法器之髓'},
  星尘:{price:700,desc:'高阶法器必需'}
};
var EXT_RECIPES=[
  {id:'tiejian',  name:'玄铁剑',slot:'weapon',  need:{玄铁:2},        cost:120, atk:[10,20], tier:1},
  {id:'zhongjian',name:'重玄剑',slot:'weapon',  need:{玄铁:4,妖骨:1}, cost:480, atk:[24,42], tier:2},
  {id:'gujia',    name:'妖骨甲',slot:'armor',   need:{妖骨:3},        cost:520, hp:[40,80],  tier:2},
  {id:'hanyu',    name:'寒玉佩',slot:'treasure',need:{寒玉:2},        cost:620, ll:[30,60],  tier:2},
  {id:'xingchen', name:'星尘珠',slot:'treasure',need:{星尘:1,寒玉:1}, cost:2000,hp:[30,60], ll:[60,110], tier:3}
];
var EXT_QUALITY=['凡品','灵品','宝品','仙品'];
var EXT_QMUL=[1,1.3,1.7,2.3];
var EXT_SLOT_NAME={weapon:'兵刃',armor:'护甲',treasure:'法宝'};

var EXT_ARRAYS={
  '聚灵阵':{desc:'洞府设阵，修炼效率+25%',cost:900, kind:'cult'},
  '玄龟阵':{desc:'战中开阵，受创-25%',    cost:1200,kind:'def'},
  '烈焰阵':{desc:'战中开阵，伤害+30%',    cost:1200,kind:'atk'},
  '迷踪阵':{desc:'洞府设阵，遁走更易',    cost:900, kind:'flee'}
};
var EXT_FU={
  '驱邪符':{need:{符纸:1,灵液:1},cost:40, kind:'atk', desc:'战中御符伤敌'},
  '护身符':{need:{符纸:1,灵液:1},cost:40, kind:'heal',desc:'战中回气血三成'},
  '疾行符':{need:{符纸:1,灵液:2},cost:60, kind:'flee',desc:'战中立即脱身'},
  '镇魂符':{need:{符纸:2,灵液:2},cost:120,kind:'stun',desc:'战中定敌一回合'}
};
var EXT_BEAST_KINDS=[
  {name:'雪灵兽',atk:1.00,el:'冰'},
  {name:'赤炎狐',atk:1.15,el:'火'},
  {name:'青羽雕',atk:1.10,el:'风'},
  {name:'玄甲龟',atk:0.85,el:'土'},
  {name:'墨鳞蛟',atk:1.40,el:'水'},
  {name:'雷纹豹',atk:1.25,el:'雷'}
];
var EXT_TASK_POOL=[
  {name:'巡山除妖',d:1,months:1},
  {name:'看守药圃',d:0,months:1},
  {name:'抄录典籍',d:0,months:1},
  {name:'下山斩妖',d:2,months:2},
  {name:'护送商队',d:2,months:2},
  {name:'镇压邪修',d:3,months:2},
  {name:'秘境探路',d:3,months:3}
];

/* ---------------- 状态 ---------------- */
function extBlank(){
  var plots=[];
  for(var i=0;i<4;i++)plots.push({seed:'',grow:0,need:0});
  return {
    farm:{plots:plots},
    craft:{mats:{},skill:0,equip:{weapon:null,armor:null,treasure:null},store:[]},
    beasts:[],
    arr:{known:[],active:'',battle:''},
    fu:{made:{},skill:0},
    divine:{turn:-1,coef:1,luck:0,until:0,name:''},
    sect:{tasks:[],done:0},
    tab:'farm'
  };
}
function extEnsure(o){
  var t=(o===undefined||o===null)?(typeof S!=='undefined'?S:null):o;
  if(!t)return extBlank();
  if(!t.ext||typeof t.ext!=='object')t.ext=extBlank();
  var d=extBlank(),e=t.ext;
  if(!e.farm||!e.farm.plots||e.farm.plots.length!==4){e.farm=d.farm}
  if(!e.craft)e.craft=d.craft;
  if(!e.craft.mats)e.craft.mats={};
  if(!e.craft.equip)e.craft.equip=d.craft.equip;
  if(!e.craft.store)e.craft.store=[];
  if(e.craft.skill==null)e.craft.skill=0;
  if(!Array.isArray(e.beasts))e.beasts=[];
  if(!e.arr)e.arr=d.arr;
  if(!e.arr.known)e.arr.known=[];
  if(e.arr.active==null)e.arr.active='';
  if(e.arr.battle==null)e.arr.battle='';
  if(!e.fu)e.fu=d.fu;
  if(!e.fu.made)e.fu.made={};
  if(e.fu.skill==null)e.fu.skill=0;
  if(!e.divine)e.divine=d.divine;
  if(!e.sect)e.sect=d.sect;
  if(!e.sect.tasks)e.sect.tasks=[];
  if(e.sect.done==null)e.sect.done=0;
  if(!e.tab)e.tab='farm';
  return e;
}

/* ---------------- 小工具 ---------------- */
function extMat(n){return (extEnsure().craft.mats[n]||0)}
function extAddMat(n,q){var e=extEnsure();e.craft.mats[n]=(e.craft.mats[n]||0)+q}
function extUseMat(n,q){var e=extEnsure();if((e.craft.mats[n]||0)<q)return false;e.craft.mats[n]-=q;if(e.craft.mats[n]<=0)delete e.craft.mats[n];return true}
function extFacTian(){return S.dongfu&&S.dongfu.fac&&S.dongfu.fac.lingtian?1.3:1}
function extFacQi(){return S.dongfu&&S.dongfu.fac&&S.dongfu.fac.qifang?1.1:1}
function extBeastName(b){return (b.lv>=10?'王·':(b.lv>=5?'大·':''))+b.name}
function extBestBeast(){
  var e=extEnsure();if(!e.beasts.length)return null;
  var best=e.beasts[0];
  e.beasts.forEach(function(b){if(b.lv>best.lv)best=b});
  return best;
}
function extFuTotal(){var e=extEnsure(),n=0;Object.keys(e.fu.made).forEach(function(k){n+=e.fu.made[k]||0});return n}
function extFuFirst(){
  var e=extEnsure(),order=['驱邪符','护身符','疾行符','镇魂符'];
  for(var i=0;i<order.length;i++){if((e.fu.made[order[i]]||0)>0)return order[i]}
  return '';
}
function extTaskHtml(){
  var e=extEnsure(),h='<div class="section-mini">宗门任务</div>';
  if(!S.sect)return h+'<div class="si-desc">未入宗门，无任务可接。</div>';
  if(!e.sect.tasks.length)h+='<div class="si-desc">本月手头无事。</div>';
  h+='<div class="sub-list">';
  e.sect.tasks.forEach(function(t,i){
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+t.name+'</div>'+
       '<div class="si-desc">'+(t.left>0?'尚需 '+t.left+' 月':'已完成，可交差')+
       ' · 贡献+'+t.rw.contrib+' 灵石+'+t.rw.lingshi+'</div></div>'+
       '<button class="si-btn" onclick="cmdGo(\'ext:task:'+i+'\')">'+(t.left>0?'催办':'交差')+'</button></div>';
  });
  h+='</div>';
  if(!e.sect.tasks.length)h+='<div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">领受新任务</div><div class="si-desc">宗务堂派下杂务</div></div><button class="si-btn" onclick="cmdGo(\'ext:newtask\')">领受</button></div></div>';
  return h;
}

/* ---------------- 每月结算 ---------------- */
function extTickMonth(){
  var e=extEnsure();
  e.farm.plots.forEach(function(p){
    if(!p.seed)return;
    if(p.grow<p.need){
      p.grow++;
      if(p.grow>=p.need)addLog('灵田中的'+p.seed+'已成熟');
    }
  });
  e.beasts.forEach(function(b){
    if(b.lv>=12)return;
    b.exp+=2;
    var need=b.lv*30;
    if(b.exp>=need){b.exp-=need;b.lv++;addLog(extBeastName(b)+'修为渐长，升至'+b.lv+'级')}
  });
  e.sect.tasks.forEach(function(t){
    if(t.left>0){
      t.left--;
      if(t.left===0)addLog('宗门任务「'+t.name+'」已办妥，可回宗交差');
    }
  });
  if(e.divine.until&&S.turn>=e.divine.until){
    e.divine.coef=1;e.divine.luck=0;e.divine.name='';e.divine.until=0;
  }
  /* 注：灵石通胀 / 每日杂务 / 排行榜快照 / 道侣好感衰减
     已统一由百川归宗（ext3）的每月结算负责，此处不再重复执行。 */
}

/* ---------------- 视图：百艺 ---------------- */
function extRenderFarm(){
  var e=extEnsure();
  var h='<div class="section-mini">灵田（每月自然生长一月）'+(extFacTian()>1?' · 灵田设施产出+30%':'')+'</div>';
  h+='<div class="sub-list">';
  e.farm.plots.forEach(function(p,i){
    if(!p.seed){
      h+='<div class="sub-item"><div class="si-info"><div class="si-name">第'+(i+1)+'块田 <span class="si-desc">空闲</span></div>'+
         '<div class="si-desc">从下方选灵种播下</div></div></div>';
    }else{
      var ripe=p.grow>=p.need;
      h+='<div class="sub-item"><div class="si-info"><div class="si-name">第'+(i+1)+'块田 · '+p.seed+'</div>'+
         '<div class="si-desc">'+((ripe)?'<b>已成熟，可采收</b>':'生长 '+p.grow+'/'+p.need+' 月')+'</div></div>';
      if(ripe)h+='<button class="si-btn" onclick="cmdGo(\'ext:harvest:'+i+'\')">采收</button>';
      else h+='<button class="si-btn" onclick="cmdGo(\'ext:water:'+i+'\')">浇水(10)</button>';
      h+='</div>';
    }
  });
  h+='</div>';
  h+='<div class="section-mini">灵种</div><div class="sub-list">';
  Object.keys(EXT_SEEDS).forEach(function(k){
    var s=EXT_SEEDS[k];
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+k+'种子</div>'+
       '<div class="si-desc">'+s.desc+' · 产 '+s.out+'</div></div>'+
       '<div class="si-price">'+s.price+'</div><button class="si-btn" onclick="cmdGo(\'ext:sow:'+k+'\')">播种</button></div>';
  });
  h+='</div>';
  var herbs=S.inv.filter(function(x){return ['灵草','朱果','玉髓芝','雪莲'].indexOf(x.name)>=0});
  h+='<div class="si-desc" style="margin-top:6px">园中药材：'+(herbs.length?herbs.map(function(x){return x.name+'×'+x.qty}).join('、'):'无')+'</div>';
  h+='<div class="section-mini">服食灵植</div><div class="sub-list">';
  h+='<div class="sub-item"><div class="si-info"><div class="si-name">服玉髓芝</div><div class="si-desc">修为+30~60</div></div><button class="si-btn" onclick="cmdGo(\'ext:eat:玉髓芝\')">服食</button></div>';
  h+='<div class="sub-item"><div class="si-info"><div class="si-name">服雪莲</div><div class="si-desc">气血回满并+5上限</div></div><button class="si-btn" onclick="cmdGo(\'ext:eat:雪莲\')">服食</button></div>';
  h+='</div>';
  return h;
}

function extRenderCraft(){
  var e=extEnsure();
  var h='<div class="section-mini">炼器造诣：'+e.craft.skill+' 级（成功率 +'+(e.craft.skill*4)+'%）'+(extFacQi()>1?' · 器坊+10%':'')+'</div>';
  h+='<div class="sub-list">';
  Object.keys(EXT_MATS).forEach(function(k){
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+k+' <span class="si-desc">存 '+(e.craft.mats[k]||0)+'</span></div>'+
       '<div class="si-desc">'+EXT_MATS[k].desc+'</div></div><div class="si-price">'+EXT_MATS[k].price+'</div>'+
       '<button class="si-btn" onclick="cmdGo(\'ext:buymat:'+k+'\')">购入</button></div>';
  });
  h+='</div>';
  h+='<div class="section-mini">锻造（造诣越高，出仙品的机会越大）</div><div class="sub-list">';
  EXT_RECIPES.forEach(function(r){
    var needStr=Object.keys(r.need).map(function(k){return k+'×'+r.need[k]}).join(' + ');
    var ok=Object.keys(r.need).every(function(k){return extMat(k)>=r.need[k]});
    var st=[];
    if(r.atk)st.push('攻+'+r.atk[0]+'~'+r.atk[1]);
    if(r.hp)st.push('气血上限+'+r.hp[0]+'~'+r.hp[1]);
    if(r.ll)st.push('灵力上限+'+r.ll[0]+'~'+r.ll[1]);
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+r.name+' <span class="si-desc">'+EXT_SLOT_NAME[r.slot]+'</span></div>'+
       '<div class="si-desc">'+needStr+' · '+st.join('，')+'</div></div><div class="si-price">'+r.cost+'</div>'+
       '<button class="si-btn" '+(ok?'':'disabled')+' onclick="cmdGo(\'ext:forge:'+r.id+'\')">锻造</button></div>';
  });
  h+='</div>';
  h+='<div class="section-mini">身上行头</div><div class="sub-list">';
  ['weapon','armor','treasure'].forEach(function(sl){
    var it=e.craft.equip[sl];
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+EXT_SLOT_NAME[sl]+'：'+(it?it.display:'（空）')+'</div>'+
       '<div class="si-desc">'+(it?('攻'+it.atk+' 气血+'+it.hp+' 灵力+'+it.ll):'未着')+'</div></div>'+
       (it?'<button class="si-btn" onclick="cmdGo(\'ext:unequip:'+sl+'\')">卸下</button>':'')+'</div>';
  });
  h+='</div>';
  if(e.craft.store.length){
    h+='<div class="section-mini">器库</div><div class="sub-list">';
    e.craft.store.forEach(function(it,i){
      h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+it.display+' <span class="si-desc">'+EXT_SLOT_NAME[it.slot]+'</span></div>'+
         '<div class="si-desc">攻'+it.atk+' 气血+'+it.hp+' 灵力+'+it.ll+'</div></div>'+
         '<button class="si-btn" onclick="cmdGo(\'ext:equip:'+i+'\')">装备</button></div>';
    });
    h+='</div>';
  }
  return h;
}

function extRenderBeast(){
  var e=extEnsure();
  var h='<div class="section-mini">驭兽苑（随行上限三只）</div><div class="sub-list">';
  if(!e.beasts.length)h+='<div class="si-desc" style="padding:6px">尚无灵兽相伴。</div>';
  e.beasts.forEach(function(b,i){
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+extBeastName(b)+' Lv.'+b.lv+' <span class="si-desc">'+b.el+'属</span></div>'+
       '<div class="si-desc">成长 '+b.exp+'/'+(b.lv*30)+' · 助战威能 '+Math.round(20+b.lv*8+b.atk*12)+'</div></div>'+
       '<button class="si-btn" onclick="cmdGo(\'ext:feed:'+i+'\')">喂养(灵草)</button>'+
       '<button class="si-btn" onclick="cmdGo(\'ext:release:'+i+'\')">放生</button></div>';
  });
  h+='</div>';
  h+='<div class="section-mini">入山寻兽</div><div class="sub-list"><div class="sub-item"><div class="si-info">'+
     '<div class="si-name">寻觅灵兽</div><div class="si-desc">仙缘 '+S.stats.xianyuan+' · 境界 '+REALMS[S.realm]+'</div></div>'+
     '<div class="si-price">30</div><button class="si-btn" onclick="cmdGo(\'ext:seek\')">出发</button></div></div>';
  return h;
}

function extRenderArr(){
  var e=extEnsure();
  var h='<div class="section-mini">阵道（已参研：'+(e.arr.known.length?e.arr.known.join('、'):'无')+'）</div><div class="sub-list">';
  Object.keys(EXT_ARRAYS).forEach(function(k){
    var a=EXT_ARRAYS[k],known=e.arr.known.indexOf(k)>=0;
    if(!known){
      h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+k+' <span class="si-desc">未参研</span></div>'+
         '<div class="si-desc">'+a.desc+'</div></div><div class="si-price">'+a.cost+'</div>'+
         '<button class="si-btn" onclick="cmdGo(\'ext:study:'+k+'\')">参研</button></div>';
    }else{
      h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+k+' <span class="si-desc">'+a.desc+'</span></div></div>'+
         '<button class="si-btn" onclick="cmdGo(\'ext:setarr:'+k+'\')">'+(e.arr.active===k?'撤阵':'布阵')+'</button></div>';
    }
  });
  h+='</div>';
  h+='<div class="si-desc" style="margin-top:6px">洞府当前阵法：'+(e.arr.active||'无')+'</div>';
  return h;
}

function extRenderFu(){
  var e=extEnsure();
  var h='<div class="section-mini">符道造诣：'+e.fu.skill+' 级</div>';
  h+='<div class="si-desc">画符需符纸（坊市有售）与灵液，符成入袋，战中可祭。</div><div class="sub-list">';
  Object.keys(EXT_FU).forEach(function(k){
    var f=EXT_FU[k];
    var needStr=Object.keys(f.need).map(function(n){return n+'×'+f.need[n]}).join(' + ');
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+k+' <span class="si-desc">存 '+(e.fu.made[k]||0)+'</span></div>'+
       '<div class="si-desc">'+f.desc+' · '+needStr+'</div></div><div class="si-price">'+f.cost+'</div>'+
       '<button class="si-btn" onclick="cmdGo(\'ext:draw:'+k+'\')">画符</button></div>';
  });
  h+='</div>';
  return h;
}

function renderArts(body){
  var e=extEnsure();
  var tabs=[['farm','灵植园'],['craft','炼器坊'],['beast','驭兽苑'],['arr','阵道'],['fu','符箓阁']];
  var h='<div class="choice-list" style="margin-bottom:8px">';
  tabs.forEach(function(t){
    h+='<button class="choice" '+(e.tab===t[0]?'style="color:var(--zijin);font-weight:700"':'')+
       ' onclick="cmdGo(\'ext:tab:'+t[0]+'\')">'+t[1]+'</button>';
  });
  h+='</div><div class="arts-body">';
  if(e.tab==='farm')h+=extRenderFarm();
  else if(e.tab==='craft')h+=extRenderCraft();
  else if(e.tab==='beast')h+=extRenderBeast();
  else if(e.tab==='arr')h+=extRenderArr();
  else h+=extRenderFu();
  h+='</div>';
  body.innerHTML=h;
}

/* ---------------- 视图：天机 ---------------- */
function renderDivine(body){
  var e=extEnsure();
  var h='<div class="section-mini">天机卜卦</div>';
  h+='<div class="sub-list"><div class="sub-item"><div class="si-info"><div class="si-name">'+
     (e.divine.name?('本月卦象：'+e.divine.name):'本月未卜')+'</div><div class="si-desc">'+
     (e.divine.until?('修为×'+e.divine.coef.toFixed(2)+'，仙缘'+e.divine.luck+'，余'+(e.divine.until-S.turn)+'月'):
      '卜一卦知三月吉凶')+'</div></div><div class="si-price">20</div>'+
     '<button class="si-btn" onclick="cmdGo(\'ext:divine\')">卜卦</button></div></div>';
  h+='<div class="si-desc" style="margin-top:6px">每月限卜一卦；大吉事半功倍，大凶易生心魔。</div>';
  body.innerHTML=h;
}

/* ---------------- 动作 ---------------- */
function extSowSeed(k){
  var e=extEnsure(),p=null;
  for(var i=0;i<e.farm.plots.length;i++){if(!e.farm.plots[i].seed){p=e.farm.plots[i];break}}
  if(!p)return toast('四块田都占着，先采收');
  var s=EXT_SEEDS[k];if(!s)return;
  if(S.lingshi<s.price)return toast('灵石不足（需'+s.price+'）');
  S.lingshi-=s.price;
  p.seed=k;p.grow=0;p.need=s.need;
  addLog('播下'+k+'，'+s.need+'月后成熟');
  renderAll();
}
function extHarvest(idx){
  var e=extEnsure(),p=e.farm.plots[idx];
  if(!p||!p.seed||p.grow<p.need)return toast('尚未成熟');
  var s=EXT_SEEDS[p.seed];
  var q=s.qty[0]+Math.floor(Math.random()*(s.qty[1]-s.qty[0]+1));
  q=Math.max(1,Math.round(q*extFacTian()));
  addItem(s.out,q);
  addLog('采收'+p.seed+'，得'+s.out+'×'+q);
  p.seed='';p.grow=0;p.need=0;
  renderAll();
}
function extWater(idx){
  var e=extEnsure(),p=e.farm.plots[idx];
  if(!p||!p.seed)return;
  if(p.grow>=p.need)return toast('已成熟');
  if(S.lingshi<10)return toast('灵石不足');
  S.lingshi-=10;p.grow++;
  if(p.grow>=p.need)addLog(p.seed+'已成熟');
  renderAll();
}
function extEat(name){
  if(!removeItem(name,1))return toast('没有'+name);
  if(name==='玉髓芝'){
    var gain=rnd(30)+30;
    S.xiuwei+=gain;addLog('服食玉髓芝，修为+'+gain);
  }else if(name==='雪莲'){
    S.qixue=S.maxQX;S.maxQX+=5;S.qixue+=5;addLog('服食雪莲，气血充盈，上限+5');
  }else if(name==='朱果'){
    S.qixue=Math.min(S.maxQX,S.qixue+Math.round(S.maxQX*0.3));addLog('服食朱果，气血回复');
  }else{
    S.lingshi+=10;addLog('服食'+name);
  }
  renderAll();
}
function extBuyMat(k){
  var m=EXT_MATS[k];if(!m)return;
  if(S.lingshi<m.price)return toast('灵石不足（需'+m.price+'）');
  S.lingshi-=m.price;extAddMat(k,1);
  addLog('购入'+k);
  renderAll();
}
function extForge(id){
  var e=extEnsure(),r=null;
  EXT_RECIPES.forEach(function(x){if(x.id===id)r=x});
  if(!r)return;
  var miss=Object.keys(r.need).filter(function(k){return extMat(k)<r.need[k]});
  if(miss.length)return toast('材料不足：'+miss.join('、'));
  if(S.lingshi<r.cost)return toast('灵石不足');
  Object.keys(r.need).forEach(function(k){extUseMat(k,r.need[k])});
  S.lingshi-=r.cost;
  var rate=clamp(45+e.craft.skill*4+S.stats.shenshi*1.5+(extFacQi()>1?10:0),10,95);
  if(!chance(rate)){
    e.craft.skill++;
    addLog('锻造'+r.name+'失败，炉火散尽，造诣+1');
    return renderAll();
  }
  e.craft.skill++;
  var qi=0,qr=Math.random()*100+e.craft.skill*2;
  if(qr>92)qi=3;else if(qr>70)qi=2;else if(qr>40)qi=1;
  var m=EXT_QMUL[qi],roll=function(a){return a?Math.round((a[0]+Math.floor(Math.random()*(a[1]-a[0]+1)))*m):0};
  var it={slot:r.slot,base:r.name,quality:qi,atk:roll(r.atk),hp:roll(r.hp),ll:roll(r.ll),
          display:EXT_QUALITY[qi]+r.name};
  e.craft.store.push(it);
  addLog('锻造成功：'+it.display);
  toast('锻造成功：'+it.display);
  renderAll();
}
function extApplyEquip(it){
  if(it.atk)S.weaponAtk+=it.atk;
  if(it.hp){S.maxQX+=it.hp;S.qixue+=it.hp}
  if(it.ll){S.maxLL+=it.ll;S.lingli+=it.ll}
}
function extRemoveEquip(it){
  if(it.atk)S.weaponAtk=Math.max(0,S.weaponAtk-it.atk);
  if(it.hp){S.maxQX=Math.max(10,S.maxQX-it.hp);S.qixue=Math.min(S.qixue,S.maxQX)}
  if(it.ll){S.maxLL=Math.max(10,S.maxLL-it.ll);S.lingli=Math.min(S.lingli,S.maxLL)}
}
function extEquip(i){
  var e=extEnsure(),it=e.craft.store[i];
  if(!it)return;
  var cur=e.craft.equip[it.slot];
  if(cur){extRemoveEquip(cur);e.craft.store.push(cur)}
  e.craft.store.splice(i,1);
  extApplyEquip(it);e.craft.equip[it.slot]=it;
  addLog('装备'+it.display);
  renderAll();
}
function extUnequip(slot){
  var e=extEnsure(),it=e.craft.equip[slot];
  if(!it)return;
  extRemoveEquip(it);e.craft.equip[slot]=null;e.craft.store.push(it);
  addLog('卸下'+it.display);
  renderAll();
}
function extSeek(){
  var e=extEnsure();
  if(e.beasts.length>=3)return toast('随行最多三只');
  if(S.lingshi<30)return toast('灵石不足（需30）');
  S.lingshi-=30;
  var rate=clamp(30+S.stats.xianyuan*3+S.realm*4,10,90);
  if(!chance(rate)){addLog('入山一日，未见灵兽踪迹');return renderAll()}
  var k=pick(EXT_BEAST_KINDS);
  e.beasts.push({name:k.name,el:k.el,atk:k.atk,lv:1,exp:0});
  addLog('捕获灵兽'+k.name+'！');
  toast('捕获'+k.name);
  renderAll();
}
function extFeed(i){
  var e=extEnsure(),b=e.beasts[i];
  if(!b)return;
  if(!removeItem('灵草',1))return toast('没有灵草可用');
  b.exp+=12;
  var need=b.lv*30;
  if(b.exp>=need&&b.lv<12){b.exp-=need;b.lv++;addLog(extBeastName(b)+'升至'+b.lv+'级')}
  else if(b.lv>=12)b.exp=0;
  renderAll();
}
function extRelease(i){
  var e=extEnsure(),b=e.beasts[i];
  if(!b)return;
  e.beasts.splice(i,1);
  addLog('放生'+extBeastName(b));
  renderAll();
}
function extStudy(k){
  var a=EXT_ARRAYS[k];if(!a)return;
  if(S.lingshi<a.cost)return toast('灵石不足（需'+a.cost+'）');
  S.lingshi-=a.cost;
  if(!chance(clamp(40+S.stats.shenshi*4+S.stats.wuxing*2,10,95))){
    addLog('参研'+k+'不得其门，灵石白费');
    return renderAll();
  }
  extEnsure().arr.known.push(k);
  addLog('参研成功：'+k);
  toast('参研成功：'+k);
  renderAll();
}
function extSetArr(k){
  var e=extEnsure();
  if(e.arr.known.indexOf(k)<0)return toast('尚未参研');
  e.arr.active=(e.arr.active===k)?'':k;
  addLog(e.arr.active?('洞府布下'+k):('撤去'+k));
  renderAll();
}
function extDraw(k){
  var e=extEnsure(),f=EXT_FU[k];if(!f)return;
  var miss=Object.keys(f.need).filter(function(n){return hasItem(n)<f.need[n]});
  if(miss.length)return toast('缺料：'+miss.join('、'));
  if(S.lingshi<f.cost)return toast('灵石不足');
  Object.keys(f.need).forEach(function(n){removeItem(n,f.need[n])});
  S.lingshi-=f.cost;
  if(!chance(clamp(45+e.fu.skill*5+S.stats.shenshi*2,10,95))){
    e.fu.skill++;addLog('画'+k+'走笔失手，符纸作废');
    return renderAll();
  }
  e.fu.skill++;
  e.fu.made[k]=(e.fu.made[k]||0)+1;
  addLog('画成'+k+'一张');
  renderAll();
}
function extDivine(){
  var e=extEnsure();
  if(e.divine.turn===S.turn)return toast('本月已卜过');
  if(S.lingshi<20)return toast('灵石不足（需20）');
  S.lingshi-=20;e.divine.turn=S.turn;
  var r=Math.random()*100,coef=1,luck=0,name='平卦';
  if(r<15){coef=1.30;luck=30;name='大吉'}
  else if(r<45){coef=1.15;luck=15;name='吉卦'}
  else if(r<75){coef=1.00;luck=0;name='平卦'}
  else if(r<95){coef=0.90;luck=-10;name='凶卦';S.status.xinmo=(S.status.xinmo||0)+1}
  else{coef=0.80;luck=-20;name='大凶';S.status.xinmo=(S.status.xinmo||0)+2}
  e.divine.coef=coef;e.divine.luck=luck;e.divine.name=name;e.divine.until=S.turn+3;
  addLog('卜得'+name+'，未来三月修行×'+coef.toFixed(2));
  toast('卜得'+name);
  renderAll();
}
function extNewTask(){
  var e=extEnsure();
  if(!S.sect)return toast('尚未入宗');
  if(e.sect.tasks.length>=2)return toast('手上的活先干完');
  var t=pick(EXT_TASK_POOL);
  e.sect.tasks.push({name:t.name,left:t.months,months:t.months,
    rw:{contrib:10+t.d*10,lingshi:50+t.d*80,rep:2+t.d*3}});
  addLog('领受宗门任务：'+t.name);
  renderAll();
}
function extTask(i){
  var e=extEnsure(),t=e.sect.tasks[i];
  if(!t)return;
  if(t.left>0)return toast('还需'+t.left+'月');
  S.sect.contribution=(S.sect.contribution||0)+t.rw.contrib;
  S.lingshi+=t.rw.lingshi;S.rep+=t.rw.rep;
  addLog('交付「'+t.name+'」：贡献+'+t.rw.contrib+'，灵石+'+t.rw.lingshi);
  e.sect.tasks.splice(i,1);e.sect.done++;
  renderAll();
}

/* ---------------- 战斗扩展 ---------------- */
function extBattle(a){
  var b=S.battle;if(!b)return;
  var e=extEnsure();
  if(a==='beast'){
    var best=extBestBeast();
    if(!best)return toast('没有灵兽');
    if(S.lingli<10)return toast('灵力不足（需10）');
    S.lingli-=10;
    var base=Math.round((20+best.lv*8+best.atk*12)*(1+(S.wushu.shou||0)*0.05));
    var dmg=playerDamage(base);
    b.e.hp-=dmg;
    b.log.push(extBeastName(best)+'扑出，造成 '+dmg+' 伤害');
    if(b.e.hp<=0){winBattle();return}
    enemyTurn();renderAll();return;
  }
  if(a==='fu'){
    var k=extFuFirst();
    if(!k)return toast('符箓袋已空');
    e.fu.made[k]--;
    if(e.fu.made[k]<=0)delete e.fu.made[k];
    var f=EXT_FU[k];
    if(f.kind==='atk'){
      var d2=playerDamage(70+e.fu.skill*12);
      b.e.hp-=d2;b.log.push('祭出'+k+'，烈焰灼敌 '+d2);
      if(b.e.hp<=0){winBattle();return}
      enemyTurn();
    }else if(f.kind==='heal'){
      var heal=Math.round(S.maxQX*0.3);
      S.qixue=Math.min(S.maxQX,S.qixue+heal);
      b.log.push('捏碎'+k+'，气血回复 '+heal);
      enemyTurn();
    }else if(f.kind==='stun'){
      b.extStun=1;b.log.push('镇魂符出，敌手神魂摇荡');
      enemyTurn();
    }else{
      b.log.push('疾行符燃起，身形如电');
      S.battle=null;monthlyJian();
      backToStory('你借疾行符之力抽身遁走。');
    }
    renderAll();return;
  }
  if(a==='array'){
    var act=e.arr.active;
    if(!act)return toast('洞府未布阵');
    if(b.extArr)return toast('阵已开');
    if(S.lingli<40)return toast('灵力不足（需40）');
    S.lingli-=40;b.extArr=act;
    b.log.push('你踏罡步斗，'+act+'轰然展开');
    renderAll();return;
  }
}

/* ---------------- 指令分发 ---------------- */
function extDispatch(a){
  extEnsure();
  var p=a.split(':'),k=p[0],v=p[1];
  if(k==='tab'){S.ext.tab=v||'farm';return renderAll()}
  if(k==='sow')return extSowSeed(v);
  if(k==='water')return extWater(parseInt(v,10));
  if(k==='harvest')return extHarvest(parseInt(v,10));
  if(k==='eat')return extEat(v);
  if(k==='buymat')return extBuyMat(v);
  if(k==='forge')return extForge(v);
  if(k==='equip')return extEquip(parseInt(v,10));
  if(k==='unequip')return extUnequip(v);
  if(k==='seek')return extSeek();
  if(k==='feed')return extFeed(parseInt(v,10));
  if(k==='release')return extRelease(parseInt(v,10));
  if(k==='study')return extStudy(v);
  if(k==='setarr')return extSetArr(v);
  if(k==='draw')return extDraw(v);
  if(k==='divine')return extDivine();
  if(k==='newtask')return extNewTask();
  if(k==='task')return extTask(parseInt(v,10));
  toast('未知的百艺指令');
}

/* ---------------- 包装原函数 ---------------- */
(function(){
  var _cmdGo=cmdGo;
  cmdGo=function(go){
    if(typeof go==='string'&&go.indexOf('ext:')===0)return extDispatch(go.slice(4));
    return _cmdGo(go);
  };

  var _renderCmds=renderCmds;
  renderCmds=function(){
    _renderCmds();
    if(S.dead)return;
    if(S.battle||S.dujie||S.curEvent||S.flags.captive)return;
    var g=document.getElementById('cmdGrid');
    if(!g||!g.innerHTML)return;
    g.innerHTML+='<button class="cmd tech" onclick="cmdGo(\'view:arts\')">百艺</button>'+
                 '<button class="cmd tech" onclick="cmdGo(\'view:divine\')">天机</button>';
  };

  var _renderSubView=renderSubView;
  renderSubView=function(panel,title,body,v){
    if(v==='arts'){
      panel.classList.add('qingyu');title.textContent='百艺';
      renderArts(body);
      body.innerHTML+='<div class="back-row"><button class="btn-back" onclick="cmdGo(\'back\')">返回主界面</button></div>';
      return;
    }
    if(v==='divine'){
      panel.classList.add('zijin');title.textContent='天机';
      renderDivine(body);
      body.innerHTML+='<div class="back-row"><button class="btn-back" onclick="cmdGo(\'back\')">返回主界面</button></div>';
      return;
    }
    return _renderSubView(panel,title,body,v);
  };

  var _renderSect=renderSect;
  renderSect=function(body){
    _renderSect(body);
    body.innerHTML+=extTaskHtml();
  };

  var _advanceMonth=advanceMonth;
  advanceMonth=function(){
    var r=_advanceMonth();
    if(r===false||S.dead)return r;
    extEnsure();
    extTickMonth();
    return r;
  };

  var _normalizeState=normalizeState;
  normalizeState=function(d){
    var s=_normalizeState(d);
    extEnsure(s);
    return s;
  };

  var _enterGame=enterGame;
  enterGame=function(){
    extEnsure();
    return _enterGame.apply(this,arguments);
  };

  var _renderBattle=renderBattle;
  renderBattle=function(body){
    _renderBattle(body);
    var e=extEnsure(),h='';
    var best=extBestBeast();
    if(best)h+='<button class="cmd" onclick="extBattle(\'beast\')">灵兽·'+extBeastName(best)+'</button>';
    if(extFuTotal()>0)h+='<button class="cmd" onclick="extBattle(\'fu\')">符箓('+extFuTotal()+')</button>';
    if(e.arr.active&&S.battle&&!S.battle.extArr)h+='<button class="cmd sys" onclick="extBattle(\'array\')">开阵(-40灵)</button>';
    if(h)body.innerHTML+='<div class="battle-cmds">'+h+'</div>';
  };

  var _enemyTurn=enemyTurn;
  enemyTurn=function(extra){
    var b=S.battle;if(!b)return _enemyTurn(extra);
    if(b.extStun>0){
      b.extStun--;
      b.log.push('敌手神魂未定，未能出手');
      return;
    }
    var before=S.qixue;
    _enemyTurn(extra);
    if(!S.battle||S.battle!==b)return;
    if(b.extArr==='玄龟阵'){
      var lost=Math.max(0,before-S.qixue);
      if(lost>0)S.qixue=Math.min(S.maxQX,S.qixue+Math.round(lost*0.25));
    }
  };

  var _playerDamage=playerDamage;
  playerDamage=function(base,method){
    var v=_playerDamage(base,method);
    if(S.battle&&S.battle.extArr==='烈焰阵')v=Math.round(v*1.3);
    return v;
  };

  var _calcCoef=calcCoef;
  calcCoef=function(){
    var v=_calcCoef(),e=extEnsure();
    if(e.arr.active==='聚灵阵')v*=1.25;
    if(e.divine.coef&&e.divine.coef!==1)v*=e.divine.coef;
    return v;
  };

  var _winBattle=winBattle;
  winBattle=function(){
    _winBattle();
    if(chance(35)){
      var pool=Object.keys(EXT_MATS);
      var m=pick(pool);
      extAddMat(m,1);
      addLog('从敌手身上搜出'+m);
      renderAll();
    }
  };

  var _marketItems=marketItems;
  marketItems=function(){
    var list=_marketItems();
    list.push({id:'fu_paper',name:'符纸',desc:'画符用纸',price:25,type:'mat',stock:20});
    list.forEach(function(it){
      it.stock=S.shopStock[it.id]!=null?S.shopStock[it.id]:(it.stock!=null?it.stock:5);
    });
    return list;
  };
})();

/* ---------------- 洞府/帮助 的百艺入口 ---------------- */
(function(){
  var _renderDongfu=renderDongfu;
  renderDongfu=function(body){
    _renderDongfu(body);
    var e=extEnsure();
    var growing=e.farm.plots.filter(function(p){return p.seed}).length;
    var h='<div class="section-mini">洞府百艺</div><div class="sub-list">';
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">阵法</div><div class="si-desc">当前：'+(e.arr.active||'未布阵')+'</div></div>'+
       '<button class="si-btn" onclick="cmdGo(\'view:arts\')">开设</button></div>';
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">灵田</div><div class="si-desc">在种 '+growing+'/4 块</div></div>'+
       '<button class="si-btn" onclick="cmdGo(\'ext:tab:farm\');cmdGo(\'view:arts\')">打理</button></div>';
    h+='</div>';
    body.innerHTML+=h;
  };

  var _renderHelp=renderHelp;
  renderHelp=function(body){
    _renderHelp(body);
    body.innerHTML+='<div class="section-mini">百艺五道（新增）</div>'+
      '<div class="si-desc">'+
      '灵植园：播下灵种，每月长一月，成熟采收得药材；灵田设施可增产。<br>'+
      '炼器坊：玄铁/妖骨/寒玉/星尘（坊市可买、战利缴获）锻成兵刃护甲法宝，分凡灵宝仙四品，可换装。<br>'+
      '驭兽苑：入山寻兽，喂养灵草成长，战斗中以灵兽助战。<br>'+
      '阵道：参研阵图，聚灵阵增修炼、玄龟阵减伤、烈焰阵增伤、迷踪阵助遁走；战斗中可耗灵力开阵。<br>'+
      '符箓阁：以符纸灵液画符，战中祭出攻敌、回气、脱身、定魂。<br>'+
      '天机：每月一卦，吉则修行顺遂，凶则易生心魔。<br>'+
      '宗门任务：在宗门页领受，按月推进，回宗交差换贡献与灵石。</div>';
  };
})();



/* ========== v1.4 ========== */
/* =====================================================================
   v1.4 扩展包「玄机」 —— 丹房 / 拍卖行 / 秘境洞天 / 傀儡术
   状态挂在 S.ext2，可与旧档兼容；通过包装原函数接入，不改原逻辑。
   ===================================================================== */

var E2_DAN=[
  {id:'juyuan',  name:'聚元丹', need:{'灵草':2},                      cost:30,  d:'回气血三成、灵力三成'},
  {id:'huichun', name:'回春丹', need:{'灵草':3,'朱果':1},              cost:60,  d:'回气血六成，内伤-2'},
  {id:'qingxin', name:'清心丹', need:{'灵草':4,'灵液':1},              cost:80,  d:'丹毒-3，心魔-1'},
  {id:'pozhan',  name:'破障丹', need:{'玉髓芝':1,'灵液':2},            cost:120, d:'修为增一大截'},
  {id:'xuepo',   name:'雪魄丹', need:{'雪莲':1,'灵液':2},              cost:200, d:'气血上限永久+15'},
  {id:'tianyuan',name:'天元丹', need:{'雪莲':1,'玉髓芝':1,'灵液':3},   cost:400, d:'下次突破成功率+8%'},
  {id:'hunyan',  name:'还魂丹', need:{'雪莲':2,'玉髓芝':1,'灵液':4},    cost:800, d:'气血灵力全满，移除负面，下月免死一次'},
  {id:'longxian',name:'龙涎丹', need:{'龙涎果':1,'玉髓芝':2,'灵液':3},   cost:1500, d:'修为大幅提升，下月修炼双倍'},
  {id:'jiuzhuan',name:'九转还魂丹', need:{'龙涎果':2,'雪莲':2,'灵液':5}, cost:3000, d:'全属性永久+2，丹毒清零'},
  {id:'foxin',   name:'佛心莲', need:{'雪莲':1,'灵液':3},               cost:500, d:'丹毒-8，悟性永久+1'},
  {id:'xuantie', name:'玄铁丹', need:{'妖骨':2,'玄铁':1,'灵液':2},     cost:600, d:'气血上限永久+30'},
  {id:'bingxin', name:'冰心莲', need:{'雪莲':1,'灵液':2,'寒玉':1},     cost:700, d:'丹毒-5，冰系威力+20%'},
  {id:'xuanhuang',name:'玄黄丹', need:{'玉髓芝':2,'灵液':4},            cost:900, d:'下次突破失败不扣丹毒'},
];
var E2_FIRE=['文火','常火','武火'];
var E2_FIRE_RATE=[10,0,-15];

var E2_AUC_POOL=[
  {t:'mat',  k:'玄铁',      base:80,   n:'玄铁一块'},
  {t:'mat',  k:'妖骨',      base:120,  n:'妖骨一节'},
  {t:'mat',  k:'寒玉',      base:180,  n:'寒玉一方'},
  {t:'mat',  k:'星尘',      base:620,  n:'一缕星尘'},
  {t:'item', k:'灵液',      base:70,   n:'灵液一瓶'},
  {t:'item', k:'符纸',      base:20,   n:'符纸一叠'},
  {t:'item', k:'天材地宝',  base:700,  n:'天材地宝一件'},
  {t:'item', k:'灵珠',      base:1900, n:'灵珠一颗'},
  {t:'gongfa',k:'玄',       base:300,  n:'玄阶功法残卷'},
  {t:'gongfa',k:'地',       base:950,  n:'地阶功法残卷'},
  {t:'skill',k:'',          base:420,  n:'丹道手札（丹术+1）'},
  {t:'ruin', k:'',          base:260,  n:'秘境残图（秘境灵石-30%）'},
  {t:'mat',  k:'龙涎果',    base:900,  n:'龙涎果一颗'},
  {t:'mat',  k:'九转草',    base:750,  n:'九转还魂草'},
  {t:'item', k:'凤羽',      base:1400, n:'凤凰遗羽'},
  {t:'gongfa',k:'天',       base:2200, n:'天阶功法残卷'},
  {t:'skill',k:'',          base:1800, n:'炼器秘本（炼器+1）'},
  {t:'item', k:'上品灵石',  base:3000, n:'一块上品灵石'},
];

var E2_PUP=[
  {id:'mu',  name:'木傀',  need:{'妖骨':1,'玄铁':1},       cost:200,  atk:0.6, d:'粗制机关，能战能役'},
  {id:'tie', name:'铁傀',  need:{'玄铁':3,'寒玉':1},       cost:800,  atk:1.0, d:'玄铁铸身，抗打耐战'},
  {id:'ling',name:'灵傀',  need:{'星尘':1,'寒玉':2},       cost:2500, atk:1.5, d:'入星尘为魂，有灵性'},
  {id:'xuan',name:'玄傀',  need:{'龙涎果':1,'玄铁':5,'寒玉':2}, cost:5000, atk:2.2, d:'玄铁龙涎铸身，战力惊人'},
  {id:'wang',name:'灵傀王', need:{'九转草':2,'星尘':3,'凤羽':1}, cost:8000, atk:3.0, d:'九转与星尘为核，傀儡之王'},
  {id:'xian',name:'仙傀',  need:{'龙涎果':3,'九转草':2,'凤羽':2,'灵珠':1}, cost:15000, atk:4.5, d:'传说中的仙傀，天人之威'},
];

function e2Blank(){
  return {
    dan:{skill:0,du:0,fire:1},
    auc:{turn:-1,lots:[]},
    ruin:{floor:0,active:false,best:0,clear:0,disc:false},
    pup:{list:[],skill:0},
    tab:'dan'
  };
}
function e2Ensure(o){
  var t=(o===undefined||o===null)?(typeof S!=='undefined'?S:null):o;
  if(!t)return e2Blank();
  if(!t.ext2||typeof t.ext2!=='object')t.ext2=e2Blank();
  var d=e2Blank(),e=t.ext2;
  if(!e.dan)e.dan=d.dan;
  if(e.dan.skill==null)e.dan.skill=0;
  if(e.dan.du==null)e.dan.du=0;
  if(e.dan.fire==null)e.dan.fire=1;
  if(!e.auc)e.auc=d.auc;
  if(!e.auc.lots)e.auc.lots=[];
  if(e.auc.turn==null)e.auc.turn=-1;
  if(!e.ruin)e.ruin=d.ruin;
  if(e.ruin.floor==null)e.ruin.floor=0;
  if(e.ruin.best==null)e.ruin.best=0;
  if(!e.pup)e.pup=d.pup;
  if(!e.pup.list)e.pup.list=[];
  if(e.pup.skill==null)e.pup.skill=0;
  if(!e.tab)e.tab='dan';
  return e;
}
function e2DanRate(){
  var e=e2Ensure();
  var fac=(S.dongfu&&S.dongfu.fac&&S.dongfu.fac.danfang)?10:0;
  return clamp(45+e.dan.skill*5+S.stats.wuxing*2-E2_FIRE_RATE[e.dan.fire]*-1+e.dan.du*-2+fac,8,95);
}

/* ---------------- 丹房 ---------------- */
function e2RenderDan(){
  var e=e2Ensure();
  var h='<div class="section-mini">丹道造诣 '+e.dan.skill+' 级 · 丹毒 '+e.dan.du+
        ' · 成丹率约 '+Math.round(e2DanRate())+'%'+(S.dongfu&&S.dongfu.fac&&S.dongfu.fac.danfang?'（丹房+10%）':'')+'</div>';
  var fireH='<div class="choice-list" style="display:flex;gap:8px;margin-bottom:8px">';
  E2_FIRE.forEach(function(f,i){
    fireH+='<button class="choice" style="flex:1;text-align:center;padding:7px 4px;'+
      (e.dan.fire===i?'color:var(--zijin);font-weight:700;border-color:var(--zijin)':'')+
      '" onclick="cmdGo(\'ext2:fire:'+i+'\')">'+f+'</button>';
  });
  h+=fireH+'</div>';
  h+='<div class="si-desc">文火稳、成丹率高；武火猛，有机会一次出两枚。丹毒越高修炼越滞。</div>';
  h+='<div class="sub-list">';
  E2_DAN.forEach(function(r){
    var needStr=Object.keys(r.need).map(function(k){return k+'×'+r.need[k]}).join(' + ');
    var lack=Object.keys(r.need).filter(function(k){return hasItem(k)<r.need[k]});
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+r.name+' <span class="si-desc">存 '+hasItem(r.name)+'</span></div>'+
       '<div class="si-desc">'+r.d+' · '+needStr+'</div></div><div class="si-price">'+r.cost+'</div>'+
       '<button class="si-btn" '+(lack.length?'disabled':'')+' onclick="cmdGo(\'ext2:dan:'+r.id+'\')">炼制</button></div>';
  });
  h+='</div>';
  h+='<div class="si-desc" style="margin-top:6px">药材来源：灵植园（灵草/朱果/玉髓芝/雪莲）、坊市（灵液）。服丹会增加丹毒，清心丹可解。</div>';
  if(e.dan.du>=12)h+='<div class="si-desc" style="color:var(--zhusha)">丹毒缠身（'+e.dan.du+'），修炼效率已受损，且每月可能生内伤。</div>';
  return h;
}
function e2SetFire(i){var e=e2Ensure();e.dan.fire=clamp(i,0,2);renderAll()}
function e2Cook(id){
  var e=e2Ensure(),r=null;
  E2_DAN.forEach(function(x){if(x.id===id)r=x});
  if(!r)return;
  var lack=Object.keys(r.need).filter(function(k){return hasItem(k)<r.need[k]});
  if(lack.length)return toast('缺料：'+lack.join('、'));
  if(S.lingshi<r.cost)return toast('灵石不足（需'+r.cost+'）');
  Object.keys(r.need).forEach(function(k){removeItem(k,r.need[k])});
  S.lingshi-=r.cost;
  var rate=e2DanRate();
  if(!chance(rate)){
    e.dan.skill++;addLog('炼'+r.name+'时火候失手，一炉药气散尽');
    return renderAll();
  }
  var n=1;
  if(e.dan.fire===2&&chance(35))n=2;
  addItem(r.name,n,'','pill');
  e.dan.skill++;
  addLog('炼成'+r.name+'×'+n+'，丹道造诣+1');
  toast('炼成'+r.name+(n>1?'×2':''));
  renderAll();
}

/* ---------------- 拍卖行 ---------------- */
function e2AucRefresh(){
  var e=e2Ensure();
  e.auc.turn=S.turn;e.auc.lots=[];
  var pool=E2_AUC_POOL.slice();
  for(var i=0;i<3;i++){
    var idx=Math.floor(Math.random()*pool.length),it=pool.splice(idx,1)[0];
    var price=Math.round(it.base*(0.8+Math.random()*0.7));
    e.auc.lots.push({i:E2_AUC_POOL.indexOf(it),price:price,gone:false,name:it.n});
  }
}
function e2RenderAuc(){
  var e=e2Ensure();
  var here=(S.location||'').indexOf('坊市')>=0||(S.location||'').indexOf('天阙')>=0;
  var h='<div class="section-mini">天机拍卖行（每月一换）</div>';
  if(!here)return h+'<div class="si-desc">拍卖行只在 天阙·天机坊市 开槌，你当前在「'+S.location+'」。</div>';
  if(e.auc.turn!==S.turn||!e.auc.lots.length)e2AucRefresh();
  h+='<div class="si-desc">出价按当前价的 125% 成交；坊市人多，约两成会被人横插一杠。</div><div class="sub-list">';
  e.auc.lots.forEach(function(lot,i){
    var it=E2_AUC_POOL[lot.i];
    var now=Math.round(lot.price*1.25);
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+it.n+(lot.gone?' <span class="si-desc">已拍出</span>':'')+'</div>'+
       '<div class="si-desc">当前叫价 '+lot.price+' 灵石，你出价需 '+now+'</div></div>'+
       (lot.gone?'':'<div class="si-price">'+now+'</div><button class="si-btn" onclick="cmdGo(\'ext2:bid:'+i+'\')">出价</button>')+'</div>';
  });
  h+='</div>';
  h+='<div class="si-desc" style="margin-top:6px">灵石：'+S.lingshi+'　（本月剩余拍品 '+e.auc.lots.filter(function(x){return !x.gone}).length+' 件）</div>';
  return h;
}
function e2Bid(i){
  var e=e2Ensure(),lot=e.auc.lots[i];
  if(!lot)return;
  if(lot.gone)return toast('此物已拍出，下月再来');
  var it=E2_AUC_POOL[lot.i],now=Math.round(lot.price*1.25);
  if(S.lingshi<now)return toast('灵石不足（需'+now+'）');
  S.lingshi-=now;lot.gone=true;
  if(chance(20)){
    S.lingshi+=Math.round(now*0.85);
    addLog('拍'+it.n+'时被人横插一杠，只退回'+Math.round(now*0.85)+'灵石');
    toast('被人抢先，退回八成五灵石');
    return renderAll();
  }
  if(it.t==='mat')extAddMat(it.k,1);
  else if(it.t==='item')addItem(it.k,1);
  else if(it.t==='gongfa')addGongfa({name:gongfaName(it.k),rank:it.k});
  else if(it.t==='skill'){e.dan.skill++;addLog('参读丹道手札，丹术+1')}
  else if(it.t==='ruin'){e.ruin.disc=true;addLog('得秘境残图，秘境开销减三成')}
  addLog('拍得'+it.n);
  toast('拍得'+it.n);
  renderAll();
}

/* ---------------- 秘境洞天 ---------------- */
function e2RuinCost(){var e=e2Ensure();return Math.round(100*(e.ruin.disc?0.7:1))}
function e2RenderRuin(){
  var e=e2Ensure();
  var h='<div class="section-mini">秘境洞天（最深抵达 第'+e.ruin.best+' 层 · 通关 '+e.ruin.clear+' 次）</div>';
  if(!e.ruin.active){
    h+='<div class="si-desc">洞天九曲，层层设伏。每层可选打坐、探宝或迎战，越深所得越厚；随时可退出，收获随身。</div><div class="sub-list">';
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">踏入秘境</div><div class="si-desc">门票 '+e2RuinCost()+' 灵石'+
        (e.ruin.disc?'（残图减三成）':'')+'，入内自第一层起</div></div>'+
        '<div class="si-price">'+e2RuinCost()+'</div><button class="si-btn" onclick="cmdGo(\'ext2:ruinent\')">进入</button></div>';
    h+='</div>';
    return h;
  }
  var f=e.ruin.floor;
  h+='<div class="si-desc" style="color:var(--zijin)">当前第 '+f+' 层，'+(f>=6?'洞天深处，大妖气息近在咫尺':'再进一步便是更深')+'。</div><div class="sub-list">';
  h+='<div class="sub-item"><div class="si-info"><div class="si-name">打坐调息</div><div class="si-desc">回气血灵力三成，安全上一层</div></div><button class="si-btn" onclick="cmdGo(\'ext2:ruin:rest\')">打坐</button></div>';
  h+='<div class="sub-item"><div class="si-info"><div class="si-name">搜检宝库</div><div class="si-desc">得灵石与材料，但可能触动禁制</div></div><button class="si-btn" onclick="cmdGo(\'ext2:ruin:loot\')">探宝</button></div>';
  h+='<div class="sub-item"><div class="si-info"><div class="si-name">强行破关</div><div class="si-desc">遭遇守关妖物，胜则直入下层</div></div><button class="si-btn sell" onclick="cmdGo(\'ext2:ruin:fight\')">迎战</button></div>';
  h+='</div><div class="back-row"><button class="btn-back" onclick="cmdGo(\'ext2:ruin:out\')">就此退出（保留收获）</button></div>';
  return h;
}
function e2RuinEnter(){
  var e=e2Ensure(),c=e2RuinCost();
  if(S.lingshi<c)return toast('灵石不足（需'+c+'）');
  S.lingshi-=c;e.ruin.active=true;e.ruin.floor=1;
  addLog('踏入秘境洞天');
  renderAll();
}
function e2RuinStep(kind){
  var e=e2Ensure();
  if(!e.ruin.active)return toast('未在秘境中');
  var f=e.ruin.floor;
  if(kind==='out'){
    e.ruin.active=false;e.ruin.floor=0;
    addLog('退出秘境，带回所得');
    return renderAll();
  }
  if(kind==='rest'){
    S.qixue=Math.min(S.maxQX,S.qixue+Math.round(S.maxQX*0.3));
    S.lingli=Math.min(S.maxLL,S.lingli+Math.round(S.maxLL*0.3));
    e.ruin.floor++;
    addLog('第'+f+'层打坐调息，气息稍复');
  }else if(kind==='loot'){
    if(chance(62)){
      var g=60*f+rnd(60);
      S.lingshi+=g;
      if(chance(35)){var mats=Object.keys(EXT_MATS);var m=pick(mats);extAddMat(m,1);addLog('第'+f+'层搜得'+m+'与'+g+'灵石')}
      else addLog('第'+f+'层搜得灵石'+g);
    }else{
      S.qixue-=Math.round(S.maxQX*0.15);
      addLog('第'+f+'层触动禁制，气血受创');
      if(S.qixue<=0){die('battle');return renderAll()}
    }
    e.ruin.floor++;
  }else if(kind==='fight'){
    var b=makeBattle('mijing');
    if(f>=6){
      b.e.maxHP=Math.round(b.e.maxHP*1.8);b.e.hp=b.e.maxHP;b.e.atk=Math.round(b.e.atk*1.3);
      b.e.name='洞天守关·'+b.e.name;
      b.log.push('守关大妖现身，气机压得人喘不过气');
    }
    b.e2ruin=true;
    S.battle=b;
    renderAll();return;
  }
  if(e.ruin.best<e.ruin.floor)e.ruin.best=e.ruin.floor;
  if(e.ruin.floor>6){
    e.ruin.active=false;e.ruin.floor=0;e.ruin.clear++;
    extAddMat('星尘',1);S.rep+=25;S.achieve.push('洞天通玄');
    addLog('洞天九曲已尽，通关而出：星尘+1，声望+25');
  }
  renderAll();
}

/* ---------------- 傀儡术 ---------------- */
function e2PupName(p){return p.name+(p.lv>1?'·'+p.lv+'阶':'')}
function e2RenderPup(){
  var e=e2Ensure();
  var h='<div class="section-mini">傀儡术造诣 '+e.pup.skill+' 级（可造 '+e.pup.list.length+'/3 具）</div><div class="sub-list">';
  if(!e.pup.list.length)h+='<div class="si-desc" style="padding:6px">尚无傀儡。</div>';
  e.pup.list.forEach(function(p,i){
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+e2PupName(p)+'</div>'+
       '<div class="si-desc">耐久 '+p.hp+'/'+p.maxHp+' · 战力 '+Math.round((30+p.lv*8)*p.atk)+
       (p.hp<=0?' · <span style="color:var(--zhusha)">已损毁</span>':'')+'</div></div>'+
       '<button class="si-btn" onclick="cmdGo(\'ext2:fix:'+i+'\')">修复</button>'+
       '<button class="si-btn sell" onclick="cmdGo(\'ext2:scrap:'+i+'\')">拆解</button></div>';
  });
  h+='</div>';
  h+='<div class="section-mini">铸造傀儡（玄铁/妖骨/寒玉/星尘 见炼器坊）</div><div class="sub-list">';
  E2_PUP.forEach(function(r){
    var needStr=Object.keys(r.need).map(function(k){return k+'×'+r.need[k]}).join(' + ');
    var ok=Object.keys(r.need).every(function(k){return extMat(k)>=r.need[k]});
    h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+r.name+' <span class="si-desc">'+r.d+'</span></div>'+
       '<div class="si-desc">'+needStr+'</div></div><div class="si-price">'+r.cost+'</div>'+
       '<button class="si-btn" '+(ok&&e.pup.list.length<3?'':'disabled')+' onclick="cmdGo(\'ext2:pup:'+r.id+'\')">铸造</button></div>';
  });
  h+='</div>';
  h+='<div class="si-desc" style="margin-top:6px">傀儡可在战斗中助战（每次耗耐久），每月也会自行采药拾灵石。</div>';
  return h;
}
function e2MakePup(id){
  var e=e2Ensure(),r=null;
  E2_PUP.forEach(function(x){if(x.id===id)r=x});
  if(!r)return;
  if(e.pup.list.length>=3)return toast('最多三具傀儡');
  var miss=Object.keys(r.need).filter(function(k){return extMat(k)<r.need[k]});
  if(miss.length)return toast('缺料：'+miss.join('、'));
  if(S.lingshi<r.cost)return toast('灵石不足（需'+r.cost+'）');
  Object.keys(r.need).forEach(function(k){extUseMat(k,r.need[k])});
  S.lingshi-=r.cost;
  e.pup.skill++;
  var hp=60+e.pup.skill*15;
  e.pup.list.push({id:r.id,name:r.name,atk:r.atk,lv:1,hp:hp,maxHp:hp});
  addLog('铸成'+r.name+'，机关轻响，睁眼而立');
  toast('铸成'+r.name);
  renderAll();
}
function e2FixPup(i){
  var e=e2Ensure(),p=e.pup.list[i];
  if(!p)return;
  if(extMat('玄铁')<1)return toast('修复需玄铁×1');
  if(S.lingshi<50)return toast('修复需灵石50');
  extUseMat('玄铁',1);S.lingshi-=50;
  p.hp=p.maxHp;
  addLog('修复'+e2PupName(p)+'，机关复归于整');
  renderAll();
}
function e2ScrapPup(i){
  var e=e2Ensure(),p=e.pup.list[i];
  if(!p)return;
  extAddMat('玄铁',1);
  e.pup.list.splice(i,1);
  addLog('拆解'+e2PupName(p)+'，得玄铁×1');
  renderAll();
}
function e2PupFight(){
  var e=e2Ensure(),best=null;
  e.pup.list.forEach(function(p){if(p.hp>0&&(!best||p.lv>best.lv))best=p});
  if(!best)return toast('没有完好的傀儡');
  var b=S.battle;if(!b)return;
  if(S.lingli<10)return toast('灵力不足（需10）');
  S.lingli-=10;
  var base=Math.round((30+best.lv*8)*best.atk);
  var dmg=playerDamage(base);
  b.e.hp-=dmg;
  b.log.push(e2PupName(best)+'低鸣出击，造成 '+dmg+' 伤害');
  best.hp-=6;
  if(best.hp<=0){best.hp=0;b.log.push(e2PupName(best)+'机关散架，退出战阵')}
  if(b.e.hp<=0){winBattle();return}
  enemyTurn();renderAll();
}

/* ---------------- 视图 ---------------- */
function e2Render(body){
  var e=e2Ensure();
  var tabs=[['dan','丹房'],['auc','拍卖行'],['ruin','秘境'],['pup','傀儡术']];
  var h='<div class="choice-list" style="margin-bottom:8px;display:flex;gap:6px">';
  tabs.forEach(function(t){
    h+='<button class="choice" style="flex:1;text-align:center;padding:8px 2px;'+
      (e.tab===t[0]?'color:var(--zijin);font-weight:700;border-color:var(--zijin)':'')+
      '" onclick="cmdGo(\'ext2:tab:'+t[0]+'\')">'+t[1]+'</button>';
  });
  h+='</div>';
  if(e.tab==='dan')h+=e2RenderDan();
  else if(e.tab==='auc')h+=e2RenderAuc();
  else if(e.tab==='ruin')h+=e2RenderRuin();
  else h+=e2RenderPup();
  body.innerHTML=h;
}

/* ---------------- 指令 ---------------- */
function e2Dispatch(a){
  e2Ensure();
  var p=a.split(':'),k=p[0],v=p[1];
  if(k==='tab'){S.ext2.tab=v||'dan';return renderAll()}
  if(k==='fire')return e2SetFire(parseInt(v,10));
  if(k==='dan')return e2Cook(v);
  if(k==='bid')return e2Bid(parseInt(v,10));
  if(k==='ruinent')return e2RuinEnter();
  if(k==='ruin')return e2RuinStep(v);
  if(k==='pup')return e2MakePup(v);
  if(k==='fix')return e2FixPup(parseInt(v,10));
  if(k==='scrap')return e2ScrapPup(parseInt(v,10));
  toast('未知的玄机指令');
}

/* ---------------- 每月钩子 ---------------- */
function e2Tick(){
  var e=e2Ensure();
  if(S.turn%4===0&&e.dan.du>0)e.dan.du--;
  if(e.dan.du>=12&&chance(30)){
    S.status.injury=(S.status.injury||0)+1;
    addLog('丹毒攻心，服药过量伤了根本');
  }
  e.pup.list.forEach(function(p){
    if(p.hp<=0)return;
    if(p.lv<9&&chance(25)){p.lv++;p.maxHp+=10;p.hp=Math.min(p.maxHp,p.hp+10);addLog(e2PupName(p)+'经岁月磨合，升阶')}
    if(chance(30)){
      if(chance(50)){addItem('灵草',1);addLog(e2PupName(p)+'自行采得灵草一株')}
      else{var g=15+rnd(25);S.lingshi+=g;addLog(e2PupName(p)+'拾回灵石'+g)}
    }
  });
  if(e.auc.turn!==S.turn)e.auc.turn=-1;
}
function e2TickMonth(){if(S.dead)return;e2Ensure();e2Tick()}

/* ---------------- 包装 ---------------- */
(function(){
  var _cmdGo=cmdGo;
  cmdGo=function(go){
    if(typeof go==='string'&&go.indexOf('ext2:')===0)return e2Dispatch(go.slice(5));
    return _cmdGo(go);
  };

  var _renderCmds=renderCmds;
  renderCmds=function(){
    _renderCmds();
    if(S.dead)return;
    if(S.battle||S.dujie||S.curEvent||S.flags.captive)return;
    var g=document.getElementById('cmdGrid');
    if(!g||!g.innerHTML)return;
    g.innerHTML+='<button class="cmd tech" onclick="cmdGo(\'view:xuanji\')">玄机</button>';
  };

  var _renderSubView=renderSubView;
  renderSubView=function(panel,title,body,v){
    if(v==='xuanji'){
      panel.classList.add('liujin');title.textContent='玄机';
      e2Render(body);
      body.innerHTML+='<div class="back-row"><button class="btn-back" onclick="cmdGo(\'back\')">返回主界面</button></div>';
      return;
    }
    return _renderSubView(panel,title,body,v);
  };

  var _advanceMonth=advanceMonth;
  advanceMonth=function(){
    var r=_advanceMonth();
    if(r===false||S.dead)return r;
    e2TickMonth();
    return r;
  };

  var _normalizeState=normalizeState;
  normalizeState=function(d){
    var s=_normalizeState(d);
    e2Ensure(s);
    return s;
  };

  var _enterGame=enterGame;
  enterGame=function(){
    e2Ensure();
    return _enterGame.apply(this,arguments);
  };

  /* 服丹 */
  var _eatSafe=eatSafe;
  eatSafe=function(name){
    var known=false;
    E2_DAN.forEach(function(d){if(d.name===name)known=true});
    if(!known)return _eatSafe(name);
    if(!removeItem(name,1))return toast('没有'+name);
    var e=e2Ensure();
    if(name==='聚元丹'){
      S.qixue=Math.min(S.maxQX,S.qixue+Math.round(S.maxQX*.3));
      S.lingli=Math.min(S.maxLL,S.lingli+Math.round(S.maxLL*.3));
    }else if(name==='回春丹'){
      S.qixue=Math.min(S.maxQX,S.qixue+Math.round(S.maxQX*.6));
      if(S.status.injury>0)S.status.injury=Math.max(0,S.status.injury-2);
    }else if(name==='清心丹'){
      e.dan.du=Math.max(0,e.dan.du-3);
      if(S.status.xinmo>0)S.status.xinmo--;
      S.ganwu+=3;
    }else if(name==='破障丹'){
      var g=Math.round(NEED[S.realm]*0.12+rnd(20));
      S.xiuwei=Math.min(NEED[S.realm],S.xiuwei+g);
      addLog('服破障丹，修为+'+g);
    }else if(name==='雪魄丹'){
      S.maxQX+=15;S.qixue+=15;
    }else if(name==='天元丹'){
      S.breakBonus=Math.min(20,(S.breakBonus||0)+8);
    }
    if(name!=='清心丹')e.dan.du+=1;
    addLog('服下'+name+(name!=='清心丹'?'（丹毒+1）':''));
    toast('服下'+name);
    renderAll();
  };

  /* 丹毒压低修炼 */
  var _calcCoef=calcCoef;
  calcCoef=function(){
    var v=_calcCoef(),e=e2Ensure();
    if(e.dan.du>0)v*=(1-Math.min(0.30,e.dan.du*0.02));
    return v;
  };

  /* 傀儡助战按钮 */
  var _renderBattle=renderBattle;
  renderBattle=function(body){
    _renderBattle(body);
    var e=e2Ensure();
    var ok=null;
    e.pup.list.forEach(function(p){if(p.hp>0&&(!ok||p.lv>ok.lv))ok=p});
    if(ok)body.innerHTML+='<div class="battle-cmds"><button class="cmd" onclick="e2PupFight()">傀儡·'+e2PupName(ok)+'</button></div>';
  };

  /* 秘境战斗推进 */
  var _winBattle=winBattle;
  winBattle=function(){
    var b=S.battle;
    var ruin=(b&&b.e2ruin)?e2Ensure().ruin:null;
    var floor=ruin?ruin.floor:0;
    _winBattle();
    if(!ruin||S.dead)return;
    var e=e2Ensure();
    e.ruin.floor=floor+1;
    if(e.ruin.best<e.ruin.floor)e.ruin.best=e.ruin.floor;
    if(ruin.floor>=6){
      e.ruin.active=false;e.ruin.floor=0;e.ruin.clear++;
      extAddMat('星尘',2);S.rep+=40;S.achieve.push('洞天通玄');
      addLog('洞天守关大妖伏诛，秘境通关：星尘×2，声望+40');
      setStory('洞天通玄','守关大妖伏诛，洞天九曲为你敞开。星尘落了一地，你收拢起身，只觉道心更坚。',[]);
    }else{
      extAddMat('星尘',chance(20)?1:0);
      var g=80*floor+rnd(80);S.lingshi+=g;
      addLog('破第'+floor+'层守关，得灵石'+g);
      setStory('第'+floor+'层已破','守关妖物伏诛，前路雾气稍散。你理了理气息，可择路继续。',[]);
    }
    renderAll();
  };

  /* 帮助 */
  var _renderHelp=renderHelp;
  renderHelp=function(body){
    _renderHelp(body);
    body.innerHTML+='<div class="section-mini">玄机四术（v1.4）</div>'+
      '<div class="si-desc">'+
      '丹房：以灵植与灵液炼丹，文火稳、武火猛；服丹积丹毒，丹毒压修行，清心丹可解。<br>'+
      '拍卖行：天阙坊市每月开槌三件，出价 125% 成交，偶尔被人横插一杠。<br>'+
      '秘境洞天：门票入内，每层可选打坐/探宝/迎战，越深越肥，第六层守关大妖通关得星尘。<br>'+
      '傀儡术：玄铁妖骨铸傀儡，战斗中助战，每月自行采药拾灵石，耐久尽可修。</div>';
  };
})();

/* ========== v1.5 ========== */
/* =====================================================================
   扩展包「百川归宗」 —— 灵石通胀 + 每日任务 + 排行榜 + 成就图鉴
   阵营争夺 + 灵兽合体 + 道侣系统
   状态挂在 S.ext3，可与旧档兼容；通过包装原函数接入，不改原逻辑。
   ===================================================================== */

var E3_INFLATE_RATE=0.008; // 每月灵石总量 +0.8%
var E3_DAILY_POOL=[
  {name:'山门洒扫',con:5,rep:2,ls:10,req:0,desc:'一日杂役，适合新弟子'},
  {name:'外门巡查',con:8,rep:3,ls:20,req:0,desc:'夜间巡山，有遇妖兽风险'},
  {name:'药园浇水',con:10,rep:2,ls:15,req:0,desc:'照料灵草，产出稳定'},
  {name:'护送商队',con:15,rep:5,ls:80,req:1,desc:'护送物资，途中可能遭邪修截击'},
  {name:'猎妖除害',con:20,rep:6,ls:150,req:2,desc:'清除山脚妖物，需战力'},
  {name:'秘境探路',con:25,rep:8,ls:300,req:3,desc:'为门人探明秘境入口'},
  {name:'镇压邪修',con:30,rep:10,ls:500,req:3,desc:'剿灭潜入的邪修分子'},
  {name:'宗门大比',con:40,rep:12,ls:1000,req:4,desc:'年度盛事，名次决定奖励'},
  {name:'炼丹杂役',con:12,rep:4,ls:60,req:2,desc:'替师兄炼制基础丹药，有炼丹失败风险'},
  {name:'护送灵药',con:18,rep:6,ls:200,req:2,desc:'护送珍稀灵药至天阙，途中可能遭截击'},
  {name:'典籍抄录',con:10,rep:3,ls:40,req:1,desc:'在藏经阁抄录功法，静心增悟性'},
  {name:'守卫山门',con:20,rep:5,ls:100,req:2,desc:'宗门巡山守卫，偶遇妖兽需出手'},
  {name:'采集灵草',con:8,rep:2,ls:30,req:0,desc:'山脚采集基础灵药，产出稳定'},
  {name:'镇守秘境',con:35,rep:10,ls:600,req:4,desc:'在秘境入口驻守，击退闯入者'},
  {name:'采集灵石矿',con:22,rep:4,ls:160,req:2,desc:'开采灵石矿脉，体力活'},
  {name:'剿灭山贼',con:26,rep:6,ls:210,req:2,desc:'清理山路上的山贼与劫修'},
  {name:'炼制基础丹药',con:16,rep:5,ls:90,req:1,desc:'为宗门炼制聚元丹，有失败风险'},
  {name:'守卫矿脉',con:28,rep:7,ls:260,req:3,desc:'守卫灵石矿脉不受魔修觊觎'},
  {name:'搜寻遗迹',con:32,rep:8,ls:420,req:3,desc:'在古遗迹中搜寻失落宝物'},
  {name:'参悟天道',con:38,rep:11,ls:550,req:4,desc:'闭关参悟天道法则，增悟性'},
  {name:'拜访道友',con:12,rep:3,ls:60,req:0,desc:'拜访道友，增进情谊与声望'},
];
var E3_FACTIONS=[
  {id:'qingyun',name:'青云宗',desc:'正道魁首，剑修圣地',color:'#7B5CB8'},
  {id:'wujian',name:'万剑山庄',desc:'剑冢所在，剑修渊薮',color:'#8B6FA8'},
  {id:'baihua',name:'百花谷',desc:'丹修圣地，灵草繁盛',color:'#6FA698'},
  {id:'xuanji',name:'玄机阁',desc:'算学阵道，智谋汇聚',color:'#A98FD9'},
  {id:'xueha',name:'血煞门',desc:'魔道巨擘，邪修渊薮',color:'#C4675C'},
  {id:'bodhi',name:'佛窟',desc:'西漠佛门，悟道参禅',color:'#7F9C9C'},
  {id:'moyuan',name:'魔渊',desc:'极凶险大机缘，魔气森然',color:'#5F4A78'}
];

function e3Blank(){
  return {
    inflation:{total:0,rate:E3_INFLATE_RATE},
    daily:{turn:-1,tasks:[]},
    ranking:{turn:-1,records:[]},
    achievements:{turn:-1,unlocked:[]},
    factions:{active:'',rep:0,contribution:0},
    beast:{fused:false,fuseTurn:-1,fuseCount:0},
    lovers:[]
  };
}
function e3Ensure(o){
  var t=(o===undefined||o===null)?(typeof S!=='undefined'?S:null):o;
  if(!t)return e3Blank();
  if(!t.ext3||typeof t.ext3!=='object')t.ext3=e3Blank();
  var d=e3Blank(),e=t.ext3;
  if(!e.inflation)e.inflation=d.inflation;
  if(e.inflation.rate==null)e.inflation.rate=E3_INFLATE_RATE;
  if(!e.daily)e.daily=d.daily;
  if(e.daily.turn==null)e.daily.turn=-1;
  if(!e.daily.tasks)e.daily.tasks=[];
  if(!e.ranking)e.ranking=d.ranking;
  if(e.ranking.turn==null)e.ranking.turn=-1;
  if(!e.ranking.records)e.ranking.records=[];
  if(!e.achievements)e.achievements=d.achievements;
  if(e.achievements.turn==null)e.achievements.turn=-1;
  if(!e.achievements.unlocked)e.achievements.unlocked=[];
  if(!e.factions)e.factions=d.factions;
  if(e.factions.active==null)e.factions.active='';
  if(e.factions.rep==null)e.factions.rep=0;
  if(e.factions.contribution==null)e.factions.contribution=0;
  if(!e.beast)e.beast=d.beast;
  if(e.beast.fused==null)e.beast.fused=false;
  if(e.beast.fuseTurn==null)e.beast.fuseTurn=-1;
  if(e.beast.fuseCount==null)e.beast.fuseCount=0;
  if(!e.lovers)e.lovers=[];
  return e;
}

/* 灵石通胀：每月结算时把玩家身上的灵石按比例缩水，模拟物价上涨 */
function e3Inflation(){
  var e=e3Ensure(S);
  e.inflation.total+=1;
  if(e.inflation.total>1&&S.lingshi>0){
    var loss=Math.round(S.lingshi*e.inflation.rate);
    if(loss>0){S.lingshi-=loss;addLog('通胀波及，灵石减少 '+loss);}
  }
}

/* 每日任务：按自然月刷新，完成后加修为/声望/灵石 */
function e3DailyCheck(){
  var e=e3Ensure(S);
  var now=new Date();
  var turn=now.getFullYear()*100+(now.getMonth()+1);
  if(e.daily.turn>=turn)return false;
  e.daily.turn=turn;
  e.daily.tasks=E3_DAILY_POOL.map(function(t){
    return {id:t.name,done:false};
  });
  return true;
}
function e3DailyTask(name){
  var e=e3Ensure(S);
  var task=e.daily.tasks.find(function(t){return t.id===name;});
  if(!task||task.done)return false;
  var conf=E3_DAILY_POOL.find(function(t){return t.name===name;});
  if(!conf)return false;
  if(S.realm<(conf.req||0)){toast('境界不足：需'+REALMS[conf.req||0]+'以上');return false}
  task.done=true;
  if(conf.con)S.xiuwei=Math.min(NEED[S.realm]||S.xiuwei,S.xiuwei+conf.con);
  if(conf.rep)S.rep+=conf.rep;
  if(conf.ls)S.lingshi+=conf.ls;
  if(e.factions.active){e.factions.contribution=(e.factions.contribution||0)+conf.con;e.factions.rep=(e.factions.rep||0)+Math.round(conf.rep/2);}
  addLog('完成杂务「'+name+'」：修为+'+conf.con+'，声望+'+conf.rep+'，灵石+'+conf.ls);
  toast('杂务「'+name+'」完成：修为+'+conf.con+' 灵石+'+conf.ls);
  e3CheckAchieves();
  return true;
}

/* 阵营 */
function e3FactionJoin(fid){
  var e=e3Ensure(S);
  var f=E3_FACTIONS.find(function(x){return x.id===fid;});
  if(!f)return false;
  if(e.factions.active===fid)return false;
  e.factions.active=fid;
  e.factions.rep=0;
  e.factions.contribution=0;
  addLog('你加入了'+f.name+'，声望与贡献重算');
  toast('已入'+f.name);
  e3CheckAchieves();
  return true;
}

/* 灵兽合体 */
function e3BeastFuse(){
  var e=e3Ensure(S);
  if(e.beast.fused)return false;
  if(S.lingshi<2000)return false;
  if(S.rep<500)return false;
  S.lingshi-=2000;S.rep-=500;
  e.beast.fused=true;
  S.flags.chongwu=true;
  e.beast.fuseTurn=S.month;
  e.beast.fuseCount++;
  addLog('灵兽合体成功：玄铁妖骨助战灵兽已觉醒');
  e3CheckAchieves();
  return true;
}

/* 道侣 */
function e3LoverAdd(name,fate){
  var e=e3Ensure(S);
  if(e.lovers.some(function(l){return l.name===name;}))return false;
  e.lovers.push({name:name,affection:50,fate:fate||'缘'});
  addLog('你与'+name+'结下缘分');
  e3CheckAchieves();
  return true;
}
function e3LoverGain(name,delta){
  var e=e3Ensure(S);
  var l=e.lovers.find(function(x){return x.name===name;});
  if(!l)return;
  l.affection=clamp(l.affection+delta,0,999);
  e3CheckAchieves();
}
function e3LoverGift(name){
  var e=e3Ensure(S);
  var l=e.lovers.find(function(x){return x.name===name;});
  if(!l)return false;
  if(S.lingshi<100)return false;
  S.lingshi-=100;
  l.affection=clamp(l.affection+8,0,999);
  addLog('赠送礼物给'+l.name+'，好感+8');
  e3CheckAchieves();
  return true;
}

/* 成就图鉴 */
var E3_ACHIEVES=[
  {id:'first_daily',name:'初出茅庐',desc:'完成第一笔杂务',check:function(e){return e.daily.tasks.some(function(t){return t.done;});}},
  {id:'faction_join',name:'门墙之内',desc:'加入任一阵营',check:function(e){return e.factions.active!=='';}},
  {id:'rank_top',name:'榜首一月',desc:'本月排行榜位列第一',check:function(e){return e.ranking.records.length>0&&e.ranking.records[0].name===S.daoHao;}},
  {id:'beast_fuse',name:'灵兽合体',desc:'完成一次灵兽合体',check:function(e){return e.beast.fused;}},
  {id:'lover_bond',name:'情缘相伴',desc:'与道侣好感达 100',check:function(e){return e.lovers.some(function(l){return l.affection>=100;});}},
  {id:'beast_tamer',name:'驭兽入门',desc:'拥有一只本命灵兽',check:function(e){return S.flags&&!!S.flags.chongwu;}},
  {id:'faction_elder',name:'阵营核心',desc:'阵营声望达 600',check:function(e){return e.factions&&e.factions.rep>=600;}},
  {id:'stone_rich',name:'万贯家灵',desc:'身上灵石达 10000',check:function(e){return S.lingshi>=10000;}},
  {id:'jindan',name:'金丹道人',desc:'境界达到 金丹',check:function(e){return S.realm>=3;}},
  {id:'zhuji',name:'筑基修士',desc:'境界达到 筑基',check:function(e){return S.realm>=1;}}
];
function e3CheckAchieves(){
  var e=e3Ensure(S);
  E3_ACHIEVES.forEach(function(ach){
    if(e.achievements.unlocked.indexOf(ach.id)>=0)return;
    if(ach.check(e)){
      e.achievements.unlocked.push(ach.id);
      addLog('【成就】'+ach.name+'：'+ach.desc);
    }
  });
}

/* 排行榜快照 */
var E3_RIVAL_SUR=['李','王','陈','叶','萧','苏','慕','墨','燕','谢','顾','裴'];
var E3_RIVAL_GIVEN=['清都','青玄','玄微','重光','听雪','无咎','长庚','孤鸿','照夜','不归'];
function e3RankingSnapshot(){
  var e=e3Ensure(S);
  if(e.ranking.turn===S.month)return;
  e.ranking.turn=S.month;
  e.ranking.records=[];
  e.ranking.records.push({month:S.month,name:S.daoHao||'修士',realm:S.realm,xiuwei:S.xiuwei,rep:S.rep,ls:S.lingshi});
  for(var i=0;i<9;i++){
    var rr=clamp(S.realm+(rnd(3)-1),0,9);
    e.ranking.records.push({
      month:S.month,
      name:E3_RIVAL_SUR[rnd(E3_RIVAL_SUR.length)]+E3_RIVAL_GIVEN[rnd(E3_RIVAL_GIVEN.length)],
      realm:rr,
      xiuwei:Math.max(1,Math.round((S.xiuwei||10)*(0.6+Math.random()*1.1))),
      rep:Math.max(0,Math.round((S.rep||0)*(0.4+Math.random()*0.9))),
      ls:Math.max(0,Math.round((S.lingshi||0)*(0.3+Math.random()*1.2)))
    });
  }
  e.ranking.records.sort(function(a,b){return b.xiuwei-a.xiuwei;});
  if(e.ranking.records.length>50)e.ranking.records.length=50;
  e3CheckAchieves();
}

/* 视图：百川归宗 */
function renderExt3(body){
  var e=e3Ensure(S);
  if(!e.ranking.records.length){try{e3RankingSnapshot()}catch(e2){}}
  var doneCount=e.daily.tasks.filter(function(t){return t.done}).length;
  var totalCount=e.daily.tasks.length;
  var myFaction='无';
  E3_FACTIONS.forEach(function(f){if(f.id===e.factions.active)myFaction=f.name});
  var h='<div class="panel zijin"><div class="p-title">百川归宗</div><div class="p-body">';
  h+='<div class="sc-kv" style="font-size:13px;gap:4px 14px">';
  h+='<span class="c-lingshi">灵石 '+S.lingshi+'</span>';
  h+='<span>声望 '+S.rep+'</span>';
  h+='<span>阵营 '+myFaction+'</span>';
  h+='<span>本月杂务 '+doneCount+'/'+totalCount+'</span>';
  h+='</div>';
  h+='<div class="si-desc" style="margin-top:8px">灵石按月缩水 '+(e.inflation.rate*100).toFixed(1)+'%，持有越多亏越多；杂务、阵营、灵兽、道侣都在这一页打理。</div>';
  h+='</div></div>';

  /* 灵石通胀 */
  h+='<div class="panel zijin"><div class="p-title">灵石通胀</div><div class="p-body">';
  h+='<div class="si-desc">本月累计结算 '+e.inflation.total+' 次，当前通胀率 '+(e.inflation.rate*100).toFixed(1)+'%/月。持有灵石过多会随时间贬值，建议及时投入修炼与装备。</div>';
  h+='</div></div>';

  /* 每日杂务 */
  h+='<div class="panel tianqing"><div class="p-title">本月杂务（天阙坊市）</div><div class="p-body">';
  if(!e.daily.tasks.length){
    h+='<div class="si-desc">暂无可领杂务，下个月再来。</div>';
  }else{
    e.daily.tasks.forEach(function(t){
      var conf=E3_DAILY_POOL.find(function(x){return x.name===t.id;});
      if(!t.done){
        var need=conf.req||0, locked=S.realm<need;
        h+='<div class="sub-item"><div class="si-info"><div class="si-name">'+t.id+(need?'（需'+REALMS[need]+'）':'')+'</div><div class="si-desc">'+conf.desc+' · 修为'+conf.con+' 声望'+conf.rep+' 灵石'+conf.ls+'</div></div>'+
           (locked?'<button class="si-btn" disabled>境界不足</button>':'<button class="si-btn" onclick="cmdGo(\'ext3:daily:'+t.id+'\')">完成</button>')+'</div>';
      }else{
        h+='<div class="si-desc"><span style="color:#4CAF50">✓ '+t.id+'（已完成）</span></div>';
      }
    });
  }
  h+='</div></div>';

  /* 阵营 */
  h+='<div class="panel zhusha"><div class="p-title">阵营争夺</div><div class="p-body">';
  E3_FACTIONS.forEach(function(f){
    var joined=e.factions.active===f.id;
    var rank=[['外门弟子',0],['内门弟子',100],['真传弟子',300],['执事长老',600],['一峰之主',1000]];
    var rk=0;if(joined){rank.forEach(function(x){if(e.factions.rep>=x[1])rk=x[0]})}
    var repInfo=joined?(' · '+rk+' 声望'+e.factions.rep+' 贡献'+e.factions.contribution):'';
    var myRep=joined?e.factions.rep:0;
    var myCont=joined?e.factions.contribution:0;
    h+='<div class="sub-item"><div class="si-info"><div class="si-name" style="color:'+f.color+';">'+f.name+'</div><div class="si-desc">'+f.desc+repInfo+'</div></div>'+
       '<button class="si-btn" onclick="cmdGo(\'ext3:faction:'+f.id+'\')">'+(joined?'已加入':'加入')+'</button></div>';
  });
  h+='</div></div>';

  /* 排行榜 */
  h+='<div class="panel ziqi"><div class="p-title">排行榜（本月快照）</div><div class="p-body">';
  if(!e.ranking.records.length){
    h+='<div class="si-desc">暂无榜单，闭关一月后生成。</div>';
  }else{
    e.ranking.records.slice(0,10).forEach(function(rec,i){
      var me=(rec.name===S.daoHao)?' (你)':'';
      h+='<div class="si-desc">'+(i+1)+'. '+esc(rec.name)+me+' · '+REALMS[Math.min(9,rec.realm)]+' 修为'+rec.xiuwei+' 声望'+rec.rep+' 灵石'+rec.ls+'</div>';
    });
  }
  h+='</div></div>';

  /* 成就图鉴 */
  h+='<div class="panel taofen"><div class="p-title">成就图鉴</div><div class="p-body">';
  E3_ACHIEVES.forEach(function(a){
    var done=e.achievements.unlocked.indexOf(a.id)>=0;
    h+='<div class="si-desc"><span style="color:'+(done?'#4CAF50':'#999')+';">'+(done?'✓ ':'○ ')+a.name+'</span><span style="color:#666"> · '+a.desc+'</span></div>';
  });
  h+='</div></div>';

  /* 灵兽合体 */
  h+='<div class="panel xuanzi"><div class="p-title">灵兽合体</div><div class="p-body">';
  if(e.beast.fused){
    h+='<div class="si-desc">✓ 已合体灵兽 · 合体次数 '+e.beast.fuseCount+' · 上次合体：第 '+e.beast.fuseTurn+' 月</div>';
  }else{
    h+='<div class="si-info"><div class="si-name">玄铁妖骨合体</div><div class="si-desc">消耗 2000 灵石 + 500 声望，永久获得助战灵兽</div></div>'+
       '<button class="si-btn" onclick="cmdGo(\'ext3:beast:fuse\')">开始合体</button>';
  }
  h+='</div></div>';

  /* 道侣 */
  h+='<div class="panel taofen"><div class="p-title">道侣</div><div class="p-body">';
  if(!e.lovers.length){
    h+='<div class="si-desc">尚无道侣，缘分未至。</div>';
  }else{
    e.lovers.forEach(function(l){
      h+='<div class="si-desc">'+l.name+' · 好感 '+l.affection+' · 缘分 '+l.fate+'</div>'+
         '<button class="si-btn" onclick="cmdGo(\'ext3:lover:gift:'+l.name+'\')">赠礼(100)</button>';
    });
  }
  h+='</div></div>';

  body.innerHTML=h;
}

/* 指令分发：接入 ext3: */
(function(){
  var _cmdGo=cmdGo;
  cmdGo=function(go){
    if(typeof go==='string'&&go.indexOf('ext3:')===0)return e3Dispatch(go.slice(5));
    return _cmdGo(go);
  };

  var _normalizeState=normalizeState;
  normalizeState=function(d){
    var s=_normalizeState(d);
    e3Ensure(s);
    return s;
  };

  var _enterGame=enterGame;
  enterGame=function(){
    e3Ensure();
    try{e3DailyCheck()}catch(e){}
    e3Ensure(S).lovers=e3Ensure(S).lovers; // 道侣列表由情缘页维护
    return _enterGame.apply(this,arguments);
  };

  var _renderHelp=renderHelp;
  renderHelp=function(body){
    _renderHelp(body);
    body.innerHTML+='<div class="section-mini">百川归宗（v1.5 新增）</div>'+
      '<div class="si-desc">'+
      '灵石通胀：每月结算会按比例缩减持有灵石，提醒你及时投入修炼。<br>'+
      '每日杂务：在百川页面领取并完成，得修为、声望、灵石。<br>'+
      '阵营争夺：加入一家门派，积累声望与贡献。<br>'+
      '排行榜：每月快照本月修为前十。<br>'+
      '成就图鉴：完成特定条件解锁成就。<br>'+
      '灵兽合体：消耗灵石与声望，永久获得助战灵兽。<br>'+
      '道侣：结缘后可提升好感，随时间轻微衰减。</div>';
  };
})();

function e3Dispatch(a){
  var p=a.split(':'),k=p[0],v=p[1],r=false;
  if(k==='daily'){
    r=e3DailyTask(v);
    if(!r&&!S.realm)toast('无法完成该杂务');
  }else if(k==='faction'){
    r=e3FactionJoin(v);
    if(!r)toast('已在此阵营中');
  }else if(k==='beast'){
    if(v==='fuse'){r=e3BeastFuse();if(!r)toast('灵石或声望不足');}
  }else if(k==='lover'){
    if(v==='gift'){r=e3LoverGift(p[2]);if(!r)toast('赠礼失败：灵石不足或对象不存在');}
  }else{
    toast('未知的百川指令');
  }
  if(typeof renderAll==='function')renderAll();
  return r;
}

/* 将 ext3 合并进每月结算，确保 e3Inflation/e3DailyCheck 在正常流程里运行 */
var _advanceMonthOrig=advanceMonth;
advanceMonth=function(){
  var r=_advanceMonthOrig();
  if(r===false||S.dead)return r;
  e3Inflation();
  e3DailyCheck();
  e3RankingSnapshot();
  e3Ensure(S).lovers.forEach(function(l){
    if(l.affection>0)l.affection=Math.max(0,l.affection-1);
  });
  return r;
};

/* ========================================================================
   v1.7 扩展包「剑道天骄」—— 剑修进阶玩法
   包含：剑修面板、剑招体系、飞剑系统、多层剑冢挑战、剑意扩展、
        万剑山庄宗门、剑修专属事件、剑修成就、战斗扩展、
        剑意进阶(1-5级)、护体剑气升级(1-10级)、飞剑养成、
        剑道心法(3本)、剑冢无尽层/深渊、剑修成就系统
   状态挂在 S.sword，旧档兼容
   ======================================================================== */

/* ---------- 剑招体系 ---------- */
var SWORD_ZHAO = [
  {id:'jianqi_zhan',   name:'剑气斩',   lv:2,  cost:10, d:'消耗10灵力，以剑气斩敌，必中',        type:'atk'},
  {id:'wanjian',       name:'万剑归宗', lv:5,  cost:25, d:'消耗25灵力，群剑齐发，全体伤害',     type:'atk'},
  {id:'yujian',        name:'御剑飞行', lv:3,  cost:15, d:'消耗15灵力，剑身护体，下回合减伤40%', type:'def'},
  {id:'jianqi_hushen', name:'剑气护体', lv:4,  cost:20, d:'消耗20灵力，剑气环绕，反弹30%伤害',  type:'def'},
  {id:'yi_jian_xi_lai',name:'一剑西来', lv:6,  cost:35, d:'消耗35灵力，必中斩杀，冷却3月',     type:'atk'},
  {id:'wanjian_chaozong',name:'万剑朝宗',lv:7, cost:50, d:'消耗50灵力，剑阵全屏巨额伤害',      type:'atk'},
  {id:'qi_jian_heyi',  name:'气剑合一', lv:8,  cost:40, d:'消耗40灵力，修为转剑威，巨额伤害',   type:'atk'},
  {id:'jian_zun_yi',   name:'剑尊一剑', lv:9,  cost:60, d:'消耗60灵力，剑尊境专属，毁灭性打击', type:'atk'}
];
var SWORD_INTENTS = {
  haoran:{name:'浩然剑意', d:'正气凛然，气血上限提升',  buff:function(s){s.maxQX+=Math.floor(s.maxQX*0.10)}},
  xuesha:{name:'血煞剑意', d:'嗜血暴戾，攻击提升但气血上限降低', buff:function(s){s.maxQX-=Math.floor(s.maxQX*0.08)}},
  wuji:  {name:'无情剑意', d:'心如止水，战斗中受伤降低',  buff:function(s){} },
  tianhe:{name:'天地剑意', d:'天地共鸣，灵力恢复加速',  buff:function(s){} },
  jiesha:{name:'诛邪剑意', d:'专杀邪魔，对妖物伤害提升', buff:function(s){} }
};
var FLYING_SWORDS = [
  {id:'qingfeng', name:'青锋剑',   rank:'法器',  atk:15,  d:'入门飞剑，攻击+15'},
  {id:'zixiao',   name:'紫霄剑',   rank:'玄器',  atk:30,  d:'雷属性飞剑，攻击+30，雷电附加'},
  {id:'bingxin',  name:'冰心剑',   rank:'玄器',  atk:28,  d:'冰属性飞剑，攻击+28，减速敌人'},
  {id:'chiyao',   name:'赤焰剑',   rank:'玄器',  atk:32,  d:'火属性飞剑，攻击+32，灼烧'},
  {id:'wanjianz', name:'万剑冢·主剑',rank:'仙器', atk:60,  d:'传说飞剑，攻击+60，万剑朝宗威力翻倍'}
];

/* ---------- SWORD 状态 ---------- */
function swordBlank(){
  return {
    zhao: {},          // 已学剑招 {id: lv}
    flying: null,      // 装备飞剑 {id,name,rank,atk}
    flyingList: [],    // 获得的飞剑 id 列表
    intent: '',        // 当前剑意
    intentLv: 0,       // 剑意等级 1-5
    zhuang: 0,         // 护体剑气等级 1-10
    flyLv: {},         // 飞剑养成等级 {id: lv}
    gongfa: {},        // 已习得剑道心法 {key: 1}
    achieves: {},      // 剑修成就 {id: 1}
    endlessFloor: 0,   // 剑冢深渊已达层数
    tombFloor: 0,      // 剑冢当前层数
    tombBest: 0,       // 剑冢最深层数
    tombClear: 0,      // 剑冢通关次数
    tombActive: false, // 是否在剑冢中
    swordCd: 0,        // 一剑西来冷却（月）
    jianxin: 0,        // 剑心通明进度
    monthSword: 0,     // 本月修剑次数
    customZhao: []     // 自创剑招列表
  };
}
function swordEnsure(){
  if(!S.sword)S.sword=swordBlank();
  return S.sword;
}

/* ---------- 剑境 ---------- */
var SWORD_REALMS = ['未入门','剑势','剑气','剑心','剑丹','剑婴','剑意','剑尊','剑仙','剑圣'];
function swordRealmName(jianwu){
  var i=Math.min(9,Math.floor(jianwu/300));
  return SWORD_REALMS[i];
}

/* ---------- 剑修面板 ---------- */
function swordEquipFly(id){
  var sw=swordEnsure();
  if(sw.flyingList.indexOf(id)<0)return toast('你未获得此飞剑');
  var fs=FLYING_SWORDS.find(x=>x.id===id);
  sw.flying=fs;
  addLog('装备飞剑：'+fs.name+'（'+fs.rank+'，攻击+'+fs.atk+'）');
  renderAll();
}

/* ---------- 剑冢挑战 ---------- */
var SWORD_TOMB=[ // 10 层剑冢，每层守关剑灵
  {floor:1,name:'入门剑灵',hp:80,atk:12,drop:'青锋剑'},
  {floor:2,name:'凡剑守卫',hp:150,atk:20,drop:null},
  {floor:3,name:'气剑使者',hp:240,atk:30,drop:'紫霄剑'},
  {floor:4,name:'心剑试炼',hp:360,atk:42,drop:null},
  {floor:5,name:'丹剑守护者',hp:520,atk:58,drop:'冰心剑'},
  {floor:6,name:'婴剑卫',hp:720,atk:78,drop:null},
  {floor:7,name:'意剑执事',hp:980,atk:105,drop:'赤焰剑'},
  {floor:8,name:'尊剑使',hp:1300,atk:140,drop:null},
  {floor:9,name:'剑仙守门人',hp:1700,atk:190,drop:'万剑冢·主剑'},
  {floor:10,name:'剑圣残影',hp:2400,atk:260,drop:null}
];
function renderSwordTomb(body){
  var sw=swordEnsure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑冢挑战</div>';
  h+='<div class="sword-card"><div class="sword-floor">最深已达 第'+sw.tombBest+' 层 · 通关 '+sw.tombClear+' 次</div>';
  h+='<div class="si-desc">剑冢十重，层层设伏，击败守关剑灵方可深入。退出后收获保留。</div>';
  SWORD_TOMB.forEach(function(layer){
    var locked=sw.tombBest<layer.floor-1;
    var done=sw.tombBest>=layer.floor;
    h+='<div style="margin:6px 0;padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(locked?'#f5f3ed':'var(--card)')+';opacity:'+(locked?'.5':'1')+'">';
    h+='<div style="font-weight:600">第'+layer.floor+'层 · '+layer.name+'</div>';
    h+='<div class="si-desc" style="font-size:12px">HP '+layer.hp+' · 攻击 '+layer.atk;
    if(layer.drop)h+=' · 首胜掉落 '+layer.drop;
    h+='</div>';
    if(locked){h+='<div style="font-size:12px;color:var(--muted);margin-top:4px">需先通关上一层</div>';}
    else if(done){h+='<div style="font-size:12px;color:var(--muted);margin-top:4px">已通关</div>';}
    else{h+='<button class="cmd" style="margin-top:6px" onclick="swordTombEnter('+layer.floor+')">迎战</button>';}
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="cmdGo(\'back\')">返回主界面</button></div>';
  h+='</div>';
  body.innerHTML=h;
}
function swordTombEnter(floor){
  var layer=SWORD_TOMB.find(x=>x.floor===floor);
  if(!layer)return;
  S.pendingBattle={type:'tomb',tombFloor:floor,enemy:{name:layer.name,hp:layer.hp,maxHp:layer.hp,atk:layer.atk},drop:layer.drop};
  openView('story');
}
/* ---------- 万剑山庄 ---------- */
var WANJIAN_SHOP=[
  {id:'zhao:yi_jian_xi_lai',name:'一剑西来·剑谱',cost:2000,d:'学习剑招「一剑西来」',type:'zhao',key:'yi_jian_xi_lai'},
  {id:'zhao:wanjian_chaozong',name:'万剑朝宗·剑谱',cost:3500,d:'学习剑招「万剑朝宗」',type:'zhao',key:'wanjian_chaozong'},
  {id:'zhao:qi_jian_heyi',name:'气剑合一·剑诀',cost:5000,d:'学习剑招「气剑合一」',type:'zhao',key:'qi_jian_heyi'},
  {id:'fly:zixiao',name:'紫霄剑',cost:3000,d:'获得飞剑「紫霄剑」',type:'fly',key:'zixiao'},
  {id:'fly:bingxin',name:'冰心剑',cost:3000,d:'获得飞剑「冰心剑」',type:'fly',key:'bingxin'},
  {id:'fly:chiyao',name:'赤焰剑',cost:3500,d:'获得飞剑「赤焰剑」',type:'fly',key:'chiyao'},
  {id:'intent:jiesha',name:'诛邪剑心诀',cost:4000,d:'领悟剑意「诛邪」',type:'intent',key:'jiesha'}
];
function renderWanJian(body){
  var sw=swordEnsure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">万剑山庄 · 剑谱阁</div>';
  h+='<div class="sword-card"><div class="si-desc">山庄剑冢深藏剑谱，以灵石交换剑招、飞剑与剑意。</div>';
  WANJIAN_SHOP.forEach(function(it){
    var got=false;
    if(it.type==='zhao')got=!!sw.zhao[it.key];
    else if(it.type==='fly')got=sw.flyingList.indexOf(it.key)>=0;
    else if(it.type==='intent')got=sw.intent===it.key;
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(got?'var(--zijin-light)':'var(--card)')+';margin-bottom:6px">';
    h+='<div style="font-weight:600">'+it.name+'</div><div class="si-desc" style="font-size:12px">'+it.d+' · '+it.cost+'灵石';
    if(got)h+=' · 已拥有</div>';
    else h+='</div>';
    if(!got&&S.lingshi>=it.cost)h+='<button class="cmd" style="margin-top:6px" onclick="wanjianBuy(\''+it.id+'\')">购买</button>';
    else if(!got)h+='<div style="font-size:12px;color:var(--muted);margin-top:4px">灵石不足</div>';
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="cmdGo(\'back\')">返回主界面</button></div>';
  h+='</div>';
  body.innerHTML=h;
}
function wanjianBuy(id){
  var it=WANJIAN_SHOP.find(x=>x.id===id);
  if(!it)return;
  var sw=swordEnsure();
  var got=false;
  if(it.type==='zhao')got=!!sw.zhao[it.key];
  else if(it.type==='fly')got=sw.flyingList.indexOf(it.key)>=0;
  else if(it.type==='intent')got=sw.intent===it.key;
  if(got)return toast('已拥有');
  if(S.lingshi<it.cost)return toast('灵石不足');
  S.lingshi-=it.cost;
  if(it.type==='zhao'){sw.zhao[it.key]=1;addLog('在万剑山庄学习剑招：'+it.name);}
  else if(it.type==='fly'){sw.flyingList.push(it.key);addLog('在万剑山庄获得飞剑：'+it.name);}
  else if(it.type==='intent'){sw.intent=it.key;sw.intentLv=1;addLog('在万剑山庄领悟剑意：'+it.name);}
  renderAll();
}

/* ---------- 战斗扩展：剑招可用 ---------- */
function swordZhaoUsable(z){
  var sw=swordEnsure();
  if(!sw.zhao[z.id])return false;
  if(z.type==='atk'&&S.lingli<z.cost)return false;
  if(z.id==='yi_jian_xi_lai'&&sw.swordCd>0)return false;
  return true;
}
function swordApplyZhao(z,enemy){
  var sw=swordEnsure();
  var dmg=0,msg='';
  S.lingli=Math.max(0,S.lingli-z.cost);
  if(z.id==='jianqi_zhan'){dmg=Math.round((S.jianwu||0)*0.6+20);msg='剑气斩敌，造成'+dmg+'伤害';}
  else if(z.id==='wanjian'){dmg=Math.round((S.jianwu||0)*0.9+40);msg='万剑归宗，造成'+dmg+'伤害';}
  else if(z.id==='yi_jian_xi_lai'){dmg=enemy.hp;msg='一剑西来，斩杀'+enemy.name;sw.swordCd=3;}
  else if(z.id==='wanjian_chaozong'){dmg=Math.round((S.jianwu||0)*1.5+80);msg='万剑朝宗，剑阵全屏，造成'+dmg+'伤害';sw.flying&&(dmg=Math.round(dmg*1.5));}
  else if(z.id==='qi_jian_heyi'){dmg=Math.round((S.xiuwei||0)*0.5+60);msg='气剑合一，修为化剑威，造成'+dmg+'伤害';}
  else if(z.id==='jian_zun_yi'){dmg=Math.round((S.jianwu||0)*2+120);msg='剑尊一剑，毁天灭地，造成'+dmg+'伤害';}
  else if(z.v24custom){dmg=Math.round(((S.jianwu||0)*0.35+60)*z.pow);msg='自创剑招「'+z.name+'」，造成'+dmg+'伤害';}
  enemy.hp=Math.max(0,enemy.hp-dmg);
  addLog(msg);
  if(sw.flying){var _fatk=swordFlyAtk(sw.flying.id);addLog('飞剑'+sw.flying.name+'随剑同出，额外'+_fatk+'伤害');enemy.hp=Math.max(0,enemy.hp-_fatk);}
  return dmg;
}

/* ---------- 剑修专属事件 ---------- */
var SWORD_EVENTS=[
  {id:'tomb_find',label:'残剑冢',d:'你发现一座废弃剑冢，传闻内有剑灵守护。',go:'sword:tomb'},
  {id:'jianchi',label:'剑池',d:'路边一处剑池剑气萦绕，可试图在此修剑。',go:'sword:jianchi'},
  {id:'wujian_shanzhuang',label:'万剑山庄',d:'前方矗立万剑山庄，剑冢耸立，剑谱阁开放。',go:'sword:wanjian'}
];
function swordRandomEvent(){
  var ev=SWORD_EVENTS[Math.floor(Math.random()*SWORD_EVENTS.length)];
  backToStory(ev.d);
  var btns='';
  if(ev.go==='sword:tomb')btns='<button class="choice" onclick="cmdGo(\'sword:tomb\')"><span class="tag tag-sword">〔剑〕</span>进入残剑冢</button>';
  else if(ev.go==='sword:jianchi')btns='<button class="choice" onclick="cmdGo(\'sword:jianchi\')"><span class="tag tag-sword">〔剑〕</span>入剑池修剑</button>';
  else if(ev.go==='sword:wanjian')btns='<button class="choice" onclick="cmdGo(\'sword:wanjian\')"><span class="tag tag-sword">〔剑〕</span>造访万剑山庄</button>';
  btns+='<button class="choice" onclick="cmdGo(\'back\')"><span class="tag tag-ping">〔平和〕</span>继续赶路</button>';
  document.getElementById('sceneBody').innerHTML='<div class="story-text">'+esc(ev.d)+'</div><div class="choice-list">'+btns+'</div>';
}

/* ---------- 子视图注册 ---------- */
var _rv=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='sword'){panel.classList.add('qingyu');title.textContent='剑修';renderSwordView(body);return}
  if(v==='sword:tomb'){panel.classList.add('qingyu');title.textContent='剑冢';renderSwordTomb(body);return}
  if(v==='sword:wanjian'){panel.classList.add('liujin');title.textContent='万剑山庄';renderWanJian(body);return}
  if(v==='sword:gf'){panel.classList.add('qingyu');title.textContent='剑道心法';renderSwordGongfa(body);return}
  if(v==='sword:achieves'){panel.classList.add('liujin');title.textContent='剑修成就';renderSwordAchieves(body);return}
  if(v==='sword:endless'){panel.classList.add('xuanzi');title.textContent='剑冢深渊';renderSwordEndless(body);return}
  return _rv(panel,title,body,v);
};

/* ---------- 剑修：每月结算整合 ---------- */
var _amOrig=advanceMonth;
advanceMonth=function(){
  var r=_amOrig();
  if(r===false||S.dead)return r;
  var sw=swordEnsure();
  if(sw.swordCd>0)sw.swordCd--;
  sw.monthSword=0;
  // 剑意进阶：本月修剑2次以上，有概率提升剑意等级
  if(sw.monthSword>=2 && sw.intent && sw.intentLv<5){
    if(chance(15+(sw.intentLv*5))){
      sw.intentLv++;
      addLog('剑意「'+SWORD_INTENTS[sw.intent].name+'」进阶至 Lv.'+sw.intentLv+'！');
    }
  }
  swordCheckAchieves();
  return r;
};

/* ---------- 命令路由整合 ---------- */
var _ext2=(typeof ext2Cmd==='function')?ext2Cmd:function(){return undefined;};
ext2Cmd=function(k,v,p){
  var r=_ext2(k,v,p);
  if(r!==undefined)return r;
  if(k==='sword'){
    if(v==='panel'){openView('sword');return true;}
    if(v==='tomb'){openView('sword:tomb');return true;}
    if(v==='wanjian'){openView('sword:wanjian');return true;}
    if(v==='cultivate'){cultivateSword();return true;}
    if(v==='gf'){openView('sword:gf');return true;}
    if(v==='achieves'){openView('sword:achieves');return true;}
    if(v==='endless'){openView('sword:endless');return true;}
    if(v==='zhuangUp'){swordZhuangLvUp();return true;}
    if(v==='flyUp'){swordFlyLvUp(p&&p[0]);return true;}
    if(v==='learnGf'){swordLearnGongfa(p&&p[0]);return true;}
    return true;
  }
  if(k==='tomb'){
    if(v==='enter'){var fl=parseInt(p&&p[0]||1);swordTombEnter(fl);return true;}
    return true;
  }
  return undefined;
};

/* ---------- 初始化：旧档兼容 ---------- */
var _initOrig=null;
try{
  // 若存在旧初始化，在此挂钩；否则在首次 renderAll 时确保
}catch(e){}
function swordInitOnRender(){
  if(S&&!S.sword)S.sword=swordBlank();
}
/* 在 renderAll 入口确保 sword 状态 */
var _raOrig=renderAll;
renderAll=function(){
  if(S&&!S.sword)S.sword=swordBlank();
  var sw=S.sword;
  if(sw.flyLv==null)sw.flyLv={};
  if(sw.gongfa==null)sw.gongfa={};
  if(sw.achieves==null)sw.achieves={};
  if(sw.endlessFloor==null)sw.endlessFloor=0;
  if(sw.intentLv==null)sw.intentLv=0;
  if(sw.zhuang==null)sw.zhuang=0;
  return _raOrig();
};

/* ---------- 剑池修剑 ---------- */
function swordJianChi(){
  var sw=swordEnsure();
  if(!advanceMonth())return;
  if(S.dead)return;
  var g=Math.round((30+rnd(40))*(1+S.stats.wuxing*0.05));
  S.jianwu+=g;
  if(chance(25)&&!sw.zhao['jianqi_zhan']){sw.zhao['jianqi_zhan']=1;addLog('在剑池中领悟剑招：剑气斩');}
  addLog('入剑池修剑一月，剑道感悟+'+g);
  backToStory('你在剑池中潜心修剑，剑气环绕，感悟大增。');renderAll();
}

/* ---------- 剑修事件触发（接入每月奇遇概率） ---------- */
var _swordEventOrig=null;
function swordTryRandomEvent(){
  if(Math.random()<0.08){swordRandomEvent();return true;}
  return false;
}

/* ========================================================================
   v1.7 扩展包「剑道天骄」—— 剑修进阶玩法
   包含：剑意进阶(1-5级)、护体剑气升级(1-10级)、飞剑养成(升级攻击)、
        剑道心法(3本)、剑冢无尽层/深渊、剑修成就系统
   状态挂在 S.sword，旧档兼容
   ======================================================================== */

/* ---------- 剑意进阶 ---------- */
var SWORD_INTENT_LV_MAX=5;
function swordIntentLvName(lv){return ['','初窥','小成','大成','圆满','臻圣'][lv]||'';}
function swordIntentBuff(intent,lv){
  var b={qxPct:0,atkPct:0,dmgRed:0,llRec:0,yaoDmg:0};
  switch(intent){
    case 'haoran': b.qxPct=0.10*lv; break;
    case 'xuesha': b.atkPct=0.08*lv; b.qxPct=-0.04*lv; break;
    case 'wuji': b.dmgRed=0.05*lv; break;
    case 'tianhe': b.llRec=0.08*lv; break;
    case 'jiesha': b.yaoDmg=0.12*lv; break;
  }
  return b;
}

/* ---------- 护体剑气升级 ---------- */
function swordZhuangLvUp(){
  var sw=swordEnsure();
  if(sw.zhuang>=10)return toast('护体剑气已达上限');
  var cost=(sw.zhuang+1)*500;
  if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
  S.lingshi-=cost; sw.zhuang++;
  addLog('护体剑气晋升为 Lv.'+sw.zhuang+'，剑气环绕更凝实。');
  renderAll();
}

/* ---------- 飞剑养成 ---------- */
function swordFlyLvUp(id){
  var sw=swordEnsure();
  var fs=FLYING_SWORDS.find(x=>x.id===id);
  if(!fs)return;
  if(!sw.flyingList.includes(id)&&(!sw.flying||sw.flying.id!==id))return toast('你未拥有此飞剑');
  var lv=(sw.flyLv&&sw.flyLv[id])||0;
  if(lv>=5)return toast('此剑已养成圆满');
  var cost=(lv+1)*800;
  var needJianwu=(lv+1)*100;
  if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
  if(S.jianwu<needJianwu)return toast('剑道感悟不足（需'+needJianwu+'）');
  S.lingshi-=cost; S.jianwu-=needJianwu;
  if(!sw.flyLv)sw.flyLv={};
  sw.flyLv[id]=lv+1;
  addLog(fs.name+'养成至 Lv.'+(lv+1)+'，剑气更锋利。');
  renderAll();
}
function swordFlyAtk(id){
  var sw=swordEnsure();
  var lv=(sw.flyLv&&sw.flyLv[id])||0;
  var fs=FLYING_SWORDS.find(x=>x.id===id);
  if(!fs)return 0;
  return fs.atk+lv*5;
}

/* ---------- 剑道心法 ---------- */
var SWORD_GONGFA=[
  {id:'gf:jianxin',name:'剑心通明诀',cost:3000,d:'剑招伤害+15%，一剑西来冷却-1月',type:'gf',key:'jianxin'},
  {id:'gf:yujian',name:'御剑遁影诀',cost:4000,d:'御剑飞行减伤提升至60%，灵力消耗-5',type:'gf',key:'yujian'},
  {id:'gf:wanjian',name:'万剑朝章诀',cost:6000,d:'万剑归宗/万剑朝宗伤害+25%',type:'gf',key:'wanjian'}
];
function renderSwordGongfa(body){
  var sw=swordEnsure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑道心法</div>';
  h+='<div class="sword-card"><div class="si-desc">剑修专属心法，习得后永久生效，在战斗与修剑中发挥威力。</div>';
  SWORD_GONGFA.forEach(function(gf){
    var got=!!(sw.gongfa&&sw.gongfa[gf.key]);
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(got?'var(--zijin-light)':'var(--card)')+';margin-bottom:6px">';
    h+='<div style="font-weight:600">'+gf.name+'</div><div class="si-desc" style="font-size:12px">'+gf.d+' · '+gf.cost+'灵石';
    if(got)h+=' · 已习得</div>';
    else h+='</div>';
    if(!got&&S.lingshi>=gf.cost)h+='<button class="cmd" style="margin-top:6px" onclick="swordLearnGongfa(\''+gf.id+'\')">习得</button>';
    else if(!got)h+='<div style="font-size:12px;color:var(--muted);margin-top:4px">灵石不足</div>';
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="cmdGo(\'back\')">返回剑修</button></div>';
  h+='</div>';
  body.innerHTML=h;
}
function swordLearnGongfa(id){
  var gf=SWORD_GONGFA.find(x=>x.id===id);
  if(!gf)return;
  var sw=swordEnsure();
  if(!sw.gongfa)sw.gongfa={};
  if(sw.gongfa[gf.key])return toast('已习得');
  if(S.lingshi<gf.cost)return toast('灵石不足');
  S.lingshi-=gf.cost;
  sw.gongfa[gf.key]=1;
  addLog('在万剑山庄习得剑道心法：'+gf.name);
  renderAll();
}

/* ---------- 剑冢深渊（无尽层） ---------- */
function swordEndlessTomb(){
  var sw=swordEnsure();
  if(sw.tombBest<10)return toast('需先通关剑冢第10层');
  var layer=sw.endlessFloor||0;
  var hp=Math.round(2400*(1+layer*0.4));
  var atk=Math.round(260*(1+layer*0.25));
  S.pendingBattle={type:'tombEndless',tombFloor:10+layer,enemy:{name:'无尽剑灵·第'+(10+layer)+'层',hp:hp,maxHp:hp,atk:atk},drop:null,endless:true,endlessLayer:layer};
  openView('story');
}
function renderSwordEndless(body){
  var sw=swordEnsure();
  var layer=sw.endlessFloor||0;
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑冢深渊（无尽）</div>';
  h+='<div class="sword-card"><div class="si-desc">通关剑冢第10层后开启。层数越高，守关剑灵越强，胜利奖励越丰厚。</div>';
  h+='<div class="sword-floor">当前深度：第'+(10+layer)+'层</div>';
  h+='<div class="si-desc">守关剑灵 HP '+Math.round(2400*(1+layer*0.4))+' · 攻击 '+Math.round(260*(1+layer*0.25))+'</div>';
  if(layer>0)h+='<div class="si-desc">累计可获：灵石 +'+Math.round(layer*500)+' · 剑悟 +'+Math.round(layer*200)+'</div>';
  h+='<div class="sword-btn-row">';
  h+='<button class="cmd" onclick="swordEndlessTomb()">入深渊迎战</button>';
  h+='<button class="cmd" onclick="cmdGo(\'back\')">返回剑修</button>';
  h+='</div>';
  h+='</div></div>';
  body.innerHTML=h;
}

/* ---------- 剑修成就 ---------- */
var SWORD_ACHIEVES=[
  {id:'ach:zhao1',name:'初窥剑门',cond:function(s){var sw=swordEnsure();return Object.keys(sw.zhao||{}).length>=1;},rew:'灵石+200'},
  {id:'ach:zhao3',name:'剑招三通',cond:function(s){var sw=swordEnsure();return Object.keys(sw.zhao||{}).length>=3;},rew:'灵石+500'},
  {id:'ach:fly1',name:'御剑飞行',cond:function(s){var sw=swordEnsure();return !!sw.flying;},rew:'灵石+300'},
  {id:'ach:tomb10',name:'剑冢通关',cond:function(s){var sw=swordEnsure();return sw.tombBest>=10;},rew:'灵石+1000'},
  {id:'ach:intent',name:'剑意觉醒',cond:function(s){var sw=swordEnsure();return !!sw.intent;},rew:'灵石+400'},
  {id:'ach:zhuang5',name:'护体圆满',cond:function(s){var sw=swordEnsure();return sw.zhuang>=5;},rew:'灵石+800'}
];
function swordCheckAchieves(){
  var sw=swordEnsure();
  if(!sw.achieves)sw.achieves={};
  var newly=[];
  SWORD_ACHIEVES.forEach(function(a){
    if(sw.achieves[a.id])return;
    if(a.cond(S)){
      sw.achieves[a.id]=1;newly.push(a);
    }
  });
  newly.forEach(function(a){
    var m=a.rew.match(new RegExp("灵石\\+(\\d+)"));
    if(m){S.lingshi+=parseInt(m[1]);}
    addLog('【剑修成就】'+a.name+'：'+a.rew);
  });
  return newly;
}
function renderSwordAchieves(body){
  var sw=swordEnsure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑修成就</div>';
  h+='<div class="sword-card"><div class="si-desc">完成剑道里程碑，获得灵石奖励。</div>';
  SWORD_ACHIEVES.forEach(function(a){
    var got=!!(sw.achieves&&sw.achieves[a.id]);
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(got?'var(--zijin-light)':'#f5f3ed')+';margin-bottom:6px">';
    h+='<div style="font-weight:600">'+a.name+(got?'   ✔':'')+'</div>';
    h+='<div class="si-desc" style="font-size:12px">奖励：'+a.rew+(got?' · 已领取':'')+'</div>';
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="cmdGo(\'back\')">返回剑修</button></div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 剑冢深渊战斗奖励结算 ---------- */
var _origEndBattle=null;
function swordEndlessAward(enemy){
  var sw=swordEnsure();
  if(!enemy.endless)return;
  var layer=enemy.endlessLayer||0;
  sw.endlessFloor=Math.max(sw.endlessFloor||0,layer+1);
  var stone=Math.round((layer+1)*500);
  var jianwu=Math.round((layer+1)*200);
  S.lingshi+=stone; S.jianwu+=jianwu;
  addLog('斩杀无尽剑灵·第'+(10+layer)+'层，获得灵石+'+stone+'、剑悟+'+jianwu+'，深渊深度推进至第'+(10+sw.endlessFloor)+'层。');
}

/* ========================================================================
   v2.0 扩展包「洪荒纪元·诸天万界」—— 大型世界观扩展
   包含：洪荒模式、妖族系统、巫妖大战、上古秘境、洪荒法宝、
        洪荒血脉、太古战场、天道崩塌、混沌重生
   状态挂在 S.honghuang，旧档兼容
   ======================================================================== */

/* ---------- 洪荒模式标志 ---------- */
function isHonghuang(){return S.mode==='honghuang'}
function isPrimordial(){return S.flags.primordialAge}

/* ---------- 洪荒状态初始化 ---------- */
function initHonghuang(){
  if(!isHonghuang())return;
  S.honghuang={
    bloodline:null,bloodlineLv:0,
    demonPath:null,witchPath:null,
    primordialArtifacts:[],
    warCamp:null,warRep:0,warKills:0,
    tribulationCount:0,
    heavenDao:100,
    chaosEyes:0,
    ancientMemory:false,
    primordialAge:S.year<=1
  };
  // 洪荒起始天赋
  S.stats.daoxin=Math.min(modeCap(),S.stats.daoxin+5);
  S.stats.xianyuan=Math.min(modeCap(),S.stats.xianyuan+5);
  addLog('洪荒纪元开启，天道初分，万物竞发。');
}

/* ---------- 妖族系统 ---------- */
var DEMON_BLOODLINES={
  zuwu:{name:'祖巫血脉',desc:'力大无穷，肉身无双，气血+30%，攻击+20%',coef:1.3,skills:['dacheng','wushen','poyu']},
  donghuang:{name:'东皇血脉',desc:'妖族皇者，灵力+40%，妖法威力+25%',coef:1.4,skills:['donghuang','zhoutian','xingchen']},
  feiyi:{name:'飞翼血脉',desc:'速度极快，遁速+50%，闪避+20%',coef:1.2,skills:['feiyi','kunpeng','lving']},
  jiuyou:{name:'九幽血脉',desc:'幽冥之力，对鬼魂伤害+50%，可驱使阴魂',coef:1.35,skills:['jiuyou','youming','guhun']},
  qingluan:{name:'青鸾血脉',desc:'凤凰后裔，复活能力，气血恢复+30%',coef:1.25,skills:['qingluan','fenghuang','nian rebirth']}
};
function unlockDemonBloodline(id){
  if(!S.honghuang)return;
  var bl=DEMON_BLOODLINES[id];
  if(!bl)return;
  S.honghuang.bloodline=id;
  S.honghuang.bloodlineLv=1;
  S.lgCoef=bl.coef;
  addLog('觉醒妖族血脉：'+bl.name);
  S.honghuang.skills=bl.skills.slice();
}
function demonBloodlineUp(){
  if(!S.honghuang||!S.honghuang.bloodline)return;
  var lv=S.honghuang.bloodlineLv;
  if(lv>=10)return toast('血脉已至完美');
  var cost=(lv+1)*2000;
  if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
  S.lingshi-=cost;
  S.honghuang.bloodlineLv++;
  S.lgCoef=DEMON_BLOODLINES[S.honghuang.bloodline].coef+0.05*(lv+1);
  addLog('妖族血脉进阶至 Lv.'+(lv+1));
  renderAll();
}

/* ---------- 巫妖系统 ---------- */
var WITCH_PATHS={
  wu:{name:'巫族',desc:'肉身成圣，近战无双，气血+50%，防御+30%',skills:['wushen','poyu','dacheng']},
  yao:{name:'妖族',desc:'法术通玄，远程无敌，灵力+50%，法术+30%',skills:['yaoshu','huanshi','xingchen']}
};
function chooseWarCamp(camp){
  if(!S.honghuang)return;
  S.honghuang.warCamp=camp;
  S.honghuang.warRep=0;
  S.honghuang.warKills=0;
  if(camp==='witch'){
    S.maxQX=Math.round(S.maxQX*1.5);
    S.qixue=S.maxQX;
    S.honghuang.witchPath='wu';
  }else if(camp==='demon'){
    S.maxLL=Math.round(S.maxLL*1.5);
    S.lingli=S.maxLL;
    S.honghuang.demonPath='yao';
  }
  addLog('加入'+WITCH_PATHS[camp].name+'阵营，巫妖大战一触即发。');
  renderAll();
}
function warProgress(){
  if(!S.honghuang||S.honghuang.warRep>=1000){
    triggerEvent('wuyao_end');
    return;
  }
  var gain=rnd(50)+S.realm*20+S.jian*10;
  S.honghuang.warRep+=gain;
  S.honghuang.warKills+=rnd(5)+S.realm;
  addLog('巫妖战场厮杀，战功+'+gain+'，杀敌'+S.honghuang.warKills);
  if(S.honghuang.warRep>=1000){
    addLog('巫妖大战结束，天道崩塌，洪荒进入新纪元！');
    S.flags.primordialAge=false;
    S.flags.postPrimordial=true;
    S.honghuang.tribulationCount++;
    triggerEvent('tiandao_collapse');
  }
  renderAll();
}

/* ---------- 洪荒法宝系统 ---------- */
var PRIMORDIAL_ARTIFACTS={
  zhuxian:{name:'诛仙剑',desc:'洪荒第一杀剑，攻击+100%，暴击+50%',type:'weapon',rarity:'legendary',atk:100,crit:0.5},
  taie:{name:'太阿剑',desc:'上古神剑，攻击+80%，剑意伤害+30%',type:'weapon',rarity:'epic',atk:80,jianBonus:0.3},
  kunwu:{name:'昆吾剑',desc:'削铁如泥，攻击+60%，破甲+40%',type:'weapon',rarity:'rare',atk:60,pierce:0.4},
  xuanyuan:{name:'轩辕剑',desc:'人族圣剑，攻击+90%，对妖族+50%',type:'weapon',rarity:'legendary',atk:90,demonBonus:0.5},
  fuxi:{name:'伏羲琴',desc:'上古神器，法术+80%，控制+60%',type:'artifact',rarity:'legendary',spellBonus:0.8,control:0.6},
  kunlun:{name:'昆仑镜',desc:'上古神器，防御+70%，闪避+40%',type:'artifact',rarity:'epic',defBonus:0.7,dodge:0.4},
  taiji:{name:'太极图',desc:'上古神器，平衡攻防，攻防各+40%',type:'artifact',rarity:'legendary',atkBonus:0.4,defBonus:0.4},
  chaos:{name:'混沌珠',desc:'混沌至宝，全属性+30%，无视防御',type:'chaos',rarity:'mythic',allBonus:0.3,ignoreDef:true},
  yinYang:{name:'阴阳镜',desc:'阴阳之力，反弹30%伤害',type:'artifact',rarity:'epic',reflect:0.3},
  liuren:{name:'六道轮回盘',desc:'轮回之力，复活一次',type:'artifact',rarity:'legendary',revive:true}
};
function obtainArtifact(id){
  if(!S.honghuang)return;
  var art=PRIMORDIAL_ARTIFACTS[id];
  if(!art)return;
  if(S.honghuang.primordialArtifacts.includes(id))return toast('已拥有此宝');
  S.honghuang.primordialArtifacts.push(id);
  S.flags.artifactEquipped=id;
  addLog('获得洪荒法宝：'+art.name+'（'+art.rarity+'）');
  // 应用属性加成
  if(art.atk)S.weaponAtk+=art.atk;
  if(art.spellBonus)S.flags.spellMastery=(S.flags.spellMastery||0)+art.spellBonus;
  if(art.defBonus)S.buffs.physique=(S.buffs.physique||1)+art.defBonus;
  renderAll();
}
function artifactBonus(type){
  if(!S.honghuang||!S.flags.artifactEquipped)return 0;
  var art=PRIMORDIAL_ARTIFACTS[S.flags.artifactEquipped];
  if(!art)return 0;
  switch(type){
    case 'atk': return art.atkBonus||0;
    case 'def': return art.defBonus||0;
    case 'spell': return art.spellBonus||0;
    case 'demon': return art.demonBonus||0;
    case 'crit': return art.crit||0;
    case 'dodge': return art.dodge||0;
    case 'pierce': return art.pierce||0;
    case 'reflect': return art.reflect||0;
    case 'all': return art.allBonus||0;
    default: return 0;
  }
}

/* ---------- 洪荒秘境系统 ---------- */
var PRIMORDIAL_REALMS=[
  {id:'buzhou',name:'不周山',desc:'洪荒第一高山，天柱所在',level:1,enemies:['山神','石怪','天兵'],boss:'共工',reward:{xp:500,lingshi:2000,artifact:'kunwu'}},
  {id:'bishen',name:'北冥之地',desc:'鲲鹏所居，幽冥之门',level:5,enemies:['鲲鹏','水怪','冥兵'],boss:'鲲鹏',reward:{xp:1000,lingshi:5000,artifact:'kunlun'}},
  {id:'kunlun',name:'昆仑墟',desc:'万山之祖，仙境所在',level:10,enemies:['仙鹤','灵兽','守卫'],boss:'西王母',reward:{xp:2000,lingshi:10000,artifact:'taiji'}},
  {id:'chaos',name:'混沌之地',desc:'天地未分之处，危险与机遇并存',level:20,enemies:['混沌兽','时空兽','虚空兽'],boss:'混沌老祖',reward:{xp:5000,lingshi:50000,artifact:'chaos'}},
  {id:'reincarnation',name:'六道轮回',desc:'生死轮回之地，超脱之所',level:30,enemies:['判官','孟婆','鬼将'],boss:'阎罗王',reward:{xp:10000,lingshi:100000,artifact:'liuren'}}
];
function enterPrimordialRealm(realmId){
  if(!S.honghuang)return;
  var realm=PRIMORDIAL_REALMS.find(r=>r.id===realmId);
  if(!realm)return;
  if(S.realm<realm.level)return toast('境界不足（需'+REALMS[realm.level]+'）');
  S.view='primordial:realm:'+realmId;
  renderAll();
}
function primordialRealmBattle(realmId,stage){
  var realm=PRIMORDIAL_REALMS.find(r=>r.id===realmId);
  if(!realm)return;
  if(stage==='boss'){
    S.battle=makeBattle({name:realm.boss,hp:500*S.realm,atk:30*S.realm,def:10*S.realm,exp:realm.reward.xp,drops:[realm.reward.artifact]});
  }else{
    var enemyName=realm.enemies[rnd(realm.enemies.length)-1];
    S.battle=makeBattle({name:enemyName,hp:100*S.realm,atk:10*S.realm,def:5*S.realm,exp:Math.floor(realm.reward.xp/5),drops:[]});
  }
  renderAll();
}

/* ---------- 洪荒天道系统 ---------- */
function heavenDaoUpdate(){
  if(!S.honghuang)return;
  var change=0;
  // 击杀妖族/巫族影响天道
  if(S.honghuang.warCamp==='witch'&&S.honghuang.warKills>0){
    change-=S.honghuang.warKills*0.1;
  }else if(S.honghuang.warCamp==='demon'&&S.honghuang.warKills>0){
    change+=S.honghuang.warKills*0.1;
  }
  // 获得法宝影响天道
  change+=S.honghuang.primordialArtifacts.length*5;
  S.honghuang.heavenDao=Math.max(0,Math.min(200,S.honghuang.heavenDao+change));
  if(S.honghuang.heavenDao<=0){
    triggerEvent('tiandao_collapse');
  }
}
function tiandaoReborn(){
  if(!S.honghuang)return;
  S.honghuang.heavenDao=100;
  S.honghuang.tribulationCount++;
  S.flags.primordialAge=false;
  S.flags.postPrimordial=true;
  addLog('天道重生，洪荒进入新纪元（第'+S.honghuang.tribulationCount+'纪元）。');
  // 纪元奖励
  S.stats.daoxin=Math.min(modeCap(),S.stats.daoxin+3);
  S.stats.xianyuan=Math.min(modeCap(),S.stats.xianyuan+3);
  S.lingshi+=10000;
  addLog('纪元更迭奖励：道心+3，仙缘+3，灵石+10000');
}

/* ---------- 洪荒奇遇系统 ---------- */
var PRIMORDIAL_EVENTS=[
  {id:'primordial_artifact_find',title:'洪荒遗宝',text:'你在远古遗迹中发现一件洪荒法宝的气息。',choices:[
    {label:'深入探索',tag:'feng',r:s=>{if(chance(40+s.stats.xianyuan*2)){obtainArtifact('zhuxian');return'获得诛仙剑！'}s.qixue-=s.maxQX*.3;return'探索失败，受到重创（气血-30%）'}},
    {label:'谨慎退出',tag:'ping',r:s=>'你谨慎地退出了遗迹'}
  ]},
  {id:'primordial_bloodline_awaken',title:'血脉觉醒',text:'你的血脉中沉睡的洪荒之力开始苏醒。',choices:[
    {label:'主动引动',tag:'ji',r:s=>{if(isHonghuang()){var bl=pick(Object.keys(DEMON_BLOODLINES));unlockDemonBloodline(bl);return'觉醒血脉：'+DEMON_BLOODLINES[bl].name}return'血脉之力沉寂，未能觉醒'}},
    {label:'压制血脉',tag:'ping',r:s=>'你压制住血脉的躁动'}
  ]},
  {id:'primordial_tribulation',title:'洪荒天劫',text:'天道感应到你的存在，降下洪荒天劫。',choices:[
    {label:'硬抗天劫',tag:'xiong',r:s=>{
      var rate=30+s.realm*5+s.stats.daoxin*2;
      if(chance(rate)){S.stats.daoxin=Math.min(modeCap(),S.stats.daoxin+5);return'天劫渡过，道心+5'}
      s.qixue-=s.maxQX*.5;s.status.injury+=10;return'天劫重创，气血-50%，重伤'
    }},
    {label:'以功德抵御',tag:'qing',r:s=>{
      if(s.gongde>=100){s.gongde-=100;return'功德抵御天劫，功德-100，安全渡过'}
      return'功德不足，天劫降临，气血-30%'
    }}
  ]}
];

/* ---------- 洪荒子视图渲染 ---------- */
function renderPrimordialView(body){
  var hh=S.honghuang;
  if(!hh){body.innerHTML='<div class="p-body">非洪荒模式不可进入</div>';return}
  var h='<div class="sword-view">';
  // 血脉信息
  h+='<div class="sword-section"><div class="sword-section-title">洪荒血脉</div>';
  if(hh.bloodline){
    var bl=DEMON_BLOODLINES[hh.bloodline];
    h+='<div class="sword-card"><h3>'+bl.name+' Lv.'+hh.bloodlineLv+'</h3><div class="si-desc">'+bl.desc+'</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="demonBloodlineUp()">血脉进阶（需'+(hh.bloodlineLv+1)*2000+'灵石）</button></div>';
  }else{
    h+='<div class="sword-card"><div class="si-desc">尚未觉醒血脉，可通过洪荒奇遇或灵石觉醒。</div></div>';
  }
  h+='</div>';
  // 巫妖阵营
  h+='<div class="sword-section"><div class="sword-section-title">巫妖阵营</div>';
  if(hh.warCamp){
    var wp=WITCH_PATHS[hh.warCamp];
    h+='<div class="sword-card"><h3>'+wp.name+' · 战功 '+hh.warRep+'/1000</h3><div class="si-desc">'+wp.desc+'</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="warProgress()">巫妖战场厮杀（推进战功）</button></div>';
  }else{
    h+='<div class="sword-card"><h3>选择阵营</h3><div class="si-desc">巫妖大战将至，选择你的阵营。</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="chooseWarCamp(\'witch\')">加入巫族（肉身成圣）</button>';
    h+='<button class="cmd" style="margin-top:6px" onclick="chooseWarCamp(\'demon\')">加入妖族（法术通玄）</button></div>';
  }
  h+='</div>';
  // 洪荒法宝
  h+='<div class="sword-section"><div class="sword-section-title">洪荒法宝</div>';
  h+='<div class="sword-card">';
  if(hh.primordialArtifacts.length>0){
    hh.primordialArtifacts.forEach(function(aid){
      var art=PRIMORDIAL_ARTIFACTS[aid];
      h+='<div style="padding:8px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;background:var(--zijin-light)">';
      h+='<div style="font-weight:600;color:var(--zijin)">'+art.name+'</div>';
      h+='<div class="si-desc" style="font-size:12px">'+art.desc+'</div></div>';
    });
  }else{
    h+='<div class="si-desc">尚未获得洪荒法宝，可通过洪荒秘境或奇遇获得。</div>';
  }
  h+='</div></div>';
  // 洪荒秘境
  h+='<div class="sword-section"><div class="sword-section-title">洪荒秘境</div>';
  PRIMORDIAL_REALMS.forEach(function(r){
    var canEnter=S.realm>=r.level;
    h+='<div class="sword-card"><h3>'+r.name+'（需'+REALMS[r.level]+'）</h3><div class="si-desc">'+r.desc+'</div>';
    if(canEnter){
      h+='<button class="cmd" style="margin-top:8px" onclick="enterPrimordialRealm(\''+r.id+'\')">进入秘境</button>';
    }else{
      h+='<div style="font-size:12px;color:var(--muted);margin-top:4px">境界不足</div>';
    }
    h+='</div>';
  });
  h+='</div>';
  // 天道状态
  h+='<div class="sword-section"><div class="sword-section-title">天道状态</div>';
  h+='<div class="sword-card"><h3>天道值：'+hh.heavenDao.toFixed(0)+'/200</h3><div class="si-desc">';
  if(hh.heavenDao<=0){
    h+='<span style="color:var(--zhusha)">天道崩塌，洪荒进入新纪元</span>';
  }else{
    h+='<span style="color:var(--qingyu)">天道运转正常</span>';
  }
  h+='</div></div></div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 洪荒秘境视图 ---------- */
function renderPrimordialRealmView(body,realmId){
  var realm=PRIMORDIAL_REALMS.find(r=>r.id===realmId);
  if(!realm){body.innerHTML='<div class="p-body">秘境不存在</div>';return}
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">'+realm.name+'</div>';
  h+='<div class="sword-card"><div class="si-desc">'+realm.desc+'</div>';
  h+='<div style="margin-top:10px">';
  realm.enemies.forEach(function(enemy,i){
    h+='<button class="cmd" style="margin-bottom:6px" onclick="primordialRealmBattle(\''+realmId+'\',\'enemy\')">挑战'+enemy+'</button>';
  });
  h+='<button class="cmd" style="background:var(--zhusha);color:white" onclick="primordialRealmBattle(\''+realmId+'\',\'boss\')">挑战Boss：'+realm.boss+'</button>';
  h+='</div></div></div></div>';
  body.innerHTML=h;
}

/* ---------- 子视图注册 ---------- */
var _primordialRV=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='primordial'){panel.classList.add('xuanzi');title.textContent='洪荒';renderPrimordialView(body);return}
  if(v.indexOf('primordial:realm:')===0){var rid=v.split(':')[2];panel.classList.add('xuanzi');title.textContent='洪荒秘境';renderPrimordialRealmView(body,rid);return}
  return _primordialRV(panel,title,body,v);
};

/* ---------- 洪荒奇遇接入 ---------- */
var _primordialEventOrig=null;
function primordialTryEvent(){
  if(!isHonghuang())return false;
  if(Math.random()<0.12){
    var ev=PRIMORDIAL_EVENTS[Math.floor(Math.random()*PRIMORDIAL_EVENTS.length)];
    triggerEvent(ev.id);
    return true;
  }
  return false;
}

/* ---------- 洪荒命令路由 ---------- */
var _primordialCmdOrig=null;
function primordialCmd(k,v,p){
  if(k==='primordial'){
    if(v==='panel'){openView('primordial');return true;}
    if(v==='demonUp'){demonBloodlineUp();return true;}
    if(v==='warCamp'){chooseWarCamp(p&&p[0]);return true;}
    if(v==='warProgress'){warProgress();return true;}
    return true;
  }
  if(k==='primordialRealm'){
    var rid=p&&p[0];
    if(v==='enter'){enterPrimordialRealm(rid);return true;}
    return true;
  }
  return false;
}

/* ---------- 洪荒事件注册 ---------- */
var _primordialEvents={};
PRIMORDIAL_EVENTS.forEach(function(ev){_primordialEvents[ev.id]=ev});

/* ---------- 洪荒初始化钩子 ---------- */
var _primordialInitOrig=null;
function primordialInitOnRender(){
  if(S&&isHonghuang()&&!S.honghuang)initHonghuang();
}
var _primordialRenderOrig=renderAll;
renderAll=function(){
  primordialInitOnRender();
  var sw=S&&S.sword?swordEnsure():null;
  if(sw){sw.flyLv=sw.flyLv||{};sw.gongfa=sw.gongfa||{};sw.achieves=sw.achieves||{};}
  return _primordialRenderOrig();
};

/* ---------- 洪荒每月结算 ---------- */
var _primordialMonthOrig=advanceMonth;
advanceMonth=function(){
  var r=_primordialMonthOrig();
  if(r===false||S.dead)return r;
  if(isHonghuang()&&S.honghuang){
    heavenDaoUpdate();
    // 洪荒奇遇概率提升
    if(primordialTryEvent())return r;
  }
  return r;
};

/* ---------- 洪荒事件扩展 ---------- */
var _primordialEventOrig2=null;
function primordialEventCheck(){
  if(!isHonghuang())return false;
  if(S.honghuang&&S.honghuang.warCamp&&S.honghuang.warRep>=1000){
    triggerEvent('wuyao_end');
    return true;
  }
  if(S.honghuang&&S.honghuang.heavenDao<=0){
    triggerEvent('tiandao_collapse');
    return true;
  }
  return false;
}

/* ---------- 洪荒奇遇事件定义 ---------- */
var PRIMORDIAL_EVENT_DEFS={
  wuyao_end:{tag:'event',title:'巫妖大战终章',text:'巫妖两族大战进入尾声，天道崩塌在即。',choices:[
    {label:'见证历史',tag:'event',r:s=>{s.stats.daoxin=Math.min(modeCap(),s.stats.daoxin+5);return'见证洪荒大事，道心+5'}}
  ]},
  tiandao_collapse:{tag:'event',title:'天道崩塌',text:'洪荒天道崩塌，天地重归混沌，新纪元即将开启。',choices:[
    {label:'迎接新纪元',tag:'event',r:s=>{tiandaoReborn();return'洪荒进入新纪元，获得纪元奖励'}}
  ]}
};

/* ---------- 洪荒事件接入 ---------- */
var _primordialEventOrig3=null;
var _origChooseEvent=chooseEvent;
chooseEvent=function(id,idx){
  if(PRIMORDIAL_EVENT_DEFS[id]){
    var ev=PRIMORDIAL_EVENT_DEFS[id];
    S.curEvent={id:id,title:ev.title,text:ev.text,choices:ev.choices};
    renderAll();
    return true;
  }
  return _origChooseEvent(id,idx);
};

/* ---------- 洪荒扩展完成标记 ---------- */
if(typeof S!=='undefined'&&S)S.honghuangExtended=true;

/* ========================================================================
   v2.0 扩展包「诸天万界·仙界征途」—— 仙界飞升后玩法
   包含：仙界地图、仙界宗门、仙术系统、仙界秘境、仙界大战
   状态挂在 S.immortal，旧档兼容
   ======================================================================== */

/* ---------- 仙界状态初始化 ---------- */
function initImmortal(){
  if(!S.flags.ascended)return;
  if(!S.immortal){
    S.immortal={
      realm:0,sub:0,
      immortalSect:null,
      immortalArts:[],
      immortalArtifacts:[],
      xianyu:0,  // 仙域贡献
      heavenCourt:0,  // 天庭声望
      demonRealmWar:0  // 魔界战争进度
    };
    addLog('飞升仙界，仙途开启。');
    S.realm=0;S.sub=0;S.xiuwei=0;
    S.maxQX=Math.round(S.maxQX*2);
    S.maxLL=Math.round(S.maxLL*2);
    S.qixue=S.maxQX;
    S.lingli=S.maxLL;
    S.shouyuan+=1000;
    addLog('仙界灵气浓郁，气血灵力上限翻倍，寿元+1000。');
  }
}

/* ---------- 仙界境界体系 ---------- */
var IMMORTAL_REALMS=['仙人','真仙','金仙','太乙','大罗','道祖'];
var IMMORTAL_SUBS=['初期','中期','后期','圆满'];
function immortalRealmName(){
  if(!S.immortal)return '凡人';
  var r=Number(S.immortal.realm);if(!isFinite(r)||r<0)r=0;r=Math.min(r,IMMORTAL_REALMS.length-1);
  var sb=Number(S.immortal.sub);if(!isFinite(sb)||sb<0)sb=0;sb=Math.min(sb,IMMORTAL_SUBS.length-1);
  return IMMORTAL_REALMS[r]+'·'+IMMORTAL_SUBS[sb];
}
function immortalNeed(){
  if(!S.immortal)return 1000;
  var r=Number(S.immortal.realm);if(!isFinite(r)||r<0)r=0;
  var sb=Number(S.immortal.sub);if(!isFinite(sb)||sb<0)sb=0;
  return Math.floor(1000*Math.pow(3,r+sb/4));
}

/* ---------- 仙界宗门 ---------- */
var IMMORTAL_SECTS=[
  {id:'taixu',name:'太虚仙宗',desc:'仙界正道魁首，剑修圣地',skills:['taixu','wujian','xukong']},
  {id:'qingyun',name:'青云仙宗',desc:'飞升者首选，包容万象',skills:['qingyun','jianqi','lingyun']},
  {id:'mingwang',name:'冥王殿',desc:'幽冥仙界，掌控生死',skills:['mingwang','guihun','shensi']},
  {id:'yaozu',name:'妖祖庭',desc:'仙界妖族，万妖朝宗',skills:['yaozu','yaoshu','huanshi']}
];
function joinImmortalSect(id){
  if(!S.immortal)return;
  var sect=IMMORTAL_SECTS.find(s=>s.id===id);
  if(!sect)return;
  S.immortal.immortalSect=id;
  S.immortal.immortalArts=sect.skills.slice();
  addLog('加入'+sect.name+'，仙界宗门确立。');
  renderAll();
}
function immortalSectUp(){
  if(!S.immortal||!S.immortal.immortalSect)return;
  var cost=(S.immortal.sub+1)*5000;
  if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
  S.lingshi-=cost;
  if(typeof S.immortal.realm!=='number'||!isFinite(S.immortal.realm))S.immortal.realm=0;
  S.immortal.sub++;
  if(S.immortal.sub>=4){S.immortal.sub=0;S.immortal.realm++}
  if(S.immortal.realm>5)S.immortal.realm=5;
  if(S.immortal.sub>3)S.immortal.sub=3;
  S.maxQX=Math.round(S.maxQX*1.2);
  S.maxLL=Math.round(S.maxLL*1.2);
  S.qixue=S.maxQX;S.lingli=S.maxLL;
  addLog('仙界修为精进，晋升'+immortalRealmName());
  renderAll();
}

/* ---------- 仙术系统 ---------- */
var IMMORTAL_ARTS={
  xianjian:{name:'仙剑术',desc:'仙界剑法，攻击+50%',cost:5000},
  xianfu:{name:'仙符术',desc:'仙界符法，法术+50%',cost:5000},
  xianlian:{name:'仙炼术',desc:'仙界炼丹，炼丹+2级',cost:8000},
  xianzhi:{name:'仙识术',desc:'仙界神识，神识+10',cost:5000},
  xianshen:{name:'仙身术',desc:'仙界炼体，气血+50%',cost:8000},
  xiandun:{name:'仙遁术',desc:'仙界遁法，遁速+10',cost:5000}
};
function learnImmortalArt(id){
  if(!S.immortal)return;
  var art=IMMORTAL_ARTS[id];
  if(!art)return;
  if(S.immortal.immortalArts.includes(id))return toast('已学会此仙术');
  if(S.lingshi<art.cost)return toast('灵石不足（需'+art.cost+'）');
  S.lingshi-=art.cost;
  S.immortal.immortalArts.push(id);
  addLog('习得仙术：'+art.name);
  // 应用效果
  switch(id){
    case 'xianjian':S.weaponAtk+=50;break;
    case 'xianfu':S.flags.spellMastery=(S.flags.spellMastery||0)+0.5;break;
    case 'xianlian':S.skills.alchemy+=2;break;
    case 'xianzhi':S.stats.shenshi=Math.min(modeCap(),S.stats.shenshi+10);break;
    case 'xianshen':S.maxQX=Math.round(S.maxQX*1.5);S.qixue=S.maxQX;break;
    case 'xiandun':S.stats.dunsu=Math.min(modeCap(),S.stats.dunsu+10);break;
  }
  renderAll();
}

/* ---------- 仙界秘境 ---------- */
var IMMORTAL_REALMS_DATA=[
  {id:'lingyu',name:'灵域',desc:'仙界灵气汇聚之地',level:0,enemies:['仙兽','灵妖','守卫'],boss:'灵域之主',reward:{xp:2000,lingshi:10000}},
  {id:'douluo',name:'斗罗场',desc:'仙界斗法之地',level:2,enemies:['斗仙','战仙','武仙'],boss:'斗罗仙尊',reward:{xp:5000,lingshi:50000}},
  {id:'xinghai',name:'星海',desc:'仙界星海，星辰之力',level:4,enemies:['星兽','星仙','星灵'],boss:'星海仙帝',reward:{xp:10000,lingshi:100000}},
  {id:'hundun',name:'混沌海',desc:'仙界边缘，混沌之力',level:6,enemies:['混沌兽','混沌仙','混沌灵'],boss:'混沌仙祖',reward:{xp:50000,lingshi:500000}}
];
function enterImmortalRealm(realmId){
  if(!S.immortal)return;
  var realm=IMMORTAL_REALMS_DATA.find(r=>r.id===realmId);
  if(!realm)return;
  if(S.immortal.realm<realm.level)return toast('仙界境界不足');
  S.view='immortal:realm:'+realmId;
  renderAll();
}
function immortalRealmBattle(realmId,isBoss){
  var realm=IMMORTAL_REALMS_DATA.find(r=>r.id===realmId);
  if(!realm)return;
  if(isBoss){
    S.battle=makeBattle({name:realm.boss,hp:1000*S.immortal.realm,atk:50*S.immortal.realm,def:20*S.immortal.realm,exp:realm.reward.xp,drops:[]});
  }else{
    var enemy=realm.enemies[rnd(realm.enemies.length)-1];
    S.battle=makeBattle({name:enemy,hp:200*S.immortal.realm,atk:20*S.immortal.realm,def:10*S.immortal.realm,exp:Math.floor(realm.reward.xp/5),drops:[]});
  }
  renderAll();
}

/* ---------- 仙界大战系统 ---------- */
var IMMORTAL_WARS={
  demonRealm:{name:'魔界入侵',desc:'魔界大军进攻仙界',enemy:'魔族',reward:{xp:10000,lingshi:100000,artifact:'xianjian'}},
  chaosRealm:{name:'混沌入侵',desc:'混沌生物入侵仙界',enemy:'混沌兽',reward:{xp:50000,lingshi:500000,artifact:'hundun'}},
  ancientWar:{name:'上古仙魔大战',desc:'上古时代的仙魔大战再现',enemy:'上古魔神',reward:{xp:100000,lingshi:1000000,artifact:'taixu'}}
};
function immortalWarProgress(warId){
  if(!S.immortal)return;
  var war=IMMORTAL_WARS[warId];
  if(!war)return;
  var gain=rnd(100)+S.immortal.realm*50;
  S.immortal.demonRealmWar+=gain;
  addLog('仙界大战厮杀，战功+'+gain);
  if(S.immortal.demonRealmWar>=1000){
    S.immortal.demonRealmWar=0;
    S.immortal.heavenCourt+=100;
    S.lingshi+=war.reward.lingshi;
    addLog('仙界大战胜利！获得'+war.reward.lingshi+'灵石，天庭声望+100。');
    if(war.reward.artifact){
      S.immortal.immortalArtifacts.push(war.reward.artifact);
      addLog('获得仙界至宝：'+war.reward.artifact);
    }
  }
  renderAll();
}

/* ---------- 仙界子视图渲染 ---------- */
function renderImmortalView(body){
  var im=S.immortal;
  if(!im){body.innerHTML='<div class="p-body">尚未飞升仙界</div>';return}
  var h='<div class="sword-view">';
  // 仙界境界
  h+='<div class="sword-section"><div class="sword-section-title">仙界境界</div>';
  h+='<div class="sword-card"><h3>'+immortalRealmName()+'</h3><div class="si-desc">飞升仙界后，修为归零重修，境界体系独立于凡间。</div>';
  h+='<div style="margin-top:8px;font-family:var(--sans);font-size:12px;color:var(--muted)">仙界修为：'+S.xiuwei.toFixed(0)+'/'+immortalNeed()+'</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="immortalSectUp()">仙界修炼（需'+(im.sub+1)*5000+'灵石）</button></div>';
  h+='</div>';
  // 仙界宗门
  h+='<div class="sword-section"><div class="sword-section-title">仙界宗门</div>';
  if(im.immortalSect){
    var sect=IMMORTAL_SECTS.find(s=>s.id===im.immortalSect);
    h+='<div class="sword-card"><h3>'+sect.name+'</h3><div class="si-desc">'+sect.desc+'</div></div>';
  }else{
    h+='<div class="sword-card"><h3>选择仙界宗门</h3><div class="si-desc">飞升仙界后需加入宗门。</div>';
    IMMORTAL_SECTS.forEach(function(s){
      h+='<button class="cmd" style="margin-top:6px" onclick="joinImmortalSect(\''+s.id+'\')">加入'+s.name+'</button>';
    });
    h+='</div>';
  }
  h+='</div>';
  // 仙术
  h+='<div class="sword-section"><div class="sword-section-title">仙术</div>';
  h+='<div class="sword-card">';
  Object.keys(IMMORTAL_ARTS).forEach(function(aid){
    var art=IMMORTAL_ARTS[aid];
    var learned=im.immortalArts.includes(aid);
    h+='<div style="padding:8px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;background:'+(learned?'var(--zijin-light)':'var(--card)')+'">';
    h+='<div style="font-weight:600">'+art.name+(learned?' ✓已学会':'')+'</div>';
    h+='<div class="si-desc" style="font-size:12px">'+art.desc+' · '+art.cost+'灵石</div>';
    if(!learned&&S.lingshi>=art.cost){
      h+='<button class="cmd" style="margin-top:6px" onclick="learnImmortalArt(\''+aid+'\')">学习</button>';
    }
    h+='</div>';
  });
  h+='</div></div>';
  // 仙界秘境
  h+='<div class="sword-section"><div class="sword-section-title">仙界秘境</div>';
  IMMORTAL_REALMS_DATA.forEach(function(r){
    var canEnter=im.realm>=r.level;
    h+='<div class="sword-card"><h3>'+r.name+'（需'+IMMORTAL_REALMS[r.level]+'）</h3><div class="si-desc">'+r.desc+'</div>';
    if(canEnter){
      h+='<button class="cmd" style="margin-top:8px" onclick="enterImmortalRealm(\''+r.id+'\')">进入秘境</button>';
    }else{
      h+='<div style="font-size:12px;color:var(--muted);margin-top:4px">境界不足</div>';
    }
    h+='</div>';
  });
  h+='</div>';
  // 仙界大战
  h+='<div class="sword-section"><div class="sword-section-title">仙界大战</div>';
  Object.keys(IMMORTAL_WARS).forEach(function(wid){
    var war=IMMORTAL_WARS[wid];
    h+='<div class="sword-card"><h3>'+war.name+'</h3><div class="si-desc">'+war.desc+'</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="immortalWarProgress(\''+wid+'\')">参与大战（推进战功）</button></div>';
  });
  h+='</div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 仙界秘境视图 ---------- */
function renderImmortalRealmView(body,realmId){
  var realm=IMMORTAL_REALMS_DATA.find(r=>r.id===realmId);
  if(!realm){body.innerHTML='<div class="p-body">秘境不存在</div>';return}
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">'+realm.name+'</div>';
  h+='<div class="sword-card"><div class="si-desc">'+realm.desc+'</div>';
  h+='<div style="margin-top:10px">';
  realm.enemies.forEach(function(enemy){
    h+='<button class="cmd" style="margin-bottom:6px" onclick="immortalRealmBattle(\''+realmId+'\',false)">挑战'+enemy+'</button>';
  });
  h+='<button class="cmd" style="background:var(--zhusha);color:white" onclick="immortalRealmBattle(\''+realmId+'\',true)">挑战Boss：'+realm.boss+'</button>';
  h+='</div></div></div></div>';
  body.innerHTML=h;
}

/* ---------- 子视图注册 ---------- */
var _immortalRV=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='immortal'){panel.classList.add('ziqi');title.textContent='仙界';renderImmortalView(body);return}
  if(v.indexOf('immortal:realm:')===0){var rid=v.split(':')[2];panel.classList.add('ziqi');title.textContent='仙界秘境';renderImmortalRealmView(body,rid);return}
  return _immortalRV(panel,title,body,v);
};

/* ---------- 仙界命令路由 ---------- */
var _immortalCmdOrig=null;
function immortalCmd(k,v,p){
  if(k==='immortal'){
    if(v==='panel'){openView('immortal');return true;}
    if(v==='sectUp'){immortalSectUp();return true;}
    if(v==='learnArt'){learnImmortalArt(p&&p[0]);return true;}
    if(v==='warProgress'){immortalWarProgress(p&&p[0]);return true;}
    return true;
  }
  if(k==='immortalRealm'){
    var rid=p&&p[0];
    if(v==='enter'){enterImmortalRealm(rid);return true;}
    return true;
  }
  return false;
}

/* ---------- 仙界初始化钩子 ---------- */
var _immortalInitOrig=null;
function immortalInitOnRender(){
  if(S&&S.flags.ascended&&!S.immortal)initImmortal();
}
var _immortalRenderOrig=renderAll;
renderAll=function(){
  immortalInitOnRender();
  return _immortalRenderOrig();
};

/* ---------- 仙界每月结算 ---------- */
var _immortalMonthOrig=advanceMonth;
advanceMonth=function(){
  var r=_immortalMonthOrig();
  if(r===false||S.dead)return r;
  if(S.immortal){
    // 仙界修为增长
    if(S.xiuwei<immortalNeed()){
      var g=(10+S.immortal.realm*5)*(1+S.stats.wuxing*0.05);
      S.xiuwei=Math.min(immortalNeed(),S.xiuwei+g);
      addLog('仙界修炼，修为+'+g.toFixed(0));
    }
  }
  return r;
};

/* ---------- 飞升触发 ---------- */
var _ascendOrig=null;
function tryAscend(){
  if(!S.flags.ascended&&S.realm>=8&&S.sub>=3&&S.xiuwei>=NEED[8]){
    S.flags.ascended=true;
    S.flags.ascendedThisRun=true;
    addLog('飞升仙界！凡间修行圆满，踏入仙界。');
    initImmortal();
    return true;
  }
  return false;
}

/* ---------- 仙界扩展完成标记 ---------- */
if(typeof S!=='undefined'&&S)S.immortalExtended=true;

/* ========================================================================
   v2.0 扩展包「万界争霸·诸天战场」—— 跨界战斗与竞技
   包含：跨界战场、万界竞技场、诸天排行榜、跨界交易
   状态挂在 S.crossRealm，旧档兼容
   ======================================================================== */

/* ---------- 跨界状态初始化 ---------- */
function initCrossRealm(){
  if(!S.crossRealm){
    S.crossRealm={
      arenaRank:9999,
      arenaWins:0,
      arenaLosses:0,
      crossRealmScore:0,
      tradeGoods:[],
      warContribution:0
    };
    addLog('跨界系统开启，可参与万界竞技与跨界交易。');
  }
}

/* ---------- 万界竞技场 ---------- */
var ARENA_OPPONENTS=[
  {name:'剑修·凌霄',realm:0,power:100,reward:{xp:50,lingshi:100}},
  {name:'法修·玄冥',realm:0,power:120,reward:{xp:60,lingshi:120}},
  {name:'体修·金刚',realm:1,power:200,reward:{xp:100,lingshi:200}},
  {name:'丹修·药王',realm:1,power:250,reward:{xp:120,lingshi:250}},
  {name:'器修·天工',realm:2,power:400,reward:{xp:200,lingshi:400}},
  {name:'符修·天机',realm:2,power:500,reward:{xp:250,lingshi:500}},
  {name:'阵修·玄机',realm:3,power:800,reward:{xp:400,lingshi:800}},
  {name:'佛修·菩提',realm:4,power:1500,reward:{xp:800,lingshi:1500}},
  {name:'魔修·血煞',realm:5,power:3000,reward:{xp:1500,lingshi:3000}},
  {name:'妖修·九尾',realm:6,power:6000,reward:{xp:3000,lingshi:6000}},
  {name:'仙修·逍遥',realm:7,power:12000,reward:{xp:6000,lingshi:12000}},
  {name:'神修·至尊',realm:8,power:24000,reward:{xp:12000,lingshi:24000}}
];
function arenaBattle(opponentIdx){
  if(!S.crossRealm)return;
  var opp=ARENA_OPPONENTS[opponentIdx];
  if(!opp)return;
  var playerPower=S.realm*1000+S.jian*500+S.stats.daoxin*10+S.stats.wuxing*10;
  if(playerPower<opp.power){
    S.crossRealm.arenaLosses++;
    S.crossRealm.arenaRank=Math.min(9999,S.crossRealm.arenaRank+10);
    addLog('竞技场败北，排名下降。');
    renderAll();
    return;
  }
  S.crossRealm.arenaWins++;
  S.crossRealm.arenaRank=Math.max(1,S.crossRealm.arenaRank-10);
  S.crossRealm.crossRealmScore+=opp.reward.xp;
  S.lingshi+=opp.reward.lingshi;
  addLog('竞技场胜利！排名上升，获得'+opp.reward.lingshi+'灵石。');
  renderAll();
}
function arenaRefresh(){
  if(!S.crossRealm)return;
  S.crossRealm.arenaRank=9999;
  addLog('竞技场排名已刷新。');
  renderAll();
}

/* ---------- 跨界战场 ---------- */
var CROSS_REALM_WARS=[
  {id:'xianmo',name:'仙魔战场',desc:'仙界与魔界的战场',enemy:'魔族',reward:{xp:1000,lingshi:2000}},
  {id:'renshen',name:'人神战场',desc:'人族与神族的战场',enemy:'神族',reward:{xp:2000,lingshi:5000}},
  {id:'yaofa',name:'妖法战场',desc:'妖族与法修的战场',enemy:'法修',reward:{xp:500,lingshi:1000}},
  {id:'hundun',name:'混沌战场',desc:'混沌生物的战场',enemy:'混沌兽',reward:{xp:5000,lingshi:10000}}
];
function crossRealmWar(warId){
  if(!S.crossRealm)return;
  var war=CROSS_REALM_WARS.find(w=>w.id===warId);
  if(!war)return;
  var contribution=rnd(50)+S.realm*20;
  S.crossRealm.warContribution+=contribution;
  S.crossRealm.crossRealmScore+=contribution;
  addLog('跨界战场厮杀，战功+'+contribution);
  if(S.crossRealm.warContribution>=500){
    S.crossRealm.warContribution=0;
    S.lingshi+=war.reward.lingshi;
    addLog('跨界战场胜利！获得'+war.reward.lingshi+'灵石。');
  }
  renderAll();
}

/* ---------- 跨界交易 ---------- */
var TRADE_GOODS=[
  {id:'lingcao',name:'灵草',price:50,type:'buy'},
  {id:'lingshi',name:'灵石',price:100,type:'buy'},
  {id:'fashu',name:'法术书',price:500,type:'buy'},
  {id:'gongfa',name:'功法书',price:1000,type:'buy'},
  {id:'yaocao',name:'仙药',price:2000,type:'buy'},
  {id:'xingjiu',name:'星酒',price:500,type:'buy'}
];
function tradeBuy(goodId){
  if(!S.crossRealm)return;
  var good=TRADE_GOODS.find(g=>g.id===goodId);
  if(!good)return;
  if(S.lingshi<good.price)return toast('灵石不足');
  S.lingshi-=good.price;
  S.crossRealm.tradeGoods.push(goodId);
  addLog('购买'+good.name+'，花费'+good.price+'灵石。');
  renderAll();
}
function tradeSell(goodId){
  if(!S.crossRealm)return;
  var good=TRADE_GOODS.find(g=>g.id===goodId);
  if(!good)return;
  var idx=S.crossRealm.tradeGoods.indexOf(goodId);
  if(idx>=0){
    S.crossRealm.tradeGoods.splice(idx,1);
    var sellPrice=Math.floor(good.price*0.7);
    S.lingshi+=sellPrice;
    addLog('出售'+good.name+'，获得'+sellPrice+'灵石。');
  }
  renderAll();
}

/* ---------- 诸天排行榜 ---------- */
var LEADERBOARD_DATA=[
  {rank:1,name:'道祖·鸿钧',realm:'道祖',power:999999},
  {rank:2,name:'混元·盘古',realm:'混元',power:888888},
  {rank:3,name:'太极·老子',realm:'太极',power:777777},
  {rank:4,name:'无极·女娲',realm:'无极',power:666666},
  {rank:5,name:'太乙·通天',realm:'太乙',power:555555}
];
function renderLeaderboard(){
  var h='<div class="sword-section"><div class="sword-section-title">诸天排行榜</div>';
  LEADERBOARD_DATA.forEach(function(p){
    h+='<div style="display:flex;justify-content:space-between;padding:8px;border-bottom:1px solid var(--border)">';
    h+='<span>#'+p.rank+' '+p.name+'</span><span style="color:var(--zijin)">'+p.realm+'</span></div>';
  });
  h+='</div>';
  return h;
}

/* ---------- 跨界子视图渲染 ---------- */
function renderCrossRealmView(body){
  var cr=S.crossRealm;
  if(!cr){body.innerHTML='<div class="p-body">跨界系统未开启</div>';return}
  var h='<div class="sword-view">';
  // 竞技场
  h+='<div class="sword-section"><div class="sword-section-title">万界竞技场</div>';
  h+='<div class="sword-card"><h3>当前排名：#'+cr.arenaRank+'</h3>';
  h+='<div class="si-desc">胜利'+cr.arenaWins+'场，失败'+cr.arenaLosses+'场</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="arenaRefresh()">刷新排名</button>';
  ARENA_OPPONENTS.forEach(function(opp,i){
    h+='<button class="cmd" style="margin-top:6px" onclick="arenaBattle('+i+')">挑战'+opp.name+'（战力'+opp.power+'）</button>';
  });
  h+='</div></div>';
  // 跨界战场
  h+='<div class="sword-section"><div class="sword-section-title">跨界战场</div>';
  CROSS_REALM_WARS.forEach(function(war){
    h+='<div class="sword-card"><h3>'+war.name+'</h3><div class="si-desc">'+war.desc+'</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="crossRealmWar(\''+war.id+'\')">参与战场</button></div>';
  });
  h+='</div>';
  // 跨界交易
  h+='<div class="sword-section"><div class="sword-section-title">跨界交易</div>';
  h+='<div class="sword-card">';
  TRADE_GOODS.forEach(function(good){
    h+='<div style="display:flex;justify-content:space-between;align-items:center;padding:8px;border-bottom:1px solid var(--border)">';
    h+='<span>'+good.name+'</span>';
    h+='<div><button class="cmd" style="margin-right:6px;padding:6px 12px" onclick="tradeBuy(\''+good.id+'\')">买（'+good.price+'灵石）</button>';
    if(cr.tradeGoods.includes(good.id)){
      h+='<button class="cmd" style="padding:6px 12px" onclick="tradeSell(\''+good.id+'\')">卖</button>';
    }
    h+='</div></div>';
  });
  h+='</div></div>';
  // 排行榜
  h+=renderLeaderboard();
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 子视图注册 ---------- */
var _crossRealmRV=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='crossrealm'){panel.classList.add('tianqing');title.textContent='跨界';renderCrossRealmView(body);return}
  return _crossRealmRV(panel,title,body,v);
};

/* ---------- 跨界命令路由 ---------- */
var _crossRealmCmdOrig=null;
function crossRealmCmd(k,v,p){
  if(k==='crossrealm'){
    if(v==='panel'){openView('crossrealm');return true;}
    if(v==='arenaBattle'){arenaBattle(p&&p[0]);return true;}
    if(v==='arenaRefresh'){arenaRefresh();return true;}
    if(v==='crossRealmWar'){crossRealmWar(p&&p[0]);return true;}
    if(v==='tradeBuy'){tradeBuy(p&&p[0]);return true;}
    if(v==='tradeSell'){tradeSell(p&&p[0]);return true;}
    return true;
  }
  return false;
}

/* ---------- 跨界初始化钩子 ---------- */
var _crossRealmInitOrig=null;
function crossRealmInitOnRender(){
  if(S&&!S.crossRealm)initCrossRealm();
}
var _crossRealmRenderOrig=renderAll;
renderAll=function(){
  crossRealmInitOnRender();
  return _crossRealmRenderOrig();
};

/* ---------- 跨界扩展完成标记 ---------- */
if(typeof S!=='undefined'&&S)S.crossRealmExtended=true;

/* ========================================================================
   v2.0 扩展包「旧档兼容与新状态初始化」
   ======================================================================== */

/* ---------- 新状态字段初始化（旧档兼容） ---------- */
function initNewStateFields(){
  if(!S)return;
  // 洪荒模式
  if(S.mode==='honghuang'&&!S.honghuang){
    S.honghuang={
      bloodline:null,bloodlineLv:0,
      demonPath:null,witchPath:null,
      primordialArtifacts:[],
      warCamp:null,warRep:0,warKills:0,
      tribulationCount:0,
      heavenDao:100,
      chaosEyes:0,
      ancientMemory:false,
      primordialAge:S.year<=1
    };
  }
  // 仙界
  if(S.flags.ascended&&!S.immortal){
    S.immortal={
      realm:0,sub:0,
      immortalSect:null,
      immortalArts:[],
      immortalArtifacts:[],
      xianyu:0,
      heavenCourt:0,
      demonRealmWar:0
    };
  }
  // 跨界
  if(!S.crossRealm){
    S.crossRealm={
      arenaRank:9999,
      arenaWins:0,
      arenaLosses:0,
      crossRealmScore:0,
      tradeGoods:[],
      warContribution:0
    };
  }
  // 新标志
  if(S.flags.ascended===undefined)S.flags.ascended=false;
  if(S.flags.primordialAge===undefined)S.flags.primordialAge=false;
  if(S.flags.postPrimordial===undefined)S.flags.postPrimordial=false;
}

/* ---------- 渲染钩子 ---------- */
var _initNewRenderOrig=renderAll;
renderAll=function(){
  initNewStateFields();
  return _initNewRenderOrig();
};

/* ---------- 存档兼容 ---------- */
var _initNewNormalizeOrig=normalizeState;
normalizeState=function(d){
  var s=_initNewNormalizeOrig(d);
  // 确保新字段存在
  if(!s.honghuang)s.honghuang=null;
  if(!s.immortal)s.immortal=null;
  if(!s.crossRealm)s.crossRealm=null;
  if(s.flags.ascended===undefined)s.flags.ascended=false;
  if(s.flags.primordialAge===undefined)s.flags.primordialAge=false;
  if(s.flags.postPrimordial===undefined)s.flags.postPrimordial=false;
  return s;
};

/* ---------- 版本标记 ---------- */
if(typeof S!=='undefined'&&S)S.version='2.0.0';
if(typeof S!=='undefined'&&S)S.expansionPacks=['primordial','immortal','crossrealm'];

/* ---------- 初始化完成 ---------- */
console.log('问道长生 v2.0.0 大型扩展包已加载');
console.log('新增系统：洪荒模式、仙界飞升、跨界竞技、万界战场');

/* ========================================================================
   v2.0 扩展包「万道归一·神界争霸」—— 神界玩法
   包含：神界飞升、神格系统、神器系统、神界大战、创世
   状态挂在 S.divine，旧档兼容
   ======================================================================== */

/* ---------- 神界状态初始化 ---------- */
function initDivine(){
  if(!S.flags.becameGod)return;
  if(!S.divine){
    S.divine={
      godRank:0, // 0=神人 1=神将 2=神王 3=神皇 4=神帝 5=神尊
      divinity:0, // 神力值
      godTitle:'', // 神号
      divineArtifacts:[],
      divineRealm:null, // 神域
      creationPower:0, // 创世之力
      divineWar:0 // 神界战争进度
    };
    addLog('飞升神界，成就神位！');
    S.maxQX=Math.round(S.maxQX*5);
    S.maxLL=Math.round(S.maxLL*5);
    S.qixue=S.maxQX;
    S.lingli=S.maxLL;
    S.shouyuan+=10000;
    addLog('神力灌体，气血灵力上限翻五倍，寿元+10000。');
  }
}

/* ---------- 神界境界体系 ---------- */
var DIVINE_RANKS=['神人','神将','神王','神皇','神帝','神尊'];
var DIVINE_TITLES={
  0:['初神','新神','小神'],
  1:['战将','神将','天将'],
  2:['一方神王','神界王者','万神之王'],
  3:['神皇','至尊神皇','无上神皇'],
  4:['神帝','万古神帝','永恒神帝'],
  5:['神尊','至高神尊','道之化身']
};
function divineRankName(){
  if(!S.divine)return '凡人';
  var titles=DIVINE_TITLES[S.divine.godRank]||DIVINE_TITLES[0];
  var idx=Math.min(2,Math.floor((S.divine.divinity%1000)/334));
  return titles[idx];
}
function divineNeed(){
  if(!S.divine)return 10000;
  return Math.floor(10000*Math.pow(10,S.divine.godRank));
}

/* ---------- 神格系统 ---------- */
var GODDOMS={
  war:{name:'战神',desc:'战斗神力+50%，攻击+30%',skills:['warsong','battle','warking']},
  wisdom:{name:'智慧之神',desc:'悟性+20，法术+50%',skills:['wisdom','insight','omniscience']},
  nature:{name:'自然之神',desc:'治愈+50%，召唤+30%',skills:['nature','heal','summon']},
  death:{name:'死神',desc:'对死亡抗性+50%，亡灵控制',skills:['death','undead','soul']},
  chaos:{name:'混沌之神',desc:'全属性+20%，无视防御',skills:['chaos','disorder','oblivion']},
  creation:{name:'创世之神',desc:'创世之力+50%，创造生命',skills:['creation','life','genesis']},
  time:{name:'时间之神',desc:'时间操控，复活+80%',skills:['time','rewind','eternity']},
  space:{name:'空间之神',desc:'空间传送，闪避+50%',skills:['space','teleport','dimension']}
};
function chooseGoddom(id){
  if(!S.divine)return;
  var god=GODDOMS[id];
  if(!god)return;
  S.divine.divineRealm=id;
  S.divine.godTitle=god.name;
  addLog('获得神格：'+god.name);
  renderAll();
}
function goddomUp(){
  if(!S.divine||!S.divine.divineRealm)return;
  var cost=(S.divine.godRank+1)*50000;
  if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
  S.lingshi-=cost;
  S.divine.divinity+=cost/1000;
  S.divine.godRank++;
  if(S.divine.godRank>=6){S.divine.godRank=5;S.divine.divinity+=10000}
  S.maxQX=Math.round(S.maxQX*1.5);
  S.maxLL=Math.round(S.maxLL*1.5);
  S.qixue=S.maxQX;S.lingli=S.maxLL;
  addLog('神格晋升至'+divineRankName()+'！');
  renderAll();
}

/* ---------- 神器系统 ---------- */
var DIVINE_ARTIFACTS={
  chaosSword:{name:'混沌神剑',desc:'攻击+200%，无视一切防御',rarity:'supreme'},
  creationBell:{name:'创世钟',desc:'创世之力+100%，创造生命',rarity:'supreme'},
  destructionSpear:{name:'毁灭之枪',desc:'攻击+150%，击杀回血',rarity:'legendary'},
  timeHourglass:{name:'时之沙漏',desc:'复活+100%，时间操控',rarity:'legendary'},
  spaceRing:{name:'空之戒',desc:'闪避+80%，空间传送',rarity:'legendary'},
  wisdomCrown:{name:'智慧之冠',desc:'悟性+50，法术+100%',rarity:'epic'},
  natureStaff:{name:'自然之杖',desc:'治愈+100%，召唤+50%',rarity:'epic'},
  deathScythe:{name:'死亡镰刀',desc:'亡灵控制+100%',rarity:'epic'}
};
function obtainDivineArtifact(id){
  if(!S.divine)return;
  var art=DIVINE_ARTIFACTS[id];
  if(!art)return;
  if(S.divine.divineArtifacts.includes(id))return toast('已拥有此神器');
  S.divine.divineArtifacts.push(id);
  addLog('获得神器：'+art.name);
  // 应用效果
  if(id==='chaosSword')S.weaponAtk+=200;
  if(id==='creationBell')S.flags.creationPower=(S.flags.creationPower||0)+100;
  if(id==='destructionSpear')S.weaponAtk+=150;
  if(id==='timeHourglass')S.flags.reviveBonus=(S.flags.reviveBonus||0)+1;
  if(id==='spaceRing')S.stats.dunsu=Math.min(modeCap(),S.stats.dunsu+80);
  if(id==='wisdomCrown')S.stats.wuxing=Math.min(modeCap(),S.stats.wuxing+50);
  if(id==='natureStaff')S.flags.healBonus=(S.flags.healBonus||0)+1;
  if(id==='deathScythe')S.flags.undeadControl=(S.flags.undeadControl||0)+1;
  renderAll();
}

/* ---------- 神界大战系统 ---------- */
var DIVINE_WARS=[
  {id:'pangu',name:'盘古之战',desc:'盘古大神开天辟地，与混沌大战',enemy:'混沌魔神',reward:{xp:100000,lingshi:1000000,artifact:'chaosSword'}},
  {id:'nuwa',name:'女娲补天',desc:'女娲炼石补天，拯救苍生',enemy:'天灾',reward:{xp:50000,lingshi:500000,artifact:'creationBell'}},
  {id:'fuxi',name:'伏羲演卦',desc:'伏羲推演天机，与天道博弈',enemy:'天道',reward:{xp:200000,lingshi:2000000,artifact:'wisdomCrown'}},
  {id:'shennong',name:'神农尝百草',desc:'神农尝遍百草，与瘟疫战斗',enemy:'瘟疫',reward:{xp:30000,lingshi:300000,artifact:'natureStaff'}},
  {id:'huangdi',name:'黄帝战蚩尤',desc:'黄帝与蚩尤大战',enemy:'蚩尤',reward:{xp:80000,lingshi:800000,artifact:'destructionSpear'}}
];
function divineWarProgress(warId){
  if(!S.divine)return;
  var war=DIVINE_WARS.find(w=>w.id===warId);
  if(!war)return;
  var contribution=rnd(500)+S.divine.godRank*200;
  S.divine.divineWar+=contribution;
  addLog('神界大战厮杀，战功+'+contribution);
  if(S.divine.divineWar>=2000){
    S.divine.divineWar=0;
    S.lingshi+=war.reward.lingshi;
    addLog('神界大战胜利！获得'+war.reward.lingshi+'灵石。');
    if(war.reward.artifact){
      obtainDivineArtifact(war.reward.artifact);
    }
  }
  renderAll();
}

/* ---------- 创世系统 ---------- */
function createUniverse(){
  if(!S.divine||S.divine.godRank<4)return toast('需要神帝以上境界才能创世');
  var cost=S.divine.divinity*1000;
  if(S.lingshi<cost)return toast('创世需要'+cost+'灵石');
  S.lingshi-=cost;
  S.divine.creationPower+=100;
  S.divine.divinity+=10000;
  addLog('创世成功！创世之力+100，神力+10000。');
  // 创世奖励
  S.stats.daoxin=Math.min(modeCap(),S.stats.daoxin+10);
  S.stats.xianyuan=Math.min(modeCap(),S.stats.xianyuan+10);
  S.stats.wuxing=Math.min(modeCap(),S.stats.wuxing+10);
  addLog('创世奖励：道心+10，仙缘+10，悟性+10');
  renderAll();
}
function createLife(){
  if(!S.divine||S.divine.creationPower<50)return toast('创世之力不足（需50）');
  S.divine.creationPower-=50;
  var lifeType=pick(['灵兽','仙兽','神兽','混沌兽','太古兽']);
  var lifePower=rnd(100)+S.divine.godRank*50;
  S.petLv+=5;
  addLog('创造'+lifeType+'，战力'+lifePower+'。');
  renderAll();
}

/* ---------- 神界子视图渲染 ---------- */
function renderDivineView(body){
  var dv=S.divine;
  if(!dv){body.innerHTML='<div class="p-body">尚未飞升神界</div>';return}
  var h='<div class="sword-view">';
  // 神界境界
  h+='<div class="sword-section"><div class="sword-section-title">神界境界</div>';
  h+='<div class="sword-card"><h3>'+divineRankName()+'</h3><div class="si-desc">飞升神界后，成就神位，掌控神力。</div>';
  h+='<div style="margin-top:8px;font-family:var(--sans);font-size:12px;color:var(--muted)">神力：'+dv.divinity.toFixed(0)+'/'+divineNeed()+'</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="goddomUp()">神格晋升（需'+(dv.godRank+1)*50000+'灵石）</button></div>';
  h+='</div>';
  // 神格系统
  h+='<div class="sword-section"><div class="sword-section-title">神格系统</div>';
  if(dv.divineRealm){
    var god=GODDOMS[dv.divineRealm];
    h+='<div class="sword-card"><h3>'+god.name+'</h3><div class="si-desc">'+god.desc+'</div></div>';
  }else{
    h+='<div class="sword-card"><h3>选择神格</h3><div class="si-desc">飞升神界后需选择神格。</div>';
    Object.keys(GODDOMS).forEach(function(gid){
      var god=GODDOMS[gid];
      h+='<button class="cmd" style="margin-top:6px" onclick="chooseGoddom(\''+gid+'\')">选择'+god.name+'</button>';
    });
    h+='</div>';
  }
  h+='</div>';
  // 神器系统
  h+='<div class="sword-section"><div class="sword-section-title">神器</div>';
  h+='<div class="sword-card">';
  if(dv.divineArtifacts.length>0){
    dv.divineArtifacts.forEach(function(aid){
      var art=DIVINE_ARTIFACTS[aid];
      h+='<div style="padding:8px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;background:var(--liujin-light)">';
      h+='<div style="font-weight:600;color:var(--liujin)">'+art.name+'</div>';
      h+='<div class="si-desc" style="font-size:12px">'+art.desc+'</div></div>';
    });
  }else{
    h+='<div class="si-desc">尚未获得神器，可通过神界大战获得。</div>';
  }
  h+='</div></div>';
  // 神界大战
  h+='<div class="sword-section"><div class="sword-section-title">神界大战</div>';
  DIVINE_WARS.forEach(function(war){
    h+='<div class="sword-card"><h3>'+war.name+'</h3><div class="si-desc">'+war.desc+'</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="divineWarProgress(\''+war.id+'\')">参与神战</button></div>';
  });
  h+='</div>';
  // 创世系统
  h+='<div class="sword-section"><div class="sword-section-title">创世系统</div>';
  h+='<div class="sword-card"><h3>创世之力：'+dv.creationPower.toFixed(0)+'</h3><div class="si-desc">神帝以上可创世，创造宇宙与生命。</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="createUniverse()">创世（需'+(dv.divinity*1000).toFixed(0)+'灵石）</button>';
  h+='<button class="cmd" style="margin-top:6px" onclick="createLife()">创造生命（需50创世之力）</button></div>';
  h+='</div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 子视图注册 ---------- */
var _divineRV=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='divine'){panel.classList.add('liujin');title.textContent='神界';renderDivineView(body);return}
  return _divineRV(panel,title,body,v);
};

/* ---------- 神界命令路由 ---------- */
var _divineCmdOrig=null;
function divineCmd(k,v,p){
  if(k==='divine'){
    if(v==='panel'){openView('divine');return true;}
    if(v==='goddomUp'){goddomUp();return true;}
    if(v==='divineWar'){divineWarProgress(p&&p[0]);return true;}
    if(v==='createUniverse'){createUniverse();return true;}
    if(v==='createLife'){createLife();return true;}
    return true;
  }
  return false;
}

/* ---------- 神界初始化钩子 ---------- */
var _divineInitOrig=null;
function divineInitOnRender(){
  if(S&&S.flags.becameGod&&!S.divine)initDivine();
}
var _divineRenderOrig=renderAll;
renderAll=function(){
  divineInitOnRender();
  return _divineRenderOrig();
};

/* ---------- 神界每月结算 ---------- */
var _divineMonthOrig=advanceMonth;
advanceMonth=function(){
  var r=_divineMonthOrig();
  if(r===false||S.dead)return r;
  if(S.divine){
    // 神力增长
    if(S.divine.divinity<divineNeed()){
      var g=(100+S.divine.godRank*50)*(1+S.stats.wuxing*0.1);
      S.divine.divinity=Math.min(divineNeed(),S.divine.divinity+g);
      addLog('神界修炼，神力+'+g.toFixed(0));
    }
  }
  return r;
};

/* ---------- 成神触发 ---------- */
var _ascendToGodOrig=null;
function tryBecomeGod(){
  if(!S.flags.becameGod&&S.realm>=9&&S.sub>=3&&S.xiuwei>=NEED[9]){
    S.flags.becameGod=true;
    S.flags.becameGodThisRun=true;
    addLog('飞升神界！成就神位，永生不死。');
    initDivine();
    return true;
  }
  return false;
}

/* ---------- 神界扩展完成标记 ---------- */
if(typeof S!=='undefined'&&S)S.divineExtended=true;

/* ========================================================================
   v2.0 扩展包「超脱之路·道之终极」—— 超越神界的终极玩法
   包含：超脱系统、道之本源、万道归一、永恒国度、终焉之战
   状态挂在 S.transcend，旧档兼容
   ======================================================================== */

/* ---------- 超脱状态初始化 ---------- */
function initTranscend(){
  if(!S.flags.transcended)return;
  if(!S.transcend){
    S.transcend={
      daoSource:0, // 道之本源
      transcendLevel:0, // 超脱等级
      eternalRealm:null, // 永恒国度
      daoComprehension:0, // 道之领悟
      finalBattleProgress:0 // 终焉之战进度
    };
    addLog('超脱神界，追求道之终极！');
    S.maxQX=999999;
    S.maxLL=999999;
    S.qixue=S.maxQX;
    S.lingli=S.maxLL;
    S.shouyuan=999999;
    addLog('超脱成功，获得无限寿元与极致力量。');
  }
}

/* ---------- 超脱境界体系 ---------- */
var TRANSCEND_LEVELS=['超脱者','道之行者','万道归一','永恒存在','终极'];
var TRANSCEND_DESC=[
  '超脱神界，超越生死轮回',
  '行走于道之上，掌控部分法则',
  '万道归一，所有法则融为一体',
  '永恒存在，不受时间影响',
  '终极存在，超越一切概念'
];
function transcendLevelName(){
  if(!S.transcend)return '凡人';
  return TRANSCEND_LEVELS[S.transcend.transcendLevel]+'·'+['初窥','小成','大成','圆满'][Math.min(3,Math.floor((S.transcend.daoSource%1000)/250))];
}
function transcendNeed(){
  if(!S.transcend)return 100000;
  return Math.floor(100000*Math.pow(100,S.transcend.transcendLevel));
}

/* ---------- 道之本源系统 ---------- */
var DAO_SOURCES={
  chaos:{name:'混沌本源',desc:'万道之始，可创世可灭世',skills:['create','destroy','balance']},
  order:{name:'秩序本源',desc:'维持宇宙运转，掌控规则',skills:['rule','law','order']},
  destruction:{name:'毁灭本源',desc:'毁灭一切，重生为一',skills:['destroy','reborn','oblivion']},
  life:{name:'生命本源',desc:'创造无限生命，治愈一切',skills:['create','heal','eternal']},
  time:{name:'时间本源',desc:'操控时间，逆转因果',skills:['rewind','fastforward','stop']},
  space:{name:'空间本源',desc:'掌控空间，无处不在',skills:['teleport','dimension','infinity']}
};
function chooseDaoSource(id){
  if(!S.transcend)return;
  var ds=DAO_SOURCES[id];
  if(!ds)return;
  S.transcend.daoSource=id;
  S.transcend.daoComprehension+=100;
  addLog('感悟'+ds.name+'，道之领悟+100。');
  renderAll();
}
function daoSourceUp(){
  if(!S.transcend||!S.transcend.daoSource)return;
  var cost=(S.transcend.transcendLevel+1)*1000000;
  if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
  S.lingshi-=cost;
  S.transcend.transcendLevel++;
  if(S.transcend.transcendLevel>=5){S.transcend.transcendLevel=4;S.transcend.daoSource+=10000}
  S.maxQX+=999999;
  S.maxLL+=999999;
  S.qixue=S.maxQX;S.lingli=S.maxLL;
  addLog('超脱境界晋升至'+transcendLevelName()+'！');
  renderAll();
}

/* ---------- 永恒国度系统 ---------- */
var ETERNAL_REALMS={
  heaven:{name:'永恒天国',desc:'无限光明与希望',buff:'气血恢复+200%'},
  hell:{name:'永恒地狱',desc:'无尽黑暗与力量',buff:'攻击+200%'},
  limbo:{name:'永恒边缘',desc:'介于生死之间',buff:'全属性+100%'},
  void:{name:'永恒虚空',desc:'超越一切的存在',buff:'无视一切伤害'}
};
function createEternalRealm(id){
  if(!S.transcend||S.transcend.transcendLevel<3)return toast('需要超脱大成以上境界');
  var er=ETERNAL_REALMS[id];
  if(!er)return;
  if(S.transcend.eternalRealm===id)return toast('已存在此永恒国度');
  S.transcend.eternalRealm=id;
  addLog('创造永恒国度：'+er.name);
  // 应用buff
  if(id==='heaven')S.buffs.healBonus=2;
  if(id==='hell')S.weaponAtk+=200;
  if(id==='limbo'){S.buffs.physique=2;S.buffs.jian=2;S.buffs.fire=2;}
  if(id==='void')S.flags.invicible=true;
  renderAll();
}

/* ---------- 终焉之战系统 ---------- */
var FINAL_BATTLES=[
  {id:'chaos_vs_order',name:'混沌vs秩序',desc:'宇宙终极对决',enemy:'秩序使者',reward:{dao:1000,lingshi:10000000}},
  {id:'life_vs_death',name:'生命vs死亡',desc:'生死终极对决',enemy:'死亡使者',reward:{dao:2000,lingshi:20000000}},
  {id:'time_vs_space',name:'时间vs空间',desc:'时空终极对决',enemy:'时空使者',reward:{dao:5000,lingshi:50000000}},
  {id:'all_vs_nothing',name:'万道vs虚无',desc:'存在与虚无的终极之战',enemy:'虚无',reward:{dao:10000,lingshi:100000000}}
];
function finalBattleProgress(battleId){
  if(!S.transcend)return;
  var fb=FINAL_BATTLES.find(f=>f.id===battleId);
  if(!fb)return;
  var contribution=rnd(1000)+S.transcend.transcendLevel*500;
  S.transcend.finalBattleProgress+=contribution;
  addLog('终焉之战厮杀，战功+'+contribution);
  if(S.transcend.finalBattleProgress>=5000){
    S.transcend.finalBattleProgress=0;
    S.transcend.daoSource+=fb.reward.dao;
    S.lingshi+=fb.reward.lingshi;
    addLog('终焉之战胜利！道之领悟+'+fb.reward.dao+'，灵石+'+fb.reward.lingshi+'。');
  }
  renderAll();
}

/* ---------- 超脱子视图渲染 ---------- */
function renderTranscendView(body){
  var tr=S.transcend;
  if(!tr){body.innerHTML='<div class="p-body">尚未超脱</div>';return}
  var h='<div class="sword-view">';
  // 超脱境界
  h+='<div class="sword-section"><div class="sword-section-title">超脱境界</div>';
  h+='<div class="sword-card"><h3>'+transcendLevelName()+'</h3><div class="si-desc">'+TRANSCEND_DESC[tr.transcendLevel]+'</div>';
  h+='<div style="margin-top:8px;font-family:var(--sans);font-size:12px;color:var(--muted)">道之本源：'+tr.daoSource.toFixed(0)+'/'+transcendNeed()+'</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="daoSourceUp()">超脱晋升（需'+(tr.transcendLevel+1)*1000000+'灵石）</button></div>';
  h+='</div>';
  // 道之本源
  h+='<div class="sword-section"><div class="sword-section-title">道之本源</div>';
  if(tr.daoSource){
    var ds=DAO_SOURCES[tr.daoSource];
    h+='<div class="sword-card"><h3>'+ds.name+'</h3><div class="si-desc">'+ds.desc+'</div></div>';
  }else{
    h+='<div class="sword-card"><h3>选择道之本源</h3><div class="si-desc">超脱后需选择道之本源。</div>';
    Object.keys(DAO_SOURCES).forEach(function(did){
      var ds=DAO_SOURCES[did];
      h+='<button class="cmd" style="margin-top:6px" onclick="chooseDaoSource(\''+did+'\')">感悟'+ds.name+'</button>';
    });
    h+='</div>';
  }
  h+='</div>';
  // 永恒国度
  h+='<div class="sword-section"><div class="sword-section-title">永恒国度</div>';
  if(tr.eternalRealm){
    var er=ETERNAL_REALMS[tr.eternalRealm];
    h+='<div class="sword-card"><h3>'+er.name+'</h3><div class="si-desc">'+er.desc+' · '+er.buff+'</div></div>';
  }else{
    h+='<div class="sword-card"><h3>创造永恒国度</h3><div class="si-desc">超脱大成后可创造永恒国度。</div>';
    Object.keys(ETERNAL_REALMS).forEach(function(eid){
      var er=ETERNAL_REALMS[eid];
      h+='<button class="cmd" style="margin-top:6px" onclick="createEternalRealm(\''+eid+'\')">创造'+er.name+'</button>';
    });
    h+='</div>';
  }
  h+='</div>';
  // 终焉之战
  h+='<div class="sword-section"><div class="sword-section-title">终焉之战</div>';
  FINAL_BATTLES.forEach(function(fb){
    h+='<div class="sword-card"><h3>'+fb.name+'</h3><div class="si-desc">'+fb.desc+'</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="finalBattleProgress(\''+fb.id+'\')">参与终战</button></div>';
  });
  h+='</div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 子视图注册 ---------- */
var _transcendRV=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='transcend'){panel.classList.add('xuanzi');title.textContent='超脱';renderTranscendView(body);return}
  return _transcendRV(panel,title,body,v);
};

/* ---------- 超脱命令路由 ---------- */
var _transcendCmdOrig=null;
function transcendCmd(k,v,p){
  if(k==='transcend'){
    if(v==='panel'){openView('transcend');return true;}
    if(v==='daoSourceUp'){daoSourceUp();return true;}
    if(v==='finalBattle'){finalBattleProgress(p&&p[0]);return true;}
    return true;
  }
  return false;
}

/* ---------- 超脱初始化钩子 ---------- */
var _transcendInitOrig=null;
function transcendInitOnRender(){
  if(S&&S.flags.transcended&&!S.transcend)initTranscend();
}
var _transcendRenderOrig=renderAll;
renderAll=function(){
  transcendInitOnRender();
  return _transcendRenderOrig();
};

/* ---------- 超脱每月结算 ---------- */
var _transcendMonthOrig=advanceMonth;
advanceMonth=function(){
  var r=_transcendMonthOrig();
  if(r===false||S.dead)return r;
  if(S.transcend){
    // 道之本源增长
    if(S.transcend.daoSource<transcendNeed()){
      var g=(1000+S.transcend.transcendLevel*500)*(1+S.stats.wuxing*0.2);
      S.transcend.daoSource=Math.min(transcendNeed(),S.transcend.daoSource+g);
      addLog('超脱修炼，道之本源+'+g.toFixed(0));
    }
  }
  return r;
};

/* ---------- 超脱触发 ---------- */
var _ascendToTranscendOrig=null;
function tryTranscend(){
  if(!S.flags.transcended&&S.divine&&S.divine.godRank>=5&&S.divine.divinity>=100000){
    S.flags.transcended=true;
    S.flags.transcendedThisRun=true;
    addLog('超脱成功！超越神界，追求道之终极。');
    initTranscend();
    return true;
  }
  return false;
}

/* ---------- 超脱扩展完成标记 ---------- */
if(typeof S!=='undefined'&&S)S.transcendExtended=true;

/* ========================================================================
   v2.0 扩展包「万界归一·终焉之战」—— 最终决战玩法
   包含：万界归一、终焉战场、终极试炼、万道归一、永恒
   状态挂在 S.final，旧档兼容
   ======================================================================== */

/* ---------- 终焉状态初始化 ---------- */
function initFinal(){
  if(!S.flags.finalBattle)return;
  if(!S.final){
    S.final={
      convergenceLevel:0, // 万界归一等级
      finalBattleProgress:0, // 终焉战场进度
      ultimateTrials:[], // 终极试炼完成记录
      daoUnity:0, // 万道归一值
      eternity:0 // 永恒值
    };
    addLog('万界归一，终焉之战开启！');
    S.maxQX=9999999;
    S.maxLL=9999999;
    S.qixue=S.maxQX;
    S.lingli=S.maxLL;
    S.shouyuan=9999999;
    addLog('万界归一成功，获得终极力量。');
  }
}

/* ---------- 万界归一系统 ---------- */
function unityUp(){
  if(!S.final)return;
  var cost=(S.final.convergenceLevel+1)*10000000;
  if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
  S.lingshi-=cost;
  S.final.convergenceLevel++;
  S.final.daoUnity+=1000;
  if(S.final.convergenceLevel>=10)S.final.convergenceLevel=9;
  S.maxQX*=2;
  S.maxLL*=2;
  S.qixue=S.maxQX;S.lingli=S.maxLL;
  addLog('万界归一等级提升至 Lv.'+S.final.convergenceLevel+'，万道归一+'+1000+'。');
  renderAll();
}

/* ---------- 终焉战场系统 ---------- */
var FINAL_BATTLEFIELDS=[
  {id:'beginning',name:'起始之地',desc:'万物起源之地',enemy:'混沌',level:1,reward:{unity:100,dao:1000,lingshi:1000000}},
  {id:'balance',name:'平衡之所',desc:'阴阳交汇之处',enemy:'阴阳使者',level:2,reward:{unity:200,dao:2000,lingshi:5000000}},
  {id:'eternity',name:'永恒之境',desc:'时间静止之地',enemy:'时间之主',level:3,reward:{unity:500,dao:5000,lingshi:10000000}},
  {id:'oblivion',name:'遗忘之渊',desc:'记忆消散之地',enemy:'遗忘之主',level:4,reward:{unity:1000,dao:10000,lingshi:50000000}},
  {id:'end',name:'终焉之地',desc:'万物终结之处',enemy:'终焉之主',level:5,reward:{unity:5000,dao:50000,lingshi:100000000}}
];
function finalBattlefieldProgress(bfId){
  if(!S.final)return;
  var bf=FINAL_BATTLEFIELDS.find(f=>f.id===bfId);
  if(!bf)return;
  if(S.final.convergenceLevel<bf.level)return toast('万界归一等级不足（需'+bf.level+'级）');
  var contribution=rnd(10000)+S.final.convergenceLevel*5000;
  S.final.finalBattleProgress+=contribution;
  addLog('终焉战场厮杀，战功+'+contribution);
  if(S.final.finalBattleProgress>=10000){
    S.final.finalBattleProgress=0;
    S.final.daoUnity+=bf.reward.unity;
    S.final.daoUnity+=bf.reward.dao;
    S.lingshi+=bf.reward.lingshi;
    addLog('终焉战场胜利！万道归一+'+bf.reward.unity+'，道之领悟+'+bf.reward.dao+'，灵石+'+bf.reward.lingshi+'。');
  }
  renderAll();
}

/* ---------- 终极试炼系统 ---------- */
var ULTIMATE_TRIALS=[
  {id:'courage',name:'勇气试炼',desc:'面对内心最深处的恐惧',stat:'daoxin',difficulty:1,reward:{stat:10,lingshi:10000000}},
  {id:'wisdom',name:'智慧试炼',desc:'解答宇宙终极谜题',stat:'wuxing',difficulty:2,reward:{stat:20,lingshi:50000000}},
  {id:'power',name:'力量试炼',desc:'对抗最强敌人',stat:'shenshi',difficulty:3,reward:{stat:30,lingshi:100000000}},
  {id:'speed',name:'速度试炼',desc:'超越时间限制',stat:'dunsu',difficulty:4,reward:{stat:40,lingshi:500000000}},
  {id:'luck',name:'命运试炼',desc:'改变既定命运',stat:'xianyuan',difficulty:5,reward:{stat:50,lingshi:1000000000}}
];
function attemptTrial(trialId){
  if(!S.final)return;
  var trial=ULTIMATE_TRIALS.find(t=>t.id===trialId);
  if(!trial)return;
  var statValue=S.stats[trial.stat];
  var successRate=clamp(50+statValue*2-trial.difficulty*10,5,95);
  if(chance(successRate)){
    S.final.ultimateTrials.push(trialId);
    S.stats[trial.stat]+=trial.reward.stat;
    S.lingshi+=trial.reward.lingshi;
    addLog('通过'+trial.name+'！'+trial.stat+'+'+trial.reward.stat+'，灵石+'+trial.reward.lingshi+'。');
  }else{
    S.qixue-=S.maxQX*.2;
    addLog('在'+trial.name+'中失败，气血-20%。');
  }
  renderAll();
}

/* ---------- 永恒系统 ---------- */
function achieveEternity(){
  if(!S.final||S.final.daoUnity<100000)return toast('万道归一不足（需100000）');
  S.final.eternity=1;
  S.flags.eternal=true;
  S.flags.eternalThisRun=true;
  addLog('达成永恒！超越一切，永恒存在。');
  // 永恒奖励
  S.stats.daoxin=999;
  S.stats.wuxing=999;
  S.stats.shenshi=999;
  S.stats.dunsu=999;
  S.stats.xianyuan=999;
  addLog('永恒奖励：全属性达到999！');
  renderAll();
}

/* ---------- 终焉子视图渲染 ---------- */
function renderFinalView(body){
  var fn=S.final;
  if(!fn){body.innerHTML='<div class="p-body">尚未进入终焉</div>';return}
  var h='<div class="sword-view">';
  // 万界归一
  h+='<div class="sword-section"><div class="sword-section-title">万界归一</div>';
  h+='<div class="sword-card"><h3>万界归一等级：Lv.'+fn.convergenceLevel+'</h3>';
  h+='<div class="si-desc">万道归一值：'+fn.daoUnity.toFixed(0)+'</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="unityUp()">万界归一晋升（需'+(fn.convergenceLevel+1)*10000000+'灵石）</button></div>';
  h+='</div>';
  // 终焉战场
  h+='<div class="sword-section"><div class="sword-section-title">终焉战场</div>';
  FINAL_BATTLEFIELDS.forEach(function(bf){
    var canEnter=fn.convergenceLevel>=bf.level;
    h+='<div class="sword-card"><h3>'+bf.name+'（需'+bf.level+'级归一）</h3><div class="si-desc">'+bf.desc+'</div>';
    if(canEnter){
      h+='<button class="cmd" style="margin-top:8px" onclick="finalBattlefieldProgress(\''+bf.id+'\')">进入战场</button>';
    }else{
      h+='<div style="font-size:12px;color:var(--muted);margin-top:4px">归一等级不足</div>';
    }
    h+='</div>';
  });
  h+='</div>';
  // 终极试炼
  h+='<div class="sword-section"><div class="sword-section-title">终极试炼</div>';
  ULTIMATE_TRIALS.forEach(function(trial){
    var completed=fn.ultimateTrials.includes(trial.id);
    h+='<div class="sword-card"><h3>'+trial.name+(completed?' ✓已完成':'')+'</h3><div class="si-desc">'+trial.desc+'</div>';
    if(!completed){
      h+='<button class="cmd" style="margin-top:8px" onclick="attemptTrial(\''+trial.id+'\')">挑战试炼</button>';
    }
    h+='</div>';
  });
  h+='</div>';
  // 永恒
  h+='<div class="sword-section"><div class="sword-section-title">永恒</div>';
  h+='<div class="sword-card"><h3>永恒状态：'+(fn.eternity?'已达成':'未达成')+'</h3>';
  h+='<div class="si-desc">达成永恒需万道归一达到100000。</div>';
  if(!fn.eternity){
    h+='<button class="cmd" style="margin-top:8px" onclick="achieveEternity()">追求永恒</button>';
  }
  h+='</div></div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 子视图注册 ---------- */
var _finalRV=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='final'){panel.classList.add('zhusha');title.textContent='终焉';renderFinalView(body);return}
  return _finalRV(panel,title,body,v);
};

/* ---------- 终焉命令路由 ---------- */
var _finalCmdOrig=null;
function finalCmd(k,v,p){
  if(k==='final'){
    if(v==='panel'){openView('final');return true;}
    if(v==='unityUp'){unityUp();return true;}
    if(v==='battlefield'){finalBattlefieldProgress(p&&p[0]);return true;}
    if(v==='trial'){attemptTrial(p&&p[0]);return true;}
    if(v==='eternity'){achieveEternity();return true;}
    return true;
  }
  return false;
}

/* ---------- 终焉初始化钩子 ---------- */
var _finalInitOrig=null;
function finalInitOnRender(){
  if(S&&S.flags.finalBattle&&!S.final)initFinal();
}
var _finalRenderOrig=renderAll;
renderAll=function(){
  finalInitOnRender();
  return _finalRenderOrig();
};

/* ---------- 终焉每月结算 ---------- */
var _finalMonthOrig=advanceMonth;
advanceMonth=function(){
  var r=_finalMonthOrig();
  if(r===false||S.dead)return r;
  if(S.final){
    // 万道归一自然增长
    if(S.final.daoUnity<100000){
      var g=(10000+S.final.convergenceLevel*5000)*(1+S.stats.wuxing*0.3);
      S.final.daoUnity=Math.min(100000,S.final.daoUnity+g);
      addLog('终焉修炼，万道归一+'+g.toFixed(0));
    }
  }
  return r;
};

/* ---------- 终焉触发 ---------- */
var _ascendToFinalOrig=null;
function tryFinalBattle(){
  if(!S.flags.finalBattle&&S.transcend&&S.transcend.transcendLevel>=4&&S.transcend.daoSource>=1000000){
    S.flags.finalBattle=true;
    S.flags.finalBattleThisRun=true;
    addLog('进入终焉！万界归一，追求永恒。');
    initFinal();
    return true;
  }
  return false;
}

/* ---------- 终焉扩展完成标记 ---------- */
if(typeof S!=='undefined'&&S)S.finalExtended=true;

/* ========================================================================
   v2.1 扩展包「万界商城·诸天拍卖」—— 商城与交易系统
   包含：万界商城、诸天拍卖、黑市交易、跨界物流
   状态挂在 S.mall，旧档兼容
   ======================================================================== */

/* ---------- 商城状态初始化 ---------- */
function initMall(){
  if(!S.mall){
    S.mall={
      vipLevel:0,
      vipExp:0,
      mallRefresh:0,
      auctionHouse:[],
      blackMarket:[],
      logistics:{},
      discount:0,
      coupon:0
    };
    addLog('万界商城开启，可购买珍稀物品。');
  }
}

/* ---------- 万界商城商品 ---------- */
var MALL_ITEMS=[
  {id:'pill_immortal',name:'不死药',desc:'永久增加1000年寿元',price:100000,type:'consumable',rarity:'legendary'},
  {id:'gongfa_divine',name:'神级功法',desc:'习得后修炼效率+100%',price:500000,type:'gongfa',rarity:'legendary'},
  {id:'fashu_chaos',name:'混沌法术',desc:'攻击力+500',price:200000,type:'fashu',rarity:'epic'},
  {id:'artifact_primordial',name:'洪荒神器',desc:'随机获得一件洪荒神器',price:300000,type:'artifact',rarity:'legendary'},
  {id:'mount_divine',name:'神兽坐骑',desc:'遁速+50，全属性+10',price:1000000,type:'mount',rarity:'mythic'},
  {id:'pet_divine',name:'神兽蛋',desc:'孵化获得神兽战宠',price:500000,type:'pet',rarity:'legendary'},
  {id:'material_rare',name:'珍稀材料包',desc:'包含100种珍稀材料',price:50000,type:'material',rarity:'epic'},
  {id:'exp_boost',name:'修为加速符',desc:'下月修炼效率×10',price:100000,type:'consumable',rarity:'epic'},
  {id:'immunity',name:'免疫符',desc:'免疫一次死亡',price:1000000,type:'consumable',rarity:'mythic'},
  {id:'reborn',name:'重生石',desc:'死亡时原地复活',price:500000,type:'consumable',rarity:'legendary'}
];
function buyMallItem(itemId){
  if(!S.mall)return;
  var item=MALL_ITEMS.find(i=>i.id===itemId);
  if(!item)return;
  var price=Math.floor(item.price*(1-(S.mall.discount||0)));
  if(S.lingshi<price)return toast('灵石不足（需'+price+'）');
  S.lingshi-=price;
  // 应用效果
  switch(item.type){
    case 'consumable':
      if(itemId==='pill_immortal')S.shouyuan+=1000;
      if(itemId==='exp_boost')S.flags.expBoost=10;
      if(itemId==='immunity')S.flags.immuneDeath=true;
      if(itemId==='reborn')S.flags.reborn=true;
      break;
    case 'gongfa':
      S.buffs.physique=(S.buffs.physique||1)*2;
      break;
    case 'fashu':
      S.weaponAtk+=500;
      break;
    case 'artifact':
      if(S.honghuang)obtainArtifact('zhuxian');
      else if(S.immortal)S.immortal.immortalArtifacts.push('taiji');
      else if(S.divine)obtainDivineArtifact('chaosSword');
      break;
    case 'mount':
      S.stats.dunsu+=50;
      S.stats.zizhi+=10;
      S.stats.wuxing+=10;
      break;
    case 'pet':
      S.petLv+=10;
      break;
    case 'material':
      addItem('珍稀材料',100,'仙','mat');
      break;
  }
  addLog('购买'+item.name+'，花费'+price+'灵石。');
  S.mall.vipExp+=price/1000;
  if(S.mall.vipExp>=10000){S.mall.vipLevel++;S.mall.vipExp=0;S.mall.discount+=0.05;}
  renderAll();
}

/* ---------- 诸天拍卖行 ---------- */
var AUCTION_ITEMS=[
  {id:'auction_1',name:'太初神器',desc:'攻击+1000，暴击+50%',price:10000000,bid:5000000},
  {id:'auction_2',name:'混沌至宝',desc:'全属性+100',price:20000000,bid:10000000},
  {id:'auction_3',name:'永恒之钥',desc:'开启永恒之门',price:50000000,bid:25000000},
  {id:'auction_4',name:'创世权柄',desc:'创世之力+1000',price:100000000,bid:50000000},
  {id:'auction_5',name:'终焉之心',desc:'万道归一+10000',price:500000000,bid:250000000}
];
function refreshAuction(){
  if(!S.mall)return;
  S.mall.auctionHouse=AUCTION_ITEMS.slice();
  addLog('拍卖行已刷新，珍稀物品上架。');
  renderAll();
}
function bidAuction(itemId){
  if(!S.mall)return;
  var item=S.mall.auctionHouse.find(i=>i.id===itemId);
  if(!item)return;
  if(S.lingshi<item.bid)return toast('灵石不足（需'+item.bid+'）');
  if(chance(50)){
    S.lingshi-=item.bid;
    addLog('竞拍成功！获得'+item.name+'。');
    S.mall.auctionHouse=S.mall.auctionHouse.filter(i=>i.id!==itemId);
    // 应用效果
    if(itemId==='auction_1')S.weaponAtk+=1000;
    if(itemId==='auction_2'){S.stats.daoxin+=100;S.stats.wuxing+=100;S.stats.shenshi+=100;}
    if(itemId==='auction_3')S.flags.eternalKey=true;
    if(itemId==='auction_4')S.flags.creationPower+=1000;
    if(itemId==='auction_5')S.final.daoUnity+=10000;
  }else{
    addLog('竞拍失败，灵石已投入但未能竞得。');
  }
  renderAll();
}

/* ---------- 黑市交易 ---------- */
var BLACK_MARKET_ITEMS=[
  {id:'bm_1',name:'禁忌功法',desc:'修炼效率+200%，但有走火入魔风险',price:100000},
  {id:'bm_2',name:'暗影刺客',desc:'雇佣刺客暗杀敌人',price:200000},
  {id:'bm_3',name:'灵魂契约',desc:'与恶魔签订契约，获得力量',price:500000},
  {id:'bm_4',name:'时间沙漏',desc:'时间流速改变',price:1000000},
  {id:'bm_5',name:'空间裂缝',desc:'随机传送到任何地方',price:50000}
];
function blackMarketTrade(itemId){
  if(!S.mall)return;
  var item=BLACK_MARKET_ITEMS.find(i=>i.id===itemId);
  if(!item)return;
  if(S.lingshi<item.price)return toast('灵石不足（需'+item.price+'）');
  S.lingshi-=item.price;
  // 黑市随机效果
  var effect=Math.floor(Math.random()*100);
  if(effect<30){
    addLog('黑市交易成功，获得'+item.name+'的效果。');
    // 应用效果
    if(itemId==='bm_1')S.buffs.physique=(S.buffs.physique||1)*3;
    if(itemId==='bm_2')S.flags.assassin=true;
    if(itemId==='bm_3')S.weaponAtk+=1000;
    if(itemId==='bm_4')S.flags.timeBoost=true;
    if(itemId==='bm_5')S.location='随机位置';
  }else if(effect<60){
    addLog('黑市交易被骗，灵石打水漂。');
  }else if(effect<80){
    addLog('黑市交易触发陷阱，气血-20%。');
    S.qixue-=S.maxQX*.2;
  }else{
    addLog('黑市交易被发现，声望-50。');
    S.rep-=50;
  }
  renderAll();
}

/* ---------- 跨界物流 ---------- */
var LOGISTICS_ROUTES=[
  {id:'route_1',name:'仙界→神界',cost:100000,days:30,items:['仙器','仙丹','仙术']},
  {id:'route_2',name:'神界→超脱',cost:1000000,days:60,items:['神器','神丹','神术']},
  {id:'route_3',name:'超脱→永恒',cost:10000000,days:90,items:['超脱物','永恒物']},
  {id:'route_4',name:'万界→终焉',cost:100000000,days:180,items:['终焉物']}
];
function sendLogistics(routeId){
  if(!S.mall)return;
  var route=LOGISTICS_ROUTES.find(r=>r.id===routeId);
  if(!route)return;
  if(S.lingshi<route.cost)return toast('灵石不足（需'+route.cost+'）');
  S.lingshi-=route.cost;
  S.mall.logistics[routeId]=route.days;
  addLog('跨界物流已发货，预计'+route.days+'天后到达。');
  renderAll();
}

/* ---------- 商城子视图渲染 ---------- */
function renderMallView(body){
  var mall=S.mall;
  if(!mall){body.innerHTML='<div class="p-body">商城系统未开启</div>';return}
  var h='<div class="sword-view">';
  // VIP信息
  h+='<div class="sword-section"><div class="sword-section-title">VIP等级</div>';
  h+='<div class="sword-card"><h3>VIP Lv.'+mall.vipLevel+'</h3>';
  h+='<div class="si-desc">经验：'+mall.vipExp.toFixed(0)+'/10000</div>';
  h+='<div class="si-desc">折扣：'+(mall.discount*100).toFixed(0)+'%</div></div>';
  h+='</div>';
  // 万界商城
  h+='<div class="sword-section"><div class="sword-section-title">万界商城</div>';
  MALL_ITEMS.forEach(function(item){
    var price=Math.floor(item.price*(1-(mall.discount||0)));
    h+='<div class="sword-card"><h3>'+item.name+'</h3><div class="si-desc">'+item.desc+'</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="buyMallItem(\''+item.id+'\')">购买（'+price+'灵石）</button></div>';
  });
  h+='</div>';
  // 诸天拍卖行
  h+='<div class="sword-section"><div class="sword-section-title">诸天拍卖行</div>';
  h+='<button class="cmd" style="margin-bottom:8px" onclick="refreshAuction()">刷新拍卖行</button>';
  if(mall.auctionHouse.length===0){
    h+='<div class="si-desc">暂无拍卖物品</div>';
  }else{
    mall.auctionHouse.forEach(function(item){
      h+='<div class="sword-card"><h3>'+item.name+'</h3><div class="si-desc">'+item.desc+'</div>';
      h+='<div class="si-desc">当前出价：'+item.bid+'灵石</div>';
      h+='<button class="cmd" style="margin-top:8px" onclick="bidAuction(\''+item.id+'\')">竞拍</button></div>';
    });
  }
  h+='</div>';
  // 黑市交易
  h+='<div class="sword-section"><div class="sword-section-title">黑市交易</div>';
  BLACK_MARKET_ITEMS.forEach(function(item){
    h+='<div class="sword-card"><h3>'+item.name+'</h3><div class="si-desc">'+item.desc+'</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="blackMarketTrade(\''+item.id+'\')">交易（'+item.price+'灵石）</button></div>';
  });
  h+='</div>';
  // 跨界物流
  h+='<div class="sword-section"><div class="sword-section-title">跨界物流</div>';
  LOGISTICS_ROUTES.forEach(function(route){
    var inTransit=mall.logistics[route.id]||0;
    h+='<div class="sword-card"><h3>'+route.name+'</h3><div class="si-desc">'+route.items.join(', ')+'</div>';
    if(inTransit>0){
      h+='<div class="si-desc">运输中，剩余'+inTransit+'天</div>';
    }else{
      h+='<button class="cmd" style="margin-top:8px" onclick="sendLogistics(\''+route.id+'\')">发货（'+route.cost+'灵石）</button>';
    }
    h+='</div>';
  });
  h+='</div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 子视图注册 ---------- */
var _mallRV=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='mall'){panel.classList.add('liujin');title.textContent='商城';renderMallView(body);return}
  return _mallRV(panel,title,body,v);
};

/* ---------- 商城命令路由 ---------- */
var _mallCmdOrig=null;
function mallCmd(k,v,p){
  if(k==='mall'){
    if(v==='panel'){openView('mall');return true;}
    if(v==='buyItem'){buyMallItem(p&&p[0]);return true;}
    if(v==='refreshAuction'){refreshAuction();return true;}
    if(v==='bidAuction'){bidAuction(p&&p[0]);return true;}
    if(v==='blackMarketTrade'){blackMarketTrade(p&&p[0]);return true;}
    if(v==='sendLogistics'){sendLogistics(p&&p[0]);return true;}
    return true;
  }
  return false;
}

/* ---------- 商城初始化钩子 ---------- */
var _mallInitOrig=null;
function mallInitOnRender(){
  if(S&&!S.mall)initMall();
}
var _mallRenderOrig=renderAll;
renderAll=function(){
  mallInitOnRender();
  return _mallRenderOrig();
};

/* ---------- 商城每月结算 ---------- */
var _mallMonthOrig=advanceMonth;
advanceMonth=function(){
  var r=_mallMonthOrig();
  if(r===false||S.dead)return r;
  if(S.mall){
    // 物流天数递减
    Object.keys(S.mall.logistics).forEach(function(k){
      if(S.mall.logistics[k]>0)S.mall.logistics[k]--;
    });
  }
  return r;
};

/* ---------- 商城扩展完成标记 ---------- */
if(typeof S!=='undefined'&&S)S.mallExtended=true;

/* ========================================================================
   v2.1 扩展包「万族战场·种族争霸」—— 种族系统
   包含：种族选择、种族技能、种族战争、种族联盟
   状态挂在 S.race，旧档兼容
   ======================================================================== */

/* ---------- 种族状态初始化 ---------- */
function initRace(){
  if(!S.race){
    S.race={
      raceType:null,
      raceSkills:[],
      raceRep:{},
      raceWar:{},
      alliance:null
    };
    addLog('万族战场开启，选择你的种族。');
  }
}

/* ---------- 种族列表 ---------- */
var RACES={
  human:{name:'人族',desc:'万灵之长，悟性最高，适应力最强',skills:['innovation','adaptability','wisdom'],bonus:'全属性+10%'},
  demon:{name:'魔族',desc:'好战嗜杀，攻击力最强，肉身强悍',skills:['berserk','bloodlust','darkness'],bonus:'攻击+30%'},
  god:{name:'神族',desc:'天生神圣，法术最强，寿命最长',skills:['divine','holy','immortality'],bonus:'法术+30%'},
  yao:{name:'妖族',desc:'兽性未脱，速度最快，繁殖力最强',skills:['feral','speed','regeneration'],bonus:'遁速+50%'},
  ghost:{name:'鬼族',desc:'无形无体，隐匿最强，神秘莫测',skills:['invisibility','possession','undeath'],bonus:'闪避+30%'},
  dragon:{name:'龙族',desc:'万兽之王，防御最强，掌控元素',skills:['dragonbreath','scales','dominance'],bonus:'防御+30%'},
  phoenix:{name:'凤族',desc:'不死鸟，复活能力最强，火焰掌控',skills:['rebirth','flame','flight'],bonus:'复活+50%'},
  void:{name:'虚空族',desc:'来自虚空，空间掌控最强，诡异莫测',skills:['teleport','void','distortion'],bonus:'空间+30%'},
  chaos:{name:'混沌族',desc:'混沌所生，无视规则，力量最强',skills:['chaos','disorder','oblivion'],bonus:'全属性+20%'}
};
function chooseRace(id){
  if(!S.race)return;
  var race=RACES[id];
  if(!race)return;
  S.race.raceType=id;
  S.race.raceSkills=race.skills.slice();
  addLog('选择种族：'+race.name);
  renderAll();
}
function raceSkillUp(skillId){
  if(!S.race||!S.race.raceType)return;
  var race=RACES[S.race.raceType];
  if(!race.skills.includes(skillId))return;
  var cost=(S.race.raceSkills.indexOf(skillId)+1)*10000;
  if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
  S.lingshi-=cost;
  // 应用种族技能效果
  switch(skillId){
    case 'innovation':S.stats.wuxing+=10;break;
    case 'adaptability':S.buffs.physique=(S.buffs.physique||1)*1.1;break;
    case 'berserk':S.weaponAtk+=100;break;
    case 'bloodlust':S.buffs.jian=(S.buffs.jian||1)*1.2;break;
    case 'divine':S.buffs.fire=(S.buffs.fire||1)*1.2;break;
    case 'holy':S.stats.daoxin+=20;break;
    case 'feral':S.stats.dunsu+=20;break;
    case 'speed':S.stats.dunsu+=30;break;
    case 'invisibility':S.stats.dunsu+=20;break;
    case 'possession':S.weaponAtk+=100;break;
    case 'dragonbreath':S.weaponAtk+=200;break;
    case 'scales':S.maxQX+=500;break;
    case 'rebirth':S.flags.reviveBonus=(S.flags.reviveBonus||0)+1;break;
    case 'flame':S.buffs.fire=(S.buffs.fire||1)*1.5;break;
    case 'teleport':S.stats.dunsu+=50;break;
    case 'void':S.flags.invicible=true;break;
    case 'chaos':S.buffs.physique=(S.buffs.physique||1)*1.3;break;
  }
  addLog('种族技能'+skillId+'提升至Lv.'+(S.race.raceSkills.indexOf(skillId)+1));
  renderAll();
}

/* ---------- 种族战争 ---------- */
var RACE_WARS=[
  {id:'human_demon',name:'人魔大战',desc:'人族与魔族的战争',participants:['human','demon'],reward:{rep:100,lingshi:1000000}},
  {id:'god_yao',name:'神妖大战',desc:'神族与妖族的战争',participants:['god','yao'],reward:{rep:200,lingshi:5000000}},
  {id:'dragon_phoenix',name:'龙凤大战',desc:'龙族与凤族的战争',participants:['dragon','phoenix'],reward:{rep:500,lingshi:10000000}},
  {id:'ghost_void',name:'鬼虚大战',desc:'鬼族与虚空族的战争',participants:['ghost','void'],reward:{rep:1000,lingshi:50000000}},
  {id:'all_vs_chaos',name:'万族vs混沌',desc:'万族对抗混沌族',participants:['all','chaos'],reward:{rep:5000,lingshi:100000000}}
];
function raceWarProgress(warId){
  if(!S.race||!S.race.raceType)return;
  var war=RACE_WARS.find(w=>w.id===warId);
  if(!war)return;
  if(!war.participants.includes(S.race.raceType)&&!war.participants.includes('all'))return toast('你的种族未参与此战争');
  var contribution=rnd(1000)+S.realm*500;
  S.race.raceWar[warId]=(S.race.raceWar[warId]||0)+contribution;
  addLog('种族战争厮杀，战功+'+contribution);
  if(S.race.raceWar[warId]>=5000){
    S.race.raceWar[warId]=0;
    S.rep+=war.reward.rep;
    S.lingshi+=war.reward.lingshi;
    addLog('种族战争胜利！声望+'+war.reward.rep+'，灵石+'+war.reward.lingshi+'。');
  }
  renderAll();
}

/* ---------- 种族联盟 ---------- */
var ALLIANCES={
  light:{name:'光明联盟',desc:'人族、神族、凤族联盟',members:['human','god','phoenix'],buff:'对黑暗势力伤害+50%'},
  dark:{name:'黑暗联盟',desc:'魔族、鬼族、龙族联盟',members:['demon','ghost','dragon'],buff:'对光明势力伤害+50%'},
  neutral:{name:'中立联盟',desc:'妖族、虚空族联盟',members:['yao','void'],buff:'不受阵营影响'}
};
function joinAlliance(id){
  if(!S.race||!S.race.raceType)return;
  var alliance=ALLIANCES[id];
  if(!alliance)return;
  if(!alliance.members.includes(S.race.raceType))return toast('你的种族不在'+alliance.name+'中');
  S.race.alliance=id;
  addLog('加入'+alliance.name);
  renderAll();
}

/* ---------- 种族子视图渲染 ---------- */
function renderRaceView(body){
  var rc=S.race;
  if(!rc){body.innerHTML='<div class="p-body">种族系统未开启</div>';return}
  var h='<div class="sword-view">';
  // 种族选择
  h+='<div class="sword-section"><div class="sword-section-title">种族选择</div>';
  if(rc.raceType){
    var race=RACES[rc.raceType];
    h+='<div class="sword-card"><h3>'+race.name+'</h3><div class="si-desc">'+race.desc+'</div>';
    h+='<div class="si-desc">种族特性：'+race.bonus+'</div></div>';
  }else{
    h+='<div class="sword-card"><h3>选择种族</h3><div class="si-desc">万族战场开启，选择你的种族。</div>';
    Object.keys(RACES).forEach(function(rid){
      var race=RACES[rid];
      h+='<button class="cmd" style="margin-top:6px" onclick="chooseRace(\''+rid+'\')">选择'+race.name+'</button>';
    });
    h+='</div>';
  }
  h+='</div>';
  // 种族技能
  h+='<div class="sword-section"><div class="sword-section-title">种族技能</div>';
  if(rc.raceSkills.length>0){
    rc.raceSkills.forEach(function(skillId){
      var race=RACES[rc.raceType];
      h+='<div class="sword-card"><h3>'+skillId+'</h3><div class="si-desc">种族技能</div>';
      h+='<button class="cmd" style="margin-top:8px" onclick="raceSkillUp(\''+skillId+'\')">升级（需'+(rc.raceSkills.indexOf(skillId)+1)*10000+'灵石）</button></div>';
    });
  }else{
    h+='<div class="si-desc">选择种族后解锁种族技能</div>';
  }
  h+='</div>';
  // 种族战争
  h+='<div class="sword-section"><div class="sword-section-title">种族战争</div>';
  RACE_WARS.forEach(function(war){
    h+='<div class="sword-card"><h3>'+war.name+'</h3><div class="si-desc">'+war.desc+'</div>';
    h+='<button class="cmd" style="margin-top:8px" onclick="raceWarProgress(\''+war.id+'\')">参与战争</button></div>';
  });
  h+='</div>';
  // 种族联盟
  h+='<div class="sword-section"><div class="sword-section-title">种族联盟</div>';
  if(rc.alliance){
    var alliance=ALLIANCES[rc.alliance];
    h+='<div class="sword-card"><h3>'+alliance.name+'</h3><div class="si-desc">'+alliance.desc+'</div>';
    h+='<div class="si-desc">联盟buff：'+alliance.buff+'</div></div>';
  }else{
    h+='<div class="sword-card"><h3>加入联盟</h3><div class="si-desc">选择种族联盟，获得阵营buff。</div>';
    Object.keys(ALLIANCES).forEach(function(aid){
      var alliance=ALLIANCES[aid];
      h+='<button class="cmd" style="margin-top:6px" onclick="joinAlliance(\''+aid+'\')">加入'+alliance.name+'</button>';
    });
    h+='</div>';
  }
  h+='</div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 子视图注册 ---------- */
var _raceRV=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='race'){panel.classList.add('qingyu');title.textContent='种族';renderRaceView(body);return}
  return _raceRV(panel,title,body,v);
};

/* ---------- 种族命令路由 ---------- */
var _raceCmdOrig=null;
function raceCmd(k,v,p){
  if(k==='race'){
    if(v==='panel'){openView('race');return true;}
    if(v==='chooseRace'){chooseRace(p&&p[0]);return true;}
    if(v==='raceSkillUp'){raceSkillUp(p&&p[0]);return true;}
    if(v==='raceWar'){raceWarProgress(p&&p[0]);return true;}
    if(v==='joinAlliance'){joinAlliance(p&&p[0]);return true;}
    return true;
  }
  return false;
}

/* ---------- 种族初始化钩子 ---------- */
var _raceInitOrig=null;
function raceInitOnRender(){
  if(S&&!S.race)initRace();
}
var _raceRenderOrig=renderAll;
renderAll=function(){
  raceInitOnRender();
  return _raceRenderOrig();
};

/* ---------- 种族每月结算 ---------- */
var _raceMonthOrig=advanceMonth;
advanceMonth=function(){
  var r=_raceMonthOrig();
  if(r===false||S.dead)return r;
  // 种族战争进度
  if(S.race&&S.race.raceType){
    // 种族天赋效果
    var race=RACES[S.race.raceType];
    if(race.bonus){
      // 每回合应用种族加成
    }
  }
  return r;
};

/* ---------- 种族扩展完成标记 ---------- */
if(typeof S!=='undefined'&&S)S.raceExtended=true;

/* ========================================================================
   v2.1 扩展包「命运编织·因果轮回」—— 命运与轮回系统
   包含：命运之线、因果报应、轮回转世、命运改写
   状态挂在 S.fate，旧档兼容
   ======================================================================== */

/* ---------- 命运状态初始化 ---------- */
function initFate(){
  if(!S.fate){
    S.fate={
      fateLines:[], // 命运之线
      karma:0, // 因果值
      reincarnations:0, // 轮回次数
      fateWeaver:0, // 命运编织者等级
      causality:{}, // 因果记录
      fateTokens:0 // 命运代币
    };
    addLog('命运系统开启，可查看命运之线。');
  }
}

/* ---------- 命运之线 ---------- */
var FATE_LINES=[
  {id:'fate_wealth',name:'财运线',desc:'决定财富运势',color:'#C9A45C'},
  {id:'fate_power',name:'权力线',desc:'决定权力地位',color:'#C4675C'},
  {id:'fate_love',name:'情缘线',desc:'决定感情运势',color:'#D88FA5'},
  {id:'fate_life',name:'生命线',desc:'决定寿命长短',color:'#6FA698'},
  {id:'fate_death',name:'死亡线',desc:'决定死亡方式',color:'#8B6FA8'},
  {id:'fate_destiny',name:'命运线',desc:'决定整体命运',color:'#7FA8C9'}
];
function viewFateLines(){
  if(!S.fate)return;
  var h='<div class="sword-section"><div class="sword-section-title">命运之线</div>';
  FATE_LINES.forEach(function(fl){
    var intensity=S.fate.fateLines.find(f=>f.id===fl.id);
    var value=intensity?intensity.value:0;
    h+='<div class="sword-card"><h3 style="color:'+fl.color+'">'+fl.name+'</h3>';
    h+='<div class="si-desc">'+fl.desc+'</div>';
    h+='<div class="si-desc">当前强度：'+value+'/100</div></div>';
  });
  h+='</div>';
  return h;
}
function weaveFate(lineId){
  if(!S.fate)return;
  var line=FATE_LINES.find(f=>f.id===lineId);
  if(!line)return;
  var cost=S.fate.fateTokens;
  if(cost<10)return toast('命运代币不足（需10）');
  S.fate.fateTokens-=10;
  var intensity=S.fate.fateLines.find(f=>f.id===lineId);
  if(intensity){
    intensity.value+=10;
    if(intensity.value>100)intensity.value=100;
  }else{
    S.fate.fateLines.push({id:lineId,value:10});
  }
  addLog('编织'+line.name+'，强度提升至'+intensity.value+'。');
  renderAll();
}

/* ---------- 因果报应 ---------- */
var KARMA_EVENTS=[
  {id:'karma_good',name:'善有善报',desc:'行善积德，因果循环',effect:'karma+10'},
  {id:'karma_bad',name:'恶有恶报',desc:'作恶多端，因果反噬',effect:'karma-10'},
  {id:'karma_neutral',name:'无因无果',desc:'平平淡淡，因果归零',effect:'karma=0'},
  {id:'karma_reincarnation',name:'轮回转世',desc:'灵魂转世，重新开始',effect:'reincarnations+1'}
];
function karmaAction(actionId){
  if(!S.fate)return;
  var action=KARMA_EVENTS.find(k=>k.id===actionId);
  if(!action)return;
  switch(actionId){
    case 'karma_good':
      S.fate.karma+=10;
      S.stats.xianyuan+=5;
      addLog('行善积德，因果+10，仙缘+5。');
      break;
    case 'karma_bad':
      S.fate.karma-=10;
      S.stats.xianyuan-=5;
      addLog('作恶多端，因果-10，仙缘-5。');
      break;
    case 'karma_neutral':
      S.fate.karma=0;
      addLog('因果归零。');
      break;
    case 'karma_reincarnation':
      reincarnate();
      break;
  }
  renderAll();
}
function reincarnate(){
  if(!S.fate)return;
  S.fate.reincarnations++;
  // 保留部分修为，重新转世
  var keepRealm=Math.max(0,S.realm-5);
  S.realm=keepRealm;
  S.sub=0;
  S.xiuwei=0;
  S.qixue=S.maxQX;
  S.lingli=S.maxLL;
  S.fate.fateTokens+=50;
  addLog('轮回转世，保留部分修为，获得50命运代币。');
}

/* ---------- 命运改写 ---------- */
var FATE_REWRITES=[
  {id:'rewrite_live',name:'改写生死',desc:'改变死亡命运',cost:100},
  {id:'rewrite_wealth',name:'改写财富',desc:'获得大量灵石',cost:50},
  {id:'rewrite_power',name:'改写权力',desc:'获得至高位',cost:200},
  {id:'rewrite_love',name:'改写情缘',desc:'获得完美爱情',cost:80}
];
function rewriteFate(rewriteId){
  if(!S.fate)return;
  var rw=FATE_REWRITES.find(r=>r.id===rewriteId);
  if(!rw)return;
  if(S.fate.fateTokens<rw.cost)return toast('命运代币不足（需'+rw.cost+'）');
  S.fate.fateTokens-=rw.cost;
  switch(rewriteId){
    case 'rewrite_live':
      S.shouyuan+=10000;
      addLog('改写生死，寿元+10000。');
      break;
    case 'rewrite_wealth':
      S.lingshi+=10000000;
      addLog('改写财富，灵石+10000000。');
      break;
    case 'rewrite_power':
      S.stats.daoxin+=100;
      addLog('改写权力，道心+100。');
      break;
    case 'rewrite_love':
      S.stats.xianyuan+=100;
      addLog('改写情缘，仙缘+100。');
      break;
  }
  renderAll();
}

/* ---------- 命运子视图渲染 ---------- */
function renderFateView(body){
  var ft=S.fate;
  if(!ft){body.innerHTML='<div class="p-body">命运系统未开启</div>';return}
  var h='<div class="sword-view">';
  // 命运之线
  h+=viewFateLines();
  // 因果报应
  h+='<div class="sword-section"><div class="sword-section-title">因果报应</div>';
  h+='<div class="sword-card"><h3>因果值：'+ft.karma+'</h3><div class="si-desc">善有善报，恶有恶报。</div>';
  KARMA_EVENTS.forEach(function(ke){
    h+='<button class="cmd" style="margin-top:6px" onclick="karmaAction(\''+ke.id+'\')">'+ke.name+'</button>';
  });
  h+='</div></div>';
  // 命运改写
  h+='<div class="sword-section"><div class="sword-section-title">命运改写</div>';
  h+='<div class="sword-card"><h3>命运代币：'+ft.fateTokens+'</h3><div class="si-desc">消耗命运代币改写命运。</div>';
  FATE_REWRITES.forEach(function(rw){
    h+='<button class="cmd" style="margin-top:6px" onclick="rewriteFate(\''+rw.id+'\')">'+rw.name+'（'+rw.cost+'代币）</button>';
  });
  h+='</div></div>';
  // 轮回转世
  h+='<div class="sword-section"><div class="sword-section-title">轮回转世</div>';
  h+='<div class="sword-card"><h3>轮回次数：'+ft.reincarnations+'</h3><div class="si-desc">灵魂转世，重新开始。</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="karmaAction(\'karma_reincarnation\')">轮回转世</button></div>';
  h+='</div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 子视图注册 ---------- */
var _fateRV=renderSubView;
renderSubView=function(panel,title,body,v){
  if(v==='fate'){panel.classList.add('taofen');title.textContent='命运';renderFateView(body);return}
  return _fateRV(panel,title,body,v);
};

/* ---------- 命运命令路由 ---------- */
var _fateCmdOrig=null;
function fateCmd(k,v,p){
  if(k==='fate'){
    if(v==='panel'){openView('fate');return true;}
    if(v==='weaveFate'){weaveFate(p&&p[0]);return true;}
    if(v==='karmaAction'){karmaAction(p&&p[0]);return true;}
    if(v==='rewriteFate'){rewriteFate(p&&p[0]);return true;}
    return true;
  }
  return false;
}

/* ---------- 命运初始化钩子 ---------- */
var _fateInitOrig=null;
function fateInitOnRender(){
  if(S&&!S.fate)initFate();
}
var _fateRenderOrig=renderAll;
renderAll=function(){
  fateInitOnRender();
  return _fateRenderOrig();
};

/* ---------- 命运每月结算 ---------- */
var _fateMonthOrig=advanceMonth;
advanceMonth=function(){
  var r=_fateMonthOrig();
  if(r===false||S.dead)return r;
  if(S.fate){
    // 命运代币自然增长
    S.fate.fateTokens+=5;
    // 因果值衰减
    if(S.fate.karma>0)S.fate.karma=Math.max(0,S.fate.karma-1);
    if(S.fate.karma<0)S.fate.karma=Math.min(0,S.fate.karma+1);
  }
  return r;
};

/* ---------- 命运扩展完成标记 ---------- */
if(typeof S!=='undefined'&&S)S.fateExtended=true;

/* ========================================================================
   v2.2 扩展包「问道长生·灵智觉醒」—— 本地大模型深度接入 + 内容大扩展
   接入本地 Qwen 模型 (127.0.0.1:8080)，AI 驱动修仙体验
   ======================================================================== */

/* ---------- 本地 LLM 接入 ---------- */
var LLM_URL = 'http://127.0.0.1:8080/v1/chat/completions';
var LLM_MODEL = 'qwen-local';
var LLM_ENABLED = false;
var LLM_BUSY = false;

function llmCheck(){
  fetch('http://127.0.0.1:8080/v1/models', {method:'GET'})
    .then(function(r){return r.json()})
    .then(function(d){ LLM_ENABLED = !!(d && d.data && d.data.length); if(LLM_ENABLED && typeof addLog==='function') addLog('灵智已觉醒：本地大模型已连接。'); })
    .catch(function(){ LLM_ENABLED = false; });
}
if(typeof window !== 'undefined') llmCheck();

function llmCall(systemPrompt, userPrompt, callback, opts){
  opts = opts || {};
  if(!LLM_ENABLED){ callback(null, '灵智未觉醒（本地模型未运行）'); return; }
  if(LLM_BUSY){ callback(null, '灵智正在推演中，请稍候…'); return; }
  LLM_BUSY = true;
  var body = {
    model: LLM_MODEL,
    messages: [
      {role:'system', content: systemPrompt},
      {role:'user', content: userPrompt}
    ],
    temperature: opts.temp || 0.7,
    max_tokens: opts.maxTokens || 512,
    stream: false
  };
  fetch(LLM_URL, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(body)
  })
  .then(function(r){ return r.json(); })
  .then(function(d){
    LLM_BUSY = false;
    var txt = '';
    if(d && d.choices && d.choices[0] && d.choices[0].message){
      txt = d.choices[0].message.content || '';
    }
    callback(txt, null);
  })
  .catch(function(e){
    LLM_BUSY = false;
    callback(null, '灵智推演失败：' + (e.message||e));
  });
}

/* ---------- AI 灵智对话系统 ---------- */
var AI_CHAT_HISTORY = [];

function openAIChat(){
  var panel = document.getElementById('moreMenu');
  var html = '<div class="sword-view" style="padding:12px">';
  html += '<div class="sword-section"><div class="sword-section-title">灵智对话</div>';
  html += '<div class="sword-card"><div class="si-desc">与本地大模型对话，求教修仙之道、丹道、剑道、天机推演。</div>';
  html += '<div id="aiChatLog" style="max-height:300px;overflow-y:auto;margin:8px 0;padding:8px;background:rgba(0,0,0,.05);border-radius:8px;font-size:14px;line-height:1.6"></div>';
  html += '<input id="aiChatInput" type="text" placeholder="输入你的问题…" style="width:100%;padding:8px;border:1px solid var(--border);border-radius:6px;font-family:var(--sans);font-size:14px;margin-top:6px" />';
  html += '<button class="cmd" style="margin-top:6px" onclick="sendAIChat()">发送</button>';
  html += '<button class="cmd" style="margin-top:6px" onclick="clearAIChat()">清空</button>';
  html += '</div></div>';
  html += '<div class="sword-section"><div class="sword-section-title">快捷求教</div>';
  var quicks = [
    ['求教当前境界突破之法', '我当前境界为{realm}，修为{xiuwei}，请给我突破建议。'],
    ['丹道解惑', '我是一名修仙者，当前灵石{lingshi}，请推荐适合的丹药炼制方向。'],
    ['天机推演', '根据我的状态（寿元{shouyuan}，道心{daoxin}），推演我未来的修仙道路。'],
    ['功法参悟', '我当前悟性{wuxing}，请推荐适合参悟的功法方向。'],
    ['剑道心得', '请以剑道宗师身份，给我一段剑道感悟。']
  ];
  quicks.forEach(function(q){
    html += '<button class="cmd" style="margin-top:4px;font-size:13px" onclick="quickAIChat(\''+q[1].replace(new RegExp("'", "g"),"\\'")+'\')">'+q[0]+'</button>';
  });
  html += '</div></div>';
  if(panel){ panel.innerHTML = html; panel.classList.add('open'); }
}

function sendAIChat(){
  var inp = document.getElementById('aiChatInput');
  if(!inp) return;
  var txt = inp.value.trim();
  if(!txt) return;
  inp.value = '';
  appendAIChat('你', txt, 'user');
  AI_CHAT_HISTORY.push({role:'user', content: txt});
  var sysPrompt = '你是《问道长生》修仙世界的灵智，一位博学的修仙宗师。用户是修仙者。请用文言文与现代白话混合的风格回答，简洁而有深度，每次回答不超过200字。当前游戏状态：境界'+(S.realm||'炼气')+'，修为'+(S.xiuwei||0)+'，灵石'+(S.lingshi||0)+'，寿元'+(S.shouyuan||100)+'，道心'+(S.stats&&S.stats.daoxin||0)+'。';
  llmCall(sysPrompt, txt, function(resp, err){
    if(err){ appendAIChat('灵智', err, 'ai'); return; }
    appendAIChat('灵智', resp, 'ai');
    AI_CHAT_HISTORY.push({role:'assistant', content: resp});
  });
}

function quickAIChat(template){
  var txt = template
    .replace('{realm}', S.realm||'炼气')
    .replace('{xiuwei}', S.xiuwei||0)
    .replace('{lingshi}', S.lingshi||0)
    .replace('{shouyuan}', S.shouyuan||0)
    .replace('{daoxin}', (S.stats&&S.stats.daoxin)||0)
    .replace('{wuxing}', (S.stats&&S.stats.wuxing)||0);
  var inp = document.getElementById('aiChatInput');
  if(inp) inp.value = txt;
  sendAIChat();
}

function appendAIChat(who, text, cls){
  var log = document.getElementById('aiChatLog');
  if(!log) return;
  var div = document.createElement('div');
  div.style.marginBottom = '8px';
  div.innerHTML = '<b style="color:'+(cls==='user'?'var(--zijin)':'var(--qingyu)')+'">'+who+'：</b>'+text.replace(new RegExp("\\n", "g"),'<br>');
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
}

function clearAIChat(){
  AI_CHAT_HISTORY = [];
  var log = document.getElementById('aiChatLog');
  if(log) log.innerHTML = '';
}

/* ---------- AI 动态事件生成 ---------- */
function genAIEvent(callback){
  var sysPrompt = '你是修仙文字游戏的事件生成器。生成一个简短的修仙奇遇事件，JSON格式：{"title":"事件名","desc":"描述（50字以内）","choices":[{"text":"选项1","effect":"效果描述"},{"text":"选项2","effect":"效果描述"}]}。只输出JSON，不要其他内容。';
  var userPrompt = '当前境界：'+(S.realm||'炼气')+'，修为：'+(S.xiuwei||0)+'，灵石：'+(S.lingshi||0)+'。生成一个修仙奇遇。';
  llmCall(sysPrompt, userPrompt, function(resp, err){
    if(err || !resp){ callback(null); return; }
    try {
      var jsonMatch = resp.match(new RegExp("\\{[\\s\\S]*\\}"));
      if(jsonMatch){
        var ev = JSON.parse(jsonMatch[0]);
        callback(ev);
      } else {
        callback(null);
      }
    } catch(e){
      callback(null);
    }
  }, {temp:0.8, maxTokens:300});
}

/* ---------- AI 功法参悟 ---------- */
function aiWuDaoInsight(){
  var sysPrompt = '你是修仙世界的剑道/丹道宗师。根据修仙者的状态，给出一段功法参悟心得（80字以内），文言文风格，要有修仙意境。';
  var userPrompt = '境界：'+(S.realm||'炼气')+'，悟性：'+((S.stats&&S.stats.wuxing)||0)+'，剑悟：'+(S.jianwu||0)+'，道心：'+((S.stats&&S.stats.daoxin)||0)+'。请参悟功法。';
  llmCall(sysPrompt, userPrompt, function(resp, err){
    if(err){ if(typeof toast==='function') toast(err); return; }
    if(typeof addLog==='function') addLog('【灵智参悟】'+resp);
    if(S.stats) S.stats.daoxin = Math.min(999, (S.stats.daoxin||0)+5);
    if(typeof toast==='function') toast('功法参悟完成，道心+5');
    if(typeof renderAll==='function') renderAll();
  });
}

/* ---------- AI 天机推演 ---------- */
function aiTianjiDivination(){
  var sysPrompt = '你是修仙世界的天机推演师。根据修仙者的完整状态，推演未来3个月的运势（100字以内），要有吉凶、机缘、劫难。';
  var userPrompt = '境界：'+(S.realm||'炼气')+'，寿元：'+(S.shouyuan||100)+'，灵石：'+(S.lingshi||0)+'，道心：'+((S.stats&&S.stats.daoxin)||0)+'，仙缘：'+((S.stats&&S.stats.xianyuan)||0)+'，悟性：'+((S.stats&&S.stats.wuxing)||0)+'。推演天机。';
  llmCall(sysPrompt, userPrompt, function(resp, err){
    if(err){ if(typeof toast==='function') toast(err); return; }
    if(typeof addLog==='function') addLog('【天机推演】'+resp);
    if(typeof toast==='function') toast('天机推演完成');
    if(typeof renderAll==='function') renderAll();
  });
}

/* ---------- AI 丹道解惑 ---------- */
function aiDanDaoAdvice(){
  var sysPrompt = '你是修仙世界的丹道大师。根据修仙者的状态，推荐当前最适合炼制的丹药和炼丹方向（80字以内），要有具体丹药名。';
  var userPrompt = '境界：'+(S.realm||'炼气')+'，灵石：'+(S.lingshi||0)+'，悟性：'+((S.stats&&S.stats.wuxing)||0)+'。推荐丹药。';
  llmCall(sysPrompt, userPrompt, function(resp, err){
    if(err){ if(typeof toast==='function') toast(err); return; }
    if(typeof addLog==='function') addLog('【丹道解惑】'+resp);
    if(typeof toast==='function') toast('丹道解惑完成');
    if(typeof renderAll==='function') renderAll();
  });
}

/* ---------- 内容大扩展：新物品 ---------- */
var NEW_ITEMS_V22 = [
  {name:'九转金丹',qty:0,rank:'仙品',type:'丹药'},
  {name:'太乙青灵丹',qty:0,rank:'上品',type:'丹药'},
  {name:'混元霹雳弹',qty:0,rank:'上品',type:'法宝'},
  {name:'诛仙剑碎片',qty:0,rank:'仙品',type:'材料'},
  {name:'混沌灵根',qty:0,rank:'仙品',type:'灵根'},
  {name:'太初紫气',qty:0,rank:'仙品',type:'灵材'},
  {name:'鸿蒙道果',qty:0,rank:'仙品',type:'天材'},
  {name:'盘古精血',qty:0,rank:'仙品',type:'宝物'},
  {name:'女娲石',qty:0,rank:'仙品',type:'宝物'},
  {name:'伏羲八卦盘',qty:0,rank:'仙品',type:'法宝'},
  {name:'神农鼎',qty:0,rank:'仙品',type:'法宝'},
  {name:'轩辕剑',qty:0,rank:'仙品',type:'法宝'},
  {name:'昆仑镜',qty:0,rank:'仙品',type:'法宝'},
  {name:'昊天塔',qty:0,rank:'仙品',type:'法宝'},
  {name:'玲珑塔',qty:0,rank:'上品',type:'法宝'},
  {name:'打神鞭',qty:0,rank:'上品',type:'法宝'},
  {name:'封神榜',qty:0,rank:'仙品',type:'法宝'},
  {name:'河图洛书',qty:0,rank:'仙品',type:'法宝'},
  {name:'定海神针',qty:0,rank:'仙品',type:'法宝'},
  {name:'如意金箍棒',qty:0,rank:'仙品',type:'法宝'},
];

/* ---------- 内容大扩展：新事件 ---------- */
var NEW_EVENTS_V22 = [
  {title:'偶遇仙人指路', desc:'山中偶遇一白发仙人，指点迷津。', choices:[
    {text:'虚心求教', effect:'悟性+5，道心+3'},
    {text:' offerings 灵石', effect:'灵石-1000，获得仙缘+10'}
  ]},
  {title:'古洞奇遇', desc:'探险古洞，发现上古传承。', choices:[
    {text:'深入探索', effect:'可能获得法宝或功法'},
    {text:'谨慎退出', effect:'安全离开，获得少量灵石'}
  ]},
  {title:'仙魔大战', desc:'卷入仙魔两界大战，需要选择阵营。', choices:[
    {text:'助仙', effect:'声望+20，可能获得仙界法宝'},
    {text:'助魔', effect:'魔道功法+1，可能获得魔器'},
    {text:'两不相帮', effect:'安全离开，无所得'}
  ]},
  {title:'丹道大会', desc:'参加丹道大会，与各路丹师交流。', choices:[
    {text:'展示丹技', effect:'丹道经验+50，可能获得丹方'},
    {text:'观摩学习', effect:'丹道经验+20，悟性+2'},
    {text:'交易丹药', effect:'灵石+500'}
  ]},
  {title:'剑冢试炼', desc:'进入剑冢试炼，挑战剑灵。', choices:[
    {text:'全力挑战', effect:'剑悟+30，可能获得飞剑'},
    {text:'稳扎稳打', effect:'剑悟+15，安全'},
    {text:'退而求其次', effect:'剑悟+5，无风险'}
  ]},
  {title:'灵兽契约', desc:'偶遇灵兽，可签订契约。', choices:[
    {text:'签订契约', effect:'获得灵兽伙伴'},
    {text:'放生灵兽', effect:'仙缘+15， karma+5'},
    {text:'捕捉炼化', effect:'获得灵兽精血， karma-10'}
  ]},
  {title:'天劫降临', desc:'天劫突然降临，需要应对。', choices:[
    {text:'硬抗天劫', effect:'成功则境界提升，失败则受伤'},
    {text:'使用法宝抵御', effect:'消耗法宝，安全渡劫'},
    {text:'逃避天劫', effect:'寿元-100，境界不变'}
  ]},
  {title:'秘境开启', desc:'发现上古秘境入口，是否进入？', choices:[
    {text:'进入秘境', effect:'可能获得大量宝物'},
    {text:'标记位置', effect:'记录坐标，日后探索'},
    {text:'放弃', effect:'无事发生'}
  ]},
  {title:'道侣情缘', desc:'遇到有缘人，是否结为道侣？', choices:[
    {text:'结为道侣', effect:'获得道侣，双修加成'},
    {text:'婉拒', effect:'仙缘+5'},
    {text:'观望', effect:'无事发生'}
  ]},
  {title:'宗门任务', desc:'宗门发布紧急任务，需要 volunteers。', choices:[
    {text:'接受任务', effect:'声望+10，可能获得奖励'},
    {text:'拒绝', effect:'无事发生'}
  ]}
];

/* ---------- 内容大扩展：新功法 ---------- */
var NEW_SKILLS_V22 = [
  {name:'九天玄女诀', type:'功法', desc:'上古仙法，修炼速度+50%', level:1, maxLevel:10},
  {name:'太上忘情道', type:'功法', desc:'忘情悟道，道心+30，好感-20%', level:1, maxLevel:10},
  {name:'混沌创世诀', type:'功法', desc:'混沌初开，悟性+40%', level:1, maxLevel:10},
  {name:'盘古开天功', type:'功法', desc:'力拔山兮，气血+50%', level:1, maxLevel:10},
  {name:'女娲补天术', type:'功法', desc:'补天之力，防御+40%', level:1, maxLevel:10},
  {name:'伏羲八卦', type:'功法', desc:'八卦推演，悟性+35%，天机+20', level:1, maxLevel:10},
  {name:'神农百草经', type:'功法', desc:'百草精通，炼丹+50%', level:1, maxLevel:10},
  {name:'轩辕御剑术', type:'功法', desc:'御剑飞行，遁速+40%', level:1, maxLevel:10},
  {name:'昆仑镜法', type:'功法', desc:'镜照万里，神识+50%', level:1, maxLevel:10},
  {name:'昊天雷法', type:'功法', desc:'九天雷法，攻击+60%', level:1, maxLevel:10},
];

/* ---------- 内容大扩展：新境界 ---------- */
var NEW_REALMS_V22 = ['混元', '大罗', '准圣', '圣人', '天道', '超脱', '永恒', '无极', '混沌', '鸿蒙'];

/* ---------- 内容大扩展：新宗门 ---------- */
var NEW_SECTS_V22 = [
  {name:'昆仑仙宗', desc:'上古仙宗，剑道第一', specialty:'剑道'},
  {name:'蜀山剑派', desc:'蜀山剑修，剑阵闻名', specialty:'剑阵'},
  {name:'丹霞谷', desc:'丹道圣地，炼丹第一', specialty:'丹道'},
  {name:'器宗', desc:'炼器之宗，法宝第一', specialty:'器道'},
  {name:'符箓派', desc:'符箓专家，符道第一', specialty:'符道'},
  {name:'阵道门', desc:'阵法大师，阵道第一', specialty:'阵道'},
  {name:'御兽宗', desc:'御兽 experts，灵兽第一', specialty:'御兽'},
  {name:'天机阁', desc:'天机推演，占卜第一', specialty:'天机'},
  {name:'药王谷', desc:'药道圣地，医术第一', specialty:'药道'},
  {name:'魔道宗', desc:'魔道修士，魔功第一', specialty:'魔道'},
];

/* ---------- 内容大扩展：新灵根 ---------- */
var NEW_LINGGEN_V22 = [
  {name:'混沌灵根', desc:'混沌初开时的灵根，悟性+100%', quality:'仙品'},
  {name:'鸿蒙灵根', desc:'鸿蒙初判时的灵根，全属性+50%', quality:'仙品'},
  {name:'盘古灵根', desc:'盘古开天时的灵根，气血+100%', quality:'仙品'},
  {name:'女娲灵根', desc:'女娲造人时的灵根，防御+80%', quality:'仙品'},
  {name:'伏羲灵根', desc:'伏羲演卦时的灵根，悟性+80%', quality:'仙品'},
  {name:'神农灵根', desc:'神农尝草时的灵根，炼丹+80%', quality:'仙品'},
  {name:'轩辕灵根', desc:'轩辕铸剑时的灵根，攻击+80%', quality:'仙品'},
  {name:'昆仑灵根', desc:'昆仑仙山的灵根，神识+80%', quality:'仙品'},
  {name:'昊天灵根', desc:'昊天雷法的灵根，雷系+100%', quality:'仙品'},
  {name:'太初灵根', desc:'太初之气的灵根，全属性+30%', quality:'仙品'},
];

/* ---------- 内容大扩展：新天劫 ---------- */
var NEW_TIANJIE_V22 = [
  {name:'九重天劫', desc:'九重天劫，九死一生', damage:500, reward:'境界+1，寿元+1000'},
  {name:'混沌天劫', desc:'混沌之劫，毁灭一切', damage:800, reward:'混沌灵根，境界+2'},
  {name:'鸿蒙天劫', desc:'鸿蒙之劫，开天辟地', damage:1000, reward:'鸿蒙道果，境界+3'},
  {name:'盘古天劫', desc:'盘古之劫，开天之力', damage:1200, reward:'盘古精血，境界+3'},
  {name:'女娲天劫', desc:'女娲之劫，补天之力', damage:900, reward:'女娲石，境界+2'},
  {name:'伏羲天劫', desc:'伏羲之劫，八卦推演', damage:700, reward:'伏羲八卦盘，境界+2'},
  {name:'神农天劫', desc:'神农之劫，百草精通', damage:600, reward:'神农鼎，境界+2'},
  {name:'轩辕天劫', desc:'轩辕之劫，御剑之术', damage:750, reward:'轩辕剑，境界+2'},
  {name:'昆仑天劫', desc:'昆仑之劫，镜照万里', damage:650, reward:'昆仑镜，境界+2'},
  {name:'昊天天劫', desc:'昊天之劫，九天雷法', damage:850, reward:'昊天塔，境界+2'},
];

/* ---------- 初始化 ---------- */

/* ---------- v2.3 内容大扩展：新物品 ---------- */
var NEW_ITEMS_V23 = [
  {name:'九转炼器鼎',qty:0,rank:'仙品',type:'法宝'},
  {name:'太上玄灵符',qty:0,rank:'仙品',type:'符箓'},
  {name:'周天星斗大阵图',qty:0,rank:'仙品',type:'阵法'},
  {name:'御兽灵环',qty:0,rank:'仙品',type:'法宝'},
  {name:'天机罗盘',qty:0,rank:'仙品',type:'法宝'},
  {name:'五行聚灵阵',qty:0,rank:'上品',type:'阵法'},
  {name:'雷火双修符',qty:0,rank:'上品',type:'符箓'},
  {name:'百炼精金',qty:0,rank:'上品',type:'材料'},
  {name:'万年灵木',qty:0,rank:'上品',type:'材料'},
  {name:'深海玄冰',qty:0,rank:'上品',type:'材料'},
  {name:'地心岩浆',qty:0,rank:'上品',type:'材料'},
  {name:'紫霄神雷',qty:0,rank:'仙品',type:'材料'},
  {name:'混沌之气',qty:0,rank:'仙品',type:'材料'},
  {name:'鸿蒙紫气',qty:0,rank:'仙品',type:'材料'},
  {name:'盘古精血',qty:0,rank:'仙品',type:'材料'},
  {name:'女娲土',qty:0,rank:'仙品',type:'材料'},
  {name:'伏羲卦石',qty:0,rank:'仙品',type:'材料'},
  {name:'神农百草',qty:0,rank:'仙品',type:'材料'},
  {name:'轩辕残剑',qty:0,rank:'仙品',type:'材料'},
  {name:'昆仑玄玉',qty:0,rank:'仙品',type:'材料'},
];

/* ---------- v2.3 内容大扩展：新事件 ---------- */
var NEW_EVENTS_V23 = [
  {title:'炼器大师指点', desc:'偶遇炼器大师，指点炼器之道。', choices:[
    {text:'虚心学习', effect:'炼器+10，悟性+3'},
    {text:'求购法宝', effect:'灵石-2000，获得随机法宝'}
  ]},
  {title:'符箓传承', desc:'发现上古符箓传承。', choices:[
    {text:'研习符箓', effect:'符道+15'},
    {text:'出售符纸', effect:'灵石+300'}
  ]},
  {title:'阵法试炼', desc:'进入阵法试炼空间。', choices:[
    {text:'破阵而出', effect:'阵道+20，可能获得阵图'},
    {text:'困守阵中', effect:'寿元-50'}
  ]},
  {title:'灵兽进化', desc:'灵兽出现进化迹象。', choices:[
    {text:'助其进化', effect:'灵兽升级，战斗力+50%'},
    {text:'炼化精血', effect:'获得精血，灵兽消失'}
  ]},
  {title:'天机推演', desc:'天机阁长老为你推演天机。', choices:[
    {text:'倾听天机', effect:'仙缘+20，获得预言'},
    {text:'婉拒', effect:'无事发生'}
  ]},
  {title:'秘境探索', desc:'发现上古秘境，需要组队探索。', choices:[
    {text:'独自进入', effect:'高风险高回报'},
    {text:'组队探索', effect:'安全但收益共享'},
    {text:'放弃', effect:'无事发生'}
  ]},
  {title:'道心考验', desc:'心魔幻境，需要道心坚定。', choices:[
    {text:'勇往直前', effect:'道心+10，失败则心魔+1'},
    {text:' retreat', effect:'安全但道心-2'}
  ]},
  {title:'仙缘奇遇', desc:'仙缘降临，机遇与风险并存。', choices:[
    {text:'接受仙缘', effect:'随机获得仙品宝物'},
    {text:'拒绝仙缘', effect:'仙缘+5， karma+3'}
  ]},
  {title:'宗门比武', desc:'宗门内比武大会。', choices:[
    {text:'参加比武', effect:'声望+15，可能获得奖励'},
    {text:'观战学习', effect:'悟性+5'}
  ]},
  {title:'渡劫失败', desc:'渡劫失败，需要恢复。', choices:[
    {text:'闭关恢复', effect:'寿元-200，境界不变'},
    {text:'服用丹药', effect:'灵石-1000，境界不变'}
  ]}
];

/* ---------- v2.3 内容大扩展：新功法 ---------- */
var NEW_SKILLS_V23 = [
  {name:'九天玄女诀·进阶', type:'功法', desc:'进阶仙法，修炼速度+80%', level:1, maxLevel:15},
  {name:'太上忘情道·大成', type:'功法', desc:'大成忘情，道心+50', level:1, maxLevel:15},
  {name:'混沌创世诀·圆满', type:'功法', desc:'圆满混沌，悟性+60%', level:1, maxLevel:15},
  {name:'盘古开天功·大成', type:'功法', desc:'大成开天，气血+80%', level:1, maxLevel:15},
  {name:'女娲补天术·圆满', type:'功法', desc:'圆满补天，防御+60%', level:1, maxLevel:15},
  {name:'伏羲八卦·大成', type:'功法', desc:'大成八卦，悟性+50%，天机+30', level:1, maxLevel:15},
  {name:'神农百草经·圆满', type:'功法', desc:'圆满百草，炼丹+80%', level:1, maxLevel:15},
  {name:'轩辕御剑术·大成', type:'功法', desc:'大成御剑，遁速+60%', level:1, maxLevel:15},
  {name:'昆仑镜法·圆满', type:'功法', desc:'圆满镜法，神识+80%', level:1, maxLevel:15},
  {name:'昊天雷法·大成', type:'功法', desc:'大成雷法，攻击+100%', level:1, maxLevel:15},
];

/* ---------- v2.3 内容大扩展：新境界 ---------- */
var NEW_REALMS_V23 = ['太乙', '大罗金仙', '混元大罗', '混元圣人', '混元无极', '混元太极', '混元开天', '混元辟地', '混元造化', '混元归一'];

/* ---------- v2.3 内容大扩展：新宗门 ---------- */
var NEW_SECTS_V23 = [
  {name:'太乙仙宗', desc:'太乙道统，炼丹第一', specialty:'丹道'},
  {name:'大罗剑派', desc:'大罗剑修，剑道第一', specialty:'剑道'},
  {name:'混元道宗', desc:'混元道统，悟道第一', specialty:'悟道'},
  {name:'无极魔宗', desc:'无极魔道，魔功第一', specialty:'魔道'},
  {name:'太极剑派', desc:'太极剑法，以柔克刚', specialty:'剑道'},
  {name:'开天宗', desc:'开天辟地，力量第一', specialty:'力量'},
  {name:'辟地宗', desc:'辟地造物，防御第一', specialty:'防御'},
  {name:'造化宗', desc:'造化万物，生命第一', specialty:'生命'},
  {name:'归一道', desc:'归一混元，全属性+30%', specialty:'全属性'},
  {name:'混沌宗', desc:'混沌初开，混沌灵根', specialty:'混沌'},
];

/* ---------- v2.3 内容大扩展：新灵根 ---------- */
var NEW_LINGGEN_V23 = [
  {name:'太乙灵根', desc:'太乙道统的灵根，悟性+120%', quality:'仙品'},
  {name:'大罗灵根', desc:'大罗金仙的灵根，全属性+60%', quality:'仙品'},
  {name:'混元灵根', desc:'混元大罗的灵根，全属性+80%', quality:'仙品'},
  {name:'无极灵根', desc:'无极魔道的灵根，魔功+100%', quality:'仙品'},
  {name:'太极灵根', desc:'太极剑派的灵根，剑道+80%', quality:'仙品'},
  {name:'开天灵根', desc:'开天辟地的灵根，力量+100%', quality:'仙品'},
  {name:'辟地灵根', desc:'辟地造物的灵根，防御+100%', quality:'仙品'},
  {name:'造化灵根', desc:'造化万物的灵根，生命+100%', quality:'仙品'},
  {name:'归一灵根', desc:'归一混元的灵根，全属性+40%', quality:'仙品'},
  {name:'混沌灵根·进化', desc:'混沌灵根进化版，悟性+150%', quality:'仙品'},
];

/* ---------- v2.3 内容大扩展：新天劫 ---------- */
var NEW_TIANJIE_V23 = [
  {name:'太乙天劫', desc:'太乙道统的天劫，九死一生', damage:1500, reward:'太乙道果，境界+2'},
  {name:'大罗天劫', desc:'大罗金仙的天劫，毁灭一切', damage:2000, reward:'大罗金身，境界+3'},
  {name:'混元天劫', desc:'混元大罗的天劫，开天辟地', damage:2500, reward:'混元道果，境界+3'},
  {name:'无极天劫', desc:'无极魔道的天劫，魔气滔天', damage:2200, reward:'无极魔丹，境界+3'},
  {name:'太极天劫', desc:'太极剑派的天劫，阴阳交泰', damage:1800, reward:'太极剑，境界+2'},
  {name:'开天天劫', desc:'开天辟地的天劫，力量无匹', damage:3000, reward:'开天斧，境界+3'},
  {name:'辟地天劫', desc:'辟地造物的天劫，防御无敌', damage:1600, reward:'辟地盾，境界+2'},
  {name:'造化天劫', desc:'造化万物的天劫，生命无尽', damage:1400, reward:'造化鼎，境界+2'},
  {name:'归一天劫', desc:'归一混元的天劫，全属性+50%', damage:2800, reward:'归一珠，境界+3'},
  {name:'混沌天劫·进化', desc:'混沌天劫进化版，毁灭一切', damage:3500, reward:'混沌道果，境界+4'},
];

/* ---------- v2.3 初始化 ---------- */
function initV23(){
  if(typeof SHOP !== 'undefined'){
    NEW_ITEMS_V23.forEach(function(it){
      if(!SHOP.find(function(s){return s.name===it.name})){
        SHOP.push(it);
      }
    });
  }
  if(typeof WUDAO_BRANCH !== 'undefined'){
    NEW_SKILLS_V23.forEach(function(sk){
      if(!WUDAO_BRANCH.find(function(w){return w[0]===sk.name})){
        WUDAO_BRANCH.push([sk.name.toLowerCase().replace(new RegExp("\\s", "g"),'_'), sk.name+'，'+sk.desc]);
      }
    });
  }
  if(typeof addLog==='function') addLog('仙域探秘 v2.3 已加载：炼器/符箓/阵法/御兽 + 仙域内容大扩展。');
}

function initV22(){
  if(typeof SHOP !== 'undefined'){
    NEW_ITEMS_V22.forEach(function(it){
      if(!SHOP.find(function(s){return s.name===it.name})){
        SHOP.push(it);
      }
    });
  }
  if(typeof WUDAO_BRANCH !== 'undefined'){
    NEW_SKILLS_V22.forEach(function(sk){
      if(!WUDAO_BRANCH.find(function(w){return w[0]===sk.name})){
        WUDAO_BRANCH.push([sk.name.toLowerCase().replace(new RegExp("\\s", "g"),'_'), sk.name+'，'+sk.desc]);
      }
    });
  }
  if(typeof addLog==='function') addLog('灵智觉醒 v2.2 已加载：本地大模型接入 + 内容大扩展。');
}

if(typeof S!=='undefined'&&S){
  initV22();
  initV23();
  S.v23Loaded = true;
  S.v22Loaded = true;
}

/* ---------- v2.2 完成标记 ---------- */


/* ============================================================
   v2.4 「万剑归宗」—— 剑修玩法大幅扩展
   剑招16新招+熟练度 / 飞剑6把+剑匣合璧 / 剑意7种 /
   剑冢10→30层 / 剑侍 / 剑阵 / 剑会 / 磨剑台 / 悟剑崖 / 称号
   ============================================================ */
var V24 = {
  ZHAO:[
    {id:'ci_jian',name:'刺剑式',lv:2,cost:6,pow:1.00,tier:'凡',d:'一刺快准，剑修起手'},
    {id:'liao_jian',name:'撩剑式',lv:2,cost:9,pow:1.15,tier:'凡',d:'自下撩起，破人下盘'},
    {id:'pi_shan',name:'劈山式',lv:3,cost:11,pow:1.25,tier:'凡',d:'力劈如山，硬碰硬'},
    {id:'liu_yun',name:'流云剑',lv:4,cost:14,pow:1.55,tier:'灵',d:'剑走流云，连绵不绝'},
    {id:'duan_shui',name:'断水式',lv:4,cost:16,pow:1.65,tier:'灵',d:'一剑分水，锋锐无双'},
    {id:'jing_lei',name:'惊雷剑',lv:5,cost:18,pow:1.85,tier:'灵',d:'剑出如雷，快得看不见'},
    {id:'qian_feng',name:'千锋式',lv:5,cost:20,pow:1.90,tier:'灵',d:'一剑化千锋，密不透风'},
    {id:'luo_xing',name:'落星剑',lv:6,cost:26,pow:2.25,tier:'玄',d:'剑如流星坠落，重压千钧'},
    {id:'han_jiang',name:'寒江雪',lv:6,cost:24,pow:2.15,tier:'玄',d:'剑气成雪，寒彻骨髓'},
    {id:'lie_kong',name:'裂空斩',lv:7,cost:30,pow:2.55,tier:'玄',d:'一剑裂空，空间为之震荡'},
    {id:'jiu_xiao',name:'九霄雷动',lv:7,cost:32,pow:2.70,tier:'玄',d:'九霄雷霆附于剑锋'},
    {id:'tai_xu',name:'太虚剑典',lv:8,cost:42,pow:3.10,tier:'仙',d:'太虚一击，虚实难辨'},
    {id:'zhu_xian',name:'诛仙一剑',lv:8,cost:48,pow:3.45,tier:'仙',d:'传说可弑仙人的一剑'},
    {id:'wan_jian_gui',name:'万剑归墟',lv:9,cost:60,pow:4.00,tier:'神',d:'万剑归于虚无，一切成空'},
    {id:'tian_wai',name:'天外飞仙',lv:9,cost:70,pow:4.50,tier:'神',d:'剑从天外来，神仙避路'},
    {id:'jian_zhu',name:'剑主天地',lv:9,cost:80,pow:5.00,tier:'神',d:'剑域展开，天地为剑'}
  ],
  FLY:[
    {id:'qingping',name:'青萍剑',rank:'玄器',atk:36,d:'风属性飞剑，攻击+36，出手更快'},
    {id:'liuguang',name:'流光剑',rank:'玄器',atk:34,d:'光属性飞剑，攻击+34，连击率高'},
    {id:'zhanyue',name:'斩月剑',rank:'仙器',atk:52,d:'月华所铸，攻击+52，夜间更强'},
    {id:'cangming',name:'沧溟剑',rank:'仙器',atk:55,d:'深海玄铁所铸，攻击+55'},
    {id:'taigu',name:'太古剑胎',rank:'神器',atk:75,d:'上古剑胎，攻击+75，可孕剑灵'},
    {id:'zhuxian',name:'诛仙剑',rank:'神器',atk:90,d:'四剑之首，攻击+90，破一切护体'}
  ],
  INTENTS:{
    pojun:{name:'破军剑意',d:'杀伐果决，暴击率大幅提升'},
    jinghong:{name:'惊鸿剑意',d:'身法如鸿，闪避与遁走更易'},
    tiangang:{name:'天罡剑意',d:'罡气护体，受伤降低'},
    youming:{name:'幽冥剑意',d:'阴柔噬血，伤敌回血'},
    leiting:{name:'雷霆剑意',d:'雷随剑走，有概率追加一击'},
    lunhui:{name:'轮回剑意',d:'越是濒死，剑势越盛'},
    taixu:{name:'太虚剑意',d:'万法皆虚，全属性微增'}
  },
  SOULS:[
    {id:'soul_qingfeng',name:'青锋剑灵',cost:2600,atk:8,d:'温养于青锋剑中的剑灵，助战伤害随等级提升'},
    {id:'soul_chixiao',name:'赤霄剑灵',cost:5200,atk:14,d:'性烈如火，出手凶狠'},
    {id:'soul_xuanming',name:'玄冥剑灵',cost:9000,atk:20,d:'阴寒剑灵，可削弱敌方'},
    {id:'soul_taichu',name:'太初剑灵',cost:16000,atk:30,d:'上古剑灵，剑意通神'}
  ],
  ARRAYS:[
    {id:'arr_yizi',name:'一字长蛇剑阵',cost:25,jw:0,turns:3,dmg:1.15,red:0.15,d:'三回合内剑招伤害+15%，受伤-15%'},
    {id:'arr_wuxing',name:'五行剑阵',cost:40,jw:200,turns:4,dmg:1.30,red:0.10,d:'四回合内伤害+30%'},
    {id:'arr_zhuxian',name:'诛仙剑阵',cost:70,jw:600,turns:3,dmg:1.60,red:0.30,d:'三回合内伤害+60%，受伤-30%'}
  ],
  TITLES:[
    {id:'t_rujian',name:'入剑者',cond:function(s){return s.jian>=2},qx:0,atk:0.02},
    {id:'t_jianke',name:'剑客',cond:function(s){return s.jian>=4},qx:0,atk:0.04},
    {id:'t_jianxin',name:'剑心通明',cond:function(s){return s.flags&&s.flags.jianxintongming},qx:0.05,atk:0.06},
    {id:'t_jianjun',name:'剑君',cond:function(s){return (swordEnsure().tombBest||0)>=15},qx:0.08,atk:0.08},
    {id:'t_jianzun',name:'剑尊',cond:function(s){return s.jian>=7},qx:0.12,atk:0.12},
    {id:'t_jiansheng',name:'剑圣',cond:function(s){return (S.sword&&S.sword.arenaStreak||0)>=10&&s.jian>=7},qx:0.18,atk:0.18}
  ]
};

/* ---------- 合并数据 ---------- */
(function(){
  if(typeof SWORD_ZHAO!=='undefined'){
    V24.ZHAO.forEach(function(z){
      var old=SWORD_ZHAO.find(function(x){return x.id===z.id});
      if(old){old.pow=z.pow;}
      else{var o={};for(var k in z)o[k]=z[k];o.v24=1;o.type='atk';SWORD_ZHAO.push(o);}
    });
  }
  if(typeof FLYING_SWORDS!=='undefined'){
    V24.FLY.forEach(function(f){
      if(!FLYING_SWORDS.find(function(x){return x.id===f.id})){
        var o={};for(var k in f)o[k]=f[k];o.v24=1;FLYING_SWORDS.push(o);
      }
    });
  }
  if(typeof SWORD_INTENTS!=='undefined'){
    for(var k in V24.INTENTS){
      if(!SWORD_INTENTS[k])SWORD_INTENTS[k]={name:V24.INTENTS[k].name,d:V24.INTENTS[k].d,buff:function(){}};
    }
  }
  if(typeof SWORD_TOMB!=='undefined'){
    var extra=[
      {floor:11,name:'剑冢游魂',hp:3200,atk:330,drop:'青萍剑'},
      {floor:12,name:'残剑守卫',hp:3800,atk:380,drop:null},
      {floor:13,name:'剑意傀儡',hp:4500,atk:440,drop:null},
      {floor:14,name:'古剑魂',hp:5300,atk:510,drop:'流光剑'},
      {floor:15,name:'万剑执剑人',hp:6200,atk:600,drop:'斩月剑'},
      {floor:16,name:'剑冢深处·剑魅',hp:7200,atk:700,drop:null},
      {floor:17,name:'血剑修罗',hp:8400,atk:820,drop:null},
      {floor:18,name:'剑冢龙魂',hp:9800,atk:960,drop:'沧溟剑'},
      {floor:19,name:'无名剑客',hp:11500,atk:1150,drop:null},
      {floor:20,name:'剑君残念',hp:13500,atk:1350,drop:'太古剑胎'},
      {floor:21,name:'剑域守门者',hp:16000,atk:1600,drop:null},
      {floor:22,name:'剑之炼狱',hp:19000,atk:1900,drop:null},
      {floor:23,name:'万剑之心',hp:22000,atk:2200,drop:'诛仙剑'},
      {floor:24,name:'剑冢之主·影',hp:26000,atk:2600,drop:null},
      {floor:25,name:'古剑圣残念',hp:30000,atk:3000,drop:null},
      {floor:26,name:'剑道天关',hp:36000,atk:3600,drop:null},
      {floor:27,name:'天上剑仙',hp:43000,atk:4300,drop:null},
      {floor:28,name:'剑主化身',hp:52000,atk:5200,drop:null},
      {floor:29,name:'万剑归宗·终',hp:62000,atk:6200,drop:null},
      {floor:30,name:'万剑之祖',hp:75000,atk:7500,drop:null}
    ];
    extra.forEach(function(l){
      if(!SWORD_TOMB.find(function(x){return x.floor===l.floor})){
        var o={};for(var k in l)o[k]=l[k];o.v24=1;SWORD_TOMB.push(o);
      }
    });
  }
})();

/* ---------- 状态补齐 ---------- */
function v24Ensure(){
  if(typeof S==='undefined'||!S)return null;
  var sw=swordEnsure();
  if(!sw)return null;
  if(!sw.zhaoLv)sw.zhaoLv={};
  if(sw.flying2===undefined)sw.flying2=null;
  if(sw.soul===undefined)sw.soul=null;
  if(sw.soulLv===undefined)sw.soulLv=0;
  if(sw.souls===undefined)sw.souls=[];
  if(sw.arr===undefined)sw.arr=null;
  if(sw.arrKnown===undefined)sw.arrKnown=[];
  if(sw.arenaStreak===undefined)sw.arenaStreak=0;
  if(sw.arenaBest===undefined)sw.arenaBest=0;
  if(sw.titles===undefined)sw.titles={};
  if(sw.millCount===undefined)sw.millCount=0;
  if(sw.intentExp===undefined)sw.intentExp=0;
  if(sw.customZhao===undefined)sw.customZhao=[];
  return sw;
}
try{v24Ensure()}catch(e){}

/* ---------- 剑招熟练度 ---------- */
function v24ZhaoLv(id){var sw=v24Ensure();return sw.zhaoLv[id]||0}
function v24ZhaoDmg(z){
  var lv=v24ZhaoLv(z.id);
  var base=(S.jianwu||0)*0.35+60;
  var dmg=base*(z.pow||1)*(1+lv*0.12);
  if(S.jianPath==='fan')dmg*=1.1;
  if(S.jianPath==='mo')dmg*=1.2;
  if(swordEnsure().intent==='pojun')dmg*=1.05;
  var b=S.battle;
  if(b&&b.v24dmgTurn>0)dmg*=b.v24dmgMul||1;
  dmg*=(1+v24TitleAtk());
  return Math.round(dmg);
}

/* ---------- 包装：剑招伤害 ---------- */
var _saz24 = swordApplyZhao;
swordApplyZhao=function(z,enemy){
  if(!z||!z.v24)return _saz24(z,enemy);
  var sw=v24Ensure();
  S.lingli=Math.max(0,S.lingli-(z.cost||10));
  var dmg=v24ZhaoDmg(z);
  var msg=z.name+'·剑出，造成'+dmg+'伤害';
  enemy.hp=Math.max(0,enemy.hp-dmg);
  addLog(msg);
  // 雷霆剑意：追加一击
  if(sw.intent==='leiting'&&chance(10+sw.intentLv*4)){
    var d2=Math.round(dmg*0.5);
    enemy.hp=Math.max(0,enemy.hp-d2);
    addLog('雷霆剑意·剑走雷随，追加'+d2+'伤害');
  }
  // 幽冥剑意：吸血
  if(sw.intent==='youming'&&sw.intentLv>0){
    var heal=Math.round(dmg*0.04*sw.intentLv);
    S.qixue=Math.min(S.maxQX,S.qixue+heal);
    addLog('幽冥剑意，噬血回复'+heal+'气血');
  }
  if(sw.flying){
    var fa=swordFlyAtk(sw.flying.id);
    if(sw.flying2)fa+=Math.round(swordFlyAtk(sw.flying2.id)*0.4);
    enemy.hp=Math.max(0,enemy.hp-fa);
    addLog('飞剑'+sw.flying.name+'随剑同出，额外'+fa+'伤害');
  }
  if(sw.soul&&sw.soulLv>0&&chance(35)){
    var sd=v24SoulAtk();
    enemy.hp=Math.max(0,enemy.hp-sd);
    addLog('剑侍'+sw.soul.name+'出剑，额外'+sd+'伤害');
  }
  return dmg;
};

/* ---------- 包装：玩家普通伤害 ---------- */
var _pdm24=playerDamage;
playerDamage=function(base,method){
  var d=_pdm24(base,method);
  var sw=v24Ensure(),m=1;
  // 剑意
  var ib=v24IntentBuff(sw.intent,sw.intentLv);
  m*= (1+ib.atk);
  if(sw.intent==='pojun'&&chance(ib.crit*100)){m*=1.6;addLog('破军剑意·暴击')}
  if(sw.intent==='lunhui'&&S.qixue<S.maxQX*0.5)m*=(1+0.08*sw.intentLv);
  // 剑侍
  if(sw.soul&&sw.soulLv>0)m*=(1+0.02*sw.soulLv);
  // 称号
  m*=(1+v24TitleAtk());
  // 剑阵
  var b=S.battle;
  if(b&&b.v24dmgTurn>0)m*=b.v24dmgMul||1;
  // 剑匣合璧
  if(sw.flying&&sw.flying2)m*=1.08;
  return Math.round(d*m);
};
function v24IntentBuff(intent,lv){
  var o={atk:0,crit:0,dodge:0,red:0,lifesteal:0};
  if(!intent||!lv)return o;
  if(intent==='pojun'){o.atk=0.04*lv;o.crit=0.03*lv}
  else if(intent==='jinghong'){o.dodge=0.03*lv;o.atk=0.02*lv}
  else if(intent==='tiangang'){o.red=0.04*lv;o.atk=0.02*lv}
  else if(intent==='youming'){o.lifesteal=0.04*lv;o.atk=0.03*lv}
  else if(intent==='leiting'){o.atk=0.05*lv}
  else if(intent==='lunhui'){o.atk=0.03*lv}
  else if(intent==='taixu'){o.atk=0.05*lv;o.red=0.02*lv}
  return o;
}
function v24TitleAtk(){
  var sw=v24Ensure(),t=0;
  V24.TITLES.forEach(function(x){if(sw.titles[x.id])t+=x.atk});
  return t;
}
function v24TitleQx(){
  var sw=v24Ensure(),t=0;
  V24.TITLES.forEach(function(x){if(sw.titles[x.id])t+=x.qx});
  return t;
}

/* ---------- 包装：敌方回合（剑阵/闪避/减伤） ---------- */
var _etm24=enemyTurn;
enemyTurn=function(extra){
  var b=S.battle;
  if(!b)return _etm24(extra);
  var sw=v24Ensure();
  // 惊鸿剑意闪避
  if(sw.intent==='jinghong'&&sw.intentLv>0&&chance(4*sw.intentLv)){
    b.log.push('惊鸿剑意·身随剑走，避开这一击');
    b.turn++;
    return;
  }
  var before=S.qixue;
  var r=_etm24(extra);
  if(S.battle===b){
    var lost=before-S.qixue;
    if(lost>0){
      var cut=0;
      if(b.v24redTurn>0&&b.v24redMul>0)cut+=lost*b.v24redMul;
      var ib=v24IntentBuff(sw.intent,sw.intentLv);
      if(ib.red>0)cut+=lost*ib.red;
      if(sw.soulLv>0)cut+=lost*0.01*sw.soulLv;
      cut=Math.round(cut);
      if(cut>0){S.qixue=Math.min(S.maxQX,S.qixue+cut);b.log.push('剑气护体，化解'+cut+'伤害')}
    }
    if(b.v24redTurn>0)b.v24redTurn--;
    if(b.v24dmgTurn>0)b.v24dmgTurn--;
  }
  return r;
};

/* ---------- 剑侍 ---------- */
function v24SoulAtk(){
  var sw=v24Ensure();
  if(!sw.soul)return 0;
  return Math.round(sw.soul.atk+sw.soulLv*6+(S.jianwu||0)*0.05);
}
function v24RecruitSoul(id){
  var sw=v24Ensure();
  var sd=V24.SOULS.find(function(x){return x.id===id});
  if(!sd)return;
  if(sw.souls.indexOf(id)>=0)return toast('已拥有此剑侍');
  if(S.lingshi<sd.cost)return toast('灵石不足（需'+sd.cost+'）');
  S.lingshi-=sd.cost;
  sw.souls.push(id);
  if(!sw.soul)sw.soul=sd;
  addLog('剑灵认主：'+sd.name);
  renderAll();
}
function v24EquipSoul(id){
  var sw=v24Ensure();
  if(sw.souls.indexOf(id)<0)return toast('尚未收服此剑灵');
  sw.soul=V24.SOULS.find(function(x){return x.id===id});
  addLog('剑侍更换为 '+sw.soul.name);
  renderAll();
}
function v24SoulLvUp(){
  var sw=v24Ensure();
  if(!sw.soul)return toast('尚无剑侍');
  if(sw.soulLv>=10)return toast('剑侍已至圆满');
  var c=(sw.soulLv+1)*800, jw=(sw.soulLv+1)*150;
  if(S.lingshi<c)return toast('灵石不足（需'+c+'）');
  if((S.jianwu||0)<jw)return toast('剑道感悟不足（需'+jw+'）');
  S.lingshi-=c;S.jianwu-=jw;sw.soulLv++;
  addLog(sw.soul.name+' 温养至 Lv.'+sw.soulLv);
  renderAll();
}

/* ---------- 剑阵 ---------- */
function v24LearnArray(id){
  var sw=v24Ensure();
  var a=V24.ARRAYS.find(function(x){return x.id===id});
  if(!a)return;
  if(sw.arrKnown.indexOf(id)>=0)return toast('已习得此剑阵');
  if((S.jianwu||0)<a.jw)return toast('剑道感悟不足（需'+a.jw+'）');
  var c=a.cost*40;
  if(S.lingshi<c)return toast('灵石不足（需'+c+'）');
  S.lingshi-=c;
  sw.arrKnown.push(id);
  addLog('参悟剑阵：'+a.name);
  renderAll();
}
function v24SetArray(id){
  var sw=v24Ensure();
  sw.arr=V24.ARRAYS.find(function(x){return x.id===id})||null;
  addLog(sw.arr?('设阵：'+sw.arr.name):'收起剑阵');
  renderAll();
}
function v24CastArray(){
  var b=S.battle;
  if(!b)return;
  var sw=v24Ensure();
  if(!sw.arr)return toast('尚未设阵');
  var a=sw.arr;
  if(S.lingli<a.cost)return toast('灵力不足（需'+a.cost+'）');
  if(b.v24dmgTurn>0)return toast('剑阵尚在运转');
  S.lingli-=a.cost;
  b.v24dmgTurn=a.turns;b.v24dmgMul=a.dmg;
  b.v24redTurn=a.turns;b.v24redMul=a.red;
  b.log.push('你布下'+a.name+'，剑势大盛');
  enemyTurn();
  renderAll();
}
function v24SoulCast(){
  var b=S.battle;
  if(!b)return;
  var sw=v24Ensure();
  if(!sw.soul)return toast('尚无剑侍');
  if(b.v24SoulUsed)return toast('剑侍本战已出手');
  b.v24SoulUsed=true;
  var d=v24SoulAtk()*2;
  b.e.hp=Math.max(0,b.e.hp-d);
  b.log.push('剑侍'+sw.soul.name+'全力一击，造成'+d+'伤害');
  if(b.e.hp<=0){winBattle();return}
  enemyTurn();
  renderAll();
}

/* ---------- 包装 bAct ---------- */
var _bAct24=bAct;
bAct=function(a){
  if(a==='zhen'){v24CastArray();return}
  if(a==='soul'){v24SoulCast();return}
  return _bAct24(a);
};

/* ---------- 战斗界面（重写，剑招分组换行） ---------- */



/* ---------- 战斗剪影（SVG） ---------- */
function fighterSVG(kind){
 var beast='<svg class="fighter" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 46c0-8 6-14 14-14h8c6 0 10 3 12 7"/><path d="M20 46c0-5 4-9 9-9h6c5 0 8 3 9 6"/><circle cx="45" cy="27" r="7"/><path d="M38 23c-3-3-7-4-9-2M52 23c3-2 5-1 6 1"/><path d="M16 50l-4 8M26 52l-2 8M42 51l3 8M50 49l5 7"/></g></svg>';
 var human='<svg class="fighter" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="28" cy="16" r="7"/><path d="M28 24v14"/><path d="M28 27l-9 7M28 27l9-2"/><path d="M28 38l-7 12M28 38l7 12"/><path d="M48 10l-3 34"/><path d="M45 12l6 5"/></g></svg>';
 var puppet='<svg class="fighter" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="18" y="16" width="22" height="26" rx="4"/><circle cx="27" cy="27" r="3"/><circle cx="37" cy="27" r="3"/><path d="M25 35h10"/><path d="M29 42v10M22 52h16"/></g></svg>';
 var self='<svg class="fighter" viewBox="0 0 64 64"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="30" cy="17" r="8"/><path d="M30 26v16"/><path d="M30 30l-10 8M30 30l10-4"/><path d="M30 42l-8 12M30 42l8 12"/><path d="M50 8l-4 40"/><path d="M46 10l7 6"/><path d="M41 30l10-3"/></g></svg>';
 if(kind==='self')return self;
 if(kind==='mijing')return puppet;
 if(kind==='sanxiu'||kind==='feitu'||kind==='choujia')return human;
 return beast;
}

function renderBattle(body){
  var b=S.battle,e=b.e;
  var sw=v24Ensure();
  var h=sceneStrip('battle|'+e.name);
  h+='<div class="battle-grid">';
  h+='<div class="combatant"><div class="fighter-wrap">'+fighterSVG('self')+'</div><div class="cn">你 · '+S.daoHao+'</div><div>'+REALMS[S.realm]+'·'+SUBS[S.sub]+'</div>';
  h+='<div class="chp">'+bar(S.qixue,S.maxQX,'var(--zhusha)')+' '+Math.ceil(S.qixue)+'</div>';
  h+='<div class="chp c-lingli">灵力 '+Math.ceil(S.lingli)+'/'+S.maxLL+(b.xushi>0?'｜蓄势'+b.xushi+'/2':'')+(b.guard?'｜防御中':'')+(b.observe?'｜已观察':'')+(b.v24dmgTurn>0?'｜剑阵':'')+'</div></div>';
  h+='<div class="combatant enemy"><div class="fighter-wrap">'+fighterSVG(b.type)+'</div><div class="cn">'+e.name+'</div><div>'+REALMS[clamp(e.eRealm,0,9)]+'·'+SUBS[clamp(e.eSub,0,3)]+'</div><div class="chp">'+bar(e.hp,e.maxHP,'var(--zhusha)')+' '+Math.max(0,e.hp)+'</div></div>';
  h+='</div>';
  h+='<div class="battle-log">'+b.log.slice(-14).map(function(l){return '· '+esc(l)}).join('<br>')+'</div>';
  h+='<div class="battle-cmds">';
  h+='<button class="cmd" onclick="bAct(\'attack\')">普攻</button>';
  // 剑招按阶分组
  if(S.jian>=2){
    var tiers=['凡','灵','玄','仙','神'];
    var learned=SWORD_ZHAO.filter(function(z){return sw.zhao[z.id]&&S.jian>=z.lv});
    // 并入自创剑招
    if(sw.customZhao){sw.customZhao.forEach(function(cz){if(sw.zhao[cz.id]&&S.jian>=cz.lv)learned.push(cz);});}
    tiers.forEach(function(t){
      var list=learned.filter(function(z){return (z.tier||'灵')===t});
      if(!list.length)return;
      h+='<div class="zhao-group">'+t+'阶剑招</div>';
      list.forEach(function(z){
        var usable=swordZhaoUsable(z);
        h+='<button class="cmd zhao" '+(usable?'':'disabled')+' onclick="bAct(\'jian:'+z.id+'\')">'+z.name+'<span style="font-size:11px;opacity:.7">(-'+z.cost+'灵)</span></button>';
      });
    });
  }
  h+='<button class="cmd sys" '+(S.lingli<15?'disabled':'')+' onclick="bAct(\'fashu\')">法术(-15灵)</button>';
  h+='<button class="cmd" '+(S.lingli<30&&b.xushi>=2?'disabled':'')+' onclick="bAct(\'jueji\')">'+(b.xushi>=2?'绝技释放':'绝技(蓄势'+(b.xushi+1)+'/2)')+'</button>';
  if(sw.arr)h+='<button class="cmd zhao" '+(S.lingli<sw.arr.cost?'disabled':'')+' onclick="bAct(\'zhen\')">'+sw.arr.name+'(-'+sw.arr.cost+'灵)</button>';
  if(sw.soul&&sw.soulLv>0)h+='<button class="cmd zhao" '+(b.v24SoulUsed?'disabled':'')+' onclick="bAct(\'soul\')">剑侍(-0)</button>';
  h+='<button class="cmd" onclick="bAct(\'guard\')">防御</button>';
  h+='<button class="cmd" onclick="bAct(\'observe\')">观察</button>';
  h+='<button class="cmd" onclick="bAct(\'dan\')">丹药</button>';
  if(hasItem('攻击符箓×3')>0)h+='<button class="cmd" onclick="bAct(\'fu\')">符箓</button>';
  if(S.flags.chongwu)h+='<button class="cmd" onclick="bAct(\'chongwu\')">灵兽</button>';
  h+='<button class="cmd" onclick="bAct(\'talk\')">说话</button>';
  h+='<button class="cmd sys" onclick="bAct(\'flee\')">遁走</button>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 包装 makeBattle：支持 pendingBattle 对象 ---------- */
var _mb24=makeBattle;
makeBattle=function(type){
  if(type&&typeof type==='object'){
    var pb=type,en=pb.enemy||{};
    var b={type:pb.type||'wild',
      e:{name:en.name||'无名对手',maxHP:en.maxHP||en.hp||100,hp:en.hp||100,atk:en.atk||10,eRealm:en.eRealm!=null?en.eRealm:S.realm,eSub:en.eSub||0,
         drop:pb.drop||null,tombFloor:pb.tombFloor||0,endless:!!pb.endless,endlessLayer:pb.endlessLayer||0},
      log:['遭遇 '+(en.name||'无名对手')],guard:false,observe:false,xushi:0,laSave:isLA(),turn:1};
    if(pb.endless)b.log.push('深渊剑灵气息森寒，压制你的气机');
    return b;
  }
  return _mb24(type);
};

/* ---------- 剑会（斗剑台） ---------- */
function v24ArenaFight(){
  var sw=v24Ensure();
  if(!advanceMonth())return;
  if(S.dead)return;
  var my=(S.jian||0)*100+(S.jianwu||0)*0.6+(sw.flying?swordFlyAtk(sw.flying.id)*3:0)+rnd(200);
  var foe=Math.round((S.jian||1)*110+((S.jianwu||0)*0.55)+rnd(260));
  var win=my>foe;
  if(win){
    sw.arenaStreak=(sw.arenaStreak||0)+1;
    sw.arenaBest=Math.max(sw.arenaBest||0,sw.arenaStreak);
    var st=200+sw.arenaStreak*80, jw=60+sw.arenaStreak*25;
    S.lingshi+=st;S.jianwu+=jw;
    addLog('剑会连胜 '+sw.arenaStreak+' 场，得灵石'+st+'、剑悟'+jw);
    if(sw.arenaStreak>0&&sw.arenaStreak%3===0&&sw.intent&&sw.intentLv<5){
      sw.intentLv++;addLog('剑会磨砺，剑意进阶至 Lv.'+sw.intentLv);
    }
    backToStory('剑台之上，你连胜第'+sw.arenaStreak+'场，观者哗然。');
  }else{
    sw.arenaStreak=0;
    S.qixue=Math.max(1,S.qixue-S.maxQX*0.1);
    addLog('剑会落败，连胜中断');
    backToStory('对手剑势更胜一筹，你负伤下台，连胜中断。');
  }
  v24CheckTitles();
  renderAll();
}

/* ---------- 磨剑台 / 悟剑崖 ---------- */
function v24Mill(){
  var sw=v24Ensure();
  var cost=300;
  if(S.lingshi<cost)return toast('灵石不足（需300）');
  var learned=SWORD_ZHAO.filter(function(z){return sw.zhao[z.id]&&(sw.zhaoLv[z.id]||0)<5});
  if(!learned.length)return toast('没有可再磨的剑招');
  S.lingshi-=cost;
  var z=learned[rnd(learned.length)-1];
  sw.zhaoLv[z.id]=(sw.zhaoLv[z.id]||0)+1;
  sw.millCount++;
  addLog('磨剑一日，'+z.name+' 熟练至 Lv.'+sw.zhaoLv[z.id]);
  renderAll();
}
function v24WuJian(){
  if(!advanceMonth())return;
  if(S.dead)return;
  if(leftSY()<=1){toast('寿元将尽，不敢再耗');return}
  S.age+=1;S.shouyuan-=1;
  var g=Math.round(600+rnd(400)*(1+S.stats.wuxing*0.05));
  S.jianwu+=g;
  var sw=v24Ensure();
  sw.intentExp=(sw.intentExp||0)+1;
  if(sw.intent&&sw.intentLv<5&&chance(30+sw.intentLv*8)){
    sw.intentLv++;addLog('悟剑崖上，剑意进阶至 Lv.'+sw.intentLv);
  }
  addLog('悟剑崖枯坐一年，剑道感悟+'+g+'（寿元-1）');
  backToStory('你在悟剑崖上静坐一年，看云卷云舒，剑意愈发通透。');
  renderAll();
}
function v24LearnZhao(id){
  var sw=v24Ensure();
  var z=SWORD_ZHAO.find(function(x){return x.id===id});
  if(!z)return;
  if(sw.zhao[id])return toast('已习得');
  if(S.jian<z.lv)return toast('剑境不足（需'+JIAN_NAMES[z.lv]+'）');
  var c=(z.lv||2)*260, jw=(z.lv||2)*80;
  if(S.lingshi<c)return toast('灵石不足（需'+c+'）');
  if((S.jianwu||0)<jw)return toast('剑道感悟不足（需'+jw+'）');
  S.lingshi-=c;S.jianwu-=jw;
  sw.zhao[id]=1;
  addLog('习得剑招：'+z.name);
  renderAll();
}
function v24ZhaoLvUp(id){
  var sw=v24Ensure();
  var z=SWORD_ZHAO.find(function(x){return x.id===id});
  if(!z||!sw.zhao[id])return;
  var lv=sw.zhaoLv[id]||0;
  if(lv>=5)return toast('此招已至圆满');
  var c=(lv+1)*300, jw=(lv+1)*80;
  if(S.lingshi<c)return toast('灵石不足（需'+c+'）');
  if((S.jianwu||0)<jw)return toast('剑道感悟不足（需'+jw+'）');
  S.lingshi-=c;S.jianwu-=jw;
  sw.zhaoLv[id]=lv+1;
  addLog(z.name+' 熟练至 Lv.'+(lv+1));
  renderAll();
}
function v24BuyFly(id){
  var sw=v24Ensure();
  var f=V24.FLY.find(function(x){return x.id===id});
  if(!f)return;
  if(sw.flyingList.indexOf(id)>=0)return toast('已拥有');
  var cost=f.atk*120;
  if(S.lingshi<cost)return toast('灵石不足（需'+cost+'）');
  S.lingshi-=cost;
  sw.flyingList.push(id);
  addLog('购得飞剑：'+f.name);
  renderAll();
}
function v24EquipSub(id){
  var sw=v24Ensure();
  if(sw.flyingList.indexOf(id)<0)return toast('未拥有此飞剑');
  if(sw.flying&&sw.flying.id===id){sw.flying2=null;addLog('卸下副剑');renderAll();return}
  sw.flying2=FLYING_SWORDS.find(function(x){return x.id===id});
  addLog('剑匣合璧：副剑 '+sw.flying2.name);
  renderAll();
}
function v24CheckTitles(){
  var sw=v24Ensure();
  V24.TITLES.forEach(function(t){
    if(sw.titles[t.id])return;
    try{if(t.cond(S)){sw.titles[t.id]=1;addLog('【剑修称号】'+t.name+' 已解锁');}}catch(e){}
  });
}

/* ---------- 剑修子界面 ---------- */

/* ---------- 剑招谱：剑境技能树（SVG） ---------- */
function swordTreeSVG(){
 var sw=v24Ensure();
 var groups={};
 SWORD_ZHAO.forEach(function(z){ (groups[z.lv]=groups[z.lv]||[]).push(z); });
 var levels=Object.keys(groups).map(Number).sort(function(a,b){return a-b;});
 var n=levels.length, W=640, colW=(W-90)/Math.max(1,n-1);
 var maxRows=0; levels.forEach(function(lv){ maxRows=Math.max(maxRows,groups[lv].length); });
 var H=54+maxRows*46;
 var out='';
 levels.forEach(function(lv,ci){
  var x=45+ci*colW, g=groups[lv];
  out+='<text x="'+x+'" y="18" text-anchor="middle" font-size="11" fill="#B0A695" font-family="sans-serif">'+(JIAN_NAMES[lv]||('境'+lv))+'</text>';
  if(ci<n-1)out+='<line x1="'+x+'" y1="26" x2="'+(x+colW)+'" y2="26" stroke="rgba(140,120,90,.18)" stroke-width="1"/>';
  g.forEach(function(z,idx){
   var y=52+idx*46;
   var got=!!sw.zhao[z.id], can=S.jian>=z.lv;
   var fill=got?'#7B5CB8':(can?'#FFFFFF':'#F3EFE6');
   var stroke=got?'#7B5CB8':(can?'#A98FD9':'#DED6C6');
   out+='<circle cx="'+x+'" cy="'+y+'" r="11" fill="'+fill+'" stroke="'+stroke+'" stroke-width="1.8"/>';
   out+='<text x="'+x+'" y="'+(y+4)+'" text-anchor="middle" font-size="10" fill="'+(got?'#fff':'#8C8578')+'">'+(got?'✓':z.name.slice(0,1))+'</text>';
   out+='<text x="'+x+'" y="'+(y+26)+'" text-anchor="middle" font-size="10" fill="#8C8578">'+z.name.slice(0,4)+'</text>';
  });
 });
 return '<div class="swordtree"><svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="xMidYMin meet">'+out+'</svg>'
  +'<div class="swordtree-legend"><span><i style="background:#7B5CB8"></i>已习</span><span><i style="background:#fff;border:1.5px solid #A98FD9"></i>可习</span><span><i style="background:#F3EFE6;border:1.5px solid #DED6C6"></i>剑境不足</span></div></div>';
}

function renderSwordZhao(body){
  var sw=v24Ensure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑境谱</div>'+swordTreeSVG();
  h+='<div class="sword-card"><div class="si-desc">剑境：'+ (JIAN_NAMES[S.jian]||'未入门') +' · 剑悟 '+(S.jianwu||0)+' · 灵石 '+S.lingshi+'。习得剑招消耗灵石与剑悟，熟练度每级伤害+12%。</div></div>';
  var tiers=['凡','灵','玄','仙','神'];
  tiers.forEach(function(t){
    var list=SWORD_ZHAO.filter(function(z){return (z.tier||'灵')===t});
    if(!list.length)return;
    h+='<div class="sword-section"><div class="sword-section-title">'+t+'阶剑招</div>';
    list.forEach(function(z){
      var got=!!sw.zhao[z.id],lv=v24ZhaoLv(z.id);
      var can=S.jian>=z.lv;
      h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(got?'var(--card)':'#f7f5ef')+';margin-bottom:6px">';
      h+='<div style="font-weight:600">'+z.name+' <span style="font-size:12px;color:var(--muted)">需'+(JIAN_NAMES[z.lv]||'')+'·耗'+z.cost+'灵</span>';
      if(got)h+=' <span style="color:var(--zijin);font-size:12px">Lv.'+lv+'/5</span>';
      h+='</div><div class="si-desc" style="font-size:12px">'+z.d+' · 威力系数 x'+(z.pow||1).toFixed(2)+'</div>';
      if(!got){
        if(!can)h+='<div style="font-size:12px;color:var(--muted);margin-top:4px">剑境不足</div>';
        else h+='<button class="cmd" style="margin-top:6px" onclick="v24LearnZhao(\''+z.id+'\')">习得（'+((z.lv||2)*260)+'灵石/'+((z.lv||2)*80)+'悟）</button>';
      }else if(lv<5){
        h+='<button class="cmd" style="margin-top:6px" onclick="v24ZhaoLvUp(\''+z.id+'\')">精进至 Lv.'+(lv+1)+'（'+((lv+1)*300)+'灵石/'+((lv+1)*80)+'悟）</button>';
      }else h+='<div style="font-size:12px;color:var(--zijin);margin-top:4px">已至圆满</div>';
      h+='</div>';
    });
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  body.innerHTML=h;
}

// 自创剑招入口（在剑招谱底部追加）
var _rsz24=renderSwordZhao;
renderSwordZhao=function(body){
  _rsz24(body);
  var sw=v24Ensure();
  if(!sw.customZhao||!sw.customZhao.length)return;
  var b=document.body;
  var extra='<div class="sword-section"><div class="sword-section-title">自创剑招</div>';
  sw.customZhao.forEach(function(cz){
    var got=!!sw.zhao[cz.id],lv=v24ZhaoLv(cz.id);
    var can=S.jian>=cz.lv;
    extra+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(got?'var(--card)':'#f7f5ef')+';margin-bottom:6px">';
    extra+='<div style="font-weight:600">'+cz.name+' <span style="font-size:12px;color:var(--muted)">需'+(JIAN_NAMES[cz.lv]||'')+'·耗'+cz.cost+'灵</span>';
    if(got)extra+=' <span style="color:var(--zijin);font-size:12px">Lv.'+lv+'/5</span>';
    extra+='</div><div class="si-desc" style="font-size:12px">'+cz.desc+' · 威力系数 x'+cz.pow.toFixed(2)+'（自创）</div>';
    if(!got){
      if(!can)extra+='<div style="font-size:12px;color:var(--muted);margin-top:4px">剑境不足</div>';
      else extra+='<button class="cmd" style="margin-top:6px" onclick="learnCustomZhao(sw.customZhao.indexOf(cz))">习得（'+(cz.lv*260)+'灵石/'+(cz.lv*80)+'悟）</button>';
    }else if(lv<5){
      extra+='<button class="cmd" style="margin-top:6px" onclick="v24ZhaoLvUp(\''+cz.id+'\')">精进至 Lv.'+(lv+1)+'（'+((lv+1)*300)+'灵石/'+((lv+1)*80)+'悟）</button>';
    }else extra+='<div style="font-size:12px;color:var(--zijin);margin-top:4px">已至圆满</div>';
    extra+='</div>';
  });
  extra+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  document.getElementById('sceneBody').innerHTML+=extra;
}

function renderSwordFly(body){
  var sw=v24Ensure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑匣 · 飞剑养成</div>';
  h+='<div class="sword-card"><div class="si-desc">主剑出手全额攻击，副剑（剑匣合璧）附加40%攻击，并额外+8%总伤害。养成上限 Lv.10。</div></div>';
  FLYING_SWORDS.forEach(function(f){
    var owned=sw.flyingList.indexOf(f.id)>=0;
    var lv=(sw.flyLv&&sw.flyLv[f.id])||0;
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(owned?'var(--card)':'#f7f5ef')+';margin-bottom:6px">';
    h+='<div style="font-weight:600">'+f.name+' <span style="font-size:12px;color:var(--muted)">'+f.rank+' · 攻击+'+f.atk+(lv?' · 养成Lv.'+lv:'')+'</span></div>';
    h+='<div class="si-desc" style="font-size:12px">'+f.d+'</div>';
    if(!owned){
      h+='<button class="cmd" style="margin-top:6px" onclick="v24BuyFly(\''+f.id+'\')">购入（'+(f.atk*120)+'灵石）</button>';
    }else{
      h+='<div style="display:flex;gap:8px;margin-top:6px">';
      h+='<button class="cmd" style="flex:1" onclick="swordEquipFly(\''+f.id+'\')">'+(sw.flying&&sw.flying.id===f.id?'已为主剑':'设为主剑')+'</button>';
      h+='<button class="cmd" style="flex:1" onclick="v24EquipSub(\''+f.id+'\')">'+(sw.flying2&&sw.flying2.id===f.id?'卸下副剑':'设为副剑')+'</button>';
      if(lv<10)h+='<button class="cmd" style="flex:1" onclick="swordFlyLvUp(\''+f.id+'\')">养成('+((lv+1)*800)+'石)</button>';
      h+='</div>';
    }
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  body.innerHTML=h;
}

function renderSwordSoul(body){
  var sw=v24Ensure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑侍 · 剑灵伙伴</div>';
  h+='<div class="sword-card"><div class="si-desc">剑侍随剑修行，战斗中出手助战；等级越高，助战伤害与减伤越强。当前：'+(sw.soul?sw.soul.name+' Lv.'+sw.soulLv:'无')+'</div>';
  if(sw.soul)h+='<button class="cmd" style="margin-top:6px" onclick="v24SoulLvUp()">温养升级（'+((sw.soulLv+1)*800)+'灵石/'+((sw.soulLv+1)*150)+'悟）</button>';
  h+='</div>';
  V24.SOULS.forEach(function(sd){
    var own=sw.souls.indexOf(sd.id)>=0;
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(own?'var(--card)':'#f7f5ef')+';margin-bottom:6px">';
    h+='<div style="font-weight:600">'+sd.name+' <span style="font-size:12px;color:var(--muted)">基础攻击+'+sd.atk+'</span></div>';
    h+='<div class="si-desc" style="font-size:12px">'+sd.d+'</div>';
    if(!own)h+='<button class="cmd" style="margin-top:6px" onclick="v24RecruitSoul(\''+sd.id+'\')">收服（'+sd.cost+'灵石）</button>';
    else h+='<button class="cmd" style="margin-top:6px" onclick="v24EquipSoul(\''+sd.id+'\')">'+(sw.soul&&sw.soul.id===sd.id?'当前出战':'令其出战')+'</button>';
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  body.innerHTML=h;
}

function renderSwordArray(body){
  var sw=v24Ensure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑阵</div>';
  h+='<div class="sword-card"><div class="si-desc">设阵后可在战斗中开阵，短时大幅提升剑威。当前设阵：'+(sw.arr?sw.arr.name:'未设阵')+'</div>';
  if(sw.arr)h+='<button class="cmd" style="margin-top:6px" onclick="v24SetArray(\'\')">收起剑阵</button>';
  h+='</div>';
  V24.ARRAYS.forEach(function(a){
    var own=sw.arrKnown.indexOf(a.id)>=0;
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(own?'var(--card)':'#f7f5ef')+';margin-bottom:6px">';
    h+='<div style="font-weight:600">'+a.name+' <span style="font-size:12px;color:var(--muted)">开阵耗'+a.cost+'灵 · '+a.turns+'回合</span></div>';
    h+='<div class="si-desc" style="font-size:12px">'+a.d+'</div>';
    if(!own)h+='<button class="cmd" style="margin-top:6px" onclick="v24LearnArray(\''+a.id+'\')">参悟（'+(a.cost*40)+'灵石/'+a.jw+'悟）</button>';
    else h+='<button class="cmd" style="margin-top:6px" onclick="v24SetArray(\''+a.id+'\')">'+(sw.arr&&sw.arr.id===a.id?'已设此阵':'设此阵')+'</button>';
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  body.innerHTML=h;
}

function renderSwordArena(body){
  var sw=v24Ensure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑会 · 斗剑台</div>';
  h+='<div class="sword-card"><div class="sword-floor">当前连胜 '+ (sw.arenaStreak||0) +' · 最高连胜 '+ (sw.arenaBest||0) +'</div>';
  h+='<div class="si-desc">以剑会友，逐场对决。胜则灵石、剑悟双收，每3连胜剑意精进；败则连胜中断。每次一剑耗时一月。</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="v24ArenaFight()">上台斗剑（1月）</button>';
  h+='</div></div>';
  h+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  body.innerHTML=h;
}

function renderSwordMill(body){
  var sw=v24Ensure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">磨剑台 · 悟剑崖</div>';
  h+='<div class="sword-card"><div class="si-desc">磨剑一日：300灵石，随机一门已学剑招熟练+1（上限5级）。累计磨剑 '+sw.millCount+' 次。</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="v24Mill()">磨剑一日（300灵石）</button>';
  h+='</div>';
  h+='<div class="sword-card"><div class="si-desc">悟剑崖：枯坐一年，剑悟+600~1000，剑意有概率进阶；代价寿元-1。</div>';
  h+='<button class="cmd sys" style="margin-top:8px" onclick="v24WuJian()">上崖悟剑（1年）</button>';
  h+='</div>';
  h+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  body.innerHTML=h;
}

function renderSwordIntent(body){
  var sw=v24Ensure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">剑意 · 一心一意</div>';
  h+='<div class="sword-card"><div class="si-desc">当前剑意：'+(sw.intent?(SWORD_INTENTS[sw.intent]?SWORD_INTENTS[sw.intent].name:sw.intent)+' Lv.'+sw.intentLv:'未觉醒')+'。剑意等级 1-5，影响实战效果。</div></div>';
  var list=Object.keys(SWORD_INTENTS);
  list.forEach(function(k){
    var it=SWORD_INTENTS[k];
    var cur=sw.intent===k;
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(cur?'var(--card)':'#f7f5ef')+';margin-bottom:6px">';
    h+='<div style="font-weight:600">'+it.name+(cur?' · 已觉醒':'')+'</div><div class="si-desc" style="font-size:12px">'+(it.d||'')+'</div>';
    if(!cur)h+='<button class="cmd" style="margin-top:6px" onclick="v24SetIntent(\''+k+'\')">改修此意（800灵石）</button>';
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  body.innerHTML=h;
}
function v24SetIntent(k){
  var sw=v24Ensure();
  if(S.lingshi<800)return toast('灵石不足（需800）');
  S.lingshi-=800;
  sw.intent=k;sw.intentLv=Math.max(1,sw.intentLv||1);
  addLog('改修剑意：'+(SWORD_INTENTS[k]?SWORD_INTENTS[k].name:k));
  renderAll();
}

/* ---------- 自创剑招（绘画创作生产） ---------- */
function renderSwordCreate(body){
  var sw=v24Ensure();
  if(!sw.customZhao)sw.customZhao=[];
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">自创剑招 · 剑谱描绘</div>';
  h+='<div class="sword-card"><div class="si-desc">自创一门专属剑招，填写名称、描述、阶位、灵力消耗与威力。创好的剑招可在「剑招谱」中学习使用。</div></div>';
  // 创建表单
  h+='<div class="sword-section"><div class="sword-section-title">新剑招创作</div>';
  h+='<div class="sword-card"><div style="margin-bottom:8px">名称：<input type="text" id="czName" placeholder="如：断云式" style="width:50%;padding:4px;border:1px solid var(--border);border-radius:4px"></div>';
  h+='<div style="margin-bottom:8px">描述（剑招意象/绘画描述）：<textarea id="czDesc" rows="2" placeholder="描述剑招的招式意象、剑气流向、视觉印象…" style="width:100%;padding:4px;border:1px solid var(--border);border-radius:4px"></textarea></div>';
  h+='<div style="margin-bottom:8px">阶位：<select id="czTier" style="padding:4px;border:1px solid var(--border);border-radius:4px"><option>凡</option><option>灵</option><option>玄</option><option>仙</option><option>神</option></select></div>';
  h+='<div style="margin-bottom:8px">灵力消耗：<input type="number" id="czCost" value="10" min="1" max="200" style="width:30%;padding:4px;border:1px solid var(--border);border-radius:4px"> 灵</div>';
  h+='<div style="margin-bottom:8px">威力倍率：<input type="number" id="czPow" value="1.5" min="0.5" max="10" step="0.1" style="width:30%;padding:4px;border:1px solid var(--border);border-radius:4px"></div>';
  h+='<div style="margin-bottom:8px">所需剑道境界：<select id="czLv" style="padding:4px;border:1px solid var(--border);border-radius:4px"><option>2</option><option>3</option><option>4</option><option>5</option><option>6</option><option>7</option><option>8</option><option>9</option></select> 重</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="saveCustomZhao()">保存剑招</button>';
  h+='<button class="cmd sys" style="margin-top:8px" onclick="clearCustomZhao()">清空自创</button>';
  h+='</div></div>';
  // 已创剑招
  if(sw.customZhao.length){
    h+='<div class="sword-section"><div class="sword-section-title">我的自创剑招（'+sw.customZhao.length+' 门）</div>';
    sw.customZhao.forEach(function(cz,i){
      var learned=!!sw.zhao[cz.id];
      h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;background:'+(learned?'var(--zijin-light)':'var(--card)')+';margin-bottom:6px">';
      h+='<div style="font-weight:600">'+cz.name+'</div><div class="si-desc" style="font-size:12px">'+cz.desc+' · '+cz.tier+'阶 · 耗'+cz.cost+'灵 · 威力×'+cz.pow+' · 需'+cz.lv+'重</div>';
      if(!learned&&S.jian>=cz.lv)h+='<button class="cmd" style="margin-top:6px" onclick="learnCustomZhao('+i+')">习得此招</button>';
      else if(learned)h+='<span style="font-size:11px;color:var(--zijin);margin-top:4px;display:block">已习得</span>';
      else h+='<span style="font-size:11px;color:var(--muted);margin-top:4px;display:block">境界不足，需'+cz.lv+'重</span>';
      h+='</div>';
    });
  } else {
    h+='<div class="sword-section"><div class="si-desc">尚无自创剑招，上方创作你的第一门剑招。</div></div>';
  }
  h+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  body.innerHTML=h;
}
function saveCustomZhao(){
  var sw=v24Ensure();
  if(!sw.customZhao)sw.customZhao=[];
  var name=document.getElementById('czName').value.trim();
  var desc=document.getElementById('czDesc').value.trim();
  var tier=document.getElementById('czTier').value;
  var cost=parseInt(document.getElementById('czCost').value)||10;
  var pow=parseFloat(document.getElementById('czPow').value)||1.5;
  var lv=parseInt(document.getElementById('czLv').value)||2;
  if(!name){toast('请输入剑招名称');return}
  if(!desc){toast('请输入剑招描述');return}
  var id='custom_'+Date.now();
  sw.customZhao.push({id:id,name:name,desc:desc,tier:tier,cost:cost,pow:pow,lv:lv,type:'atk',v24custom:true});
  addLog('自创剑招：「'+name+'」'+tier+'阶，威力×'+pow+'，消耗'+cost+'灵力');
  renderAll();
}
function clearCustomZhao(){
  var sw=v24Ensure();
  sw.customZhao=[];
  addLog('已清空所有自创剑招。');
  renderAll();
}
function learnCustomZhao(i){
  var sw=v24Ensure();
  var cz=sw.customZhao[i];
  if(!cz)return;
  if(S.jian<cz.lv){toast('剑道境界不足，需'+cz.lv+'重');return}
  if(sw.zhao[cz.id]){toast('已习得');return}
  sw.zhao[cz.id]=1;
  addLog('习得自创剑招：「'+cz.name+'」。');
  renderAll();
}

/* ---------- 剑修主面板（重写） ---------- */
function renderSwordView(body){
  var sw=v24Ensure();
  var jn=JIAN_NAMES[S.jian]||'未入门';
  var realm=swordRealmName(S.jianwu||0);
  var h='<div class="sword-view">';
  h+='<div class="sword-section"><div class="sword-section-title">剑道境界</div>';
  h+='<div class="sword-card"><div style="font-size:16px;font-weight:700;color:var(--zijin)">'+realm+'</div>';
  h+='<div class="si-desc">剑境：'+jn+'（'+(S.jian||0)+'） · 剑道感悟 '+(S.jianwu||0)+' · 剑气护体 Lv.'+sw.zhuang+'</div>';
  h+='<div class="si-desc">剑路：'+(S.jianPath&&JIAN_PATH[S.jianPath]?JIAN_PATH[S.jianPath].name:'未择路')+' · 剑意：'+(sw.intent?((SWORD_INTENTS[sw.intent]?SWORD_INTENTS[sw.intent].name:'')+' Lv.'+sw.intentLv):'未觉醒')+'</div>';
  h+='<div class="si-desc">剑侍：'+(sw.soul?sw.soul.name+' Lv.'+sw.soulLv:'无')+' · 剑阵：'+(sw.arr?sw.arr.name:'未设')+' · 连胜：'+(sw.arenaStreak||0)+'</div>';
  h+='</div></div>';
  // 导航
  h+='<div class="sword-section"><div class="sword-section-title">剑道诸事</div>';
  h+='<div style="display:flex;flex-wrap:wrap;gap:8px">';
  var btns=[
    ['剑招谱','sword:zhao'],['剑匣','sword:fly'],['剑侍','sword:soul'],
    ['剑阵','sword:array'],['剑冢','sword:tomb'],['万剑山庄','sword:wanjian'],
    ['剑会','sword:arena'],['磨剑台','sword:mill'],['剑意','sword:intent'],
    ['剑道心法','sword:gf'],['自创剑招','sword:create'],['剑修成就','sword:achieves']
  ];
  btns.forEach(function(b){
    h+='<button class="cmd" style="flex:1 1 calc(33.33% - 8px);min-width:92px;text-align:center;padding:11px 4px;font-size:13.5px" onclick="openView(\''+b[1]+'\')">'+b[0]+'</button>';
  });
  h+='</div>';
  h+='<button class="cmd" style="margin-top:8px" onclick="swordZhuangLvUp()">剑气护体升级（需'+((sw.zhuang+1)*500)+'灵石）</button>';
  h+='</div>';
  // 已学剑招
  h+='<div class="sword-section"><div class="sword-section-title">已学剑招（'+Object.keys(sw.zhao||{}).length+'/'+SWORD_ZHAO.length+'）</div>';
  var any=false;
  var tiers=['凡','灵','玄','仙','神'];
  tiers.forEach(function(t){
    var list=SWORD_ZHAO.filter(function(z){return sw.zhao[z.id]&&(z.tier||'灵')===t});
    if(!list.length)return;
    any=true;
    list.forEach(function(z){
      var lv=v24ZhaoLv(z.id);
      h+='<div class="sword-zhao"><div><div class="z-name">'+z.name+'（Lv.'+lv+'/5）</div>';
      h+='<div class="z-desc">'+t+'阶 · '+z.d+'</div></div>';
      h+='<div class="z-cost">耗'+z.cost+'灵</div></div>';
    });
  });
  if(!any)h+='<div class="si-desc">尚未习得剑招，去「剑招谱」修习</div>';
  h+='</div>';
  // 称号
  v24CheckTitles();
  h+='<div class="sword-section"><div class="sword-section-title">剑修称号</div><div class="sword-card">';
  var tn=0;
  V24.TITLES.forEach(function(t){
    if(sw.titles[t.id]){tn++;h+='<span class="sword-intent">'+t.name+'</span> '}
  });
  if(!tn)h+='<div class="si-desc">暂无称号，剑道有成者自得名号</div>';
  h+='</div></div>';
  // 剑道秘境
  if(sw.tombBest>=10){
    h+='<div class="sword-section"><div class="sword-section-title">剑冢深渊</div><div class="sword-card">';
    h+='<div class="si-desc">已通关剑冢第10层，可入深渊无尽挑战。</div>';
    h+='<button class="cmd" style="margin-top:6px" onclick="openView(\'sword:endless\')">进入剑冢深渊</button></div></div>';
  }
  h+='<div class="back-row"><button class="btn-back" onclick="cmdGo(\'back\')">返回主界面</button></div>';
  h+='</div>';
  body.innerHTML=h;
}

/* ---------- 万剑山庄扩容 ---------- */
var _rwj24=renderWanJian;
renderWanJian=function(body){
  var sw=v24Ensure();
  var h='<div class="sword-view"><div class="sword-section"><div class="sword-section-title">万剑山庄 · 剑谱阁</div>';
  h+='<div class="sword-card"><div class="si-desc">山庄剑冢深藏剑谱与剑灵，以灵石交换剑招、飞剑与剑意。当前灵石：'+S.lingshi+'</div></div>';
  // 剑谱
  h+='<div class="sword-section-title" style="margin-top:10px">剑谱</div>';
  SWORD_ZHAO.filter(function(z){return !sw.zhao[z.id]}).forEach(function(z){
    var can=S.jian>=z.lv, cost=(z.lv||2)*300;
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px">';
    h+='<div style="font-weight:600">'+z.name+' <span style="font-size:12px;color:var(--muted)">'+(z.tier||'灵')+'阶 · 需'+(JIAN_NAMES[z.lv]||'')+'</span></div>';
    h+='<div class="si-desc" style="font-size:12px">'+z.d+'</div>';
    if(!can)h+='<div style="font-size:12px;color:var(--muted);margin-top:4px">剑境不足</div>';
    else h+='<button class="cmd" style="margin-top:6px" onclick="v24BuyZhao(\''+z.id+'\','+cost+')">购入剑谱（'+cost+'灵石）</button>';
    h+='</div>';
  });
  // 飞剑
  h+='<div class="sword-section-title" style="margin-top:10px">飞剑</div>';
  V24.FLY.forEach(function(f){
    var own=sw.flyingList.indexOf(f.id)>=0;
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;background:'+(own?'var(--zijin-light)':'var(--card)')+'">';
    h+='<div style="font-weight:600">'+f.name+' <span style="font-size:12px;color:var(--muted)">'+f.rank+' · 攻击+'+f.atk+'</span></div>';
    h+='<div class="si-desc" style="font-size:12px">'+f.d+'</div>';
    if(own)h+='<div style="font-size:12px;color:var(--zijin);margin-top:4px">已拥有</div>';
    else h+='<button class="cmd" style="margin-top:6px" onclick="v24BuyFly(\''+f.id+'\')">购入（'+(f.atk*120)+'灵石）</button>';
    h+='</div>';
  });
  // 剑灵
  h+='<div class="sword-section-title" style="margin-top:10px">剑灵</div>';
  V24.SOULS.forEach(function(sd){
    var own=sw.souls.indexOf(sd.id)>=0;
    h+='<div style="padding:10px;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;background:'+(own?'var(--zijin-light)':'var(--card)')+'">';
    h+='<div style="font-weight:600">'+sd.name+' <span style="font-size:12px;color:var(--muted)">攻击+'+sd.atk+'</span></div>';
    h+='<div class="si-desc" style="font-size:12px">'+sd.d+'</div>';
    if(own)h+='<div style="font-size:12px;color:var(--zijin);margin-top:4px">已收服</div>';
    else h+='<button class="cmd" style="margin-top:6px" onclick="v24RecruitSoul(\''+sd.id+'\')">收服（'+sd.cost+'灵石）</button>';
    h+='</div>';
  });
  h+='<div class="back-row"><button class="btn-back" onclick="openView(\'sword\')">返回剑修</button></div></div>';
  body.innerHTML=h;
};
function v24BuyZhao(id,cost){
  var sw=v24Ensure();
  var z=SWORD_ZHAO.find(function(x){return x.id===id});
  if(!z)return;
  if(sw.zhao[id])return toast('已拥有');
  if(S.jian<z.lv)return toast('剑境不足');
  if(S.lingshi<cost)return toast('灵石不足');
  S.lingshi-=cost;sw.zhao[id]=1;
  addLog('在万剑山庄习得剑谱：'+z.name);
  renderAll();
}

/* ---------- 子视图路由 ---------- */
var _rv24=renderSubView;
renderSubView=function(panel,title,body,v){
  var map={
    'sword:zhao':['剑招谱',renderSwordZhao],
    'sword:fly':['剑匣',renderSwordFly],
    'sword:soul':['剑侍',renderSwordSoul],
    'sword:array':['剑阵',renderSwordArray],
    'sword:arena':['剑会',renderSwordArena],
    'sword:mill':['磨剑台',renderSwordMill],
    'sword:intent':['剑意',renderSwordIntent],
    'sword:create':['自创剑招',renderSwordCreate]
  };
  if(map[v]&&typeof map[v][1]==='function'){
    panel.classList.add('qingyu');
    title.textContent=map[v][0];
    map[v][1](body);
    return;
  }
  return _rv24(panel,title,body,v);
};

/* ---------- 每月结算扩展 ---------- */
var _am24=advanceMonth;
advanceMonth=function(){
  var r=_am24();
  if(r===false||S.dead)return r;
  var sw=v24Ensure();
  // 剑阵/剑侍无需月度维护；剑会连胜自然保留
  if(sw.soulLv>0&&sw.soul&&chance(12)){
    S.jianwu+=20+rnd(20);
  }
  v24CheckTitles();
  return r;
};

/* ---------- 兼容旧函数名（旧 UI 调用） ---------- */
if(typeof swordZhuangLvUp!=='function'){
  swordZhuangLvUp=function(){toast('暂不可用')};
}

/* ---------- 扩展包启动（旧档懒初始化） ---------- */
function v24BootExtensions(){
  if(window.__extBooted)return;
  window.__extBooted=true;
  try{if(typeof initV22==='function')initV22()}catch(e){}
  try{if(typeof initV23==='function')initV23()}catch(e){}
  try{if(typeof initNewStateFields==='function'&&S)initNewStateFields()}catch(e){}
}
var _eg24=enterGame;
enterGame=function(loaded){v24BootExtensions();return _eg24(loaded);};

var _ra24=renderAll;
renderAll=function(){
  try{if(S&&typeof initNewStateFields==='function')initNewStateFields()}catch(e){}
  try{if(S)v24Ensure()}catch(e){}
  return _ra24();
};

/* ---------- 初始化日志 ---------- */
if(typeof S!=='undefined'&&S){
  S.v24Loaded=true;
}



// ================= 适配层（手表 UI 桥，追加在原逻辑之后） =================
var __screen = 'title';
showView = function (id) { __screen = String(id); };
var __toastMsg = '';
toast = function (t) { if (t == null || t === '') return; __toastMsg = String(t); };

// 屏蔽重渲染（UI 由 HML 层负责），避免无意义的大字符串拼接
function __noop() {}
renderAll = __noop; renderScene = __noop; renderCreate = __noop; renderTop = __noop;
renderStatus = __noop; renderStatusInner = __noop; renderCmds = __noop; renderEventView = __noop;
renderBattle = __noop; renderDujie = __noop; renderSubView = __noop; renderDead = __noop;
renderGaitian = __noop; renderBreakRoute = __noop; renderBag = __noop; renderMarket = __noop;
renderDongfu = __noop; renderMap = __noop; renderQY = __noop; renderHelp = __noop;
renderSystem = __noop; renderSect = __noop; renderWudao = __noop; renderGongfa = __noop;
renderLianqi = __noop; renderExt3 = __noop; renderLog = __noop; refreshTitle = __noop;
closeMore = __noop; closeStatus = __noop; toggleMore = __noop; toggleStatus = __noop;

function __tagName(t) { return tagName(t); }
function __subTag(list) { return list || []; }

function __buildStatusList() {
  var st = S.stats || {};
  var need = NEED[S.realm] || 0;
  var full = S.realm < 9 && S.xiuwei >= need;
  var arr = [
    { k: '境界', v: REALMS[S.realm] + '·' + SUBS[S.sub] },
    { k: '修为', v: Math.floor(S.xiuwei) + '/' + need + (full ? '（可突破）' : '') },
    { k: '气血', v: Math.ceil(S.qixue) + '/' + S.maxQX },
    { k: '灵力', v: Math.ceil(S.lingli) + '/' + S.maxLL },
    { k: '寿元', v: S.age + '/' + S.shouyuan + ' 岁' },
    { k: '灵石', v: '' + S.lingshi },
    { k: '功德/业力', v: S.gongde + ' / ' + S.yeli },
    { k: '声望', v: '' + S.rep },
    { k: '资质', v: '' + st.zizhi },
    { k: '悟性', v: '' + st.wuxing },
    { k: '神识', v: '' + st.shenshi },
    { k: '遁速', v: '' + st.dunsu },
    { k: '道心', v: '' + st.daoxin },
    { k: '仙缘', v: '' + st.xianyuan },
    { k: '灵根', v: S.mutant ? ('变异·' + S.lgMut) : ((LINGGEN[S.lgType] || LINGGEN[0]).name + (S.lgEls && S.lgEls.length ? '·' + S.lgEls.join('') : '')) },
    { k: '道途', v: PATHS[S.path] || '—' },
    { k: '出身', v: (ORIGINS[S.origin] ? ORIGINS[S.origin].name : '—') },
    { k: '体质', v: typeof S.physique === 'string' ? S.physique : (PHYSIQUES[S.physique] ? PHYSIQUES[S.physique].name : '—') },
    { k: '功法', v: (S.gongfa || []).map(function (g) { return g.name + '(' + g.rank + '阶)'; }).join('、') || '无' },
    { k: '法术', v: (S.fashu || []).map(function (f) { return f.name + 'Lv' + f.lv; }).join('、') || '无' },
    { k: '洞府', v: '灵气' + S.dongfu.lingqi },
    { k: '道号', v: S.daoHao || '—' }
  ];
  return arr;
}

function __buildMoreList() {
  return [
    { label: '洞府', act: 'view:dongfu' },
    { label: '坊市', act: 'view:market' },
    { label: '背包', act: 'view:bag' },
    { label: '九州舆图', act: 'view:map' },
    { label: '功法·法术', act: 'view:gongfa' },
    { label: '帮助', act: 'view:help' },
    { label: '存档', act: 'save' },
    { label: '返回标题', act: 'title' }
  ];
}

function __buildBattle() {
  var b = S.battle;
  if (!b) return null;
  var e = b.e || {};
  var cs = [
    { label: '普攻', act: 'battle:attack' },
    { label: '法术(15灵)', act: 'battle:fashu', disabled: S.lingli < 15 },
    { label: '绝技(' + (b.xushi >= 2 ? '释放' : '蓄势' + (b.xushi + 1) + '/2') + ')', act: 'battle:jueji' },
    { label: '防御', act: 'battle:guard' },
    { label: '观察', act: 'battle:observe' },
    { label: '丹药', act: 'battle:dan' },
    { label: '遁走', act: 'battle:flee' }
  ];
  if (hasItem('攻击符箓×3') > 0) cs.push({ label: '符箓', act: 'battle:fu' });
  if (S.flags && S.flags.chongwu) cs.push({ label: '灵兽', act: 'battle:chongwu' });
  cs.push({ label: '说话', act: 'battle:talk' });
  return {
    name: e.name || '敌人',
    enemyRealm: REALMS[clamp(e.eRealm || 0, 0, 9)] + '·' + SUBS[clamp(e.eSub || 0, 0, 3)],
    selfHp: Math.ceil(S.qixue) + '/' + S.maxQX,
    enemyHp: Math.max(0, e.hp) + '/' + (e.maxHP || 1),
    enemyPct: Math.max(0, Math.min(100, Math.round((e.hp || 0) / Math.max(1, e.maxHP || 1) * 100))),
    log: (b.log || []).slice(-6),
    logText: (b.log || []).slice(-6).join("\n"),
    cmds: cs,
    xushi: b.xushi || 0
  };
}

function __buildDujie() {
  var d = S.dujie;
  if (!d) return null;
  var gdCost = [20, 30, 50][d.route] || 20;
  var liveRate = clamp(Math.round((d.rate || 0) + Math.min(12, Math.floor(S.gongde / 25)) - Math.min(12, Math.floor(S.yeli / 25))), 5, 95);
  return {
    text: '第 ' + ((d.cur || 0) + 1) + ' / ' + (d.bolts || 1) + ' 道天雷　成功率 ' + liveRate + '%',
    hp: Math.ceil(S.qixue) + '/' + S.maxQX,
    log: (d.log || []).slice(-6),
    logText: (d.log || []).slice(-6).join("\n"),
    cmds: [
      { label: '功德抵消(' + gdCost + ')', act: 'dujie:gongde', disabled: S.gongde < gdCost },
      { label: '硬抗天雷', act: 'dujie:kang' }
    ]
  };
}

function __buildSubView(v) {
  var titleMap = { bag: '背包', market: '坊市', dongfu: '洞府', map: '九州舆图', qingyuan: '情缘', help: '帮助', system: '天道系统', sect: '宗门', wudao: '悟道', breakroute: '大突破·路线', gaitian: '逆天改命', gongfa: '功法·法术', lianqi: '炼丹·炼器', ext3: '百艺五道' };
  var out = { kind: v, title: titleMap[v] || '面板', text: '', items: [] };
  var items = out.items;
  if (v === 'breakroute') {
    if (S.realm >= REALMS.length - 1) { out.text = '已登仙圆满，此界之巅。'; return out; }
    var mats = [humanMatName() + '×1', '天材地宝×1', '天材地宝×1 + 灵珠×1'];
    var names = ['人道', '地道', '天道'];
    out.text = REALMS[S.realm] + '圆满，选择大突破路线（材料成功后才消耗）：';
    for (var r = 0; r < 3; r++) {
      var ok = routeMat(r), rate = bigRate(r);
      items.push({ label: names[r] + '（成功率' + rate + '%）', sub: '材料：' + mats[r] + (ok ? ' ✓已备齐' : ' ✗不足'), act: 'route:' + r, disabled: !ok });
    }
    return out;
  }
  if (v === 'gaitian') {
    if (!S._gaitian || !S._gaitian.length) { out.text = '逆天改命天赋已领取。'; return out; }
    out.text = '突破功成，从三道逆天改命天赋中择一：';
    for (var i = 0; i < S._gaitian.length; i++) {
      var g = GAITIAN.find(function (x) { return x.name === S._gaitian[i]; });
      items.push({ label: S._gaitian[i], sub: g ? g.desc : '', act: 'gaitian:' + i });
    }
    return out;
  }
  if (v === 'bag') {
    out.text = '物品（乾坤袋）· 灵石' + S.lingshi;
    if (!S.inv.length) items.push({ label: '空空如也', disabled: true, act: '' });
    S.inv.forEach(function (p) {
      var canEat = p.type === 'pill' && !new RegExp("筑基|突破丹药").test(p.name);
      items.push({ label: p.name + '×' + p.qty + (p.rank ? ' [' + p.rank + ']' : ''), sub: canEat ? '点击服食' : '不可直接服食', act: canEat ? 'use:' + p.name : '', disabled: !canEat });
    });
    out.text += '\n主修功法：' + (S.gongfa.length ? S.gongfa[0].name + '（' + S.gongfa[0].rank + '阶 Lv' + (S.gongfa[0].lv || 1) + '）' : '无') + '\n法术：' + (S.fashu.length ? S.fashu.map(function (f) { return f.name + 'Lv' + f.lv; }).join('、') : '无');
    return out;
  }
  if (v === 'market') {
    if (S.location.indexOf('坊市') < 0) {
      out.text = '你当前在「' + S.location + '」，此处并无坊市。\n天机坊市位于中州·天阙，需前往舆图「天阙·天机坊市」方可买卖。';
      items.push({ label: '前往舆图', act: 'view:map' });
      return out;
    }
    out.text = '天机坊市 · 灵石 ' + S.lingshi + (isHH() ? '（洪荒物价翻倍）' : '');
    var disc = 1 - Math.min(0.2, S.rep / 500);
    marketItems().forEach(function (it) {
      var price = Math.round(it.price * (isHH() ? 2 : 1) * disc);
      items.push({ label: it.name + '  ' + price + '石', sub: it.desc + ' · 余' + it.stock, act: 'buy:' + it.id, disabled: it.stock <= 0 });
    });
    var spMap = { '天材地宝': 400, '朱果': 200, '年份灵草': 60, '残缺玉简': 120, '神秘玉简': 150, '残剑': 30, '拂尘': 90 };
    (S.inv || []).forEach(function (p) {
      if (Object.prototype.hasOwnProperty.call(spMap, p.name)) {
        var sp = Math.max(10, Math.round(spMap[p.name]));
        items.push({ label: '出售 ' + p.name + '×' + p.qty + ' → +' + sp + '石', sub: '闲置杂物', act: 'sell:' + p.name + ':' + sp });
      }
    });
    return out;
  }
  if (v === 'dongfu') {
    out.text = '当前灵气：' + S.dongfu.lingqi + '（系数' + LINGQI_COEF[S.dongfu.lingqi] + '）· 灵石' + S.lingshi;
    var idx = LINGQI_ORDER.indexOf(S.dongfu.lingqi);
    var upCost = [1000, 3000, 8000, 20000][idx];
    if (idx < 4 && !(isHH() && S.dongfu.lingqi === '浓郁')) {
      items.push({ label: '灵气升至 ' + LINGQI_ORDER[idx + 1], sub: '花费 ' + upCost + ' 灵石', act: 'upLQ:' + upCost });
    } else if (isHH()) {
      items.push({ label: '洪荒模式灵气最高为浓郁', disabled: true, act: '' });
    }
    Object.keys(FAC_INFO).forEach(function (k) {
      var f = FAC_INFO[k], built = S.dongfu.fac[k];
      items.push({ label: f[0] + ' — ' + f[1], sub: built ? '已建' : ('花费 ' + f[2] + ' 灵石'), act: built ? '' : 'fac:' + k, disabled: !!built });
    });
    return out;
  }
  if (v === 'map') {
    out.text = '当前所在：' + S.location + '。点选下方地点前往。';
    REGIONS.forEach(function (r) {
      (PLACES[r[0]] || []).forEach(function (p) {
        var here = S.location === p[2];
        items.push({ label: p[0] + ' · ' + r[0], sub: p[1] + (here ? ' · 在此' : ''), act: here ? '' : ('place:' + r[0] + '|' + p[2]), disabled: here });
      });
    });
    items.push({ label: '踏入秘境（耗时一月）', sub: S.realm < 2 ? '通灵秘境：炼气筑基可闯' : '高境秘境：大机缘与大凶险并存', act: 'mijing' });
    return out;
  }
  if (v === 'gongfa') {
    out.text = '主修功法决定修炼系数';
    (S.gongfa || []).forEach(function (g, gi) {
      items.push({ label: g.name + ' [' + g.rank + '阶 Lv' + (g.lv || 1) + ']', sub: gi === 0 ? '当前主修 · 系数' + gongfaRealCoef(g).toFixed(2) : '系数' + gongfaRealCoef(g).toFixed(2), disabled: gi === 0, act: '' });
    });
    (S.fashu || []).forEach(function (f, fi) {
      items.push({ label: '法术 ' + f.name + ' Lv' + f.lv, sub: fi === 0 ? '当前主修' : '点击设为主修', act: fi === 0 ? '' : ('fashu:' + fi), disabled: fi === 0 });
    });
    items.push({ label: '研读主修功法一月', sub: '涨功法熟练度（耗时一月）', act: 'cmd:trainGongfa' });
    return out;
  }
  if (v === 'help') {
    out.text = '· 一月一步：点主场景任一行动推进一个月\n· 突破：修为满后主场景出现突破选项，小境界直接判定，大境界需选路线、备材料、渡天劫\n· 坊市：需前往天阙·天机坊市才可买卖\n· 洞府：升灵气、建设施，闭关/修炼效率更高\n· 背包：丹药可直接服食\n· 地图：可前往各区域地点或进入秘境\n· 存档：更多菜单里点存档，自动存档也会在每次行动后写入';
    return out;
  }
  if (v === 'system') {
    items.push({ label: '手动存档', act: 'save' });
    items.push({ label: '返回标题', act: 'title' });
    return out;
  }
  out.text = '该面板暂未适配，请返回主界面。';
  return out;
}

function buildVM() {
  var vm = { screen: __screen, toast: __toastMsg, hasSave: hasSave(), qs: [], items: [], log: [], battle: null, battleCmds: [], dujie: null, dujieCmds: [], top: { time: "", loc: "" }, panelTitle: "", storyText: "", subKind: "", create: {} };
  if (__screen === 'create' && CG) {
    vm.create = {
      name: CG.name || '（未命名）',
      gender: CG.gender,
      age: CG.age,
      mode: MODES[CG.mode].name,
      origin: CG.origin >= 0 ? ORIGINS[CG.origin].name + ' · ' + ORIGINS[CG.origin].d : '未选',
      path: CG.path >= 0 ? PATHS[CG.path] + ' · ' + PATH_DESC[CG.path] : '未选',
      root: CG.mutant ? ('变异灵根·' + CG.mut + '（系数1.8）') : (CG.lgType >= 0 ? ((LINGGEN[CG.lgType] ? LINGGEN[CG.lgType].name + '·' : '') + (CG.els.join('') || '未选五行')) : '未选'),
      phys: CG.physique >= 0 ? PHYSIQUES[CG.physique].name + ' · ' + PHYSIQUES[CG.physique].d : '未选',
      stat: STAT_KEY.map(function (k) { return k[1] + ' ' + CG.stat[k[0]]; }).join('  '),
      talent: CG.talents.length ? CG.talents.map(function (i) { return TALENTS[i].name; }).join('、') : '无（天赋点 ' + cgUsed() + '/' + cgPts() + '）',
      pts: CG.statPts,
      ready: !!(CG.name && CG.name.trim() && CG.origin >= 0 && CG.path >= 0 && CG.physique >= 0 && (CG.mutant || (CG.lgType >= 0 && CG.els.length === LINGGEN[CG.lgType].n)))
    };
    return vm;
  }
  if (__screen !== 'game' || !S) return vm;
  var turnNum = (S.year - 1) * 12 + S.month + 1;
  vm.top = {
    time: S.year + '年' + (S.month + 1) + '月·' + seasonOf(S.month % 12) + ' · 第' + turnNum + '回合',
    loc: S.location
  };
  vm.qs = [
    { k: '气血', v: Math.ceil(S.qixue) + '/' + S.maxQX },
    { k: '灵力', v: Math.ceil(S.lingli) + '/' + S.maxLL },
    { k: '修为', v: Math.floor(S.xiuwei) + '/' + (NEED[S.realm] || 0) },
    { k: '灵石', v: '' + S.lingshi }
  ];
  vm.items = [];
  vm.battle = null;
  vm.battleCmds = [];
  vm.dujie = null;
  vm.dujieCmds = [];
  vm.panelTitle = '';
  vm.storyText = '';
  vm.subKind = '';
  if (S.dead) {
    vm.panelTitle = '结局 · 道消';
    vm.storyText = '道消\n' + (DEAD_CAUSE[S.deadCause] || '身死道消') + '\n\n道号：' + S.daoHao + '\n境界：' + REALMS[S.realm] + '·' + SUBS[S.sub] + '\n享年：' + S.age + ' 岁（修道' + S.turn + '月）\n轮回：第 ' + (S.cycle || 1) + ' 世';
    vm.items.push({ label: '读取存档', act: 'load', disabled: !hasSave() });
    vm.items.push({ label: '转世重修', act: 'reincarnate' });
    vm.items.push({ label: '返回标题', act: 'title' });
  } else if (S.battle) {
    vm.panelTitle = '战斗';
    vm.battle = __buildBattle();
    vm.battleCmds = vm.battle.cmds;
  } else if (S.dujie) {
    vm.panelTitle = '渡劫';
    vm.dujie = __buildDujie();
    vm.dujieCmds = vm.dujie.cmds;
  } else if (S.curEvent) {
    var ev = EVENTS[S.curEvent];
    if (!ev) { S.curEvent = null; backToStory('奇遇已散。'); return buildVM(); }
    vm.panelTitle = ev.title;
    vm.storyText = (typeof ev.text === 'function') ? ev.text(S) : ev.text;
    (ev.choices || []).forEach(function (c, i) {
      var tg = c.tag || ev.tag;
      vm.items.push({ tag: tagName(tg) || '事件', label: c.label, act: 'event:' + i });
    });
  } else if (S.view && S.view !== 'story') {
    var sub = __buildSubView(S.view);
    vm.subKind = sub.kind;
    vm.panelTitle = sub.title;
    vm.storyText = sub.text;
    vm.items = sub.items;
    vm.items.push({ label: '返回主界面', act: 'cmd:back' });
  } else {
    vm.panelTitle = S.sceneTitle || '主界面';
    vm.storyText = S.sceneText || '';
    if (S.sceneChoices && S.sceneChoices.length) {
      S.sceneChoices.forEach(function (c) {
        vm.items.push({ tag: tagName(c.tag) || '事件', label: c.label, act: 'cmd:' + c.go });
      });
    } else {
      var full = S.realm < 9 && S.xiuwei >= NEED[S.realm];
      vm.items = [
        { tag: '平和', label: full ? '打坐修炼（修为已满，建议突破）' : '打坐修炼一月', act: 'cmd:cultivate' },
        { tag: '剑道', label: '修剑悟剑一月', act: 'cmd:xiujian' },
        { tag: '平和', label: '行善积德一月', act: 'cmd:dogood' },
        { tag: '平和', label: '调息回血回灵', act: 'cmd:rest' },
        { tag: '风险', label: '外出历练机缘', act: 'cmd:adventure' },
        { tag: '机缘', label: '闭关潜修', act: 'cmd:biguan' }
      ];
      if (full) {
        if (S.sub < 3) {
          var _sr = Math.round(smallRate() + (S.breakBonus || 0));
          vm.items.push({ tag: '突破', label: '小境界突破（约' + clamp(_sr, 5, 98) + '%成功率）', act: 'cmd:breakthrough' });
        } else {
          vm.items.push({ tag: '突破', label: '大境界突破（需择路线渡天劫）', act: 'cmd:breakthrough' });
        }
      }
    }
  }
  vm.log = (S.log || []).slice(0, 10);
  return vm;
}

export function dispatch(act) {
  __toastMsg = '';
  try {
    if (act === 'new') { goCreate(); randomCG(); }
    else if (act === 'reroll') { randomCG(); }
    else if (act === 'confirm') { finalize(); }
    else if (act === 'load') { loadGame(); }
    else if (act === 'title') { backTitle(); }
    else if (act === 'reincarnate') { reincarnate(); }
    else if (act === 'save') { saveOnly(); }
    else if (act === 'mijing') { enterMijing(); }
    else if (act.indexOf('cmd:') === 0) { cmdGo(act.slice(4)); }
    else if (act.indexOf('event:') === 0) { chooseEvent(S.curEvent, parseInt(act.slice(6), 10)); }
    else if (act.indexOf('battle:') === 0) { bAct(act.slice(7)); }
    else if (act.indexOf('dujie:') === 0) { dujieAct(act.slice(6)); }
    else if (act.indexOf('use:') === 0) { eatSafe(act.slice(4)); }
    else if (act.indexOf('buy:') === 0) { buy(act.slice(4)); }
    else if (act.indexOf('sell:') === 0) { var a = act.split(':'); sell(a[1], parseInt(a[2], 10)); }
    else if (act.indexOf('upLQ:') === 0) { upLQ(parseInt(act.slice(5), 10)); }
    else if (act.indexOf('fac:') === 0) { buildFac(act.slice(4)); }
    else if (act.indexOf('view:') === 0) { openView(act.slice(5)); }
    else if (act.indexOf('go:') === 0) { doGo(act.slice(3)); }
    else if (act.indexOf('place:') === 0) { var q = act.slice(6).split('|'); goPlace(q[0], q[1]); }
    else if (act.indexOf('route:') === 0) { startDujie(parseInt(act.slice(6), 10)); }
    else if (act.indexOf('gaitian:') === 0) { pickGaitian(parseInt(act.slice(8), 10)); }
    else if (act.indexOf('fashu:') === 0) { setMainFashu(parseInt(act.slice(6), 10)); }
    else if (act === 'navHome') { navHome(); }
  } catch (e) {
    __toastMsg = '异常: ' + (e && e.message ? e.message : e);
    if (typeof console !== 'undefined' && console.error) console.error(e);
  }
  var save = null;
  try { save = exportSaveJSON(); } catch (e2) {}
  return { vm: buildVM(), save: save };
}

export function getVM() { return buildVM(); }
export function getStatusList() { try { return S ? __buildStatusList() : []; } catch (e) { return []; } }
export function getMoreList() { return __buildMoreList(); }
export function exportSaveJSON() {
  try {
    if (!S || S.dead) return null;
    return JSON.stringify({ v: SAVE_VER, t: Date.now(), s: snapSave() });
  } catch (e) { return null; }
}
export function importSaveJSON(txt) {
  try { if (txt) { Store.set(SAVE_KEY, txt); } } catch (e) {}
}
