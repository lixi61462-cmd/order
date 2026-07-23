"use strict";
const common_vendor = require("../../common/vendor.js");
const jpSelect = () => "../../components/jp-select/jp-select.js";
const zhuohaoObj = common_vendor.wr.importObject("zhuohao");
const _sfc_main = {
  components: { jpSelect },
  data() {
    return {
      num: -1,
      people: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
      table_number: null,
      bus_name: "",
      item: "",
      list: []
    };
  },
  methods: {
    async get_infor() {
      this.bus_name = "知北味饺子";
      common_vendor.index$1.setStorageSync("shop_infor", this.bus_name);
    },
    async all_table() {
      try {
        const res = await zhuohaoObj.getTableList();
        if (res.errCode === 0) {
          this.list = res.data.map((item) => ({
            id: item._id,
            name: item.table_number
          }));
        }
      } catch (e) {
        common_vendor.index$1.__f__("error", "at pages/index/index.vue:67", "获取桌号列表失败", e);
      }
    },
    checked(el) {
      var _a;
      this.item = el;
      this.table_number = ((_a = this.item) == null ? void 0 : _a.name) || "";
      common_vendor.index$1.setStorageSync("table_num", this.table_number);
    },
    open() {
      var _a;
      (_a = this.$refs.jpSelect) == null ? void 0 : _a.toOpen();
    },
    choice(index, item) {
      this.num = index;
      common_vendor.index$1.setStorageSync("number_of_diners", item);
    },
    start() {
      if (this.num <= -1 || this.table_number == null) {
        common_vendor.index$1.showToast({ title: "请选择桌号和人数", icon: "none" });
        return;
      }
      common_vendor.index$1.reLaunch({ url: "/pages/home-page/page" });
    }
  },
  computed: {
    table_number_computed() {
      return this.table_number || "点击选择桌号";
    }
  },
  onLoad(e) {
    this.get_infor();
    if (e.scene) {
      const scene = decodeURIComponent(e.scene);
      this.table_number = scene;
      common_vendor.index$1.setStorageSync("table_num", this.table_number);
    } else if (e.number) {
      this.table_number = e.number;
      common_vendor.index$1.setStorageSync("table_num", this.table_number);
    } else {
      this.all_table();
      setTimeout(() => {
        var _a;
        (_a = this.$refs.jpSelect) == null ? void 0 : _a.toOpen();
      }, 300);
    }
  }
};
if (!Array) {
  const _component_jpSelect = common_vendor.resolveComponent("jpSelect");
  _component_jpSelect();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($data.bus_name),
    b: common_vendor.t($options.table_number_computed),
    c: common_vendor.o((...args) => $options.open && $options.open(...args), "bf"),
    d: common_vendor.f($data.people, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: common_vendor.o(($event) => $options.choice(index, item), index),
        c: index === $data.num ? 1 : "",
        d: index
      };
    }),
    e: common_vendor.n($data.num > -1 && $data.table_number != null ? "start-activ" : ""),
    f: common_vendor.o(($event) => $options.start(), "df"),
    g: $data.num <= -1 || $data.table_number == null,
    h: common_vendor.sr("jpSelect", "1cf27b2a-0"),
    i: common_vendor.o($options.checked, "a8"),
    j: common_vendor.p({
      list: $data.list,
      item: $data.item,
      select: "radio",
      title: "请选择桌号"
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
