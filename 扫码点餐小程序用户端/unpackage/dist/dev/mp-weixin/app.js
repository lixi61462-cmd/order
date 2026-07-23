"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const store_store = require("./store/store.js");
if (!Math) {
  "./pages/index/index.js";
  "./pages/saoma/saoma.js";
  "./pages/home-page/page.js";
  "./pages/search/search.js";
  "./pages/order-details/details.js";
  "./pages/my-order/my-order.js";
}
const _sfc_main = {
  globalData: {
    Modelmes: null
  },
  onLaunch() {
    common_vendor.wx$1.cloud.init({
      env: "",
      traceUser: true
    });
    common_vendor.wx$1.getSystemInfo({
      success: (res) => {
        if (res.safeArea.top > 40) {
          this.globalData.Modelmes = true;
        } else {
          this.globalData.Modelmes = false;
        }
      }
    });
  }
};
common_vendor.hooks.locale("zh-cn");
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.config.globalProperties.$Time = common_vendor.hooks;
  app.config.globalProperties.$store = store_store.store;
  app.config.globalProperties.goeasy = common_vendor.GoEasy.getInstance({
    host: "hangzhou.goeasy.io",
    appkey: "改为你自己的",
    modules: ["pubsub"]
  });
  return { app };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
