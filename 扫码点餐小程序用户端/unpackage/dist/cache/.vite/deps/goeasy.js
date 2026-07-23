import {
  __commonJS
} from "./chunk-TDUMLE5V.js";

// ../../../../扫码点餐小程序用户端/node_modules/goeasy/goeasy.min.js
var require_goeasy_min = __commonJS({
  "../../../../扫码点餐小程序用户端/node_modules/goeasy/goeasy.min.js"(exports, module) {
    !function(e, t) {
      "object" == typeof exports && "object" == typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define([], t) : "object" == typeof exports ? exports.GoEasy = t() : e.GoEasy = t();
    }(window, function() {
      return function(e) {
        var t = {};
        function n(o) {
          if (t[o])
            return t[o].exports;
          var r = t[o] = { i: o, l: false, exports: {} };
          return e[o].call(r.exports, r, r.exports, n), r.l = true, r.exports;
        }
        return n.m = e, n.c = t, n.d = function(e2, t2, o) {
          n.o(e2, t2) || Object.defineProperty(e2, t2, { enumerable: true, get: o });
        }, n.r = function(e2) {
          "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e2, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e2, "__esModule", { value: true });
        }, n.t = function(e2, t2) {
          if (1 & t2 && (e2 = n(e2)), 8 & t2)
            return e2;
          if (4 & t2 && "object" == typeof e2 && e2 && e2.__esModule)
            return e2;
          var o = /* @__PURE__ */ Object.create(null);
          if (n.r(o), Object.defineProperty(o, "default", { enumerable: true, value: e2 }), 2 & t2 && "string" != typeof e2)
            for (var r in e2)
              n.d(o, r, (function(t3) {
                return e2[t3];
              }).bind(null, r));
          return o;
        }, n.n = function(e2) {
          var t2 = e2 && e2.__esModule ? function() {
            return e2["default"];
          } : function() {
            return e2;
          };
          return n.d(t2, "a", t2), t2;
        }, n.o = function(e2, t2) {
          return Object.prototype.hasOwnProperty.call(e2, t2);
        }, n.p = "", n(n.s = 32);
      }([function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.noop = t.GoEasyDomainNumber = t.goEasyArray = t.UUID = t.calibrator = void 0;
        var o = n(35), r = n(61), i = n(65), s = n(36);
        t.calibrator = o.calibrator, t.UUID = r.UUID, t.goEasyArray = i.goEasyArray, t.GoEasyDomainNumber = s.GoEasyDomainNumber, t.noop = function() {
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t["default"] = { WRITE: "WRITE", READ: "READ", NONE: "NONE" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t["default"] = { "default": "default", text: "text", image: "image", video: "video", audio: "audio", emoji: "emoji", file: "file" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(0), s = n(1), a = (o = s) && o.__esModule ? o : { "default": o };
        var u = function() {
          function e2(t2) {
            var n2 = this;
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.uuid = null, this.name = "", this.params = null, this.success = null, this.fail = null, this.permission = a["default"].NONE, this.singleTimeout = 0, this.totalTimeout = 0, this.startTime = 0, this.complete = false, this.retried = 0, this.uuid = i.UUID.get(), this.name = t2.name, this.params = t2.params, this.permission = t2.permission, this.totalTimeout = t2.totalTimeout, this.singleTimeout = t2.singleTimeout, this.success = function(e3) {
              n2.complete || (n2.complete = true, t2.success(e3));
            }, this.fail = function(e3) {
              n2.complete || (n2.complete = true, t2.fail(e3));
            };
          }
          return r(e2, [{ key: "start", value: function() {
            this.startTime = Date.now();
          } }, { key: "isTimeout", value: function() {
            return this.startTime + this.totalTimeout < Date.now();
          } }]), e2;
        }();
        t["default"] = u;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t.SocketTimeout = { connect: 1500, reconnectionDelayMax: 3e3, commonQuerySingle: 2500, commonQueryTotal: 12e3, commonRequestSingle: 1700, commonRequestTotal: 12e3, commonInfiniteSingle: 1700, commonInfiniteTotal: 864e5 };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t.EmitType = { authorize: "authorize", manualDisconnect: "manualDisconnect", subscribe: "subscribe", unsubscribe: "unsubscribe", publish: "publish", ack: "ack", historyMessages: "historyMessages", hereNow: "hereNow", hereNowByUserIds: "hereNowByUserIds", imLastConversations: "imLastConversations", markPrivateMessageAsRead: "markPrivateMessageAsRead", markGroupMessageAsRead: "markGroupMessageAsRead", imGroupOnlineCount: "imGroupOnlineCount", imHereNow: "imHereNow", imGroupHereNow: "imGroupHereNow", publishIM: "publishIM", imHistory: "imHistory", subscribeUserPresence: "subscribeUserPresence", unsubscribeUserPresence: "unsubscribeUserPresence", subscribeGroupPresence: "subscribeGroupPresence", unsubscribeGroupPresence: "unsubscribeGroupPresence", removeConversation: "removeConversation", topConversation: "topConversation", imData: "imData", subscribeGroups: "subscribeGroups", unsubscribeGroup: "unsubscribeGroup" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.str = t.noop = t.GoEasyDomainNumber = t.goEasyArray = t.UUID = t.calibrator = void 0;
        var o = n(69), r = n(0);
        t.calibrator = r.calibrator, t.UUID = r.UUID, t.goEasyArray = r.goEasyArray, t.GoEasyDomainNumber = r.GoEasyDomainNumber, t.noop = r.noop, t.str = o.str;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.Conversion = t.ConversationType = t.Conversations = void 0;
        var o = n(38), r = n(23), i = n(107);
        t.Conversations = i.Conversations, t.ConversationType = r.ConversationType, t.Conversion = o.Conversion;
      }, function(e, t, n) {
        "use strict";
        e.exports = function() {
          return function() {
          };
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t["default"] = { DISCONNECTED: "disconnected", DISCONNECTING: "disconnecting", CONNECTING: "connecting", CONNECTED: "connected", RECONNECTING: "reconnecting", RECONNECTED: "reconnected", EXPIRED_RECONNECTED: "reconnected", CONNECT_FAILED: "connect_failed" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.ImEventType = t.eventCenter = void 0;
        var o = n(33), r = n(34);
        t.eventCenter = o.eventCenter, t.ImEventType = r.ImEventType;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.im = t.IM = void 0;
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(7), i = n(68), s = w(n(2)), a = w(n(80)), u = w(n(96)), c = w(n(43)), l = w(n(97)), f = w(n(98)), p = w(n(99)), d = w(n(100)), h = w(n(101)), y = w(n(102)), v = w(n(103)), b = w(n(104)), m = w(n(106)), g = n(33);
        function w(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var _ = t.IM = function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this._event = g.eventCenter, this._goEasyUploader = null, this._goEasySocket = null, this._dataCache = null, this._messageSender = null, this._history = null, this._conversations = null, this._iMReceiver = null, this._groupMessageReceive = null, this._groupPresenceSubscriber = null, this._groupOnlineCount = null, this._groupHereNow = null, this._privateMessageReceive = null, this._userPresenceSubscriber = null, this._userHereNow = null;
          }
          return o(e2, [{ key: "on", value: function(e3, t2) {
            this._event.on(e3, t2);
          } }, { key: "initialBeforeConnect", value: function(t2) {
            e2.userId = t2.id, e2.userData = t2.data, this._dataCache = new m["default"](this, t2), this._messageSender = new a["default"](this), this._history = new u["default"](this), this._goEasyUploader = new c["default"](this), this._userHereNow = new y["default"](this), this._groupHereNow = new v["default"](this), this._groupOnlineCount = new p["default"](this);
          } }, { key: "initialAfterConnect", value: function() {
            this._iMReceiver = new b["default"](this), this._conversations = new r.Conversations(this), this._groupPresenceSubscriber = new d["default"](this), this._groupMessageReceive = new l["default"](this), this._userPresenceSubscriber = new h["default"](this), this._privateMessageReceive = new f["default"](this);
          } }, { key: "initialGoEasySocket", value: function(e3) {
            this._goEasySocket = e3;
          } }, { key: "createTextMessage", value: function(e3) {
            return i.messageCreator.create(s["default"].text, e3);
          } }, { key: "createImageMessage", value: function(e3) {
            return i.messageCreator.create(s["default"].image, e3);
          } }, { key: "createFileMessage", value: function(e3) {
            return i.messageCreator.create(s["default"].file, e3);
          } }, { key: "createAudioMessage", value: function(e3) {
            return i.messageCreator.create(s["default"].audio, e3);
          } }, { key: "createVideoMessage", value: function(e3) {
            return i.messageCreator.create(s["default"].video, e3);
          } }, { key: "createCustomMessage", value: function(e3) {
            return i.messageCreator.create(e3.type, e3);
          } }, { key: "latestConversations", value: function() {
            return this._conversations ? this._conversations.latestConversations() : Promise.reject({ code: 500, content: "Please connect GoEasyIM first." });
          } }, { key: "groupMarkAsRead", value: function(e3, t2) {
            return this._conversations.groupMarkAsRead(e3, t2);
          } }, { key: "privateMarkAsRead", value: function(e3, t2) {
            return this._conversations.privateMarkAsRead(e3, t2);
          } }, { key: "removePrivateConversation", value: function(e3) {
            return this._conversations.removeConversation(e3, r.ConversationType.PRIVATE);
          } }, { key: "removeGroupConversation", value: function(e3) {
            return this._conversations.removeConversation(e3, r.ConversationType.GROUP);
          } }, { key: "topPrivateConversation", value: function(e3, t2) {
            return this._conversations.topConversation(e3, t2, r.ConversationType.PRIVATE);
          } }, { key: "topGroupConversation", value: function(e3, t2) {
            return this._conversations.topConversation(e3, t2, r.ConversationType.GROUP);
          } }, { key: "history", value: function(e3) {
            return this._history.history(e3);
          } }, { key: "upload", value: function(e3, t2, n2) {
            return this._goEasyUploader.upload(e3, t2, n2);
          } }, { key: "sendSystemMessage", value: function(e3, t2) {
            return this._messageSender.send(e3, t2, r.ConversationType.SYSTEM);
          } }, { key: "sendMessage", value: function(e3) {
            return this._messageSender.sendMessage(e3);
          } }, { key: "sendPrivateMessage", value: function(e3, t2) {
            return this._messageSender.send(e3, t2, r.ConversationType.PRIVATE);
          } }, { key: "subscribeUserPresence", value: function(e3) {
            return this._userPresenceSubscriber.presence(e3);
          } }, { key: "unsubscribeUserPresence", value: function(e3) {
            return this._userPresenceSubscriber.unPresence(e3);
          } }, { key: "hereNow", value: function(e3) {
            return this._userHereNow.hereNow(e3, r.ConversationType.PRIVATE);
          } }, { key: "sendGroupMessage", value: function(e3, t2) {
            return this._messageSender.send(e3, t2, r.ConversationType.GROUP);
          } }, { key: "subscribeGroup", value: function(e3) {
            return this._groupMessageReceive.subscribe(e3);
          } }, { key: "unsubscribeGroup", value: function(e3) {
            return this._groupMessageReceive.unsubscribe(e3);
          } }, { key: "subscribeGroupPresence", value: function(e3) {
            return this._groupPresenceSubscriber.presence(e3);
          } }, { key: "unsubscribeGroupPresence", value: function(e3) {
            return this._groupPresenceSubscriber.unPresence(e3);
          } }, { key: "groupHereNow", value: function(e3) {
            return this._groupHereNow.hereNow(e3);
          } }, { key: "groupOnlineCount", value: function(e3) {
            return this._groupOnlineCount.get(e3);
          } }]), e2;
        }();
        _.version = null, _.userId = void 0, _.userData = null;
        var E = new _();
        t.im = E;
      }, function(e, t, n) {
        function o(e2) {
          if (e2)
            return function(e3) {
              for (var t2 in o.prototype)
                e3[t2] = o.prototype[t2];
              return e3;
            }(e2);
        }
        e.exports = o, o.prototype.on = o.prototype.addEventListener = function(e2, t2) {
          return this._callbacks = this._callbacks || {}, (this._callbacks["$" + e2] = this._callbacks["$" + e2] || []).push(t2), this;
        }, o.prototype.once = function(e2, t2) {
          function n2() {
            this.off(e2, n2), t2.apply(this, arguments);
          }
          return n2.fn = t2, this.on(e2, n2), this;
        }, o.prototype.off = o.prototype.removeListener = o.prototype.removeAllListeners = o.prototype.removeEventListener = function(e2, t2) {
          if (this._callbacks = this._callbacks || {}, 0 == arguments.length)
            return this._callbacks = {}, this;
          var n2, o2 = this._callbacks["$" + e2];
          if (!o2)
            return this;
          if (1 == arguments.length)
            return delete this._callbacks["$" + e2], this;
          for (var r = 0; r < o2.length; r++)
            if ((n2 = o2[r]) === t2 || n2.fn === t2) {
              o2.splice(r, 1);
              break;
            }
          return this;
        }, o.prototype.emit = function(e2) {
          this._callbacks = this._callbacks || {};
          var t2 = [].slice.call(arguments, 1), n2 = this._callbacks["$" + e2];
          if (n2)
            for (var o2 = 0, r = (n2 = n2.slice(0)).length; o2 < r; ++o2)
              n2[o2].apply(this, t2);
          return this;
        }, o.prototype.listeners = function(e2) {
          return this._callbacks = this._callbacks || {}, this._callbacks["$" + e2] || [];
        }, o.prototype.hasListeners = function(e2) {
          return !!this.listeners(e2).length;
        };
      }, function(e, t, n) {
        "use strict";
        var o = n(116), r = n(52), i = n(120), s = n(121);
        "undefined" != typeof navigator && /Android/i.test(navigator.userAgent), "undefined" != typeof navigator && /PhantomJS/i.test(navigator.userAgent);
        t.protocol = 3;
        var a = t.packets = { open: 0, close: 1, ping: 2, pong: 3, message: 4, upgrade: 5, noop: 6 }, u = o(a), c = { type: "error", data: "parser error" }, l = n(122);
        t.encodePacket = function(e2, t2, n2, o2) {
          "function" == typeof t2 && (o2 = t2, t2 = false), "function" == typeof n2 && (o2 = n2, n2 = null);
          e2.data === void 0 ? void 0 : e2.data.buffer || e2.data;
          var r2 = a[e2.type];
          return void 0 !== e2.data && (r2 += n2 ? s.encode(String(e2.data), { strict: false }) : String(e2.data)), o2("" + r2);
        }, t.decodePacket = function(e2, t2, n2) {
          if (e2 === void 0)
            return c;
          if ("string" == typeof e2) {
            if (n2 && false === (e2 = function(e3) {
              try {
                e3 = s.decode(e3, { strict: false });
              } catch (t3) {
                return false;
              }
              return e3;
            }(e2)))
              return c;
            var o2 = e2.charAt(0);
            return Number(o2) == o2 && u[o2] ? e2.length > 1 ? { type: u[o2], data: e2.substring(1) } : { type: u[o2] } : c;
          }
          o2 = new Uint8Array(e2)[0];
          var r2 = sliceBuffer(e2, 1);
          return l && "blob" === t2 && (r2 = new l([r2])), { type: u[o2], data: r2 };
        }, t.encodePayload = function(e2, n2, o2) {
          "function" == typeof n2 && (o2 = n2, n2 = null);
          var s2 = r(e2);
          if (!e2.length)
            return o2("0:");
          !function(e3, t2, n3) {
            for (var o3 = new Array(e3.length), r2 = i(e3.length, n3), s3 = function(e4, n4, r3) {
              t2(n4, function(t3, n5) {
                o3[e4] = n5, r3(t3, o3);
              });
            }, a2 = 0; a2 < e3.length; a2++)
              s3(a2, e3[a2], r2);
          }(e2, function(e3, o3) {
            t.encodePacket(e3, !!s2 && n2, true, function(e4) {
              o3(null, function(e5) {
                return e5.length + ":" + e5;
              }(e4));
            });
          }, function(e3, t2) {
            return o2(t2.join(""));
          });
        }, t.decodePayload = function(e2, n2, o2) {
          var r2;
          if ("function" == typeof n2 && (o2 = n2, n2 = null), "" === e2)
            return o2(c, 0, 1);
          for (var i2, s2, a2 = "", u2 = 0, l2 = e2.length; u2 < l2; u2++) {
            var f = e2.charAt(u2);
            if (":" === f) {
              if ("" === a2 || a2 != (i2 = Number(a2)))
                return o2(c, 0, 1);
              if (a2 != (s2 = e2.substr(u2 + 1, i2)).length)
                return o2(c, 0, 1);
              if (s2.length) {
                if (r2 = t.decodePacket(s2, n2, true), c.type === r2.type && c.data === r2.data)
                  return o2(c, 0, 1);
                if (false === o2(r2, u2 + i2, l2))
                  return;
              }
              u2 += i2, a2 = "";
            } else
              a2 += f;
          }
          return "" !== a2 ? o2(c, 0, 1) : void 0;
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(11), i = n(0), s = (u(n(2)), u(n(19))), a = n(7);
        function u(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var c = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.type = "", this.to = { type: null, id: null, data: null }, this.timestamp = Date.now(), this.senderId = null, this.payload = null, this.messageId = i.UUID.get(), this.status = s["default"]["new"], this.validate(t2), this.setSenderId(), this.setType(t2), this.setNotification(t2), this.setPayload(t2), this.setTo(t2), this.setData();
          }
          return o(e2, [{ key: "validate", value: function(e3) {
            if (!i.calibrator.isObject(e3))
              throw Error("it is an empty message.");
          } }, { key: "setType", value: function(e3) {
            throw Error("Abstract method");
          } }, { key: "setNotification", value: function(e3) {
            if (e3.notification) {
              if (!i.calibrator.isObject(e3.notification))
                throw Error("notification require an object.");
              if (i.calibrator.isEmpty(e3.notification.title))
                throw Error("notification's title is empty.");
              if (i.calibrator.isEmpty(e3.notification.body))
                throw Error("notification's body is empty.");
              if (e3.notification.title.length > 32)
                throw Error("notification's title over max length 32");
              if (e3.notification.body.length > 50)
                throw Error("notification's body over max length 50");
              this.notification = e3.notification;
            }
          } }, { key: "setPayload", value: function(e3) {
            this.payload = /* @__PURE__ */ Object.create(null);
          } }, { key: "setSenderId", value: function() {
            if (!r.IM.userId)
              throw Error("please call connect() first.");
            this.senderId = r.IM.userId;
          } }, { key: "setTo", value: function(e3) {
            this.to = e3.to;
          } }, { key: "setData", value: function() {
            this.to && this.to.type == a.ConversationType.GROUP && (this.senderData = r.IM.userData);
          } }]), e2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        (function(e2) {
          var n2, o = this && this.__values || function(e3) {
            var t2 = "function" == typeof Symbol && Symbol.iterator, n3 = t2 && e3[t2], o2 = 0;
            if (n3)
              return n3.call(e3);
            if (e3 && "number" == typeof e3.length)
              return { next: function() {
                return e3 && o2 >= e3.length && (e3 = void 0), { value: e3 && e3[o2++], done: !e3 };
              } };
            throw new TypeError(t2 ? "Object is not iterable." : "Symbol.iterator is not defined.");
          };
          t.__esModule = true, t.FrameworkDetector = t.Framework = void 0, function(e3) {
            e3.UNIAPP = "UNIAPP", e3.REACT_NATIVE = "REACT_NATIVE", e3.TARO = "TARO", e3.IONIC = "IONIC", e3.NATIVE_APPLET_WX = "NATIVE_APPLET_WX", e3.NATIVE_APPLET_ALIPAY = "NATIVE_APPLET_ALIPAY", e3.UNKNOWN = "UNKNOWN";
          }(n2 = t.Framework || (t.Framework = {}));
          var r = function() {
            function t2() {
              var e3, t3, r2;
              this.framework = null, this.methods = ((e3 = {})[n2.UNIAPP] = this.isUniApp, e3[n2.REACT_NATIVE] = this.isReactNative, e3[n2.NATIVE_APPLET_WX] = this.isWXApplet, e3);
              var i = this.methods, s = Object.keys(i);
              try {
                for (var a = o(s), u = a.next(); !u.done; u = a.next()) {
                  var c = u.value;
                  if ((0, i[c])()) {
                    this.framework = c;
                    break;
                  }
                }
              } catch (l) {
                t3 = { error: l };
              } finally {
                try {
                  u && !u.done && (r2 = a["return"]) && r2.call(a);
                } finally {
                  if (t3)
                    throw t3.error;
                }
              }
              this.framework = this.framework || n2.UNKNOWN, this.framework;
            }
            return t2.currentFramework = function() {
              return this.instance.framework;
            }, t2.prototype.isUniApp = function() {
              return "object" == typeof uni && !!uni.getSystemInfoSync;
            }, t2.prototype.isReactNative = function() {
              return void 0 !== e2 && e2.__fbGenNativeModule;
            }, t2.prototype.isTaro = function() {
              return false;
            }, t2.prototype.isWXApplet = function() {
              return "undefined" != typeof wx && wx.getLocation && "undefined" == typeof uni;
            }, t2.instance = new t2(), t2;
          }();
          t.FrameworkDetector = r;
        }).call(this, n(25));
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(0), s = n(7), a = n(19), u = (o = a) && o.__esModule ? o : { "default": o };
        var c = function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2);
          }
          return r(e2, null, [{ key: "assemble", value: function(e3) {
            if (!i.calibrator.isDef(e3))
              return null;
            try {
              var t2 = /* @__PURE__ */ Object.create(null);
              return t2.type = e3.mt, t2.timestamp = e3.ts, t2.senderId = e3.s, t2.payload = JSON.parse(e3.p), t2.messageId = e3.i, t2.status = u["default"].success, e3.t == s.ConversationType.GROUP ? (t2.groupId = e3.r, t2.senderData = e3.d ? JSON.parse(e3.d) : {}) : t2.receiverId = e3.r, t2;
            } catch (n2) {
              throw Error(n2);
            }
          } }]), e2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t["default"] = { message: "message", imMessage: "imMessage", userPresence: "userPresence", groupPresence: "groupPresence" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = function l(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : l(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, s = n(24), a = (o = s) && o.__esModule ? o : { "default": o }, u = n(6);
        var c = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, a["default"]), r(t2, [{ key: "validate", value: function(e3) {
            if (i(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3), !u.calibrator.isDef(e3.file))
              throw Error("file is empty.");
          } }, { key: "setPayload", value: function(e3) {
            i(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3);
          } }]), t2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t["default"] = { "new": "new", sending: "sending", success: "success", fail: "fail" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = function l(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : l(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, s = n(6), a = n(24), u = (o = a) && o.__esModule ? o : { "default": o };
        var c = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, u["default"]), r(t2, [{ key: "validate", value: function(e3) {
            if (i(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3), !s.calibrator.isDef(e3.file))
              throw Error("file is empty.");
          } }, { key: "setPayload", value: function(e3) {
            i(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3);
          } }]), t2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = function c(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : c(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, s = n(24), a = (o = s) && o.__esModule ? o : { "default": o };
        var u = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, a["default"]), r(t2, [{ key: "validate", value: function(e3) {
            if (i(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3), !(e3.file instanceof File))
              throw Error("wrong file type.");
            if (0 == e3.file.size)
              throw Error("File size is 0.");
            if (e3.file.size > 31457280)
              throw Error("message-length limit 30mib");
          } }, { key: "setPayload", value: function(e3) {
            i(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3), this.payload.contentType = e3.file.type, this.payload.name = e3.file.name, this.payload.size = e3.file.size;
            var n2 = (window.URL || window.webkitURL).createObjectURL(e3.file);
            this.payload.url = n2;
          } }]), t2;
        }();
        t["default"] = u;
      }, function(e, t) {
        t.encode = function(e2) {
          var t2 = "";
          for (var n in e2)
            e2.hasOwnProperty(n) && (t2.length && (t2 += "&"), t2 += encodeURIComponent(n) + "=" + encodeURIComponent(e2[n]));
          return t2;
        }, t.decode = function(e2) {
          for (var t2 = {}, n = e2.split("&"), o = 0, r = n.length; o < r; o++) {
            var i = n[o].split("=");
            t2[decodeURIComponent(i[0])] = decodeURIComponent(i[1]);
          }
          return t2;
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t.ConversationType = { GROUP: "group", PRIVATE: "private" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = function c(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : c(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, i = a(n(14)), s = a(n(2));
        function a(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var u = function(e2) {
          function t2(e3) {
            !function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2);
            var n2 = function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
            return n2.file = null, n2.onProgress = null, n2.setFile(e3.file), n2.setOnProgress(e3.onProgress), n2;
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, i["default"]), o(t2, [{ key: "validate", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3);
          } }, { key: "setPayload", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3), this.payload.size = "", this.payload.contentType = "", this.payload.name = "", this.payload.url = "";
          } }, { key: "setType", value: function(e3) {
            this.type = s["default"].file;
          } }, { key: "setFile", value: function(e3) {
            this.file = e3;
          } }, { key: "setOnProgress", value: function(e3) {
            this.onProgress = e3;
          } }]), t2;
        }();
        t["default"] = u;
      }, function(e, t) {
        var n;
        n = /* @__PURE__ */ function() {
          return this;
        }();
        try {
          n = n || new Function("return this")();
        } catch (o) {
          "object" == typeof window && (n = window);
        }
        e.exports = n;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }();
        var r = function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2);
          }
          return o(e2, [{ key: "upload", value: function(e3) {
            throw Error("Not implementation yet.");
          } }]), e2;
        }();
        t["default"] = r;
      }, function(e, t, n) {
        "use strict";
        t.__esModule = true, t.GoEasyEventCenter = void 0;
        var o = n(105), r = function() {
          function e2() {
          }
          return e2.on = function(t2, n2) {
            e2.eventDriver.on(t2, n2);
          }, e2.fire = function(t2, n2) {
            e2.eventDriver.fire(t2, n2);
          }, e2.eventDriver = new o.EmitterEventDriver(), e2;
        }();
        t.GoEasyEventCenter = r;
      }, function(e, t, n) {
        "use strict";
        n(8)("socket.io-parser");
        var o = n(12), r = n(49);
        function i() {
        }
        t.protocol = 4, t.types = ["CONNECT", "DISCONNECT", "EVENT", "ACK", "ERROR", "BINARY_EVENT", "BINARY_ACK"], t.CONNECT = 0, t.DISCONNECT = 1, t.EVENT = 2, t.ACK = 3, t.ERROR = 4, t.BINARY_EVENT = 5, t.BINARY_ACK = 6, t.Encoder = i, t.Decoder = a;
        var s = t.ERROR + '"encode error"';
        function a() {
          this.reconstructor = null;
        }
        function u(e2) {
          this.reconPack = e2, this.buffers = [];
        }
        function c(e2) {
          return { type: t.ERROR, data: "parser error: " + e2 };
        }
        i.prototype.encode = function(e2, n2) {
          n2([function(e3) {
            var n3 = "" + e3.type;
            t.BINARY_EVENT !== e3.type && t.BINARY_ACK !== e3.type || (n3 += e3.attachments + "-");
            e3.nsp && "/" !== e3.nsp && (n3 += e3.nsp + ",");
            null != e3.id && (n3 += e3.id);
            if (null != e3.data) {
              var o2 = function(e4) {
                try {
                  return JSON.stringify(e4);
                } catch (t2) {
                  return false;
                }
              }(e3.data);
              if (false === o2)
                return s;
              n3 += o2;
            }
            return n3;
          }(e2)]);
        }, o(a.prototype), a.prototype.add = function(e2) {
          var n2;
          if ("string" != typeof e2)
            throw new Error("Unknown type: " + e2);
          n2 = function(e3) {
            var n3 = 0, o2 = { type: Number(e3.charAt(0)) };
            if (null == t.types[o2.type])
              return c("unknown packet type " + o2.type);
            if (t.BINARY_EVENT === o2.type || t.BINARY_ACK === o2.type) {
              for (var i2 = ""; "-" !== e3.charAt(++n3) && (i2 += e3.charAt(n3), n3 != e3.length); )
                ;
              if (i2 != Number(i2) || "-" !== e3.charAt(n3))
                throw new Error("Illegal attachments");
              o2.attachments = Number(i2);
            }
            if ("/" === e3.charAt(n3 + 1))
              for (o2.nsp = ""; ++n3; ) {
                var s2 = e3.charAt(n3);
                if ("," === s2)
                  break;
                if (o2.nsp += s2, n3 === e3.length)
                  break;
              }
            else
              o2.nsp = "/";
            var a2 = e3.charAt(n3 + 1);
            if ("" !== a2 && Number(a2) == a2) {
              for (o2.id = ""; ++n3; ) {
                var s2 = e3.charAt(n3);
                if (null == s2 || Number(s2) != s2) {
                  --n3;
                  break;
                }
                if (o2.id += e3.charAt(n3), n3 === e3.length)
                  break;
              }
              o2.id = Number(o2.id);
            }
            if (e3.charAt(++n3)) {
              var u2 = function(e4) {
                try {
                  return JSON.parse(e4);
                } catch (t2) {
                  return false;
                }
              }(e3.substr(n3)), l = false !== u2 && (o2.type === t.ERROR || r(u2));
              if (!l)
                return c("invalid payload");
              o2.data = u2;
            }
            return o2;
          }(e2), this.emit("decoded", n2);
        }, a.prototype.destroy = function() {
          this.reconstructor && this.reconstructor.finishedReconstruction();
        }, u.prototype.takeBinaryData = function(e2) {
          if (this.buffers.push(e2), this.buffers.length === this.reconPack.attachments) {
            var t2 = binary.reconstructPacket(this.reconPack, this.buffers);
            return this.finishedReconstruction(), t2;
          }
          return null;
        }, u.prototype.finishedReconstruction = function() {
          this.reconPack = null, this.buffers = [];
        };
      }, function(e, t, n) {
        "use strict";
        var o = n(13), r = n(12);
        function i(e2) {
          this.path = e2.path, this.hostname = e2.hostname, this.port = e2.port, this.secure = e2.secure, this.query = e2.query, this.timestampParam = e2.timestampParam, this.timestampRequests = e2.timestampRequests, this.readyState = "", this.agent = e2.agent || false, this.socket = e2.socket, this.enablesXDR = e2.enablesXDR, this.pfx = e2.pfx, this.key = e2.key, this.passphrase = e2.passphrase, this.cert = e2.cert, this.ca = e2.ca, this.ciphers = e2.ciphers, this.rejectUnauthorized = e2.rejectUnauthorized, this.forceNode = e2.forceNode, this.isReactNative = e2.isReactNative, this.extraHeaders = e2.extraHeaders, this.localAddress = e2.localAddress;
        }
        e.exports = i, r(i.prototype), i.prototype.onError = function(e2, t2) {
          var n2 = new Error(e2);
          return n2.type = "TransportError", n2.description = t2, this.emit("error", n2), this;
        }, i.prototype.open = function() {
          return "closed" !== this.readyState && "" !== this.readyState || (this.readyState = "opening", this.doOpen()), this;
        }, i.prototype.close = function() {
          return "opening" !== this.readyState && "open" !== this.readyState || (this.doClose(), this.onClose()), this;
        }, i.prototype.send = function(e2) {
          if ("open" !== this.readyState)
            throw new Error("Transport not open");
          this.write(e2);
        }, i.prototype.onOpen = function() {
          this.readyState = "open", this.writable = true, this.emit("open");
        }, i.prototype.onData = function(e2) {
          var t2 = o.decodePacket(e2, this.socket.binaryType);
          this.onPacket(t2);
        }, i.prototype.onPacket = function(e2) {
          this.emit("packet", e2);
        }, i.prototype.onClose = function() {
          this.readyState = "closed", this.emit("close");
        };
      }, function(e, t) {
        e.exports = function(e2, t2) {
          var n = function() {
          };
          n.prototype = t2.prototype, e2.prototype = new n(), e2.prototype.constructor = e2;
        };
      }, function(e, t, n) {
        "use strict";
        var o, r = this && this.__values || function(e2) {
          var t2 = "function" == typeof Symbol && Symbol.iterator, n2 = t2 && e2[t2], o2 = 0;
          if (n2)
            return n2.call(e2);
          if (e2 && "number" == typeof e2.length)
            return { next: function() {
              return e2 && o2 >= e2.length && (e2 = void 0), { value: e2 && e2[o2++], done: !e2 };
            } };
          throw new TypeError(t2 ? "Object is not iterable." : "Symbol.iterator is not defined.");
        };
        t.__esModule = true, t.PlatformDetector = t.Platform = void 0, function(e2) {
          e2.BROWSER = "BROWSER", e2.UNKNOWN = "UNKNOWN", e2.APP_IOS = "APP_IOS", e2.APP_ANDROID = "APP_ANDROID", e2.APPLET_WX = "APPLET_WX", e2.APPLET_ALIPAY = "APPLET_ALIPAY", e2.APPLET_BYTEDANCE = "APPLET_BYTEDANCE";
        }(o = t.Platform || (t.Platform = {}));
        var i = function() {
          function e2() {
            var e3, t2, n2;
            this.platform = null, this.methods = ((e3 = {})[o.BROWSER] = this.isBrowser, e3[o.APP_IOS] = this.isAppiOS, e3[o.APP_ANDROID] = this.isAppAndroid, e3[o.APPLET_WX] = this.isWXApplet, e3);
            var i2 = this.methods, s = Object.keys(i2);
            try {
              for (var a = r(s), u = a.next(); !u.done; u = a.next()) {
                var c = u.value;
                if ((0, i2[c])()) {
                  this.platform = c;
                  break;
                }
              }
            } catch (l) {
              t2 = { error: l };
            } finally {
              try {
                u && !u.done && (n2 = a["return"]) && n2.call(a);
              } finally {
                if (t2)
                  throw t2.error;
              }
            }
            this.platform = this.platform || o.UNKNOWN, this.platform;
          }
          return e2.currentPlatform = function() {
            return e2.instance.platform;
          }, e2.prototype.isBrowser = function() {
            return "undefined" != typeof navigator && "undefined" != typeof document && !!document.getElementById;
          }, e2.prototype.isAppiOS = function() {
            return "object" == typeof uni && !!uni.getSystemInfoSync && "ios" === uni.getSystemInfoSync().platform;
          }, e2.prototype.isAppAndroid = function() {
            return "object" == typeof uni && !!uni.getSystemInfoSync && "android" === uni.getSystemInfoSync().platform;
          }, e2.prototype.isWXApplet = function() {
            return "object" == typeof wx && !!wx.getSystemInfoSync && "undefined" == typeof WebSocket && "undefined" == typeof XMLHttpRequest;
          }, e2.prototype.isAlipayApplet = function() {
            return false;
          }, e2.prototype.isBytedanceApplet = function() {
            return false;
          }, e2.prototype.isQQApplet = function() {
            return false;
          }, e2.prototype.isBaiduApplet = function() {
            return false;
          }, e2.instance = new e2(), e2;
        }();
        t.PlatformDetector = i;
      }, function(e, t, n) {
        "use strict";
        t.__esModule = true, t.GoEasyIM = t.PubSub = t.MessageStatus = void 0;
        var o = n(10), r = n(7), i = n(9), s = n(108), a = n(0), u = n(133), c = n(11), l = n(134), f = n(135), p = n(136), d = n(137), h = n(139), y = n(141);
        !function(e2) {
          e2["new"] = "new", e2.sending = "sending", e2.success = "success", e2.fail = "fail";
        }(t.MessageStatus || (t.MessageStatus = {}));
        var v = function() {
          function e2(e3) {
            this.options = null, this.goEasySocket = null, this.publisher = null, this.subscriber = null, this.presence = null, this.histories = null, this.hereNows = null, this.neverConnect = true, this.options = e3;
          }
          return e2.prototype.initialGoEasySocket = function(e3) {
            this.goEasySocket = e3, this.subscriber.initialGoEasySocket(), this.presence.initialGoEasySocket();
          }, e2.prototype.initialBeforeConnect = function() {
            this.neverConnect = false, this.publisher = new p["default"](this), this.subscriber = new d["default"](this), this.histories = new l["default"](this), this.presence = new h["default"](this), this.hereNows = new f["default"](this);
          }, e2.prototype.validateOptions = function() {
            var e3 = this.options;
            if (!e3.modules || !e3.modules.includes(u.ModuleType.PUBSUB))
              throw Error("Invalid options: module '" + u.ModuleType.PUBSUB + "' is not enabled");
          }, e2.prototype.publish = function(e3) {
            this.validateOptions(), this.publisher.publish(e3);
          }, e2.prototype.subscribe = function(e3) {
            this.validateOptions(), this.subscriber.subscribe(e3);
          }, e2.prototype.unsubscribe = function(e3) {
            this.validateOptions(), this.subscriber.unsubscribe(e3);
          }, e2.prototype.subscribePresence = function(e3) {
            this.validateOptions(), this.presence.subscribePresence(e3);
          }, e2.prototype.unsubscribePresence = function(e3) {
            this.validateOptions(), this.presence.unsubscribePresence(e3);
          }, e2.prototype.history = function(e3) {
            this.validateOptions(), this.histories.get(e3);
          }, e2.prototype.hereNow = function(e3) {
            this.validateOptions(), this.hereNows.byChannel(e3);
          }, e2.prototype.hereNowByUserIds = function(e3) {
            this.validateOptions(), this.hereNows.byUserId(e3);
          }, e2.instance = null, e2;
        }();
        t.PubSub = v;
        var b = function() {
          function e2(e3) {
            this.options = e3;
          }
          return e2.prototype.initialBeforeConnect = function(e3) {
            c.im.initialBeforeConnect(e3);
          }, e2.prototype.initialAfterConnect = function() {
            c.im.initialAfterConnect();
          }, e2.prototype.initialGoEasySocket = function(e3) {
            c.im.initialGoEasySocket(e3);
          }, e2.prototype.validateOptions = function() {
            var e3 = this.options;
            if (!e3.modules || !e3.modules.includes(u.ModuleType.IM))
              throw Error("Invalid options: module '" + u.ModuleType.IM + "' is not enabled");
          }, e2.prototype.validateMessageToData = function(e3) {
            if (!a.calibrator.isObject(e3.to))
              throw { code: 400, content: "TypeError: to requires an object." };
            if (!a.calibrator.isObject(e3.to.data))
              throw { code: 400, content: "TypeError: to.data requires an object." };
          }, e2.prototype.on = function(e3, t2) {
            this.validateOptions(), c.im.on(e3, t2);
          }, e2.prototype.createTextMessage = function(e3) {
            if (this.validateOptions(), this.validateMessageToData(e3), !a.calibrator.isString(e3.text))
              throw { code: 400, content: "TypeError: text requires string." };
            return c.im.createTextMessage(e3);
          }, e2.prototype.createImageMessage = function(e3) {
            return this.validateOptions(), this.validateMessageToData(e3), c.im.createImageMessage(e3);
          }, e2.prototype.createFileMessage = function(e3) {
            return this.validateOptions(), this.validateMessageToData(e3), c.im.createFileMessage(e3);
          }, e2.prototype.createAudioMessage = function(e3) {
            return this.validateOptions(), this.validateMessageToData(e3), c.im.createAudioMessage(e3);
          }, e2.prototype.createVideoMessage = function(e3) {
            return this.validateOptions(), this.validateMessageToData(e3), c.im.createVideoMessage(e3);
          }, e2.prototype.createCustomMessage = function(e3) {
            if (this.validateOptions(), this.validateMessageToData(e3), !a.calibrator.isObject(e3.payload))
              throw { code: 400, content: "TypeError: payload requires an object." };
            return c.im.createCustomMessage(e3);
          }, e2.prototype.latestConversations = function(e3) {
            this.validateOptions(), c.im.latestConversations().then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.removePrivateConversation = function(e3) {
            this.validateOptions(), c.im.removePrivateConversation(e3.userId).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess();
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.removeGroupConversation = function(e3) {
            this.validateOptions(), c.im.removeGroupConversation(e3.groupId).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess();
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.history = function(e3) {
            this.validateOptions();
            var t2 = Object.assign(e3, { friendId: e3.userId });
            c.im.history(t2).then(function(t3) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t3);
            })["catch"](function(t3) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t3);
            });
          }, e2.prototype.upload = function(e3) {
            this.validateOptions(), c.im.upload(e3.file, e3.name, e3.onProgress).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.sendMessage = function(e3) {
            this.validateOptions(), c.im.sendMessage(e3.message).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.markGroupMessageAsRead = function(e3) {
            this.validateOptions(), c.im.groupMarkAsRead(e3.groupId, e3.timestamp).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.markPrivateMessageAsRead = function(e3) {
            this.validateOptions(), c.im.privateMarkAsRead(e3.userId, e3.timestamp).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.topPrivateConversation = function(e3) {
            this.validateOptions(), c.im.topPrivateConversation(e3.userId, e3.top).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess();
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.topGroupConversation = function(e3) {
            this.validateOptions(), c.im.topGroupConversation(e3.groupId, e3.top).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess();
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.subscribeUserPresence = function(e3) {
            this.validateOptions(), c.im.subscribeUserPresence(e3.userIds).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.unsubscribeUserPresence = function(e3) {
            this.validateOptions(), c.im.unsubscribeUserPresence(e3.userId).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.hereNow = function(e3) {
            this.validateOptions(), c.im.hereNow(e3).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.subscribeGroup = function(e3) {
            this.validateOptions(), c.im.subscribeGroup(e3.groupIds).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.unsubscribeGroup = function(e3) {
            this.validateOptions(), c.im.unsubscribeGroup(e3.groupId).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.subscribeGroupPresence = function(e3) {
            this.validateOptions(), c.im.subscribeGroupPresence(e3.groupIds).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.unsubscribeGroupPresence = function(e3) {
            this.validateOptions(), c.im.unsubscribeGroupPresence(e3.groupId).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.groupHereNow = function(e3) {
            this.validateOptions(), c.im.groupHereNow(e3.groupId).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.groupOnlineCount = function(e3) {
            this.validateOptions(), c.im.groupOnlineCount(e3.groupId).then(function(t2) {
              a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess(t2);
            })["catch"](function(t2) {
              a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2;
        }();
        t.GoEasyIM = b;
        var m = function() {
          function e2(t2) {
            if (this.im = null, this.pubsub = null, this.goEasySocket = null, this.notification = null, null !== e2.instance && e2.instance.getConnectionStatus() !== i["default"].DISCONNECTED)
              return e2.instance;
            this.validateOptions(t2), this.options = t2, this.pubsub = new v(this.options), this.im = new b(this.options), this.notification = new y.GoEasyNotification(this.options.allowNotification);
          }
          return e2.getInstance = function(t2) {
            return null === e2.instance && (e2.instance = new e2(t2)), e2.instance;
          }, e2.prototype.connect = function(e3) {
            this.getConnectionStatus() !== i["default"].DISCONNECTED && a.calibrator.isObject(e3) && a.calibrator.isFunction(e3.onFailed) ? e3.onFailed({ code: 408, content: "It is already connected, don't try again until disconnect() is called. " }) : (this.confirmUserId(e3), this.pubsub.initialBeforeConnect(), this.im.initialBeforeConnect({ id: e3.id, data: e3.data }), this.goEasySocket = new s["default"](this.options, e3), this.im.initialGoEasySocket(this.goEasySocket), this.goEasySocket.connect(this.notification), this.pubsub.initialGoEasySocket(this.goEasySocket), this.im.initialAfterConnect());
          }, e2.prototype.disconnect = function(e3) {
            this.goEasySocket.disconnect(e3).then(function() {
              a.calibrator.isObject(e3) && a.calibrator.isFunction(e3.onSuccess) && e3.onSuccess();
            })["catch"](function(t2) {
              a.calibrator.isObject(e3) && a.calibrator.isFunction(e3.onFailed) && e3.onFailed(t2);
            });
          }, e2.prototype.getConnectionStatus = function() {
            return this.goEasySocket ? this.goEasySocket.getStatus() : i["default"].DISCONNECTED;
          }, e2.prototype.validateOptions = function(e3) {
            var t2 = "";
            if (!a.calibrator.isObject(e3))
              throw t2 = "options is require an object.", Error(t2);
            if (!a.calibrator.isPrimitive(e3.appkey) || 0 == e3.appkey.length)
              throw t2 = "Invalid options:'host' is empty.", Error(t2);
            if (!a.calibrator.isPrimitive(e3.host) || 0 == e3.host.length)
              throw t2 = "Invalid options:'host' is empty.", Error(t2);
            if (!a.calibrator.isArray(e3.modules))
              throw t2 = "Invalid options: 'modules' must be nonempty array", Error(t2);
            var n2 = [u.ModuleType.IM, u.ModuleType.PUBSUB], o2 = e3.modules.map(function(e4) {
              var o3 = e4.toUpperCase();
              if (!n2.includes(o3))
                throw t2 = "Invalid options: module '" + e4 + "' is not support", Error(t2);
              return o3;
            });
            e3.modules = o2;
          }, e2.prototype.onClickNotification = function(e3) {
            this.notification.onClickNotification(e3);
          }, e2.prototype.confirmUserId = function(e3) {
            if (this.options.modules.includes(u.ModuleType.IM) && (a.calibrator.isEmpty(e3.id) || !a.calibrator.isStringOrNumber(e3.id)))
              throw { code: 400, content: "TypeError: id requires number or string." };
          }, e2.instance = null, e2.version = "2.1.11", e2.IM_EVENT = o.ImEventType, e2.IM_SCENE = r.ConversationType, e2;
        }();
        t["default"] = m;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.eventCenter = void 0;
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(34), i = n(0);
        var s = new (function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.subs = null, this.subs = /* @__PURE__ */ Object.create(null);
          }
          return o(e2, [{ key: "on", value: function(e3, t2) {
            if (!i.calibrator.isString(e3))
              throw Error("eventType require a string.");
            if (!i.calibrator.isDef(r.ImEventType[e3]))
              throw Error("event not found.");
            if (!i.calibrator.isFunction(t2))
              throw Error("event require a callback.");
            this.subs[e3] = t2;
          } }, { key: "notify", value: function(e3, t2) {
            var n2 = this.subs[e3];
            n2 && n2(t2);
          } }]), e2;
        }())();
        t.eventCenter = s;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t.ImEventType = { PRIVATE_MESSAGE_RECEIVED: "PRIVATE_MESSAGE_RECEIVED", GROUP_MESSAGE_RECEIVED: "GROUP_MESSAGE_RECEIVED", SYSTEM_MESSAGE_RECEIVED: "SYSTEM_MESSAGE_RECEIVED", CONVERSATIONS_UPDATED: "CONVERSATIONS_UPDATED", CONNECTED: "CONNECTED", CONNECTING: "CONNECTING", DISCONNECTED: "DISCONNECTED", USER_PRESENCE: "USER_PRESENCE", GROUP_PRESENCE: "GROUP_PRESENCE" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e2) {
          return typeof e2;
        } : function(e2) {
          return e2 && "function" == typeof Symbol && e2.constructor === Symbol && e2 !== Symbol.prototype ? "symbol" : typeof e2;
        }, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }();
        var i = new (function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2);
          }
          return r(e2, [{ key: "isUndef", value: function(e3) {
            return e3 === void 0 || null === e3;
          } }, { key: "isTrue", value: function(e3) {
            return true === e3;
          } }, { key: "isFalse", value: function(e3) {
            return false === e3;
          } }, { key: "isPrimitive", value: function(e3) {
            return "string" == typeof e3 || "number" == typeof e3 || "symbol" === (void 0 === e3 ? "undefined" : o(e3)) || "boolean" == typeof e3;
          } }, { key: "isDef", value: function(e3) {
            return e3 !== void 0 && null !== e3;
          } }, { key: "isObject", value: function(e3) {
            return null !== e3 && "object" === (void 0 === e3 ? "undefined" : o(e3));
          } }, { key: "isPlainObject", value: function(e3) {
            return "[object Object]" === Object.prototype.toString.call(e3);
          } }, { key: "isRegExp", value: function(e3) {
            return "[object RegExp]" === Object.prototype.toString.call(e3);
          } }, { key: "isValidArrayIndex", value: function(e3) {
            var t2 = parseFloat(String(e3));
            return t2 >= 0 && Math.floor(t2) === t2 && isFinite(e3);
          } }, { key: "isStringOrNumber", value: function(e3) {
            return "string" == typeof e3 || "number" == typeof e3;
          } }, { key: "isString", value: function(e3) {
            return "string" == typeof e3;
          } }, { key: "isNumber", value: function(e3) {
            return "number" == typeof e3;
          } }, { key: "isArray", value: function(e3) {
            return "[object Array]" == Object.prototype.toString.call(e3);
          } }, { key: "isEmpty", value: function(e3) {
            return this.isArray(e3) ? 0 == e3.length : this.isObject(e3) ? !this.isDef(e3) : !this.isNumber(e3) && (this.isString(e3) ? "" == e3.trim() : !this.isDef(e3));
          } }, { key: "isNative", value: function(e3) {
            return "function" == typeof e3 && /native code/.test(e3.toString());
          } }, { key: "isFunction", value: function(e3) {
            return "function" == typeof e3;
          } }]), e2;
        }())();
        t.calibrator = i;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.GoEasyDomainNumber = void 0;
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(66), s = (o = i) && o.__esModule ? o : { "default": o }, a = n(37);
        var u = function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2);
          }
          return r(e2, null, [{ key: "refreshNumber", value: function() {
            var t2 = e2.GOEASY_DOMAIN_NUMBER, n2 = a.LocalStorageDispatcher.localStorage(), o2 = Math.floor(Math.random() * (s["default"].maxNumber - 1) + 1);
            return null !== n2 && (o2 = parseInt(n2.get(t2)) || o2), o2 > 0 && o2 < s["default"].maxNumber ? o2 += 1 : o2 == s["default"].maxNumber && (o2 = 1), null !== n2 && n2.put(t2, o2), o2;
          } }]), e2;
        }();
        u.GOEASY_DOMAIN_NUMBER = "GOEASY_DOMAIN_NUMBER", t.GoEasyDomainNumber = u;
      }, function(e, t, n) {
        "use strict";
        var o = this && this.__values || function(e2) {
          var t2 = "function" == typeof Symbol && Symbol.iterator, n2 = t2 && e2[t2], o2 = 0;
          if (n2)
            return n2.call(e2);
          if (e2 && "number" == typeof e2.length)
            return { next: function() {
              return e2 && o2 >= e2.length && (e2 = void 0), { value: e2 && e2[o2++], done: !e2 };
            } };
          throw new TypeError(t2 ? "Object is not iterable." : "Symbol.iterator is not defined.");
        };
        t.__esModule = true, t.LocalStorageDispatcher = void 0;
        var r = n(67), i = function() {
          function e2() {
            this.domain = null;
            this.domain = "undefined" != typeof location && /^(?:[A-za-z0-9-]+\.)+[A-za-z]{2,4}(?:[\/\?#][\/=\?%\-&~`@[\]\':+!\.#\w]*)?$/.test(location.host) ? location.host.split(".").slice(-2).join(".") : null;
          }
          return e2.prototype.get = function(e3) {
            var t2 = r.Cookie.get(e3) || null;
            return JSON.parse(t2);
          }, e2.prototype.put = function(e3, t2) {
            var n2 = new Date(2030, 12, 31, 0, 0, 0, 0), o2 = this.domain;
            r.Cookie.set(e3, JSON.stringify(t2), n2, o2);
          }, e2.prototype.remove = function(e3) {
            var t2 = this.domain;
            r.Cookie.remove(e3, t2);
          }, e2.prototype.support = function() {
            return navigator && true === navigator.cookieEnabled;
          }, e2;
        }(), s = function() {
          function e2() {
          }
          return e2.prototype.get = function(e3) {
            var t2 = localStorage.getItem(e3);
            return JSON.parse(t2);
          }, e2.prototype.put = function(e3, t2) {
            var n2 = localStorage.setItem(e3, JSON.stringify(t2));
            JSON.stringify(n2);
          }, e2.prototype.remove = function(e3) {
            localStorage.removeItem(e3);
          }, e2.prototype.support = function() {
            return !("undefined" == typeof localStorage || !localStorage.setItem);
          }, e2;
        }(), a = function() {
          function e2() {
          }
          return e2.prototype.get = function(e3) {
            var t2 = uni.getStorageSync(e3) || null;
            return JSON.parse(t2);
          }, e2.prototype.put = function(e3, t2) {
            uni.setStorageSync(e3, JSON.stringify(t2));
          }, e2.prototype.remove = function(e3) {
            uni.removeStorageSync(e3);
          }, e2.prototype.support = function() {
            return !("object" != typeof uni || !uni.getStorageSync);
          }, e2;
        }(), u = function() {
          function e2() {
          }
          return e2.prototype.get = function(e3) {
            var t2 = wx.getStorageSync(e3) || null;
            return JSON.parse(t2);
          }, e2.prototype.put = function(e3, t2) {
            wx.setStorageSync(e3, JSON.stringify(t2));
          }, e2.prototype.remove = function(e3) {
            wx.removeStorageSync(e3);
          }, e2.prototype.support = function() {
            return !("object" != typeof wx || !wx.getStorageSync);
          }, e2;
        }(), c = (function() {
          function e2() {
          }
          e2.prototype.get = function(e3) {
            var t2 = my.getStorageSync(e3) || null;
            return JSON.parse(t2);
          }, e2.prototype.put = function(e3, t2) {
            my.setStorageSync(e3, JSON.stringify(t2));
          }, e2.prototype.remove = function(e3) {
            my.removeStorageSync(e3);
          }, e2.prototype.support = function() {
            return !("undefined" == typeof my || !my.getStorageSync);
          };
        }(), function() {
          function e2() {
          }
          e2.prototype.get = function(e3) {
            var t2 = qq.getStorageSync(e3) || null;
            return JSON.parse(t2);
          }, e2.prototype.put = function(e3, t2) {
            qq.setStorageSync(e3, JSON.stringify(t2));
          }, e2.prototype.remove = function(e3) {
            qq.removeStorageSync(e3);
          }, e2.prototype.support = function() {
            return !("undefined" == typeof qq || !qq.getStorageSync);
          };
        }(), function() {
          function e2() {
          }
          e2.prototype.get = function(e3) {
            var t2 = tt.getStorageSync(e3) || null;
            return JSON.parse(t2);
          }, e2.prototype.put = function(e3, t2) {
            tt.setStorageSync(e3, JSON.stringify(t2));
          }, e2.prototype.remove = function(e3) {
            tt.removeStorageSync(e3);
          }, e2.prototype.support = function() {
            return !("object" != typeof tt || !tt.getStorageSync);
          };
        }(), function() {
          function e2() {
          }
          e2.prototype.get = function(e3) {
            var t2 = swan.getStorageSync(e3) || null;
            return JSON.parse(t2);
          }, e2.prototype.put = function(e3, t2) {
            swan.setStorageSync(e3, JSON.stringify(t2));
          }, e2.prototype.remove = function(e3) {
            swan.removeStorageSync(e3);
          }, e2.prototype.support = function() {
            return !("undefined" == typeof swan || !swan.getStorageSync);
          };
        }(), function() {
          function e2() {
            this.api = e2.dispatch(), this.api;
          }
          e2.dispatch = function() {
            var e3 = new s(), t2 = new i();
            return e3.support() ? e3 : t2;
          }, e2.prototype.get = function(e3) {
            return this.api.get(e3);
          }, e2.prototype.put = function(e3, t2) {
            this.api.put(e3, t2);
          }, e2.prototype.remove = function(e3) {
            this.api.remove(e3);
          }, e2.prototype.support = function() {
            return "undefined" != typeof localStorage;
          };
        }(), function() {
          function e2() {
            this.supportedStorage = null;
            var t2 = e2.storages;
            t2.push(new a()), t2.push(new s()), t2.push(new u()), t2.push(new i()), this.dispatch(), this.supportedStorage;
          }
          return e2.localStorage = function() {
            return this.instance.supportedStorage;
          }, e2.prototype.dispatch = function() {
            var t2, n2;
            try {
              for (var r2 = o(e2.storages), i2 = r2.next(); !i2.done; i2 = r2.next()) {
                var s2 = i2.value;
                if (s2.support()) {
                  this.supportedStorage = s2;
                  break;
                }
              }
            } catch (a2) {
              t2 = { error: a2 };
            } finally {
              try {
                i2 && !i2.done && (n2 = r2["return"]) && n2.call(r2);
              } finally {
                if (t2)
                  throw t2.error;
              }
            }
          }, e2.storages = new Array(), e2.instance = new e2(), e2;
        }());
        t.LocalStorageDispatcher = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.Conversion = void 0;
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(23), s = n(11), a = n(16), u = (o = a) && o.__esModule ? o : { "default": o };
        t.Conversion = function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.type = "", this.lastMessage = null, this.unread = 0, this.top = false, this.data = null, this.lc = 0, this.lm = 0;
          }
          return r(e2, null, [{ key: "buildByInMessage", value: function(t2) {
            var n2 = new e2();
            return n2.data = {}, n2.type = t2.t, n2.lastMessage = u["default"].assemble(t2), n2.lc = n2.lastMessage.timestamp - 1, n2.lm = n2.lastMessage.timestamp, n2.unread = 0, t2.t == i.ConversationType.GROUP ? n2.groupId = t2.r : s.IM.userId == t2.r ? n2.userId = t2.s : n2.userId = t2.r, n2;
          } }, { key: "buildByOutMessage", value: function(t2, n2, o2, r2) {
            var s2 = new e2();
            return s2.type = n2, s2.lastMessage = t2, s2.lm = s2.lastMessage.timestamp, s2.lc = s2.lm, s2.unread = 0, n2 == i.ConversationType.GROUP ? (s2.groupId = o2, s2.lastMessage.groupId = o2) : (s2.userId = o2, s2.lastMessage.receiverId = o2), s2;
          } }, { key: "buildByConversation", value: function(t2, n2) {
            var o2 = new e2();
            o2.type = n2.t, n2.lmsg.t = n2.t, o2.lastMessage = u["default"].assemble(n2.lmsg), o2.unread = 0, o2.lc = n2.lcts, o2.lm = o2.lastMessage.timestamp, o2.top = n2.top || false;
            var r2 = n2.d ? JSON.parse(n2.d) : {};
            return o2.data = r2, n2.t == i.ConversationType.GROUP ? (o2.groupId = n2.g, t2.putGroupData(o2.groupId, r2)) : (o2.userId = n2.uid, t2.putUserData(o2.userId, r2), s.IM.userId == n2.lmsg.s ? o2.lastMessage.senderData = s.IM.userData : o2.lastMessage.senderData = r2), o2;
          } }]), e2;
        }();
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = a(n(14)), i = a(n(2)), s = n(0);
        function a(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var u = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, r["default"]), o(t2, [{ key: "validate", value: function(e3) {
            if (s.calibrator.isEmpty(e3.text) || "" == e3.text.trim())
              throw Error("text is empty");
          } }, { key: "setType", value: function(e3) {
            this.type = i["default"].text;
          } }, { key: "setPayload", value: function(e3) {
            (function n2(e4, t3, o2) {
              null === e4 && (e4 = Function.prototype);
              var r2 = Object.getOwnPropertyDescriptor(e4, t3);
              if (r2 === void 0) {
                var i2 = Object.getPrototypeOf(e4);
                return null === i2 ? void 0 : n2(i2, t3, o2);
              }
              if ("value" in r2)
                return r2.value;
              var s2 = r2.get;
              return s2 === void 0 ? void 0 : s2.call(o2);
            })(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3), this.payload.text = e3.text;
          } }]), t2;
        }();
        t["default"] = u;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }();
        var r = function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2);
          }
          return o(e2, [{ key: "build", value: function() {
            throw Error("Not implementation yet.");
          } }]), e2;
        }();
        t["default"] = r;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = u(n(42)), i = u(n(2)), s = u(n(43)), a = u(n(40));
        function u(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var c = function(e2) {
          function t2(e3) {
            !function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2);
            var n2 = function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this));
            return n2.im = null, n2.goEasyUploader = new s["default"](e3), n2;
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, a["default"]), o(t2, [{ key: "build", value: function(e3) {
            var t3 = this;
            return new Promise(function(n2, o2) {
              var i2 = new r["default"]();
              t3.upload(e3).then(function(t4) {
                var o3 = t4.content, r2 = o3 === void 0 ? {} : o3;
                (i2 = e3.payload).url = r2.url, i2.name = r2.newFileName, n2(i2);
              })["catch"](function(e4) {
                o2(e4);
              });
            });
          } }, { key: "upload", value: function(e3) {
            var t3 = e3.type == i["default"].video ? e3.payload.video.name : e3.payload.name;
            return this.goEasyUploader.upload(e3.file, t3, e3.onProgress, e3.type);
          } }]), t2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t["default"] = function o(e2) {
          !function(e3, t2) {
            if (!(e3 instanceof t2))
              throw new TypeError("Cannot call a class as a function");
          }(this, o);
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(86), s = n(90), a = (o = s) && o.__esModule ? o : { "default": o };
        var u = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.requestBuilder = null, this.fileUploader = i.fileUploader, this.requestBuilder = new a["default"](t2);
          }
          return r(e2, [{ key: "upload", value: function(e3, t2, n2, o2) {
            var r2 = this;
            return new Promise(function(i2, s2) {
              r2.requestBuilder.build(e3, t2, o2).then(function(e4) {
                i2(r2.doUpload(e4, n2));
              })["catch"](function(e4) {
                s2(e4);
              });
            });
          } }, { key: "customizeUpload", value: function(e3, t2) {
            this.doUpload(e3, t2);
          } }, { key: "doUpload", value: function(e3, t2) {
            return this.fileUploader.upload(e3, t2);
          } }]), e2;
        }();
        t["default"] = u;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t["default"] = function o(e2, t2, n2, r, i) {
          !function(e3, t3) {
            if (!(e3 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, o), this.host = "", this.headers = {}, this.parameters = {}, this.file = {}, this.payload = {}, this.host = e2, this.headers = t2, this.parameters = n2, this.file = r, this.payload = i;
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }();
        var r = function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2);
          }
          return o(e2, [{ key: "build", value: function(e3, t2) {
          } }, { key: "newFileName", value: function(e3) {
            return e3 && e3.newFilename || "";
          } }]), e2;
        }();
        t["default"] = r;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t.IM_INTERNAL_EVENTS = { IM_INTERNAL: "IM_INTERNAL_", MESSAGE_RECEIVED: "IM_INTERNAL_MESSAGE_RECEIVED" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = c(n(9)), i = c(n(1)), s = c(n(109)), a = c(n(110)), u = n(0);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.io = a["default"], this.status = r["default"].DISCONNECTED, this.permissions = [i["default"].NONE], this.emitter = null, this.connectedObservers = [], this.disconnectedObservers = [], this.emitter = new s["default"](this);
          }
          return o(e2, [{ key: "connect", value: function() {
            this.status = r["default"].CONNECTING;
          } }, { key: "emit", value: function(e3) {
            this.emitter.emit(e3);
          } }, { key: "doEmit", value: function(e3, t2, n2) {
          } }, { key: "on", value: function(e3, t2) {
            this.io.on(e3, t2);
          } }, { key: "disconnect", value: function() {
            this.io.disconnect();
          } }, { key: "getStatus", value: function() {
            return this.status;
          } }, { key: "addConnectedObserver", value: function(e3) {
            u.calibrator.isFunction(e3) && this.connectedObservers.push(e3);
          } }, { key: "addDisconnectedObserver", value: function(e3) {
            u.calibrator.isFunction(e3) && this.disconnectedObservers.push(e3);
          } }, { key: "notify", value: function(e3, t2) {
            for (var n2 = 0; n2 < e3.length; n2++)
              e3[n2](t2);
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t) {
        var n = /^(?:(?![^:@]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@]*)(?::([^:@]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, o = ["source", "protocol", "authority", "userInfo", "user", "password", "host", "port", "relative", "path", "directory", "file", "query", "anchor"];
        e.exports = function(e2) {
          var t2 = e2, r = e2.indexOf("["), i = e2.indexOf("]");
          -1 != r && -1 != i && (e2 = e2.substring(0, r) + e2.substring(r, i).replace(/:/g, ";") + e2.substring(i, e2.length));
          for (var s = n.exec(e2 || ""), a = {}, u = 14; u--; )
            a[o[u]] = s[u] || "";
          return -1 != r && -1 != i && (a.source = t2, a.host = a.host.substring(1, a.host.length - 1).replace(/;/g, ":"), a.authority = a.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), a.ipv6uri = true), a;
        };
      }, function(e, t) {
        var n = {}.toString;
        e.exports = Array.isArray || function(e2) {
          return "[object Array]" == n.call(e2);
        };
      }, function(e, t, n) {
        "use strict";
        var o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e2) {
          return typeof e2;
        } : function(e2) {
          return e2 && "function" == typeof Symbol && e2.constructor === Symbol && e2 !== Symbol.prototype ? "symbol" : typeof e2;
        }, r = n(112), i = n(56), s = n(12), a = n(28), u = n(57), c = n(58), l = (n(8)("socket.io-client:manager"), n(55)), f = n(128), p = n(36).GoEasyDomainNumber, d = Object.prototype.hasOwnProperty;
        function h(e2, t2) {
          if (!(this instanceof h))
            return new h(e2, t2);
          e2 && "object" === (void 0 === e2 ? "undefined" : o(e2)) && (t2 = e2, e2 = void 0), (t2 = t2 || {}).path = t2.path || "/socket.io", this.nsps = {}, this.subs = [], this.opts = t2, this.reconnection(false !== t2.reconnection), this.reconnectionAttempts(t2.reconnectionAttempts || Infinity), this.reconnectionDelay(t2.reconnectionDelay || 1e3), this.reconnectionDelayMax(t2.reconnectionDelayMax || 5e3), this.randomizationFactor(t2.randomizationFactor || 0.5), this.backoff = new f({ min: this.reconnectionDelay(), max: this.reconnectionDelayMax(), jitter: this.randomizationFactor() }), this.timeout(null == t2.timeout ? 2e4 : t2.timeout), this.readyState = "closed", this.uri = e2, this.connecting = [], this.lastPing = null, this.encoding = false, this.packetBuffer = [];
          var n2 = t2.parser || a;
          this.encoder = new n2.Encoder(), this.decoder = new n2.Decoder(), this.autoConnect = false !== t2.autoConnect, this.autoConnect && this.open();
        }
        function y() {
          var e2 = false;
          return "object" === ("undefined" == typeof uni ? "undefined" : o(uni)) && uni.getSystemInfo && (e2 = true), e2 && true === getApp().uniAppRunningBackend;
        }
        e.exports = h, h.prototype.emitAll = function() {
          for (var e2 in this.emit.apply(this, arguments), this.nsps)
            d.call(this.nsps, e2) && this.nsps[e2].emit.apply(this.nsps[e2], arguments);
        }, h.prototype.updateSocketIds = function() {
          for (var e2 in this.nsps)
            d.call(this.nsps, e2) && (this.nsps[e2].id = this.generateId(e2));
        }, h.prototype.generateId = function(e2) {
          return ("/" === e2 ? "" : e2 + "#") + this.engine.id;
        }, s(h.prototype), h.prototype.reconnection = function(e2) {
          return arguments.length ? (this._reconnection = !!e2, this) : this._reconnection;
        }, h.prototype.reconnectionAttempts = function(e2) {
          return arguments.length ? (this._reconnectionAttempts = e2, this) : this._reconnectionAttempts;
        }, h.prototype.reconnectionDelay = function(e2) {
          return arguments.length ? (this._reconnectionDelay = e2, this.backoff && this.backoff.setMin(e2), this) : this._reconnectionDelay;
        }, h.prototype.randomizationFactor = function(e2) {
          return arguments.length ? (this._randomizationFactor = e2, this.backoff && this.backoff.setJitter(e2), this) : this._randomizationFactor;
        }, h.prototype.reconnectionDelayMax = function(e2) {
          return arguments.length ? (this._reconnectionDelayMax = e2, this.backoff && this.backoff.setMax(e2), this) : this._reconnectionDelayMax;
        }, h.prototype.timeout = function(e2) {
          return arguments.length ? (this._timeout = e2, this) : this._timeout;
        }, h.prototype.maybeReconnectOnOpen = function() {
          !this.reconnecting && this._reconnection && 0 === this.backoff.attempts && this.reconnect();
        }, h.prototype.open = h.prototype.connect = function(e2, t2) {
          if (this.readyState, ~this.readyState.indexOf("open"))
            return this;
          this.uri, this.engine = r(this.uri, this.opts);
          var n2 = this.engine, o2 = this;
          this.readyState = "opening", this.skipReconnect = false;
          var i2 = u(n2, "open", function() {
            o2.onopen(), e2 && e2();
          }), s2 = u(n2, "error", function(t3) {
            if ("undefined" != typeof window) {
              var n3 = parseInt(o2.uri.match(/[1-9][0-9]*/g)[0]), r2 = p.refreshNumber();
              o2.uri = o2.uri.replace(n3, r2);
            }
            if (o2.cleanup(), o2.readyState = "closed", o2.emitAll("connect_error", t3), e2) {
              var i3 = new Error("Connection error");
              i3.data = t3, e2(i3);
            } else
              o2.maybeReconnectOnOpen();
          });
          if (false !== this._timeout) {
            var a2 = this._timeout, c2 = setTimeout(function() {
              i2.destroy(), n2.close(), n2.emit("error", "timeout"), o2.emitAll("connect_timeout", a2);
            }, a2);
            this.subs.push({ destroy: function() {
              clearTimeout(c2);
            } });
          }
          return this.subs.push(i2), this.subs.push(s2), this;
        }, h.prototype.onopen = function() {
          this.cleanup(), this.readyState = "open", this.emit("open");
          var e2 = this.engine;
          this.subs.push(u(e2, "data", c(this, "ondata"))), this.subs.push(u(e2, "ping", c(this, "onping"))), this.subs.push(u(e2, "pong", c(this, "onpong"))), this.subs.push(u(e2, "error", c(this, "onerror"))), this.subs.push(u(e2, "close", c(this, "onclose"))), this.subs.push(u(this.decoder, "decoded", c(this, "ondecoded")));
        }, h.prototype.onping = function() {
          this.lastPing = /* @__PURE__ */ new Date(), this.emitAll("ping");
        }, h.prototype.onpong = function() {
          this.emitAll("pong", /* @__PURE__ */ new Date() - this.lastPing);
        }, h.prototype.ondata = function(e2) {
          this.decoder.add(e2);
        }, h.prototype.ondecoded = function(e2) {
          this.emit("packet", e2);
        }, h.prototype.onerror = function(e2) {
          this.emitAll("error", e2);
        }, h.prototype.socket = function(e2, t2) {
          var n2 = this.nsps[e2];
          if (!n2) {
            n2 = new i(this, e2, t2), this.nsps[e2] = n2;
            var o2 = this;
            n2.on("connecting", r2), n2.on("connect", function() {
              n2.id = o2.generateId(e2);
            }), this.autoConnect && r2();
          }
          function r2() {
            ~l(o2.connecting, n2) || o2.connecting.push(n2);
          }
          return n2;
        }, h.prototype.destroy = function(e2) {
          var t2 = l(this.connecting, e2);
          ~t2 && this.connecting.splice(t2, 1), this.connecting.length || this.close();
        }, h.prototype.packet = function(e2) {
          var t2 = this;
          e2.query && 0 === e2.type && (e2.nsp += "?" + e2.query), t2.encoding ? t2.packetBuffer.push(e2) : (t2.encoding = true, this.encoder.encode(e2, function(n2) {
            for (var o2 = 0; o2 < n2.length; o2++)
              t2.engine.write(n2[o2], e2.options);
            t2.encoding = false, t2.processPacketQueue();
          }));
        }, h.prototype.processPacketQueue = function() {
          if (this.packetBuffer.length > 0 && !this.encoding) {
            var e2 = this.packetBuffer.shift();
            this.packet(e2);
          }
        }, h.prototype.cleanup = function() {
          for (var e2 = this.subs.length, t2 = 0; t2 < e2; t2++) {
            this.subs.shift().destroy();
          }
          this.packetBuffer = [], this.encoding = false, this.lastPing = null, this.decoder.destroy();
        }, h.prototype.close = h.prototype.disconnect = function() {
          this.skipReconnect = true, this.reconnecting = false, "opening" === this.readyState && this.cleanup(), this.backoff.reset(), this.readyState = "closed", this.engine && this.engine.close();
        }, h.prototype.onclose = function(e2) {
          this.cleanup(), this.backoff.reset(), this.readyState = "closed", this.emit("close", e2), this._reconnection && !this.skipReconnect && this.reconnect();
        }, h.prototype.reconnect = function() {
          if (y(), this.reconnecting || this.skipReconnect)
            return this;
          var e2 = this;
          if (this.backoff.attempts >= this._reconnectionAttempts)
            this.backoff.reset(), this.emitAll("reconnect_failed"), this.reconnecting = false;
          else {
            var t2 = this.backoff.duration();
            this.reconnecting = true;
            var n2 = setTimeout(function() {
              e2.skipReconnect || (e2.emitAll("reconnect_attempt", e2.backoff.attempts), e2.emitAll("reconnecting", e2.backoff.attempts), e2.skipReconnect || (y() ? (e2.reconnecting = false, e2.reconnect(), e2.emitAll("reconnect_error", "Uniapp running backend, skipped reconnect...")) : e2.open(function(t3) {
                t3 ? (e2.reconnecting = false, e2.reconnect(), e2.emitAll("reconnect_error", t3.data)) : e2.onreconnect();
              })));
            }, t2);
            this.subs.push({ destroy: function() {
              clearTimeout(n2);
            } });
          }
        }, h.prototype.onreconnect = function() {
          var e2 = this.backoff.attempts;
          this.reconnecting = false, this.backoff.reset(), this.updateSocketIds(), this.emitAll("reconnect", e2);
        };
      }, function(e, t, n) {
        "use strict";
        var o = n(114), r = n(125);
        t.polling = function(e2) {
          var t2 = false, n2 = false;
          e2.jsonp;
          if ("undefined" != typeof location) {
            var r2 = "https:" === location.protocol, i = location.port;
            i || (i = r2 ? 443 : 80), t2 = e2.hostname !== location.hostname || i !== e2.port, n2 = e2.secure !== r2;
          }
          return e2.xdomain = t2, e2.xscheme = n2, new o(e2);
        }, t.websocket = r;
      }, function(e, t, n) {
        (function(t2) {
          var o = n(49), r = Object.prototype.toString, i = "function" == typeof Blob || "undefined" != typeof Blob && "[object BlobConstructor]" === r.call(Blob), s = "function" == typeof File || "undefined" != typeof File && "[object FileConstructor]" === r.call(File);
          e.exports = function a(e2) {
            if (!e2 || "object" != typeof e2)
              return false;
            if (o(e2)) {
              for (var n2 = 0, r2 = e2.length; n2 < r2; n2++)
                if (a(e2[n2]))
                  return true;
              return false;
            }
            if ("function" == typeof t2 && t2.isBuffer && t2.isBuffer(e2) || "function" == typeof ArrayBuffer && e2 instanceof ArrayBuffer || i && e2 instanceof Blob || s && e2 instanceof File)
              return true;
            if (e2.toJSON && "function" == typeof e2.toJSON && 1 === arguments.length)
              return a(e2.toJSON(), true);
            for (var u in e2)
              if (Object.prototype.hasOwnProperty.call(e2, u) && a(e2[u]))
                return true;
            return false;
          };
        }).call(this, n(53).Buffer);
      }, function(e, t, n) {
        "use strict";
        (function(e2) {
          var o = n(117), r = n(118), i = n(119);
          function s() {
            return u.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823;
          }
          function a(e3, t2) {
            if (s() < t2)
              throw new RangeError("Invalid typed array length");
            return u.TYPED_ARRAY_SUPPORT ? (e3 = new Uint8Array(t2)).__proto__ = u.prototype : (null === e3 && (e3 = new u(t2)), e3.length = t2), e3;
          }
          function u(e3, t2, n2) {
            if (!(u.TYPED_ARRAY_SUPPORT || this instanceof u))
              return new u(e3, t2, n2);
            if ("number" == typeof e3) {
              if ("string" == typeof t2)
                throw new Error("If encoding is specified then the first argument must be a string");
              return f(this, e3);
            }
            return c(this, e3, t2, n2);
          }
          function c(e3, t2, n2, o2) {
            if ("number" == typeof t2)
              throw new TypeError('"value" argument must not be a number');
            return "undefined" != typeof ArrayBuffer && t2 instanceof ArrayBuffer ? function(e4, t3, n3, o3) {
              if (t3.byteLength, n3 < 0 || t3.byteLength < n3)
                throw new RangeError("'offset' is out of bounds");
              if (t3.byteLength < n3 + (o3 || 0))
                throw new RangeError("'length' is out of bounds");
              t3 = n3 === void 0 && o3 === void 0 ? new Uint8Array(t3) : o3 === void 0 ? new Uint8Array(t3, n3) : new Uint8Array(t3, n3, o3);
              u.TYPED_ARRAY_SUPPORT ? (e4 = t3).__proto__ = u.prototype : e4 = p(e4, t3);
              return e4;
            }(e3, t2, n2, o2) : "string" == typeof t2 ? function(e4, t3, n3) {
              "string" == typeof n3 && "" !== n3 || (n3 = "utf8");
              if (!u.isEncoding(n3))
                throw new TypeError('"encoding" must be a valid string encoding');
              var o3 = 0 | h(t3, n3), r2 = (e4 = a(e4, o3)).write(t3, n3);
              r2 !== o3 && (e4 = e4.slice(0, r2));
              return e4;
            }(e3, t2, n2) : function(e4, t3) {
              if (u.isBuffer(t3)) {
                var n3 = 0 | d(t3.length);
                return 0 === (e4 = a(e4, n3)).length ? e4 : (t3.copy(e4, 0, 0, n3), e4);
              }
              if (t3) {
                if ("undefined" != typeof ArrayBuffer && t3.buffer instanceof ArrayBuffer || "length" in t3)
                  return "number" != typeof t3.length || (o3 = t3.length) != o3 ? a(e4, 0) : p(e4, t3);
                if ("Buffer" === t3.type && i(t3.data))
                  return p(e4, t3.data);
              }
              var o3;
              throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
            }(e3, t2);
          }
          function l(e3) {
            if ("number" != typeof e3)
              throw new TypeError('"size" argument must be a number');
            if (e3 < 0)
              throw new RangeError('"size" argument must not be negative');
          }
          function f(e3, t2) {
            if (l(t2), e3 = a(e3, t2 < 0 ? 0 : 0 | d(t2)), !u.TYPED_ARRAY_SUPPORT)
              for (var n2 = 0; n2 < t2; ++n2)
                e3[n2] = 0;
            return e3;
          }
          function p(e3, t2) {
            var n2 = t2.length < 0 ? 0 : 0 | d(t2.length);
            e3 = a(e3, n2);
            for (var o2 = 0; o2 < n2; o2 += 1)
              e3[o2] = 255 & t2[o2];
            return e3;
          }
          function d(e3) {
            if (e3 >= s())
              throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + s().toString(16) + " bytes");
            return 0 | e3;
          }
          function h(e3, t2) {
            if (u.isBuffer(e3))
              return e3.length;
            if ("undefined" != typeof ArrayBuffer && "function" == typeof ArrayBuffer.isView && (ArrayBuffer.isView(e3) || e3 instanceof ArrayBuffer))
              return e3.byteLength;
            "string" != typeof e3 && (e3 = "" + e3);
            var n2 = e3.length;
            if (0 === n2)
              return 0;
            for (var o2 = false; ; )
              switch (t2) {
                case "ascii":
                case "latin1":
                case "binary":
                  return n2;
                case "utf8":
                case "utf-8":
                case void 0:
                  return q(e3).length;
                case "ucs2":
                case "ucs-2":
                case "utf16le":
                case "utf-16le":
                  return 2 * n2;
                case "hex":
                  return n2 >>> 1;
                case "base64":
                  return L(e3).length;
                default:
                  if (o2)
                    return q(e3).length;
                  t2 = ("" + t2).toLowerCase(), o2 = true;
              }
          }
          function y(e3, t2, n2) {
            var o2 = e3[t2];
            e3[t2] = e3[n2], e3[n2] = o2;
          }
          function v(e3, t2, n2, o2, r2) {
            if (0 === e3.length)
              return -1;
            if ("string" == typeof n2 ? (o2 = n2, n2 = 0) : n2 > 2147483647 ? n2 = 2147483647 : n2 < -2147483648 && (n2 = -2147483648), n2 = +n2, isNaN(n2) && (n2 = r2 ? 0 : e3.length - 1), n2 < 0 && (n2 = e3.length + n2), n2 >= e3.length) {
              if (r2)
                return -1;
              n2 = e3.length - 1;
            } else if (n2 < 0) {
              if (!r2)
                return -1;
              n2 = 0;
            }
            if ("string" == typeof t2 && (t2 = u.from(t2, o2)), u.isBuffer(t2))
              return 0 === t2.length ? -1 : b(e3, t2, n2, o2, r2);
            if ("number" == typeof t2)
              return t2 &= 255, u.TYPED_ARRAY_SUPPORT && "function" == typeof Uint8Array.prototype.indexOf ? r2 ? Uint8Array.prototype.indexOf.call(e3, t2, n2) : Uint8Array.prototype.lastIndexOf.call(e3, t2, n2) : b(e3, [t2], n2, o2, r2);
            throw new TypeError("val must be string, number or Buffer");
          }
          function b(e3, t2, n2, o2, r2) {
            var i2, s2 = 1, a2 = e3.length, u2 = t2.length;
            if (o2 !== void 0 && ("ucs2" === (o2 = String(o2).toLowerCase()) || "ucs-2" === o2 || "utf16le" === o2 || "utf-16le" === o2)) {
              if (e3.length < 2 || t2.length < 2)
                return -1;
              s2 = 2, a2 /= 2, u2 /= 2, n2 /= 2;
            }
            function c2(e4, t3) {
              return 1 === s2 ? e4[t3] : e4.readUInt16BE(t3 * s2);
            }
            if (r2) {
              var l2 = -1;
              for (i2 = n2; i2 < a2; i2++)
                if (c2(e3, i2) === c2(t2, -1 === l2 ? 0 : i2 - l2)) {
                  if (-1 === l2 && (l2 = i2), i2 - l2 + 1 === u2)
                    return l2 * s2;
                } else
                  -1 !== l2 && (i2 -= i2 - l2), l2 = -1;
            } else
              for (n2 + u2 > a2 && (n2 = a2 - u2), i2 = n2; i2 >= 0; i2--) {
                for (var f2 = true, p2 = 0; p2 < u2; p2++)
                  if (c2(e3, i2 + p2) !== c2(t2, p2)) {
                    f2 = false;
                    break;
                  }
                if (f2)
                  return i2;
              }
            return -1;
          }
          function m(e3, t2, n2, o2) {
            n2 = Number(n2) || 0;
            var r2 = e3.length - n2;
            o2 ? (o2 = Number(o2)) > r2 && (o2 = r2) : o2 = r2;
            var i2 = t2.length;
            if (i2 % 2 != 0)
              throw new TypeError("Invalid hex string");
            o2 > i2 / 2 && (o2 = i2 / 2);
            for (var s2 = 0; s2 < o2; ++s2) {
              var a2 = parseInt(t2.substr(2 * s2, 2), 16);
              if (isNaN(a2))
                return s2;
              e3[n2 + s2] = a2;
            }
            return s2;
          }
          function g(e3, t2, n2, o2) {
            return G(q(t2, e3.length - n2), e3, n2, o2);
          }
          function w(e3, t2, n2, o2) {
            return G(function(e4) {
              for (var t3 = [], n3 = 0; n3 < e4.length; ++n3)
                t3.push(255 & e4.charCodeAt(n3));
              return t3;
            }(t2), e3, n2, o2);
          }
          function _(e3, t2, n2, o2) {
            return w(e3, t2, n2, o2);
          }
          function E(e3, t2, n2, o2) {
            return G(L(t2), e3, n2, o2);
          }
          function O(e3, t2, n2, o2) {
            return G(function(e4, t3) {
              for (var n3, o3, r2, i2 = [], s2 = 0; s2 < e4.length && !((t3 -= 2) < 0); ++s2)
                n3 = e4.charCodeAt(s2), o3 = n3 >> 8, r2 = n3 % 256, i2.push(r2), i2.push(o3);
              return i2;
            }(t2, e3.length - n2), e3, n2, o2);
          }
          function k(e3, t2, n2) {
            return 0 === t2 && n2 === e3.length ? o.fromByteArray(e3) : o.fromByteArray(e3.slice(t2, n2));
          }
          function S(e3, t2, n2) {
            n2 = Math.min(e3.length, n2);
            for (var o2 = [], r2 = t2; r2 < n2; ) {
              var i2, s2, a2, u2, c2 = e3[r2], l2 = null, f2 = c2 > 239 ? 4 : c2 > 223 ? 3 : c2 > 191 ? 2 : 1;
              if (r2 + f2 <= n2)
                switch (f2) {
                  case 1:
                    c2 < 128 && (l2 = c2);
                    break;
                  case 2:
                    128 == (192 & (i2 = e3[r2 + 1])) && (u2 = (31 & c2) << 6 | 63 & i2) > 127 && (l2 = u2);
                    break;
                  case 3:
                    i2 = e3[r2 + 1], s2 = e3[r2 + 2], 128 == (192 & i2) && 128 == (192 & s2) && (u2 = (15 & c2) << 12 | (63 & i2) << 6 | 63 & s2) > 2047 && (u2 < 55296 || u2 > 57343) && (l2 = u2);
                    break;
                  case 4:
                    i2 = e3[r2 + 1], s2 = e3[r2 + 2], a2 = e3[r2 + 3], 128 == (192 & i2) && 128 == (192 & s2) && 128 == (192 & a2) && (u2 = (15 & c2) << 18 | (63 & i2) << 12 | (63 & s2) << 6 | 63 & a2) > 65535 && u2 < 1114112 && (l2 = u2);
                }
              null === l2 ? (l2 = 65533, f2 = 1) : l2 > 65535 && (l2 -= 65536, o2.push(l2 >>> 10 & 1023 | 55296), l2 = 56320 | 1023 & l2), o2.push(l2), r2 += f2;
            }
            return function(e4) {
              var t3 = e4.length;
              if (t3 <= P)
                return String.fromCharCode.apply(String, e4);
              var n3 = "", o3 = 0;
              for (; o3 < t3; )
                n3 += String.fromCharCode.apply(String, e4.slice(o3, o3 += P));
              return n3;
            }(o2);
          }
          t.Buffer = u, t.SlowBuffer = function(e3) {
            +e3 != e3 && (e3 = 0);
            return u.alloc(+e3);
          }, t.INSPECT_MAX_BYTES = 50, u.TYPED_ARRAY_SUPPORT = e2.TYPED_ARRAY_SUPPORT !== void 0 ? e2.TYPED_ARRAY_SUPPORT : function() {
            try {
              var e3 = new Uint8Array(1);
              return e3.__proto__ = { __proto__: Uint8Array.prototype, foo: function() {
                return 42;
              } }, 42 === e3.foo() && "function" == typeof e3.subarray && 0 === e3.subarray(1, 1).byteLength;
            } catch (t2) {
              return false;
            }
          }(), t.kMaxLength = s(), u.poolSize = 8192, u._augment = function(e3) {
            return e3.__proto__ = u.prototype, e3;
          }, u.from = function(e3, t2, n2) {
            return c(null, e3, t2, n2);
          }, u.TYPED_ARRAY_SUPPORT && (u.prototype.__proto__ = Uint8Array.prototype, u.__proto__ = Uint8Array, "undefined" != typeof Symbol && Symbol.species && u[Symbol.species] === u && Object.defineProperty(u, Symbol.species, { value: null, configurable: true })), u.alloc = function(e3, t2, n2) {
            return function(e4, t3, n3, o2) {
              return l(t3), t3 <= 0 ? a(e4, t3) : n3 !== void 0 ? "string" == typeof o2 ? a(e4, t3).fill(n3, o2) : a(e4, t3).fill(n3) : a(e4, t3);
            }(null, e3, t2, n2);
          }, u.allocUnsafe = function(e3) {
            return f(null, e3);
          }, u.allocUnsafeSlow = function(e3) {
            return f(null, e3);
          }, u.isBuffer = function(e3) {
            return !(null == e3 || !e3._isBuffer);
          }, u.compare = function(e3, t2) {
            if (!u.isBuffer(e3) || !u.isBuffer(t2))
              throw new TypeError("Arguments must be Buffers");
            if (e3 === t2)
              return 0;
            for (var n2 = e3.length, o2 = t2.length, r2 = 0, i2 = Math.min(n2, o2); r2 < i2; ++r2)
              if (e3[r2] !== t2[r2]) {
                n2 = e3[r2], o2 = t2[r2];
                break;
              }
            return n2 < o2 ? -1 : o2 < n2 ? 1 : 0;
          }, u.isEncoding = function(e3) {
            switch (String(e3).toLowerCase()) {
              case "hex":
              case "utf8":
              case "utf-8":
              case "ascii":
              case "latin1":
              case "binary":
              case "base64":
              case "ucs2":
              case "ucs-2":
              case "utf16le":
              case "utf-16le":
                return true;
              default:
                return false;
            }
          }, u.concat = function(e3, t2) {
            if (!i(e3))
              throw new TypeError('"list" argument must be an Array of Buffers');
            if (0 === e3.length)
              return u.alloc(0);
            var n2;
            if (t2 === void 0)
              for (t2 = 0, n2 = 0; n2 < e3.length; ++n2)
                t2 += e3[n2].length;
            var o2 = u.allocUnsafe(t2), r2 = 0;
            for (n2 = 0; n2 < e3.length; ++n2) {
              var s2 = e3[n2];
              if (!u.isBuffer(s2))
                throw new TypeError('"list" argument must be an Array of Buffers');
              s2.copy(o2, r2), r2 += s2.length;
            }
            return o2;
          }, u.byteLength = h, u.prototype._isBuffer = true, u.prototype.swap16 = function() {
            var e3 = this.length;
            if (e3 % 2 != 0)
              throw new RangeError("Buffer size must be a multiple of 16-bits");
            for (var t2 = 0; t2 < e3; t2 += 2)
              y(this, t2, t2 + 1);
            return this;
          }, u.prototype.swap32 = function() {
            var e3 = this.length;
            if (e3 % 4 != 0)
              throw new RangeError("Buffer size must be a multiple of 32-bits");
            for (var t2 = 0; t2 < e3; t2 += 4)
              y(this, t2, t2 + 3), y(this, t2 + 1, t2 + 2);
            return this;
          }, u.prototype.swap64 = function() {
            var e3 = this.length;
            if (e3 % 8 != 0)
              throw new RangeError("Buffer size must be a multiple of 64-bits");
            for (var t2 = 0; t2 < e3; t2 += 8)
              y(this, t2, t2 + 7), y(this, t2 + 1, t2 + 6), y(this, t2 + 2, t2 + 5), y(this, t2 + 3, t2 + 4);
            return this;
          }, u.prototype.toString = function() {
            var e3 = 0 | this.length;
            return 0 === e3 ? "" : 0 === arguments.length ? S(this, 0, e3) : (function(e4, t2, n2) {
              var o2 = false;
              if ((t2 === void 0 || t2 < 0) && (t2 = 0), t2 > this.length)
                return "";
              if ((n2 === void 0 || n2 > this.length) && (n2 = this.length), n2 <= 0)
                return "";
              if ((n2 >>>= 0) <= (t2 >>>= 0))
                return "";
              for (e4 || (e4 = "utf8"); ; )
                switch (e4) {
                  case "hex":
                    return I(this, t2, n2);
                  case "utf8":
                  case "utf-8":
                    return S(this, t2, n2);
                  case "ascii":
                    return T(this, t2, n2);
                  case "latin1":
                  case "binary":
                    return C(this, t2, n2);
                  case "base64":
                    return k(this, t2, n2);
                  case "ucs2":
                  case "ucs-2":
                  case "utf16le":
                  case "utf-16le":
                    return N(this, t2, n2);
                  default:
                    if (o2)
                      throw new TypeError("Unknown encoding: " + e4);
                    e4 = (e4 + "").toLowerCase(), o2 = true;
                }
            }).apply(this, arguments);
          }, u.prototype.equals = function(e3) {
            if (!u.isBuffer(e3))
              throw new TypeError("Argument must be a Buffer");
            return this === e3 || 0 === u.compare(this, e3);
          }, u.prototype.inspect = function() {
            var e3 = "", n2 = t.INSPECT_MAX_BYTES;
            return this.length > 0 && (e3 = this.toString("hex", 0, n2).match(/.{2}/g).join(" "), this.length > n2 && (e3 += " ... ")), "<Buffer " + e3 + ">";
          }, u.prototype.compare = function(e3, t2, n2, o2, r2) {
            if (!u.isBuffer(e3))
              throw new TypeError("Argument must be a Buffer");
            if (t2 === void 0 && (t2 = 0), n2 === void 0 && (n2 = e3 ? e3.length : 0), o2 === void 0 && (o2 = 0), r2 === void 0 && (r2 = this.length), t2 < 0 || n2 > e3.length || o2 < 0 || r2 > this.length)
              throw new RangeError("out of range index");
            if (o2 >= r2 && t2 >= n2)
              return 0;
            if (o2 >= r2)
              return -1;
            if (t2 >= n2)
              return 1;
            if (t2 >>>= 0, n2 >>>= 0, o2 >>>= 0, r2 >>>= 0, this === e3)
              return 0;
            for (var i2 = r2 - o2, s2 = n2 - t2, a2 = Math.min(i2, s2), c2 = this.slice(o2, r2), l2 = e3.slice(t2, n2), f2 = 0; f2 < a2; ++f2)
              if (c2[f2] !== l2[f2]) {
                i2 = c2[f2], s2 = l2[f2];
                break;
              }
            return i2 < s2 ? -1 : s2 < i2 ? 1 : 0;
          }, u.prototype.includes = function(e3, t2, n2) {
            return -1 !== this.indexOf(e3, t2, n2);
          }, u.prototype.indexOf = function(e3, t2, n2) {
            return v(this, e3, t2, n2, true);
          }, u.prototype.lastIndexOf = function(e3, t2, n2) {
            return v(this, e3, t2, n2, false);
          }, u.prototype.write = function(e3, t2, n2, o2) {
            if (t2 === void 0)
              o2 = "utf8", n2 = this.length, t2 = 0;
            else if (n2 === void 0 && "string" == typeof t2)
              o2 = t2, n2 = this.length, t2 = 0;
            else {
              if (!isFinite(t2))
                throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
              t2 |= 0, isFinite(n2) ? (n2 |= 0, o2 === void 0 && (o2 = "utf8")) : (o2 = n2, n2 = void 0);
            }
            var r2 = this.length - t2;
            if ((n2 === void 0 || n2 > r2) && (n2 = r2), e3.length > 0 && (n2 < 0 || t2 < 0) || t2 > this.length)
              throw new RangeError("Attempt to write outside buffer bounds");
            o2 || (o2 = "utf8");
            for (var i2 = false; ; )
              switch (o2) {
                case "hex":
                  return m(this, e3, t2, n2);
                case "utf8":
                case "utf-8":
                  return g(this, e3, t2, n2);
                case "ascii":
                  return w(this, e3, t2, n2);
                case "latin1":
                case "binary":
                  return _(this, e3, t2, n2);
                case "base64":
                  return E(this, e3, t2, n2);
                case "ucs2":
                case "ucs-2":
                case "utf16le":
                case "utf-16le":
                  return O(this, e3, t2, n2);
                default:
                  if (i2)
                    throw new TypeError("Unknown encoding: " + o2);
                  o2 = ("" + o2).toLowerCase(), i2 = true;
              }
          }, u.prototype.toJSON = function() {
            return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
          };
          var P = 4096;
          function T(e3, t2, n2) {
            var o2 = "";
            n2 = Math.min(e3.length, n2);
            for (var r2 = t2; r2 < n2; ++r2)
              o2 += String.fromCharCode(127 & e3[r2]);
            return o2;
          }
          function C(e3, t2, n2) {
            var o2 = "";
            n2 = Math.min(e3.length, n2);
            for (var r2 = t2; r2 < n2; ++r2)
              o2 += String.fromCharCode(e3[r2]);
            return o2;
          }
          function I(e3, t2, n2) {
            var o2 = e3.length;
            (!t2 || t2 < 0) && (t2 = 0), (!n2 || n2 < 0 || n2 > o2) && (n2 = o2);
            for (var r2 = "", i2 = t2; i2 < n2; ++i2)
              r2 += B(e3[i2]);
            return r2;
          }
          function N(e3, t2, n2) {
            for (var o2 = e3.slice(t2, n2), r2 = "", i2 = 0; i2 < o2.length; i2 += 2)
              r2 += String.fromCharCode(o2[i2] + 256 * o2[i2 + 1]);
            return r2;
          }
          function j(e3, t2, n2) {
            if (e3 % 1 != 0 || e3 < 0)
              throw new RangeError("offset is not uint");
            if (e3 + t2 > n2)
              throw new RangeError("Trying to access beyond buffer length");
          }
          function M(e3, t2, n2, o2, r2, i2) {
            if (!u.isBuffer(e3))
              throw new TypeError('"buffer" argument must be a Buffer instance');
            if (t2 > r2 || t2 < i2)
              throw new RangeError('"value" argument is out of bounds');
            if (n2 + o2 > e3.length)
              throw new RangeError("Index out of range");
          }
          function R(e3, t2, n2, o2) {
            t2 < 0 && (t2 = 65535 + t2 + 1);
            for (var r2 = 0, i2 = Math.min(e3.length - n2, 2); r2 < i2; ++r2)
              e3[n2 + r2] = (t2 & 255 << 8 * (o2 ? r2 : 1 - r2)) >>> 8 * (o2 ? r2 : 1 - r2);
          }
          function A(e3, t2, n2, o2) {
            t2 < 0 && (t2 = 4294967295 + t2 + 1);
            for (var r2 = 0, i2 = Math.min(e3.length - n2, 4); r2 < i2; ++r2)
              e3[n2 + r2] = t2 >>> 8 * (o2 ? r2 : 3 - r2) & 255;
          }
          function D(e3, t2, n2, o2, r2, i2) {
            if (n2 + o2 > e3.length)
              throw new RangeError("Index out of range");
            if (n2 < 0)
              throw new RangeError("Index out of range");
          }
          function F(e3, t2, n2, o2, i2) {
            return i2 || D(e3, 0, n2, 4), r.write(e3, t2, n2, o2, 23, 4), n2 + 4;
          }
          function U(e3, t2, n2, o2, i2) {
            return i2 || D(e3, 0, n2, 8), r.write(e3, t2, n2, o2, 52, 8), n2 + 8;
          }
          u.prototype.slice = function(e3, t2) {
            var n2, o2 = this.length;
            if (e3 = ~~e3, t2 = t2 === void 0 ? o2 : ~~t2, e3 < 0 ? (e3 += o2) < 0 && (e3 = 0) : e3 > o2 && (e3 = o2), t2 < 0 ? (t2 += o2) < 0 && (t2 = 0) : t2 > o2 && (t2 = o2), t2 < e3 && (t2 = e3), u.TYPED_ARRAY_SUPPORT)
              (n2 = this.subarray(e3, t2)).__proto__ = u.prototype;
            else {
              var r2 = t2 - e3;
              n2 = new u(r2, void 0);
              for (var i2 = 0; i2 < r2; ++i2)
                n2[i2] = this[i2 + e3];
            }
            return n2;
          }, u.prototype.readUIntLE = function(e3, t2, n2) {
            e3 |= 0, t2 |= 0, n2 || j(e3, t2, this.length);
            for (var o2 = this[e3], r2 = 1, i2 = 0; ++i2 < t2 && (r2 *= 256); )
              o2 += this[e3 + i2] * r2;
            return o2;
          }, u.prototype.readUIntBE = function(e3, t2, n2) {
            e3 |= 0, t2 |= 0, n2 || j(e3, t2, this.length);
            for (var o2 = this[e3 + --t2], r2 = 1; t2 > 0 && (r2 *= 256); )
              o2 += this[e3 + --t2] * r2;
            return o2;
          }, u.prototype.readUInt8 = function(e3, t2) {
            return t2 || j(e3, 1, this.length), this[e3];
          }, u.prototype.readUInt16LE = function(e3, t2) {
            return t2 || j(e3, 2, this.length), this[e3] | this[e3 + 1] << 8;
          }, u.prototype.readUInt16BE = function(e3, t2) {
            return t2 || j(e3, 2, this.length), this[e3] << 8 | this[e3 + 1];
          }, u.prototype.readUInt32LE = function(e3, t2) {
            return t2 || j(e3, 4, this.length), (this[e3] | this[e3 + 1] << 8 | this[e3 + 2] << 16) + 16777216 * this[e3 + 3];
          }, u.prototype.readUInt32BE = function(e3, t2) {
            return t2 || j(e3, 4, this.length), 16777216 * this[e3] + (this[e3 + 1] << 16 | this[e3 + 2] << 8 | this[e3 + 3]);
          }, u.prototype.readIntLE = function(e3, t2, n2) {
            e3 |= 0, t2 |= 0, n2 || j(e3, t2, this.length);
            for (var o2 = this[e3], r2 = 1, i2 = 0; ++i2 < t2 && (r2 *= 256); )
              o2 += this[e3 + i2] * r2;
            return o2 >= (r2 *= 128) && (o2 -= Math.pow(2, 8 * t2)), o2;
          }, u.prototype.readIntBE = function(e3, t2, n2) {
            e3 |= 0, t2 |= 0, n2 || j(e3, t2, this.length);
            for (var o2 = t2, r2 = 1, i2 = this[e3 + --o2]; o2 > 0 && (r2 *= 256); )
              i2 += this[e3 + --o2] * r2;
            return i2 >= (r2 *= 128) && (i2 -= Math.pow(2, 8 * t2)), i2;
          }, u.prototype.readInt8 = function(e3, t2) {
            return t2 || j(e3, 1, this.length), 128 & this[e3] ? -1 * (255 - this[e3] + 1) : this[e3];
          }, u.prototype.readInt16LE = function(e3, t2) {
            t2 || j(e3, 2, this.length);
            var n2 = this[e3] | this[e3 + 1] << 8;
            return 32768 & n2 ? 4294901760 | n2 : n2;
          }, u.prototype.readInt16BE = function(e3, t2) {
            t2 || j(e3, 2, this.length);
            var n2 = this[e3 + 1] | this[e3] << 8;
            return 32768 & n2 ? 4294901760 | n2 : n2;
          }, u.prototype.readInt32LE = function(e3, t2) {
            return t2 || j(e3, 4, this.length), this[e3] | this[e3 + 1] << 8 | this[e3 + 2] << 16 | this[e3 + 3] << 24;
          }, u.prototype.readInt32BE = function(e3, t2) {
            return t2 || j(e3, 4, this.length), this[e3] << 24 | this[e3 + 1] << 16 | this[e3 + 2] << 8 | this[e3 + 3];
          }, u.prototype.readFloatLE = function(e3, t2) {
            return t2 || j(e3, 4, this.length), r.read(this, e3, true, 23, 4);
          }, u.prototype.readFloatBE = function(e3, t2) {
            return t2 || j(e3, 4, this.length), r.read(this, e3, false, 23, 4);
          }, u.prototype.readDoubleLE = function(e3, t2) {
            return t2 || j(e3, 8, this.length), r.read(this, e3, true, 52, 8);
          }, u.prototype.readDoubleBE = function(e3, t2) {
            return t2 || j(e3, 8, this.length), r.read(this, e3, false, 52, 8);
          }, u.prototype.writeUIntLE = function(e3, t2, n2, o2) {
            (e3 = +e3, t2 |= 0, n2 |= 0, o2) || M(this, e3, t2, n2, Math.pow(2, 8 * n2) - 1, 0);
            var r2 = 1, i2 = 0;
            for (this[t2] = 255 & e3; ++i2 < n2 && (r2 *= 256); )
              this[t2 + i2] = e3 / r2 & 255;
            return t2 + n2;
          }, u.prototype.writeUIntBE = function(e3, t2, n2, o2) {
            (e3 = +e3, t2 |= 0, n2 |= 0, o2) || M(this, e3, t2, n2, Math.pow(2, 8 * n2) - 1, 0);
            var r2 = n2 - 1, i2 = 1;
            for (this[t2 + r2] = 255 & e3; --r2 >= 0 && (i2 *= 256); )
              this[t2 + r2] = e3 / i2 & 255;
            return t2 + n2;
          }, u.prototype.writeUInt8 = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 1, 255, 0), u.TYPED_ARRAY_SUPPORT || (e3 = Math.floor(e3)), this[t2] = 255 & e3, t2 + 1;
          }, u.prototype.writeUInt16LE = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 2, 65535, 0), u.TYPED_ARRAY_SUPPORT ? (this[t2] = 255 & e3, this[t2 + 1] = e3 >>> 8) : R(this, e3, t2, true), t2 + 2;
          }, u.prototype.writeUInt16BE = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 2, 65535, 0), u.TYPED_ARRAY_SUPPORT ? (this[t2] = e3 >>> 8, this[t2 + 1] = 255 & e3) : R(this, e3, t2, false), t2 + 2;
          }, u.prototype.writeUInt32LE = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 4, 4294967295, 0), u.TYPED_ARRAY_SUPPORT ? (this[t2 + 3] = e3 >>> 24, this[t2 + 2] = e3 >>> 16, this[t2 + 1] = e3 >>> 8, this[t2] = 255 & e3) : A(this, e3, t2, true), t2 + 4;
          }, u.prototype.writeUInt32BE = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 4, 4294967295, 0), u.TYPED_ARRAY_SUPPORT ? (this[t2] = e3 >>> 24, this[t2 + 1] = e3 >>> 16, this[t2 + 2] = e3 >>> 8, this[t2 + 3] = 255 & e3) : A(this, e3, t2, false), t2 + 4;
          }, u.prototype.writeIntLE = function(e3, t2, n2, o2) {
            if (e3 = +e3, t2 |= 0, !o2) {
              var r2 = Math.pow(2, 8 * n2 - 1);
              M(this, e3, t2, n2, r2 - 1, -r2);
            }
            var i2 = 0, s2 = 1, a2 = 0;
            for (this[t2] = 255 & e3; ++i2 < n2 && (s2 *= 256); )
              e3 < 0 && 0 === a2 && 0 !== this[t2 + i2 - 1] && (a2 = 1), this[t2 + i2] = (e3 / s2 >> 0) - a2 & 255;
            return t2 + n2;
          }, u.prototype.writeIntBE = function(e3, t2, n2, o2) {
            if (e3 = +e3, t2 |= 0, !o2) {
              var r2 = Math.pow(2, 8 * n2 - 1);
              M(this, e3, t2, n2, r2 - 1, -r2);
            }
            var i2 = n2 - 1, s2 = 1, a2 = 0;
            for (this[t2 + i2] = 255 & e3; --i2 >= 0 && (s2 *= 256); )
              e3 < 0 && 0 === a2 && 0 !== this[t2 + i2 + 1] && (a2 = 1), this[t2 + i2] = (e3 / s2 >> 0) - a2 & 255;
            return t2 + n2;
          }, u.prototype.writeInt8 = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 1, 127, -128), u.TYPED_ARRAY_SUPPORT || (e3 = Math.floor(e3)), e3 < 0 && (e3 = 255 + e3 + 1), this[t2] = 255 & e3, t2 + 1;
          }, u.prototype.writeInt16LE = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 2, 32767, -32768), u.TYPED_ARRAY_SUPPORT ? (this[t2] = 255 & e3, this[t2 + 1] = e3 >>> 8) : R(this, e3, t2, true), t2 + 2;
          }, u.prototype.writeInt16BE = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 2, 32767, -32768), u.TYPED_ARRAY_SUPPORT ? (this[t2] = e3 >>> 8, this[t2 + 1] = 255 & e3) : R(this, e3, t2, false), t2 + 2;
          }, u.prototype.writeInt32LE = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 4, 2147483647, -2147483648), u.TYPED_ARRAY_SUPPORT ? (this[t2] = 255 & e3, this[t2 + 1] = e3 >>> 8, this[t2 + 2] = e3 >>> 16, this[t2 + 3] = e3 >>> 24) : A(this, e3, t2, true), t2 + 4;
          }, u.prototype.writeInt32BE = function(e3, t2, n2) {
            return e3 = +e3, t2 |= 0, n2 || M(this, e3, t2, 4, 2147483647, -2147483648), e3 < 0 && (e3 = 4294967295 + e3 + 1), u.TYPED_ARRAY_SUPPORT ? (this[t2] = e3 >>> 24, this[t2 + 1] = e3 >>> 16, this[t2 + 2] = e3 >>> 8, this[t2 + 3] = 255 & e3) : A(this, e3, t2, false), t2 + 4;
          }, u.prototype.writeFloatLE = function(e3, t2, n2) {
            return F(this, e3, t2, true, n2);
          }, u.prototype.writeFloatBE = function(e3, t2, n2) {
            return F(this, e3, t2, false, n2);
          }, u.prototype.writeDoubleLE = function(e3, t2, n2) {
            return U(this, e3, t2, true, n2);
          }, u.prototype.writeDoubleBE = function(e3, t2, n2) {
            return U(this, e3, t2, false, n2);
          }, u.prototype.copy = function(e3, t2, n2, o2) {
            if (n2 || (n2 = 0), o2 || 0 === o2 || (o2 = this.length), t2 >= e3.length && (t2 = e3.length), t2 || (t2 = 0), o2 > 0 && o2 < n2 && (o2 = n2), o2 === n2)
              return 0;
            if (0 === e3.length || 0 === this.length)
              return 0;
            if (t2 < 0)
              throw new RangeError("targetStart out of bounds");
            if (n2 < 0 || n2 >= this.length)
              throw new RangeError("sourceStart out of bounds");
            if (o2 < 0)
              throw new RangeError("sourceEnd out of bounds");
            o2 > this.length && (o2 = this.length), e3.length - t2 < o2 - n2 && (o2 = e3.length - t2 + n2);
            var r2, i2 = o2 - n2;
            if (this === e3 && n2 < t2 && t2 < o2)
              for (r2 = i2 - 1; r2 >= 0; --r2)
                e3[r2 + t2] = this[r2 + n2];
            else if (i2 < 1e3 || !u.TYPED_ARRAY_SUPPORT)
              for (r2 = 0; r2 < i2; ++r2)
                e3[r2 + t2] = this[r2 + n2];
            else
              Uint8Array.prototype.set.call(e3, this.subarray(n2, n2 + i2), t2);
            return i2;
          }, u.prototype.fill = function(e3, t2, n2, o2) {
            if ("string" == typeof e3) {
              if ("string" == typeof t2 ? (o2 = t2, t2 = 0, n2 = this.length) : "string" == typeof n2 && (o2 = n2, n2 = this.length), 1 === e3.length) {
                var r2 = e3.charCodeAt(0);
                r2 < 256 && (e3 = r2);
              }
              if (o2 !== void 0 && "string" != typeof o2)
                throw new TypeError("encoding must be a string");
              if ("string" == typeof o2 && !u.isEncoding(o2))
                throw new TypeError("Unknown encoding: " + o2);
            } else
              "number" == typeof e3 && (e3 &= 255);
            if (t2 < 0 || this.length < t2 || this.length < n2)
              throw new RangeError("Out of range index");
            if (n2 <= t2)
              return this;
            var i2;
            if (t2 >>>= 0, n2 = n2 === void 0 ? this.length : n2 >>> 0, e3 || (e3 = 0), "number" == typeof e3)
              for (i2 = t2; i2 < n2; ++i2)
                this[i2] = e3;
            else {
              var s2 = u.isBuffer(e3) ? e3 : q(new u(e3, o2).toString()), a2 = s2.length;
              for (i2 = 0; i2 < n2 - t2; ++i2)
                this[i2 + t2] = s2[i2 % a2];
            }
            return this;
          };
          var x = /[^+\/0-9A-Za-z-_]/g;
          function B(e3) {
            return e3 < 16 ? "0" + e3.toString(16) : e3.toString(16);
          }
          function q(e3, t2) {
            var n2;
            t2 = t2 || Infinity;
            for (var o2 = e3.length, r2 = null, i2 = [], s2 = 0; s2 < o2; ++s2) {
              if ((n2 = e3.charCodeAt(s2)) > 55295 && n2 < 57344) {
                if (!r2) {
                  if (n2 > 56319) {
                    (t2 -= 3) > -1 && i2.push(239, 191, 189);
                    continue;
                  }
                  if (s2 + 1 === o2) {
                    (t2 -= 3) > -1 && i2.push(239, 191, 189);
                    continue;
                  }
                  r2 = n2;
                  continue;
                }
                if (n2 < 56320) {
                  (t2 -= 3) > -1 && i2.push(239, 191, 189), r2 = n2;
                  continue;
                }
                n2 = 65536 + (r2 - 55296 << 10 | n2 - 56320);
              } else
                r2 && (t2 -= 3) > -1 && i2.push(239, 191, 189);
              if (r2 = null, n2 < 128) {
                if ((t2 -= 1) < 0)
                  break;
                i2.push(n2);
              } else if (n2 < 2048) {
                if ((t2 -= 2) < 0)
                  break;
                i2.push(n2 >> 6 | 192, 63 & n2 | 128);
              } else if (n2 < 65536) {
                if ((t2 -= 3) < 0)
                  break;
                i2.push(n2 >> 12 | 224, n2 >> 6 & 63 | 128, 63 & n2 | 128);
              } else {
                if (!(n2 < 1114112))
                  throw new Error("Invalid code point");
                if ((t2 -= 4) < 0)
                  break;
                i2.push(n2 >> 18 | 240, n2 >> 12 & 63 | 128, n2 >> 6 & 63 | 128, 63 & n2 | 128);
              }
            }
            return i2;
          }
          function L(e3) {
            return o.toByteArray(function(e4) {
              if ((e4 = function(e5) {
                return e5.trim ? e5.trim() : e5.replace(/^\s+|\s+$/g, "");
              }(e4).replace(x, "")).length < 2)
                return "";
              for (; e4.length % 4 != 0; )
                e4 += "=";
              return e4;
            }(e3));
          }
          function G(e3, t2, n2, o2) {
            for (var r2 = 0; r2 < o2 && !(r2 + n2 >= t2.length || r2 >= e3.length); ++r2)
              t2[r2 + n2] = e3[r2];
            return r2;
          }
        }).call(this, n(25));
      }, function(e, t, n) {
        "use strict";
        var o, r = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_".split(""), i = 64, s = {}, a = 0, u = 0;
        function c(e2) {
          var t2 = "";
          do {
            t2 = r[e2 % i] + t2, e2 = Math.floor(e2 / i);
          } while (e2 > 0);
          return t2;
        }
        function l() {
          var e2 = c(+/* @__PURE__ */ new Date());
          return e2 !== o ? (a = 0, o = e2) : e2 + "." + c(a++);
        }
        for (; u < i; u++)
          s[r[u]] = u;
        l.encode = c, l.decode = function(e2) {
          var t2 = 0;
          for (u = 0; u < e2.length; u++)
            t2 = t2 * i + s[e2.charAt(u)];
          return t2;
        }, e.exports = l;
      }, function(e, t) {
        var n = [].indexOf;
        e.exports = function(e2, t2) {
          if (n)
            return e2.indexOf(t2);
          for (var o = 0; o < e2.length; ++o)
            if (e2[o] === t2)
              return o;
          return -1;
        };
      }, function(e, t, n) {
        "use strict";
        var o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e2) {
          return typeof e2;
        } : function(e2) {
          return e2 && "function" == typeof Symbol && e2.constructor === Symbol && e2 !== Symbol.prototype ? "symbol" : typeof e2;
        }, r = n(28), i = n(12), s = n(127), a = n(57), u = n(58), c = (n(8)("socket.io-client:socket"), n(22)), l = n(52);
        e.exports = d;
        var f = { connect: 1, connect_error: 1, connect_timeout: 1, connecting: 1, disconnect: 1, error: 1, reconnect: 1, reconnect_attempt: 1, reconnect_failed: 1, reconnect_error: 1, reconnecting: 1, ping: 1, pong: 1 }, p = i.prototype.emit;
        function d(e2, t2, n2) {
          this.io = e2, this.nsp = t2, this.json = this, this.ids = 0, this.acks = {}, this.receiveBuffer = [], this.sendBuffer = [], this.connected = false, this.disconnected = true, this.flags = {}, n2 && n2.query && (this.query = n2.query), this.io.autoConnect && this.open();
        }
        i(d.prototype), d.prototype.subEvents = function() {
          if (!this.subs) {
            var e2 = this.io;
            this.subs = [a(e2, "open", u(this, "onopen")), a(e2, "packet", u(this, "onpacket")), a(e2, "close", u(this, "onclose"))];
          }
        }, d.prototype.open = d.prototype.connect = function() {
          return this.connected ? this : (this.subEvents(), this.io.open(), "open" === this.io.readyState && this.onopen(), this.emit("connecting"), this);
        }, d.prototype.send = function() {
          var e2 = s(arguments);
          return e2.unshift("message"), this.emit.apply(this, e2), this;
        }, d.prototype.emit = function(e2) {
          if (f.hasOwnProperty(e2))
            return p.apply(this, arguments), this;
          var t2 = s(arguments), n2 = { type: (this.flags.binary !== void 0 ? this.flags.binary : l(t2)) ? r.BINARY_EVENT : r.EVENT, data: t2, options: {} };
          return n2.options.compress = !this.flags || false !== this.flags.compress, "function" == typeof t2[t2.length - 1] && (this.ids, this.acks[this.ids] = t2.pop(), n2.id = this.ids++), this.connected ? this.packet(n2) : this.sendBuffer.push(n2), this.flags = {}, this;
        }, d.prototype.packet = function(e2) {
          e2.nsp = this.nsp, this.io.packet(e2);
        }, d.prototype.onopen = function() {
          if ("/" !== this.nsp)
            if (this.query) {
              var e2 = "object" === o(this.query) ? c.encode(this.query) : this.query;
              this.packet({ type: r.CONNECT, query: e2 });
            } else
              this.packet({ type: r.CONNECT });
        }, d.prototype.onclose = function(e2) {
          this.connected = false, this.disconnected = true, delete this.id, this.emit("disconnect", e2);
        }, d.prototype.onpacket = function(e2) {
          var t2 = e2.nsp === this.nsp, n2 = e2.type === r.ERROR && "/" === e2.nsp;
          if (t2 || n2)
            switch (e2.type) {
              case r.CONNECT:
                this.onconnect();
                break;
              case r.EVENT:
              case r.BINARY_EVENT:
                this.onevent(e2);
                break;
              case r.ACK:
              case r.BINARY_ACK:
                this.onack(e2);
                break;
              case r.DISCONNECT:
                this.ondisconnect();
                break;
              case r.ERROR:
                this.emit("error", e2.data);
            }
        }, d.prototype.onevent = function(e2) {
          var t2 = e2.data || [];
          null != e2.id && t2.push(this.ack(e2.id)), this.connected ? p.apply(this, t2) : this.receiveBuffer.push(t2);
        }, d.prototype.ack = function(e2) {
          var t2 = this, n2 = false;
          return function() {
            if (!n2) {
              n2 = true;
              var o2 = s(arguments);
              t2.packet({ type: l(o2) ? r.BINARY_ACK : r.ACK, id: e2, data: o2 });
            }
          };
        }, d.prototype.onack = function(e2) {
          var t2 = this.acks[e2.id];
          "function" == typeof t2 ? (e2.id, e2.data, t2.apply(this, e2.data), delete this.acks[e2.id]) : e2.id;
        }, d.prototype.onconnect = function() {
          this.connected = true, this.disconnected = false, this.emit("connect"), this.emitBuffered();
        }, d.prototype.emitBuffered = function() {
          var e2;
          for (e2 = 0; e2 < this.receiveBuffer.length; e2++)
            p.apply(this, this.receiveBuffer[e2]);
          for (this.receiveBuffer = [], e2 = 0; e2 < this.sendBuffer.length; e2++)
            this.packet(this.sendBuffer[e2]);
          this.sendBuffer = [];
        }, d.prototype.ondisconnect = function() {
          this.nsp, this.destroy(), this.onclose("io server disconnect");
        }, d.prototype.destroy = function() {
          if (this.subs) {
            for (var e2 = 0; e2 < this.subs.length; e2++)
              this.subs[e2].destroy();
            this.subs = null;
          }
          this.io.destroy(this);
        }, d.prototype.close = d.prototype.disconnect = function() {
          return this.connected && (this.nsp, this.packet({ type: r.DISCONNECT })), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
        }, d.prototype.compress = function(e2) {
          return this.flags.compress = e2, this;
        }, d.prototype.binary = function(e2) {
          return this.flags.binary = e2, this;
        };
      }, function(e, t, n) {
        "use strict";
        e.exports = function(e2, t2, n2) {
          return e2.on(t2, n2), { destroy: function() {
            e2.removeListener(t2, n2);
          } };
        };
      }, function(e, t) {
        var n = [].slice;
        e.exports = function(e2, t2) {
          if ("string" == typeof t2 && (t2 = e2[t2]), "function" != typeof t2)
            throw new Error("bind() requires a function");
          var o = n.call(arguments, 2);
          return function() {
            return t2.apply(e2, o.concat(n.call(arguments)));
          };
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.uniApp = void 0;
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(15);
        var i = new (function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.overrided = false;
          }
          return o(e2, [{ key: "overrideUniShowHideMethods", value: function() {
            if (r.FrameworkDetector.currentFramework() === r.Framework.UNIAPP && !this.overrided && getApp() && "undefined" != typeof getApp().$options) {
              this.overrided = true;
              var e3 = getApp().$options;
              if ("undefined" != typeof e3.onShow) {
                var t2 = e3.onShow[0];
                e3.onShow[0] = function() {
                  getApp().uniAppRunningBackend = false, t2 && t2.call(e3);
                };
              }
              if ("undefined" != typeof e3.onHide) {
                var n2 = e3.onHide[0];
                e3.onHide[0] = function() {
                  getApp().uniAppRunningBackend = true, n2 && n2.call(e3);
                };
              }
            }
          } }, { key: "runningBackend", value: function() {
            return getApp().uniAppRunningBackend;
          } }]), e2;
        }())();
        t.uniApp = i;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t.PUBSUB_INTERNAL_EVENTS = { MESSAGE_RECEIVED: "PUBSUB_INTERNAL_MESSAGE_RECEIVED" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.UUID = void 0;
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(62), s = (o = i) && o.__esModule ? o : { "default": o };
        var a = function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2);
          }
          return r(e2, null, [{ key: "get", value: function() {
            return (0, s["default"])().replace(/-/g, "");
          } }]), e2;
        }();
        t.UUID = a;
      }, function(e, t, n) {
        var o, r, i = n(63), s = n(64), a = 0, u = 0;
        e.exports = function(e2, t2, n2) {
          var c = t2 && n2 || 0, l = t2 || [], f = (e2 = e2 || {}).node || o, p = e2.clockseq !== void 0 ? e2.clockseq : r;
          if (null == f || null == p) {
            var d = i();
            null == f && (f = o = [1 | d[0], d[1], d[2], d[3], d[4], d[5]]), null == p && (p = r = 16383 & (d[6] << 8 | d[7]));
          }
          var h = e2.msecs !== void 0 ? e2.msecs : (/* @__PURE__ */ new Date()).getTime(), y = e2.nsecs !== void 0 ? e2.nsecs : u + 1, v = h - a + (y - u) / 1e4;
          if (v < 0 && e2.clockseq === void 0 && (p = p + 1 & 16383), (v < 0 || h > a) && e2.nsecs === void 0 && (y = 0), y >= 1e4)
            throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
          a = h, u = y, r = p;
          var b = (1e4 * (268435455 & (h += 122192928e5)) + y) % 4294967296;
          l[c++] = b >>> 24 & 255, l[c++] = b >>> 16 & 255, l[c++] = b >>> 8 & 255, l[c++] = 255 & b;
          var m = h / 4294967296 * 1e4 & 268435455;
          l[c++] = m >>> 8 & 255, l[c++] = 255 & m, l[c++] = m >>> 24 & 15 | 16, l[c++] = m >>> 16 & 255, l[c++] = p >>> 8 | 128, l[c++] = 255 & p;
          for (var g = 0; g < 6; ++g)
            l[c + g] = f[g];
          return t2 || s(l);
        };
      }, function(e, t) {
        var n = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" != typeof msCrypto && "function" == typeof window.msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto);
        if (n) {
          var o = new Uint8Array(16);
          e.exports = function() {
            return n(o), o;
          };
        } else {
          var r = new Array(16);
          e.exports = function() {
            for (var e2, t2 = 0; t2 < 16; t2++)
              0 == (3 & t2) && (e2 = 4294967296 * Math.random()), r[t2] = e2 >>> ((3 & t2) << 3) & 255;
            return r;
          };
        }
      }, function(e, t) {
        for (var n = [], o = 0; o < 256; ++o)
          n[o] = (o + 256).toString(16).substr(1);
        e.exports = function(e2, t2) {
          var o2 = t2 || 0, r = n;
          return [r[e2[o2++]], r[e2[o2++]], r[e2[o2++]], r[e2[o2++]], "-", r[e2[o2++]], r[e2[o2++]], "-", r[e2[o2++]], r[e2[o2++]], "-", r[e2[o2++]], r[e2[o2++]], "-", r[e2[o2++]], r[e2[o2++]], r[e2[o2++]], r[e2[o2++]], r[e2[o2++]], r[e2[o2++]]].join("");
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }();
        var r = new (function(e2) {
          function t2() {
            return function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e3, t3) {
              if (!e3)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e3 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).apply(this, arguments));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, Array), o(t2, [{ key: "deleteByKey", value: function(e3, t3, n2) {
            var o2 = e3.findIndex(function(e4) {
              return e4[t3] == n2;
            });
            o2 > -1 && e3.splice(o2, 1);
          } }, { key: "unshiftGuid", value: function(e3) {
            var t3 = false, n2 = this.findIndex(function(t4) {
              return t4 == e3;
            });
            for (n2 > -1 && (t3 = true, this.splice(n2, 1)), this.unshift(e3); this.length > 300; )
              this.pop();
            return t3;
          } }]), t2;
        }())();
        t.goEasyArray = r;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t["default"] = { maxNumber: 5 };
      }, function(e, t, n) {
        "use strict";
        var o = this && this.__values || function(e2) {
          var t2 = "function" == typeof Symbol && Symbol.iterator, n2 = t2 && e2[t2], o2 = 0;
          if (n2)
            return n2.call(e2);
          if (e2 && "number" == typeof e2.length)
            return { next: function() {
              return e2 && o2 >= e2.length && (e2 = void 0), { value: e2 && e2[o2++], done: !e2 };
            } };
          throw new TypeError(t2 ? "Object is not iterable." : "Symbol.iterator is not defined.");
        };
        t.__esModule = true, t.Cookie = void 0;
        var r = function() {
          function e2() {
          }
          return e2.get = function(e3) {
            var t2, n2, r2 = encodeURIComponent(e3) + "=", i = document.cookie.split("; ");
            try {
              for (var s = o(i), a = s.next(); !a.done; a = s.next()) {
                var u = a.value;
                if (u.startsWith(r2))
                  return decodeURIComponent(u.substring(r2.length));
              }
            } catch (c) {
              t2 = { error: c };
            } finally {
              try {
                a && !a.done && (n2 = s["return"]) && n2.call(s);
              } finally {
                if (t2)
                  throw t2.error;
              }
            }
            return null;
          }, e2.set = function(e3, t2, n2, o2, r2, i) {
            void 0 === r2 && (r2 = "/"), void 0 === i && (i = false);
            var s = encodeURIComponent(e3) + "=" + encodeURIComponent(t2);
            n2 instanceof Date && (s += "; expires=" + n2.toGMTString()), r2 && (s += "; path=" + r2), o2 && (s += "; domain=" + o2), i && (s += "; secure"), document.cookie = s;
          }, e2.remove = function(t2, n2, o2, r2) {
            void 0 === o2 && (o2 = "/"), void 0 === r2 && (r2 = false), e2.set(t2, "", /* @__PURE__ */ new Date(0), n2, o2, r2);
          }, e2;
        }();
        t.Cookie = r;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.messageCreator = void 0;
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = g(n(18)), i = g(n(70)), s = g(n(71)), a = g(n(72)), u = g(n(20)), c = g(n(73)), l = g(n(74)), f = g(n(75)), p = g(n(76)), d = g(n(77)), h = g(n(78)), y = g(n(39)), v = g(n(21)), b = g(n(79)), m = n(15);
        function g(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        function w(e2, t2, n2) {
          return t2 in e2 ? Object.defineProperty(e2, t2, { value: n2, enumerable: true, configurable: true, writable: true }) : e2[t2] = n2, e2;
        }
        var _ = new (function() {
          function e2() {
            var t2;
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.messageTypes = (w(t2 = {}, m.Framework.NATIVE_APPLET_WX, { image: i["default"], file: r["default"], audio: s["default"], video: a["default"], text: y["default"] }), w(t2, m.Framework.UNIAPP, { image: f["default"], file: u["default"], audio: c["default"], video: l["default"], text: y["default"] }), w(t2, m.Framework.UNKNOWN, { image: p["default"], file: v["default"], audio: d["default"], video: h["default"], text: y["default"] }), t2);
          }
          return o(e2, [{ key: "create", value: function(e3, t2) {
            var n2 = m.FrameworkDetector.currentFramework(), o2 = this.messageTypes[n2][e3];
            return o2 ? new o2(t2) : new b["default"](t2);
          } }]), e2;
        }())();
        t.messageCreator = _;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.str = void 0;
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(35);
        var i = new (function() {
          function e2() {
            !function(e3, t2) {
              if (!(e3 instanceof t2))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2);
          }
          return o(e2, [{ key: "fileExtension", value: function(e3, t2) {
            if (r.calibrator.isString(e3))
              try {
                var n2 = e3.split(t2);
                return n2[n2.length - 1];
              } catch (o2) {
                throw Error(o2);
              }
          } }]), e2;
        }())();
        t.str = i;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = function l(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : l(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, i = u(n(18)), s = u(n(2)), a = n(6);
        function u(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var c = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, i["default"]), o(t2, [{ key: "validate", value: function(e3) {
            if (r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3), !a.calibrator.isDef(e3.file.tempFiles) || 0 == e3.file.tempFiles[0].length)
              throw Error("tempFiles is empty.");
          } }, { key: "setType", value: function(e3) {
            this.type = s["default"].image;
          } }, { key: "setFile", value: function(e3) {
            var t3 = "chooseMedia:ok" == e3.errMsg ? e3.tempFiles[0].tempFilePath : e3.tempFiles[0].path;
            e3.tempFiles[0].path = t3, this.file = e3;
          } }, { key: "setPayload", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3);
            var n2 = this, o2 = e3.file.tempFiles[0], i2 = "chooseMedia:ok" == e3.file.errMsg ? o2.tempFilePath : o2.path;
            this.payload.url = i2, this.payload.size = o2.size, this.payload.width = "", this.payload.height = "", this.payload.contentType = "";
            var s2 = a.calibrator.isEmpty(o2.name) || o2.name == void 0 ? i2 : o2.name;
            this.payload.name = "wx-image." + a.str.fileExtension(s2, "."), this.payload.contentType = "image/" + a.str.fileExtension(s2, "."), wx.getImageInfo({ src: i2, success: function(e4) {
              n2.payload.width = e4.width, n2.payload.height = e4.height;
            } });
          } }]), t2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = function l(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : l(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, i = u(n(18)), s = u(n(2)), a = n(6);
        function u(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var c = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, i["default"]), o(t2, [{ key: "validate", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3);
          } }, { key: "setType", value: function(e3) {
            this.type = s["default"].audio;
          } }, { key: "setPayload", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3);
            var n2 = e3.file.tempFilePath;
            this.payload.url = n2, this.payload.duration = e3.file.duration / 1e3, this.payload.size = e3.file.fileSize;
            var o2 = a.calibrator.isEmpty(e3.file.name) || e3.file.name == void 0 ? n2 : e3.file.name;
            this.payload.contentType = "audio/" + a.str.fileExtension(o2, "."), this.payload.name = "wx-audio." + a.str.fileExtension(o2, ".");
          } }]), t2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = u(n(18)), i = u(n(2)), s = n(0), a = n(6);
        function u(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var c = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, r["default"]), o(t2, [{ key: "validate", value: function(e3) {
            (function n2(e4, t3, o2) {
              null === e4 && (e4 = Function.prototype);
              var r2 = Object.getOwnPropertyDescriptor(e4, t3);
              if (r2 === void 0) {
                var i2 = Object.getPrototypeOf(e4);
                return null === i2 ? void 0 : n2(i2, t3, o2);
              }
              if ("value" in r2)
                return r2.value;
              var s2 = r2.get;
              return s2 === void 0 ? void 0 : s2.call(o2);
            })(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3);
          } }, { key: "setType", value: function(e3) {
            this.type = i["default"].video;
          } }, { key: "setFile", value: function(e3) {
            this.file = "chooseMedia:ok" == e3.errMsg ? e3.tempFiles[0] : e3;
          } }, { key: "setPayload", value: function(e3) {
            this.payload = /* @__PURE__ */ Object.create(null);
            var t3 = /* @__PURE__ */ Object.create(null), n2 = /* @__PURE__ */ Object.create(null), o2 = "chooseMedia:ok" == e3.file.errMsg ? e3.file.tempFiles[0] : e3.file, r2 = o2.duration, i2 = o2.height, u2 = o2.size, c2 = o2.tempFilePath, l = o2.thumbTempFilePath, f = o2.width, p = o2.name, d = p === void 0 ? "" : p, h = s.calibrator.isEmpty(d) ? c2 : d;
            t3.contentType = "video/" + a.str.fileExtension(h, "."), t3.name = "wx-video." + a.str.fileExtension(h, "."), t3.url = c2, t3.width = n2.width = f, t3.height = n2.height = i2, t3.size = u2, t3.duration = r2, n2.url = l, n2.contentType = "image/jpg", n2.name = "wx-thumbnail.jpg", this.payload.video = t3, this.payload.thumbnail = n2;
          } }]), t2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = function l(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : l(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, i = u(n(20)), s = u(n(2)), a = n(6);
        function u(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var c = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, i["default"]), o(t2, [{ key: "validate", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3);
          } }, { key: "setType", value: function(e3) {
            this.type = s["default"].audio;
          } }, { key: "setPayload", value: function(e3) {
            var n2 = this;
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3);
            var o2 = this, i2 = e3.file.tempFilePath;
            this.payload.url = i2;
            var s2 = a.calibrator.isEmpty(e3.file.name) || e3.file.name == void 0 ? i2 : e3.file.name;
            if (this.payload.contentType = "audio/" + a.str.fileExtension(s2, "."), this.payload.name = "uni-audio." + a.str.fileExtension(s2, "."), a.calibrator.isDef(e3.file.duration))
              this.payload.duration = e3.file.duration / 1e3;
            else {
              this.payload.duration = 0;
              var u2 = uni.createInnerAudioContext();
              u2.src = i2, u2.onCanplay(function(e4) {
                o2.payload.duration = u2.duration, u2.destroy();
              });
            }
            uni.getFileInfo({ filePath: i2, success: function(e4) {
              n2.payload.size = e4.size;
            } });
          } }]), t2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = a(n(20)), i = a(n(2)), s = n(6);
        function a(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var u = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, r["default"]), o(t2, [{ key: "validate", value: function(e3) {
            (function n2(e4, t3, o2) {
              null === e4 && (e4 = Function.prototype);
              var r2 = Object.getOwnPropertyDescriptor(e4, t3);
              if (r2 === void 0) {
                var i2 = Object.getPrototypeOf(e4);
                return null === i2 ? void 0 : n2(i2, t3, o2);
              }
              if ("value" in r2)
                return r2.value;
              var s2 = r2.get;
              return s2 === void 0 ? void 0 : s2.call(o2);
            })(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3);
          } }, { key: "setType", value: function(e3) {
            this.type = i["default"].video;
          } }, { key: "setPayload", value: function(e3) {
            var t3 = /* @__PURE__ */ Object.create(null), n2 = /* @__PURE__ */ Object.create(null);
            this.payload = /* @__PURE__ */ Object.create(null);
            var o2 = e3.file, r2 = o2.duration, i2 = o2.height, a2 = o2.size, u2 = o2.tempFilePath, c = o2.width, l = o2.name, f = l === void 0 ? "" : l, p = s.calibrator.isEmpty(f) ? u2 : f;
            t3.contentType = "video/" + s.str.fileExtension(p, "."), t3.name = "uni-video." + s.str.fileExtension(p, "."), t3.size = a2, t3.duration = r2, t3.url = n2.url = u2, t3.width = n2.width = c, t3.height = n2.height = i2, n2.contentType = "image/jpg", n2.name = "wx-thumbnail.jpg", this.payload.video = t3, this.payload.thumbnail = n2;
          } }]), t2;
        }();
        t["default"] = u;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = function l(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : l(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, i = u(n(20)), s = n(6), a = u(n(2));
        function u(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var c = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, i["default"]), o(t2, [{ key: "validate", value: function(e3) {
            if (r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3), !s.calibrator.isDef(e3.file.tempFiles) || 0 == e3.file.tempFiles[0].length)
              throw Error("tempFiles is empty.");
          } }, { key: "setType", value: function(e3) {
            this.type = a["default"].image;
          } }, { key: "setPayload", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3);
            var n2 = this, o2 = e3.file.tempFiles[0];
            this.payload.url = o2.path, this.payload.size = o2.size, this.payload.width = "", this.payload.height = "";
            var i2 = s.calibrator.isEmpty(o2.name) || o2.name == void 0 ? o2.path : o2.name;
            this.payload.contentType = "image/" + s.str.fileExtension(i2, "."), this.payload.name = "uni-image." + s.str.fileExtension(i2, "."), uni.getImageInfo({ src: o2.path, success: function(e4) {
              n2.payload.width = e4.width, n2.payload.height = e4.height;
            } });
          } }]), t2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = function c(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : c(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, i = a(n(21)), s = a(n(2));
        function a(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var u = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, i["default"]), o(t2, [{ key: "validate", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3);
            var n2 = ["gif", "jpg", "png", "jpeg"];
            if (!n2.find(function(t3) {
              return t3 == e3.file.type.split("/")[1].toLowerCase();
            }))
              throw Error("Only " + n2.join(",") + " is supported image.");
          } }, { key: "setType", value: function(e3) {
            this.type = s["default"].image;
          } }, { key: "setPayload", value: function(e3) {
            var n2 = this;
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3);
            var o2 = window.URL || window.webkitURL, i2 = new Image();
            i2.src = o2.createObjectURL(e3.file), i2.onload = function() {
              n2.payload.width = i2.width, n2.payload.height = i2.height, o2.revokeObjectURL(i2.src);
            };
          } }]), t2;
        }();
        t["default"] = u;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = function c(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : c(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, i = a(n(21)), s = a(n(2));
        function a(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var u = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, i["default"]), o(t2, [{ key: "validate", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3);
            var n2 = ["mp3", "ogg", "wav", "wma", "ape", "acc", "mpeg"];
            if (!n2.find(function(t3) {
              return t3 == e3.file.type.split("/")[1].toLowerCase();
            }))
              throw Error("Only " + n2.join(",") + " is supported audio.");
          } }, { key: "setType", value: function(e3) {
            this.type = s["default"].audio;
          } }, { key: "setPayload", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "setPayload", this).call(this, e3);
            var n2 = this, o2 = window.URL || window.webkitURL, i2 = document.createElement("audio");
            i2.src = o2.createObjectURL(e3.file), i2.onloadedmetadata = function() {
              n2.payload.duration = i2.duration, o2.revokeObjectURL(i2.src);
            };
          } }]), t2;
        }();
        t["default"] = u;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = s(n(21)), i = s(n(2));
        function s(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var a = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, r["default"]), o(t2, [{ key: "validate", value: function(e3) {
            (function o2(e4, t3, n3) {
              null === e4 && (e4 = Function.prototype);
              var r2 = Object.getOwnPropertyDescriptor(e4, t3);
              if (r2 === void 0) {
                var i2 = Object.getPrototypeOf(e4);
                return null === i2 ? void 0 : o2(i2, t3, n3);
              }
              if ("value" in r2)
                return r2.value;
              var s2 = r2.get;
              return s2 === void 0 ? void 0 : s2.call(n3);
            })(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "validate", this).call(this, e3);
            var n2 = ["avi", "mov", "rmvb", "rm", "flv", "mp4", "3gp", "quicktime"];
            if (!n2.find(function(t3) {
              return t3 == e3.file.type.split("/")[1].toLowerCase();
            }))
              throw Error("Only " + n2.join(",") + " is supported video.");
          } }, { key: "setType", value: function(e3) {
            this.type = i["default"].video;
          } }, { key: "setPayload", value: function(e3) {
            this.payload = /* @__PURE__ */ Object.create(null);
            var t3 = /* @__PURE__ */ Object.create(null), n2 = /* @__PURE__ */ Object.create(null);
            t3.contentType = e3.file.type, t3.size = e3.file.size, t3.duration = 0, t3.url = n2.url = "", t3.name = e3.file.name, t3.width = n2.width = 0, t3.height = n2.height = 0, n2.contentType = "image/jpg", this.payload.video = t3, this.payload.thumbnail = n2;
            var o2 = this, r2 = window.URL || window.webkitURL, i2 = document.createElement("video"), s2 = r2.createObjectURL(e3.file);
            i2.src = s2, i2.onloadedmetadata = function() {
              o2.payload.video.duration = i2.duration, o2.payload.video.width = o2.payload.thumbnail.width = i2.videoWidth, o2.payload.video.height = o2.payload.thumbnail.height = i2.videoHeight, o2.payload.video.url = s2, o2.payload.thumbnail.url = function(e4) {
                var t4 = document.createElement("canvas");
                return t4.width = e4.videoWidth, t4.height = e4.videoHeight, t4.getContext("2d").drawImage(e4, 0, 0, t4.width, t4.height), t4.toDataURL("image/png");
              }(i2), r2.revokeObjectURL(i2.src);
            };
          } }]), t2;
        }();
        t["default"] = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(14), s = (o = i) && o.__esModule ? o : { "default": o }, a = n(0);
        var u = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, s["default"]), r(t2, [{ key: "setType", value: function(e3) {
            if (!a.calibrator.isStringOrNumber(e3.type))
              throw Error("type require a string or number.");
            if (a.calibrator.isEmpty(e3.type))
              throw Error("type is empty.");
            this.type = e3.type;
          } }, { key: "setPayload", value: function(e3) {
            if (a.calibrator.isEmpty(e3.payload))
              throw Error("payload is empty.");
            if (!a.calibrator.isPlainObject(e3.payload) && !a.calibrator.isStringOrNumber(e3.payload))
              throw Error("payload require object | string | number.");
            this.payload = e3.payload;
          } }]), t2;
        }();
        t["default"] = u;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = d(n(81)), i = d(n(3)), s = d(n(1)), a = n(5), u = d(n(19)), c = n(7), l = d(n(14)), f = n(0), p = n(4);
        function d(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var h = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.bulletMessageBuilder = null, this.im = t2, this.bulletMessageBuilder = new r["default"](t2);
          }
          return o(e2, [{ key: "send", value: function(e3, t2, n2) {
            var o2 = this;
            return new Promise(function(r2, c2) {
              t2.status === u["default"]["new"] ? (t2.status = u["default"].sending, o2.bulletMessageBuilder.build(e3, t2, n2).then(function(e4) {
                var n3 = new i["default"]({ name: a.EmitType.publishIM, params: e4, permission: s["default"].WRITE, singleTimeout: p.SocketTimeout.commonRequestSingle, totalTimeout: p.SocketTimeout.commonRequestTotal, fail: function(e5) {
                  t2.status = u["default"].fail, c2({ code: e5.resultCode || 408, content: e5.content || "Failed to send private message." });
                }, success: function(e5) {
                  t2.status = u["default"].success, 200 == e5.resultCode ? r2({ code: 200, content: e5.content }) : c2(e5);
                } });
                o2.im._goEasySocket.emit(n3);
              })["catch"](function(e4) {
                c2({ code: e4.code || 400, content: e4.content || e4 });
              })) : c2({ code: 400, content: "Please create a new message, a message can only be sent once" });
            });
          } }, { key: "sendMessage", value: function(e3) {
            var t2 = this, n2 = this.im;
            return new Promise(function(o2, r2) {
              if (e3 instanceof l["default"])
                if (e3.status === u["default"]["new"]) {
                  e3.status = u["default"].sending;
                  var d2 = e3.to;
                  if (delete e3.to, d2)
                    if (!d2.type || d2.type != c.ConversationType.GROUP && d2.type != c.ConversationType.PRIVATE)
                      r2({ code: 400, content: "message require property to.type" });
                    else if (d2.id)
                      if (d2.data && f.calibrator.isFunction(d2.data))
                        r2({ code: 400, content: "to.data can not be function" });
                      else {
                        var h2 = e3.notification;
                        if (h2) {
                          if (f.calibrator.isObject(h2)) {
                            if (f.calibrator.isEmpty(h2.title))
                              return void r2({ code: 400, content: "notification title is required" });
                            if (!f.calibrator.isString(h2.title))
                              return void r2({ code: 400, content: "notification title must be string" });
                            if (f.calibrator.isEmpty(e3.notification.body))
                              return void r2({ code: 400, content: "notification body is required" });
                            if (!f.calibrator.isString(e3.notification.body))
                              return void r2({ code: 400, content: "notification body must be string" });
                          } else if (f.calibrator.isPrimitive(e3.notification))
                            return void r2({ code: 400, content: "notification must be an json object" });
                        }
                        d2.data || (d2.data = {}), n2._conversations.updateByOutMessage(e3, d2.type, d2.id, d2.data), t2.bulletMessageBuilder.build(d2.id, e3, d2.type).then(function(t3) {
                          t3.d = JSON.stringify(d2.data);
                          var c2 = new i["default"]({ name: a.EmitType.publishIM, params: t3, permission: s["default"].WRITE, singleTimeout: p.SocketTimeout.commonRequestSingle, totalTimeout: p.SocketTimeout.commonRequestTotal, fail: function(t4) {
                            e3.status = u["default"].fail, r2({ code: t4.resultCode || 408, content: t4.content || "Failed to send private message." });
                          }, success: function(t4) {
                            e3.status = u["default"].success, e3.timestamp = t4.content.timestamp, o2(e3), n2._conversations.updateByOutMessage(e3, d2.type, d2.id, d2.data);
                          } });
                          n2._goEasySocket.emit(c2);
                        })["catch"](function(t3) {
                          e3.status = u["default"].fail, r2({ code: t3.code || 400, content: t3.content || t3 });
                        });
                      }
                    else
                      r2({ code: 400, content: "message require property to.id" });
                  else
                    r2({ code: 400, content: "message require property to." });
                } else
                  r2({ code: 400, content: "Please create a new message, a message can only be sent once" });
              else
                r2({ code: 400, content: "it is invalid message" });
            });
          } }]), e2;
        }();
        t["default"] = h;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = s(n(82)), i = s(n(83));
        s(n(2));
        function s(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var a = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2;
          }
          return o(e2, [{ key: "build", value: function(e3, t2, n2) {
            var o2 = this;
            return new Promise(function(s2, a2) {
              var u = new r["default"]({ to: e3, message: t2, conversationType: n2 }), c = t2.type;
              new i["default"](c, o2.im).build(t2).then(function(e4) {
                u.p = JSON.stringify(e4), s2(u);
              })["catch"](function(e4) {
                a2(e4);
              });
            });
          } }]), e2;
        }();
        t["default"] = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(6), i = c(n(14)), s = c(n(39)), a = c(n(2)), u = n(11);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.mt = null, this.to = null, this.p = null, this.t = null, this.guid = null, this.nt = null, this.validate(t2.to, t2.message), this.mt = t2.message.type, this.to = t2.to, this.t = t2.conversationType, this.guid = t2.message.messageId, this.p = t2.message.payload, this.nt = t2.message.notification;
          }
          return o(e2, [{ key: "validate", value: function(e3, t2) {
            if (!(t2 instanceof i["default"]))
              throw Error("createMessage first.");
            if (r.calibrator.isEmpty(e3))
              throw Error("userId is empty.");
            if (!r.calibrator.isStringOrNumber(e3))
              throw Error("userId should be a string or number.");
            if (u.IM.userId == e3)
              throw Error("userId can not be the same as your id.");
            if (t2.type == a["default"].text) {
              if (!(t2 instanceof s["default"]))
                throw Error("it is not textMessage");
              if (JSON.stringify(t2.payload).length > 3072)
                throw Error("message-length limit 3kb");
            }
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = n(84), r = a(n(85)), i = a(n(41)), s = a(n(2));
        function a(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        t["default"] = function u(e2, t2) {
          return function(e3, t3) {
            if (!(e3 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, u), e2 == s["default"].video ? new r["default"](t2) : e2 == s["default"].audio || e2 == s["default"].image || e2 == s["default"].file ? new i["default"](t2) : o.simplePayloadBuilder;
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.simplePayloadBuilder = void 0;
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(40), s = (o = i) && o.__esModule ? o : { "default": o };
        var a = new (function(e2) {
          function t2() {
            return function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e3, t3) {
              if (!e3)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e3 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, s["default"]), r(t2, [{ key: "build", value: function(e3) {
            return new Promise(function(t3, n2) {
              try {
                t3(e3.payload);
              } catch (o2) {
                n2(o2);
              }
            });
          } }]), t2;
        }())();
        t.simplePayloadBuilder = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = s(n(41)), i = s(n(42));
        function s(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var a = function(e2) {
          function t2(e3) {
            return function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this, e3));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, r["default"]), o(t2, [{ key: "build", value: function(e3) {
            var t3 = this;
            return new Promise(function(n2, o2) {
              var r2 = new i["default"]();
              t3.upload(e3).then(function(t4) {
                var o3 = t4.content;
                r2 = e3.payload;
                var i2 = "?x-oss-process=video/snapshot,t_0000,f_jpg,w_" + e3.payload.video.width + ",m_fast,ar_auto";
                r2.video.url = t4.content.url, r2.thumbnail.url = t4.content.url + i2, r2.video.name = t4.content.newFileName, n2(r2);
              })["catch"](function(e4) {
                o2(e4);
              });
            });
          } }]), t2;
        }();
        t["default"] = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.fileUploader = t.FileUploader = void 0;
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(87), i = n(88), s = n(89), a = n(15);
        function u(e2, t2, n2) {
          return t2 in e2 ? Object.defineProperty(e2, t2, { value: n2, enumerable: true, configurable: true, writable: true }) : e2[t2] = n2, e2;
        }
        var c = new (t.FileUploader = function() {
          function e2() {
            var t2;
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.uploader = (u(t2 = {}, a.Framework.UNIAPP, r.uniAppFileUploader), u(t2, a.Framework.NATIVE_APPLET_WX, i.wxFileUploader), u(t2, a.Framework.UNKNOWN, s.htmlFileUploader), t2);
          }
          return o(e2, [{ key: "upload", value: function(e3, t2) {
            var n2 = a.FrameworkDetector.currentFramework();
            return this.uploader[n2].upload(e3, t2);
          } }]), e2;
        }())();
        t.fileUploader = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.uniAppFileUploader = void 0;
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(26), s = (o = i) && o.__esModule ? o : { "default": o };
        var a = new (function(e2) {
          function t2() {
            return function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e3, t3) {
              if (!e3)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e3 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, s["default"]), r(t2, [{ key: "upload", value: function(e3, t3) {
            var n2 = this;
            try {
              return new Promise(function(o2, r2) {
                uni.uploadFile({ url: e3.host, filePath: n2.getTempFilePath(e3), name: "file", formData: e3.parameters, success: function(t4) {
                  if (200 === t4.statusCode) {
                    var n3 = e3.payload;
                    n3.message = t4.errMsg, o2({ code: 200, content: n3 });
                  } else
                    r2({ code: t4.statusCode, content: t4.errMsg });
                }, fail: function(e4) {
                  r2({ code: 500, content: e4.errMsg });
                } }).onProgressUpdate(function(e4) {
                  t3 && t3(e4);
                });
              });
            } catch (o2) {
              return new Promise(function(e4, t4) {
                t4({ code: 500, content: o2 });
              });
            }
          } }, { key: "getTempFilePath", value: function(e3) {
            var t3 = e3.file || e3.fileRes;
            return Array.isArray(t3.tempFiles) ? t3.tempFiles[0].path : t3.tempFilePath;
          } }]), t2;
        }())();
        t.uniAppFileUploader = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.wxFileUploader = void 0;
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(26), s = (o = i) && o.__esModule ? o : { "default": o };
        var a = new (function(e2) {
          function t2() {
            return function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e3, t3) {
              if (!e3)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e3 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).apply(this, arguments));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, s["default"]), r(t2, [{ key: "upload", value: function(e3, t3) {
            var n2 = this;
            try {
              return new Promise(function(o2, r2) {
                wx.uploadFile({ url: e3.host, filePath: n2.getTempFilePath(e3), name: "file", formData: e3.parameters, success: function(t4) {
                  if (200 === t4.statusCode) {
                    var n3 = e3.payload;
                    n3.message = t4.errMsg, o2({ code: 200, content: n3 });
                  } else
                    r2({ code: t4.statusCode, content: t4.errMsg });
                }, fail: function(e4) {
                  r2({ code: 500, content: e4.errMsg });
                } }).onProgressUpdate(function(e4) {
                  t3 && t3(e4);
                });
              });
            } catch (o2) {
              return new Promise(function(e4, t4) {
                t4({ code: 500, content: o2 });
              });
            }
          } }, { key: "getTempFilePath", value: function(e3) {
            var t3 = e3.file || e3.fileRes;
            return Array.isArray(t3.tempFiles) ? t3.tempFiles[0].path : t3.tempFilePath;
          } }]), t2;
        }())();
        t.wxFileUploader = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.htmlFileUploader = void 0;
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(26), s = (o = i) && o.__esModule ? o : { "default": o };
        var a = new (function(e2) {
          function t2() {
            return function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e3, t3) {
              if (!e3)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e3 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, s["default"]), r(t2, [{ key: "upload", value: function(e3, t3) {
            try {
              return new Promise(function(n2, o2) {
                var r2 = new XMLHttpRequest();
                for (var i2 in r2.open("post", e3.host, true), e3.headers)
                  r2.setRequestHeader(i2, e3.headers[i2]);
                r2.upload.onprogress = function(e4) {
                  t3 && t3(e4);
                }, r2.upload.onloadstart = function(e4) {
                  t3 && t3(e4);
                }, r2.upload.onloadend = function(e4) {
                  t3 && t3(e4);
                };
                var s2 = new FormData();
                for (var a2 in e3.parameters)
                  "fileRes" == a2 ? s2.append("file", e3.parameters[a2]) : s2.append(a2, e3.parameters[a2]);
                r2.send(s2), r2.onreadystatechange = function() {
                  if (4 == r2.readyState)
                    if (r2.status >= 200 && r2.status < 300 || 304 == r2.status) {
                      var t4 = e3.payload;
                      t4.message = r2.responseText, n2({ code: 200, content: t4 });
                    } else
                      o2({ code: r2.status, content: r2.responseText });
                };
              });
            } catch (n2) {
              return new Promise(function(e4, t4) {
                t4({ code: 500, content: n2 });
              });
            }
          } }]), t2;
        }())();
        t.htmlFileUploader = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = s(n(91)), i = s(n(95));
        function s(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var a = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.uploadTokenResolver = null, this.uploadTokenResolver = new i["default"](t2);
          }
          return o(e2, [{ key: "build", value: function(e3, t2, n2) {
            var o2 = this;
            return new Promise(function(i2, s2) {
              o2.uploadTokenResolver.resolve(t2).then(function(t3) {
                var o3 = t3.content;
                i2(new r["default"](o3.vendor).build(o3, e3, n2));
              })["catch"](function(e4) {
                s2(e4);
              });
            });
          } }]), e2;
        }();
        t["default"] = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = n(92), r = n(93), i = n(94);
        t["default"] = function s(e2) {
          return function(e3, t2) {
            if (!(e3 instanceof t2))
              throw new TypeError("Cannot call a class as a function");
          }(this, s), e2 == o.OssType.aliYun ? r.aliYunOSSRequestBuilder : i.qiNiuYunOSSRequestBuilder;
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t.OssType = { aliYun: "ALI", qiNiu: "QN" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.aliYunOSSRequestBuilder = void 0;
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = a(n(44)), i = a(n(45)), s = a(n(2));
        function a(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var u = function(e2) {
          function t2() {
            return function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e3, t3) {
              if (!e3)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e3 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, i["default"]), o(t2, [{ key: "url", value: function(e3) {
            return e3.host + "/" + e3.dir + "/" + this.newFileName(e3);
          } }, { key: "build", value: function(e3, t3, n2) {
            var o2 = { key: e3.dir + "/" + this.newFileName(e3), OSSAccessKeyId: e3.accessKeyId, policy: e3.policy, signature: e3.signature, success_action_status: "200", fileRes: t3 };
            s["default"].file === n2 && (o2 = { key: e3.dir + "/" + this.newFileName(e3), OSSAccessKeyId: e3.accessKeyId, policy: e3.policy, signature: e3.signature, success_action_status: "200", "Content-Disposition": "attachment;filename=" + t3.name, fileRes: t3 });
            var i2 = { newFileName: this.newFileName(e3), url: this.url(e3) };
            return new r["default"](e3.host, null, o2, t3, i2);
          } }]), t2;
        }();
        t["default"] = u;
        var c = new u();
        t.aliYunOSSRequestBuilder = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.qiNiuYunOSSRequestBuilder = void 0;
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = s(n(45)), i = s(n(44));
        function s(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var a = new (function(e2) {
          function t2() {
            return function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2), function(e3, t3) {
              if (!e3)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e3 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this));
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, r["default"]), o(t2, [{ key: "url", value: function(e3) {
            return e3.downloadUrl;
          } }, { key: "build", value: function(e3, t3) {
            var n2 = { key: this.newFileName(e3), token: e3.token, file: t3 }, o2 = { newFileName: this.newFileName(e3), url: this.url(e3) };
            return new i["default"](e3.host, null, n2, t3, o2);
          } }]), t2;
        }())();
        t.qiNiuYunOSSRequestBuilder = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = a(n(3)), i = a(n(1)), s = n(4);
        function a(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var u = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2;
          }
          return o(e2, [{ key: "resolve", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              var a2 = new r["default"]({ name: "uploadToken", params: { filename: e3 }, permission: i["default"].WRITE, singleTimeout: s.SocketTimeout.commonRequestSingle, totalTimeout: s.SocketTimeout.commonRequestTotal, fail: function(e4) {
                o2(e4);
              }, success: function(e4) {
                200 == e4.code ? n2(e4) : o2(e4);
              } });
              t2.im._goEasySocket.emit(a2);
            });
          } }]), e2;
        }();
        t["default"] = u;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(6), i = c(n(3)), s = c(n(1)), a = n(5), u = n(4);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2;
          }
          return o(e2, [{ key: "history", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              t2.transformOptions(e3);
              var r2 = new i["default"]({ name: a.EmitType.imHistory, params: e3, permission: s["default"].READ, singleTimeout: u.SocketTimeout.commonQuerySingle, totalTimeout: u.SocketTimeout.commonQueryTotal, fail: function(e4) {
                o2({ code: e4.code || 408, content: e4.content || "Failed to query message" });
              }, success: function(r3) {
                if (200 == r3.code) {
                  var i2 = t2.transformHistories(r3, e3);
                  n2({ code: 200, content: i2 });
                } else
                  o2(r3);
              } });
              t2.im._goEasySocket.emit(r2);
            });
          } }, { key: "transformOptions", value: function(e3) {
            if (!r.calibrator.isObject(e3) || !r.calibrator.isDef(e3.friendId) && !r.calibrator.isDef(e3.groupId))
              throw Error("friendId or groupId is not define.");
            if (r.calibrator.isDef(e3.friendId) && r.calibrator.isDef(e3.groupId))
              throw Error("only contain friendId or groupId.");
            if (r.calibrator.isDef(e3.limit) || (e3.limit = 10), e3.limit > 30 && (e3.limit = 30), r.calibrator.isDef(e3.friendId)) {
              if (!r.calibrator.isStringOrNumber(e3.friendId))
                throw Error("TypeError: friendId require string or number.");
              r.calibrator.isNumber(e3.friendId) && (e3.friendId = e3.friendId.toString());
            } else {
              if (!r.calibrator.isStringOrNumber(e3.groupId))
                throw Error("TypeError: groupId require string or number.");
              r.calibrator.isNumber(e3.groupId) && (e3.groupId = e3.groupId.toString());
            }
            return e3;
          } }, { key: "transformHistories", value: function(e3, t2) {
            var n2 = [];
            return e3 && e3.content && e3.content.map(function(e4) {
              var o2 = /* @__PURE__ */ Object.create(null);
              o2.messageId = e4.i, o2.timestamp = e4.ts, o2.senderId = e4.s, o2.type = e4.mt, o2.payload = JSON.parse(e4.p), t2.groupId && e4.d && (o2.senderData = JSON.parse(e4.d)), n2.push(o2);
            }), n2;
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = p(n(3)), i = n(5), s = p(n(1)), a = n(4), u = n(7), c = p(n(16)), l = n(0), f = n(10);
        function p(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var d = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2, t2._iMReceiver.addIMMessageObserver(this.newNewMessageReceived.bind(this));
          }
          return o(e2, [{ key: "newNewMessageReceived", value: function(e3) {
            if (e3.t === u.ConversationType.GROUP) {
              var t2 = c["default"].assemble(e3);
              this.im._event.notify(f.ImEventType.GROUP_MESSAGE_RECEIVED, t2);
            }
          } }, { key: "subscribe", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              if (Array.isArray(e3) && 0 != e3.length) {
                for (var u2 = 0; u2 < e3.length; u2++) {
                  if (!l.calibrator.isStringOrNumber(e3[u2]))
                    return void o2({ code: 400, content: "TypeError: groups item require string or number." });
                  l.calibrator.isNumber(e3[u2]) && (e3[u2] = e3[u2].toString());
                }
                var c2 = new r["default"]({ name: i.EmitType.subscribeGroups, params: { groupIds: e3 }, permission: s["default"].WRITE, singleTimeout: a.SocketTimeout.commonInfiniteSingle, totalTimeout: a.SocketTimeout.commonInfiniteTotal, success: function() {
                  n2({ code: 200, content: "ok" });
                }, fail: function(e4) {
                  o2({ code: e4.resultCode || 408, content: e4.content || "Failed to subscribe group message" });
                } });
                t2.im._goEasySocket.emit(c2);
              } else
                o2({ code: 400, content: "TypeError: groups require array." });
            });
          } }, { key: "unsubscribe", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              if (l.calibrator.isStringOrNumber(e3)) {
                e3 = e3.toString();
                var u2 = new r["default"]({ name: i.EmitType.unsubscribeGroup, params: { groupId: e3 }, permission: s["default"].READ, singleTimeout: a.SocketTimeout.commonRequestSingle, totalTimeout: a.SocketTimeout.commonRequestTotal, success: function() {
                  n2({ code: 200, content: "ok" });
                }, fail: function(e4) {
                  o2({ code: e4.resultCode || 408, content: e4.content || "Failed to unsubscribe group message" });
                } });
                t2.im._goEasySocket.emit(u2);
              } else
                o2({ code: 400, content: "TypeError: channel require string or number." });
            });
          } }]), e2;
        }();
        t["default"] = d;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(16), s = (o = i) && o.__esModule ? o : { "default": o }, a = n(7), u = n(10);
        var c = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2, t2._iMReceiver.addIMMessageObserver(this.onNewMessageReceived.bind(this));
          }
          return r(e2, [{ key: "onNewMessageReceived", value: function(e3) {
            if (e3.t === a.ConversationType.PRIVATE) {
              var t2 = s["default"].assemble(e3);
              this.im._event.notify(u.ImEventType.PRIVATE_MESSAGE_RECEIVED, t2);
            }
          } }]), e2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = c(n(3)), i = n(5), s = c(n(1)), a = n(4), u = n(0);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2;
          }
          return o(e2, [{ key: "get", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              if (u.calibrator.isStringOrNumber(e3)) {
                u.calibrator.isNumber(e3) && (e3 = e3.toString());
                var c2 = new r["default"]({ name: i.EmitType.imGroupOnlineCount, params: { groupId: e3 }, permission: s["default"].READ, singleTimeout: a.SocketTimeout.commonQuerySingle, totalTimeout: a.SocketTimeout.commonQueryTotal, fail: function(e4) {
                  o2(e4 || { code: 408, content: "Failed to query online group users" });
                }, success: function(e4) {
                  200 == e4.code ? n2(e4) : o2(e4);
                } });
                t2.im._goEasySocket.emit(c2);
              } else
                o2({ code: 400, content: "TypeError: groupId require string or number." });
            });
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = f(n(3)), i = f(n(1)), s = n(4), a = n(5), u = n(0), c = n(10), l = f(n(17));
        function f(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var p = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2, t2._goEasySocket.addMessageObserver(l["default"].groupPresence, this.newMessageReceived.bind(this));
          }
          return o(e2, [{ key: "presence", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              if (Array.isArray(e3) && 0 != e3.length) {
                for (var r2 = 0; r2 < e3.length; r2++) {
                  if (!u.calibrator.isStringOrNumber(e3[r2]))
                    return void o2({ code: 400, content: "TypeError: groupIds item require string or number." });
                  if (u.calibrator.isNumber(e3[r2]) && (e3[r2] = e3[r2].toString()), 0 == e3[r2].length)
                    return void o2({ code: 400, content: "TypeError: groupIds has empty item." });
                }
                var i2 = { groupIds: e3 };
                t2.emitRocket(a.EmitType.subscribeGroupPresence, i2, function() {
                  n2({ code: 200, content: "ok" });
                }, function(e4) {
                  o2({ code: e4.code || 408, content: e4.content || "Failed to subscribe group message" });
                }, s.SocketTimeout.commonInfiniteSingle, s.SocketTimeout.commonInfiniteTotal);
              } else
                o2({ code: 400, content: "TypeError: groupIds require array." });
            });
          } }, { key: "unPresence", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              if (u.calibrator.isStringOrNumber(e3)) {
                u.calibrator.isNumber(e3) && (e3 = e3.toString());
                var r2 = { groupId: e3 };
                t2.emitRocket(a.EmitType.unsubscribeGroupPresence, r2, function() {
                  n2({ code: 200, content: "ok" });
                }, function(e4) {
                  o2({ code: e4.code || 408, content: e4.content || "Failed to unsubscribe presence" });
                }, s.SocketTimeout.commonRequestSingle, s.SocketTimeout.commonRequestTotal);
              } else
                o2({ code: 400, content: "TypeError: groupId require string or number." });
            });
          } }, { key: "emitRocket", value: function(e3, t2, n2, o2, s2, a2) {
            var u2 = new r["default"]({ name: e3, params: t2, singleTimeout: s2, totalTimeout: a2, permission: i["default"].WRITE, success: n2, fail: o2 });
            this.im._goEasySocket.emit(u2);
          } }, { key: "newMessageReceived", value: function(e3) {
            var t2 = this, n2 = null;
            e3.c && (n2 = JSON.parse(e3.c)), n2 && n2.events && n2.events.map(function(e4) {
              var o2 = e4.userData ? JSON.parse(e4.userData) : {}, r2 = { time: e4.time, action: e4.action, groupOnlineCount: n2.userAmount, groupId: n2.groupId, id: e4.userId, data: o2 };
              t2.im._event.notify(c.ImEventType.GROUP_PRESENCE, r2);
            });
          } }]), e2;
        }();
        t["default"] = p;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = f(n(3)), i = f(n(1)), s = n(4), a = n(5), u = n(0), c = n(10), l = f(n(17));
        function f(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var p = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2, this.im._goEasySocket.addMessageObserver(l["default"].userPresence, this.newMessageReceived.bind(this));
          }
          return o(e2, [{ key: "presence", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              if (Array.isArray(e3) && 0 != e3.length) {
                for (var r2 = 0; r2 < e3.length; r2++) {
                  if (!u.calibrator.isStringOrNumber(e3[r2]))
                    return void o2({ code: 400, content: "TypeError: userIds item require string or number." });
                  if (u.calibrator.isNumber(e3[r2]) && (e3[r2] = e3[r2].toString()), 0 == e3[r2].length)
                    return void o2({ code: 400, content: "TypeError: userIds has empty item." });
                }
                var i2 = { userIds: e3 };
                t2.emitRocket(a.EmitType.subscribeUserPresence, i2, function() {
                  n2({ code: 200, content: "ok" });
                }, function(e4) {
                  o2({ code: e4.code || 408, content: e4.content || "Failed to subscribe group message" });
                }, s.SocketTimeout.commonInfiniteSingle, s.SocketTimeout.commonInfiniteTotal);
              } else
                o2({ code: 400, content: "TypeError: userIds require array." });
            });
          } }, { key: "unPresence", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              if (u.calibrator.isStringOrNumber(e3)) {
                u.calibrator.isNumber(e3) && (e3 = e3.toString());
                var r2 = { userId: e3 };
                t2.emitRocket(a.EmitType.unsubscribeUserPresence, r2, function() {
                  n2({ code: 200, content: "ok" });
                }, function(e4) {
                  o2({ code: e4.code || 408, content: e4.content || "Failed to unsubscribe presence" });
                }, s.SocketTimeout.commonRequestSingle, s.SocketTimeout.commonRequestTotal);
              } else
                o2({ code: 400, content: "TypeError: id require string or number." });
            });
          } }, { key: "emitRocket", value: function(e3, t2, n2, o2, s2, a2) {
            var u2 = new r["default"]({ name: e3, params: t2, singleTimeout: s2, totalTimeout: a2, permission: i["default"].WRITE, success: n2, fail: o2 });
            this.im._goEasySocket.emit(u2);
          } }, { key: "newMessageReceived", value: function(e3) {
            var t2 = this, n2 = [];
            e3.c && (n2 = JSON.parse(e3.c).events || []), n2.map(function(e4) {
              var n3 = e4.userData ? JSON.parse(e4.userData) : {}, o2 = { time: e4.time, action: e4.action, id: e4.userId, data: n3 };
              t2.im._event.notify(c.ImEventType.USER_PRESENCE, o2);
            });
          } }]), e2;
        }();
        t["default"] = p;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(5), i = c(n(3)), s = c(n(1)), a = n(4), u = n(0);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2;
          }
          return o(e2, [{ key: "hereNow", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              if (e3.userIds && Array.isArray(e3.userIds) && 0 != e3.userIds.length) {
                for (var c2 = 0; c2 < e3.userIds.length; c2++) {
                  if (!u.calibrator.isStringOrNumber(e3.userIds[c2]))
                    return void o2({ code: 400, content: "TypeError: userIds item require string or number." });
                  if (u.calibrator.isNumber(e3.userIds[c2]) && (e3.userIds[c2] = e3.userIds[c2].toString()), 0 == e3.userIds[c2].length)
                    return void o2({ code: 400, content: "TypeError: userIds has empty item." });
                }
                var l2 = new i["default"]({ name: r.EmitType.imHereNow, params: e3, permission: s["default"].READ, singleTimeout: a.SocketTimeout.commonQuerySingle, totalTimeout: a.SocketTimeout.commonQueryTotal, fail: function(e4) {
                  o2({ code: e4.resultCode || 408, content: e4.content || "Failed to query online users" });
                }, success: function(e4) {
                  if (200 == e4.code) {
                    var t3 = e4.content;
                    e4.content = t3.map(function(e5) {
                      var t4 = e5.userData ? JSON.parse(e5.userData) : {};
                      return { id: e5.userId, data: t4 };
                    }), n2(e4);
                  } else
                    o2(e4);
                } });
                t2.im._goEasySocket.emit(l2);
              } else
                o2({ code: 400, content: "TypeError: userIds require array." });
            });
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(5), i = c(n(3)), s = c(n(1)), a = n(4), u = n(6);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.im = t2;
          }
          return o(e2, [{ key: "hereNow", value: function(e3) {
            var t2 = this;
            return new Promise(function(n2, o2) {
              if (u.calibrator.isStringOrNumber(e3)) {
                u.calibrator.isNumber(e3) && (e3 = e3.toString());
                var c2 = new i["default"]({ name: r.EmitType.imGroupHereNow, params: { groupId: e3 }, permission: s["default"].READ, singleTimeout: a.SocketTimeout.commonQuerySingle, totalTimeout: a.SocketTimeout.commonQueryTotal, fail: function(e4) {
                  o2({ code: e4.resultCode || 408, content: e4.content || "Failed to query online group users" });
                }, success: function(e4) {
                  if (200 == e4.code) {
                    var t3 = e4.content;
                    e4.content = t3.map(function(e5) {
                      var t4 = e5.userData ? JSON.parse(e5.userData) : {};
                      return { id: e5.userId, data: t4 };
                    }), n2(e4);
                  } else
                    o2(e4);
                } });
                t2.im._goEasySocket.emit(c2);
              } else
                o2({ code: 400, content: "TypeError: groupId require string or number." });
            });
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(17), s = (o = i) && o.__esModule ? o : { "default": o }, a = n(46), u = n(27);
        var c = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.observers = [], this.im = t2, t2._goEasySocket.addMessageObserver(s["default"].imMessage, this.newNewMessageReceived.bind(this));
          }
          return r(e2, [{ key: "newNewMessageReceived", value: function(e3) {
            this.sendAck(e3), this.notify(e3), u.GoEasyEventCenter.fire(a.IM_INTERNAL_EVENTS.MESSAGE_RECEIVED, e3);
          } }, { key: "addIMMessageObserver", value: function(e3) {
            this.observers.push(e3);
          } }, { key: "sendAck", value: function(e3) {
            this.im._goEasySocket.sendAck("imAck", { publishGuid: e3.i });
          } }, { key: "notify", value: function(e3) {
            for (var t2 = 0; t2 < this.observers.length; t2++)
              this.observers[t2](e3);
          } }]), e2;
        }();
        t["default"] = c;
      }, function(e, t, n) {
        "use strict";
        t.__esModule = true, t.EmitterEventDriver = void 0;
        var o = n(12), r = function() {
          function e2() {
            this.emitter = new o();
          }
          return e2.prototype.on = function(e3, t2) {
            return this.emitter.on(e3, t2), this;
          }, e2.prototype.once = function(e3, t2) {
            return this.emitter.once(e3, t2), this;
          }, e2.prototype.off = function(e3, t2) {
            return this.emitter.off(e3, t2), this;
          }, e2.prototype.fire = function(e3, t2) {
            return this.emitter.emit(e3, t2), this;
          }, e2;
        }();
        t.EmitterEventDriver = r;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = c(n(3)), i = n(5), s = c(n(1)), a = n(4), u = n(7);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2(t2, n2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.userData = {}, this.groupData = {}, this.im = t2, this.putUserData(n2.id, n2.data);
          }
          return o(e2, [{ key: "putData", value: function(e3, t2, n2) {
            n2 || (n2 = {}), e3 == u.ConversationType.PRIVATE ? this.userData[t2] = n2 : this.groupData[t2] = n2;
          } }, { key: "putUserData", value: function(e3, t2) {
            this.userData[e3] = t2;
          } }, { key: "putGroupData", value: function(e3, t2) {
            this.groupData[e3] = t2;
          } }, { key: "loadData", value: function(e3, t2) {
            var n2 = this;
            return new Promise(function(o2, c2) {
              var l2 = void 0;
              if ((l2 = u.ConversationType.PRIVATE === t2 ? n2.userData : n2.groupData)[e3] && 0 != Object.keys(l2[e3]).length)
                o2(l2[e3]);
              else {
                var f = { targetId: e3, type: t2 }, p = new r["default"]({ name: i.EmitType.imData, params: f, permission: s["default"].READ, singleTimeout: a.SocketTimeout.commonQuerySingle, totalTimeout: a.SocketTimeout.commonQueryTotal, success: function(t3) {
                  t3.content ? l2[e3] = JSON.parse(t3.content) : l2[e3] = {}, o2(l2[e3]);
                }, fail: function(e4) {
                  c2(e4);
                } });
                n2.im._goEasySocket.emit(p);
              }
            });
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true }), t.Conversations = void 0;
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(38), i = n(11), s = n(10), a = n(23), u = y(n(3)), c = y(n(1)), l = n(4), f = n(5), p = n(0), d = y(n(16)), h = y(n(19));
        function y(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        t.Conversations = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.im = null, this.list = [], this.synchronized = false, this.im = t2, t2._iMReceiver.addIMMessageObserver(this.updateByInMessage.bind(this));
          }
          return o(e2, [{ key: "onUpdated", value: function() {
            var e3 = this;
            this.latestConversations().then(function() {
              e3.im._event.notify(s.ImEventType.CONVERSATIONS_UPDATED, { unreadTotal: e3.getUnreadTotal(e3.list), conversations: e3.list.slice(0) });
            });
          } }, { key: "latestConversations", value: function() {
            return this.synchronized ? this.loadLocalConversations() : this.loadServerConversations();
          } }, { key: "updateByInMessage", value: function(e3) {
            var t2 = this, n2 = null;
            n2 = e3.t == a.ConversationType.GROUP ? e3.r : i.IM.userId == e3.r ? e3.s : e3.r;
            var o2 = this.list.findIndex(function(t3) {
              return e3.t == a.ConversationType.GROUP && n2 == t3.groupId || e3.t == a.ConversationType.PRIVATE && n2 == t3.userId;
            }), s2 = void 0;
            function u2(e4) {
              e4.type === a.ConversationType.PRIVATE && (i.IM.userId === e4.lastMessage.senderId ? e4.lastMessage.senderData = i.IM.userData : e4.lastMessage.senderData = e4.data);
            }
            o2 > -1 ? (s2 = this.list[o2], this.list.splice(o2, 1), s2.lc < e3.ts && (s2.lastMessage = d["default"].assemble(e3), s2.lm = e3.ts), i.IM.userId != e3.senderId && (s2.unread += 1), u2(s2), this.insertOne(s2), this.onUpdated()) : (s2 = r.Conversion.buildByInMessage(e3), i.IM.userId != e3.senderId && (s2.unread += 1), this.insertOne(s2), this.im._dataCache.loadData(n2, e3.t).then(function(e4) {
              s2.data = e4, u2(s2), t2.onUpdated();
            })["catch"](function(t3) {
              e3.t;
            }));
          } }, { key: "updateByOutMessage", value: function(e3, t2, n2, o2) {
            var s2 = {};
            Object.assign(s2, e3), delete s2.file;
            var u2 = this.list.findIndex(function(e4) {
              return e4.type == a.ConversationType.GROUP && n2 == e4.groupId || e4.type == a.ConversationType.PRIVATE && n2 == e4.userId;
            }), c2 = void 0;
            u2 > -1 ? (c2 = this.list[u2], this.list.splice(u2, 1), c2.unread = 0, c2.lc = c2.lm, c2.lastMessage = s2, e3.status === h["default"].success && (c2.lc = e3.timestamp, c2.lm = e3.timestamp)) : c2 = r.Conversion.buildByOutMessage(s2, t2, n2, o2), c2.data = o2;
            var l2 = this.im._dataCache;
            t2 === a.ConversationType.GROUP ? l2.putGroupData(c2.groupId, o2) : (l2.putUserData(c2.userId, o2), c2.lastMessage.senderData = i.IM.userData), this.insertOne(c2), this.onUpdated();
          } }, { key: "imLastConversations", value: function(e3, t2) {
            var n2 = new u["default"]({ name: f.EmitType.imLastConversations, params: {}, permission: c["default"].READ, singleTimeout: l.SocketTimeout.commonQuerySingle, totalTimeout: l.SocketTimeout.commonQueryTotal, fail: t2, success: e3 });
            this.im._goEasySocket.emit(n2);
          } }, { key: "loadServerConversations", value: function() {
            var e3 = this, t2 = this.im;
            return new Promise(function(n2, o2) {
              e3.imLastConversations(function(i2) {
                if (200 == i2.code) {
                  for (var s2 = i2.content, u2 = function(n3, o3) {
                    var i3 = s2[n3], u3 = e3.list.find(function(e4) {
                      return i3.t == a.ConversationType.GROUP && i3.g == e4.groupId || i3.t == a.ConversationType.PRIVATE && i3.uid == e4.userId;
                    });
                    p.calibrator.isDef(u3) ? u3.top = i3.top : (u3 = r.Conversion.buildByConversation(t2._dataCache, i3), e3.insertOne(u3));
                  }, c2 = 0, l2 = s2.length; c2 < l2; c2++)
                    u2(c2);
                  e3.synchronized = true, n2({ code: 200, content: { unreadTotal: e3.getUnreadTotal(e3.list), conversations: e3.list.slice(0) } });
                } else
                  o2(i2);
              }, function(e4) {
                o2({ code: e4.resultCode, content: e4.content });
              });
            });
          } }, { key: "loadLocalConversations", value: function() {
            var e3 = this, t2 = [];
            return this.list.map(function(n2) {
              if (!n2.data) {
                var o2 = "private" == n2.t ? n2.userId : n2.groupId, r2 = e3.im._dataCache.loadData(o2, n2.t);
                r2.then(function(e4) {
                  n2.data = e4;
                })["catch"](function(e4) {
                  n2.type;
                }), t2.push(r2);
              }
            }), 0 != t2.length ? new Promise(function(n2, o2) {
              Promise.all(t2).then(function() {
                n2({ code: 200, content: { unreadTotal: e3.getUnreadTotal(e3.list), conversations: e3.list.slice(0) } });
              })["catch"](function(e4) {
                o2({ code: 408, content: e4.message });
              });
            }) : Promise.resolve({ code: 200, content: { unreadTotal: this.getUnreadTotal(this.list), conversations: this.list } });
          } }, { key: "privateMarkAsRead", value: function(e3) {
            var t2 = this.list.find(function(t3) {
              return t3.userId == e3;
            }), n2 = { friendId: e3 };
            return this.markAsRead(n2, t2);
          } }, { key: "groupMarkAsRead", value: function(e3) {
            var t2 = this.list.find(function(t3) {
              return t3.groupId === e3;
            }), n2 = { groupId: e3 };
            return this.markAsRead(n2, t2);
          } }, { key: "markAsRead", value: function(e3, t2) {
            var n2 = this;
            if (!t2 || t2.unread <= 0)
              return Promise.resolve({ code: 200, content: "OK" });
            var o2 = t2.lm;
            return t2.mt = o2, e3.lastTimestamp = o2, e3.lastConsumedTimestamp = t2.lc, new Promise(function(r2, i2) {
              var s2 = t2.type == a.ConversationType.PRIVATE ? f.EmitType.markPrivateMessageAsRead : f.EmitType.markGroupMessageAsRead;
              n2.requestEmit(s2, e3, function(e4) {
                200 == e4.code ? (o2 === t2.mt && n2.resetConversation(t2, t2.lm, e4.content.amount), r2({ code: 200, content: "OK" })) : i2(e4);
              }, function(e4) {
                i2(e4 || { code: e4.code || 408, content: e4.content || "Failed to query message" });
              });
            });
          } }, { key: "resetConversation", value: function(e3, t2, n2) {
            t2 <= e3.lc || (e3.unread -= n2, e3.lc = t2, this.onUpdated());
          } }, { key: "getUnreadTotal", value: function(e3) {
            for (var t2 = 0, n2 = 0, o2 = e3.length; n2 < o2; n2++)
              t2 += e3[n2].unread;
            return t2;
          } }, { key: "insertOne", value: function(e3) {
            var t2 = this.getPosIndex(e3);
            this.list.splice(t2 + 1, 0, e3);
          } }, { key: "getPosIndex", value: function(e3) {
            if (0 == this.list.length)
              return -1;
            for (var t2, n2, o2 = 0, r2 = this.list.length; r2 - o2 > 1; ) {
              t2 = Math.floor((o2 + r2) / 2), n2 = this.list[t2];
              var i2 = this.compares(e3, n2);
              if (0 == i2)
                return t2;
              i2 > 0 ? o2 = t2 : r2 = t2;
            }
            return 0 == o2 && this.compares(this.list[0], e3) > 0 ? -1 : o2;
          } }, { key: "compares", value: function(e3, t2) {
            var n2 = void 0;
            return (n2 = e3.top == t2.top ? t2.lastMessage.timestamp - e3.lastMessage.timestamp : e3.top ? -1 : 1) > 0 ? 1 : 0 === n2 ? 0 : -1;
          } }, { key: "removeConversation", value: function(e3, t2) {
            var n2 = this, o2 = t2 == a.ConversationType.PRIVATE ? "userId" : "groupId";
            return p.calibrator.isStringOrNumber(e3) ? (p.calibrator.isNumber(e3) && (e3 = e3.toString()), -1 == this.findConversationIndex(t2, e3) ? Promise.reject({ code: 400, content: "Failed to remove conversation, " + o2 + " does not exists." }) : new Promise(function(o3, r2) {
              var i2 = { targetId: e3, type: t2 };
              n2.requestEmit(f.EmitType.removeConversation, i2, function(i3) {
                var s2 = n2.findConversationIndex(t2, e3);
                s2 > -1 && n2.list.splice(s2, 1), n2.onUpdated(), 200 == i3.code ? o3({}) : r2({ code: i3.code || 408, content: i3.content || "Failed to remove conversation" });
              }, function(e4) {
                r2({ code: e4.code || 408, content: e4.content || "Failed to remove conversation" });
              });
            })) : Promise.reject({ code: 400, content: "Failed to remove conversation, " + o2 + " must be  a string or integer." });
          } }, { key: "topConversation", value: function(e3, t2, n2) {
            var o2 = this, r2 = n2 == a.ConversationType.PRIVATE ? "userId" : "groupId";
            if (!p.calibrator.isStringOrNumber(e3))
              return Promise.reject({ code: 400, content: "Failed to top conversation, " + r2 + " must be a string or integer." });
            p.calibrator.isNumber(e3) && (e3 = e3.toString());
            var i2 = this.findConversationIndex(n2, e3);
            return -1 == i2 || this.list[i2].top == t2 ? Promise.reject({ code: 400, content: "Failed to top conversation, " + r2 + " does not exists." }) : new Promise(function(r3, i3) {
              var s2 = { targetId: e3, top: t2, type: n2 };
              o2.requestEmit(f.EmitType.topConversation, s2, function() {
                var i4 = o2.findConversationIndex(n2, e3), s3 = o2.list[i4];
                s3.top = t2, o2.list.splice(i4, 1), o2.insertOne(s3), o2.onUpdated(), r3({});
              }, function(e4) {
                i3({ code: e4.code || 408, content: e4.content || "Failed to top Conversation" });
              });
            });
          } }, { key: "requestEmit", value: function(e3, t2, n2, o2) {
            var r2 = new u["default"]({ name: e3, params: t2, permission: c["default"].WRITE, singleTimeout: l.SocketTimeout.commonRequestSingle, totalTimeout: l.SocketTimeout.commonRequestTotal, success: n2, fail: o2 });
            this.im._goEasySocket.emit(r2);
          } }, { key: "findConversationIndex", value: function(e3, t2) {
            return this.list.findIndex(function(n2) {
              return e3 == a.ConversationType.PRIVATE ? n2.type == e3 && n2.userId == t2 : n2.type == e3 && n2.groupId == t2;
            });
          } }]), e2;
        }();
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = function _(e2, t2, n2) {
          null === e2 && (e2 = Function.prototype);
          var o2 = Object.getOwnPropertyDescriptor(e2, t2);
          if (o2 === void 0) {
            var r2 = Object.getPrototypeOf(e2);
            return null === r2 ? void 0 : _(r2, t2, n2);
          }
          if ("value" in o2)
            return o2.value;
          var i2 = o2.get;
          return i2 === void 0 ? void 0 : i2.call(n2);
        }, i = g(n(47)), s = n(5), a = g(n(129)), u = g(n(3)), c = g(n(1)), l = g(n(9)), f = g(n(130)), p = n(0), d = n(59), h = n(4), y = g(n(32)), v = n(31), b = n(131), m = n(132);
        function g(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var w = function(e2) {
          function t2(e3, n2) {
            !function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2);
            var o2 = function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this));
            return o2.ioSocket = null, o2.sid = null, o2.appKey = null, o2.anonymous = false, o2.userId = null, o2.userData = null, o2.otp = null, o2.artifactVersion = "0.0.0", o2.uri = null, o2.ioOpts = null, o2.allowNotification = false, o2.reconnectingTimes = 0, o2.messageObservers = {}, o2.connectFailedObservers = [], o2.connectingObservers = [], o2.expiredReconnectedObservers = [], o2.onConnectSuccess = p.noop, o2.onConnectFailed = p.noop, o2.onConnectProgress = p.noop, o2.setUriAndOpts(e3), o2.extendOptions(n2), o2.ioSocket = new a["default"]({ onDisconnected: o2.onIoDisconnected.bind(o2), onReconnecting: o2.onIoReconnecting.bind(o2) }), o2.ioSocket.addConnectedObserver(o2.onIoReconnected.bind(o2)), o2.appKey = e3.appkey, o2.allowNotification = e3.allowNotification, o2.modules = e3.modules, p.calibrator.isEmpty(n2.id) ? (o2.anonymous = true, o2.userId = b.AnonymousUserIdRepository.get()) : o2.userId = n2.id, o2.artifactVersion = y["default"].version, o2.addConnectedObserver(o2.onConnectSuccess), o2.addConnectFailedObserver(o2.onConnectFailed), o2.addConnectingObserver(o2.onConnectProgress), o2;
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, i["default"]), o(t2, [{ key: "extendOptions", value: function(e3) {
            if (p.calibrator.isFunction(e3.onSuccess) && (this.onConnectSuccess = e3.onSuccess), p.calibrator.isFunction(e3.onFailed) && (this.onConnectFailed = e3.onFailed), p.calibrator.isFunction(e3.onProgress) && (this.onConnectProgress = e3.onProgress), p.calibrator.isDef(e3.data) && !p.calibrator.isObject(e3.data))
              throw { code: 400, content: "TypeError: data requires an object." };
            if ((p.calibrator.isDef(e3.data) ? String(e3.data).length : 0) > 300) {
              if (p.calibrator.isObject(e3) && p.calibrator.isFunction(e3.onFailed))
                throw { code: 400, content: "user.data-length limit 300 byte." };
            } else
              this.userData = e3.data;
            this.otp = e3.otp || null;
          } }, { key: "setUriAndOpts", value: function(e3) {
            var t3 = "://" + p.GoEasyDomainNumber.refreshNumber() + e3.host, n2 = true;
            if (v.PlatformDetector.currentPlatform() === v.Platform.BROWSER) {
              var o2 = void 0;
              true === e3.supportOldBrowser ? (o2 = ["polling", "websocket"], n2 = false) : o2 = ["websocket"], false !== e3.forceTLS && n2 ? this.uri = "https" + t3 + ":443" : this.uri = "http" + t3 + ":80", this.ioOpts = { transports: o2, timeout: h.SocketTimeout.connect };
            } else
              this.uri = "https://wx-" + e3.host + ":443", this.ioOpts = { transports: ["websocket"], reconnectionDelayMax: h.SocketTimeout.reconnectionDelayMax };
          } }, { key: "onIoReconnected", value: function() {
            this.status === l["default"].RECONNECTING && this.authorize();
          } }, { key: "emit", value: function(e3) {
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "emit", this).call(this, e3);
          } }, { key: "doEmit", value: function(e3, t3, n2) {
            d.uniApp.overrideUniShowHideMethods(), t3.sid = this.sid, this.ioSocket.doEmit(e3, t3, n2);
          } }, { key: "sendAck", value: function(e3, t3) {
            this.ioSocket.io.emit(e3, t3);
          } }, { key: "connect", value: function(e3) {
            var n2 = this;
            r(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "connect", this).call(this), this.onConnecting(this.reconnectingTimes), this.ioSocket.connect({ uri: this.uri, opts: this.ioOpts }), e3 && e3.supportNotification() && e3.getRegIdPromise() ? e3.getRegIdPromise().then(function(e4) {
              n2.regId = e4, n2.authorize();
            })["catch"](function(e4) {
              console.warn("Failed to register the Manufacturers Push service：" + JSON.stringify(e4)), n2.authorize();
            }) : this.authorize();
          } }, { key: "disconnect", value: function() {
            var e3 = this;
            return new Promise(function(t3, n2) {
              var o2 = function() {
                e3.status = l["default"].DISCONNECTED, e3.ioSocket.disconnect(), t3();
              };
              if (e3.allowNotification) {
                var r2 = new u["default"]({ name: s.EmitType.manualDisconnect, params: {}, permission: c["default"].READ, singleTimeout: h.SocketTimeout.commonInfiniteSingle, totalTimeout: h.SocketTimeout.commonInfiniteTotal, fail: function(e4) {
                  n2(e4);
                }, success: o2 });
                e3.emit(r2);
              } else
                o2();
            });
          } }, { key: "authorize", value: function() {
            var e3 = { appkey: this.appKey, userId: this.userId, userData: JSON.stringify(this.userData), otp: this.otp, artifactVersion: this.artifactVersion, sid: this.sid, allowNT: this.allowNotification, regId: this.regId, modules: this.modules, a: this.anonymous, z: m.clientInfo.z };
            JSON.stringify(e3);
            var t3 = new u["default"]({ name: s.EmitType.authorize, params: e3, permission: c["default"].NONE, singleTimeout: h.SocketTimeout.commonInfiniteSingle, totalTimeout: h.SocketTimeout.commonInfiniteTotal, success: this.onAuthorizeSuccess.bind(this), fail: this.onAuthorizeFailed.bind(this) });
            this.ioSocket.emit(t3);
          } }, { key: "onConnecting", value: function() {
            this.notify(this.connectingObservers, this.reconnectingTimes);
          } }, { key: "onIoReconnecting", value: function() {
            d.uniApp.overrideUniShowHideMethods(), this.reconnectingTimes++, this.status == l["default"].CONNECTED || this.status == l["default"].EXPIRED_RECONNECTED || this.status == l["default"].RECONNECTING ? this.status = l["default"].RECONNECTING : this.status = l["default"].CONNECTING, this.onConnecting();
          } }, { key: "onIoDisconnected", value: function() {
            this.status == l["default"].DISCONNECTING && (this.status = l["default"].DISCONNECTED, this.notify(this.disconnectedObservers));
          } }, { key: "onAuthorizeSuccess", value: function(e3) {
            (true === this.anonymous && e3.u && (b.AnonymousUserIdRepository.put(e3.u), this.userId = e3.u), this.status === l["default"].RECONNECTING) ? this.sid !== e3.sid ? (this.status = l["default"].EXPIRED_RECONNECTED, this.notify(this.expiredReconnectedObservers)) : this.status = l["default"].RECONNECTED : (this.status = l["default"].CONNECTED, this.sid = e3.sid);
            e3.enablePublish && (this.permissions.find(function(e4) {
              return e4 == c["default"].WRITE;
            }) || this.permissions.push(c["default"].WRITE)), e3.enableSubscribe && (this.permissions.find(function(e4) {
              return e4 == c["default"].READ;
            }) || this.permissions.push(c["default"].READ)), this.reconnectingTimes = 0, this.notify(this.connectedObservers);
          } }, { key: "onAuthorizeFailed", value: function(e3) {
            this.ioSocket.disconnect(), this.status = l["default"].CONNECT_FAILED;
            var t3 = { code: e3.resultCode || 408, content: e3.content || "Host unreachable or timeout" };
            this.notify(this.connectFailedObservers, t3);
          } }, { key: "addConnectingObserver", value: function(e3) {
            p.calibrator.isFunction(e3) && this.connectingObservers.push(e3);
          } }, { key: "addConnectFailedObserver", value: function(e3) {
            p.calibrator.isFunction(e3) && this.connectFailedObservers.push(e3);
          } }, { key: "addExpiredReconnectedObserver", value: function(e3) {
            p.calibrator.isFunction(e3) && this.expiredReconnectedObservers.push(e3);
          } }, { key: "addMessageObserver", value: function(e3, t3) {
            var n2 = this;
            this.ioSocket.io.on(e3, function(t4) {
              n2.notifyMessageObservers(e3, t4);
            }), this.messageObservers[e3] || (this.messageObservers[e3] = []), this.messageObservers[e3].push(new f["default"](t3));
          } }, { key: "notifyMessageObservers", value: function(e3, t3) {
            for (var n2 = this.messageObservers[e3], o2 = 0; o2 < n2.length; o2++)
              n2[o2].onMessage(e3, t3);
          } }]), t2;
        }();
        t["default"] = w;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o, r = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), i = n(9), s = (o = i) && o.__esModule ? o : { "default": o };
        var a = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.socket = null, this.socket = t2;
          }
          return r(e2, [{ key: "emit", value: function(e3) {
            this.socket.status !== s["default"].CONNECT_FAILED && this.socket.status !== s["default"].DISCONNECTED ? (e3.start(), this.doEmit(e3)) : e3.fail({ resultCode: "409", content: "Please connect first" });
          } }, { key: "doEmit", value: function(e3) {
            var t2 = this;
            if (e3.isTimeout())
              e3.fail({ resultCode: 408, content: "Host unreachable or timeout" });
            else if (this.socket.status !== s["default"].CONNECT_FAILED)
              if (this.authenticated())
                if (this.hasPermission(e3))
                  if (this.socket.status === s["default"].CONNECTED || this.socket.status === s["default"].RECONNECTED || this.socket.status === s["default"].EXPIRED_RECONNECTED) {
                    if (!e3.complete) {
                      var n2 = setTimeout(function() {
                        t2.doEmit(e3);
                      }, e3.singleTimeout);
                      this.socket.doEmit(e3.name, e3.params, function(t3) {
                        clearTimeout(n2), 200 === t3.resultCode || 200 == t3.code ? e3.success(t3) : e3.fail(t3);
                      }), e3.retried++;
                    }
                  } else
                    setTimeout(function() {
                      t2.doEmit(e3);
                    }, 500);
                else
                  e3.fail({ resultCode: 401, content: "No permission" });
              else
                setTimeout(function() {
                  t2.doEmit(e3);
                }, 500);
            else
              e3.fail({ resultCode: 408, content: "Failed to connect GoEasy." });
          } }, { key: "hasPermission", value: function(e3) {
            return !!this.socket.permissions.find(function(t2) {
              return t2 === e3.permission;
            });
          } }, { key: "authenticated", value: function() {
            return this.socket.status === s["default"].CONNECTED || this.socket.status === s["default"].RECONNECTING || this.socket.status === s["default"].RECONNECTED || this.socket.status === s["default"].EXPIRED_RECONNECTED;
          } }]), e2;
        }();
        t["default"] = a;
      }, function(e, t, n) {
        "use strict";
        var o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e2) {
          return typeof e2;
        } : function(e2) {
          return e2 && "function" == typeof Symbol && e2.constructor === Symbol && e2 !== Symbol.prototype ? "symbol" : typeof e2;
        }, r = n(111), i = n(28), s = n(50);
        n(8)("socket.io-client");
        e.exports = t = u;
        var a = t.managers = {};
        function u(e2, t2) {
          "object" === (void 0 === e2 ? "undefined" : o(e2)) && (t2 = e2, e2 = void 0), t2 = t2 || {};
          var n2, i2 = r(e2), u2 = i2.source, c = i2.id, l = i2.path, f = a[c] && l in a[c].nsps;
          return t2.forceNew || t2["force new connection"] || false === t2.multiplex || f ? n2 = s(u2, t2) : (a[c] || (a[c] = s(u2, t2)), n2 = a[c]), i2.query && !t2.query && (t2.query = i2.query), n2.socket(i2.path, t2);
        }
        t.protocol = i.protocol, t.connect = u, t.Manager = n(50), t.Socket = n(56);
      }, function(e, t, n) {
        "use strict";
        var o = n(48);
        n(8)("socket.io-client:url");
        e.exports = function(e2, t2) {
          var n2 = e2;
          t2 = t2 || "undefined" != typeof location && location, null == e2 && (e2 = t2.protocol + "//" + t2.host);
          "string" == typeof e2 && ("/" === e2.charAt(0) && (e2 = "/" === e2.charAt(1) ? t2.protocol + e2 : t2.host + e2), /^(https?|wss?):\/\//.test(e2) || (e2 = void 0 !== t2 ? t2.protocol + "//" + e2 : "https://" + e2), n2 = o(e2));
          n2.port || (/^(http|ws)$/.test(n2.protocol) ? n2.port = "80" : /^(http|ws)s$/.test(n2.protocol) && (n2.port = "443"));
          n2.path = n2.path || "/";
          var r = -1 !== n2.host.indexOf(":") ? "[" + n2.host + "]" : n2.host;
          return n2.id = n2.protocol + "://" + r + ":" + n2.port, n2.href = n2.protocol + "://" + r + (t2 && t2.port === n2.port ? "" : ":" + n2.port), n2;
        };
      }, function(e, t, n) {
        "use strict";
        e.exports = n(113), e.exports.parser = n(13);
      }, function(e, t, n) {
        "use strict";
        var o = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e2) {
          return typeof e2;
        } : function(e2) {
          return e2 && "function" == typeof Symbol && e2.constructor === Symbol && e2 !== Symbol.prototype ? "symbol" : typeof e2;
        }, r = n(51), i = n(12), s = (n(8)("engine.io-client:socket"), n(55)), a = n(13), u = n(48), c = n(22);
        function l(e2, t2) {
          if (!(this instanceof l))
            return new l(e2, t2);
          t2 = t2 || {}, e2 && "object" === (void 0 === e2 ? "undefined" : o(e2)) && (t2 = e2, e2 = null), e2 ? (e2 = u(e2), t2.hostname = e2.host, t2.secure = "https" === e2.protocol || "wss" === e2.protocol, t2.port = e2.port, e2.query && (t2.query = e2.query)) : t2.host && (t2.hostname = u(t2.host).host), this.secure = null != t2.secure ? t2.secure : "undefined" != typeof location && "https:" === location.protocol, t2.hostname && !t2.port && (t2.port = this.secure ? "443" : "80"), this.agent = t2.agent || false, this.hostname = t2.hostname || ("undefined" != typeof location ? location.hostname : "localhost"), this.port = t2.port || ("undefined" != typeof location && location.port ? location.port : this.secure ? 443 : 80), this.query = t2.query || {}, "string" == typeof this.query && (this.query = c.decode(this.query)), this.upgrade = false !== t2.upgrade, this.path = (t2.path || "/engine.io").replace(/\/$/, "") + "/", this.forceJSONP = !!t2.forceJSONP, this.jsonp = false !== t2.jsonp, this.forceBase64 = !!t2.forceBase64, this.enablesXDR = !!t2.enablesXDR, this.timestampParam = t2.timestampParam || "t", this.timestampRequests = t2.timestampRequests, this.transports = t2.transports || ["polling", "websocket"], this.transportOptions = t2.transportOptions || {}, this.readyState = "", this.writeBuffer = [], this.prevBufferLen = 0, this.policyPort = t2.policyPort || 843, this.rememberUpgrade = t2.rememberUpgrade || false, this.binaryType = null, this.onlyBinaryUpgrades = t2.onlyBinaryUpgrades, this.perMessageDeflate = false !== t2.perMessageDeflate && (t2.perMessageDeflate || {}), true === this.perMessageDeflate && (this.perMessageDeflate = {}), this.perMessageDeflate && null == this.perMessageDeflate.threshold && (this.perMessageDeflate.threshold = 1024), this.pfx = t2.pfx || null, this.key = t2.key || null, this.passphrase = t2.passphrase || null, this.cert = t2.cert || null, this.ca = t2.ca || null, this.ciphers = t2.ciphers || null, this.rejectUnauthorized = t2.rejectUnauthorized === void 0 || t2.rejectUnauthorized, this.forceNode = !!t2.forceNode, this.isReactNative = "undefined" != typeof navigator && "string" == typeof navigator.product && "reactnative" === navigator.product.toLowerCase(), ("undefined" == typeof self || this.isReactNative) && (t2.extraHeaders && Object.keys(t2.extraHeaders).length > 0 && (this.extraHeaders = t2.extraHeaders), t2.localAddress && (this.localAddress = t2.localAddress)), this.id = null, this.upgrades = null, this.pingInterval = null, this.pingTimeout = null, this.pingIntervalTimer = null, this.pingTimeoutTimer = null, this.open();
        }
        e.exports = l, l.priorWebsocketSuccess = false, i(l.prototype), l.protocol = a.protocol, l.Socket = l, l.Transport = n(29), l.transports = n(51), l.parser = n(13), l.prototype.createTransport = function(e2) {
          var t2 = function(e3) {
            var t3 = {};
            for (var n3 in e3)
              e3.hasOwnProperty(n3) && (t3[n3] = e3[n3]);
            return t3;
          }(this.query);
          t2.EIO = a.protocol, t2.transport = e2;
          var n2 = this.transportOptions[e2] || {};
          return this.id && (t2.sid = this.id), new r[e2]({ query: t2, socket: this, agent: n2.agent || this.agent, hostname: n2.hostname || this.hostname, port: n2.port || this.port, secure: n2.secure || this.secure, path: n2.path || this.path, forceJSONP: n2.forceJSONP || this.forceJSONP, jsonp: n2.jsonp || this.jsonp, forceBase64: n2.forceBase64 || this.forceBase64, enablesXDR: n2.enablesXDR || this.enablesXDR, timestampRequests: n2.timestampRequests || this.timestampRequests, timestampParam: n2.timestampParam || this.timestampParam, policyPort: n2.policyPort || this.policyPort, pfx: n2.pfx || this.pfx, key: n2.key || this.key, passphrase: n2.passphrase || this.passphrase, cert: n2.cert || this.cert, ca: n2.ca || this.ca, ciphers: n2.ciphers || this.ciphers, rejectUnauthorized: n2.rejectUnauthorized || this.rejectUnauthorized, perMessageDeflate: n2.perMessageDeflate || this.perMessageDeflate, extraHeaders: n2.extraHeaders || this.extraHeaders, forceNode: n2.forceNode || this.forceNode, localAddress: n2.localAddress || this.localAddress, requestTimeout: n2.requestTimeout || this.requestTimeout, protocols: n2.protocols || void 0, isReactNative: this.isReactNative });
        }, l.prototype.open = function() {
          var e2;
          if (this.rememberUpgrade && l.priorWebsocketSuccess && -1 !== this.transports.indexOf("websocket"))
            e2 = "websocket";
          else {
            if (0 === this.transports.length) {
              var t2 = this;
              return void setTimeout(function() {
                t2.emit("error", "No transports available");
              }, 0);
            }
            e2 = this.transports[0];
          }
          this.readyState = "opening";
          try {
            e2 = this.createTransport(e2);
          } catch (n2) {
            return this.transports.shift(), void this.open();
          }
          e2.open(), this.setTransport(e2);
        }, l.prototype.setTransport = function(e2) {
          e2.name;
          var t2 = this;
          this.transport && (this.transport.name, this.transport.removeAllListeners()), this.transport = e2, e2.on("drain", function() {
            t2.onDrain();
          }).on("packet", function(e3) {
            t2.onPacket(e3);
          }).on("error", function(e3) {
            t2.onError(e3);
          }).on("close", function() {
            t2.onClose("transport close");
          });
        }, l.prototype.probe = function(e2) {
          var t2 = this.createTransport(e2, { probe: 1 }), n2 = false, o2 = this;
          function r2() {
            if (o2.onlyBinaryUpgrades) {
              var e3 = !this.supportsBinary && o2.transport.supportsBinary;
              n2 = n2 || e3;
            }
            n2 || (t2.send([{ type: "ping", data: "probe" }]), t2.once("packet", function(e4) {
              if (!n2)
                if ("pong" === e4.type && "probe" === e4.data) {
                  if (o2.upgrading = true, o2.emit("upgrading", t2), !t2)
                    return;
                  l.priorWebsocketSuccess = "websocket" === t2.name, o2.transport.name, o2.transport.pause(function() {
                    n2 || "closed" !== o2.readyState && (f(), o2.setTransport(t2), t2.send([{ type: "upgrade" }]), o2.emit("upgrade", t2), t2 = null, o2.upgrading = false, o2.flush());
                  });
                } else {
                  var r3 = new Error("probe error");
                  r3.transport = t2.name, o2.emit("upgradeError", r3);
                }
            }));
          }
          function i2() {
            n2 || (n2 = true, f(), t2.close(), t2 = null);
          }
          function s2(e3) {
            var n3 = new Error("probe error: " + e3);
            n3.transport = t2.name, i2(), o2.emit("upgradeError", n3);
          }
          function a2() {
            s2("transport closed");
          }
          function u2() {
            s2("socket closed");
          }
          function c2(e3) {
            t2 && e3.name !== t2.name && (e3.name, t2.name, i2());
          }
          function f() {
            t2.removeListener("open", r2), t2.removeListener("error", s2), t2.removeListener("close", a2), o2.removeListener("close", u2), o2.removeListener("upgrading", c2);
          }
          l.priorWebsocketSuccess = false, t2.once("open", r2), t2.once("error", s2), t2.once("close", a2), this.once("close", u2), this.once("upgrading", c2), t2.open();
        }, l.prototype.onOpen = function() {
          if (this.readyState = "open", l.priorWebsocketSuccess = "websocket" === this.transport.name, this.emit("open"), this.flush(), "open" === this.readyState && this.upgrade && this.transport.pause)
            for (var e2 = 0, t2 = this.upgrades.length; e2 < t2; e2++)
              this.probe(this.upgrades[e2]);
        }, l.prototype.onPacket = function(e2) {
          if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState)
            switch (e2.type, e2.data, this.emit("packet", e2), this.emit("heartbeat"), e2.type) {
              case "open":
                this.onHandshake(JSON.parse(e2.data));
                break;
              case "pong":
                this.setPing(), this.emit("pong");
                break;
              case "error":
                var t2 = new Error("server error");
                t2.code = e2.data, this.onError(t2);
                break;
              case "message":
                this.emit("data", e2.data), this.emit("message", e2.data);
            }
          else
            this.readyState;
        }, l.prototype.onHandshake = function(e2) {
          this.emit("handshake", e2), this.id = e2.sid, this.transport.query.sid = e2.sid, this.upgrades = this.filterUpgrades(e2.upgrades), this.pingInterval = e2.pingInterval, this.pingTimeout = e2.pingTimeout, this.onOpen(), "closed" !== this.readyState && (this.setPing(), this.removeListener("heartbeat", this.onHeartbeat), this.on("heartbeat", this.onHeartbeat));
        }, l.prototype.onHeartbeat = function(e2) {
          clearTimeout(this.pingTimeoutTimer);
          var t2 = this;
          t2.pingTimeoutTimer = setTimeout(function() {
            "closed" !== t2.readyState && t2.onClose("ping timeout");
          }, e2 || t2.pingInterval + t2.pingTimeout);
        }, l.prototype.setPing = function() {
          var e2 = this;
          clearTimeout(e2.pingIntervalTimer), e2.pingIntervalTimer = setTimeout(function() {
            e2.pingTimeout, e2.ping(), e2.onHeartbeat(e2.pingTimeout);
          }, e2.pingInterval);
        }, l.prototype.ping = function() {
          var e2 = this;
          this.sendPacket("ping", function() {
            e2.emit("ping");
          });
        }, l.prototype.onDrain = function() {
          this.writeBuffer.splice(0, this.prevBufferLen), this.prevBufferLen = 0, 0 === this.writeBuffer.length ? this.emit("drain") : this.flush();
        }, l.prototype.flush = function() {
          "closed" !== this.readyState && this.transport.writable && !this.upgrading && this.writeBuffer.length && (this.writeBuffer.length, this.transport.send(this.writeBuffer), this.prevBufferLen = this.writeBuffer.length, this.emit("flush"));
        }, l.prototype.write = l.prototype.send = function(e2, t2, n2) {
          return this.sendPacket("message", e2, t2, n2), this;
        }, l.prototype.sendPacket = function(e2, t2, n2, o2) {
          if ("function" == typeof t2 && (o2 = t2, t2 = void 0), "function" == typeof n2 && (o2 = n2, n2 = null), "closing" !== this.readyState && "closed" !== this.readyState) {
            (n2 = n2 || {}).compress = false !== n2.compress;
            var r2 = { type: e2, data: t2, options: n2 };
            this.emit("packetCreate", r2), this.writeBuffer.push(r2), o2 && this.once("flush", o2), this.flush();
          }
        }, l.prototype.close = function() {
          if ("opening" === this.readyState || "open" === this.readyState) {
            this.readyState = "closing";
            var e2 = this;
            this.writeBuffer.length ? this.once("drain", function() {
              this.upgrading ? o2() : t2();
            }) : this.upgrading ? o2() : t2();
          }
          function t2() {
            e2.onClose("forced close"), e2.transport.close();
          }
          function n2() {
            e2.removeListener("upgrade", n2), e2.removeListener("upgradeError", n2), t2();
          }
          function o2() {
            e2.once("upgrade", n2), e2.once("upgradeError", n2);
          }
          return this;
        }, l.prototype.onError = function(e2) {
          l.priorWebsocketSuccess = false, this.emit("error", e2), this.onClose("transport error", e2);
        }, l.prototype.onClose = function(e2, t2) {
          if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
            clearTimeout(this.pingIntervalTimer), clearTimeout(this.pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), this.readyState = "closed", this.id = null, this.emit("close", e2, t2), this.writeBuffer = [], this.prevBufferLen = 0;
          }
        }, l.prototype.filterUpgrades = function(e2) {
          for (var t2 = [], n2 = 0, o2 = e2.length; n2 < o2; n2++)
            ~s(this.transports, e2[n2]) && t2.push(e2[n2]);
          return t2;
        };
      }, function(e, t, n) {
        "use strict";
        (function(t2) {
          var o = n(115), r = n(30);
          e.exports = l;
          var i, s = /\n/g, a = /\\n/g;
          function u() {
          }
          function c() {
            return "undefined" != typeof self ? self : "undefined" != typeof window ? window : void 0 !== t2 ? t2 : {};
          }
          function l(e2) {
            if (o.call(this, e2), this.query = this.query || {}, !i) {
              var t3 = c();
              i = t3.___eio = t3.___eio || [];
            }
            this.index = i.length;
            var n2 = this;
            i.push(function(e3) {
              n2.onData(e3);
            }), this.query.j = this.index, "function" == typeof addEventListener && addEventListener("beforeunload", function() {
              n2.script && (n2.script.onerror = u);
            }, false);
          }
          r(l, o), l.prototype.supportsBinary = false, l.prototype.doClose = function() {
            this.script && (this.script.parentNode.removeChild(this.script), this.script = null), this.form && (this.form.parentNode.removeChild(this.form), this.form = null, this.iframe = null), o.prototype.doClose.call(this);
          }, l.prototype.doPoll = function() {
            var e2 = this, t3 = document.createElement("script");
            this.script && (this.script.parentNode.removeChild(this.script), this.script = null), t3.async = true, t3.src = this.uri(), t3.onerror = function(t4) {
              e2.onError("jsonp poll error", t4);
            };
            var n2 = document.getElementsByTagName("script")[0];
            n2 ? n2.parentNode.insertBefore(t3, n2) : (document.head || document.body).appendChild(t3), this.script = t3, "undefined" != typeof navigator && /gecko/i.test(navigator.userAgent) && setTimeout(function() {
              var e3 = document.createElement("iframe");
              document.body.appendChild(e3), document.body.removeChild(e3);
            }, 100);
          }, l.prototype.doWrite = function(e2, t3) {
            var n2 = this;
            if (!this.form) {
              var o2, r2 = document.createElement("form"), i2 = document.createElement("textarea"), u2 = this.iframeId = "eio_iframe_" + this.index;
              r2.className = "socketio", r2.style.position = "absolute", r2.style.top = "-1000px", r2.style.left = "-1000px", r2.target = u2, r2.method = "POST", r2.setAttribute("accept-charset", "utf-8"), i2.name = "d", r2.appendChild(i2), document.body.appendChild(r2), this.form = r2, this.area = i2;
            }
            function c2() {
              l2(), t3();
            }
            function l2() {
              if (n2.iframe)
                try {
                  n2.form.removeChild(n2.iframe);
                } catch (t4) {
                  n2.onError("jsonp polling iframe removal error", t4);
                }
              try {
                var e3 = '<iframe src="javascript:0" name="' + n2.iframeId + '">';
                o2 = document.createElement(e3);
              } catch (t4) {
                (o2 = document.createElement("iframe")).name = n2.iframeId, o2.src = "javascript:0";
              }
              o2.id = n2.iframeId, n2.form.appendChild(o2), n2.iframe = o2;
            }
            this.form.action = this.uri(), l2(), e2 = e2.replace(a, "\\\n"), this.area.value = e2.replace(s, "\\n");
            try {
              this.form.submit();
            } catch (f) {
            }
            this.iframe.attachEvent ? this.iframe.onreadystatechange = function() {
              "complete" === n2.iframe.readyState && c2();
            } : this.iframe.onload = c2;
          };
        }).call(this, n(25));
      }, function(e, t, n) {
        "use strict";
        var o = n(29), r = n(22), i = n(13), s = n(30), a = n(54);
        n(8)("engine.io-client:polling");
        e.exports = c;
        var u = null != new (n(123))({ xdomain: false }).responseType;
        function c(e2) {
          var t2 = e2 && e2.forceBase64;
          u && !t2 || (this.supportsBinary = false), o.call(this, e2);
        }
        s(c, o), c.prototype.name = "polling", c.prototype.doOpen = function() {
          this.poll();
        }, c.prototype.pause = function(e2) {
          var t2 = this;
          function n2() {
            t2.readyState = "paused", e2();
          }
          if (this.readyState = "pausing", this.polling || !this.writable) {
            var o2 = 0;
            this.polling && (o2++, this.once("pollComplete", function() {
              --o2 || n2();
            })), this.writable || (o2++, this.once("drain", function() {
              --o2 || n2();
            }));
          } else
            n2();
        }, c.prototype.poll = function() {
          this.polling = true, this.doPoll(), this.emit("poll");
        }, c.prototype.onData = function(e2) {
          var t2 = this;
          i.decodePayload(e2, this.socket.binaryType, function(e3, n2, o2) {
            if ("opening" === t2.readyState && t2.onOpen(), "close" === e3.type)
              return t2.onClose(), false;
            t2.onPacket(e3);
          }), "closed" !== this.readyState && (this.polling = false, this.emit("pollComplete"), "open" === this.readyState ? this.poll() : this.readyState);
        }, c.prototype.doClose = function() {
          var e2 = this;
          function t2() {
            e2.write([{ type: "close" }]);
          }
          "open" === this.readyState ? t2() : this.once("open", t2);
        }, c.prototype.write = function(e2) {
          var t2 = this;
          this.writable = false;
          var n2 = function() {
            t2.writable = true, t2.emit("drain");
          };
          i.encodePayload(e2, this.supportsBinary, function(e3) {
            t2.doWrite(e3, n2);
          });
        }, c.prototype.uri = function() {
          var e2 = this.query || {}, t2 = this.secure ? "https" : "http", n2 = "";
          return false !== this.timestampRequests && (e2[this.timestampParam] = a()), this.supportsBinary || e2.sid || (e2.b64 = 1), e2 = r.encode(e2), this.port && ("https" === t2 && 443 !== Number(this.port) || "http" === t2 && 80 !== Number(this.port)) && (n2 = ":" + this.port), e2.length && (e2 = "?" + e2), t2 + "://" + (-1 !== this.hostname.indexOf(":") ? "[" + this.hostname + "]" : this.hostname) + n2 + this.path + e2;
        };
      }, function(e, t, n) {
        "use strict";
        e.exports = Object.keys || function(e2) {
          var t2 = [], n2 = Object.prototype.hasOwnProperty;
          for (var o in e2)
            n2.call(e2, o) && t2.push(o);
          return t2;
        };
      }, function(e, t, n) {
        "use strict";
        t.byteLength = function(e2) {
          var t2 = c(e2), n2 = t2[0], o2 = t2[1];
          return 3 * (n2 + o2) / 4 - o2;
        }, t.toByteArray = function(e2) {
          var t2, n2, o2 = c(e2), s2 = o2[0], a2 = o2[1], u2 = new i(function(e3, t3, n3) {
            return 3 * (t3 + n3) / 4 - n3;
          }(0, s2, a2)), l2 = 0, f = a2 > 0 ? s2 - 4 : s2;
          for (n2 = 0; n2 < f; n2 += 4)
            t2 = r[e2.charCodeAt(n2)] << 18 | r[e2.charCodeAt(n2 + 1)] << 12 | r[e2.charCodeAt(n2 + 2)] << 6 | r[e2.charCodeAt(n2 + 3)], u2[l2++] = t2 >> 16 & 255, u2[l2++] = t2 >> 8 & 255, u2[l2++] = 255 & t2;
          2 === a2 && (t2 = r[e2.charCodeAt(n2)] << 2 | r[e2.charCodeAt(n2 + 1)] >> 4, u2[l2++] = 255 & t2);
          1 === a2 && (t2 = r[e2.charCodeAt(n2)] << 10 | r[e2.charCodeAt(n2 + 1)] << 4 | r[e2.charCodeAt(n2 + 2)] >> 2, u2[l2++] = t2 >> 8 & 255, u2[l2++] = 255 & t2);
          return u2;
        }, t.fromByteArray = function(e2) {
          for (var t2, n2 = e2.length, r2 = n2 % 3, i2 = [], s2 = 0, a2 = n2 - r2; s2 < a2; s2 += 16383)
            i2.push(l(e2, s2, s2 + 16383 > a2 ? a2 : s2 + 16383));
          1 === r2 ? (t2 = e2[n2 - 1], i2.push(o[t2 >> 2] + o[t2 << 4 & 63] + "==")) : 2 === r2 && (t2 = (e2[n2 - 2] << 8) + e2[n2 - 1], i2.push(o[t2 >> 10] + o[t2 >> 4 & 63] + o[t2 << 2 & 63] + "="));
          return i2.join("");
        };
        for (var o = [], r = [], i = "undefined" != typeof Uint8Array ? Uint8Array : Array, s = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", a = 0, u = s.length; a < u; ++a)
          o[a] = s[a], r[s.charCodeAt(a)] = a;
        function c(e2) {
          var t2 = e2.length;
          if (t2 % 4 > 0)
            throw new Error("Invalid string. Length must be a multiple of 4");
          var n2 = e2.indexOf("=");
          return -1 === n2 && (n2 = t2), [n2, n2 === t2 ? 0 : 4 - n2 % 4];
        }
        function l(e2, t2, n2) {
          for (var r2, i2, s2 = [], a2 = t2; a2 < n2; a2 += 3)
            r2 = (e2[a2] << 16 & 16711680) + (e2[a2 + 1] << 8 & 65280) + (255 & e2[a2 + 2]), s2.push(o[(i2 = r2) >> 18 & 63] + o[i2 >> 12 & 63] + o[i2 >> 6 & 63] + o[63 & i2]);
          return s2.join("");
        }
        r["-".charCodeAt(0)] = 62, r["_".charCodeAt(0)] = 63;
      }, function(e, t) {
        t.read = function(e2, t2, n, o, r) {
          var i, s, a = 8 * r - o - 1, u = (1 << a) - 1, c = u >> 1, l = -7, f = n ? r - 1 : 0, p = n ? -1 : 1, d = e2[t2 + f];
          for (f += p, i = d & (1 << -l) - 1, d >>= -l, l += a; l > 0; i = 256 * i + e2[t2 + f], f += p, l -= 8)
            ;
          for (s = i & (1 << -l) - 1, i >>= -l, l += o; l > 0; s = 256 * s + e2[t2 + f], f += p, l -= 8)
            ;
          if (0 === i)
            i = 1 - c;
          else {
            if (i === u)
              return s ? NaN : (d ? -1 : 1) * Infinity;
            s += Math.pow(2, o), i -= c;
          }
          return (d ? -1 : 1) * s * Math.pow(2, i - o);
        }, t.write = function(e2, t2, n, o, r, i) {
          var s, a, u, c = 8 * i - r - 1, l = (1 << c) - 1, f = l >> 1, p = 23 === r ? Math.pow(2, -24) - Math.pow(2, -77) : 0, d = o ? 0 : i - 1, h = o ? 1 : -1, y = t2 < 0 || 0 === t2 && 1 / t2 < 0 ? 1 : 0;
          for (t2 = Math.abs(t2), isNaN(t2) || t2 === Infinity ? (a = isNaN(t2) ? 1 : 0, s = l) : (s = Math.floor(Math.log(t2) / Math.LN2), t2 * (u = Math.pow(2, -s)) < 1 && (s--, u *= 2), (t2 += s + f >= 1 ? p / u : p * Math.pow(2, 1 - f)) * u >= 2 && (s++, u /= 2), s + f >= l ? (a = 0, s = l) : s + f >= 1 ? (a = (t2 * u - 1) * Math.pow(2, r), s += f) : (a = t2 * Math.pow(2, f - 1) * Math.pow(2, r), s = 0)); r >= 8; e2[n + d] = 255 & a, d += h, a /= 256, r -= 8)
            ;
          for (s = s << r | a, c += r; c > 0; e2[n + d] = 255 & s, d += h, s /= 256, c -= 8)
            ;
          e2[n + d - h] |= 128 * y;
        };
      }, function(e, t) {
        var n = {}.toString;
        e.exports = Array.isArray || function(e2) {
          return "[object Array]" == n.call(e2);
        };
      }, function(e, t) {
        function n() {
        }
        e.exports = function(e2, t2, o) {
          var r = false;
          return o = o || n, i.count = e2, 0 === e2 ? t2() : i;
          function i(e3, n2) {
            if (i.count <= 0)
              throw new Error("after called too many times");
            --i.count, e3 ? (r = true, t2(e3), t2 = o) : 0 !== i.count || r || t2(null, n2);
          }
        };
      }, function(e, t, n) {
        "use strict";
        var o, r, i, s = String.fromCharCode;
        function a(e2) {
          for (var t2, n2, o2 = [], r2 = 0, i2 = e2.length; r2 < i2; )
            (t2 = e2.charCodeAt(r2++)) >= 55296 && t2 <= 56319 && r2 < i2 ? 56320 == (64512 & (n2 = e2.charCodeAt(r2++))) ? o2.push(((1023 & t2) << 10) + (1023 & n2) + 65536) : (o2.push(t2), r2--) : o2.push(t2);
          return o2;
        }
        function u(e2, t2) {
          if (e2 >= 55296 && e2 <= 57343) {
            if (t2)
              throw Error("Lone surrogate U+" + e2.toString(16).toUpperCase() + " is not a scalar value");
            return false;
          }
          return true;
        }
        function c(e2, t2) {
          return s(e2 >> t2 & 63 | 128);
        }
        function l(e2, t2) {
          if (0 == (4294967168 & e2))
            return s(e2);
          var n2 = "";
          return 0 == (4294965248 & e2) ? n2 = s(e2 >> 6 & 31 | 192) : 0 == (4294901760 & e2) ? (u(e2, t2) || (e2 = 65533), n2 = s(e2 >> 12 & 15 | 224), n2 += c(e2, 6)) : 0 == (4292870144 & e2) && (n2 = s(e2 >> 18 & 7 | 240), n2 += c(e2, 12), n2 += c(e2, 6)), n2 += s(63 & e2 | 128);
        }
        function f() {
          if (i >= r)
            throw Error("Invalid byte index");
          var e2 = 255 & o[i];
          if (i++, 128 == (192 & e2))
            return 63 & e2;
          throw Error("Invalid continuation byte");
        }
        function p(e2) {
          var t2, n2;
          if (i > r)
            throw Error("Invalid byte index");
          if (i == r)
            return false;
          if (t2 = 255 & o[i], i++, 0 == (128 & t2))
            return t2;
          if (192 == (224 & t2)) {
            if ((n2 = (31 & t2) << 6 | f()) >= 128)
              return n2;
            throw Error("Invalid continuation byte");
          }
          if (224 == (240 & t2)) {
            if ((n2 = (15 & t2) << 12 | f() << 6 | f()) >= 2048)
              return u(n2, e2) ? n2 : 65533;
            throw Error("Invalid continuation byte");
          }
          if (240 == (248 & t2) && (n2 = (7 & t2) << 18 | f() << 12 | f() << 6 | f()) >= 65536 && n2 <= 1114111)
            return n2;
          throw Error("Invalid UTF-8 detected");
        }
        e.exports = { version: "2.1.2", encode: function(e2, t2) {
          for (var n2 = false !== (t2 = t2 || {}).strict, o2 = a(e2), r2 = o2.length, i2 = -1, s2 = ""; ++i2 < r2; )
            s2 += l(o2[i2], n2);
          return s2;
        }, decode: function(e2, t2) {
          var n2 = false !== (t2 = t2 || {}).strict;
          o = a(e2), r = o.length, i = 0;
          for (var u2, c2 = []; false !== (u2 = p(n2)); )
            c2.push(u2);
          return function(e3) {
            for (var t3, n3 = e3.length, o2 = -1, r2 = ""; ++o2 < n3; )
              (t3 = e3[o2]) > 65535 && (r2 += s((t3 -= 65536) >>> 10 & 1023 | 55296), t3 = 56320 | 1023 & t3), r2 += s(t3);
            return r2;
          }(c2);
        } };
      }, function(e, t) {
        var n = void 0 !== n ? n : "undefined" != typeof WebKitBlobBuilder ? WebKitBlobBuilder : "undefined" != typeof MSBlobBuilder ? MSBlobBuilder : "undefined" != typeof MozBlobBuilder && MozBlobBuilder, o = function() {
          try {
            return 2 === new Blob(["hi"]).size;
          } catch (e2) {
            return false;
          }
        }(), r = o && function() {
          try {
            return 2 === new Blob([new Uint8Array([1, 2])]).size;
          } catch (e2) {
            return false;
          }
        }(), i = n && n.prototype.append && n.prototype.getBlob;
        function s(e2) {
          return e2.map(function(e3) {
            if (e3.buffer instanceof ArrayBuffer) {
              var t2 = e3.buffer;
              if (e3.byteLength !== t2.byteLength) {
                var n2 = new Uint8Array(e3.byteLength);
                n2.set(new Uint8Array(t2, e3.byteOffset, e3.byteLength)), t2 = n2.buffer;
              }
              return t2;
            }
            return e3;
          });
        }
        function a(e2, t2) {
          t2 = t2 || {};
          var o2 = new n();
          return s(e2).forEach(function(e3) {
            o2.append(e3);
          }), t2.type ? o2.getBlob(t2.type) : o2.getBlob();
        }
        function u(e2, t2) {
          return new Blob(s(e2), t2 || {});
        }
        "undefined" != typeof Blob && (a.prototype = Blob.prototype, u.prototype = Blob.prototype), e.exports = o ? r ? Blob : u : i ? a : void 0;
      }, function(e, t, n) {
        "use strict";
        var o = n(124);
        e.exports = function(e2) {
          var t2 = e2.xdomain, n2 = e2.xscheme, r = e2.enablesXDR;
          try {
            if ("undefined" != typeof XMLHttpRequest && (!t2 || o))
              return new XMLHttpRequest();
          } catch (i) {
          }
          try {
            if ("undefined" != typeof XDomainRequest && !n2 && r)
              return new XDomainRequest();
          } catch (i) {
          }
          if (!t2)
            try {
              return new self[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
            } catch (i) {
            }
        };
      }, function(e, t) {
        try {
          e.exports = "undefined" != typeof XMLHttpRequest && "withCredentials" in new XMLHttpRequest();
        } catch (n) {
          e.exports = false;
        }
      }, function(e, t, n) {
        "use strict";
        (function(t2) {
          var o, r, i = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e2) {
            return typeof e2;
          } : function(e2) {
            return e2 && "function" == typeof Symbol && e2.constructor === Symbol && e2 !== Symbol.prototype ? "symbol" : typeof e2;
          }, s = n(29), a = n(13), u = n(22), c = n(30), l = n(54);
          n(8)("engine.io-client:websocket");
          if ("undefined" == typeof uni && "undefined" == typeof wx || "undefined" != typeof WebSocket)
            if ("undefined" != typeof WebSocket)
              o = WebSocket;
            else if ("undefined" != typeof self)
              o = self.WebSocket || self.MozWebSocket;
            else
              try {
                r = n(126);
              } catch (d) {
              }
          var f = o || r;
          function p(e2) {
            e2 && e2.forceBase64 && (this.supportsBinary = false), ("undefined" == typeof uni && "undefined" == typeof wx || "undefined" != typeof WebSocket) && (this.perMessageDeflate = e2.perMessageDeflate, this.usingBrowserWebSocket = o && !e2.forceNode, this.protocols = e2.protocols, this.usingBrowserWebSocket || (f = r)), s.call(this, e2);
          }
          "undefined" == typeof uni && "undefined" == typeof wx || "undefined" != typeof WebSocket || (f = function(e2) {
            var t3 = this;
            if (t3.onopen = function() {
            }, t3.onclose = function() {
            }, t3.onmessage = function(e3) {
            }, t3.onerror = function(e3) {
            }, "object" === ("undefined" == typeof tt ? "undefined" : i(tt)) && tt.getSystemInfo) {
              var n2 = tt.connectSocket({ url: e2 });
              t3.send = function(e3) {
                n2.send({ data: e3 });
              }, t3.close = function() {
                n2.close();
              }, n2.onOpen(function() {
                t3.onopen();
              }), n2.onError(function(e3) {
                t3.onerror(e3);
              }), n2.onMessage(function(e3) {
                t3.onmessage(e3);
              }), n2.onClose(function() {
                t3.onclose();
              });
            } else if ("undefined" != typeof uni)
              t3.send = function(e3) {
                uni.sendSocketMessage({ data: e3 });
              }, t3.close = function() {
                uni.closeSocket();
              }, uni.onSocketOpen(function(e3) {
                t3.onopen();
              }), uni.onSocketError(function(e3) {
                t3.onerror(e3);
              }), uni.onSocketMessage(function(e3) {
                t3.onmessage(e3);
              }), uni.onSocketClose(function(e3) {
                t3.onclose();
              }), uni.connectSocket({ url: e2 });
            else {
              var o2 = wx.connectSocket({ url: e2 });
              t3.send = function(e3) {
                o2.send({ data: e3 });
              }, t3.close = function(e3) {
                o2.close({ code: 1e3 });
              }, o2.onOpen(function() {
                t3.onopen();
              }), o2.onError(function(e3) {
                t3.onerror(e3);
              }), o2.onMessage(function(e3) {
                t3.onmessage(e3);
              }), o2.onClose(function(e3) {
                t3.onclose(e3);
              });
            }
          }), e.exports = p, c(p, s), p.prototype.name = "websocket", p.prototype.supportsBinary = false, p.prototype.doOpen = function() {
            if (this.check()) {
              var e2, t3, n2 = this.uri();
              ("undefined" == typeof uni && "undefined" == typeof wx || "undefined" != typeof WebSocket) && (e2 = this.protocols), (t3 = "undefined" == typeof uni && "undefined" == typeof wx || "undefined" != typeof WebSocket ? { agent: this.agent, perMessageDeflate: this.perMessageDeflate } : { agent: this.agent }).pfx = this.pfx, t3.key = this.key, t3.passphrase = this.passphrase, t3.cert = this.cert, t3.ca = this.ca, t3.ciphers = this.ciphers, t3.rejectUnauthorized = this.rejectUnauthorized, this.extraHeaders && (t3.headers = this.extraHeaders), this.localAddress && (t3.localAddress = this.localAddress);
              try {
                "undefined" == typeof uni && "undefined" == typeof wx || "undefined" != typeof WebSocket ? this.ws = this.usingBrowserWebSocket && !this.isReactNative ? e2 ? new f(n2, e2) : new f(n2) : new f(n2, e2, t3) : this.ws = new f(n2);
              } catch (o2) {
                return this.emit("error", o2);
              }
              this.ws.binaryType === void 0 && (this.supportsBinary = false), this.ws.supports && this.ws.supports.binary ? (this.supportsBinary = true, this.ws.binaryType = "nodebuffer") : this.ws.binaryType = "arraybuffer", this.addEventListeners();
            }
          }, p.prototype.addEventListeners = function() {
            var e2 = this;
            this.ws.onopen = function() {
              e2.onOpen();
            }, this.ws.onclose = function() {
              e2.onClose();
            }, this.ws.onmessage = function(t3) {
              e2.onData(t3.data);
            }, this.ws.onerror = function(t3) {
              e2.onError("websocket error", t3);
            };
          }, p.prototype.write = function(e2) {
            var n2 = this;
            this.writable = false;
            for (var o2 = e2.length, r2 = 0, i2 = o2; r2 < i2; r2++)
              !function(e3) {
                a.encodePacket(e3, n2.supportsBinary, function(r3) {
                  if ("undefined" == typeof uni && "undefined" == typeof wx || "undefined" != typeof WebSocket) {
                    if (!n2.usingBrowserWebSocket) {
                      var i3 = {};
                      if (e3.options && (i3.compress = e3.options.compress), n2.perMessageDeflate)
                        ("string" == typeof r3 ? t2.byteLength(r3) : r3.length) < n2.perMessageDeflate.threshold && (i3.compress = false);
                    }
                    try {
                      n2.usingBrowserWebSocket ? n2.ws.send(r3) : n2.ws.send(r3, i3);
                    } catch (d) {
                    }
                  } else
                    try {
                      n2.ws.send(r3);
                    } catch (d) {
                    }
                  --o2 || s2();
                });
              }(e2[r2]);
            function s2() {
              n2.emit("flush"), setTimeout(function() {
                n2.writable = true, n2.emit("drain");
              }, 0);
            }
          }, p.prototype.onClose = function() {
            s.prototype.onClose.call(this);
          }, p.prototype.doClose = function() {
            "undefined" != typeof this.ws && this.ws.close();
          }, p.prototype.uri = function() {
            var e2 = this.query || {}, t3 = this.secure ? "wss" : "ws", n2 = "";
            return this.port && ("wss" === t3 && 443 !== Number(this.port) || "ws" === t3 && 80 !== Number(this.port)) && (n2 = ":" + this.port), this.timestampRequests && (e2[this.timestampParam] = l()), this.supportsBinary || (e2.b64 = 1), (e2 = u.encode(e2)).length && (e2 = "?" + e2), t3 + "://" + (-1 !== this.hostname.indexOf(":") ? "[" + this.hostname + "]" : this.hostname) + n2 + this.path + e2;
          }, p.prototype.check = function() {
            return !(!f || "__initialize" in f && this.name === p.prototype.name);
          };
        }).call(this, n(53).Buffer);
      }, function(e, t) {
      }, function(e, t) {
        e.exports = function(e2, t2) {
          for (var n = [], o = (t2 = t2 || 0) || 0; o < e2.length; o++)
            n[o - t2] = e2[o];
          return n;
        };
      }, function(e, t) {
        function n(e2) {
          e2 = e2 || {}, this.ms = e2.min || 100, this.max = e2.max || 1e4, this.factor = e2.factor || 2, this.jitter = e2.jitter > 0 && e2.jitter <= 1 ? e2.jitter : 0, this.attempts = 0;
        }
        e.exports = n, n.prototype.duration = function() {
          var e2 = this.ms * Math.pow(this.factor, this.attempts++);
          if (this.jitter) {
            var t2 = Math.random(), n2 = Math.floor(t2 * this.jitter * e2);
            e2 = 0 == (1 & Math.floor(10 * t2)) ? e2 - n2 : e2 + n2;
          }
          return 0 | Math.min(e2, this.max);
        }, n.prototype.reset = function() {
          this.attempts = 0;
        }, n.prototype.setMin = function(e2) {
          this.ms = e2;
        }, n.prototype.setMax = function(e2) {
          this.max = e2;
        }, n.prototype.setJitter = function(e2) {
          this.jitter = e2;
        };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = s(n(47)), i = s(n(9));
        function s(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var a = function(e2) {
          function t2(e3) {
            !function(e4, t3) {
              if (!(e4 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, t2);
            var n2 = function(e4, t3) {
              if (!e4)
                throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
              return !t3 || "object" != typeof t3 && "function" != typeof t3 ? e4 : t3;
            }(this, (t2.__proto__ || Object.getPrototypeOf(t2)).call(this));
            return n2.reconnectingObservers = [], n2.addReconnectingObserver(e3.onReconnecting), n2.addDisconnectedObserver(e3.onDisconnected), n2;
          }
          return function(e3, t3) {
            if ("function" != typeof t3 && null !== t3)
              throw new TypeError("Super expression must either be null or a function, not " + typeof t3);
            e3.prototype = Object.create(t3 && t3.prototype, { constructor: { value: e3, enumerable: false, writable: true, configurable: true } }), t3 && (Object.setPrototypeOf ? Object.setPrototypeOf(e3, t3) : e3.__proto__ = t3);
          }(t2, r["default"]), o(t2, [{ key: "connect", value: function(e3) {
            (function n2(e4, t3, o2) {
              null === e4 && (e4 = Function.prototype);
              var r2 = Object.getOwnPropertyDescriptor(e4, t3);
              if (r2 === void 0) {
                var i2 = Object.getPrototypeOf(e4);
                return null === i2 ? void 0 : n2(i2, t3, o2);
              }
              if ("value" in r2)
                return r2.value;
              var s2 = r2.get;
              return s2 === void 0 ? void 0 : s2.call(o2);
            })(t2.prototype.__proto__ || Object.getPrototypeOf(t2.prototype), "connect", this).call(this), this.io = this.io.connect(e3.uri, e3.opts), this.initListener();
          } }, { key: "doEmit", value: function(e3, t3, n2) {
            this.io.emit(e3, t3, n2);
          } }, { key: "initListener", value: function() {
            var e3 = this;
            this.io.on("reconnecting", function(t3) {
              e3.status = i["default"].CONNECTING, e3.notify(e3.reconnectingObservers, t3);
            }), this.io.on("connect", function() {
              e3.status = i["default"].CONNECTED, e3.notify(e3.connectedObservers);
            }), this.io.on("disconnect", function() {
              e3.status = i["default"].DISCONNECTED, e3.notify(e3.disconnectedObservers);
            }), this.io.on("connect_error", function(e4) {
            });
          } }, { key: "addReconnectingObserver", value: function(e3) {
            this.reconnectingObservers.push(e3);
          } }]), t2;
        }();
        t["default"] = a;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(0);
        var i = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.callback = r.noop, this.guidList = [], this.callback = t2;
          }
          return o(e2, [{ key: "onMessage", value: function(e3, t2) {
            "string" == typeof t2 && (t2 = JSON.parse(t2)), this.guidList.findIndex(function(e4) {
              return e4 === t2.i;
            }) > -1 || (this.guidList.unshift(t2.i), this.guidList.length > 300 && this.guidList.pop(), this.callback(t2));
          } }]), e2;
        }();
        t["default"] = i;
      }, function(e, t, n) {
        "use strict";
        t.__esModule = true, t.AnonymousUserIdRepository = void 0;
        var o = n(0), r = n(37), i = function() {
          function e2() {
          }
          return e2.get = function() {
            var t2 = e2.storage;
            if (null !== t2) {
              var n2 = t2.get(e2.ANONYMOUS_USER_ID_KEY);
              if (!o.calibrator.isEmpty(n2))
                return n2;
            }
            return null;
          }, e2.put = function(t2) {
            var n2 = e2.storage;
            null !== n2 && n2.put(e2.ANONYMOUS_USER_ID_KEY, t2);
          }, e2.storage = r.LocalStorageDispatcher.localStorage(), e2.ANONYMOUS_USER_ID_KEY = "goeasy-anonymous-user-id", e2;
        }();
        t.AnonymousUserIdRepository = i;
      }, function(e, t, n) {
        "use strict";
        t.__esModule = true, t.clientInfo = void 0;
        var o = n(31), r = n(15), i = new (function() {
          function e2() {
            this.platform = o.PlatformDetector.currentPlatform(), this.framework = r.FrameworkDetector.currentFramework(), this.z = this.toZ();
          }
          return e2.prototype.toZ = function() {
            for (var e3 = JSON.stringify({ platform: this.platform, framework: this.framework }), t2 = "", n2 = 0; n2 < e3.length; n2++) {
              var o2 = e3.charCodeAt(n2);
              t2 += String.fromCharCode(o2 + 5);
            }
            return t2;
          }, e2;
        }())();
        t.clientInfo = i;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        t.ModuleType = { IM: "IM", PUBSUB: "PUBSUB" };
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(0), i = n(5), s = c(n(3)), a = c(n(1)), u = n(4);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.pubSub = null, this.pubSub = t2;
          }
          return o(e2, [{ key: "get", value: function(e3, t2) {
            if (r.calibrator.isFunction(e3.onSuccess) || (e3.onSuccess = r.noop), r.calibrator.isFunction(e3.onFailed) || (e3.onFailed = r.noop), r.calibrator.isDef(e3.channel)) {
              r.calibrator.isNumber(e3.channel) && (e3.channel = e3.channel.toString());
              var n2 = new s["default"]({ name: i.EmitType.historyMessages, permission: a["default"].READ, params: e3, singleTimeout: u.SocketTimeout.commonQuerySingle, totalTimeout: u.SocketTimeout.commonQueryTotal, success: function(t3) {
                e3.onSuccess({ code: t3.resultCode || t3.code || 200, content: t3.content });
              }, fail: function(t3) {
                e3.onFailed({ code: t3.resultCode || t3.code, content: t3.content });
              } });
              this.pubSub.goEasySocket.emit(n2);
            } else
              e3.onFailed(res);
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(0), i = n(5), s = c(n(3)), a = c(n(1)), u = n(4);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.pubSub = null, this.pubSub = t2;
          }
          return o(e2, [{ key: "byChannel", value: function(e3) {
            var t2 = { channels: [], includeUsers: false, distinct: false };
            if (r.calibrator.isFunction(e3.onSuccess) || (e3.onSuccess = r.noop), r.calibrator.isFunction(e3.onFailed) || (e3.onFailed = r.noop), Array.isArray(e3.channels))
              for (var n2 = 0; n2 < e3.channels.length; n2++) {
                var o2 = e3.channels[n2];
                r.calibrator.isNumber(o2) && (o2 = o2.toString()), t2.channels.push(o2);
              }
            if (0 != t2.channels.length) {
              1 == e3.includeUsers && (t2.includeUsers = true), 1 == e3.distinct && (t2.distinct = true);
              var c2 = new s["default"]({ name: i.EmitType.hereNow, permission: a["default"].READ, params: t2, singleTimeout: u.SocketTimeout.commonQuerySingle, totalTimeout: u.SocketTimeout.commonQueryTotal, success: function(t3) {
                var n3 = t3.content, o3 = n3.channels;
                for (var r2 in o3)
                  if (o3.hasOwnProperty(r2)) {
                    var i2 = o3[r2];
                    i2.users = i2.users.map(function(e4) {
                      return e4.data = JSON.parse(e4.data), e4;
                    });
                  }
                e3.onSuccess({ code: t3.resultCode || t3.code || 200, content: n3 });
              }, fail: function(t3) {
                e3.onFailed({ code: t3.resultCode || t3.code || 200, content: t3.content });
              } });
              this.pubSub.goEasySocket.emit(c2);
            } else
              e3.onFailed({ code: 408, content: "channels is required." });
          } }, { key: "byUserId", value: function(e3) {
            var t2 = { userIds: [], distinct: true };
            if (r.calibrator.isFunction(e3.onSuccess) || (e3.onSuccess = r.noop), r.calibrator.isFunction(e3.onFailed) || (e3.onFailed = r.noop), r.calibrator.isDef(e3.userIds) && (t2.userIds = e3.userIds), 0 == e3.distinct && (t2.distinct = false), 0 === t2.userIds.length)
              e3.onFailed({ code: 400, content: "userIds is required" });
            else if (t2.userIds.length > 500)
              e3.onFailed({ code: 400, content: "userIds is over max length 500" });
            else {
              var n2 = new s["default"]({ name: i.EmitType.hereNowByUserIds, permission: a["default"].READ, params: t2, singleTimeout: u.SocketTimeout.commonQuerySingle, totalTimeout: u.SocketTimeout.commonQueryTotal, success: function(t3) {
                var n3 = t3.content;
                n3 = n3.map(function(e4) {
                  var t4 = {};
                  return t4.id = e4.userId, t4.data = e4.userData ? JSON.parse(e4.userData) : {}, t4;
                }), e3.onSuccess({ code: t3.resultCode || t3.code || 200, content: n3 });
              }, fail: function(t3) {
                e3.onFailed({ code: t3.resultCode || t3.code || 200, content: t3.content });
              } });
              this.pubSub.goEasySocket.emit(n2);
            }
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(0), i = c(n(3)), s = n(5), a = c(n(1)), u = n(4);
        function c(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var l = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.pubSub = null, this.pubSub = t2;
          }
          return o(e2, [{ key: "publish", value: function(e3) {
            if (r.calibrator.isFunction(e3.onFailed) || (e3.onFailed = r.noop), r.calibrator.isFunction(e3.onSuccess) || (e3.onSuccess = r.noop), r.calibrator.isEmpty(e3.channel))
              throw { code: 400, content: "channel is required." };
            if (r.calibrator.isNumber(e3.channel) && (e3.channel = e3.channel.toString()), r.calibrator.isEmpty(e3.message))
              throw { code: 400, content: "message is required." };
            if (r.calibrator.isNumber(e3.message) && (e3.message = e3.message.toString()), !r.calibrator.isString(e3.message))
              throw { code: 400, content: "TypeError: message requires string." };
            if (r.calibrator.isObject(e3.notification)) {
              if (r.calibrator.isEmpty(e3.notification.title))
                throw { code: 400, content: "notification.title is required." };
              if (!r.calibrator.isString(e3.notification.title))
                throw { code: 400, content: "TypeError: notification.title requires string." };
              if (e3.notification.title.length > 32)
                throw { code: 400, content: "TypeError: notification.title over max length 32." };
              if (r.calibrator.isEmpty(e3.notification.body))
                throw { code: 400, content: "notification.body is required." };
              if (!r.calibrator.isString(e3.notification.body))
                throw { code: 400, content: "TypeError: notification.body must be string." };
              if (e3.notification.body.length > 50)
                throw { code: 400, content: "notification.body over max length 50." };
            } else if (r.calibrator.isPrimitive(e3.notification))
              throw { code: 400, content: "TypeError: notification requires an object." };
            var t2 = { channel: e3.channel, content: e3.message, nt: e3.notification, guid: r.UUID.get() }, n2 = new i["default"]({ name: s.EmitType.publish, params: t2, singleTimeout: u.SocketTimeout.commonRequestSingle, totalTimeout: u.SocketTimeout.commonRequestTotal, permission: a["default"].WRITE, success: function(t3) {
              e3.onSuccess({ code: 200, content: "ok" });
            }, fail: function(t3) {
              e3.onFailed({ code: t3.resultCode, content: t3.content });
            } });
            this.pubSub.goEasySocket.emit(n2);
          } }]), e2;
        }();
        t["default"] = l;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(0), i = h(n(3)), s = n(5), a = h(n(1)), u = h(n(138)), c = h(n(17)), l = n(4), f = h(n(9)), p = n(27), d = n(60);
        function h(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var y = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.subscriptions = [], this.pubSub = null, this.pubSub = t2;
          }
          return o(e2, [{ key: "initialGoEasySocket", value: function() {
            var e3 = this.pubSub.goEasySocket;
            e3.addMessageObserver(c["default"].message, this.onNewMessage.bind(this)), e3.addExpiredReconnectedObserver(this.onExpiredReconnected.bind(this)), e3.addConnectedObserver(this.onReconnected.bind(this));
          } }, { key: "resubscribe", value: function() {
            var e3 = this.subscriptions.slice(0);
            this.subscriptions = [];
            for (var t2 = 0; t2 < e3.length; t2++)
              0 != e3[t2].channels.length && this.subscribe(e3[t2]);
          } }, { key: "onExpiredReconnected", value: function() {
            this.resubscribe();
          } }, { key: "onReconnected", value: function() {
            this.pubSub.neverConnect || this.pubSub.goEasySocket.status == f["default"].RECONNECTED || this.resubscribe();
          } }, { key: "onNewMessage", value: function(e3) {
            if (!(e3.n.indexOf("_presence") > -1)) {
              e3.a && this.pubSub.goEasySocket.sendAck("ack", { publishGuid: e3.i });
              var t2 = { time: e3.t, channel: e3.n, content: e3.c };
              p.GoEasyEventCenter.fire(d.PUBSUB_INTERNAL_EVENTS.MESSAGE_RECEIVED, e3), this.findSubscriptionByChannel(t2.channel).onMessage(t2);
            }
          } }, { key: "formatOptions", value: function(e3) {
            var t2 = !r.calibrator.isEmpty(e3.channel), n2 = !r.calibrator.isEmpty(e3.channels);
            if (this.formatCallback(e3), r.calibrator.isFunction(e3.onMessage) || (e3.onMessage = r.noop), !t2 && !n2)
              return e3.onFailed({ code: 400, content: "channel is required" }), false;
            if (!t2 || !n2) {
              if (t2 && (r.calibrator.isNumber(e3.channel) && (e3.channel = e3.channel.toString()), e3.channels = [e3.channel]), n2) {
                if (!Array.isArray(e3.channels) || 0 == e3.channels.length)
                  return void e3.onFailed({ code: 400, content: "channels must be an array" });
                if (e3.channels.length > 500)
                  return e3.onFailed({ code: 400, content: "channels over max length:500" }), false;
                for (var o2 = 0, i2 = e3.channels.length; o2 < i2; o2++)
                  if (r.calibrator.isNumber(e3.channels[o2]) && (e3.channels[o2] = e3.channels[o2].toString()), r.calibrator.isEmpty(e3.channels[o2]))
                    return e3.onFailed({ code: 400, content: "Channels array contains empty channel" }), false;
              }
              return true;
            }
            e3.onFailed({ code: 400, content: "subscribe to either channel or channels, not both" });
          } }, { key: "formatCallback", value: function(e3) {
            r.calibrator.isFunction(e3.onSuccess) || (e3.onSuccess = r.noop), r.calibrator.isFunction(e3.onFailed) || (e3.onFailed = r.noop);
          } }, { key: "subscribe", value: function(e3) {
            var t2 = this;
            if (this.formatOptions(e3)) {
              var n2 = new i["default"]({ name: s.EmitType.subscribe, permission: a["default"].READ, singleTimeout: l.SocketTimeout.commonInfiniteSingle, totalTimeout: l.SocketTimeout.commonInfiniteTotal, params: { channels: e3.channels }, success: function() {
                var n3 = new u["default"]({ channels: e3.channels, onSuccess: e3.onSuccess, onFailed: e3.onFailed, onMessage: e3.onMessage });
                t2.subscriptions.push(n3), e3.onSuccess({ code: 200, content: "ok" });
              }, fail: function(t3) {
                e3.onFailed({ code: t3.resultCode, content: t3.content });
              } });
              this.pubSub.goEasySocket.emit(n2);
            }
          } }, { key: "unsubscribe", value: function(e3) {
            var t2 = this;
            if (this.formatCallback(e3), r.calibrator.isDef(e3.channel))
              if (r.calibrator.isNumber(e3.channel) && (e3.channel = e3.channel.toString()), this.findSubscriptionByChannel(e3.channel)) {
                var n2 = new i["default"]({ name: s.EmitType.unsubscribe, params: { channel: e3.channel }, permission: a["default"].READ, singleTimeout: l.SocketTimeout.commonRequestSingle, totalTimeout: l.SocketTimeout.commonRequestTotal, success: function() {
                  e3.onSuccess({ code: 200, content: "ok" }), t2.removeChannel(e3.channel);
                }, fail: function(t3) {
                  e3.onFailed({ code: t3.resultCode, content: t3.content });
                } });
                this.pubSub.goEasySocket.emit(n2);
              } else
                e3.onFailed({ code: 400, content: "channel[" + e3.channel + "] is not subscribed" });
            else
              e3.onFailed({ code: 400, content: "channel is required" });
          } }, { key: "removeChannel", value: function(e3) {
            for (var t2 = 0; t2 < this.subscriptions.length; t2++)
              for (var n2 = this.subscriptions[t2].channels, o2 = 0; o2 < n2.length; o2++)
                if (n2[o2] == e3) {
                  this.subscriptions[t2].channels.splice(o2, 1);
                  break;
                }
          } }, { key: "findSubscriptionByChannel", value: function(e3) {
            for (var t2 = false, n2 = null, o2 = this.subscriptions.length - 1; o2 >= 0; o2--) {
              for (var r2 = this.subscriptions[o2].channels, i2 = 0; i2 < r2.length; i2++)
                if (r2[i2] == e3) {
                  t2 = true, n2 = this.subscriptions[o2];
                  break;
                }
              if (t2)
                break;
            }
            return n2;
          } }]), e2;
        }();
        t["default"] = y;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }();
        var r = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.channels = [], this.onSuccess = null, this.onFailed = null, this.onMessage = null, this.channels = t2.channels, this.onSuccess = t2.onSuccess, this.onFailed = t2.onFailed, this.onMessage = t2.onMessage;
          }
          return o(e2, [{ key: "empty", value: function() {
          } }]), e2;
        }();
        t["default"] = r;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }(), r = n(0), i = p(n(3)), s = n(5), a = p(n(1)), u = n(4), c = p(n(17)), l = p(n(140)), f = p(n(9));
        function p(e2) {
          return e2 && e2.__esModule ? e2 : { "default": e2 };
        }
        var d = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.presenters = [], this.pubSub = null, this.pubSub = t2;
          }
          return o(e2, [{ key: "initialGoEasySocket", value: function() {
            var e3 = this.pubSub.goEasySocket;
            e3.addMessageObserver(c["default"].message, this.onNewMessage.bind(this)), e3.addExpiredReconnectedObserver(this.onExpiredReconnected.bind(this)), e3.addConnectedObserver(this.onReconnected.bind(this));
          } }, { key: "resubscribe", value: function() {
            var e3 = this.presenters.slice(0);
            this.presenters = [];
            for (var t2 = 0; t2 < e3.length; t2++) {
              for (var n2 = 0; n2 < e3[t2].channels.length; n2++) {
                var o2 = e3[t2].channels[n2].split("_presence");
                e3[t2].channels[n2] = o2[0];
              }
              0 != e3[t2].channels.length && this.subscribePresence(e3[t2]);
            }
          } }, { key: "onExpiredReconnected", value: function() {
            this.resubscribe();
          } }, { key: "onReconnected", value: function() {
            this.pubSub.neverConnect || this.pubSub.goEasySocket.status == f["default"].RECONNECTED || this.resubscribe();
          } }, { key: "onNewMessage", value: function(e3) {
            if (-1 != e3.n.indexOf("_presence")) {
              var t2 = this.findPresenceByChannel(e3.n);
              if (t2) {
                var n2 = JSON.parse(e3.c);
                n2.events = n2.events.map(function(e4) {
                  var t3 = e4.userData ? JSON.parse(e4.userData) : {};
                  return { time: e4.time, action: e4.action, id: e4.userId, data: t3 };
                }), t2.onPresence(n2);
              }
            }
          } }, { key: "formatOptions", value: function(e3) {
            var t2 = !r.calibrator.isEmpty(e3.channel), n2 = !r.calibrator.isEmpty(e3.channels);
            if (this.formatCallback(e3), r.calibrator.isFunction(e3.onPresence) || (e3.onPresence = r.noop), !t2 && !n2)
              return e3.onFailed({ code: 400, content: "channel is required" }), false;
            if (!t2 || !n2) {
              if (t2 && (r.calibrator.isNumber(e3.channel) && (e3.channel = e3.channel.toString()), e3.channels = [e3.channel]), n2) {
                if (!Array.isArray(e3.channels) || 0 == e3.channels.length)
                  return void e3.onFailed({ code: 400, content: "channels must be an array" });
                if (e3.channels.length > 500)
                  return e3.onFailed({ code: 400, content: "channels over max length:500" }), false;
                for (var o2 = 0, i2 = e3.channels.length; o2 < i2; o2++)
                  if (r.calibrator.isNumber(e3.channels[o2]) && (e3.channels[o2] = e3.channels[o2].toString()), r.calibrator.isEmpty(e3.channels[o2]))
                    return e3.onFailed({ code: 400, content: "Channels array contains empty channel" }), false;
              }
              return true;
            }
            e3.onFailed({ code: 400, content: "subscribe to either channel or channels, not both" });
          } }, { key: "formatCallback", value: function(e3) {
            r.calibrator.isFunction(e3.onSuccess) || (e3.onSuccess = r.noop), r.calibrator.isFunction(e3.onFailed) || (e3.onFailed = r.noop);
          } }, { key: "subscribePresence", value: function(e3) {
            var t2 = this;
            if (this.formatOptions(e3)) {
              Array.isArray(e3.channels) && (e3.channels = e3.channels.map(function(e4) {
                return e4 += "_presence";
              }));
              var n2 = new i["default"]({ name: s.EmitType.subscribe, permission: a["default"].READ, singleTimeout: u.SocketTimeout.commonInfiniteSingle, totalTimeout: u.SocketTimeout.commonInfiniteTotal, params: { channels: e3.channels }, success: function() {
                var n3 = new l["default"]({ channels: e3.channels, onSuccess: e3.onSuccess, onFailed: e3.onFailed, onPresence: e3.onPresence });
                t2.presenters.push(n3), e3.onSuccess({ code: 200, content: "ok" });
              }, fail: function(t3) {
                e3.onFailed({ code: t3.resultCode, content: t3.content });
              } });
              this.pubSub.goEasySocket.emit(n2);
            }
          } }, { key: "unsubscribePresence", value: function(e3) {
            var t2 = this;
            if (this.formatCallback(e3), r.calibrator.isDef(e3.channel))
              if (e3.channel += "_presence", this.findPresenceByChannel(e3.channel)) {
                var n2 = new i["default"]({ name: s.EmitType.unsubscribe, params: { channel: e3.channel }, permission: a["default"].READ, singleTimeout: u.SocketTimeout.commonRequestSingle, totalTimeout: u.SocketTimeout.commonRequestTotal, success: function() {
                  e3.onSuccess({ code: 200, content: "ok" }), t2.removeChannel(e3.channel);
                }, fail: function(t3) {
                  e3.onFailed({ code: t3.resultCode, content: t3.content });
                } });
                this.pubSub.goEasySocket.emit(n2);
              } else
                e3.onFailed({ code: 400, content: "channel[" + e3.channel + "] is not subscribed" });
            else
              e3.onFailed({ code: 400, content: "channel is required" });
          } }, { key: "removeChannel", value: function(e3) {
            for (var t2 = 0; t2 < this.presenters.length; t2++)
              for (var n2 = this.presenters[t2].channels, o2 = 0; o2 < n2.length; o2++)
                if (n2[o2] == e3) {
                  this.presenters[t2].channels.splice(o2, 1);
                  break;
                }
          } }, { key: "findPresenceByChannel", value: function(e3) {
            for (var t2 = false, n2 = null, o2 = this.presenters.length - 1; o2 >= 0; o2--) {
              for (var r2 = this.presenters[o2].channels, i2 = 0; i2 < r2.length; i2++)
                if (r2[i2] == e3) {
                  t2 = true, n2 = this.presenters[o2];
                  break;
                }
              if (t2)
                break;
            }
            return n2;
          } }]), e2;
        }();
        t["default"] = d;
      }, function(e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: true });
        var o = /* @__PURE__ */ function() {
          function e2(e3, t2) {
            for (var n2 = 0; n2 < t2.length; n2++) {
              var o2 = t2[n2];
              o2.enumerable = o2.enumerable || false, o2.configurable = true, "value" in o2 && (o2.writable = true), Object.defineProperty(e3, o2.key, o2);
            }
          }
          return function(t2, n2, o2) {
            return n2 && e2(t2.prototype, n2), o2 && e2(t2, o2), t2;
          };
        }();
        var r = function() {
          function e2(t2) {
            !function(e3, t3) {
              if (!(e3 instanceof t3))
                throw new TypeError("Cannot call a class as a function");
            }(this, e2), this.channels = [], this.onSuccess = null, this.onFailed = null, this.onPresence = null, this.channels = t2.channels, this.onSuccess = t2.onSuccess, this.onFailed = t2.onFailed, this.onPresence = t2.onPresence;
          }
          return o(e2, [{ key: "empty", value: function() {
          } }]), e2;
        }();
        t["default"] = r;
      }, function(e, t, n) {
        "use strict";
        var o = this && this.__read || function(e2, t2) {
          var n2 = "function" == typeof Symbol && e2[Symbol.iterator];
          if (!n2)
            return e2;
          var o2, r2, i2 = n2.call(e2), s2 = [];
          try {
            for (; (void 0 === t2 || t2-- > 0) && !(o2 = i2.next()).done; )
              s2.push(o2.value);
          } catch (a2) {
            r2 = { error: a2 };
          } finally {
            try {
              o2 && !o2.done && (n2 = i2["return"]) && n2.call(i2);
            } finally {
              if (r2)
                throw r2.error;
            }
          }
          return s2;
        };
        t.__esModule = true, t.GoEasyNotification = void 0;
        var r = n(59), i = n(0), s = n(27), a = n(46), u = n(60), c = n(15), l = n(31), f = n(16), p = n(11), d = n(7), h = function() {
          function e2(e3) {
            this.uniappPlugin = null, this.regIdPromise = null, this.onClickNotificationCallback = null, this.allowNotification = e3, this.supportNotification() && (this.uniappPlugin = uni.requireNativePlugin("GoEasy-Uniapp"), this.uniappPlugin ? this.regIdPromise = this.askRegId() : console.warn("No GoEasy-Uniapp Native Plugin."), this.listenNewMessage());
          }
          return e2.prototype.listenNewMessage = function() {
            var e3 = this;
            s.GoEasyEventCenter.on(a.IM_INTERNAL_EVENTS.MESSAGE_RECEIVED, function(t2) {
              return e3.onReceivedIMMessage(t2);
            }), s.GoEasyEventCenter.on(u.PUBSUB_INTERNAL_EVENTS.MESSAGE_RECEIVED, function(t2) {
              return e3.onReceivedPubSubMessage(t2);
            });
          }, e2.prototype.onReceivedIMMessage = function(e3) {
            var t2 = this;
            if (i.calibrator.isObject(e3.nt) && r.uniApp.runningBackend()) {
              var n2 = f["default"].assemble(e3), s2 = { id: n2.messageId, tm: n2.timestamp, t: n2.type, sid: n2.senderId, rid: n2.receiverId, gid: n2.groupId, tt: e3.t, nt: e3.nt, sd: null, gd: null };
              e3.t === d.ConversationType.PRIVATE ? p.im._dataCache.loadData(n2.senderId, d.ConversationType.PRIVATE).then(function(e4) {
                s2.sd = JSON.stringify(e4), t2.createLocalNotification(s2);
              })["catch"](function(e4) {
                t2.createLocalNotification(s2);
              }) : e3.t === d.ConversationType.GROUP ? Promise.all([p.im._dataCache.loadData(n2.senderId, d.ConversationType.PRIVATE), p.im._dataCache.loadData(n2.groupId, d.ConversationType.GROUP)]).then(function(e4) {
                var n3 = o(e4, 2), r2 = n3[0], i2 = n3[1];
                s2.sd = JSON.stringify(r2), s2.gd = JSON.stringify(i2), t2.createLocalNotification(s2);
              })["catch"](function(e4) {
                t2.createLocalNotification(s2);
              }) : this.createLocalNotification(s2);
            }
          }, e2.prototype.onReceivedPubSubMessage = function(e3) {
            if (i.calibrator.isObject(e3.nt) && r.uniApp.runningBackend()) {
              var t2 = { ch: e3.n, ctt: e3.c, nt: e3.nt };
              this.createLocalNotification(t2);
            }
          }, e2.prototype.createLocalNotification = function(e3) {
            var t2 = e3.nt.t, n2 = e3.nt.c, o2 = Object.assign({ title: t2, body: n2 }, e3, { g: 1 });
            delete o2.nt, i.calibrator.isObject(o2) && o2.body && o2.title ? this.uniappPlugin ? this.uniappPlugin.createLocalNotification(o2) : "undefined" != typeof plus && plus.push.createMessage(o2.body, JSON.stringify(o2), { title: o2.title }) : console.warn("The notification message must contain the <title> and <body> fields");
          }, e2.prototype.askRegId = function() {
            var e3 = this, t2 = null, n2 = 0, o2 = function() {
              return new Promise(function(r2, i2) {
                e3.uniappPlugin.regId(function(e4) {
                  r2(e4);
                }, function(r3) {
                  if (!(1e6 === r3.data.code && n2 <= 10))
                    return clearTimeout(t2), i2(r3);
                  t2 = setTimeout(function() {
                    n2++, e3.regIdPromise = o2();
                  }, 3500);
                });
              });
            };
            return o2();
          }, e2.prototype.getRegIdPromise = function() {
            return this.regIdPromise;
          }, e2.prototype.supportNotification = function() {
            var e3 = l.PlatformDetector.currentPlatform(), t2 = c.FrameworkDetector.currentFramework();
            return this.allowNotification && t2 === c.Framework.UNIAPP && (e3 === l.Platform.APP_ANDROID || e3 === l.Platform.APP_IOS);
          }, e2.prototype.parseMessage = function(e3) {
            return e3.ch ? { channel: e3.ch, content: e3.ctt } : { messageId: e3.id, timestamp: e3.tm, type: e3.t, senderId: e3.sid, senderData: e3.sd ? JSON.parse(e3.sd) : void 0, toType: e3.tt, groupId: e3.gid, groupData: e3.gd ? JSON.parse(e3.gd) : void 0 };
          }, e2.prototype.listenIOSUserNotificationClick = function() {
            var e3 = this;
            this.uniappPlugin.onClickNotification(function(t2) {
              if (e3.availableIntent(t2)) {
                var n2 = e3.parseMessage(t2);
                e3.onClickNotificationCallback(n2);
              }
            });
          }, e2.prototype.listenAndroidNewIntent = function() {
            var e3 = this;
            plus.globalEvent.addEventListener("newintent", function() {
              var t2 = plus.runtime.arguments;
              try {
                var n2 = JSON.parse(t2);
                if (n2 = e3.extactIntentIfXiaoMi(n2), !e3.availableIntent(n2))
                  return;
                var o2 = e3.parseMessage(n2);
                e3.onClickNotificationCallback(o2);
              } catch (r2) {
              }
            }, false);
          }, e2.prototype.listenPlusClickNotification = function() {
            var e3 = this;
            plus.push.addEventListener("click", function(t2) {
              if (t2 && t2.payload)
                try {
                  var n2 = "string" == typeof t2.payload ? JSON.parse(t2.payload) : t2.payload, o2 = e3.parseMessage(n2);
                  e3.onClickNotificationCallback(o2);
                } catch (r2) {
                }
            });
          }, e2.prototype.listenGoEasyClickNotification = function() {
            var e3 = l.PlatformDetector.currentPlatform();
            e3 === l.Platform.APP_IOS ? this.listenIOSUserNotificationClick() : e3 === l.Platform.APP_ANDROID && this.listenAndroidNewIntent(), this.getIntentData();
          }, e2.prototype.availableIntent = function(e3) {
            return e3 && Object.keys(e3).length && e3.g && 1 === parseInt(e3.g);
          }, e2.prototype.extactIntentIfXiaoMi = function(e3) {
            var t2 = /content=\{(\{.*\})\},/;
            if (e3.key_message && t2.exec(e3.key_message)) {
              var n2 = e3.key_message.match(t2);
              e3 = n2.length ? JSON.parse(n2[1]) : null;
            }
            return e3;
          }, e2.prototype.getIntentData = function() {
            var e3 = this;
            this.uniappPlugin.getIntentData(function(t2) {
              if (e3.availableIntent(t2)) {
                var n2 = e3.parseMessage(t2);
                e3.onClickNotificationCallback(n2);
              }
            });
          }, e2.prototype.onClickNotification = function(e3) {
            if (this.supportNotification()) {
              if (!i.calibrator.isFunction(e3))
                throw new Error("The arguments must be a function.");
              null === this.onClickNotificationCallback ? (this.onClickNotificationCallback = e3, this.uniappPlugin ? this.listenGoEasyClickNotification() : this.listenPlusClickNotification()) : console.warn("The onClickNotification event has been listened on. Please do not listen to it more than once.");
            } else
              console.warn("The current environment doesn't support or allowNotification is false.");
          }, e2;
        }();
        t.GoEasyNotification = h;
      }])["default"];
    });
  }
});
export default require_goeasy_min();
/*! Bundled license information:

goeasy/goeasy.min.js:
  (*!
   * The buffer module from node.js, for the browser.
   *
   * @author   Feross Aboukhadijeh <http://feross.org>
   * @license  MIT
   *)
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)
  (*! https://mths.be/utf8js v2.1.2 by @mathias *)
*/
//# sourceMappingURL=goeasy.js.map
