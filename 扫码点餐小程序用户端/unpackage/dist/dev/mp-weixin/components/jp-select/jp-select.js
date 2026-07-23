"use strict";
const common_vendor = require("../../common/vendor.js");
const uniIcons = () => "../uni-icons/uni-icons.js";
const _sfc_main = {
  name: "jp-select",
  components: {
    uniIcons
  },
  props: {
    list: Array,
    //数据
    tite: {
      //标题
      type: String,
      default: "请选择"
    },
    name: {
      //需要显示的内容
      type: String,
      default: "name"
    },
    id: {
      //键
      type: String,
      default: "id"
    },
    select: {
      //radio单选  more多选
      type: String,
      default: "radio"
    },
    checkAll: {
      //是否显示清空
      type: Boolean,
      default: true
    },
    item: {
      //初始值
      type: [String, Object, Array],
      default: ""
    },
    amount: {
      //多选时选取最少数量   
      type: Number,
      default: 1
    },
    height: {
      type: String,
      default: "50vh"
    },
    color: {
      //主题颜色
      type: String,
      default: "#007AFF"
    },
    textColor: {
      //内容颜色
      type: String,
      default: "#333"
    },
    fontSize: {
      //内容大小
      type: String,
      default: "30rpx"
    },
    hideType: {
      //选中后是否立即关闭
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      selectType: false,
      type: true,
      item1: {},
      style: {},
      textStyle: {},
      xzindex: -1
    };
  },
  mounted() {
    this.xzindex = -1;
    this.item1 = JSON.parse(JSON.stringify(this.item));
    this.style = {
      "height": `calc( ${this.height} - 80rpx)`
    };
    this.textStyle = {
      "color": `${this.textColor}`,
      "font-size": `${this.fontSize}`
    };
  },
  watch: {
    item() {
      this.item1 = JSON.parse(JSON.stringify(this.item));
    }
  },
  methods: {
    scrolltolower() {
      this.$emit("scrolltolower");
    },
    operate() {
      if (this.list.length != this.item1.length) {
        this.item1 = [];
        this.list.forEach((el, index) => {
          this.item1.push(el);
        });
      } else {
        this.item1 = [];
      }
    },
    toOpen() {
      this.item1 = JSON.parse(JSON.stringify(this.item));
      this.type = true;
      this.selectType = true;
    },
    toCancel() {
      let taht = this;
      this.type = false;
      this.$emit("toCancel");
      setTimeout(function clock() {
        taht.selectType = false;
        taht.item1 = JSON.parse(JSON.stringify(taht.item));
      }, 200);
    },
    toChecked(item, index) {
      let that = this;
      that.xzindex = index;
      setTimeout(function() {
        that.xzindex = -1;
      }, 300);
      if (this.select == "radio") {
        this.oneChecked(item);
      } else {
        this.moreChecked(item);
      }
    },
    oneChecked(item) {
      let taht = this;
      this.item1 = item;
      this.$emit("checked", this.item1);
      if (this.hideType) {
        this.type = false;
        setTimeout(function clock() {
          taht.selectType = false;
        }, 200);
      }
    },
    toSelect() {
      if (this.item1.length >= this.amount) {
        let taht = this;
        this.$emit("checked", this.item1);
        if (this.hideType) {
          this.type = false;
          setTimeout(function clock() {
            taht.selectType = false;
          }, 200);
        }
      } else {
        common_vendor.index$1.showToast({
          title: "至少选择一项!",
          icon: "none"
        });
      }
    },
    moreChecked(item) {
      if (!this.getChecked(item)) {
        this.item1.push(item);
      } else {
        this.item1.forEach((el, index) => {
          if (item[this.id] ? item[this.id] == el[this.id] : el == item) {
            this.item1.splice(index, 1);
          }
        });
      }
    },
    getChecked(item) {
      let c = false;
      if (this.item1 && this.item1.length > 0) {
        this.item1.forEach((el, index) => {
          if (item[this.id] ? item[this.id] == el[this.id] : el == item) {
            c = true;
          }
        });
      } else {
        this.item1 = [];
      }
      return c;
    },
    getCheckedS(itemS) {
      let c = false;
      if (this.item1 && this.item1.length > 0) {
        this.list.forEach((el, index) => {
          this.item1.forEach((item, index2) => {
            if (item[this.id] ? item[this.id] == el[this.id] : el == item) {
              if (item[this.id] ? item[this.id] == itemS[this.id] : itemS == item) {
                c = true;
              }
            }
          });
        });
      }
      return c;
    }
  }
};
if (!Array) {
  const _component_uniIcons = common_vendor.resolveComponent("uniIcons");
  _component_uniIcons();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.selectType
  }, $data.selectType ? common_vendor.e({
    b: common_vendor.o((...args) => $options.toCancel && $options.toCancel(...args), "f8"),
    c: $props.select == "radio"
  }, $props.select == "radio" ? {
    d: common_vendor.t($props.tite),
    e: common_vendor.p({
      color: "#333",
      size: "32",
      type: "closeempty"
    }),
    f: common_vendor.o((...args) => $options.toCancel && $options.toCancel(...args), "d6")
  } : common_vendor.e({
    g: common_vendor.p({
      color: "#333",
      size: "32",
      type: "closeempty"
    }),
    h: common_vendor.o((...args) => $options.toCancel && $options.toCancel(...args), "4d"),
    i: common_vendor.t($props.tite),
    j: $props.select == "more" && $props.checkAll && $props.list
  }, $props.select == "more" && $props.checkAll && $props.list ? {
    k: common_vendor.t($props.list.length == $data.item1.length ? "清空" : "全选"),
    l: common_vendor.s("color:" + $props.color),
    m: common_vendor.o((...args) => $options.operate && $options.operate(...args), "de")
  } : {}, {
    n: $props.list
  }, $props.list ? {
    o: common_vendor.o((...args) => $options.toSelect && $options.toSelect(...args), "04"),
    p: common_vendor.s("color:" + $props.color)
  } : {}), {
    q: $props.list
  }, $props.list ? {
    r: common_vendor.f($props.list, (items, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(items[$props.name] || items)
      }, $props.select == "radio" ? {
        b: $props.color,
        c: items[$props.id] ? items[$props.id] == $data.item1[$props.id] : items == $data.item1
      } : {
        d: $props.color,
        e: $options.getCheckedS(items)
      }, {
        f: index,
        g: common_vendor.n($data.xzindex === index ? "wallet_listdj" : ""),
        h: common_vendor.o(($event) => $options.toChecked(items, index), index)
      });
    }),
    s: common_vendor.s($data.textStyle),
    t: $props.select == "radio",
    v: common_vendor.s($data.style),
    w: common_vendor.o((...args) => $options.scrolltolower && $options.scrolltolower(...args), "24")
  } : {}, {
    x: common_vendor.s("height:" + $props.height),
    y: common_vendor.n($data.type ? "wallet_kq" : "wallet_gb"),
    z: common_vendor.n($data.type ? "wallet_class_kq" : "wallet_class_gb")
  }) : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1a6acf39"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/jp-select/jp-select.js.map
