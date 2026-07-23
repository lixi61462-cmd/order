"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
require("e-commerce_price");
const _sfc_main = {
  data() {
    return {};
  },
  methods: {
    add_dish() {
      common_vendor.wx$1.reLaunch({
        url: "/pages/home-page/page"
      });
    },
    //支付
    pay() {
      common_vendor.index$1.reLaunch({
        url: "../my-order/my-order"
      });
    }
  },
  onLoad(option) {
  }
};
if (!Array) {
  const _component_template = common_vendor.resolveComponent("template");
  _component_template();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$1,
    b: _ctx.item.max > 3,
    c: common_vendor.o(($event) => _ctx.open(_ctx.index), "85"),
    d: common_vendor.o(($event) => $options.pay(), "43"),
    e: common_vendor.o(($event) => $options.add_dish(), "b5")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/order-details/details.js.map
