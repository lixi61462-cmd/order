"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const Details = () => "./components/goods-details.js";
const _sfc_main = {
  components: { Details },
  data() {
    return {};
  },
  onLoad(event) {
    const query = common_vendor.wx$1.createSelectorQuery();
    query.select(".search-flex").boundingClientRect();
    query.exec((res) => {
      this.Comm_top = res[0].height;
    });
  },
  methods: {}
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0,
    b: common_vendor.o([($event) => _ctx.Key_words = $event.detail.value, (...args) => _ctx.inputFun && _ctx.inputFun(...args)], "d6"),
    c: common_vendor.o((...args) => _ctx.focusFun && _ctx.focusFun(...args), "f0"),
    d: _ctx.Key_words,
    e: common_vendor.s("height:" + _ctx.Comm_top + "px;")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-c10c040c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/search/search.js.map
