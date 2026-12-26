import storage from '@system.storage';
import { dispatch, getVM, getStatusList, getMoreList, importSaveJSON } from '../../common/core';

export default {
  data: {
    vm: { screen: 'title', toast: '', hasSave: false, qs: [], items: [], log: [], create: {}, top: {}, battleCmds: [], dujieCmds: [] },
    statusOpen: false,
    moreOpen: false,
    statusList: [],
    moreList: []
  },
  onInit() {
    try { this.__init(); } catch (e) { this.vm = Object.assign({}, this.vm, { toast: '启动异常: ' + (e && e.message ? e.message : e) }); }
  },
  __init() {
    this.moreList = getMoreList();
    this.vm = getVM();
    try {
      storage.get({
        key: 'wendao_save',
        default: '',
        success: (data) => {
          if (data && data.length > 2) {
            importSaveJSON(data);
            this.vm = getVM();
          }
        }
      });
    } catch (e) {}
  },
  apply(r) {
    if (r.save) {
      try { storage.set({ key: 'wendao_save', value: r.save }); } catch (e) {}
    }
    this.vm = r.vm;
    if (this.statusOpen) this.statusList = getStatusList();
    if (r.vm.toast) {
      const msg = r.vm.toast;
      setTimeout(() => {
        if (this.vm && this.vm.toast === msg) {
          this.vm = Object.assign({}, this.vm, { toast: '' });
        }
      }, 2200);
    }
  },
  act(a) {
    if (!a) return;
    this.apply(dispatch(a));
  },
  doNew() { this.act('new'); },
  doLoad() { this.closeOverlays(); this.act('load'); },
  doReroll() { this.act('reroll'); },
  doConfirm() { this.act('confirm'); },
  doHome() { this.closeOverlays(); this.act('navHome'); },
  doCultivate() { this.closeOverlays(); this.act('cmd:cultivate'); },
  doExplore() { this.closeOverlays(); this.act('cmd:adventure'); },
  toggleStatus() {
    this.moreOpen = false;
    this.statusOpen = !this.statusOpen;
    if (this.statusOpen) this.statusList = getStatusList();
  },
  toggleMore() {
    this.statusOpen = false;
    this.moreOpen = !this.moreOpen;
  },
  closeOverlays() { this.statusOpen = false; this.moreOpen = false; },
  noop() {},
  tapItem(idx) {
    const it = (this.vm.items || [])[idx];
    if (it && it.act && !it.disabled) this.act(it.act);
  },
  tapBattle(idx) {
    const c = (this.vm.battleCmds || [])[idx];
    if (c && c.act && !c.disabled) this.act(c.act);
  },
  tapDujie(idx) {
    const c = (this.vm.dujieCmds || [])[idx];
    if (c && c.act && !c.disabled) this.act(c.act);
  },
  tapMore(idx) {
    const it = (this.moreList || [])[idx];
    if (it) { this.closeOverlays(); this.act(it.act); }
  }
};
