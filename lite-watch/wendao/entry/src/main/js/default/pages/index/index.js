export default {
  data: {
    tip: '点击按钮测试签名链路'
  },
  tap() {
    const d = new Date();
    const hh = d.getHours() < 10 ? '0' + d.getHours() : '' + d.getHours();
    const mm = d.getMinutes() < 10 ? '0' + d.getMinutes() : '' + d.getMinutes();
    this.tip = '链路 OK ' + hh + ':' + mm;
    this.$set('tip', this.tip);
  }
};
