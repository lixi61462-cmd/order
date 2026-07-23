"use strict";
const common_vendor = require("../../common/vendor.js");
require("../../config/Date_analysis.js");
const common_assets = require("../../common/assets.js");
const app = getApp();
const {
  Modelmes
} = app.globalData;
const Home = () => "../skeleton-view/home.js";
const Cart = () => "./components/shopping-cart.js";
const Details = () => "./components/goods-details.js";
const _sfc_main = {
  components: {
    Cart,
    Details,
    Home
  },
  data() {
    return {
      exist: false,
      Modelmes,
      itemize: [{
        _id: "cd045e75614de56110d5fd4722140cc1",
        sele_quantity: 0,
        value: "酒水类",
        cid: "a1632494943384",
        count: 4,
        label: "酒水类"
      }, {
        _id: "8937eaa9614d8bf80d90441041625cbf",
        value: "荤菜类",
        cid: "a1632472054423",
        count: 11,
        label: "荤菜类",
        sele_quantity: 0
      }, {
        _id: "2d44d6c2615172320fcb65774b382f6b",
        cid: "a1632727598239",
        count: 1,
        label: "例汤",
        sele_quantity: 0,
        value: "例汤"
      }, {
        _id: "2d44d6c2615171030fca1ef079dc3db5",
        count: 3,
        label: "甜品类",
        sele_quantity: 0,
        value: "甜品类",
        cid: "a1632727294610"
      }, {
        _id: "14139e12614d8b550eefc94717552fbb",
        label: "素菜类",
        sele_quantity: 0,
        value: "素菜类",
        cid: "a1632471891408",
        count: 4
      }],
      //类目
      trigger: 0,
      //类目选中的值
      goods: [{
        _id: "14139e12615e7ee6117d8fe40dedac3b",
        category: "酒水类",
        cid: "a1632494943384",
        good_query: [{
          image: [{
            status: "success",
            uid: 1633582214745,
            url: "https://img01.yzcdn.cn/upload_files/2021/03/03/Fo0DEcPgKkTIE6JgmFdemMbbHI3h.jpg%21middle.jpg"
          }],
          name: "雪碧",
          onsale: true,
          time: "2021-10-07 13:00:20",
          quantity: 0,
          specs: [{
            attribute: "冷",
            unit: "瓶",
            unitprice: 2.5,
            specs_id: 1
          }, {
            attribute: "常温",
            unit: "瓶",
            unitprice: 2.5,
            specs_id: 2
          }],
          unit: "瓶",
          att_hide: true,
          att_name: "温度",
          in_stock: 999,
          monthlysale: 10,
          unitprice: 2.5
        }, {
          image: [{
            status: "success",
            uid: 1633614364464,
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614364786-4982585.jpeg"
          }],
          name: "可乐",
          quantity: 0,
          unit: "瓶",
          att_hide: true,
          unitprice: 2.5,
          onsale: true,
          specs: [{
            attribute: "冰",
            unit: "瓶",
            unitprice: 2.5,
            specs_id: 1
          }, {
            attribute: "常温",
            unit: "瓶",
            unitprice: 2.5,
            specs_id: 2
          }],
          time: "2021-10-07 21:46:07",
          monthlysale: 2,
          in_stock: 999
        }]
      }, {
        _id: "14139e12615e7fc2117dbb4329f4072e",
        category: "荤菜类",
        cid: "a1632472054423",
        good_query: [{
          image: [{
            status: "success",
            uid: 1633583035862,
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633583035861-3501126.webp"
          }],
          name: "鸡排",
          onsale: true,
          quantity: 0,
          att_name: "口味",
          monthlysale: 16,
          specs: [{
            unitprice: 13,
            attribute: "辣",
            unit: "盘"
          }, {
            attribute: "不辣",
            unit: "盘",
            unitprice: 13
          }],
          unit: "盘",
          att_hide: true,
          time: "2021-10-07 18:14:27",
          unitprice: 13
        }, {
          _id: "14139e12615ef9f71192a31b2413929a",
          quantity: 0,
          unit: "锅",
          att_name: "",
          image: [{
            status: "success",
            uid: 1633614324167,
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614324403-9503952.jpeg"
          }],
          monthlysale: 3,
          specs: [{
            attribute: "",
            unit: "锅",
            unitprice: 35
          }],
          time: "2021-10-07 21:45:27",
          unitprice: 35,
          att_hide: false,
          name: "牛杂煲",
          onsale: true
        }, {
          _id: "14139e12615ef9b911929b0d593c1c64",
          monthlysale: 10,
          specs: [{
            attribute: "大份",
            unit: "份",
            unitprice: 9
          }, {
            attribute: "小份",
            unit: "份",
            unitprice: 6
          }],
          time: "2021-10-07 21:44:24",
          unitprice: 6,
          att_name: "规格",
          image: [{
            status: "success",
            uid: 1633614260458,
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614261795-4007428.jpeg"
          }],
          name: "潮汕牛筋丸",
          onsale: true,
          quantity: 0,
          unit: "份",
          att_hide: true
        }, {
          _id: "14139e12615efaa81192b51d5a7d752a",
          att_name: "",
          image: [{
            status: "success",
            uid: 1633614502760,
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614502900-7196677.jpeg"
          }],
          onsale: true,
          quantity: 0,
          time: "2021-10-07 21:48:24",
          att_hide: false,
          monthlysale: 1,
          name: "蒸水蛋",
          specs: [{
            attribute: "",
            unit: "份",
            unitprice: 4
          }],
          unit: "份",
          unitprice: 4
        }, {
          _id: "8937eaa9615efaf00ffd466a6b9b4fa9",
          onsale: true,
          quantity: 0,
          specs: [{
            attribute: "大份",
            unit: "串",
            unitprice: 8
          }, {
            unit: "串",
            unitprice: 5,
            attribute: "小份"
          }],
          unit: "串",
          att_hide: true,
          att_name: "规格",
          category: "荤菜类",
          image: [{
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614574040-5618609.jpeg",
            status: "success",
            uid: 1633614573679
          }],
          monthlysale: 3,
          name: "羊肉串",
          time: "2021-10-07 21:49:35",
          unitprice: 5
        }, {
          _id: "14139e12615efb3b1192c44b6400fa30",
          time: "2021-10-07 21:50:51",
          unit: "盘",
          unitprice: 14,
          att_hide: false,
          att_name: "",
          monthlysale: 0,
          specs: [{
            attribute: "",
            unit: "盘",
            unitprice: 14
          }],
          image: [{
            uid: 1633614649132,
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614649442-3541977.jpeg",
            status: "success"
          }],
          name: "红烧肉",
          onsale: true,
          quantity: 0
        }]
      }, {
        category: "例汤",
        cid: "a1632727598239",
        good_query: [{
          _id: "cd045e75615ef98513b188c355bbb51e",
          monthlysale: 0,
          quantity: 0,
          specs: [{
            attribute: "",
            unit: "份",
            unitprice: 12
          }],
          time: "2021-10-07 21:43:33",
          unit: "份",
          image: [{
            status: "success",
            uid: 1633614207202,
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614207526-6751273.jpeg"
          }],
          att_name: "",
          name: "玉米萝卜汤",
          onsale: true,
          unitprice: 12,
          att_hide: false
        }]
      }, {
        category: "甜品类",
        cid: "a1632727294610",
        good_query: [{
          _id: "8937eaa9615ef9d40ffd2aa41d8c8ab9",
          image: [{
            status: "success",
            uid: 1633614288254,
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614288910-1806759.jpeg"
          }],
          monthlysale: 4,
          name: "红豆双皮奶",
          onsale: true,
          quantity: 0,
          specs: [{
            attribute: "",
            unit: "份",
            unitprice: 8
          }],
          time: "2021-10-07 21:44:51",
          att_hide: false,
          unitprice: 8,
          unit: "份",
          att_name: ""
        }, {
          _id: "14139e12615efb961192cfd70662b507",
          unit: "杯",
          att_hide: true,
          att_name: "口味",
          name: "草莓奶茶",
          time: "2021-10-07 21:52:22",
          image: [{
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614738130-648880.jpeg",
            status: "success",
            uid: 1633614738079
          }],
          monthlysale: 4,
          onsale: true,
          quantity: 0,
          specs: [{
            attribute: "无",
            unit: "杯",
            unitprice: 12
          }, {
            attribute: "加珍珠",
            unit: "杯",
            unitprice: 15
          }, {
            unitprice: 13,
            attribute: "加波波",
            unit: "杯"
          }],
          unitprice: 12
        }]
      }, {
        cid: "a1632471891408",
        category: "素菜类",
        good_query: [{
          _id: "cd045e75615efa4b13b19e98488f651e",
          att_hide: false,
          monthlysale: 4,
          name: "炒白菜",
          onsale: true,
          quantity: 0,
          time: "2021-10-07 21:46:50",
          unitprice: 4,
          att_name: "",
          image: [{
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614408477-9487096.jpg",
            status: "success",
            uid: 1633614408430
          }],
          specs: [{
            attribute: "",
            unit: "盘",
            unitprice: 4
          }],
          unit: "盘"
        }, {
          _id: "2d44d6c2615efb1d11b978814450a8d7",
          time: "2021-10-07 21:50:21",
          unit: "锅",
          unitprice: 15,
          att_hide: false,
          image: [{
            status: "success",
            uid: 1633614614967,
            url: "https://fuck-1300937590.cos.ap-guangzhou.myqcloud.com/diancan-photo/1633614615285-7286185.jpeg"
          }],
          monthlysale: 3,
          onsale: true,
          quantity: 0,
          att_name: "",
          name: "蒸豆腐",
          specs: [{
            attribute: "",
            unit: "锅",
            unitprice: 15
          }]
        }]
      }],
      //所有菜品
      heightset: [],
      //存储右边每一个分类菜品的高度
      tophei: 0,
      //滚动时距离顶部的高度
      scroll_into: "",
      card: false,
      //购物车隐藏
      shopping_card: [],
      //购物车里的数据
      popupitem: false,
      //单个商品弹出框隐藏
      pro_details: {},
      //单个商品弹出框里的数据
      tmplIds: "FANEJh9NPNhJrLpqQx7UhNerntR5GwEsLKK-95tuvNM",
      //模板id
      number_people: 0,
      //用餐人数
      shop_infor: {},
      //商家信息
      S_top: 0,
      //胶囊按钮距离顶部的高度
      S_height: 0,
      //胶囊按钮的高度
      Custom_height: 0,
      //自定义导航的高度
      S_left: 0,
      Comm_top: 0,
      closed: false
      //是否已打烊
    };
  },
  methods: {
    // 点击类目加上背景色
    itemIze(index, cid) {
      this.trigger = index;
      this.scroll_into = cid;
      setTimeout(() => {
        this.scroll_into = "";
      }, 200);
    },
    // 右边菜品滚动时触发
    scroLl(event) {
      let scrollTop = event.detail.scrollTop;
      if (scrollTop >= this.tophei) {
        if (scrollTop >= this.heightset[this.trigger]) {
          this.trigger += 1;
        }
      } else {
        if (scrollTop < this.heightset[this.trigger - 1]) {
          this.trigger -= 1;
        }
      }
      this.tophei = scrollTop;
    },
    // 单个商品+
    plus(index, good_index, cid, itemgood, specs_id, Men = "001") {
      const {
        quantity,
        image,
        name,
        unitprice,
        unit,
        _id,
        good_specs,
        specs
      } = itemgood;
      const QU = Men == "001" ? quantity + 1 : quantity;
      this.$set(this.goods[index].good_query[good_index], "quantity", QU);
      this.$set(this.goods[index].good_query[good_index], "good_specs", good_specs);
      this.$set(this.goods[index].good_query[good_index], "unitprice", unitprice);
      this.$set(this.goods[index].good_query[good_index], "specs_id", specs_id);
      const arr = {
        image,
        name,
        good_specs,
        unitprice,
        quantity: QU,
        unit,
        total_price: parseFloat((unitprice * QU).toFixed(10)),
        _id,
        cid,
        good_index,
        specs_id
      };
      this.shopping_Cart(arr);
    },
    // 单个商品-
    reduce(index, good_index, cid, itemgood, specs_id, Men = "001") {
      const {
        quantity,
        image,
        name,
        unitprice,
        unit,
        _id,
        good_specs,
        specs
      } = itemgood;
      const QU = Men == "001" ? quantity - 1 : quantity;
      this.$set(this.goods[index].good_query[good_index], "quantity", QU);
      const arr = {
        image,
        name,
        good_specs,
        unitprice,
        quantity: QU,
        unit,
        total_price: parseFloat((unitprice * QU).toFixed(10)),
        _id,
        cid,
        good_index,
        specs_id
      };
      this.shopping_Cart(arr);
    },
    // 添加进购物车的商品
    shopping_Cart(arr) {
      if (this.shopping_card.length == 0) {
        this.shopping_card.push(arr);
      } else {
        let itemindex = this.shopping_card.findIndex((item) => item._id == arr._id);
        if (itemindex == -1) {
          this.shopping_card.unshift(arr);
        } else {
          this.$set(this.shopping_card[itemindex], "quantity", arr.quantity);
          this.$set(this.shopping_card[itemindex], "total_price", arr.total_price);
          this.$set(this.shopping_card[itemindex], "good_specs", arr.good_specs);
          this.$set(this.shopping_card[itemindex], "unitprice", arr.unitprice);
          this.$set(this.shopping_card[itemindex], "specs_id", arr.specs_id);
        }
      }
      this.qunint_of_goods();
    },
    // 计算左边各分类下添加了多少菜品
    qunint_of_goods() {
      let array = this.shopping_card;
      let res = {};
      array.forEach((item) => {
        if (res[item.cid]) {
          res[item.cid] += item.quantity;
        } else {
          res[item.cid] = item.quantity;
        }
      });
      let M = [];
      for (let k in res) {
        M.push({
          cid: k,
          value: res[k]
        });
      }
      M.forEach((item) => {
        let res_index = this.itemize.findIndex((iteming) => iteming.cid == item.cid);
        this.$set(this.itemize[res_index], "sele_quantity", item.value);
      });
    },
    //购物车商品加减数量
    shopping_Cart_add_sub(index, QU, _id, cid, good_index, unitprice) {
      this.$set(this.shopping_card[index], "quantity", QU);
      this.$set(this.shopping_card[index], "total_price", parseFloat((QU * unitprice).toFixed(10)));
      const itemcid = this.goods.findIndex((item) => item.cid == cid);
      this.$set(this.goods[itemcid].good_query[good_index], "quantity", QU);
      this.qunint_of_goods();
      let NUM = 0;
      this.shopping_card.forEach((item) => NUM += item.total_price);
      if (NUM === 0) {
        this.card = false;
      }
    },
    // 清空已点：被子组件调用
    empty_data() {
      this.shopping_card = [];
      this.itemize.forEach((item) => {
        item.sele_quantity = 0;
      });
      this.goods.forEach((item) => {
        item.good_query.forEach((T) => {
          T.quantity = 0;
        });
      });
      this.pop_Shopping(false);
    },
    // 弹出或隐藏单个商品弹出框
    popup_item(value = true, index, good_index, cid, itemgood) {
      this.popupitem = value;
      if (value) {
        itemgood.specs.sort((A, B) => {
          return A.unitprice - B.unitprice;
        });
        this.pro_details = {
          index,
          good_index,
          cid,
          itemgood
        };
        common_vendor.index$1.__f__("log", "at pages/home-page/page.vue:744", this.pro_details);
      }
    },
    // 显示购物车组件
    pop_Shopping(value = true) {
      this.popupitem = false;
      this.card = value;
    },
    // 请求数据
    async dishEs() {
      this.$nextTick(() => {
        this.goods_height();
      });
    },
    // 计算右边每个分类菜品的高度
    goods_height() {
      this.heightset = [];
      let cate_height = 0;
      const query = common_vendor.wx$1.createSelectorQuery();
      query.selectAll(".rig-height").boundingClientRect();
      query.exec((res) => {
        res[0].forEach((item) => {
          cate_height += item.height;
          this.heightset.push(cate_height);
        });
        this.exist = false;
      });
    },
    // 弹出订阅消息弹窗
    placean_order() {
      this.sub_database();
    },
    // 提交订单
    async sub_database() {
      common_vendor.wx$1.redirectTo({
        url: "/pages/order-details/details"
      });
    },
    // 我的订单
    my_order() {
      common_vendor.wx$1.navigateTo({
        url: "/pages/my-order/my-order"
      });
    },
    // 搜索商品
    seArch() {
      common_vendor.wx$1.navigateTo({
        url: "/pages/search/search"
      });
    }
  },
  onLoad() {
    this.number_people = common_vendor.wx$1.getStorageSync("number_of_diners") || 3;
    this.shop_infor = common_vendor.wx$1.getStorageSync("shop_infor");
    const tab_data = common_vendor.wx$1.getMenuButtonBoundingClientRect();
    this.S_top = tab_data.top;
    this.S_height = tab_data.height;
    this.Custom_height = tab_data.top + tab_data.height;
    this.S_left = tab_data.width + 15;
    setTimeout(() => {
      const query = common_vendor.wx$1.createSelectorQuery();
      query.select(".search-view").boundingClientRect();
      query.exec((res) => {
        this.Comm_top = res[0].height;
      });
    }, 300);
    this.dishEs();
  },
  computed: {
    // 计算购物车的菜品总数
    total_quantity() {
      let quantity = 0;
      this.shopping_card.forEach((item) => {
        quantity += item.quantity;
      });
      return quantity;
    }
  },
  watch: {
    // 监听点餐页加减商品goods的变化
    goods: {
      deep: true,
      handler(newVal, oldVal) {
        let arr = [];
        newVal.forEach((item) => {
          arr = [...arr, ...item.good_query];
        });
        const K_data = arr.filter((item) => item.quantity > 0);
        const N_data = K_data.map((item) => {
          return {
            _id: item._id,
            quantity: item.quantity,
            good_specs: item.good_specs,
            specs_id: item.specs_id
          };
        });
        this.$store.commit("mutaOrder", N_data);
      }
    },
    // 监听搜索商品，数据同步
    "$store.state.search_data": {
      deep: true,
      handler(newVal, oldVal) {
        const cid = this.goods.findIndex((item) => item.cid == newVal.result.cid);
        var z_id = "";
        this.goods.forEach((item_a) => {
          const _id = item_a.good_query.findIndex((item) => item._id == newVal.result._id);
          if (_id >= 0) {
            z_id = _id;
            return;
          }
        });
        if (newVal.type == "PL") {
          this.plus(cid, z_id, newVal.result.cid, newVal.result, newVal.specs_id, "002");
        } else {
          this.reduce(cid, z_id, newVal.result.cid, newVal.result, newVal.specs_id, "002");
        }
      }
    }
  }
};
if (!Array) {
  const _component_Cart = common_vendor.resolveComponent("Cart");
  const _component_Details = common_vendor.resolveComponent("Details");
  const _component_Home = common_vendor.resolveComponent("Home");
  (_component_Cart + _component_Details + _component_Home)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.s("height:" + $data.S_top + "px;"),
    b: common_assets._imports_0,
    c: common_vendor.s("height:" + $data.S_height + "px;"),
    d: $data.S_height + "px;",
    e: $data.S_height + "px;",
    f: $data.S_left + "px;",
    g: common_vendor.o((...args) => $options.seArch && $options.seArch(...args), "e4"),
    h: common_vendor.s("height:" + $data.Custom_height + "px;"),
    i: common_vendor.t($data.shop_infor.name),
    j: common_vendor.t($data.shop_infor.address),
    k: common_vendor.t($data.number_people),
    l: common_assets._imports_1,
    m: common_assets._imports_2,
    n: common_vendor.o(($event) => $options.my_order(), "45"),
    o: common_vendor.f($data.itemize, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.value),
        b: item.sele_quantity > 0
      }, item.sele_quantity > 0 ? {
        c: common_vendor.t(item.sele_quantity)
      } : {}, {
        d: index == $data.trigger ? 1 : "",
        e: common_vendor.o(($event) => $options.itemIze(index, item.cid), index),
        f: index
      });
    }),
    p: common_vendor.f($data.goods, (item, index, i0) => {
      return {
        a: common_vendor.t(item.category),
        b: common_vendor.f(item.good_query, (itemgood, good_index, i1) => {
          return common_vendor.e({
            a: itemgood.image[0].url,
            b: common_vendor.t(itemgood.name),
            c: common_vendor.t(itemgood.monthlysale),
            d: common_vendor.t(itemgood.unitprice),
            e: common_vendor.t(itemgood.unit),
            f: !itemgood.att_hide
          }, !itemgood.att_hide ? {
            g: common_assets._imports_1$1,
            h: common_vendor.o(($event) => $options.reduce(index, good_index, item.cid, itemgood, itemgood.specs[0].specs_id), good_index),
            i: common_vendor.t(itemgood.quantity),
            j: common_assets._imports_2$1,
            k: common_vendor.o(($event) => $options.plus(index, good_index, item.cid, itemgood, itemgood.specs[0].specs_id), good_index)
          } : {}, {
            l: itemgood.att_hide
          }, itemgood.att_hide ? common_vendor.e({
            m: itemgood.quantity > 0
          }, itemgood.quantity > 0 ? {
            n: common_vendor.t(itemgood.quantity)
          } : {}) : {}, {
            o: good_index,
            p: common_vendor.o(($event) => $options.popup_item(true, index, good_index, item.cid, itemgood), good_index)
          });
        }),
        c: item.cid,
        d: index
      };
    }),
    q: $data.scroll_into,
    r: common_vendor.o((...args) => $options.scroLl && $options.scroLl(...args), "e5"),
    s: common_vendor.s("top:" + $data.Comm_top + "px;"),
    t: common_assets._imports_5,
    v: $options.total_quantity > 0
  }, $options.total_quantity > 0 ? {
    w: common_vendor.t($options.total_quantity)
  } : {}, {
    x: $options.total_quantity > 0
  }, $options.total_quantity > 0 ? {
    y: common_vendor.t($options.total_quantity)
  } : {}, {
    z: $data.closed
  }, $data.closed ? {} : {
    A: common_vendor.n($options.total_quantity <= 0 ? "prevent_style_bu" : ""),
    B: common_vendor.o(($event) => $options.total_quantity <= 0 ? false : $options.placean_order(), "b6")
  }, {
    C: common_vendor.o(($event) => $options.total_quantity <= 0 ? false : $options.pop_Shopping(), "c9"),
    D: $data.Modelmes ? "68rpx" : "",
    E: $data.card
  }, $data.card ? {
    F: common_vendor.p({
      shopping_card: $data.shopping_card
    })
  } : {}, {
    G: $data.popupitem
  }, $data.popupitem ? {
    H: common_vendor.p({
      pro_details: $data.pro_details
    })
  } : {}, {
    I: $data.exist
  }, $data.exist ? {} : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-448d0260"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/home-page/page.js.map
