var core = null;

export default {
  data: {
    msg: 'stage0：页面已渲染'
  },
  onInit() {
    var vm = this;
    setTimeout(function () {
      try {
        vm.msg = 'stage1 OK: assign=' + (typeof Object.assign) + ' find=' + (typeof [].find);
        setTimeout(function () {
          try {
            vm.msg = 'stage2：开始加载核心…';
            var c = require('../../common/core');
            core = c.default || c;
            vm.msg = 'stage3 OK: 核心已加载';
            setTimeout(function () {
              try {
                var r = core.dispatch('new');
                vm.msg = 'stage4: screen=' + r.vm.screen + ' name=' + (r.vm.create && r.vm.create.name);
                setTimeout(function () {
                  try {
                    var r2 = core.dispatch('confirm');
                    vm.msg = 'stage5: screen=' + r2.vm.screen + ' title=' + r2.vm.panelTitle + ' items=' + (r2.vm.items ? r2.vm.items.length : -1);
                  } catch (e2) { vm.msg = 'E5: ' + (e2 && e2.message ? e2.message : e2); }
                }, 600);
              } catch (e) { vm.msg = 'E4: ' + (e && e.message ? e.message : e); }
            }, 600);
          } catch (e) { vm.msg = 'E3: ' + (e && e.message ? e.message : e); }
        }, 600);
      } catch (e) { vm.msg = 'E1: ' + (e && e.message ? e.message : e); }
    }, 300);
  },
  go() {
    this.msg = '按钮 OK';
  }
};
