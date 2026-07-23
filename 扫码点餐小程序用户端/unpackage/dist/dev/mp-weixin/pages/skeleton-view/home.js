"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      home_left: ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
      home_right: ["", "", "", "", ""]
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.home_left, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: index
      };
    }),
    b: common_vendor.f($data.home_right, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: common_vendor.t(item),
        c: common_vendor.t(item),
        d: common_vendor.t(item),
        e: common_vendor.t(item),
        f: index
      };
    })
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-2933ef56"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/skeleton-view/home.js.map
