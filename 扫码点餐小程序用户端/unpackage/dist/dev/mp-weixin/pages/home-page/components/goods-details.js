"use strict";
const common_vendor = require("../../../common/vendor.js");
const common_assets = require("../../../common/assets.js");
const _sfc_main = {
  props: { pro_details: Object },
  data() {
    return {
      num: -1,
      specs_id: ""
      //选中哪个规格id
    };
  },
  methods: {
    // 关闭弹窗
    cLose() {
      this.$parent.popup_item(false);
    },
    // 选中规格
    menubtn(attribute, unitprice, res_data, specs_id) {
      this.specs_id = specs_id;
      this.$set(this.pro_details.itemgood, "unitprice", unitprice);
      this.$set(this.pro_details.itemgood, "good_specs", attribute);
      let { index, good_index, cid, itemgood } = res_data;
      this.$parent.plus(index, good_index, cid, itemgood, specs_id, "002");
    },
    // -
    reduce(pro_details, res_index) {
      this.pubLic(pro_details, res_index, "RE");
    },
    // +
    plus(pro_details, res_index) {
      this.pubLic(pro_details, res_index, "PL");
    },
    // 加减公用
    pubLic(pro_details, res_index, value) {
      let { index, good_index, cid, itemgood } = pro_details;
      if (itemgood.good_specs == "" && itemgood.att_hide) {
        common_vendor.wx$1.showToast({
          title: "请选择" + itemgood.att_name,
          icon: "none",
          duration: 1e3
        });
        return false;
      }
      let specs_id = this.specs_id == "" ? itemgood.specs[res_index].specs_id : this.specs_id;
      if (value == "RE") {
        this.$parent.reduce(index, good_index, cid, itemgood, specs_id);
      } else {
        this.$parent.plus(index, good_index, cid, itemgood, specs_id);
      }
    }
  },
  computed: {
    new_data() {
      let data = this.pro_details.itemgood;
      let itemindex = data.specs.findIndex((item) => item.attribute == data.good_specs);
      return { res_data: this.pro_details, res_index: itemindex };
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $options.new_data.res_data.itemgood.image[0].url,
    b: common_assets._imports_0$3,
    c: common_vendor.o(($event) => $options.cLose(), "eb"),
    d: common_vendor.t($options.new_data.res_data.itemgood.name),
    e: common_vendor.t($options.new_data.res_data.itemgood.monthlysale),
    f: common_vendor.t($options.new_data.res_data.itemgood.unitprice),
    g: common_vendor.t($options.new_data.res_data.itemgood.unit),
    h: common_assets._imports_1$1,
    i: common_vendor.o(($event) => $options.reduce($options.new_data.res_data, $options.new_data.res_index), "53"),
    j: common_vendor.t($options.new_data.res_data.itemgood.quantity),
    k: common_assets._imports_2$1,
    l: common_vendor.o(($event) => $options.plus($options.new_data.res_data, $options.new_data.res_index), "26"),
    m: $options.new_data.res_data.itemgood.att_hide
  }, $options.new_data.res_data.itemgood.att_hide ? {
    n: common_vendor.t($options.new_data.res_data.itemgood.att_name),
    o: common_vendor.f($options.new_data.res_data.itemgood.specs, (item, index, i0) => {
      return {
        a: common_vendor.t(item.attribute),
        b: common_vendor.o(($event) => $options.menubtn(item.attribute, item.unitprice, $options.new_data.res_data, item.specs_id), index),
        c: common_vendor.n(item.in_stock <= 0 ? "prevent_style" : ""),
        d: common_vendor.n({
          "attr-back": index == $options.new_data.res_index
        }),
        e: index
      };
    })
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-18d6d82a"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/home-page/components/goods-details.js.map
