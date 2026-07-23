"use strict";
const common_vendor = require("../common/vendor.js");
const state = {
  /* 点餐界面加减商品同步到这里，搜索页面搜索商品会从这里取值同步数据 */
  order_data: [],
  /* 搜索加减商品操作了哪个商品的数据，传到这里
   点餐界面使用侦听器查询出来同步
   */
  search_data: {
    result: {},
    specs_id: "",
    type: ""
  }
};
const store = new common_vendor.index.Store({
  // 数据仓库中心
  state,
  mutations: {
    // 点餐页加减商品
    mutaOrder(state2, data) {
      state2.order_data = data;
    },
    // 搜索加减商品赋值
    mutaSearch(state2, data) {
      state2.search_data.result = data.result;
      state2.search_data.specs_id = data.specs_id;
      state2.search_data.type = data.type;
    }
  }
});
exports.store = store;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/store.js.map
