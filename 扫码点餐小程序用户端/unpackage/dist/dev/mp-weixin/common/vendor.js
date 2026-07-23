"use strict";
/**
* @vue/shared v3.4.21
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function makeMap(str, expectsLowerCase) {
  const set2 = new Set(str.split(","));
  return expectsLowerCase ? (val) => set2.has(val.toLowerCase()) : (val) => set2.has(val);
}
const EMPTY_OBJ = Object.freeze({});
const EMPTY_ARR = Object.freeze([]);
const NOOP = () => {
};
const NO = () => false;
const isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // uppercase letter
(key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
const isModelListener = (key) => key.startsWith("onUpdate:");
const extend$1 = Object.assign;
const remove = (arr, el) => {
  const i2 = arr.indexOf(el);
  if (i2 > -1) {
    arr.splice(i2, 1);
  }
};
const hasOwnProperty$1 = Object.prototype.hasOwnProperty;
const hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
const isArray$1 = Array.isArray;
const isMap = (val) => toTypeString(val) === "[object Map]";
const isSet = (val) => toTypeString(val) === "[object Set]";
const isFunction$1 = (val) => typeof val === "function";
const isString$1 = (val) => typeof val === "string";
const isSymbol = (val) => typeof val === "symbol";
const isObject$2 = (val) => val !== null && typeof val === "object";
const isPromise$1 = (val) => {
  return (isObject$2(val) || isFunction$1(val)) && isFunction$1(val.then) && isFunction$1(val.catch);
};
const objectToString = Object.prototype.toString;
const toTypeString = (value) => objectToString.call(value);
const toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
const isPlainObject = (val) => toTypeString(val) === "[object Object]";
const isIntegerKey = (key) => isString$1(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
const isReservedProp = /* @__PURE__ */ makeMap(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
);
const isBuiltInDirective = /* @__PURE__ */ makeMap(
  "bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"
);
const cacheStringFunction = (fn2) => {
  const cache = /* @__PURE__ */ Object.create(null);
  return (str) => {
    const hit = cache[str];
    return hit || (cache[str] = fn2(str));
  };
};
const camelizeRE = /-(\w)/g;
const camelize = cacheStringFunction((str) => {
  return str.replace(camelizeRE, (_2, c2) => c2 ? c2.toUpperCase() : "");
});
const hyphenateRE = /\B([A-Z])/g;
const hyphenate = cacheStringFunction(
  (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
);
const capitalize = cacheStringFunction((str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
});
const toHandlerKey = cacheStringFunction((str) => {
  const s2 = str ? `on${capitalize(str)}` : ``;
  return s2;
});
const hasChanged = (value, oldValue) => !Object.is(value, oldValue);
const invokeArrayFns$1 = (fns, arg) => {
  for (let i2 = 0; i2 < fns.length; i2++) {
    fns[i2](arg);
  }
};
const def = (obj, key, value) => {
  Object.defineProperty(obj, key, {
    configurable: true,
    enumerable: false,
    value
  });
};
const looseToNumber = (val) => {
  const n2 = parseFloat(val);
  return isNaN(n2) ? val : n2;
};
function normalizeStyle(value) {
  if (isArray$1(value)) {
    const res2 = {};
    for (let i2 = 0; i2 < value.length; i2++) {
      const item = value[i2];
      const normalized = isString$1(item) ? parseStringStyle(item) : normalizeStyle(item);
      if (normalized) {
        for (const key in normalized) {
          res2[key] = normalized[key];
        }
      }
    }
    return res2;
  } else if (isString$1(value) || isObject$2(value)) {
    return value;
  }
}
const listDelimiterRE = /;(?![^(]*\))/g;
const propertyDelimiterRE = /:([^]+)/;
const styleCommentRE = /\/\*[^]*?\*\//g;
function parseStringStyle(cssText) {
  const ret = {};
  cssText.replace(styleCommentRE, "").split(listDelimiterRE).forEach((item) => {
    if (item) {
      const tmp = item.split(propertyDelimiterRE);
      tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
    }
  });
  return ret;
}
function normalizeClass(value) {
  let res2 = "";
  if (isString$1(value)) {
    res2 = value;
  } else if (isArray$1(value)) {
    for (let i2 = 0; i2 < value.length; i2++) {
      const normalized = normalizeClass(value[i2]);
      if (normalized) {
        res2 += normalized + " ";
      }
    }
  } else if (isObject$2(value)) {
    for (const name in value) {
      if (value[name]) {
        res2 += name + " ";
      }
    }
  }
  return res2.trim();
}
const toDisplayString = (val) => {
  return isString$1(val) ? val : val == null ? "" : isArray$1(val) || isObject$2(val) && (val.toString === objectToString || !isFunction$1(val.toString)) ? JSON.stringify(val, replacer, 2) : String(val);
};
const replacer = (_key, val) => {
  if (val && val.__v_isRef) {
    return replacer(_key, val.value);
  } else if (isMap(val)) {
    return {
      [`Map(${val.size})`]: [...val.entries()].reduce(
        (entries, [key, val2], i2) => {
          entries[stringifySymbol(key, i2) + " =>"] = val2;
          return entries;
        },
        {}
      )
    };
  } else if (isSet(val)) {
    return {
      [`Set(${val.size})`]: [...val.values()].map((v2) => stringifySymbol(v2))
    };
  } else if (isSymbol(val)) {
    return stringifySymbol(val);
  } else if (isObject$2(val) && !isArray$1(val) && !isPlainObject(val)) {
    return String(val);
  }
  return val;
};
const stringifySymbol = (v2, i2 = "") => {
  var _a;
  return isSymbol(v2) ? `Symbol(${(_a = v2.description) != null ? _a : i2})` : v2;
};
const LOCALE_ZH_HANS = "zh-Hans";
const LOCALE_ZH_HANT = "zh-Hant";
const LOCALE_EN = "en";
const LOCALE_FR = "fr";
const LOCALE_ES = "es";
function include(str, parts) {
  return !!parts.find((part) => str.indexOf(part) !== -1);
}
function startsWith(str, parts) {
  return parts.find((part) => str.indexOf(part) === 0);
}
function normalizeLocale$1(locale2, messages) {
  if (!locale2) {
    return;
  }
  locale2 = locale2.trim().replace(/_/g, "-");
  if (messages && messages[locale2]) {
    return locale2;
  }
  locale2 = locale2.toLowerCase();
  if (locale2 === "chinese") {
    return LOCALE_ZH_HANS;
  }
  if (locale2.indexOf("zh") === 0) {
    if (locale2.indexOf("-hans") > -1) {
      return LOCALE_ZH_HANS;
    }
    if (locale2.indexOf("-hant") > -1) {
      return LOCALE_ZH_HANT;
    }
    if (include(locale2, ["-tw", "-hk", "-mo", "-cht"])) {
      return LOCALE_ZH_HANT;
    }
    return LOCALE_ZH_HANS;
  }
  let locales2 = [LOCALE_EN, LOCALE_FR, LOCALE_ES];
  if (messages && Object.keys(messages).length > 0) {
    locales2 = Object.keys(messages);
  }
  const lang2 = startsWith(locale2, locales2);
  if (lang2) {
    return lang2;
  }
}
const SLOT_DEFAULT_NAME = "d";
const ON_SHOW = "onShow";
const ON_HIDE = "onHide";
const ON_LAUNCH = "onLaunch";
const ON_ERROR = "onError";
const ON_THEME_CHANGE = "onThemeChange";
const ON_PAGE_NOT_FOUND = "onPageNotFound";
const ON_UNHANDLE_REJECTION = "onUnhandledRejection";
const ON_LAST_PAGE_BACK_PRESS = "onLastPageBackPress";
const ON_EXIT = "onExit";
const ON_LOAD = "onLoad";
const ON_READY = "onReady";
const ON_UNLOAD = "onUnload";
const ON_INIT = "onInit";
const ON_SAVE_EXIT_STATE = "onSaveExitState";
const ON_UPLOAD_DOUYIN_VIDEO = "onUploadDouyinVideo";
const ON_LIVE_MOUNT = "onLiveMount";
const ON_TITLE_CLICK = "onTitleClick";
const ON_RESIZE = "onResize";
const ON_BACK_PRESS = "onBackPress";
const ON_PAGE_SCROLL = "onPageScroll";
const ON_TAB_ITEM_TAP = "onTabItemTap";
const ON_REACH_BOTTOM = "onReachBottom";
const ON_PULL_DOWN_REFRESH = "onPullDownRefresh";
const ON_SHARE_TIMELINE = "onShareTimeline";
const ON_SHARE_CHAT = "onShareChat";
const ON_COPY_URL = "onCopyUrl";
const ON_ADD_TO_FAVORITES = "onAddToFavorites";
const ON_SHARE_APP_MESSAGE = "onShareAppMessage";
const ON_NAVIGATION_BAR_BUTTON_TAP = "onNavigationBarButtonTap";
const ON_NAVIGATION_BAR_SEARCH_INPUT_CLICKED = "onNavigationBarSearchInputClicked";
const ON_NAVIGATION_BAR_SEARCH_INPUT_CHANGED = "onNavigationBarSearchInputChanged";
const ON_NAVIGATION_BAR_SEARCH_INPUT_CONFIRMED = "onNavigationBarSearchInputConfirmed";
const ON_NAVIGATION_BAR_SEARCH_INPUT_FOCUS_CHANGED = "onNavigationBarSearchInputFocusChanged";
const VIRTUAL_HOST_STYLE = "virtualHostStyle";
const VIRTUAL_HOST_CLASS = "virtualHostClass";
const VIRTUAL_HOST_HIDDEN = "virtualHostHidden";
const VIRTUAL_HOST_ID = "virtualHostId";
const customizeRE = /:/g;
function customizeEvent(str) {
  return camelize(str.replace(customizeRE, "-"));
}
function hasLeadingSlash(str) {
  return str.indexOf("/") === 0;
}
function addLeadingSlash(str) {
  return hasLeadingSlash(str) ? str : "/" + str;
}
const invokeArrayFns = (fns, arg) => {
  let ret;
  for (let i2 = 0; i2 < fns.length; i2++) {
    ret = fns[i2](arg);
  }
  return ret;
};
function once(fn2, ctx = null) {
  let res2;
  return (...args) => {
    if (fn2) {
      res2 = fn2.apply(ctx, args);
      fn2 = null;
    }
    return res2;
  };
}
function getValueByDataPath(obj, path) {
  if (!isString$1(path)) {
    return;
  }
  path = path.replace(/\[(\d+)\]/g, ".$1");
  const parts = path.split(".");
  let key = parts[0];
  if (!obj) {
    obj = {};
  }
  if (parts.length === 1) {
    return obj[key];
  }
  return getValueByDataPath(obj[key], parts.slice(1).join("."));
}
const encode = encodeURIComponent;
function stringifyQuery(obj, encodeStr = encode) {
  const res2 = obj ? Object.keys(obj).map((key) => {
    let val = obj[key];
    if (typeof val === void 0 || val === null) {
      val = "";
    } else if (isPlainObject(val)) {
      val = JSON.stringify(val);
    }
    return encodeStr(key) + "=" + encodeStr(val);
  }).filter((x) => x.length > 0).join("&") : null;
  return res2 ? `?${res2}` : "";
}
const PAGE_HOOKS = [
  ON_INIT,
  ON_LOAD,
  ON_SHOW,
  ON_HIDE,
  ON_UNLOAD,
  ON_RESIZE,
  ON_BACK_PRESS,
  ON_PAGE_SCROLL,
  ON_TAB_ITEM_TAP,
  ON_REACH_BOTTOM,
  ON_PULL_DOWN_REFRESH,
  ON_SHARE_TIMELINE,
  ON_SHARE_APP_MESSAGE,
  ON_SHARE_CHAT,
  ON_COPY_URL,
  ON_UPLOAD_DOUYIN_VIDEO,
  ON_LIVE_MOUNT,
  ON_TITLE_CLICK,
  ON_ADD_TO_FAVORITES,
  ON_SAVE_EXIT_STATE,
  ON_NAVIGATION_BAR_BUTTON_TAP,
  ON_NAVIGATION_BAR_SEARCH_INPUT_CLICKED,
  ON_NAVIGATION_BAR_SEARCH_INPUT_CHANGED,
  ON_NAVIGATION_BAR_SEARCH_INPUT_CONFIRMED,
  ON_NAVIGATION_BAR_SEARCH_INPUT_FOCUS_CHANGED
];
function isRootHook(name) {
  return PAGE_HOOKS.indexOf(name) > -1;
}
const UniLifecycleHooks = [
  ON_SHOW,
  ON_HIDE,
  ON_LAUNCH,
  ON_ERROR,
  ON_THEME_CHANGE,
  ON_PAGE_NOT_FOUND,
  ON_UNHANDLE_REJECTION,
  ON_EXIT,
  ON_INIT,
  ON_LOAD,
  ON_READY,
  ON_UNLOAD,
  ON_RESIZE,
  ON_BACK_PRESS,
  ON_PAGE_SCROLL,
  ON_TAB_ITEM_TAP,
  ON_REACH_BOTTOM,
  ON_PULL_DOWN_REFRESH,
  ON_SHARE_TIMELINE,
  ON_ADD_TO_FAVORITES,
  ON_SHARE_APP_MESSAGE,
  ON_SHARE_CHAT,
  ON_COPY_URL,
  ON_UPLOAD_DOUYIN_VIDEO,
  ON_LIVE_MOUNT,
  ON_TITLE_CLICK,
  ON_SAVE_EXIT_STATE,
  ON_NAVIGATION_BAR_BUTTON_TAP,
  ON_NAVIGATION_BAR_SEARCH_INPUT_CLICKED,
  ON_NAVIGATION_BAR_SEARCH_INPUT_CHANGED,
  ON_NAVIGATION_BAR_SEARCH_INPUT_CONFIRMED,
  ON_NAVIGATION_BAR_SEARCH_INPUT_FOCUS_CHANGED,
  ON_LAST_PAGE_BACK_PRESS
];
const MINI_PROGRAM_PAGE_RUNTIME_HOOKS = /* @__PURE__ */ (() => {
  return {
    onPageScroll: 1,
    onShareAppMessage: 1 << 1,
    onShareTimeline: 1 << 2,
    onShareChat: 1 << 3,
    onCopyUrl: 1 << 4,
    onUploadDouyinVideo: 1 << 5,
    onLiveMount: 1 << 6,
    onTitleClick: 1 << 7
  };
})();
function isUniLifecycleHook(name, value, checkType = true) {
  if (checkType && !isFunction$1(value)) {
    return false;
  }
  if (UniLifecycleHooks.indexOf(name) > -1) {
    return true;
  } else if (name.indexOf("on") === 0) {
    return true;
  }
  return false;
}
let vueApp;
const createVueAppHooks = [];
function onCreateVueApp(hook) {
  if (vueApp) {
    return hook(vueApp);
  }
  createVueAppHooks.push(hook);
}
function invokeCreateVueAppHook(app) {
  vueApp = app;
  createVueAppHooks.forEach((hook) => hook(app));
}
const invokeCreateErrorHandler = once((app, createErrorHandler2) => {
  return createErrorHandler2(app);
});
const E$1 = function() {
};
E$1.prototype = {
  _id: 1,
  on: function(name, callback, ctx) {
    var e2 = this.e || (this.e = {});
    (e2[name] || (e2[name] = [])).push({
      fn: callback,
      ctx,
      _id: this._id
    });
    return this._id++;
  },
  once: function(name, callback, ctx) {
    var self2 = this;
    function listener() {
      self2.off(name, listener);
      callback.apply(ctx, arguments);
    }
    listener._ = callback;
    return this.on(name, listener, ctx);
  },
  emit: function(name) {
    var data = [].slice.call(arguments, 1);
    var evtArr = ((this.e || (this.e = {}))[name] || []).slice();
    var i2 = 0;
    var len = evtArr.length;
    for (i2; i2 < len; i2++) {
      evtArr[i2].fn.apply(evtArr[i2].ctx, data);
    }
    return this;
  },
  off: function(name, event) {
    var e2 = this.e || (this.e = {});
    var evts = e2[name];
    var liveEvents = [];
    if (evts && event) {
      for (var i2 = evts.length - 1; i2 >= 0; i2--) {
        if (evts[i2].fn === event || evts[i2].fn._ === event || evts[i2]._id === event) {
          evts.splice(i2, 1);
          break;
        }
      }
      liveEvents = evts;
    }
    liveEvents.length ? e2[name] = liveEvents : delete e2[name];
    return this;
  }
};
var E$1$1 = E$1;
/**
* @dcloudio/uni-mp-vue v3.4.21
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function warn$2(msg, ...args) {
  console.warn(`[Vue warn] ${msg}`, ...args);
}
let activeEffectScope;
class EffectScope {
  constructor(detached = false) {
    this.detached = detached;
    this._active = true;
    this.effects = [];
    this.cleanups = [];
    this.parent = activeEffectScope;
    if (!detached && activeEffectScope) {
      this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
        this
      ) - 1;
    }
  }
  get active() {
    return this._active;
  }
  run(fn2) {
    if (this._active) {
      const currentEffectScope = activeEffectScope;
      try {
        activeEffectScope = this;
        return fn2();
      } finally {
        activeEffectScope = currentEffectScope;
      }
    } else {
      warn$2(`cannot run an inactive effect scope.`);
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    activeEffectScope = this;
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    activeEffectScope = this.parent;
  }
  stop(fromParent) {
    if (this._active) {
      let i2, l2;
      for (i2 = 0, l2 = this.effects.length; i2 < l2; i2++) {
        this.effects[i2].stop();
      }
      for (i2 = 0, l2 = this.cleanups.length; i2 < l2; i2++) {
        this.cleanups[i2]();
      }
      if (this.scopes) {
        for (i2 = 0, l2 = this.scopes.length; i2 < l2; i2++) {
          this.scopes[i2].stop(true);
        }
      }
      if (!this.detached && this.parent && !fromParent) {
        const last = this.parent.scopes.pop();
        if (last && last !== this) {
          this.parent.scopes[this.index] = last;
          last.index = this.index;
        }
      }
      this.parent = void 0;
      this._active = false;
    }
  }
}
function effectScope(detached) {
  return new EffectScope(detached);
}
function recordEffectScope(effect2, scope = activeEffectScope) {
  if (scope && scope.active) {
    scope.effects.push(effect2);
  }
}
function getCurrentScope() {
  return activeEffectScope;
}
let activeEffect;
class ReactiveEffect {
  constructor(fn2, trigger2, scheduler, scope) {
    this.fn = fn2;
    this.trigger = trigger2;
    this.scheduler = scheduler;
    this.active = true;
    this.deps = [];
    this._dirtyLevel = 4;
    this._trackId = 0;
    this._runnings = 0;
    this._shouldSchedule = false;
    this._depsLength = 0;
    recordEffectScope(this, scope);
  }
  get dirty() {
    if (this._dirtyLevel === 2 || this._dirtyLevel === 3) {
      this._dirtyLevel = 1;
      pauseTracking();
      for (let i2 = 0; i2 < this._depsLength; i2++) {
        const dep = this.deps[i2];
        if (dep.computed) {
          triggerComputed(dep.computed);
          if (this._dirtyLevel >= 4) {
            break;
          }
        }
      }
      if (this._dirtyLevel === 1) {
        this._dirtyLevel = 0;
      }
      resetTracking();
    }
    return this._dirtyLevel >= 4;
  }
  set dirty(v2) {
    this._dirtyLevel = v2 ? 4 : 0;
  }
  run() {
    this._dirtyLevel = 0;
    if (!this.active) {
      return this.fn();
    }
    let lastShouldTrack = shouldTrack;
    let lastEffect = activeEffect;
    try {
      shouldTrack = true;
      activeEffect = this;
      this._runnings++;
      preCleanupEffect(this);
      return this.fn();
    } finally {
      postCleanupEffect(this);
      this._runnings--;
      activeEffect = lastEffect;
      shouldTrack = lastShouldTrack;
    }
  }
  stop() {
    var _a;
    if (this.active) {
      preCleanupEffect(this);
      postCleanupEffect(this);
      (_a = this.onStop) == null ? void 0 : _a.call(this);
      this.active = false;
    }
  }
}
function triggerComputed(computed2) {
  return computed2.value;
}
function preCleanupEffect(effect2) {
  effect2._trackId++;
  effect2._depsLength = 0;
}
function postCleanupEffect(effect2) {
  if (effect2.deps.length > effect2._depsLength) {
    for (let i2 = effect2._depsLength; i2 < effect2.deps.length; i2++) {
      cleanupDepEffect(effect2.deps[i2], effect2);
    }
    effect2.deps.length = effect2._depsLength;
  }
}
function cleanupDepEffect(dep, effect2) {
  const trackId = dep.get(effect2);
  if (trackId !== void 0 && effect2._trackId !== trackId) {
    dep.delete(effect2);
    if (dep.size === 0) {
      dep.cleanup();
    }
  }
}
let shouldTrack = true;
let pauseScheduleStack = 0;
const trackStack = [];
function pauseTracking() {
  trackStack.push(shouldTrack);
  shouldTrack = false;
}
function resetTracking() {
  const last = trackStack.pop();
  shouldTrack = last === void 0 ? true : last;
}
function pauseScheduling() {
  pauseScheduleStack++;
}
function resetScheduling() {
  pauseScheduleStack--;
  while (!pauseScheduleStack && queueEffectSchedulers.length) {
    queueEffectSchedulers.shift()();
  }
}
function trackEffect(effect2, dep, debuggerEventExtraInfo) {
  var _a;
  if (dep.get(effect2) !== effect2._trackId) {
    dep.set(effect2, effect2._trackId);
    const oldDep = effect2.deps[effect2._depsLength];
    if (oldDep !== dep) {
      if (oldDep) {
        cleanupDepEffect(oldDep, effect2);
      }
      effect2.deps[effect2._depsLength++] = dep;
    } else {
      effect2._depsLength++;
    }
    {
      (_a = effect2.onTrack) == null ? void 0 : _a.call(effect2, extend$1({ effect: effect2 }, debuggerEventExtraInfo));
    }
  }
}
const queueEffectSchedulers = [];
function triggerEffects(dep, dirtyLevel, debuggerEventExtraInfo) {
  var _a;
  pauseScheduling();
  for (const effect2 of dep.keys()) {
    let tracking;
    if (effect2._dirtyLevel < dirtyLevel && (tracking != null ? tracking : tracking = dep.get(effect2) === effect2._trackId)) {
      effect2._shouldSchedule || (effect2._shouldSchedule = effect2._dirtyLevel === 0);
      effect2._dirtyLevel = dirtyLevel;
    }
    if (effect2._shouldSchedule && (tracking != null ? tracking : tracking = dep.get(effect2) === effect2._trackId)) {
      {
        (_a = effect2.onTrigger) == null ? void 0 : _a.call(effect2, extend$1({ effect: effect2 }, debuggerEventExtraInfo));
      }
      effect2.trigger();
      if ((!effect2._runnings || effect2.allowRecurse) && effect2._dirtyLevel !== 2) {
        effect2._shouldSchedule = false;
        if (effect2.scheduler) {
          queueEffectSchedulers.push(effect2.scheduler);
        }
      }
    }
  }
  resetScheduling();
}
const createDep = (cleanup, computed2) => {
  const dep = /* @__PURE__ */ new Map();
  dep.cleanup = cleanup;
  dep.computed = computed2;
  return dep;
};
const targetMap = /* @__PURE__ */ new WeakMap();
const ITERATE_KEY = Symbol("iterate");
const MAP_KEY_ITERATE_KEY = Symbol("Map key iterate");
function track(target, type, key) {
  if (shouldTrack && activeEffect) {
    let depsMap = targetMap.get(target);
    if (!depsMap) {
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
    }
    let dep = depsMap.get(key);
    if (!dep) {
      depsMap.set(key, dep = createDep(() => depsMap.delete(key)));
    }
    trackEffect(
      activeEffect,
      dep,
      {
        target,
        type,
        key
      }
    );
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap) {
    return;
  }
  let deps = [];
  if (type === "clear") {
    deps = [...depsMap.values()];
  } else if (key === "length" && isArray$1(target)) {
    const newLength = Number(newValue);
    depsMap.forEach((dep, key2) => {
      if (key2 === "length" || !isSymbol(key2) && key2 >= newLength) {
        deps.push(dep);
      }
    });
  } else {
    if (key !== void 0) {
      deps.push(depsMap.get(key));
    }
    switch (type) {
      case "add":
        if (!isArray$1(target)) {
          deps.push(depsMap.get(ITERATE_KEY));
          if (isMap(target)) {
            deps.push(depsMap.get(MAP_KEY_ITERATE_KEY));
          }
        } else if (isIntegerKey(key)) {
          deps.push(depsMap.get("length"));
        }
        break;
      case "delete":
        if (!isArray$1(target)) {
          deps.push(depsMap.get(ITERATE_KEY));
          if (isMap(target)) {
            deps.push(depsMap.get(MAP_KEY_ITERATE_KEY));
          }
        }
        break;
      case "set":
        if (isMap(target)) {
          deps.push(depsMap.get(ITERATE_KEY));
        }
        break;
    }
  }
  pauseScheduling();
  for (const dep of deps) {
    if (dep) {
      triggerEffects(
        dep,
        4,
        {
          target,
          type,
          key,
          newValue,
          oldValue,
          oldTarget
        }
      );
    }
  }
  resetScheduling();
}
const isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
const builtInSymbols = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
);
const arrayInstrumentations = /* @__PURE__ */ createArrayInstrumentations();
function createArrayInstrumentations() {
  const instrumentations = {};
  ["includes", "indexOf", "lastIndexOf"].forEach((key) => {
    instrumentations[key] = function(...args) {
      const arr = toRaw(this);
      for (let i2 = 0, l2 = this.length; i2 < l2; i2++) {
        track(arr, "get", i2 + "");
      }
      const res2 = arr[key](...args);
      if (res2 === -1 || res2 === false) {
        return arr[key](...args.map(toRaw));
      } else {
        return res2;
      }
    };
  });
  ["push", "pop", "shift", "unshift", "splice"].forEach((key) => {
    instrumentations[key] = function(...args) {
      pauseTracking();
      pauseScheduling();
      const res2 = toRaw(this)[key].apply(this, args);
      resetScheduling();
      resetTracking();
      return res2;
    };
  });
  return instrumentations;
}
function hasOwnProperty(key) {
  const obj = toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
class BaseReactiveHandler {
  constructor(_isReadonly = false, _isShallow = false) {
    this._isReadonly = _isReadonly;
    this._isShallow = _isShallow;
  }
  get(target, key, receiver) {
    const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return isShallow2;
    } else if (key === "__v_raw") {
      if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
      // this means the reciever is a user proxy of the reactive proxy
      Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
        return target;
      }
      return;
    }
    const targetIsArray = isArray$1(target);
    if (!isReadonly2) {
      if (targetIsArray && hasOwn(arrayInstrumentations, key)) {
        return Reflect.get(arrayInstrumentations, key, receiver);
      }
      if (key === "hasOwnProperty") {
        return hasOwnProperty;
      }
    }
    const res2 = Reflect.get(target, key, receiver);
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
      return res2;
    }
    if (!isReadonly2) {
      track(target, "get", key);
    }
    if (isShallow2) {
      return res2;
    }
    if (isRef(res2)) {
      return targetIsArray && isIntegerKey(key) ? res2 : res2.value;
    }
    if (isObject$2(res2)) {
      return isReadonly2 ? readonly(res2) : reactive(res2);
    }
    return res2;
  }
}
class MutableReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(false, isShallow2);
  }
  set(target, key, value, receiver) {
    let oldValue = target[key];
    if (!this._isShallow) {
      const isOldValueReadonly = isReadonly(oldValue);
      if (!isShallow(value) && !isReadonly(value)) {
        oldValue = toRaw(oldValue);
        value = toRaw(value);
      }
      if (!isArray$1(target) && isRef(oldValue) && !isRef(value)) {
        if (isOldValueReadonly) {
          return false;
        } else {
          oldValue.value = value;
          return true;
        }
      }
    }
    const hadKey = isArray$1(target) && isIntegerKey(key) ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(target, key, value, receiver);
    if (target === toRaw(receiver)) {
      if (!hadKey) {
        trigger(target, "add", key, value);
      } else if (hasChanged(value, oldValue)) {
        trigger(target, "set", key, value, oldValue);
      }
    }
    return result;
  }
  deleteProperty(target, key) {
    const hadKey = hasOwn(target, key);
    const oldValue = target[key];
    const result = Reflect.deleteProperty(target, key);
    if (result && hadKey) {
      trigger(target, "delete", key, void 0, oldValue);
    }
    return result;
  }
  has(target, key) {
    const result = Reflect.has(target, key);
    if (!isSymbol(key) || !builtInSymbols.has(key)) {
      track(target, "has", key);
    }
    return result;
  }
  ownKeys(target) {
    track(
      target,
      "iterate",
      isArray$1(target) ? "length" : ITERATE_KEY
    );
    return Reflect.ownKeys(target);
  }
}
class ReadonlyReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(true, isShallow2);
  }
  set(target, key) {
    {
      warn$2(
        `Set operation on key "${String(key)}" failed: target is readonly.`,
        target
      );
    }
    return true;
  }
  deleteProperty(target, key) {
    {
      warn$2(
        `Delete operation on key "${String(key)}" failed: target is readonly.`,
        target
      );
    }
    return true;
  }
}
const mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
const readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
const shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(
  true
);
const shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
const toShallow = (value) => value;
const getProto = (v2) => Reflect.getPrototypeOf(v2);
function get$3(target, key, isReadonly2 = false, isShallow2 = false) {
  target = target["__v_raw"];
  const rawTarget = toRaw(target);
  const rawKey = toRaw(key);
  if (!isReadonly2) {
    if (hasChanged(key, rawKey)) {
      track(rawTarget, "get", key);
    }
    track(rawTarget, "get", rawKey);
  }
  const { has: has2 } = getProto(rawTarget);
  const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
  if (has2.call(rawTarget, key)) {
    return wrap(target.get(key));
  } else if (has2.call(rawTarget, rawKey)) {
    return wrap(target.get(rawKey));
  } else if (target !== rawTarget) {
    target.get(key);
  }
}
function has$1(key, isReadonly2 = false) {
  const target = this["__v_raw"];
  const rawTarget = toRaw(target);
  const rawKey = toRaw(key);
  if (!isReadonly2) {
    if (hasChanged(key, rawKey)) {
      track(rawTarget, "has", key);
    }
    track(rawTarget, "has", rawKey);
  }
  return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
}
function size(target, isReadonly2 = false) {
  target = target["__v_raw"];
  !isReadonly2 && track(toRaw(target), "iterate", ITERATE_KEY);
  return Reflect.get(target, "size", target);
}
function add$2(value) {
  value = toRaw(value);
  const target = toRaw(this);
  const proto2 = getProto(target);
  const hadKey = proto2.has.call(target, value);
  if (!hadKey) {
    target.add(value);
    trigger(target, "add", value, value);
  }
  return this;
}
function set$1$1(key, value) {
  value = toRaw(value);
  const target = toRaw(this);
  const { has: has2, get: get22 } = getProto(target);
  let hadKey = has2.call(target, key);
  if (!hadKey) {
    key = toRaw(key);
    hadKey = has2.call(target, key);
  } else {
    checkIdentityKeys(target, has2, key);
  }
  const oldValue = get22.call(target, key);
  target.set(key, value);
  if (!hadKey) {
    trigger(target, "add", key, value);
  } else if (hasChanged(value, oldValue)) {
    trigger(target, "set", key, value, oldValue);
  }
  return this;
}
function deleteEntry(key) {
  const target = toRaw(this);
  const { has: has2, get: get22 } = getProto(target);
  let hadKey = has2.call(target, key);
  if (!hadKey) {
    key = toRaw(key);
    hadKey = has2.call(target, key);
  } else {
    checkIdentityKeys(target, has2, key);
  }
  const oldValue = get22 ? get22.call(target, key) : void 0;
  const result = target.delete(key);
  if (hadKey) {
    trigger(target, "delete", key, void 0, oldValue);
  }
  return result;
}
function clear() {
  const target = toRaw(this);
  const hadItems = target.size !== 0;
  const oldTarget = isMap(target) ? new Map(target) : new Set(target);
  const result = target.clear();
  if (hadItems) {
    trigger(target, "clear", void 0, void 0, oldTarget);
  }
  return result;
}
function createForEach(isReadonly2, isShallow2) {
  return function forEach(callback, thisArg) {
    const observed = this;
    const target = observed["__v_raw"];
    const rawTarget = toRaw(target);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(rawTarget, "iterate", ITERATE_KEY);
    return target.forEach((value, key) => {
      return callback.call(thisArg, wrap(value), wrap(key), observed);
    });
  };
}
function createIterableMethod(method, isReadonly2, isShallow2) {
  return function(...args) {
    const target = this["__v_raw"];
    const rawTarget = toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(
      rawTarget,
      "iterate",
      isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
    );
    return {
      // iterator protocol
      next() {
        const { value, done } = innerIterator.next();
        return done ? { value, done } : {
          value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
          done
        };
      },
      // iterable protocol
      [Symbol.iterator]() {
        return this;
      }
    };
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    {
      const key = args[0] ? `on key "${args[0]}" ` : ``;
      warn$2(
        `${capitalize(type)} operation ${key}failed: target is readonly.`,
        toRaw(this)
      );
    }
    return type === "delete" ? false : type === "clear" ? void 0 : this;
  };
}
function createInstrumentations() {
  const mutableInstrumentations2 = {
    get(key) {
      return get$3(this, key);
    },
    get size() {
      return size(this);
    },
    has: has$1,
    add: add$2,
    set: set$1$1,
    delete: deleteEntry,
    clear,
    forEach: createForEach(false, false)
  };
  const shallowInstrumentations2 = {
    get(key) {
      return get$3(this, key, false, true);
    },
    get size() {
      return size(this);
    },
    has: has$1,
    add: add$2,
    set: set$1$1,
    delete: deleteEntry,
    clear,
    forEach: createForEach(false, true)
  };
  const readonlyInstrumentations2 = {
    get(key) {
      return get$3(this, key, true);
    },
    get size() {
      return size(this, true);
    },
    has(key) {
      return has$1.call(this, key, true);
    },
    add: createReadonlyMethod("add"),
    set: createReadonlyMethod("set"),
    delete: createReadonlyMethod("delete"),
    clear: createReadonlyMethod("clear"),
    forEach: createForEach(true, false)
  };
  const shallowReadonlyInstrumentations2 = {
    get(key) {
      return get$3(this, key, true, true);
    },
    get size() {
      return size(this, true);
    },
    has(key) {
      return has$1.call(this, key, true);
    },
    add: createReadonlyMethod("add"),
    set: createReadonlyMethod("set"),
    delete: createReadonlyMethod("delete"),
    clear: createReadonlyMethod("clear"),
    forEach: createForEach(true, true)
  };
  const iteratorMethods = [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ];
  iteratorMethods.forEach((method) => {
    mutableInstrumentations2[method] = createIterableMethod(method, false, false);
    readonlyInstrumentations2[method] = createIterableMethod(method, true, false);
    shallowInstrumentations2[method] = createIterableMethod(method, false, true);
    shallowReadonlyInstrumentations2[method] = createIterableMethod(
      method,
      true,
      true
    );
  });
  return [
    mutableInstrumentations2,
    readonlyInstrumentations2,
    shallowInstrumentations2,
    shallowReadonlyInstrumentations2
  ];
}
const [
  mutableInstrumentations,
  readonlyInstrumentations,
  shallowInstrumentations,
  shallowReadonlyInstrumentations
] = /* @__PURE__ */ createInstrumentations();
function createInstrumentationGetter(isReadonly2, shallow) {
  const instrumentations = shallow ? isReadonly2 ? shallowReadonlyInstrumentations : shallowInstrumentations : isReadonly2 ? readonlyInstrumentations : mutableInstrumentations;
  return (target, key, receiver) => {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_raw") {
      return target;
    }
    return Reflect.get(
      hasOwn(instrumentations, key) && key in target ? instrumentations : target,
      key,
      receiver
    );
  };
}
const mutableCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, false)
};
const shallowCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, true)
};
const readonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, false)
};
const shallowReadonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, true)
};
function checkIdentityKeys(target, has2, key) {
  const rawKey = toRaw(key);
  if (rawKey !== key && has2.call(target, rawKey)) {
    const type = toRawType(target);
    warn$2(
      `Reactive ${type} contains both the raw and reactive versions of the same object${type === `Map` ? ` as keys` : ``}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`
    );
  }
}
const reactiveMap = /* @__PURE__ */ new WeakMap();
const shallowReactiveMap = /* @__PURE__ */ new WeakMap();
const readonlyMap = /* @__PURE__ */ new WeakMap();
const shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
  switch (rawType) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
function getTargetType(value) {
  return value["__v_skip"] || !Object.isExtensible(value) ? 0 : targetTypeMap(toRawType(value));
}
function reactive(target) {
  if (isReadonly(target)) {
    return target;
  }
  return createReactiveObject(
    target,
    false,
    mutableHandlers,
    mutableCollectionHandlers,
    reactiveMap
  );
}
function shallowReactive(target) {
  return createReactiveObject(
    target,
    false,
    shallowReactiveHandlers,
    shallowCollectionHandlers,
    shallowReactiveMap
  );
}
function readonly(target) {
  return createReactiveObject(
    target,
    true,
    readonlyHandlers,
    readonlyCollectionHandlers,
    readonlyMap
  );
}
function shallowReadonly(target) {
  return createReactiveObject(
    target,
    true,
    shallowReadonlyHandlers,
    shallowReadonlyCollectionHandlers,
    shallowReadonlyMap
  );
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject$2(target)) {
    {
      warn$2(`value cannot be made reactive: ${String(target)}`);
    }
    return target;
  }
  if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const targetType = getTargetType(target);
  if (targetType === 0) {
    return target;
  }
  const proxy = new Proxy(
    target,
    targetType === 2 ? collectionHandlers : baseHandlers
  );
  proxyMap.set(target, proxy);
  return proxy;
}
function isReactive(value) {
  if (isReadonly(value)) {
    return isReactive(value["__v_raw"]);
  }
  return !!(value && value["__v_isReactive"]);
}
function isReadonly(value) {
  return !!(value && value["__v_isReadonly"]);
}
function isShallow(value) {
  return !!(value && value["__v_isShallow"]);
}
function isProxy(value) {
  return isReactive(value) || isReadonly(value);
}
function toRaw(observed) {
  const raw = observed && observed["__v_raw"];
  return raw ? toRaw(raw) : observed;
}
function markRaw(value) {
  if (Object.isExtensible(value)) {
    def(value, "__v_skip", true);
  }
  return value;
}
const toReactive = (value) => isObject$2(value) ? reactive(value) : value;
const toReadonly = (value) => isObject$2(value) ? readonly(value) : value;
const COMPUTED_SIDE_EFFECT_WARN = `Computed is still dirty after getter evaluation, likely because a computed is mutating its own dependency in its getter. State mutations in computed getters should be avoided.  Check the docs for more details: https://vuejs.org/guide/essentials/computed.html#getters-should-be-side-effect-free`;
class ComputedRefImpl {
  constructor(getter, _setter, isReadonly2, isSSR) {
    this.getter = getter;
    this._setter = _setter;
    this.dep = void 0;
    this.__v_isRef = true;
    this["__v_isReadonly"] = false;
    this.effect = new ReactiveEffect(
      () => getter(this._value),
      () => triggerRefValue(
        this,
        this.effect._dirtyLevel === 2 ? 2 : 3
      )
    );
    this.effect.computed = this;
    this.effect.active = this._cacheable = !isSSR;
    this["__v_isReadonly"] = isReadonly2;
  }
  get value() {
    const self2 = toRaw(this);
    if ((!self2._cacheable || self2.effect.dirty) && hasChanged(self2._value, self2._value = self2.effect.run())) {
      triggerRefValue(self2, 4);
    }
    trackRefValue(self2);
    if (self2.effect._dirtyLevel >= 2) {
      if (this._warnRecursive) {
        warn$2(COMPUTED_SIDE_EFFECT_WARN, `

getter: `, this.getter);
      }
      triggerRefValue(self2, 2);
    }
    return self2._value;
  }
  set value(newValue) {
    this._setter(newValue);
  }
  // #region polyfill _dirty for backward compatibility third party code for Vue <= 3.3.x
  get _dirty() {
    return this.effect.dirty;
  }
  set _dirty(v2) {
    this.effect.dirty = v2;
  }
  // #endregion
}
function computed$1(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  const onlyGetter = isFunction$1(getterOrOptions);
  if (onlyGetter) {
    getter = getterOrOptions;
    setter = () => {
      warn$2("Write operation failed: computed value is readonly");
    };
  } else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter, onlyGetter || !setter, isSSR);
  if (debugOptions && !isSSR) {
    cRef.effect.onTrack = debugOptions.onTrack;
    cRef.effect.onTrigger = debugOptions.onTrigger;
  }
  return cRef;
}
function trackRefValue(ref2) {
  var _a;
  if (shouldTrack && activeEffect) {
    ref2 = toRaw(ref2);
    trackEffect(
      activeEffect,
      (_a = ref2.dep) != null ? _a : ref2.dep = createDep(
        () => ref2.dep = void 0,
        ref2 instanceof ComputedRefImpl ? ref2 : void 0
      ),
      {
        target: ref2,
        type: "get",
        key: "value"
      }
    );
  }
}
function triggerRefValue(ref2, dirtyLevel = 4, newVal) {
  ref2 = toRaw(ref2);
  const dep = ref2.dep;
  if (dep) {
    triggerEffects(
      dep,
      dirtyLevel,
      {
        target: ref2,
        type: "set",
        key: "value",
        newValue: newVal
      }
    );
  }
}
function isRef(r2) {
  return !!(r2 && r2.__v_isRef === true);
}
function ref(value) {
  return createRef(value, false);
}
function createRef(rawValue, shallow) {
  if (isRef(rawValue)) {
    return rawValue;
  }
  return new RefImpl(rawValue, shallow);
}
class RefImpl {
  constructor(value, __v_isShallow) {
    this.__v_isShallow = __v_isShallow;
    this.dep = void 0;
    this.__v_isRef = true;
    this._rawValue = __v_isShallow ? value : toRaw(value);
    this._value = __v_isShallow ? value : toReactive(value);
  }
  get value() {
    trackRefValue(this);
    return this._value;
  }
  set value(newVal) {
    const useDirectValue = this.__v_isShallow || isShallow(newVal) || isReadonly(newVal);
    newVal = useDirectValue ? newVal : toRaw(newVal);
    if (hasChanged(newVal, this._rawValue)) {
      this._rawValue = newVal;
      this._value = useDirectValue ? newVal : toReactive(newVal);
      triggerRefValue(this, 4, newVal);
    }
  }
}
function unref(ref2) {
  return isRef(ref2) ? ref2.value : ref2;
}
const shallowUnwrapHandlers = {
  get: (target, key, receiver) => unref(Reflect.get(target, key, receiver)),
  set: (target, key, value, receiver) => {
    const oldValue = target[key];
    if (isRef(oldValue) && !isRef(value)) {
      oldValue.value = value;
      return true;
    } else {
      return Reflect.set(target, key, value, receiver);
    }
  }
};
function proxyRefs(objectWithRefs) {
  return isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
const stack = [];
function pushWarningContext(vnode) {
  stack.push(vnode);
}
function popWarningContext() {
  stack.pop();
}
function warn$1(msg, ...args) {
  pauseTracking();
  const instance = stack.length ? stack[stack.length - 1].component : null;
  const appWarnHandler = instance && instance.appContext.config.warnHandler;
  const trace = getComponentTrace();
  if (appWarnHandler) {
    callWithErrorHandling(
      appWarnHandler,
      instance,
      11,
      [
        msg + args.map((a2) => {
          var _a, _b;
          return (_b = (_a = a2.toString) == null ? void 0 : _a.call(a2)) != null ? _b : JSON.stringify(a2);
        }).join(""),
        instance && instance.proxy,
        trace.map(
          ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
        ).join("\n"),
        trace
      ]
    );
  } else {
    const warnArgs = [`[Vue warn]: ${msg}`, ...args];
    if (trace.length && // avoid spamming console during tests
    true) {
      warnArgs.push(`
`, ...formatTrace(trace));
    }
    console.warn(...warnArgs);
  }
  resetTracking();
}
function getComponentTrace() {
  let currentVNode = stack[stack.length - 1];
  if (!currentVNode) {
    return [];
  }
  const normalizedStack = [];
  while (currentVNode) {
    const last = normalizedStack[0];
    if (last && last.vnode === currentVNode) {
      last.recurseCount++;
    } else {
      normalizedStack.push({
        vnode: currentVNode,
        recurseCount: 0
      });
    }
    const parentInstance = currentVNode.component && currentVNode.component.parent;
    currentVNode = parentInstance && parentInstance.vnode;
  }
  return normalizedStack;
}
function formatTrace(trace) {
  const logs = [];
  trace.forEach((entry, i2) => {
    logs.push(...i2 === 0 ? [] : [`
`], ...formatTraceEntry(entry));
  });
  return logs;
}
function formatTraceEntry({ vnode, recurseCount }) {
  const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
  const isRoot = vnode.component ? vnode.component.parent == null : false;
  const open = ` at <${formatComponentName(
    vnode.component,
    vnode.type,
    isRoot
  )}`;
  const close = `>` + postfix;
  return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
}
function formatProps(props) {
  const res2 = [];
  const keys2 = Object.keys(props);
  keys2.slice(0, 3).forEach((key) => {
    res2.push(...formatProp(key, props[key]));
  });
  if (keys2.length > 3) {
    res2.push(` ...`);
  }
  return res2;
}
function formatProp(key, value, raw) {
  if (isString$1(value)) {
    value = JSON.stringify(value);
    return raw ? value : [`${key}=${value}`];
  } else if (typeof value === "number" || typeof value === "boolean" || value == null) {
    return raw ? value : [`${key}=${value}`];
  } else if (isRef(value)) {
    value = formatProp(key, toRaw(value.value), true);
    return raw ? value : [`${key}=Ref<`, value, `>`];
  } else if (isFunction$1(value)) {
    return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
  } else {
    value = toRaw(value);
    return raw ? value : [`${key}=`, value];
  }
}
const ErrorTypeStrings = {
  ["sp"]: "serverPrefetch hook",
  ["bc"]: "beforeCreate hook",
  ["c"]: "created hook",
  ["bm"]: "beforeMount hook",
  ["m"]: "mounted hook",
  ["bu"]: "beforeUpdate hook",
  ["u"]: "updated",
  ["bum"]: "beforeUnmount hook",
  ["um"]: "unmounted hook",
  ["a"]: "activated hook",
  ["da"]: "deactivated hook",
  ["ec"]: "errorCaptured hook",
  ["rtc"]: "renderTracked hook",
  ["rtg"]: "renderTriggered hook",
  [0]: "setup function",
  [1]: "render function",
  [2]: "watcher getter",
  [3]: "watcher callback",
  [4]: "watcher cleanup function",
  [5]: "native event handler",
  [6]: "component event handler",
  [7]: "vnode hook",
  [8]: "directive hook",
  [9]: "transition hook",
  [10]: "app errorHandler",
  [11]: "app warnHandler",
  [12]: "ref function",
  [13]: "async component loader",
  [14]: "scheduler flush. This is likely a Vue internals bug. Please open an issue at https://github.com/vuejs/core ."
};
function callWithErrorHandling(fn2, instance, type, args) {
  try {
    return args ? fn2(...args) : fn2();
  } catch (err) {
    handleError(err, instance, type);
  }
}
function callWithAsyncErrorHandling(fn2, instance, type, args) {
  if (isFunction$1(fn2)) {
    const res2 = callWithErrorHandling(fn2, instance, type, args);
    if (res2 && isPromise$1(res2)) {
      res2.catch((err) => {
        handleError(err, instance, type);
      });
    }
    return res2;
  }
  const values = [];
  for (let i2 = 0; i2 < fn2.length; i2++) {
    values.push(callWithAsyncErrorHandling(fn2[i2], instance, type, args));
  }
  return values;
}
function handleError(err, instance, type, throwInDev = true) {
  const contextVNode = instance ? instance.vnode : null;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy;
    const errorInfo = ErrorTypeStrings[type] || type;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks) {
        for (let i2 = 0; i2 < errorCapturedHooks.length; i2++) {
          if (errorCapturedHooks[i2](err, exposedInstance, errorInfo) === false) {
            return;
          }
        }
      }
      cur = cur.parent;
    }
    const appErrorHandler = instance.appContext.config.errorHandler;
    if (appErrorHandler) {
      callWithErrorHandling(
        appErrorHandler,
        null,
        10,
        [err, exposedInstance, errorInfo]
      );
      return;
    }
  }
  logError(err, type, contextVNode, throwInDev);
}
function logError(err, type, contextVNode, throwInDev = true) {
  {
    const info = ErrorTypeStrings[type] || type;
    if (contextVNode) {
      pushWarningContext(contextVNode);
    }
    warn$1(`Unhandled error${info ? ` during execution of ${info}` : ``}`);
    if (contextVNode) {
      popWarningContext();
    }
    if (throwInDev) {
      console.error(err);
    } else {
      console.error(err);
    }
  }
}
let isFlushing = false;
let isFlushPending = false;
const queue$1 = [];
let flushIndex = 0;
const pendingPostFlushCbs = [];
let activePostFlushCbs = null;
let postFlushIndex = 0;
const resolvedPromise = /* @__PURE__ */ Promise.resolve();
let currentFlushPromise = null;
const RECURSION_LIMIT = 100;
function nextTick$1(fn2) {
  const p2 = currentFlushPromise || resolvedPromise;
  return fn2 ? p2.then(this ? fn2.bind(this) : fn2) : p2;
}
function findInsertionIndex(id) {
  let start = flushIndex + 1;
  let end = queue$1.length;
  while (start < end) {
    const middle = start + end >>> 1;
    const middleJob = queue$1[middle];
    const middleJobId = getId(middleJob);
    if (middleJobId < id || middleJobId === id && middleJob.pre) {
      start = middle + 1;
    } else {
      end = middle;
    }
  }
  return start;
}
function queueJob(job) {
  if (!queue$1.length || !queue$1.includes(
    job,
    isFlushing && job.allowRecurse ? flushIndex + 1 : flushIndex
  )) {
    if (job.id == null) {
      queue$1.push(job);
    } else {
      queue$1.splice(findInsertionIndex(job.id), 0, job);
    }
    queueFlush();
  }
}
function queueFlush() {
  if (!isFlushing && !isFlushPending) {
    isFlushPending = true;
    currentFlushPromise = resolvedPromise.then(flushJobs);
  }
}
function hasQueueJob(job) {
  return queue$1.indexOf(job) > -1;
}
function invalidateJob(job) {
  const i2 = queue$1.indexOf(job);
  if (i2 > flushIndex) {
    queue$1.splice(i2, 1);
  }
}
function queuePostFlushCb(cb) {
  if (!isArray$1(cb)) {
    if (!activePostFlushCbs || !activePostFlushCbs.includes(
      cb,
      cb.allowRecurse ? postFlushIndex + 1 : postFlushIndex
    )) {
      pendingPostFlushCbs.push(cb);
    }
  } else {
    pendingPostFlushCbs.push(...cb);
  }
  queueFlush();
}
function flushPreFlushCbs(instance, seen, i2 = isFlushing ? flushIndex + 1 : 0) {
  {
    seen = seen || /* @__PURE__ */ new Map();
  }
  for (; i2 < queue$1.length; i2++) {
    const cb = queue$1[i2];
    if (cb && cb.pre) {
      if (checkRecursiveUpdates(seen, cb)) {
        continue;
      }
      queue$1.splice(i2, 1);
      i2--;
      cb();
    }
  }
}
function flushPostFlushCbs(seen) {
  if (pendingPostFlushCbs.length) {
    const deduped = [...new Set(pendingPostFlushCbs)].sort(
      (a2, b2) => getId(a2) - getId(b2)
    );
    pendingPostFlushCbs.length = 0;
    if (activePostFlushCbs) {
      activePostFlushCbs.push(...deduped);
      return;
    }
    activePostFlushCbs = deduped;
    {
      seen = seen || /* @__PURE__ */ new Map();
    }
    for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
      if (checkRecursiveUpdates(seen, activePostFlushCbs[postFlushIndex])) {
        continue;
      }
      activePostFlushCbs[postFlushIndex]();
    }
    activePostFlushCbs = null;
    postFlushIndex = 0;
  }
}
const getId = (job) => job.id == null ? Infinity : job.id;
const comparator = (a2, b2) => {
  const diff2 = getId(a2) - getId(b2);
  if (diff2 === 0) {
    if (a2.pre && !b2.pre)
      return -1;
    if (b2.pre && !a2.pre)
      return 1;
  }
  return diff2;
};
function flushJobs(seen) {
  isFlushPending = false;
  isFlushing = true;
  {
    seen = seen || /* @__PURE__ */ new Map();
  }
  queue$1.sort(comparator);
  const check = (job) => checkRecursiveUpdates(seen, job);
  try {
    for (flushIndex = 0; flushIndex < queue$1.length; flushIndex++) {
      const job = queue$1[flushIndex];
      if (job && job.active !== false) {
        if (check(job)) {
          continue;
        }
        callWithErrorHandling(job, null, 14);
      }
    }
  } finally {
    flushIndex = 0;
    queue$1.length = 0;
    flushPostFlushCbs(seen);
    isFlushing = false;
    currentFlushPromise = null;
    if (queue$1.length || pendingPostFlushCbs.length) {
      flushJobs(seen);
    }
  }
}
function checkRecursiveUpdates(seen, fn2) {
  if (!seen.has(fn2)) {
    seen.set(fn2, 1);
  } else {
    const count = seen.get(fn2);
    if (count > RECURSION_LIMIT) {
      const instance = fn2.ownerInstance;
      const componentName = instance && getComponentName(instance.type);
      handleError(
        `Maximum recursive updates exceeded${componentName ? ` in component <${componentName}>` : ``}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`,
        null,
        10
      );
      return true;
    } else {
      seen.set(fn2, count + 1);
    }
  }
}
let devtools;
let buffer = [];
let devtoolsNotInstalled = false;
function emit$1(event, ...args) {
  if (devtools) {
    devtools.emit(event, ...args);
  } else if (!devtoolsNotInstalled) {
    buffer.push({ event, args });
  }
}
function setDevtoolsHook(hook, target) {
  var _a, _b;
  devtools = hook;
  if (devtools) {
    devtools.enabled = true;
    buffer.forEach(({ event, args }) => devtools.emit(event, ...args));
    buffer = [];
  } else if (
    // handle late devtools injection - only do this if we are in an actual
    // browser environment to avoid the timer handle stalling test runner exit
    // (#4815)
    typeof window !== "undefined" && // some envs mock window but not fully
    window.HTMLElement && // also exclude jsdom
    !((_b = (_a = window.navigator) == null ? void 0 : _a.userAgent) == null ? void 0 : _b.includes("jsdom"))
  ) {
    const replay = target.__VUE_DEVTOOLS_HOOK_REPLAY__ = target.__VUE_DEVTOOLS_HOOK_REPLAY__ || [];
    replay.push((newHook) => {
      setDevtoolsHook(newHook, target);
    });
    setTimeout(() => {
      if (!devtools) {
        target.__VUE_DEVTOOLS_HOOK_REPLAY__ = null;
        devtoolsNotInstalled = true;
        buffer = [];
      }
    }, 3e3);
  } else {
    devtoolsNotInstalled = true;
    buffer = [];
  }
}
function devtoolsInitApp(app, version2) {
  emit$1("app:init", app, version2, {
    Fragment,
    Text,
    Comment,
    Static
  });
}
const devtoolsComponentAdded = /* @__PURE__ */ createDevtoolsComponentHook(
  "component:added"
  /* COMPONENT_ADDED */
);
const devtoolsComponentUpdated = /* @__PURE__ */ createDevtoolsComponentHook(
  "component:updated"
  /* COMPONENT_UPDATED */
);
const _devtoolsComponentRemoved = /* @__PURE__ */ createDevtoolsComponentHook(
  "component:removed"
  /* COMPONENT_REMOVED */
);
const devtoolsComponentRemoved = (component) => {
  if (devtools && typeof devtools.cleanupBuffer === "function" && // remove the component if it wasn't buffered
  !devtools.cleanupBuffer(component)) {
    _devtoolsComponentRemoved(component);
  }
};
/*! #__NO_SIDE_EFFECTS__ */
// @__NO_SIDE_EFFECTS__
function createDevtoolsComponentHook(hook) {
  return (component) => {
    emit$1(
      hook,
      component.appContext.app,
      component.uid,
      // fixed by xxxxxx
      // 为 0 是 App，无 parent 是 Page 指向 App
      component.uid === 0 ? void 0 : component.parent ? component.parent.uid : 0,
      component
    );
  };
}
const devtoolsPerfStart = /* @__PURE__ */ createDevtoolsPerformanceHook(
  "perf:start"
  /* PERFORMANCE_START */
);
const devtoolsPerfEnd = /* @__PURE__ */ createDevtoolsPerformanceHook(
  "perf:end"
  /* PERFORMANCE_END */
);
function createDevtoolsPerformanceHook(hook) {
  return (component, type, time) => {
    emit$1(hook, component.appContext.app, component.uid, component, type, time);
  };
}
function devtoolsComponentEmit(component, event, params) {
  emit$1(
    "component:emit",
    component.appContext.app,
    component,
    event,
    params
  );
}
function emit(instance, event, ...rawArgs) {
  if (instance.isUnmounted)
    return;
  const props = instance.vnode.props || EMPTY_OBJ;
  {
    const {
      emitsOptions,
      propsOptions: [propsOptions]
    } = instance;
    if (emitsOptions) {
      if (!(event in emitsOptions) && true) {
        if (!propsOptions || !(toHandlerKey(event) in propsOptions)) {
          warn$1(
            `Component emitted event "${event}" but it is neither declared in the emits option nor as an "${toHandlerKey(event)}" prop.`
          );
        }
      } else {
        const validator = emitsOptions[event];
        if (isFunction$1(validator)) {
          const isValid2 = validator(...rawArgs);
          if (!isValid2) {
            warn$1(
              `Invalid event arguments: event validation failed for event "${event}".`
            );
          }
        }
      }
    }
  }
  let args = rawArgs;
  const isModelListener2 = event.startsWith("update:");
  const modelArg = isModelListener2 && event.slice(7);
  if (modelArg && modelArg in props) {
    const modifiersKey = `${modelArg === "modelValue" ? "model" : modelArg}Modifiers`;
    const { number, trim } = props[modifiersKey] || EMPTY_OBJ;
    if (trim) {
      args = rawArgs.map((a2) => isString$1(a2) ? a2.trim() : a2);
    }
    if (number) {
      args = rawArgs.map(looseToNumber);
    }
  }
  {
    devtoolsComponentEmit(instance, event, args);
  }
  {
    const lowerCaseEvent = event.toLowerCase();
    if (lowerCaseEvent !== event && props[toHandlerKey(lowerCaseEvent)]) {
      warn$1(
        `Event "${lowerCaseEvent}" is emitted in component ${formatComponentName(
          instance,
          instance.type
        )} but the handler is registered for "${event}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${hyphenate(
          event
        )}" instead of "${event}".`
      );
    }
  }
  let handlerName;
  let handler = props[handlerName = toHandlerKey(event)] || // also try camelCase event handler (#2249)
  props[handlerName = toHandlerKey(camelize(event))];
  if (!handler && isModelListener2) {
    handler = props[handlerName = toHandlerKey(hyphenate(event))];
  }
  if (handler) {
    callWithAsyncErrorHandling(
      handler,
      instance,
      6,
      args
    );
  }
  const onceHandler = props[handlerName + `Once`];
  if (onceHandler) {
    if (!instance.emitted) {
      instance.emitted = {};
    } else if (instance.emitted[handlerName]) {
      return;
    }
    instance.emitted[handlerName] = true;
    callWithAsyncErrorHandling(
      onceHandler,
      instance,
      6,
      args
    );
  }
}
function normalizeEmitsOptions(comp, appContext, asMixin = false) {
  const cache = appContext.emitsCache;
  const cached = cache.get(comp);
  if (cached !== void 0) {
    return cached;
  }
  const raw = comp.emits;
  let normalized = {};
  let hasExtends = false;
  if (!isFunction$1(comp)) {
    const extendEmits = (raw2) => {
      const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
      if (normalizedFromExtend) {
        hasExtends = true;
        extend$1(normalized, normalizedFromExtend);
      }
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendEmits);
    }
    if (comp.extends) {
      extendEmits(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendEmits);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject$2(comp)) {
      cache.set(comp, null);
    }
    return null;
  }
  if (isArray$1(raw)) {
    raw.forEach((key) => normalized[key] = null);
  } else {
    extend$1(normalized, raw);
  }
  if (isObject$2(comp)) {
    cache.set(comp, normalized);
  }
  return normalized;
}
function isEmitListener(options, key) {
  if (!options || !isOn(key)) {
    return false;
  }
  key = key.slice(2).replace(/Once$/, "");
  return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
}
let currentRenderingInstance = null;
function setCurrentRenderingInstance(instance) {
  const prev = currentRenderingInstance;
  currentRenderingInstance = instance;
  instance && instance.type.__scopeId || null;
  return prev;
}
const COMPONENTS = "components";
function resolveComponent(name, maybeSelfReference) {
  return resolveAsset(COMPONENTS, name, true, maybeSelfReference) || name;
}
function resolveAsset(type, name, warnMissing = true, maybeSelfReference = false) {
  const instance = currentRenderingInstance || currentInstance;
  if (instance) {
    const Component2 = instance.type;
    if (type === COMPONENTS) {
      const selfName = getComponentName(
        Component2,
        false
      );
      if (selfName && (selfName === name || selfName === camelize(name) || selfName === capitalize(camelize(name)))) {
        return Component2;
      }
    }
    const res2 = (
      // local registration
      // check instance[type] first which is resolved for options API
      resolve(instance[type] || Component2[type], name) || // global registration
      resolve(instance.appContext[type], name)
    );
    if (!res2 && maybeSelfReference) {
      return Component2;
    }
    if (warnMissing && !res2) {
      const extra = type === COMPONENTS ? `
If this is a native custom element, make sure to exclude it from component resolution via compilerOptions.isCustomElement.` : ``;
      warn$1(`Failed to resolve ${type.slice(0, -1)}: ${name}${extra}`);
    }
    return res2;
  } else {
    warn$1(
      `resolve${capitalize(type.slice(0, -1))} can only be used in render() or setup().`
    );
  }
}
function resolve(registry, name) {
  return registry && (registry[name] || registry[camelize(name)] || registry[capitalize(camelize(name))]);
}
const INITIAL_WATCHER_VALUE = {};
function watch(source, cb, options) {
  if (!isFunction$1(cb)) {
    warn$1(
      `\`watch(fn, options?)\` signature has been moved to a separate API. Use \`watchEffect(fn, options?)\` instead. \`watch\` now only supports \`watch(source, cb, options?) signature.`
    );
  }
  return doWatch(source, cb, options);
}
function doWatch(source, cb, {
  immediate,
  deep,
  flush,
  once: once2,
  onTrack,
  onTrigger
} = EMPTY_OBJ) {
  if (cb && once2) {
    const _cb = cb;
    cb = (...args) => {
      _cb(...args);
      unwatch();
    };
  }
  if (deep !== void 0 && typeof deep === "number") {
    warn$1(
      `watch() "deep" option with number value will be used as watch depth in future versions. Please use a boolean instead to avoid potential breakage.`
    );
  }
  if (!cb) {
    if (immediate !== void 0) {
      warn$1(
        `watch() "immediate" option is only respected when using the watch(source, callback, options?) signature.`
      );
    }
    if (deep !== void 0) {
      warn$1(
        `watch() "deep" option is only respected when using the watch(source, callback, options?) signature.`
      );
    }
    if (once2 !== void 0) {
      warn$1(
        `watch() "once" option is only respected when using the watch(source, callback, options?) signature.`
      );
    }
  }
  const warnInvalidSource = (s2) => {
    warn$1(
      `Invalid watch source: `,
      s2,
      `A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.`
    );
  };
  const instance = currentInstance;
  const reactiveGetter = (source2) => deep === true ? source2 : (
    // for deep: false, only traverse root-level properties
    traverse(source2, deep === false ? 1 : void 0)
  );
  let getter;
  let forceTrigger = false;
  let isMultiSource = false;
  if (isRef(source)) {
    getter = () => source.value;
    forceTrigger = isShallow(source);
  } else if (isReactive(source)) {
    getter = () => reactiveGetter(source);
    forceTrigger = true;
  } else if (isArray$1(source)) {
    isMultiSource = true;
    forceTrigger = source.some((s2) => isReactive(s2) || isShallow(s2));
    getter = () => source.map((s2) => {
      if (isRef(s2)) {
        return s2.value;
      } else if (isReactive(s2)) {
        return reactiveGetter(s2);
      } else if (isFunction$1(s2)) {
        return callWithErrorHandling(s2, instance, 2);
      } else {
        warnInvalidSource(s2);
      }
    });
  } else if (isFunction$1(source)) {
    if (cb) {
      getter = () => callWithErrorHandling(source, instance, 2);
    } else {
      getter = () => {
        if (cleanup) {
          cleanup();
        }
        return callWithAsyncErrorHandling(
          source,
          instance,
          3,
          [onCleanup]
        );
      };
    }
  } else {
    getter = NOOP;
    warnInvalidSource(source);
  }
  if (cb && deep) {
    const baseGetter = getter;
    getter = () => traverse(baseGetter());
  }
  let cleanup;
  let onCleanup = (fn2) => {
    cleanup = effect2.onStop = () => {
      callWithErrorHandling(fn2, instance, 4);
      cleanup = effect2.onStop = void 0;
    };
  };
  let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
  const job = () => {
    if (!effect2.active || !effect2.dirty) {
      return;
    }
    if (cb) {
      const newValue = effect2.run();
      if (deep || forceTrigger || (isMultiSource ? newValue.some((v2, i2) => hasChanged(v2, oldValue[i2])) : hasChanged(newValue, oldValue)) || false) {
        if (cleanup) {
          cleanup();
        }
        callWithAsyncErrorHandling(cb, instance, 3, [
          newValue,
          // pass undefined as the old value when it's changed for the first time
          oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
          onCleanup
        ]);
        oldValue = newValue;
      }
    } else {
      effect2.run();
    }
  };
  job.allowRecurse = !!cb;
  let scheduler;
  if (flush === "sync") {
    scheduler = job;
  } else if (flush === "post") {
    scheduler = () => queuePostRenderEffect$1(job, instance && instance.suspense);
  } else {
    job.pre = true;
    if (instance)
      job.id = instance.uid;
    scheduler = () => queueJob(job);
  }
  const effect2 = new ReactiveEffect(getter, NOOP, scheduler);
  const scope = getCurrentScope();
  const unwatch = () => {
    effect2.stop();
    if (scope) {
      remove(scope.effects, effect2);
    }
  };
  {
    effect2.onTrack = onTrack;
    effect2.onTrigger = onTrigger;
  }
  if (cb) {
    if (immediate) {
      job();
    } else {
      oldValue = effect2.run();
    }
  } else if (flush === "post") {
    queuePostRenderEffect$1(
      effect2.run.bind(effect2),
      instance && instance.suspense
    );
  } else {
    effect2.run();
  }
  return unwatch;
}
function instanceWatch(source, value, options) {
  const publicThis = this.proxy;
  const getter = isString$1(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
  let cb;
  if (isFunction$1(value)) {
    cb = value;
  } else {
    cb = value.handler;
    options = value;
  }
  const reset = setCurrentInstance(this);
  const res2 = doWatch(getter, cb.bind(publicThis), options);
  reset();
  return res2;
}
function createPathGetter(ctx, path) {
  const segments = path.split(".");
  return () => {
    let cur = ctx;
    for (let i2 = 0; i2 < segments.length && cur; i2++) {
      cur = cur[segments[i2]];
    }
    return cur;
  };
}
function traverse(value, depth, currentDepth = 0, seen) {
  if (!isObject$2(value) || value["__v_skip"]) {
    return value;
  }
  if (depth && depth > 0) {
    if (currentDepth >= depth) {
      return value;
    }
    currentDepth++;
  }
  seen = seen || /* @__PURE__ */ new Set();
  if (seen.has(value)) {
    return value;
  }
  seen.add(value);
  if (isRef(value)) {
    traverse(value.value, depth, currentDepth, seen);
  } else if (isArray$1(value)) {
    for (let i2 = 0; i2 < value.length; i2++) {
      traverse(value[i2], depth, currentDepth, seen);
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v2) => {
      traverse(v2, depth, currentDepth, seen);
    });
  } else if (isPlainObject(value)) {
    for (const key in value) {
      traverse(value[key], depth, currentDepth, seen);
    }
  }
  return value;
}
function validateDirectiveName(name) {
  if (isBuiltInDirective(name)) {
    warn$1("Do not use built-in directive ids as custom directive id: " + name);
  }
}
function createAppContext() {
  return {
    app: null,
    config: {
      isNativeTag: NO,
      performance: false,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let uid$1 = 0;
function createAppAPI(render, hydrate) {
  return function createApp2(rootComponent, rootProps = null) {
    if (!isFunction$1(rootComponent)) {
      rootComponent = extend$1({}, rootComponent);
    }
    if (rootProps != null && !isObject$2(rootProps)) {
      warn$1(`root props passed to app.mount() must be an object.`);
      rootProps = null;
    }
    const context = createAppContext();
    const installedPlugins = /* @__PURE__ */ new WeakSet();
    const app = context.app = {
      _uid: uid$1++,
      _component: rootComponent,
      _props: rootProps,
      _container: null,
      _context: context,
      _instance: null,
      version,
      get config() {
        return context.config;
      },
      set config(v2) {
        {
          warn$1(
            `app.config cannot be replaced. Modify individual options instead.`
          );
        }
      },
      use(plugin2, ...options) {
        if (installedPlugins.has(plugin2)) {
          warn$1(`Plugin has already been applied to target app.`);
        } else if (plugin2 && isFunction$1(plugin2.install)) {
          installedPlugins.add(plugin2);
          plugin2.install(app, ...options);
        } else if (isFunction$1(plugin2)) {
          installedPlugins.add(plugin2);
          plugin2(app, ...options);
        } else {
          warn$1(
            `A plugin must either be a function or an object with an "install" function.`
          );
        }
        return app;
      },
      mixin(mixin) {
        {
          if (!context.mixins.includes(mixin)) {
            context.mixins.push(mixin);
          } else {
            warn$1(
              "Mixin has already been applied to target app" + (mixin.name ? `: ${mixin.name}` : "")
            );
          }
        }
        return app;
      },
      component(name, component) {
        {
          validateComponentName(name, context.config);
        }
        if (!component) {
          return context.components[name];
        }
        if (context.components[name]) {
          warn$1(`Component "${name}" has already been registered in target app.`);
        }
        context.components[name] = component;
        return app;
      },
      directive(name, directive) {
        {
          validateDirectiveName(name);
        }
        if (!directive) {
          return context.directives[name];
        }
        if (context.directives[name]) {
          warn$1(`Directive "${name}" has already been registered in target app.`);
        }
        context.directives[name] = directive;
        return app;
      },
      // fixed by xxxxxx
      mount() {
      },
      // fixed by xxxxxx
      unmount() {
      },
      provide(key, value) {
        if (key in context.provides) {
          warn$1(
            `App already provides property with key "${String(key)}". It will be overwritten with the new value.`
          );
        }
        context.provides[key] = value;
        return app;
      },
      runWithContext(fn2) {
        const lastApp = currentApp;
        currentApp = app;
        try {
          return fn2();
        } finally {
          currentApp = lastApp;
        }
      }
    };
    return app;
  };
}
let currentApp = null;
function provide(key, value) {
  if (!currentInstance) {
    {
      warn$1(`provide() can only be used inside setup().`);
    }
  } else {
    let provides = currentInstance.provides;
    const parentProvides = currentInstance.parent && currentInstance.parent.provides;
    if (parentProvides === provides) {
      provides = currentInstance.provides = Object.create(parentProvides);
    }
    provides[key] = value;
    if (currentInstance.type.mpType === "app") {
      currentInstance.appContext.app.provide(key, value);
    }
  }
}
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = currentInstance || currentRenderingInstance;
  if (instance || currentApp) {
    const provides = instance ? instance.parent == null ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : currentApp._context.provides;
    if (provides && key in provides) {
      return provides[key];
    } else if (arguments.length > 1) {
      return treatDefaultAsFactory && isFunction$1(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
    } else {
      warn$1(`injection "${String(key)}" not found.`);
    }
  } else {
    warn$1(`inject() can only be used inside setup() or functional components.`);
  }
}
const isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
function onActivated(hook, target) {
  registerKeepAliveHook(hook, "a", target);
}
function onDeactivated(hook, target) {
  registerKeepAliveHook(hook, "da", target);
}
function registerKeepAliveHook(hook, type, target = currentInstance) {
  const wrappedHook = hook.__wdc || (hook.__wdc = () => {
    let current = target;
    while (current) {
      if (current.isDeactivated) {
        return;
      }
      current = current.parent;
    }
    return hook();
  });
  injectHook(type, wrappedHook, target);
  if (target) {
    let current = target.parent;
    while (current && current.parent) {
      if (isKeepAlive(current.parent.vnode)) {
        injectToKeepAliveRoot(wrappedHook, type, target, current);
      }
      current = current.parent;
    }
  }
}
function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
  const injected = injectHook(
    type,
    hook,
    keepAliveRoot,
    true
    /* prepend */
  );
  onUnmounted(() => {
    remove(keepAliveRoot[type], injected);
  }, target);
}
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    if (isRootHook(type)) {
      target = target.root;
    }
    const hooks2 = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      if (target.isUnmounted) {
        return;
      }
      pauseTracking();
      const reset = setCurrentInstance(target);
      const res2 = callWithAsyncErrorHandling(hook, target, type, args);
      reset();
      resetTracking();
      return res2;
    });
    if (prepend) {
      hooks2.unshift(wrappedHook);
    } else {
      hooks2.push(wrappedHook);
    }
    return wrappedHook;
  } else {
    const apiName = toHandlerKey(
      (ErrorTypeStrings[type] || type.replace(/^on/, "")).replace(/ hook$/, "")
    );
    warn$1(
      `${apiName} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup().`
    );
  }
}
const createHook = (lifecycle) => (hook, target = currentInstance) => (
  // post-create lifecycle registrations are noops during SSR (except for serverPrefetch)
  (!isInSSRComponentSetup || lifecycle === "sp") && injectHook(lifecycle, (...args) => hook(...args), target)
);
const onBeforeMount = createHook("bm");
const onMounted = createHook("m");
const onBeforeUpdate = createHook("bu");
const onUpdated = createHook("u");
const onBeforeUnmount = createHook("bum");
const onUnmounted = createHook("um");
const onServerPrefetch = createHook("sp");
const onRenderTriggered = createHook(
  "rtg"
);
const onRenderTracked = createHook(
  "rtc"
);
function onErrorCaptured(hook, target = currentInstance) {
  injectHook("ec", hook, target);
}
const getPublicInstance = (i2) => {
  if (!i2)
    return null;
  if (isStatefulComponent(i2))
    return getExposeProxy(i2) || i2.proxy;
  return getPublicInstance(i2.parent);
};
function getComponentInternalInstance(i2) {
  return i2;
}
const publicPropertiesMap = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ extend$1(/* @__PURE__ */ Object.create(null), {
    // fixed by xxxxxx
    $: getComponentInternalInstance,
    // fixed by xxxxxx vue-i18n 在 dev 模式，访问了 $el，故模拟一个假的
    // $el: i => i.vnode.el,
    $el: (i2) => i2.__$el || (i2.__$el = {}),
    $data: (i2) => i2.data,
    $props: (i2) => shallowReadonly(i2.props),
    $attrs: (i2) => shallowReadonly(i2.attrs),
    $slots: (i2) => shallowReadonly(i2.slots),
    $refs: (i2) => shallowReadonly(i2.refs),
    $parent: (i2) => getPublicInstance(i2.parent),
    $root: (i2) => getPublicInstance(i2.root),
    $emit: (i2) => i2.emit,
    $options: (i2) => resolveMergedOptions(i2),
    $forceUpdate: (i2) => i2.f || (i2.f = () => {
      i2.effect.dirty = true;
      queueJob(i2.update);
    }),
    // $nextTick: i => i.n || (i.n = nextTick.bind(i.proxy!)),// fixed by xxxxxx
    $watch: (i2) => instanceWatch.bind(i2)
  })
);
const isReservedPrefix = (key) => key === "_" || key === "$";
const hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
const PublicInstanceProxyHandlers = {
  get({ _: instance }, key) {
    const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
    if (key === "__isVue") {
      return true;
    }
    let normalizedProps;
    if (key[0] !== "$") {
      const n2 = accessCache[key];
      if (n2 !== void 0) {
        switch (n2) {
          case 1:
            return setupState[key];
          case 2:
            return data[key];
          case 4:
            return ctx[key];
          case 3:
            return props[key];
        }
      } else if (hasSetupBinding(setupState, key)) {
        accessCache[key] = 1;
        return setupState[key];
      } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
        accessCache[key] = 2;
        return data[key];
      } else if (
        // only cache other properties when instance has declared (thus stable)
        // props
        (normalizedProps = instance.propsOptions[0]) && hasOwn(normalizedProps, key)
      ) {
        accessCache[key] = 3;
        return props[key];
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (shouldCacheAccess) {
        accessCache[key] = 0;
      }
    }
    const publicGetter = publicPropertiesMap[key];
    let cssModule, globalProperties;
    if (publicGetter) {
      if (key === "$attrs") {
        track(instance, "get", key);
      } else if (key === "$slots") {
        track(instance, "get", key);
      }
      return publicGetter(instance);
    } else if (
      // css module (injected by vue-loader)
      (cssModule = type.__cssModules) && (cssModule = cssModule[key])
    ) {
      return cssModule;
    } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
      accessCache[key] = 4;
      return ctx[key];
    } else if (instance.exposed && hasOwn(instance.exposed, key)) {
      return instance.exposed[key];
    } else if (
      // global properties
      globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
    ) {
      {
        return globalProperties[key];
      }
    } else if (currentRenderingInstance && (!isString$1(key) || // #1091 avoid internal isRef/isVNode checks on component instance leading
    // to infinite warning loop
    key.indexOf("__v") !== 0)) {
      if (data !== EMPTY_OBJ && isReservedPrefix(key[0]) && hasOwn(data, key)) {
        warn$1(
          `Property ${JSON.stringify(
            key
          )} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`
        );
      } else if (instance === currentRenderingInstance) {
        warn$1(
          `Property ${JSON.stringify(key)} was accessed during render but is not defined on instance.`
        );
      }
    }
  },
  set({ _: instance }, key, value) {
    const { data, setupState, ctx } = instance;
    if (hasSetupBinding(setupState, key)) {
      setupState[key] = value;
      return true;
    } else if (setupState.__isScriptSetup && hasOwn(setupState, key)) {
      warn$1(`Cannot mutate <script setup> binding "${key}" from Options API.`);
      return false;
    } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
      data[key] = value;
      return true;
    } else if (hasOwn(instance.props, key)) {
      warn$1(`Attempting to mutate prop "${key}". Props are readonly.`);
      return false;
    }
    if (key[0] === "$" && key.slice(1) in instance) {
      warn$1(
        `Attempting to mutate public property "${key}". Properties starting with $ are reserved and readonly.`
      );
      return false;
    } else {
      if (key in instance.appContext.config.globalProperties) {
        Object.defineProperty(ctx, key, {
          enumerable: true,
          configurable: true,
          value
        });
      } else {
        ctx[key] = value;
      }
    }
    return true;
  },
  has({
    _: { data, setupState, accessCache, ctx, appContext, propsOptions }
  }, key) {
    let normalizedProps;
    return !!accessCache[key] || data !== EMPTY_OBJ && hasOwn(data, key) || hasSetupBinding(setupState, key) || (normalizedProps = propsOptions[0]) && hasOwn(normalizedProps, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key);
  },
  defineProperty(target, key, descriptor) {
    if (descriptor.get != null) {
      target._.accessCache[key] = 0;
    } else if (hasOwn(descriptor, "value")) {
      this.set(target, key, descriptor.value, null);
    }
    return Reflect.defineProperty(target, key, descriptor);
  }
};
{
  PublicInstanceProxyHandlers.ownKeys = (target) => {
    warn$1(
      `Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead.`
    );
    return Reflect.ownKeys(target);
  };
}
function createDevRenderContext(instance) {
  const target = {};
  Object.defineProperty(target, `_`, {
    configurable: true,
    enumerable: false,
    get: () => instance
  });
  Object.keys(publicPropertiesMap).forEach((key) => {
    Object.defineProperty(target, key, {
      configurable: true,
      enumerable: false,
      get: () => publicPropertiesMap[key](instance),
      // intercepted by the proxy so no need for implementation,
      // but needed to prevent set errors
      set: NOOP
    });
  });
  return target;
}
function exposePropsOnRenderContext(instance) {
  const {
    ctx,
    propsOptions: [propsOptions]
  } = instance;
  if (propsOptions) {
    Object.keys(propsOptions).forEach((key) => {
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => instance.props[key],
        set: NOOP
      });
    });
  }
}
function exposeSetupStateOnRenderContext(instance) {
  const { ctx, setupState } = instance;
  Object.keys(toRaw(setupState)).forEach((key) => {
    if (!setupState.__isScriptSetup) {
      if (isReservedPrefix(key[0])) {
        warn$1(
          `setup() return property ${JSON.stringify(
            key
          )} should not start with "$" or "_" which are reserved prefixes for Vue internals.`
        );
        return;
      }
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => setupState[key],
        set: NOOP
      });
    }
  });
}
function normalizePropsOrEmits(props) {
  return isArray$1(props) ? props.reduce(
    (normalized, p2) => (normalized[p2] = null, normalized),
    {}
  ) : props;
}
function createDuplicateChecker() {
  const cache = /* @__PURE__ */ Object.create(null);
  return (type, key) => {
    if (cache[key]) {
      warn$1(`${type} property "${key}" is already defined in ${cache[key]}.`);
    } else {
      cache[key] = type;
    }
  };
}
let shouldCacheAccess = true;
function applyOptions$1(instance) {
  const options = resolveMergedOptions(instance);
  const publicThis = instance.proxy;
  const ctx = instance.ctx;
  shouldCacheAccess = false;
  if (options.beforeCreate) {
    callHook$1(options.beforeCreate, instance, "bc");
  }
  const {
    // state
    data: dataOptions,
    computed: computedOptions,
    methods,
    watch: watchOptions,
    provide: provideOptions,
    inject: injectOptions,
    // lifecycle
    created,
    beforeMount,
    mounted,
    beforeUpdate,
    updated,
    activated,
    deactivated,
    beforeDestroy,
    beforeUnmount,
    destroyed,
    unmounted,
    render,
    renderTracked,
    renderTriggered,
    errorCaptured,
    serverPrefetch,
    // public API
    expose,
    inheritAttrs,
    // assets
    components,
    directives,
    filters
  } = options;
  const checkDuplicateProperties = createDuplicateChecker();
  {
    const [propsOptions] = instance.propsOptions;
    if (propsOptions) {
      for (const key in propsOptions) {
        checkDuplicateProperties("Props", key);
      }
    }
  }
  function initInjections() {
    if (injectOptions) {
      resolveInjections(injectOptions, ctx, checkDuplicateProperties);
    }
  }
  {
    initInjections();
  }
  if (methods) {
    for (const key in methods) {
      const methodHandler = methods[key];
      if (isFunction$1(methodHandler)) {
        {
          Object.defineProperty(ctx, key, {
            value: methodHandler.bind(publicThis),
            configurable: true,
            enumerable: true,
            writable: true
          });
        }
        {
          checkDuplicateProperties("Methods", key);
        }
      } else {
        warn$1(
          `Method "${key}" has type "${typeof methodHandler}" in the component definition. Did you reference the function correctly?`
        );
      }
    }
  }
  if (dataOptions) {
    if (!isFunction$1(dataOptions)) {
      warn$1(
        `The data option must be a function. Plain object usage is no longer supported.`
      );
    }
    const data = dataOptions.call(publicThis, publicThis);
    if (isPromise$1(data)) {
      warn$1(
        `data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>.`
      );
    }
    if (!isObject$2(data)) {
      warn$1(`data() should return an object.`);
    } else {
      instance.data = reactive(data);
      {
        for (const key in data) {
          checkDuplicateProperties("Data", key);
          if (!isReservedPrefix(key[0])) {
            Object.defineProperty(ctx, key, {
              configurable: true,
              enumerable: true,
              get: () => data[key],
              set: NOOP
            });
          }
        }
      }
    }
  }
  shouldCacheAccess = true;
  if (computedOptions) {
    for (const key in computedOptions) {
      const opt = computedOptions[key];
      const get22 = isFunction$1(opt) ? opt.bind(publicThis, publicThis) : isFunction$1(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP;
      if (get22 === NOOP) {
        warn$1(`Computed property "${key}" has no getter.`);
      }
      const set2 = !isFunction$1(opt) && isFunction$1(opt.set) ? opt.set.bind(publicThis) : () => {
        warn$1(
          `Write operation failed: computed property "${key}" is readonly.`
        );
      };
      const c2 = computed({
        get: get22,
        set: set2
      });
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => c2.value,
        set: (v2) => c2.value = v2
      });
      {
        checkDuplicateProperties("Computed", key);
      }
    }
  }
  if (watchOptions) {
    for (const key in watchOptions) {
      createWatcher(watchOptions[key], ctx, publicThis, key);
    }
  }
  function initProvides() {
    if (provideOptions) {
      const provides = isFunction$1(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
      Reflect.ownKeys(provides).forEach((key) => {
        provide(key, provides[key]);
      });
    }
  }
  {
    initProvides();
  }
  {
    if (created) {
      callHook$1(created, instance, "c");
    }
  }
  function registerLifecycleHook(register2, hook) {
    if (isArray$1(hook)) {
      hook.forEach((_hook) => register2(_hook.bind(publicThis)));
    } else if (hook) {
      register2(hook.bind(publicThis));
    }
  }
  registerLifecycleHook(onBeforeMount, beforeMount);
  registerLifecycleHook(onMounted, mounted);
  registerLifecycleHook(onBeforeUpdate, beforeUpdate);
  registerLifecycleHook(onUpdated, updated);
  registerLifecycleHook(onActivated, activated);
  registerLifecycleHook(onDeactivated, deactivated);
  registerLifecycleHook(onErrorCaptured, errorCaptured);
  registerLifecycleHook(onRenderTracked, renderTracked);
  registerLifecycleHook(onRenderTriggered, renderTriggered);
  registerLifecycleHook(onBeforeUnmount, beforeUnmount);
  registerLifecycleHook(onUnmounted, unmounted);
  registerLifecycleHook(onServerPrefetch, serverPrefetch);
  if (isArray$1(expose)) {
    if (expose.length) {
      const exposed = instance.exposed || (instance.exposed = {});
      expose.forEach((key) => {
        Object.defineProperty(exposed, key, {
          get: () => publicThis[key],
          set: (val) => publicThis[key] = val
        });
      });
    } else if (!instance.exposed) {
      instance.exposed = {};
    }
  }
  if (render && instance.render === NOOP) {
    instance.render = render;
  }
  if (inheritAttrs != null) {
    instance.inheritAttrs = inheritAttrs;
  }
  if (components)
    instance.components = components;
  if (directives)
    instance.directives = directives;
  if (instance.ctx.$onApplyOptions) {
    instance.ctx.$onApplyOptions(options, instance, publicThis);
  }
}
function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
  if (isArray$1(injectOptions)) {
    injectOptions = normalizeInject(injectOptions);
  }
  for (const key in injectOptions) {
    const opt = injectOptions[key];
    let injected;
    if (isObject$2(opt)) {
      if ("default" in opt) {
        injected = inject(
          opt.from || key,
          opt.default,
          true
        );
      } else {
        injected = inject(opt.from || key);
      }
    } else {
      injected = inject(opt);
    }
    if (isRef(injected)) {
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => injected.value,
        set: (v2) => injected.value = v2
      });
    } else {
      ctx[key] = injected;
    }
    {
      checkDuplicateProperties("Inject", key);
    }
  }
}
function callHook$1(hook, instance, type) {
  callWithAsyncErrorHandling(
    isArray$1(hook) ? hook.map((h2) => h2.bind(instance.proxy)) : hook.bind(instance.proxy),
    instance,
    type
  );
}
function createWatcher(raw, ctx, publicThis, key) {
  const getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
  if (isString$1(raw)) {
    const handler = ctx[raw];
    if (isFunction$1(handler)) {
      watch(getter, handler);
    } else {
      warn$1(`Invalid watch handler specified by key "${raw}"`, handler);
    }
  } else if (isFunction$1(raw)) {
    watch(getter, raw.bind(publicThis));
  } else if (isObject$2(raw)) {
    if (isArray$1(raw)) {
      raw.forEach((r2) => createWatcher(r2, ctx, publicThis, key));
    } else {
      const handler = isFunction$1(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
      if (isFunction$1(handler)) {
        watch(getter, handler, raw);
      } else {
        warn$1(`Invalid watch handler specified by key "${raw.handler}"`, handler);
      }
    }
  } else {
    warn$1(`Invalid watch option: "${key}"`, raw);
  }
}
function resolveMergedOptions(instance) {
  const base = instance.type;
  const { mixins, extends: extendsOptions } = base;
  const {
    mixins: globalMixins,
    optionsCache: cache,
    config: { optionMergeStrategies }
  } = instance.appContext;
  const cached = cache.get(base);
  let resolved;
  if (cached) {
    resolved = cached;
  } else if (!globalMixins.length && !mixins && !extendsOptions) {
    {
      resolved = base;
    }
  } else {
    resolved = {};
    if (globalMixins.length) {
      globalMixins.forEach(
        (m2) => mergeOptions(resolved, m2, optionMergeStrategies, true)
      );
    }
    mergeOptions(resolved, base, optionMergeStrategies);
  }
  if (isObject$2(base)) {
    cache.set(base, resolved);
  }
  return resolved;
}
function mergeOptions(to2, from2, strats, asMixin = false) {
  const { mixins, extends: extendsOptions } = from2;
  if (extendsOptions) {
    mergeOptions(to2, extendsOptions, strats, true);
  }
  if (mixins) {
    mixins.forEach(
      (m2) => mergeOptions(to2, m2, strats, true)
    );
  }
  for (const key in from2) {
    if (asMixin && key === "expose") {
      warn$1(
        `"expose" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.`
      );
    } else {
      const strat = internalOptionMergeStrats[key] || strats && strats[key];
      to2[key] = strat ? strat(to2[key], from2[key]) : from2[key];
    }
  }
  return to2;
}
const internalOptionMergeStrats = {
  data: mergeDataFn,
  props: mergeEmitsOrPropsOptions,
  emits: mergeEmitsOrPropsOptions,
  // objects
  methods: mergeObjectOptions,
  computed: mergeObjectOptions,
  // lifecycle
  beforeCreate: mergeAsArray$1,
  created: mergeAsArray$1,
  beforeMount: mergeAsArray$1,
  mounted: mergeAsArray$1,
  beforeUpdate: mergeAsArray$1,
  updated: mergeAsArray$1,
  beforeDestroy: mergeAsArray$1,
  beforeUnmount: mergeAsArray$1,
  destroyed: mergeAsArray$1,
  unmounted: mergeAsArray$1,
  activated: mergeAsArray$1,
  deactivated: mergeAsArray$1,
  errorCaptured: mergeAsArray$1,
  serverPrefetch: mergeAsArray$1,
  // assets
  components: mergeObjectOptions,
  directives: mergeObjectOptions,
  // watch
  watch: mergeWatchOptions,
  // provide / inject
  provide: mergeDataFn,
  inject: mergeInject
};
function mergeDataFn(to2, from2) {
  if (!from2) {
    return to2;
  }
  if (!to2) {
    return from2;
  }
  return function mergedDataFn() {
    return extend$1(
      isFunction$1(to2) ? to2.call(this, this) : to2,
      isFunction$1(from2) ? from2.call(this, this) : from2
    );
  };
}
function mergeInject(to2, from2) {
  return mergeObjectOptions(normalizeInject(to2), normalizeInject(from2));
}
function normalizeInject(raw) {
  if (isArray$1(raw)) {
    const res2 = {};
    for (let i2 = 0; i2 < raw.length; i2++) {
      res2[raw[i2]] = raw[i2];
    }
    return res2;
  }
  return raw;
}
function mergeAsArray$1(to2, from2) {
  return to2 ? [...new Set([].concat(to2, from2))] : from2;
}
function mergeObjectOptions(to2, from2) {
  return to2 ? extend$1(/* @__PURE__ */ Object.create(null), to2, from2) : from2;
}
function mergeEmitsOrPropsOptions(to2, from2) {
  if (to2) {
    if (isArray$1(to2) && isArray$1(from2)) {
      return [.../* @__PURE__ */ new Set([...to2, ...from2])];
    }
    return extend$1(
      /* @__PURE__ */ Object.create(null),
      normalizePropsOrEmits(to2),
      normalizePropsOrEmits(from2 != null ? from2 : {})
    );
  } else {
    return from2;
  }
}
function mergeWatchOptions(to2, from2) {
  if (!to2)
    return from2;
  if (!from2)
    return to2;
  const merged = extend$1(/* @__PURE__ */ Object.create(null), to2);
  for (const key in from2) {
    merged[key] = mergeAsArray$1(to2[key], from2[key]);
  }
  return merged;
}
function initProps$1(instance, rawProps, isStateful, isSSR = false) {
  const props = {};
  const attrs = {};
  instance.propsDefaults = /* @__PURE__ */ Object.create(null);
  setFullProps(instance, rawProps, props, attrs);
  for (const key in instance.propsOptions[0]) {
    if (!(key in props)) {
      props[key] = void 0;
    }
  }
  {
    validateProps(rawProps || {}, props, instance);
  }
  if (isStateful) {
    instance.props = isSSR ? props : shallowReactive(props);
  } else {
    if (!instance.type.props) {
      instance.props = attrs;
    } else {
      instance.props = props;
    }
  }
  instance.attrs = attrs;
}
function isInHmrContext(instance) {
}
function updateProps(instance, rawProps, rawPrevProps, optimized) {
  const {
    props,
    attrs,
    vnode: { patchFlag }
  } = instance;
  const rawCurrentProps = toRaw(props);
  const [options] = instance.propsOptions;
  let hasAttrsChanged = false;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    !isInHmrContext() && (optimized || patchFlag > 0) && !(patchFlag & 16)
  ) {
    if (patchFlag & 8) {
      const propsToUpdate = instance.vnode.dynamicProps;
      for (let i2 = 0; i2 < propsToUpdate.length; i2++) {
        let key = propsToUpdate[i2];
        if (isEmitListener(instance.emitsOptions, key)) {
          continue;
        }
        const value = rawProps[key];
        if (options) {
          if (hasOwn(attrs, key)) {
            if (value !== attrs[key]) {
              attrs[key] = normalizeInheritAttrsValue(instance, key, value);
              hasAttrsChanged = true;
            }
          } else {
            const camelizedKey = camelize(key);
            props[camelizedKey] = resolvePropValue$1(
              options,
              rawCurrentProps,
              camelizedKey,
              value,
              instance,
              false
            );
          }
        } else {
          if (value !== attrs[key]) {
            attrs[key] = normalizeInheritAttrsValue(instance, key, value);
            hasAttrsChanged = true;
          }
        }
      }
    }
  } else {
    if (setFullProps(instance, rawProps, props, attrs)) {
      hasAttrsChanged = true;
    }
    let kebabKey;
    for (const key in rawCurrentProps) {
      if (!rawProps || // for camelCase
      !hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
        if (options) {
          if (rawPrevProps && // for camelCase
          (rawPrevProps[key] !== void 0 || // for kebab-case
          rawPrevProps[kebabKey] !== void 0)) {
            props[key] = resolvePropValue$1(
              options,
              rawCurrentProps,
              key,
              void 0,
              instance,
              true
            );
          }
        } else {
          delete props[key];
        }
      }
    }
    if (attrs !== rawCurrentProps) {
      for (const key in attrs) {
        if (!rawProps || !hasOwn(rawProps, key) && true) {
          delete attrs[key];
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (hasAttrsChanged) {
    trigger(instance, "set", "$attrs");
  }
  {
    validateProps(rawProps || {}, props, instance);
  }
}
function setFullProps(instance, rawProps, props, attrs) {
  const [options, needCastKeys] = instance.propsOptions;
  let hasAttrsChanged = false;
  let rawCastValues;
  if (rawProps) {
    for (let key in rawProps) {
      if (isReservedProp(key)) {
        continue;
      }
      const value = rawProps[key];
      let camelKey;
      if (options && hasOwn(options, camelKey = camelize(key))) {
        if (!needCastKeys || !needCastKeys.includes(camelKey)) {
          {
            props[camelKey] = value;
          }
        } else {
          (rawCastValues || (rawCastValues = {}))[camelKey] = value;
        }
      } else if (!isEmitListener(instance.emitsOptions, key)) {
        if (!(key in attrs) || value !== attrs[key]) {
          attrs[key] = normalizeInheritAttrsValue(instance, key, value);
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (needCastKeys) {
    const rawCurrentProps = toRaw(props);
    const castValues = rawCastValues || EMPTY_OBJ;
    for (let i2 = 0; i2 < needCastKeys.length; i2++) {
      const key = needCastKeys[i2];
      props[key] = resolvePropValue$1(
        options,
        rawCurrentProps,
        key,
        castValues[key],
        instance,
        !hasOwn(castValues, key)
      );
    }
  }
  return hasAttrsChanged;
}
function normalizeInheritAttrsValue(instance, key, value) {
  return value;
}
function resolvePropValue$1(options, props, key, value, instance, isAbsent) {
  const result = _resolvePropValue(
    options,
    props,
    key,
    value,
    instance,
    isAbsent
  );
  return result;
}
function _resolvePropValue(options, props, key, value, instance, isAbsent) {
  const opt = options[key];
  if (opt != null) {
    const hasDefault = hasOwn(opt, "default");
    if (hasDefault && value === void 0) {
      const defaultValue = opt.default;
      if (opt.type !== Function && !opt.skipFactory && isFunction$1(defaultValue)) {
        const { propsDefaults } = instance;
        if (key in propsDefaults) {
          value = propsDefaults[key];
        } else {
          const reset = setCurrentInstance(instance);
          value = propsDefaults[key] = defaultValue.call(
            null,
            props
          );
          reset();
        }
      } else {
        value = defaultValue;
      }
    }
    if (opt[
      0
      /* shouldCast */
    ]) {
      if (isAbsent && !hasDefault) {
        value = false;
      } else if (opt[
        1
        /* shouldCastTrue */
      ] && (value === "" || value === hyphenate(key))) {
        value = true;
      }
    }
  }
  return value;
}
function normalizePropsOptions(comp, appContext, asMixin = false) {
  const cache = appContext.propsCache;
  const cached = cache.get(comp);
  if (cached) {
    return cached;
  }
  const raw = comp.props;
  const normalized = {};
  const needCastKeys = [];
  let hasExtends = false;
  if (!isFunction$1(comp)) {
    const extendProps = (raw2) => {
      hasExtends = true;
      const [props, keys2] = normalizePropsOptions(raw2, appContext, true);
      extend$1(normalized, props);
      if (keys2)
        needCastKeys.push(...keys2);
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendProps);
    }
    if (comp.extends) {
      extendProps(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendProps);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject$2(comp)) {
      cache.set(comp, EMPTY_ARR);
    }
    return EMPTY_ARR;
  }
  if (isArray$1(raw)) {
    for (let i2 = 0; i2 < raw.length; i2++) {
      if (!isString$1(raw[i2])) {
        warn$1(`props must be strings when using array syntax.`, raw[i2]);
      }
      const normalizedKey = camelize(raw[i2]);
      if (validatePropName(normalizedKey)) {
        normalized[normalizedKey] = EMPTY_OBJ;
      }
    }
  } else if (raw) {
    if (!isObject$2(raw)) {
      warn$1(`invalid props options`, raw);
    }
    for (const key in raw) {
      const normalizedKey = camelize(key);
      if (validatePropName(normalizedKey)) {
        const opt = raw[key];
        const prop = normalized[normalizedKey] = isArray$1(opt) || isFunction$1(opt) ? { type: opt } : extend$1({}, opt);
        if (prop) {
          const booleanIndex = getTypeIndex(Boolean, prop.type);
          const stringIndex = getTypeIndex(String, prop.type);
          prop[
            0
            /* shouldCast */
          ] = booleanIndex > -1;
          prop[
            1
            /* shouldCastTrue */
          ] = stringIndex < 0 || booleanIndex < stringIndex;
          if (booleanIndex > -1 || hasOwn(prop, "default")) {
            needCastKeys.push(normalizedKey);
          }
        }
      }
    }
  }
  const res2 = [normalized, needCastKeys];
  if (isObject$2(comp)) {
    cache.set(comp, res2);
  }
  return res2;
}
function validatePropName(key) {
  if (key[0] !== "$" && !isReservedProp(key)) {
    return true;
  } else {
    warn$1(`Invalid prop name: "${key}" is a reserved property.`);
  }
  return false;
}
function getType$1(ctor) {
  if (ctor === null) {
    return "null";
  }
  if (typeof ctor === "function") {
    return ctor.name || "";
  } else if (typeof ctor === "object") {
    const name = ctor.constructor && ctor.constructor.name;
    return name || "";
  }
  return "";
}
function isSameType(a2, b2) {
  return getType$1(a2) === getType$1(b2);
}
function getTypeIndex(type, expectedTypes) {
  if (isArray$1(expectedTypes)) {
    return expectedTypes.findIndex((t2) => isSameType(t2, type));
  } else if (isFunction$1(expectedTypes)) {
    return isSameType(expectedTypes, type) ? 0 : -1;
  }
  return -1;
}
function validateProps(rawProps, props, instance) {
  const resolvedValues = toRaw(props);
  const options = instance.propsOptions[0];
  for (const key in options) {
    let opt = options[key];
    if (opt == null)
      continue;
    validateProp$1(
      key,
      resolvedValues[key],
      opt,
      shallowReadonly(resolvedValues),
      !hasOwn(rawProps, key) && !hasOwn(rawProps, hyphenate(key))
    );
  }
}
function validateProp$1(name, value, prop, props, isAbsent) {
  const { type, required, validator, skipCheck } = prop;
  if (required && isAbsent) {
    warn$1('Missing required prop: "' + name + '"');
    return;
  }
  if (value == null && !required) {
    return;
  }
  if (type != null && type !== true && !skipCheck) {
    let isValid2 = false;
    const types = isArray$1(type) ? type : [type];
    const expectedTypes = [];
    for (let i2 = 0; i2 < types.length && !isValid2; i2++) {
      const { valid, expectedType } = assertType$1(value, types[i2]);
      expectedTypes.push(expectedType || "");
      isValid2 = valid;
    }
    if (!isValid2) {
      warn$1(getInvalidTypeMessage$1(name, value, expectedTypes));
      return;
    }
  }
  if (validator && !validator(value, props)) {
    warn$1('Invalid prop: custom validator check failed for prop "' + name + '".');
  }
}
const isSimpleType$1 = /* @__PURE__ */ makeMap(
  "String,Number,Boolean,Function,Symbol,BigInt"
);
function assertType$1(value, type) {
  let valid;
  const expectedType = getType$1(type);
  if (isSimpleType$1(expectedType)) {
    const t2 = typeof value;
    valid = t2 === expectedType.toLowerCase();
    if (!valid && t2 === "object") {
      valid = value instanceof type;
    }
  } else if (expectedType === "Object") {
    valid = isObject$2(value);
  } else if (expectedType === "Array") {
    valid = isArray$1(value);
  } else if (expectedType === "null") {
    valid = value === null;
  } else {
    valid = value instanceof type;
  }
  return {
    valid,
    expectedType
  };
}
function getInvalidTypeMessage$1(name, value, expectedTypes) {
  if (expectedTypes.length === 0) {
    return `Prop type [] for prop "${name}" won't match anything. Did you mean to use type Array instead?`;
  }
  let message = `Invalid prop: type check failed for prop "${name}". Expected ${expectedTypes.map(capitalize).join(" | ")}`;
  const expectedType = expectedTypes[0];
  const receivedType = toRawType(value);
  const expectedValue = styleValue$1(value, expectedType);
  const receivedValue = styleValue$1(value, receivedType);
  if (expectedTypes.length === 1 && isExplicable$1(expectedType) && !isBoolean$1(expectedType, receivedType)) {
    message += ` with value ${expectedValue}`;
  }
  message += `, got ${receivedType} `;
  if (isExplicable$1(receivedType)) {
    message += `with value ${receivedValue}.`;
  }
  return message;
}
function styleValue$1(value, type) {
  if (type === "String") {
    return `"${value}"`;
  } else if (type === "Number") {
    return `${Number(value)}`;
  } else {
    return `${value}`;
  }
}
function isExplicable$1(type) {
  const explicitTypes = ["string", "number", "boolean"];
  return explicitTypes.some((elem) => type.toLowerCase() === elem);
}
function isBoolean$1(...args) {
  return args.some((elem) => elem.toLowerCase() === "boolean");
}
let supported;
let perf;
function startMeasure(instance, type) {
  if (instance.appContext.config.performance && isSupported()) {
    perf.mark(`vue-${type}-${instance.uid}`);
  }
  {
    devtoolsPerfStart(instance, type, isSupported() ? perf.now() : Date.now());
  }
}
function endMeasure(instance, type) {
  if (instance.appContext.config.performance && isSupported()) {
    const startTag = `vue-${type}-${instance.uid}`;
    const endTag = startTag + `:end`;
    perf.mark(endTag);
    perf.measure(
      `<${formatComponentName(instance, instance.type)}> ${type}`,
      startTag,
      endTag
    );
    perf.clearMarks(startTag);
    perf.clearMarks(endTag);
  }
  {
    devtoolsPerfEnd(instance, type, isSupported() ? perf.now() : Date.now());
  }
}
function isSupported() {
  if (supported !== void 0) {
    return supported;
  }
  if (typeof window !== "undefined" && window.performance) {
    supported = true;
    perf = window.performance;
  } else {
    supported = false;
  }
  return supported;
}
const queuePostRenderEffect$1 = queuePostFlushCb;
const Fragment = Symbol.for("v-fgt");
const Text = Symbol.for("v-txt");
const Comment = Symbol.for("v-cmt");
const Static = Symbol.for("v-stc");
function isVNode(value) {
  return value ? value.__v_isVNode === true : false;
}
const InternalObjectKey = `__vInternal`;
function guardReactiveProps(props) {
  if (!props)
    return null;
  return isProxy(props) || InternalObjectKey in props ? extend$1({}, props) : props;
}
const emptyAppContext = createAppContext();
let uid = 0;
function createComponentInstance(vnode, parent, suspense) {
  const type = vnode.type;
  const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
  const instance = {
    uid: uid++,
    vnode,
    type,
    parent,
    appContext,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    scope: new EffectScope(
      true
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: parent ? parent.provides : Object.create(appContext.provides),
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: normalizePropsOptions(type, appContext),
    emitsOptions: normalizeEmitsOptions(type, appContext),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: EMPTY_OBJ,
    // inheritAttrs
    inheritAttrs: type.inheritAttrs,
    // state
    ctx: EMPTY_OBJ,
    data: EMPTY_OBJ,
    props: EMPTY_OBJ,
    attrs: EMPTY_OBJ,
    slots: EMPTY_OBJ,
    refs: EMPTY_OBJ,
    setupState: EMPTY_OBJ,
    setupContext: null,
    attrsProxy: null,
    slotsProxy: null,
    // suspense related
    suspense,
    suspenseId: suspense ? suspense.pendingId : 0,
    asyncDep: null,
    asyncResolved: false,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: false,
    isUnmounted: false,
    isDeactivated: false,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null,
    // fixed by xxxxxx 用于存储uni-app的元素缓存
    $uniElements: /* @__PURE__ */ new Map(),
    $templateUniElementRefs: [],
    $templateUniElementStyles: {},
    $eS: {},
    $eA: {}
  };
  {
    instance.ctx = createDevRenderContext(instance);
  }
  instance.root = parent ? parent.root : instance;
  instance.emit = emit.bind(null, instance);
  if (vnode.ce) {
    vnode.ce(instance);
  }
  return instance;
}
let currentInstance = null;
const getCurrentInstance = () => currentInstance || currentRenderingInstance;
let internalSetCurrentInstance;
let setInSSRSetupState;
{
  internalSetCurrentInstance = (i2) => {
    currentInstance = i2;
  };
  setInSSRSetupState = (v2) => {
    isInSSRComponentSetup = v2;
  };
}
const setCurrentInstance = (instance) => {
  const prev = currentInstance;
  internalSetCurrentInstance(instance);
  instance.scope.on();
  return () => {
    instance.scope.off();
    internalSetCurrentInstance(prev);
  };
};
const unsetCurrentInstance = () => {
  currentInstance && currentInstance.scope.off();
  internalSetCurrentInstance(null);
};
const isBuiltInTag = /* @__PURE__ */ makeMap("slot,component");
function validateComponentName(name, { isNativeTag }) {
  if (isBuiltInTag(name) || isNativeTag(name)) {
    warn$1(
      "Do not use built-in or reserved HTML elements as component id: " + name
    );
  }
}
function isStatefulComponent(instance) {
  return instance.vnode.shapeFlag & 4;
}
let isInSSRComponentSetup = false;
function setupComponent(instance, isSSR = false) {
  isSSR && setInSSRSetupState(isSSR);
  const {
    props
    /*, children*/
  } = instance.vnode;
  const isStateful = isStatefulComponent(instance);
  initProps$1(instance, props, isStateful, isSSR);
  const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
  isSSR && setInSSRSetupState(false);
  return setupResult;
}
function setupStatefulComponent(instance, isSSR) {
  const Component2 = instance.type;
  {
    if (Component2.name) {
      validateComponentName(Component2.name, instance.appContext.config);
    }
    if (Component2.components) {
      const names = Object.keys(Component2.components);
      for (let i2 = 0; i2 < names.length; i2++) {
        validateComponentName(names[i2], instance.appContext.config);
      }
    }
    if (Component2.directives) {
      const names = Object.keys(Component2.directives);
      for (let i2 = 0; i2 < names.length; i2++) {
        validateDirectiveName(names[i2]);
      }
    }
    if (Component2.compilerOptions && isRuntimeOnly()) {
      warn$1(
        `"compilerOptions" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.`
      );
    }
  }
  instance.accessCache = /* @__PURE__ */ Object.create(null);
  instance.proxy = markRaw(new Proxy(instance.ctx, PublicInstanceProxyHandlers));
  {
    exposePropsOnRenderContext(instance);
  }
  const { setup } = Component2;
  if (setup) {
    const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
    const reset = setCurrentInstance(instance);
    pauseTracking();
    const setupResult = callWithErrorHandling(
      setup,
      instance,
      0,
      [
        shallowReadonly(instance.props),
        setupContext
      ]
    );
    resetTracking();
    reset();
    if (isPromise$1(setupResult)) {
      setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
      {
        warn$1(
          `setup() returned a Promise, but the version of Vue you are using does not support it yet.`
        );
      }
    } else {
      handleSetupResult(instance, setupResult, isSSR);
    }
  } else {
    finishComponentSetup(instance, isSSR);
  }
}
function handleSetupResult(instance, setupResult, isSSR) {
  if (isFunction$1(setupResult)) {
    {
      instance.render = setupResult;
    }
  } else if (isObject$2(setupResult)) {
    if (isVNode(setupResult)) {
      warn$1(
        `setup() should not return VNodes directly - return a render function instead.`
      );
    }
    {
      instance.devtoolsRawSetupState = setupResult;
    }
    instance.setupState = proxyRefs(setupResult);
    {
      exposeSetupStateOnRenderContext(instance);
    }
  } else if (setupResult !== void 0) {
    warn$1(
      `setup() should return an object. Received: ${setupResult === null ? "null" : typeof setupResult}`
    );
  }
  finishComponentSetup(instance, isSSR);
}
let compile;
const isRuntimeOnly = () => !compile;
function finishComponentSetup(instance, isSSR, skipOptions) {
  const Component2 = instance.type;
  if (!instance.render) {
    instance.render = Component2.render || NOOP;
  }
  {
    const reset = setCurrentInstance(instance);
    pauseTracking();
    try {
      applyOptions$1(instance);
    } finally {
      resetTracking();
      reset();
    }
  }
  if (!Component2.render && instance.render === NOOP && !isSSR) {
    if (Component2.template) {
      warn$1(
        `Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias "vue" to "vue/dist/vue.esm-bundler.js".`
      );
    } else {
      warn$1(`Component is missing template or render function.`);
    }
  }
}
function getAttrsProxy(instance) {
  return instance.attrsProxy || (instance.attrsProxy = new Proxy(
    instance.attrs,
    {
      get(target, key) {
        track(instance, "get", "$attrs");
        return target[key];
      },
      set() {
        warn$1(`setupContext.attrs is readonly.`);
        return false;
      },
      deleteProperty() {
        warn$1(`setupContext.attrs is readonly.`);
        return false;
      }
    }
  ));
}
function getSlotsProxy(instance) {
  return instance.slotsProxy || (instance.slotsProxy = new Proxy(instance.slots, {
    get(target, key) {
      track(instance, "get", "$slots");
      return target[key];
    }
  }));
}
function createSetupContext(instance) {
  const expose = (exposed) => {
    {
      if (instance.exposed) {
        warn$1(`expose() should be called only once per setup().`);
      }
      if (exposed != null) {
        let exposedType = typeof exposed;
        if (exposedType === "object") {
          if (isArray$1(exposed)) {
            exposedType = "array";
          } else if (isRef(exposed)) {
            exposedType = "ref";
          }
        }
        if (exposedType !== "object") {
          warn$1(
            `expose() should be passed a plain object, received ${exposedType}.`
          );
        }
      }
    }
    instance.exposed = exposed || {};
  };
  {
    return Object.freeze({
      get attrs() {
        return getAttrsProxy(instance);
      },
      get slots() {
        return getSlotsProxy(instance);
      },
      get emit() {
        return (event, ...args) => instance.emit(event, ...args);
      },
      expose
    });
  }
}
function getExposeProxy(instance) {
  if (instance.exposed) {
    return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
      get(target, key) {
        if (key in target) {
          return target[key];
        }
        return instance.proxy[key];
      },
      has(target, key) {
        return key in target || key in publicPropertiesMap;
      }
    }));
  }
}
const classifyRE = /(?:^|[-_])(\w)/g;
const classify = (str) => str.replace(classifyRE, (c2) => c2.toUpperCase()).replace(/[-_]/g, "");
function getComponentName(Component2, includeInferred = true) {
  return isFunction$1(Component2) ? Component2.displayName || Component2.name : Component2.name || includeInferred && Component2.__name;
}
function formatComponentName(instance, Component2, isRoot = false) {
  let name = getComponentName(Component2);
  if (!name && Component2.__file) {
    const match = Component2.__file.match(/([^/\\]+)\.\w+$/);
    if (match) {
      name = match[1];
    }
  }
  if (!name && instance && instance.parent) {
    const inferFromRegistry = (registry) => {
      for (const key in registry) {
        if (registry[key] === Component2) {
          return key;
        }
      }
    };
    name = inferFromRegistry(
      instance.components || instance.parent.type.components
    ) || inferFromRegistry(instance.appContext.components);
  }
  return name ? classify(name) : isRoot ? `App` : `Anonymous`;
}
const computed = (getterOrOptions, debugOptions) => {
  const c2 = computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
  {
    const i2 = getCurrentInstance();
    if (i2 && i2.appContext.config.warnRecursiveComputed) {
      c2._warnRecursive = true;
    }
  }
  return c2;
};
const version = "3.4.21";
const warn$3 = warn$1;
function unwrapper(target) {
  return unref(target);
}
const ARRAYTYPE = "[object Array]";
const OBJECTTYPE = "[object Object]";
function diff$1(current, pre) {
  const result = {};
  syncKeys(current, pre);
  _diff(current, pre, "", result);
  return result;
}
function syncKeys(current, pre) {
  current = unwrapper(current);
  if (current === pre)
    return;
  const rootCurrentType = toTypeString(current);
  const rootPreType = toTypeString(pre);
  if (rootCurrentType == OBJECTTYPE && rootPreType == OBJECTTYPE) {
    for (let key in pre) {
      const currentValue = current[key];
      if (currentValue === void 0) {
        current[key] = null;
      } else {
        syncKeys(currentValue, pre[key]);
      }
    }
  } else if (rootCurrentType == ARRAYTYPE && rootPreType == ARRAYTYPE) {
    if (current.length >= pre.length) {
      pre.forEach((item, index2) => {
        syncKeys(current[index2], item);
      });
    }
  }
}
function _diff(current, pre, path, result) {
  current = unwrapper(current);
  if (current === pre)
    return;
  const rootCurrentType = toTypeString(current);
  const rootPreType = toTypeString(pre);
  if (rootCurrentType == OBJECTTYPE) {
    if (rootPreType != OBJECTTYPE || Object.keys(current).length < Object.keys(pre).length) {
      setResult(result, path, current);
    } else {
      for (let key in current) {
        const currentValue = unwrapper(current[key]);
        const preValue = pre[key];
        const currentType = toTypeString(currentValue);
        const preType = toTypeString(preValue);
        if (currentType != ARRAYTYPE && currentType != OBJECTTYPE) {
          if (currentValue != preValue) {
            setResult(
              result,
              (path == "" ? "" : path + ".") + key,
              currentValue
            );
          }
        } else if (currentType == ARRAYTYPE) {
          if (preType != ARRAYTYPE) {
            setResult(
              result,
              (path == "" ? "" : path + ".") + key,
              currentValue
            );
          } else {
            if (currentValue.length < preValue.length) {
              setResult(
                result,
                (path == "" ? "" : path + ".") + key,
                currentValue
              );
            } else {
              currentValue.forEach((item, index2) => {
                _diff(
                  item,
                  preValue[index2],
                  (path == "" ? "" : path + ".") + key + "[" + index2 + "]",
                  result
                );
              });
            }
          }
        } else if (currentType == OBJECTTYPE) {
          if (preType != OBJECTTYPE || Object.keys(currentValue).length < Object.keys(preValue).length) {
            setResult(
              result,
              (path == "" ? "" : path + ".") + key,
              currentValue
            );
          } else {
            for (let subKey in currentValue) {
              _diff(
                currentValue[subKey],
                preValue[subKey],
                (path == "" ? "" : path + ".") + key + "." + subKey,
                result
              );
            }
          }
        }
      }
    }
  } else if (rootCurrentType == ARRAYTYPE) {
    if (rootPreType != ARRAYTYPE) {
      setResult(result, path, current);
    } else {
      if (current.length < pre.length) {
        setResult(result, path, current);
      } else {
        current.forEach((item, index2) => {
          _diff(item, pre[index2], path + "[" + index2 + "]", result);
        });
      }
    }
  } else {
    setResult(result, path, current);
  }
}
function setResult(result, k, v2) {
  result[k] = v2;
}
function hasComponentEffect(instance) {
  return queue$1.includes(instance.update);
}
function flushCallbacks(instance) {
  const ctx = instance.ctx;
  const callbacks = ctx.__next_tick_callbacks;
  if (callbacks && callbacks.length) {
    const copies = callbacks.slice(0);
    callbacks.length = 0;
    for (let i2 = 0; i2 < copies.length; i2++) {
      copies[i2]();
    }
  }
}
function nextTick(instance, fn2) {
  const ctx = instance.ctx;
  if (!ctx.__next_tick_pending && !hasComponentEffect(instance)) {
    return nextTick$1(fn2 && fn2.bind(instance.proxy));
  }
  let _resolve;
  if (!ctx.__next_tick_callbacks) {
    ctx.__next_tick_callbacks = [];
  }
  ctx.__next_tick_callbacks.push(() => {
    if (fn2) {
      callWithErrorHandling(
        fn2.bind(instance.proxy),
        instance,
        14
      );
    } else if (_resolve) {
      _resolve(instance.proxy);
    }
  });
  return new Promise((resolve2) => {
    _resolve = resolve2;
  });
}
function clone$2(src, seen) {
  src = unwrapper(src);
  const type = typeof src;
  if (type === "object" && src !== null) {
    let copy = seen.get(src);
    if (typeof copy !== "undefined") {
      return copy;
    }
    if (isArray$1(src)) {
      const len = src.length;
      copy = new Array(len);
      seen.set(src, copy);
      for (let i2 = 0; i2 < len; i2++) {
        copy[i2] = clone$2(src[i2], seen);
      }
    } else {
      copy = {};
      seen.set(src, copy);
      for (const name in src) {
        if (hasOwn(src, name)) {
          copy[name] = clone$2(src[name], seen);
        }
      }
    }
    return copy;
  }
  if (type !== "symbol") {
    return src;
  }
}
function deepCopy$1(src) {
  return clone$2(src, typeof WeakMap !== "undefined" ? /* @__PURE__ */ new WeakMap() : /* @__PURE__ */ new Map());
}
function getMPInstanceData(instance, keys2) {
  const data = instance.data;
  const ret = /* @__PURE__ */ Object.create(null);
  keys2.forEach((key) => {
    ret[key] = data[key];
  });
  return ret;
}
function patch(instance, data, oldData) {
  if (!data) {
    return;
  }
  data = deepCopy$1(data);
  data.$eS = instance.$eS || {};
  data.$eA = instance.$eA || {};
  const ctx = instance.ctx;
  const mpType = ctx.mpType;
  if (mpType === "page" || mpType === "component") {
    data.r0 = 1;
    const mpInstance = ctx.$scope;
    const keys2 = Object.keys(data);
    const diffData = diff$1(data, oldData || getMPInstanceData(mpInstance, keys2));
    if (Object.keys(diffData).length) {
      ctx.__next_tick_pending = true;
      mpInstance.setData(diffData, () => {
        ctx.__next_tick_pending = false;
        flushCallbacks(instance);
      });
      flushPreFlushCbs();
    } else {
      flushCallbacks(instance);
    }
  }
}
function initAppConfig(appConfig) {
  appConfig.globalProperties.$nextTick = function $nextTick(fn2) {
    return nextTick(this.$, fn2);
  };
}
function onApplyOptions(options, instance, publicThis) {
  instance.appContext.config.globalProperties.$applyOptions(
    options,
    instance,
    publicThis
  );
  const computedOptions = options.computed;
  if (computedOptions) {
    const keys2 = Object.keys(computedOptions);
    if (keys2.length) {
      const ctx = instance.ctx;
      if (!ctx.$computedKeys) {
        ctx.$computedKeys = [];
      }
      ctx.$computedKeys.push(...keys2);
    }
  }
  delete instance.ctx.$onApplyOptions;
}
function setRef$1(instance, isUnmount = false) {
  const {
    setupState,
    $templateRefs,
    $templateUniElementRefs,
    ctx: { $scope, $mpPlatform }
  } = instance;
  if (!$scope || !$templateRefs && !$templateUniElementRefs) {
    return;
  }
  if (isUnmount) {
    if ($mpPlatform !== "mp-alipay") {
      $templateRefs && $templateRefs.forEach(
        (templateRef) => setTemplateRef(templateRef, null, setupState)
      );
    }
    $templateUniElementRefs && $templateUniElementRefs.forEach(
      (templateRef) => setTemplateRef(templateRef, null, setupState)
    );
    return;
  }
  const check = $mpPlatform === "mp-baidu" || $mpPlatform === "mp-toutiao";
  const doSetByRefs = (refs) => {
    if (refs.length === 0) {
      return [];
    }
    const mpComponents = (
      // 字节小程序 selectAllComponents 可能返回 null
      // https://github.com/dcloudio/uni-app/issues/3954
      ($scope.selectAllComponents(".r") || []).concat(
        $scope.selectAllComponents(".r-i-f") || []
      )
    );
    return refs.filter((templateRef) => {
      const refValue = findComponentPublicInstance(mpComponents, templateRef.i);
      if (check && refValue === null) {
        return true;
      }
      setTemplateRef(templateRef, refValue, setupState);
      return false;
    });
  };
  const doSet = () => {
    if ($templateRefs) {
      const refs = doSetByRefs($templateRefs);
      if (refs.length && instance.proxy && instance.proxy.$scope) {
        instance.proxy.$scope.setData({ r1: 1 }, () => {
          doSetByRefs(refs);
        });
      }
    }
  };
  if ($mpPlatform !== "mp-alipay") {
    if ($scope._$setRef) {
      $scope._$setRef(doSet);
    } else {
      nextTick(instance, doSet);
    }
  }
  if ($templateUniElementRefs && $templateUniElementRefs.length) {
    nextTick(instance, () => {
      $templateUniElementRefs.forEach((templateRef) => {
        if (isArray$1(templateRef.v)) {
          templateRef.v.forEach((v2) => {
            setTemplateRef(templateRef, v2, setupState);
          });
        } else {
          setTemplateRef(templateRef, templateRef.v, setupState);
        }
      });
    });
  }
}
function toSkip(value) {
  if (isObject$2(value)) {
    markRaw(value);
  }
  return value;
}
function findComponentPublicInstance(mpComponents, id) {
  const mpInstance = mpComponents.find(
    (com) => com && (com.properties || com.props).uI === id
  );
  if (mpInstance) {
    const vm = mpInstance.$vm;
    if (vm) {
      return getExposeProxy(vm.$) || vm;
    }
    return toSkip(mpInstance);
  }
  return null;
}
function setTemplateRef({ r: r2, f: f2 }, refValue, setupState) {
  if (isFunction$1(r2)) {
    r2(refValue, {});
  } else {
    const _isString = isString$1(r2);
    const _isRef = isRef(r2);
    if (_isString || _isRef) {
      if (f2) {
        if (!_isRef) {
          return;
        }
        if (!isArray$1(r2.value)) {
          r2.value = [];
        }
        const existing = r2.value;
        if (existing.indexOf(refValue) === -1) {
          existing.push(refValue);
          if (!refValue) {
            return;
          }
          if (refValue.$) {
            onBeforeUnmount(() => remove(existing, refValue), refValue.$);
          }
        }
      } else if (_isString) {
        if (hasOwn(setupState, r2)) {
          setupState[r2] = refValue;
        }
      } else if (isRef(r2)) {
        r2.value = refValue;
      } else {
        warnRef(r2);
      }
    } else {
      warnRef(r2);
    }
  }
}
function warnRef(ref2) {
  warn$3("Invalid template ref type:", ref2, `(${typeof ref2})`);
}
const queuePostRenderEffect = queuePostFlushCb;
function mountComponent(initialVNode, options) {
  const instance = initialVNode.component = createComponentInstance(initialVNode, options.parentComponent, null);
  instance.renderer = options.mpType ? options.mpType : "component";
  {
    instance.ctx.$onApplyOptions = onApplyOptions;
    instance.ctx.$children = [];
  }
  if (options.mpType === "app") {
    instance.render = NOOP;
  }
  if (options.onBeforeSetup) {
    options.onBeforeSetup(instance, options);
  }
  {
    pushWarningContext(initialVNode);
    startMeasure(instance, `mount`);
  }
  {
    startMeasure(instance, `init`);
  }
  setupComponent(instance);
  {
    endMeasure(instance, `init`);
  }
  {
    if (options.parentComponent && instance.proxy) {
      options.parentComponent.ctx.$children.push(getExposeProxy(instance) || instance.proxy);
    }
  }
  setupRenderEffect(instance);
  {
    popWarningContext();
    endMeasure(instance, `mount`);
  }
  return instance.proxy;
}
const getFunctionalFallthrough = (attrs) => {
  let res2;
  for (const key in attrs) {
    if (key === "class" || key === "style" || isOn(key)) {
      (res2 || (res2 = {}))[key] = attrs[key];
    }
  }
  return res2;
};
function clearTemplateRefs(templateRefs) {
  if (!templateRefs) {
    return [];
  }
  return templateRefs.filter((templateRef) => {
    const v2 = templateRef.v;
    if (v2 && typeof v2 === "object" && ["UNI-LOADING-ELEMENT", "UNI-CLOUD-DB-ELEMENT"].includes(v2.nodeName)) {
      return true;
    }
    return false;
  });
}
function renderComponentRoot(instance) {
  const {
    type: Component2,
    vnode,
    proxy,
    withProxy,
    props,
    propsOptions: [propsOptions],
    slots,
    attrs,
    emit: emit2,
    render,
    renderCache,
    data,
    setupState,
    ctx,
    uid: uid2,
    appContext: {
      app: {
        config: {
          globalProperties: { pruneComponentPropsCache: pruneComponentPropsCache2 }
        }
      }
    },
    inheritAttrs
  } = instance;
  instance.$uniElementIds = /* @__PURE__ */ new Map();
  instance.$templateRefs = clearTemplateRefs(
    instance.$templateRefs || []
  );
  instance.$templateUniElementRefs = clearTemplateRefs(
    instance.$templateUniElementRefs || []
  );
  instance.$templateUniElementStyles = {};
  instance.$ei = 0;
  pruneComponentPropsCache2(uid2);
  instance.__counter = instance.__counter === 0 ? 1 : 0;
  let result;
  const prev = setCurrentRenderingInstance(instance);
  try {
    if (vnode.shapeFlag & 4) {
      fallthroughAttrs(inheritAttrs, props, propsOptions, attrs);
      const proxyToUse = withProxy || proxy;
      result = render.call(
        proxyToUse,
        proxyToUse,
        renderCache,
        props,
        setupState,
        data,
        ctx
      );
    } else {
      fallthroughAttrs(
        inheritAttrs,
        props,
        propsOptions,
        Component2.props ? attrs : getFunctionalFallthrough(attrs)
      );
      const render2 = Component2;
      result = render2.length > 1 ? render2(props, { attrs, slots, emit: emit2 }) : render2(
        props,
        null
        /* we know it doesn't need it */
      );
    }
  } catch (err) {
    handleError(err, instance, 1);
    result = false;
  }
  setRef$1(instance);
  setCurrentRenderingInstance(prev);
  return result;
}
function fallthroughAttrs(inheritAttrs, props, propsOptions, fallthroughAttrs2) {
  if (props && fallthroughAttrs2 && inheritAttrs !== false) {
    const keys2 = Object.keys(fallthroughAttrs2).filter(
      (key) => key !== "class" && key !== "style"
    );
    if (!keys2.length) {
      return;
    }
    if (propsOptions && keys2.some(isModelListener)) {
      keys2.forEach((key) => {
        if (!isModelListener(key) || !(key.slice(9) in propsOptions)) {
          props[key] = fallthroughAttrs2[key];
        }
      });
    } else {
      keys2.forEach((key) => props[key] = fallthroughAttrs2[key]);
    }
  }
}
const updateComponentPreRender = (instance) => {
  pauseTracking();
  flushPreFlushCbs();
  resetTracking();
};
function componentUpdateScopedSlotsFn() {
  const scopedSlotsData = this.$scopedSlotsData;
  if (!scopedSlotsData || scopedSlotsData.length === 0) {
    return;
  }
  const mpInstance = this.ctx.$scope;
  const oldData = mpInstance.data;
  const diffData = /* @__PURE__ */ Object.create(null);
  scopedSlotsData.forEach(({ path, index: index2, data }) => {
    const oldScopedSlotData = getValueByDataPath(oldData, path);
    const diffPath = isString$1(index2) ? `${path}.${index2}` : `${path}[${index2}]`;
    if (typeof oldScopedSlotData === "undefined" || typeof oldScopedSlotData[index2] === "undefined") {
      diffData[diffPath] = data;
    } else {
      const diffScopedSlotData = diff$1(
        data,
        oldScopedSlotData[index2]
      );
      Object.keys(diffScopedSlotData).forEach((name) => {
        diffData[diffPath + "." + name] = diffScopedSlotData[name];
      });
    }
  });
  scopedSlotsData.length = 0;
  if (Object.keys(diffData).length) {
    mpInstance.setData(diffData);
  }
}
function toggleRecurse({ effect: effect2, update: update3 }, allowed) {
  effect2.allowRecurse = update3.allowRecurse = allowed;
}
function setupRenderEffect(instance) {
  const updateScopedSlots = componentUpdateScopedSlotsFn.bind(
    instance
  );
  instance.$updateScopedSlots = () => nextTick$1(() => queueJob(updateScopedSlots));
  const componentUpdateFn = () => {
    if (!instance.isMounted) {
      onBeforeUnmount(() => {
        setRef$1(instance, true);
      }, instance);
      {
        startMeasure(instance, `patch`);
      }
      patch(instance, renderComponentRoot(instance));
      {
        endMeasure(instance, `patch`);
      }
      {
        devtoolsComponentAdded(instance);
      }
    } else {
      const { next, bu, u: u2 } = instance;
      {
        pushWarningContext(next || instance.vnode);
      }
      toggleRecurse(instance, false);
      updateComponentPreRender();
      if (bu) {
        invokeArrayFns$1(bu);
      }
      toggleRecurse(instance, true);
      {
        startMeasure(instance, `patch`);
      }
      patch(instance, renderComponentRoot(instance));
      {
        endMeasure(instance, `patch`);
      }
      if (u2) {
        queuePostRenderEffect(u2);
      }
      {
        devtoolsComponentUpdated(instance);
      }
      {
        popWarningContext();
      }
    }
  };
  const effect2 = instance.effect = new ReactiveEffect(
    componentUpdateFn,
    NOOP,
    () => queueJob(update3),
    instance.scope
    // track it in component's effect scope
  );
  const update3 = instance.update = () => {
    if (effect2.dirty) {
      effect2.run();
    }
  };
  update3.id = instance.uid;
  toggleRecurse(instance, true);
  {
    effect2.onTrack = instance.rtc ? (e2) => invokeArrayFns$1(instance.rtc, e2) : void 0;
    effect2.onTrigger = instance.rtg ? (e2) => invokeArrayFns$1(instance.rtg, e2) : void 0;
    update3.ownerInstance = instance;
  }
  {
    update3();
  }
}
function unmountComponent(instance) {
  const { bum, scope, update: update3, um } = instance;
  if (bum) {
    invokeArrayFns$1(bum);
  }
  {
    const parentInstance = instance.parent;
    if (parentInstance) {
      const $children = parentInstance.ctx.$children;
      const target = getExposeProxy(instance) || instance.proxy;
      const index2 = $children.indexOf(target);
      if (index2 > -1) {
        $children.splice(index2, 1);
      }
    }
  }
  scope.stop();
  if (update3) {
    update3.active = false;
  }
  if (um) {
    queuePostRenderEffect(um);
  }
  queuePostRenderEffect(() => {
    instance.isUnmounted = true;
  });
  {
    devtoolsComponentRemoved(instance);
  }
}
const oldCreateApp = createAppAPI();
function getTarget() {
  if (typeof window !== "undefined") {
    return window;
  }
  if (typeof globalThis !== "undefined") {
    return globalThis;
  }
  if (typeof global !== "undefined") {
    return global;
  }
  if (typeof my !== "undefined") {
    return my;
  }
}
function createVueApp(rootComponent, rootProps = null) {
  const target = getTarget();
  target.__VUE__ = true;
  {
    setDevtoolsHook(target.__VUE_DEVTOOLS_GLOBAL_HOOK__, target);
  }
  const app = oldCreateApp(rootComponent, rootProps);
  const appContext = app._context;
  initAppConfig(appContext.config);
  const createVNode2 = (initialVNode) => {
    initialVNode.appContext = appContext;
    initialVNode.shapeFlag = 6;
    return initialVNode;
  };
  const createComponent2 = function createComponent22(initialVNode, options) {
    return mountComponent(createVNode2(initialVNode), options);
  };
  const destroyComponent = function destroyComponent2(component) {
    return component && unmountComponent(component.$);
  };
  app.mount = function mount() {
    rootComponent.render = NOOP;
    const instance = mountComponent(
      createVNode2({ type: rootComponent }),
      {
        mpType: "app",
        mpInstance: null,
        parentComponent: null,
        slots: [],
        props: null
      }
    );
    app._instance = instance.$;
    {
      devtoolsInitApp(app, version);
    }
    instance.$app = app;
    instance.$createComponent = createComponent2;
    instance.$destroyComponent = destroyComponent;
    appContext.$appInstance = instance;
    return instance;
  };
  app.unmount = function unmount() {
    warn$3(`Cannot unmount an app.`);
  };
  return app;
}
function injectLifecycleHook(name, hook, publicThis, instance) {
  if (isFunction$1(hook)) {
    injectHook(name, hook.bind(publicThis), instance);
  }
}
function initHooks$1(options, instance, publicThis) {
  const mpType = options.mpType || publicThis.$mpType;
  if (!mpType || mpType === "component" || // instance.renderer 标识页面是否作为组件渲染
  mpType === "page" && instance.renderer === "component") {
    return;
  }
  Object.keys(options).forEach((name) => {
    if (isUniLifecycleHook(name, options[name], false)) {
      const hooks2 = options[name];
      if (isArray$1(hooks2)) {
        hooks2.forEach((hook) => injectLifecycleHook(name, hook, publicThis, instance));
      } else {
        injectLifecycleHook(name, hooks2, publicThis, instance);
      }
    }
  });
}
function applyOptions$2(options, instance, publicThis) {
  initHooks$1(options, instance, publicThis);
}
function set$2(target, key, val) {
  return target[key] = val;
}
function $callMethod(method, ...args) {
  const fn2 = this[method];
  if (fn2) {
    return fn2(...args);
  }
  console.error(`method ${method} not found`);
  return null;
}
function createErrorHandler(app) {
  const userErrorHandler = app.config.errorHandler;
  return function errorHandler(err, instance, info) {
    if (userErrorHandler) {
      userErrorHandler(err, instance, info);
    }
    const appInstance = app._instance;
    if (!appInstance || !appInstance.proxy) {
      throw err;
    }
    if (appInstance[ON_ERROR]) {
      {
        appInstance.proxy.$callHook(ON_ERROR, err);
      }
    } else {
      logError(err, info, instance ? instance.$.vnode : null, false);
    }
  };
}
function mergeAsArray(to2, from2) {
  return to2 ? [...new Set([].concat(to2, from2))] : from2;
}
function initOptionMergeStrategies(optionMergeStrategies) {
  UniLifecycleHooks.forEach((name) => {
    optionMergeStrategies[name] = mergeAsArray;
  });
}
let realAtob;
const b64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
const b64re = /^(?:[A-Za-z\d+/]{4})*?(?:[A-Za-z\d+/]{2}(?:==)?|[A-Za-z\d+/]{3}=?)?$/;
if (typeof atob !== "function") {
  realAtob = function(str) {
    str = String(str).replace(/[\t\n\f\r ]+/g, "");
    if (!b64re.test(str)) {
      throw new Error("Failed to execute 'atob' on 'Window': The string to be decoded is not correctly encoded.");
    }
    str += "==".slice(2 - (str.length & 3));
    var bitmap;
    var result = "";
    var r1;
    var r2;
    var i2 = 0;
    for (; i2 < str.length; ) {
      bitmap = b64.indexOf(str.charAt(i2++)) << 18 | b64.indexOf(str.charAt(i2++)) << 12 | (r1 = b64.indexOf(str.charAt(i2++))) << 6 | (r2 = b64.indexOf(str.charAt(i2++)));
      result += r1 === 64 ? String.fromCharCode(bitmap >> 16 & 255) : r2 === 64 ? String.fromCharCode(bitmap >> 16 & 255, bitmap >> 8 & 255) : String.fromCharCode(bitmap >> 16 & 255, bitmap >> 8 & 255, bitmap & 255);
    }
    return result;
  };
} else {
  realAtob = atob;
}
function b64DecodeUnicode(str) {
  return decodeURIComponent(realAtob(str).split("").map(function(c2) {
    return "%" + ("00" + c2.charCodeAt(0).toString(16)).slice(-2);
  }).join(""));
}
function getCurrentUserInfo() {
  const token2 = index$1.getStorageSync("uni_id_token") || "";
  const tokenArr = token2.split(".");
  if (!token2 || tokenArr.length !== 3) {
    return {
      uid: null,
      role: [],
      permission: [],
      tokenExpired: 0
    };
  }
  let userInfo;
  try {
    userInfo = JSON.parse(b64DecodeUnicode(tokenArr[1]));
  } catch (error) {
    throw new Error("获取当前用户信息出错，详细错误信息为：" + error.message);
  }
  userInfo.tokenExpired = userInfo.exp * 1e3;
  delete userInfo.exp;
  delete userInfo.iat;
  return userInfo;
}
function uniIdMixin(globalProperties) {
  globalProperties.uniIDHasRole = function(roleId) {
    const { role } = getCurrentUserInfo();
    return role.indexOf(roleId) > -1;
  };
  globalProperties.uniIDHasPermission = function(permissionId) {
    const { permission } = getCurrentUserInfo();
    return this.uniIDHasRole("admin") || permission.indexOf(permissionId) > -1;
  };
  globalProperties.uniIDTokenValid = function() {
    const { tokenExpired } = getCurrentUserInfo();
    return tokenExpired > Date.now();
  };
}
function initApp(app) {
  const appConfig = app.config;
  appConfig.errorHandler = invokeCreateErrorHandler(app, createErrorHandler);
  initOptionMergeStrategies(appConfig.optionMergeStrategies);
  const globalProperties = appConfig.globalProperties;
  {
    uniIdMixin(globalProperties);
  }
  {
    globalProperties.$set = set$2;
    globalProperties.$applyOptions = applyOptions$2;
    globalProperties.$callMethod = $callMethod;
  }
  {
    index$1.invokeCreateVueAppHook(app);
  }
}
const propsCaches = /* @__PURE__ */ Object.create(null);
function renderProps(props) {
  const { uid: uid2, __counter } = getCurrentInstance();
  const propsId = (propsCaches[uid2] || (propsCaches[uid2] = [])).push(guardReactiveProps(props)) - 1;
  return uid2 + "," + propsId + "," + __counter;
}
function pruneComponentPropsCache(uid2) {
  delete propsCaches[uid2];
}
function findComponentPropsData(up) {
  if (!up) {
    return;
  }
  const [uid2, propsId] = up.split(",");
  if (!propsCaches[uid2]) {
    return;
  }
  return propsCaches[uid2][parseInt(propsId)];
}
var plugin = {
  install(app) {
    initApp(app);
    app.config.globalProperties.pruneComponentPropsCache = pruneComponentPropsCache;
    const oldMount = app.mount;
    app.mount = function mount(rootContainer) {
      const instance = oldMount.call(app, rootContainer);
      const createApp2 = getCreateApp();
      if (createApp2) {
        createApp2(instance);
      } else {
        if (typeof createMiniProgramApp !== "undefined") {
          createMiniProgramApp(instance);
        }
      }
      return instance;
    };
  }
};
function getCreateApp() {
  const method = "createApp";
  if (typeof global !== "undefined" && typeof global[method] !== "undefined") {
    return global[method];
  } else if (typeof my !== "undefined") {
    return my[method];
  }
}
function stringifyStyle(value) {
  if (isString$1(value)) {
    return value;
  }
  return stringify(normalizeStyle(value));
}
function stringify(styles) {
  let ret = "";
  if (!styles || isString$1(styles)) {
    return ret;
  }
  for (const key in styles) {
    ret += `${key.startsWith(`--`) ? key : hyphenate(key)}:${styles[key]};`;
  }
  return ret;
}
function vOn(value, key) {
  const instance = getCurrentInstance();
  const ctx = instance.ctx;
  const extraKey = typeof key !== "undefined" && (ctx.$mpPlatform === "mp-weixin" || ctx.$mpPlatform === "mp-qq" || ctx.$mpPlatform === "mp-xhs") && (isString$1(key) || typeof key === "number") ? "_" + key : "";
  const name = "e" + instance.$ei++ + extraKey;
  const mpInstance = ctx.$scope;
  if (!value) {
    delete mpInstance[name];
    return name;
  }
  const existingInvoker = mpInstance[name];
  if (existingInvoker) {
    existingInvoker.value = value;
  } else {
    mpInstance[name] = createInvoker(value, instance);
  }
  return name;
}
function createInvoker(initialValue, instance) {
  const invoker = (e2) => {
    patchMPEvent(e2);
    let args = [e2];
    if (instance && instance.ctx.$getTriggerEventDetail) {
      if (typeof e2.detail === "number") {
        e2.detail = instance.ctx.$getTriggerEventDetail(e2.detail);
      }
    }
    if (e2.detail && e2.detail.__args__) {
      args = e2.detail.__args__;
    }
    const eventValue = invoker.value;
    const invoke = () => callWithAsyncErrorHandling(patchStopImmediatePropagation(e2, eventValue), instance, 5, args);
    const eventTarget = e2.target;
    const eventSync = eventTarget ? eventTarget.dataset ? String(eventTarget.dataset.eventsync) === "true" : false : false;
    if (bubbles.includes(e2.type) && !eventSync) {
      setTimeout(invoke);
    } else {
      const res2 = invoke();
      if (e2.type === "input" && (isArray$1(res2) || isPromise$1(res2))) {
        return;
      }
      return res2;
    }
  };
  invoker.value = initialValue;
  return invoker;
}
const bubbles = [
  // touch事件暂不做延迟，否则在 Android 上会影响性能，比如一些拖拽跟手手势等
  // 'touchstart',
  // 'touchmove',
  // 'touchcancel',
  // 'touchend',
  "tap",
  "longpress",
  "longtap",
  "transitionend",
  "animationstart",
  "animationiteration",
  "animationend",
  "touchforcechange"
];
function patchMPEvent(event, instance) {
  if (event.type && event.target) {
    event.preventDefault = NOOP;
    event.stopPropagation = NOOP;
    event.stopImmediatePropagation = NOOP;
    if (!hasOwn(event, "detail")) {
      event.detail = {};
    }
    if (hasOwn(event, "markerId")) {
      event.detail = typeof event.detail === "object" ? event.detail : {};
      event.detail.markerId = event.markerId;
    }
    if (isPlainObject(event.detail) && hasOwn(event.detail, "checked") && !hasOwn(event.detail, "value")) {
      event.detail.value = event.detail.checked;
    }
    if (isPlainObject(event.detail)) {
      event.target = extend$1({}, event.target, event.detail);
    }
  }
}
function patchStopImmediatePropagation(e2, value) {
  if (isArray$1(value)) {
    const originalStop = e2.stopImmediatePropagation;
    e2.stopImmediatePropagation = () => {
      originalStop && originalStop.call(e2);
      e2._stopped = true;
    };
    return value.map((fn2) => (e3) => !e3._stopped && fn2(e3));
  } else {
    return value;
  }
}
function vFor(source, renderItem) {
  let ret;
  if (isArray$1(source) || isString$1(source)) {
    ret = new Array(source.length);
    for (let i2 = 0, l2 = source.length; i2 < l2; i2++) {
      ret[i2] = renderItem(source[i2], i2, i2);
    }
  } else if (typeof source === "number") {
    if (!Number.isInteger(source)) {
      warn$3(`The v-for range expect an integer value but got ${source}.`);
      return [];
    }
    ret = new Array(source);
    for (let i2 = 0; i2 < source; i2++) {
      ret[i2] = renderItem(i2 + 1, i2, i2);
    }
  } else if (isObject$2(source)) {
    if (source[Symbol.iterator]) {
      ret = Array.from(source, (item, i2) => renderItem(item, i2, i2));
    } else {
      const keys2 = Object.keys(source);
      ret = new Array(keys2.length);
      for (let i2 = 0, l2 = keys2.length; i2 < l2; i2++) {
        const key = keys2[i2];
        ret[i2] = renderItem(source[key], key, i2);
      }
    }
  } else {
    ret = [];
  }
  return ret;
}
function setRef(ref2, id, opts = {}) {
  const { $templateRefs } = getCurrentInstance();
  $templateRefs.push({ i: id, r: ref2, k: opts.k, f: opts.f });
}
const o$1 = (value, key) => vOn(value, key);
const f$1 = (source, renderItem) => vFor(source, renderItem);
const s$1 = (value) => stringifyStyle(value);
const e$1 = (target, ...sources) => extend$1(target, ...sources);
const n$1 = (value) => normalizeClass(value);
const t$1 = (val) => toDisplayString(val);
const p$1 = (props) => renderProps(props);
const sr$1 = (ref2, id, opts) => setRef(ref2, id, opts);
function createApp$1(rootComponent, rootProps = null) {
  rootComponent && (rootComponent.mpType = "app");
  return createVueApp(rootComponent, rootProps).use(plugin);
}
const createSSRApp = createApp$1;
function getLocaleLanguage$1() {
  var _a;
  let localeLanguage = "";
  {
    const appBaseInfo = ((_a = wx.getAppBaseInfo) === null || _a === void 0 ? void 0 : _a.call(wx)) || wx.getSystemInfoSync();
    const language = appBaseInfo && appBaseInfo.language ? appBaseInfo.language : LOCALE_EN;
    localeLanguage = normalizeLocale$1(language) || LOCALE_EN;
  }
  return localeLanguage;
}
function validateProtocolFail(name, msg) {
  console.warn(`${name}: ${msg}`);
}
function validateProtocol(name, data, protocol, onFail) {
  if (!onFail) {
    onFail = validateProtocolFail;
  }
  for (const key in protocol) {
    const errMsg = validateProp(key, data[key], protocol[key], !hasOwn(data, key));
    if (isString$1(errMsg)) {
      onFail(name, errMsg);
    }
  }
}
function validateProtocols(name, args, protocol, onFail) {
  if (!protocol) {
    return;
  }
  if (!isArray$1(protocol)) {
    return validateProtocol(name, args[0] || /* @__PURE__ */ Object.create(null), protocol, onFail);
  }
  const len = protocol.length;
  const argsLen = args.length;
  for (let i2 = 0; i2 < len; i2++) {
    const opts = protocol[i2];
    const data = /* @__PURE__ */ Object.create(null);
    if (argsLen > i2) {
      data[opts.name] = args[i2];
    }
    validateProtocol(name, data, { [opts.name]: opts }, onFail);
  }
}
function validateProp(name, value, prop, isAbsent) {
  if (!isPlainObject(prop)) {
    prop = { type: prop };
  }
  const { type, required, validator } = prop;
  if (required && isAbsent) {
    return 'Missing required args: "' + name + '"';
  }
  if (value == null && !required) {
    return;
  }
  if (type != null) {
    let isValid2 = false;
    const types = isArray$1(type) ? type : [type];
    const expectedTypes = [];
    for (let i2 = 0; i2 < types.length && !isValid2; i2++) {
      const { valid, expectedType } = assertType(value, types[i2]);
      expectedTypes.push(expectedType || "");
      isValid2 = valid;
    }
    if (!isValid2) {
      return getInvalidTypeMessage(name, value, expectedTypes);
    }
  }
  if (validator) {
    return validator(value);
  }
}
const isSimpleType = /* @__PURE__ */ makeMap("String,Number,Boolean,Function,Symbol");
function assertType(value, type) {
  let valid;
  const expectedType = getType(type);
  if (isSimpleType(expectedType)) {
    const t2 = typeof value;
    valid = t2 === expectedType.toLowerCase();
    if (!valid && t2 === "object") {
      valid = value instanceof type;
    }
  } else if (expectedType === "Object") {
    valid = isObject$2(value);
  } else if (expectedType === "Array") {
    valid = isArray$1(value);
  } else {
    {
      valid = value instanceof type;
    }
  }
  return {
    valid,
    expectedType
  };
}
function getInvalidTypeMessage(name, value, expectedTypes) {
  let message = `Invalid args: type check failed for args "${name}". Expected ${expectedTypes.map(capitalize).join(", ")}`;
  const expectedType = expectedTypes[0];
  const receivedType = toRawType(value);
  const expectedValue = styleValue(value, expectedType);
  const receivedValue = styleValue(value, receivedType);
  if (expectedTypes.length === 1 && isExplicable(expectedType) && !isBoolean(expectedType, receivedType)) {
    message += ` with value ${expectedValue}`;
  }
  message += `, got ${receivedType} `;
  if (isExplicable(receivedType)) {
    message += `with value ${receivedValue}.`;
  }
  return message;
}
function getType(ctor) {
  const match = ctor && ctor.toString().match(/^\s*function (\w+)/);
  return match ? match[1] : "";
}
function styleValue(value, type) {
  if (type === "String") {
    return `"${value}"`;
  } else if (type === "Number") {
    return `${Number(value)}`;
  } else {
    return `${value}`;
  }
}
function isExplicable(type) {
  const explicitTypes = ["string", "number", "boolean"];
  return explicitTypes.some((elem) => type.toLowerCase() === elem);
}
function isBoolean(...args) {
  return args.some((elem) => elem.toLowerCase() === "boolean");
}
function tryCatch(fn2) {
  return function() {
    try {
      return fn2.apply(fn2, arguments);
    } catch (e2) {
      console.error(e2);
    }
  };
}
let invokeCallbackId = 1;
const invokeCallbacks = {};
function addInvokeCallback(id, name, callback, keepAlive = false) {
  invokeCallbacks[id] = {
    name,
    keepAlive,
    callback
  };
  return id;
}
function invokeCallback(id, res2, extras) {
  if (typeof id === "number") {
    const opts = invokeCallbacks[id];
    if (opts) {
      if (!opts.keepAlive) {
        delete invokeCallbacks[id];
      }
      return opts.callback(res2, extras);
    }
  }
  return res2;
}
const API_SUCCESS = "success";
const API_FAIL = "fail";
const API_COMPLETE = "complete";
function getApiCallbacks(args) {
  const apiCallbacks = {};
  for (const name in args) {
    const fn2 = args[name];
    if (isFunction$1(fn2)) {
      apiCallbacks[name] = tryCatch(fn2);
      delete args[name];
    }
  }
  return apiCallbacks;
}
function normalizeErrMsg(errMsg, name) {
  if (!errMsg || errMsg.indexOf(":fail") === -1) {
    return name + ":ok";
  }
  return name + errMsg.substring(errMsg.indexOf(":fail"));
}
function createAsyncApiCallback(name, args = {}, { beforeAll, beforeSuccess } = {}) {
  if (!isPlainObject(args)) {
    args = {};
  }
  const { success, fail, complete } = getApiCallbacks(args);
  const hasSuccess = isFunction$1(success);
  const hasFail = isFunction$1(fail);
  const hasComplete = isFunction$1(complete);
  const callbackId = invokeCallbackId++;
  addInvokeCallback(callbackId, name, (res2) => {
    res2 = res2 || {};
    res2.errMsg = normalizeErrMsg(res2.errMsg, name);
    isFunction$1(beforeAll) && beforeAll(res2);
    if (res2.errMsg === name + ":ok") {
      isFunction$1(beforeSuccess) && beforeSuccess(res2, args);
      hasSuccess && success(res2);
    } else {
      hasFail && fail(res2);
    }
    hasComplete && complete(res2);
  });
  return callbackId;
}
const HOOK_SUCCESS = "success";
const HOOK_FAIL = "fail";
const HOOK_COMPLETE = "complete";
const globalInterceptors = {};
const scopedInterceptors = {};
function wrapperHook(hook, params) {
  return function(data) {
    return hook(data, params) || data;
  };
}
function queue(hooks2, data, params) {
  let promise = false;
  for (let i2 = 0; i2 < hooks2.length; i2++) {
    const hook = hooks2[i2];
    if (promise) {
      promise = Promise.resolve(wrapperHook(hook, params));
    } else {
      const res2 = hook(data, params);
      if (isPromise$1(res2)) {
        promise = Promise.resolve(res2);
      }
      if (res2 === false) {
        return {
          then() {
          },
          catch() {
          }
        };
      }
    }
  }
  return promise || {
    then(callback) {
      return callback(data);
    },
    catch() {
    }
  };
}
function wrapperOptions(interceptors2, options = {}) {
  [HOOK_SUCCESS, HOOK_FAIL, HOOK_COMPLETE].forEach((name) => {
    const hooks2 = interceptors2[name];
    if (!isArray$1(hooks2)) {
      return;
    }
    const oldCallback = options[name];
    options[name] = function callbackInterceptor(res2) {
      queue(hooks2, res2, options).then((res22) => {
        return isFunction$1(oldCallback) && oldCallback(res22) || res22;
      });
    };
  });
  return options;
}
function wrapperReturnValue(method, returnValue) {
  const returnValueHooks = [];
  if (isArray$1(globalInterceptors.returnValue)) {
    returnValueHooks.push(...globalInterceptors.returnValue);
  }
  const interceptor = scopedInterceptors[method];
  if (interceptor && isArray$1(interceptor.returnValue)) {
    returnValueHooks.push(...interceptor.returnValue);
  }
  returnValueHooks.forEach((hook) => {
    returnValue = hook(returnValue) || returnValue;
  });
  return returnValue;
}
function getApiInterceptorHooks(method) {
  const interceptor = /* @__PURE__ */ Object.create(null);
  Object.keys(globalInterceptors).forEach((hook) => {
    if (hook !== "returnValue") {
      interceptor[hook] = globalInterceptors[hook].slice();
    }
  });
  const scopedInterceptor = scopedInterceptors[method];
  if (scopedInterceptor) {
    Object.keys(scopedInterceptor).forEach((hook) => {
      if (hook !== "returnValue") {
        interceptor[hook] = (interceptor[hook] || []).concat(scopedInterceptor[hook]);
      }
    });
  }
  return interceptor;
}
function invokeApi(method, api, options, params) {
  const interceptor = getApiInterceptorHooks(method);
  if (interceptor && Object.keys(interceptor).length) {
    if (isArray$1(interceptor.invoke)) {
      const res2 = queue(interceptor.invoke, options);
      return res2.then((options2) => {
        return api(wrapperOptions(getApiInterceptorHooks(method), options2), ...params);
      });
    } else {
      return api(wrapperOptions(interceptor, options), ...params);
    }
  }
  return api(options, ...params);
}
function hasCallback(args) {
  if (isPlainObject(args) && [API_SUCCESS, API_FAIL, API_COMPLETE].find((cb) => isFunction$1(args[cb]))) {
    return true;
  }
  return false;
}
function handlePromise(promise) {
  return promise;
}
function promisify$1(name, fn2) {
  return (args = {}, ...rest) => {
    if (hasCallback(args)) {
      return wrapperReturnValue(name, invokeApi(name, fn2, extend$1({}, args), rest));
    }
    return wrapperReturnValue(name, handlePromise(new Promise((resolve2, reject) => {
      invokeApi(name, fn2, extend$1({}, args, { success: resolve2, fail: reject }), rest);
    })));
  };
}
function formatApiArgs(args, options) {
  args[0];
  {
    return;
  }
}
function invokeSuccess(id, name, res2) {
  const result = {
    errMsg: name + ":ok"
  };
  return invokeCallback(id, extend$1(res2 || {}, result));
}
function invokeFail(id, name, errMsg, errRes = {}) {
  const errMsgPrefix = name + ":fail";
  let apiErrMsg = "";
  if (!errMsg) {
    apiErrMsg = errMsgPrefix;
  } else if (errMsg.indexOf(errMsgPrefix) === 0) {
    apiErrMsg = errMsg;
  } else {
    apiErrMsg = errMsgPrefix + " " + errMsg;
  }
  {
    delete errRes.errCode;
  }
  let res2 = extend$1({ errMsg: apiErrMsg }, errRes);
  return invokeCallback(id, res2);
}
function beforeInvokeApi(name, args, protocol, options) {
  {
    validateProtocols(name, args, protocol);
  }
  const errMsg = formatApiArgs(args);
  if (errMsg) {
    return errMsg;
  }
}
function parseErrMsg(errMsg) {
  if (!errMsg || isString$1(errMsg)) {
    return errMsg;
  }
  if (errMsg.stack) {
    if (typeof globalThis === "undefined" || !globalThis.harmonyChannel) {
      console.error(errMsg.message + "\n" + errMsg.stack);
    }
    return errMsg.message;
  }
  return errMsg;
}
function wrapperTaskApi(name, fn2, protocol, options) {
  return (args) => {
    const id = createAsyncApiCallback(name, args, options);
    const errMsg = beforeInvokeApi(name, [args], protocol);
    if (errMsg) {
      return invokeFail(id, name, errMsg);
    }
    return fn2(args, {
      resolve: (res2) => invokeSuccess(id, name, res2),
      reject: (errMsg2, errRes) => invokeFail(id, name, parseErrMsg(errMsg2), errRes)
    });
  };
}
function wrapperSyncApi(name, fn2, protocol, options) {
  return (...args) => {
    const errMsg = beforeInvokeApi(name, args, protocol);
    if (errMsg) {
      throw new Error(errMsg);
    }
    return fn2.apply(null, args);
  };
}
function wrapperAsyncApi(name, fn2, protocol, options) {
  return wrapperTaskApi(name, fn2, protocol, options);
}
function defineSyncApi(name, fn2, protocol, options) {
  return wrapperSyncApi(name, fn2, protocol);
}
function defineAsyncApi(name, fn2, protocol, options) {
  return promisify$1(name, wrapperAsyncApi(name, fn2, protocol, options));
}
const API_UPX2PX = "upx2px";
const Upx2pxProtocol = [
  {
    name: "upx",
    type: [Number, String],
    required: true
  }
];
const EPS = 1e-4;
const BASE_DEVICE_WIDTH = 750;
let isIOS = false;
let deviceWidth = 0;
let deviceDPR = 0;
function checkDeviceWidth() {
  var _a, _b;
  let windowWidth, pixelRatio, platform;
  {
    const windowInfo = ((_a = wx.getWindowInfo) === null || _a === void 0 ? void 0 : _a.call(wx)) || wx.getSystemInfoSync();
    const deviceInfo = ((_b = wx.getDeviceInfo) === null || _b === void 0 ? void 0 : _b.call(wx)) || wx.getSystemInfoSync();
    windowWidth = windowInfo.windowWidth;
    pixelRatio = windowInfo.pixelRatio;
    platform = deviceInfo.platform;
  }
  deviceWidth = windowWidth;
  deviceDPR = pixelRatio;
  isIOS = platform === "ios";
}
const upx2px = defineSyncApi(API_UPX2PX, (number, newDeviceWidth) => {
  if (deviceWidth === 0) {
    checkDeviceWidth();
  }
  number = Number(number);
  if (number === 0) {
    return 0;
  }
  let width = newDeviceWidth || deviceWidth;
  let result = number / BASE_DEVICE_WIDTH * width;
  if (result < 0) {
    result = -result;
  }
  result = Math.floor(result + EPS);
  if (result === 0) {
    if (deviceDPR === 1 || !isIOS) {
      result = 1;
    } else {
      result = 0.5;
    }
  }
  return number < 0 ? -result : result;
}, Upx2pxProtocol);
function __f__(type, filename, ...args) {
  if (filename) {
    args.push(filename);
  }
  console[type].apply(console, args);
}
const API_ADD_INTERCEPTOR = "addInterceptor";
const API_REMOVE_INTERCEPTOR = "removeInterceptor";
const AddInterceptorProtocol = [
  {
    name: "method",
    type: [String, Object],
    required: true
  }
];
const RemoveInterceptorProtocol = AddInterceptorProtocol;
function mergeInterceptorHook(interceptors2, interceptor) {
  Object.keys(interceptor).forEach((hook) => {
    if (isFunction$1(interceptor[hook])) {
      interceptors2[hook] = mergeHook(interceptors2[hook], interceptor[hook]);
    }
  });
}
function removeInterceptorHook(interceptors2, interceptor) {
  if (!interceptors2 || !interceptor) {
    return;
  }
  Object.keys(interceptor).forEach((name) => {
    const hooks2 = interceptors2[name];
    const hook = interceptor[name];
    if (isArray$1(hooks2) && isFunction$1(hook)) {
      remove(hooks2, hook);
    }
  });
}
function mergeHook(parentVal, childVal) {
  const res2 = childVal ? parentVal ? parentVal.concat(childVal) : isArray$1(childVal) ? childVal : [childVal] : parentVal;
  return res2 ? dedupeHooks(res2) : res2;
}
function dedupeHooks(hooks2) {
  const res2 = [];
  for (let i2 = 0; i2 < hooks2.length; i2++) {
    if (res2.indexOf(hooks2[i2]) === -1) {
      res2.push(hooks2[i2]);
    }
  }
  return res2;
}
const addInterceptor = defineSyncApi(API_ADD_INTERCEPTOR, (method, interceptor) => {
  if (isString$1(method) && isPlainObject(interceptor)) {
    mergeInterceptorHook(scopedInterceptors[method] || (scopedInterceptors[method] = {}), interceptor);
  } else if (isPlainObject(method)) {
    mergeInterceptorHook(globalInterceptors, method);
  }
}, AddInterceptorProtocol);
const removeInterceptor = defineSyncApi(API_REMOVE_INTERCEPTOR, (method, interceptor) => {
  if (isString$1(method)) {
    if (isPlainObject(interceptor)) {
      removeInterceptorHook(scopedInterceptors[method], interceptor);
    } else {
      delete scopedInterceptors[method];
    }
  } else if (isPlainObject(method)) {
    removeInterceptorHook(globalInterceptors, method);
  }
}, RemoveInterceptorProtocol);
const interceptors = {};
const API_ON = "$on";
const OnProtocol = [
  {
    name: "event",
    type: String,
    required: true
  },
  {
    name: "callback",
    type: Function,
    required: true
  }
];
const API_ONCE = "$once";
const OnceProtocol = OnProtocol;
const API_OFF = "$off";
const OffProtocol = [
  {
    name: "event",
    type: [String, Array]
  },
  {
    name: "callback",
    type: [Function, Number]
  }
];
const API_EMIT = "$emit";
const EmitProtocol = [
  {
    name: "event",
    type: String,
    required: true
  }
];
class EventBus {
  constructor() {
    this.$emitter = new E$1$1();
  }
  on(name, callback) {
    return this.$emitter.on(name, callback);
  }
  once(name, callback) {
    return this.$emitter.once(name, callback);
  }
  off(name, callback) {
    if (!name) {
      this.$emitter.e = {};
      return;
    }
    this.$emitter.off(name, callback);
  }
  emit(name, ...args) {
    this.$emitter.emit(name, ...args);
  }
}
const eventBus = new EventBus();
const $on = defineSyncApi(API_ON, (name, callback) => {
  eventBus.on(name, callback);
  return () => eventBus.off(name, callback);
}, OnProtocol);
const $once = defineSyncApi(API_ONCE, (name, callback) => {
  eventBus.once(name, callback);
  return () => eventBus.off(name, callback);
}, OnceProtocol);
const $off = defineSyncApi(API_OFF, (name, callback) => {
  if (!isArray$1(name))
    name = name ? [name] : [];
  name.forEach((n2) => {
    eventBus.off(n2, callback);
  });
}, OffProtocol);
const $emit = defineSyncApi(API_EMIT, (name, ...args) => {
  eventBus.emit(name, ...args);
}, EmitProtocol);
let cid;
let cidErrMsg;
let enabled;
function normalizePushMessage(message) {
  try {
    return JSON.parse(message);
  } catch (e2) {
  }
  return message;
}
function invokePushCallback(args) {
  if (args.type === "enabled") {
    enabled = true;
  } else if (args.type === "clientId") {
    cid = args.cid;
    cidErrMsg = args.errMsg;
    invokeGetPushCidCallbacks(cid, args.errMsg);
  } else if (args.type === "pushMsg") {
    const message = {
      type: "receive",
      data: normalizePushMessage(args.message)
    };
    for (let i2 = 0; i2 < onPushMessageCallbacks.length; i2++) {
      const callback = onPushMessageCallbacks[i2];
      callback(message);
      if (message.stopped) {
        break;
      }
    }
  } else if (args.type === "click") {
    onPushMessageCallbacks.forEach((callback) => {
      callback({
        type: "click",
        data: normalizePushMessage(args.message)
      });
    });
  }
}
const getPushCidCallbacks = [];
function invokeGetPushCidCallbacks(cid2, errMsg) {
  getPushCidCallbacks.forEach((callback) => {
    callback(cid2, errMsg);
  });
  getPushCidCallbacks.length = 0;
}
const API_GET_PUSH_CLIENT_ID = "getPushClientId";
const getPushClientId = defineAsyncApi(API_GET_PUSH_CLIENT_ID, (_2, { resolve: resolve2, reject }) => {
  Promise.resolve().then(() => {
    if (typeof enabled === "undefined") {
      enabled = false;
      cid = "";
      cidErrMsg = "uniPush is not enabled";
    }
    getPushCidCallbacks.push((cid2, errMsg) => {
      if (cid2) {
        resolve2({ cid: cid2 });
      } else {
        reject(errMsg);
      }
    });
    if (typeof cid !== "undefined") {
      invokeGetPushCidCallbacks(cid, cidErrMsg);
    }
  });
});
const onPushMessageCallbacks = [];
const onPushMessage = (fn2) => {
  if (onPushMessageCallbacks.indexOf(fn2) === -1) {
    onPushMessageCallbacks.push(fn2);
  }
};
const offPushMessage = (fn2) => {
  if (!fn2) {
    onPushMessageCallbacks.length = 0;
  } else {
    const index2 = onPushMessageCallbacks.indexOf(fn2);
    if (index2 > -1) {
      onPushMessageCallbacks.splice(index2, 1);
    }
  }
};
const SYNC_API_RE = /^\$|__f__|getLocale|setLocale|sendNativeEvent|restoreGlobal|requireGlobal|getCurrentSubNVue|getMenuButtonBoundingClientRect|^report|interceptors|Interceptor$|getSubNVueById|requireNativePlugin|upx2px|rpx2px|hideKeyboard|canIUse|^create|Sync$|Manager$|base64ToArrayBuffer|arrayBufferToBase64|getDeviceInfo|getAppBaseInfo|getWindowInfo|getSystemSetting|getAppAuthorizeSetting/;
const CONTEXT_API_RE = /^create|Manager$/;
const CONTEXT_API_RE_EXC = ["createBLEConnection"];
const TASK_APIS = ["request", "downloadFile", "uploadFile", "connectSocket"];
const ASYNC_API = ["createBLEConnection"];
const CALLBACK_API_RE = /^on|^off/;
function isContextApi(name) {
  return CONTEXT_API_RE.test(name) && CONTEXT_API_RE_EXC.indexOf(name) === -1;
}
function isSyncApi(name) {
  return SYNC_API_RE.test(name) && ASYNC_API.indexOf(name) === -1;
}
function isCallbackApi(name) {
  return CALLBACK_API_RE.test(name) && name !== "onPush";
}
function isTaskApi(name) {
  return TASK_APIS.indexOf(name) !== -1;
}
function shouldPromise(name) {
  if (isContextApi(name) || isSyncApi(name) || isCallbackApi(name)) {
    return false;
  }
  return true;
}
if (!Promise.prototype.finally) {
  Promise.prototype.finally = function(onfinally) {
    const promise = this.constructor;
    return this.then((value) => promise.resolve(onfinally && onfinally()).then(() => value), (reason) => promise.resolve(onfinally && onfinally()).then(() => {
      throw reason;
    }));
  };
}
function promisify(name, api) {
  if (!shouldPromise(name)) {
    return api;
  }
  if (!isFunction$1(api)) {
    return api;
  }
  return function promiseApi(options = {}, ...rest) {
    if (isFunction$1(options.success) || isFunction$1(options.fail) || isFunction$1(options.complete)) {
      return wrapperReturnValue(name, invokeApi(name, api, extend$1({}, options), rest));
    }
    return wrapperReturnValue(name, handlePromise(new Promise((resolve2, reject) => {
      invokeApi(name, api, extend$1({}, options, {
        success: resolve2,
        fail: reject
      }), rest);
    })));
  };
}
const CALLBACKS = ["success", "fail", "cancel", "complete"];
function initWrapper(protocols2) {
  function processCallback(methodName, method, returnValue) {
    return function(res2) {
      return method(processReturnValue(methodName, res2, returnValue));
    };
  }
  function processArgs(methodName, fromArgs, argsOption = {}, returnValue = {}, keepFromArgs = false) {
    if (isPlainObject(fromArgs)) {
      const toArgs = keepFromArgs === true ? fromArgs : {};
      if (isFunction$1(argsOption)) {
        argsOption = argsOption(fromArgs, toArgs) || {};
      }
      for (const key in fromArgs) {
        if (hasOwn(argsOption, key)) {
          let keyOption = argsOption[key];
          if (isFunction$1(keyOption)) {
            keyOption = keyOption(fromArgs[key], fromArgs, toArgs);
          }
          if (!keyOption) {
            console.warn(`微信小程序 ${methodName} 暂不支持 ${key}`);
          } else if (isString$1(keyOption)) {
            toArgs[keyOption] = fromArgs[key];
          } else if (isPlainObject(keyOption)) {
            toArgs[keyOption.name ? keyOption.name : key] = keyOption.value;
          }
        } else if (CALLBACKS.indexOf(key) !== -1) {
          const callback = fromArgs[key];
          if (isFunction$1(callback)) {
            toArgs[key] = processCallback(methodName, callback, returnValue);
          }
        } else {
          if (!keepFromArgs && !hasOwn(toArgs, key)) {
            toArgs[key] = fromArgs[key];
          }
        }
      }
      return toArgs;
    } else if (isFunction$1(fromArgs)) {
      if (isFunction$1(argsOption)) {
        argsOption(fromArgs, {});
      }
      fromArgs = processCallback(methodName, fromArgs, returnValue);
    }
    return fromArgs;
  }
  function processReturnValue(methodName, res2, returnValue, keepReturnValue = false) {
    if (isFunction$1(protocols2.returnValue)) {
      res2 = protocols2.returnValue(methodName, res2);
    }
    const realKeepReturnValue = keepReturnValue || false;
    return processArgs(methodName, res2, returnValue, {}, realKeepReturnValue);
  }
  return function wrapper(methodName, method) {
    const hasProtocol = hasOwn(protocols2, methodName);
    if (!hasProtocol && typeof wx[methodName] !== "function") {
      return method;
    }
    const needWrapper = hasProtocol || isFunction$1(protocols2.returnValue) || isContextApi(methodName) || isTaskApi(methodName);
    const hasMethod = hasProtocol || isFunction$1(method);
    if (!hasProtocol && !method) {
      return function() {
        console.error(`微信小程序 暂不支持${methodName}`);
      };
    }
    if (!needWrapper || !hasMethod) {
      return method;
    }
    const protocol = protocols2[methodName];
    return function(arg1, arg2) {
      let options = protocol || {};
      if (isFunction$1(protocol)) {
        options = protocol(arg1);
      }
      arg1 = processArgs(methodName, arg1, options.args, options.returnValue);
      const args = [arg1];
      if (typeof arg2 !== "undefined") {
        args.push(arg2);
      }
      const returnValue = wx[options.name || methodName].apply(wx, args);
      if (isContextApi(methodName) || isTaskApi(methodName)) {
        if (returnValue && !returnValue.__v_skip) {
          returnValue.__v_skip = true;
        }
      }
      if (isSyncApi(methodName)) {
        return processReturnValue(methodName, returnValue, options.returnValue, isContextApi(methodName));
      }
      return returnValue;
    };
  };
}
const getLocale$1 = () => {
  const app = isFunction$1(getApp) && getApp({ allowDefault: true });
  if (app && app.$vm) {
    return app.$vm.$locale;
  }
  return getLocaleLanguage$1();
};
const setLocale = (locale2) => {
  const app = isFunction$1(getApp) && getApp();
  if (!app) {
    return false;
  }
  const oldLocale = app.$vm.$locale;
  if (oldLocale !== locale2) {
    app.$vm.$locale = locale2;
    onLocaleChangeCallbacks.forEach((fn2) => fn2({ locale: locale2 }));
    return true;
  }
  return false;
};
const onLocaleChangeCallbacks = [];
const onLocaleChange = (fn2) => {
  if (onLocaleChangeCallbacks.indexOf(fn2) === -1) {
    onLocaleChangeCallbacks.push(fn2);
  }
};
if (typeof global !== "undefined") {
  global.getLocale = getLocale$1;
}
const UUID_KEY = "__DC_STAT_UUID";
let deviceId;
function useDeviceId(global2 = wx) {
  return function addDeviceId(_2, toRes) {
    deviceId = deviceId || global2.getStorageSync(UUID_KEY);
    if (!deviceId) {
      deviceId = Date.now() + "" + Math.floor(Math.random() * 1e7);
      wx.setStorage({
        key: UUID_KEY,
        data: deviceId
      });
    }
    toRes.deviceId = deviceId;
  };
}
function addSafeAreaInsets(fromRes, toRes) {
  if (fromRes.safeArea) {
    const safeArea = fromRes.safeArea;
    toRes.safeAreaInsets = {
      top: safeArea.top,
      left: safeArea.left,
      right: fromRes.windowWidth - safeArea.right,
      bottom: fromRes.screenHeight - safeArea.bottom
    };
  }
}
function getOSInfo(system, platform) {
  let osName = "";
  let osVersion = "";
  if (platform && false) {
    osName = platform;
    osVersion = system;
    system = `${osName} ${osVersion}`;
  } else {
    {
      osName = platform;
    }
    osVersion = system.split(" ")[1] || "";
  }
  osName = osName.toLowerCase();
  switch (osName) {
    case "harmony":
    case "ohos":
    case "openharmonyos":
    case "openharmony":
      osName = "harmonyos";
      break;
    case "iphone os":
      osName = "ios";
      break;
    case "mac":
    case "darwin":
      osName = "macos";
      break;
    case "windows_nt":
      osName = "windows";
      break;
  }
  return {
    osName,
    osVersion,
    system
  };
}
function getPlatform(platform) {
  platform = platform.toLowerCase();
  {
    if (platform === "ohos") {
      platform = "harmonyos";
    }
  }
  return platform;
}
function populateParameters(fromRes, toRes) {
  const { brand = "", model = "", system = "", language = "", theme, version: version2, platform, fontSizeSetting, SDKVersion, pixelRatio, deviceOrientation } = fromRes;
  const { osName, osVersion, system: updatedSystem } = getOSInfo(system, platform);
  let hostVersion = version2;
  let deviceType = getGetDeviceType(fromRes, model);
  let deviceBrand = getDeviceBrand(brand);
  let _hostName = getHostName(fromRes);
  let _deviceOrientation = deviceOrientation;
  let _devicePixelRatio = pixelRatio;
  let _SDKVersion = SDKVersion;
  const hostLanguage = (language || "").replace(/_/g, "-");
  const parameters = {
    appId: "__UNI__9D1DD87",
    appName: "扫码点餐小程序用户端",
    appVersion: "1.0.0",
    appVersionCode: "100",
    appLanguage: getAppLanguage(hostLanguage),
    uniCompileVersion: "5.11",
    uniCompilerVersion: "5.11",
    uniRuntimeVersion: "5.11",
    uniPlatform: "mp-weixin",
    deviceBrand,
    deviceModel: model,
    deviceType,
    devicePixelRatio: _devicePixelRatio,
    deviceOrientation: _deviceOrientation,
    osName,
    osVersion,
    hostTheme: theme,
    hostVersion,
    hostLanguage,
    hostName: _hostName,
    hostSDKVersion: _SDKVersion,
    hostFontSizeSetting: fontSizeSetting,
    windowTop: 0,
    windowBottom: 0,
    platform: getPlatform(platform),
    system: updatedSystem,
    // TODO
    osLanguage: void 0,
    osTheme: void 0,
    ua: void 0,
    hostPackageName: void 0,
    browserName: void 0,
    browserVersion: void 0,
    isUniAppX: false
  };
  extend$1(toRes, parameters);
}
function getGetDeviceType(fromRes, model) {
  const platform = fromRes.platform || "";
  let deviceType = fromRes.deviceType || "phone";
  {
    const deviceTypeMaps = {
      ipad: "pad",
      windows: "pc",
      mac: "pc",
      linux: "pc",
      pc: "pc"
    };
    const deviceTypeMapsKeys = Object.keys(deviceTypeMaps);
    const _model = model.toLowerCase();
    for (let index2 = 0; index2 < deviceTypeMapsKeys.length; index2++) {
      const _m = deviceTypeMapsKeys[index2];
      if (_model.indexOf(_m) !== -1) {
        deviceType = deviceTypeMaps[_m];
        break;
      }
    }
  }
  {
    if (platform === "ohos_pc") {
      deviceType = "pc";
    }
  }
  return deviceType;
}
function getDeviceBrand(brand) {
  let deviceBrand = brand;
  if (deviceBrand) {
    deviceBrand = deviceBrand.toLowerCase();
  }
  return deviceBrand;
}
function getAppLanguage(defaultLanguage) {
  return getLocale$1 ? getLocale$1() : defaultLanguage;
}
function getHostName(fromRes) {
  const _platform = "WeChat";
  let _hostName = fromRes.hostName || _platform;
  {
    if (fromRes.environment) {
      _hostName = fromRes.environment;
    } else if (fromRes.host && fromRes.host.env) {
      _hostName = fromRes.host.env;
    }
  }
  return _hostName;
}
const getSystemInfo = {
  returnValue: (fromRes, toRes) => {
    addSafeAreaInsets(fromRes, toRes);
    useDeviceId()(fromRes, toRes);
    populateParameters(fromRes, toRes);
  }
};
const getSystemInfoSync = getSystemInfo;
const redirectTo = {};
const previewImage = {
  args(fromArgs, toArgs) {
    let currentIndex = parseInt(fromArgs.current);
    if (isNaN(currentIndex)) {
      return;
    }
    const urls = fromArgs.urls;
    if (!isArray$1(urls)) {
      return;
    }
    const len = urls.length;
    if (!len) {
      return;
    }
    if (currentIndex < 0) {
      currentIndex = 0;
    } else if (currentIndex >= len) {
      currentIndex = len - 1;
    }
    if (currentIndex > 0) {
      toArgs.current = urls[currentIndex];
      toArgs.urls = urls.filter((item, index2) => index2 < currentIndex ? item !== urls[currentIndex] : true);
    } else {
      toArgs.current = urls[0];
    }
    return {
      indicator: false,
      loop: false
    };
  }
};
const showActionSheet = {
  args(fromArgs, toArgs) {
    toArgs.alertText = fromArgs.title;
  }
};
const getDeviceInfo = {
  returnValue: (fromRes, toRes) => {
    const { brand, model, system = "", platform = "" } = fromRes;
    let deviceType = getGetDeviceType(fromRes, model);
    let deviceBrand = getDeviceBrand(brand);
    useDeviceId()(fromRes, toRes);
    const { osName, osVersion } = getOSInfo(system, platform);
    toRes = extend$1(toRes, {
      deviceType,
      deviceBrand,
      deviceModel: model,
      osName,
      osVersion,
      platform: getPlatform(platform)
    });
  }
};
const getAppBaseInfo = {
  returnValue: (fromRes, toRes) => {
    const { version: version2, language, SDKVersion, theme } = fromRes;
    let _hostName = getHostName(fromRes);
    let hostLanguage = (language || "").replace(/_/g, "-");
    const parameters = {
      appId: "__UNI__9D1DD87",
      appName: "扫码点餐小程序用户端",
      appVersion: "1.0.0",
      appVersionCode: "100",
      appLanguage: getAppLanguage(hostLanguage),
      hostVersion: version2,
      hostLanguage,
      hostName: _hostName,
      hostSDKVersion: SDKVersion,
      hostTheme: theme,
      isUniAppX: false,
      uniPlatform: "mp-weixin",
      uniCompileVersion: "5.11",
      uniCompilerVersion: "5.11",
      uniRuntimeVersion: "5.11"
    };
    extend$1(toRes, parameters);
  }
};
const getWindowInfo = {
  returnValue: (fromRes, toRes) => {
    addSafeAreaInsets(fromRes, toRes);
    toRes = extend$1(toRes, {
      windowTop: 0,
      windowBottom: 0
    });
  }
};
const getAppAuthorizeSetting = {
  returnValue: function(fromRes, toRes) {
    const { locationReducedAccuracy } = fromRes;
    toRes.locationAccuracy = "unsupported";
    if (locationReducedAccuracy === true) {
      toRes.locationAccuracy = "reduced";
    } else if (locationReducedAccuracy === false) {
      toRes.locationAccuracy = "full";
    }
  }
};
const onError = {
  args(fromArgs) {
    const app = getApp({ allowDefault: true }) || {};
    if (!app.$vm) {
      if (!wx.$onErrorHandlers) {
        wx.$onErrorHandlers = [];
      }
      wx.$onErrorHandlers.push(fromArgs);
    } else {
      injectHook(ON_ERROR, fromArgs, app.$vm.$);
    }
  }
};
const offError = {
  args(fromArgs) {
    const app = getApp({ allowDefault: true }) || {};
    if (!app.$vm) {
      if (!wx.$onErrorHandlers) {
        return;
      }
      const index2 = wx.$onErrorHandlers.findIndex((fn2) => fn2 === fromArgs);
      if (index2 !== -1) {
        wx.$onErrorHandlers.splice(index2, 1);
      }
    } else if (fromArgs.__weh) {
      const onErrors = app.$vm.$[ON_ERROR];
      if (onErrors) {
        const index2 = onErrors.indexOf(fromArgs.__weh);
        if (index2 > -1) {
          onErrors.splice(index2, 1);
        }
      }
    }
  }
};
const onSocketOpen = {
  args() {
    if (wx.__uni_console__) {
      if (wx.__uni_console_warned__) {
        return;
      }
      wx.__uni_console_warned__ = true;
      console.warn(`开发模式下小程序日志回显会使用 socket 连接，为了避免冲突，建议使用 SocketTask 的方式去管理 WebSocket 或手动关闭日志回显功能。[详情](https://uniapp.dcloud.net.cn/tutorial/run/mp-log.html)`);
    }
  }
};
const onSocketMessage = onSocketOpen;
const baseApis = {
  $on,
  $off,
  $once,
  $emit,
  upx2px,
  rpx2px: upx2px,
  interceptors,
  addInterceptor,
  removeInterceptor,
  onCreateVueApp,
  invokeCreateVueAppHook,
  getLocale: getLocale$1,
  setLocale,
  onLocaleChange,
  getPushClientId,
  onPushMessage,
  offPushMessage,
  invokePushCallback,
  __f__
};
function initUni(api, protocols2, platform = wx) {
  const wrapper = initWrapper(protocols2);
  const UniProxyHandlers = {
    get(target, key) {
      if (hasOwn(target, key)) {
        return target[key];
      }
      if (hasOwn(api, key)) {
        return promisify(key, api[key]);
      }
      if (hasOwn(baseApis, key)) {
        return promisify(key, baseApis[key]);
      }
      return promisify(key, wrapper(key, platform[key]));
    }
  };
  return new Proxy({}, UniProxyHandlers);
}
function initGetProvider(providers) {
  return function getProvider2({ service, success, fail, complete }) {
    let res2;
    if (providers[service]) {
      res2 = {
        errMsg: "getProvider:ok",
        service,
        provider: providers[service]
      };
      isFunction$1(success) && success(res2);
    } else {
      res2 = {
        errMsg: "getProvider:fail:服务[" + service + "]不存在"
      };
      isFunction$1(fail) && fail(res2);
    }
    isFunction$1(complete) && complete(res2);
  };
}
const objectKeys = [
  "qy",
  "env",
  "error",
  "version",
  "lanDebug",
  "cloud",
  "serviceMarket",
  "router",
  "worklet",
  "__webpack_require_UNI_MP_PLUGIN__"
];
const singlePageDisableKey = ["lanDebug", "router", "worklet"];
const launchOption = wx.getLaunchOptionsSync ? wx.getLaunchOptionsSync() : null;
function isWxKey(key) {
  if (launchOption && launchOption.scene === 1154 && singlePageDisableKey.includes(key)) {
    return false;
  }
  return objectKeys.indexOf(key) > -1 || typeof wx[key] === "function";
}
function initWx() {
  const newWx = {};
  for (const key in wx) {
    if (isWxKey(key)) {
      newWx[key] = wx[key];
    }
  }
  if (typeof globalThis !== "undefined" && typeof requireMiniProgram === "undefined") {
    globalThis.wx = newWx;
  }
  return newWx;
}
const mocks$1 = ["__route__", "__wxExparserNodeId__", "__wxWebviewId__"];
const getProvider = initGetProvider({
  oauth: ["weixin"],
  share: ["weixin"],
  payment: ["wxpay"],
  push: ["weixin"]
});
function initComponentMocks(component) {
  const res2 = /* @__PURE__ */ Object.create(null);
  mocks$1.forEach((name) => {
    res2[name] = component[name];
  });
  return res2;
}
function createSelectorQuery() {
  const query = wx$2.createSelectorQuery();
  const oldIn = query.in;
  query.in = function newIn(component) {
    if (component.$scope) {
      return oldIn.call(this, component.$scope);
    }
    return oldIn.call(this, initComponentMocks(component));
  };
  return query;
}
const wx$2 = initWx();
if (!wx$2.getAppBaseInfo || !wx$2.getAppBaseInfo()) {
  wx$2.getAppBaseInfo = wx$2.getSystemInfoSync;
}
if (!wx$2.getWindowInfo || !wx$2.getWindowInfo()) {
  wx$2.getWindowInfo = wx$2.getSystemInfoSync;
}
if (!wx$2.getDeviceInfo || !wx$2.getDeviceInfo()) {
  wx$2.getDeviceInfo = wx$2.getSystemInfoSync;
}
let baseInfo = wx$2.getAppBaseInfo && wx$2.getAppBaseInfo();
if (!baseInfo) {
  baseInfo = wx$2.getSystemInfoSync();
}
const host = baseInfo ? baseInfo.host : null;
const shareVideoMessage = host && host.env === "SAAASDK" ? wx$2.miniapp.shareVideoMessage : wx$2.shareVideoMessage;
var shims = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  createSelectorQuery,
  getProvider,
  shareVideoMessage
});
const compressImage = {
  args(fromArgs, toArgs) {
    if (fromArgs.compressedHeight && !toArgs.compressHeight) {
      toArgs.compressHeight = fromArgs.compressedHeight;
    }
    if (fromArgs.compressedWidth && !toArgs.compressWidth) {
      toArgs.compressWidth = fromArgs.compressedWidth;
    }
  }
};
var protocols = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  compressImage,
  getAppAuthorizeSetting,
  getAppBaseInfo,
  getDeviceInfo,
  getSystemInfo,
  getSystemInfoSync,
  getWindowInfo,
  offError,
  onError,
  onSocketMessage,
  onSocketOpen,
  previewImage,
  redirectTo,
  showActionSheet
});
const wx$1 = initWx();
var index$1 = initUni(shims, protocols, wx$1);
function currentPageCaptureScreenshot(fullPage, callback) {
  var _a;
  const pages2 = getCurrentPages();
  const currentPage = pages2[pages2.length - 1];
  (_a = currentPage.vm) === null || _a === void 0 ? void 0 : _a.$viewToTempFilePath({
    wholeContent: fullPage,
    overwrite: true,
    success: (res2) => {
      const fileManager = index$1.getFileSystemManager();
      fileManager.readFile({
        encoding: "base64",
        filePath: res2.tempFilePath,
        success(readFileRes) {
          callback(readFileRes.data, "");
        },
        fail(err) {
          callback("", `captureScreenshot fail: ${JSON.stringify(err)}`);
        }
      });
    },
    fail: (err) => {
      callback("", `captureScreenshot fail: ${JSON.stringify(err)}`);
    }
  });
}
function initRuntimeSocket(hosts, port, id) {
  if (hosts == "" || port == "" || id == "")
    return Promise.resolve(null);
  return hosts.split(",").reduce((promise, host2) => {
    return promise.then((socket) => {
      if (socket != null)
        return Promise.resolve(socket);
      return tryConnectSocket(host2, port, id);
    });
  }, Promise.resolve(null));
}
const SOCKET_TIMEOUT = 500;
function tryConnectSocket(host2, port, id) {
  return new Promise((resolve2, reject) => {
    const socket = index$1.connectSocket({
      url: `ws://${host2}:${port}/${id}`,
      multiple: true,
      // 支付宝小程序 是否开启多实例
      fail() {
        resolve2(null);
      }
    });
    const timer = setTimeout(() => {
      socket.close({
        code: 1006,
        reason: "connect timeout"
      });
      resolve2(null);
    }, SOCKET_TIMEOUT);
    socket.onOpen((e2) => {
      clearTimeout(timer);
      resolve2(socket);
    });
    socket.onClose((e2) => {
      clearTimeout(timer);
      resolve2(null);
    });
    socket.onError((e2) => {
      clearTimeout(timer);
      resolve2(null);
    });
    socket.onMessage((result) => {
      const message = JSON.parse(result.data);
      if (message["type"] == "screencap") {
        const id2 = message["id"];
        currentPageCaptureScreenshot(message.fullPage, (base64, error) => {
          socket.send({
            data: JSON.stringify({
              id: id2,
              base64,
              error
            })
          });
        });
      }
      resolve2(null);
    });
  });
}
const CONSOLE_TYPES = ["log", "warn", "error", "info", "debug"];
const originalConsole = /* @__PURE__ */ CONSOLE_TYPES.reduce((methods, type) => {
  methods[type] = console[type].bind(console);
  return methods;
}, {});
let sendError = null;
const errorQueue = /* @__PURE__ */ new Set();
const errorExtra = {};
function sendErrorMessages(errors) {
  if (sendError == null) {
    errors.forEach((error) => {
      errorQueue.add(error);
    });
    return;
  }
  const data = errors.map((err) => {
    if (typeof err === "string") {
      return err;
    }
    const isPromiseRejection = err && "promise" in err && "reason" in err;
    const prefix = isPromiseRejection ? "UnhandledPromiseRejection: " : "";
    if (isPromiseRejection) {
      err = err.reason;
    }
    if (err instanceof Error && err.stack) {
      if (err.message && !err.stack.includes(err.message)) {
        return `${prefix}${err.message}
${err.stack}`;
      }
      return `${prefix}${err.stack}`;
    }
    if (typeof err === "object" && err !== null) {
      try {
        return prefix + JSON.stringify(err);
      } catch (err2) {
        return prefix + String(err2);
      }
    }
    return prefix + String(err);
  }).filter(Boolean);
  if (data.length > 0) {
    sendError(JSON.stringify(Object.assign({
      type: "error",
      data
    }, errorExtra)));
  }
}
function setSendError(value, extra = {}) {
  sendError = value;
  Object.assign(errorExtra, extra);
  if (value != null && errorQueue.size > 0) {
    const errors = Array.from(errorQueue);
    errorQueue.clear();
    sendErrorMessages(errors);
  }
}
function initOnError() {
  function onError2(error) {
    try {
      if (typeof PromiseRejectionEvent !== "undefined" && error instanceof PromiseRejectionEvent && error.reason instanceof Error && error.reason.message && error.reason.message.includes(`Cannot create property 'errMsg' on string 'taskId`)) {
        return;
      }
      if (true) {
        originalConsole.error(error);
      }
      sendErrorMessages([error]);
    } catch (err) {
      originalConsole.error(err);
    }
  }
  if (typeof index$1 !== "undefined") {
    if (typeof index$1.onError === "function") {
      index$1.onError(onError2);
    }
    if (typeof index$1.onUnhandledRejection === "function") {
      index$1.onUnhandledRejection(onError2);
    }
  }
  return function offError2() {
    if (typeof index$1 !== "undefined") {
      if (typeof index$1.offError === "function") {
        index$1.offError(onError2);
      }
      if (typeof index$1.offUnhandledRejection === "function") {
        index$1.offUnhandledRejection(onError2);
      }
    }
  };
}
function formatMessage(type, args) {
  try {
    return {
      type,
      args: formatArgs(args)
    };
  } catch (e2) {
  }
  return {
    type,
    args: []
  };
}
function formatArgs(args) {
  return args.map((arg) => formatArg(arg));
}
function formatArg(arg, depth = 0) {
  if (depth >= 7) {
    return {
      type: "object",
      value: "[Maximum depth reached]"
    };
  }
  const type = typeof arg;
  switch (type) {
    case "string":
      return formatString(arg);
    case "number":
      return formatNumber(arg);
    case "boolean":
      return formatBoolean(arg);
    case "object":
      try {
        return formatObject(arg, depth);
      } catch (e2) {
        return {
          type: "object",
          value: {
            properties: []
          }
        };
      }
    case "undefined":
      return formatUndefined();
    case "function":
      return formatFunction(arg);
    case "symbol": {
      return formatSymbol(arg);
    }
    case "bigint":
      return formatBigInt(arg);
  }
}
function formatFunction(value) {
  return {
    type: "function",
    value: `function ${value.name}() {}`
  };
}
function formatUndefined() {
  return {
    type: "undefined"
  };
}
function formatBoolean(value) {
  return {
    type: "boolean",
    value: String(value)
  };
}
function formatNumber(value) {
  return {
    type: "number",
    value: String(value)
  };
}
function formatBigInt(value) {
  return {
    type: "bigint",
    value: String(value)
  };
}
function formatString(value) {
  return {
    type: "string",
    value
  };
}
function formatSymbol(value) {
  return {
    type: "symbol",
    value: value.description
  };
}
function formatObject(value, depth) {
  if (value === null) {
    return {
      type: "null"
    };
  }
  {
    if (isComponentPublicInstance(value)) {
      return formatComponentPublicInstance(value, depth);
    }
    if (isComponentInternalInstance(value)) {
      return formatComponentInternalInstance(value, depth);
    }
    if (isUniElement(value)) {
      return formatUniElement(value, depth);
    }
    if (isCSSStyleDeclaration(value)) {
      return formatCSSStyleDeclaration(value, depth);
    }
  }
  if (Array.isArray(value)) {
    return {
      type: "object",
      subType: "array",
      value: {
        properties: value.map((v2, i2) => formatArrayElement(v2, i2, depth + 1))
      }
    };
  }
  if (value instanceof Set) {
    return {
      type: "object",
      subType: "set",
      className: "Set",
      description: `Set(${value.size})`,
      value: {
        entries: Array.from(value).map((v2) => formatSetEntry(v2, depth + 1))
      }
    };
  }
  if (value instanceof Map) {
    return {
      type: "object",
      subType: "map",
      className: "Map",
      description: `Map(${value.size})`,
      value: {
        entries: Array.from(value.entries()).map((v2) => formatMapEntry(v2, depth + 1))
      }
    };
  }
  if (value instanceof Promise) {
    return {
      type: "object",
      subType: "promise",
      value: {
        properties: []
      }
    };
  }
  if (value instanceof RegExp) {
    return {
      type: "object",
      subType: "regexp",
      value: String(value),
      className: "Regexp"
    };
  }
  if (value instanceof Date) {
    return {
      type: "object",
      subType: "date",
      value: String(value),
      className: "Date"
    };
  }
  if (value instanceof Error) {
    return {
      type: "object",
      subType: "error",
      value: value.message || String(value),
      className: value.name || "Error"
    };
  }
  let className = void 0;
  {
    const constructor = value.constructor;
    if (constructor) {
      if (constructor.get$UTSMetadata$) {
        className = constructor.get$UTSMetadata$().name;
      }
    }
  }
  let entries = Object.entries(value);
  if (isHarmonyBuilderParams(value)) {
    entries = entries.filter(([key]) => key !== "modifier" && key !== "nodeContent");
  }
  return {
    type: "object",
    className,
    value: {
      properties: entries.map((entry) => formatObjectProperty(entry[0], entry[1], depth + 1))
    }
  };
}
function isHarmonyBuilderParams(value) {
  return value.modifier && value.modifier._attribute && value.nodeContent;
}
function isComponentPublicInstance(value) {
  return value.$ && isComponentInternalInstance(value.$);
}
function isComponentInternalInstance(value) {
  return value.type && value.uid != null && value.appContext;
}
function formatComponentPublicInstance(value, depth) {
  return {
    type: "object",
    className: "ComponentPublicInstance",
    value: {
      properties: Object.entries(value.$.type).map(([name, value2]) => formatObjectProperty(name, value2, depth + 1))
    }
  };
}
function formatComponentInternalInstance(value, depth) {
  return {
    type: "object",
    className: "ComponentInternalInstance",
    value: {
      properties: Object.entries(value.type).map(([name, value2]) => formatObjectProperty(name, value2, depth + 1))
    }
  };
}
function isUniElement(value) {
  return value.style && value.tagName != null && value.nodeName != null;
}
function formatUniElement(value, depth) {
  return {
    type: "object",
    // 非 x 没有 UniElement 的概念
    // className: 'UniElement',
    value: {
      properties: Object.entries(value).filter(([name]) => [
        "id",
        "tagName",
        "nodeName",
        "dataset",
        "offsetTop",
        "offsetLeft",
        "style"
      ].includes(name)).map(([name, value2]) => formatObjectProperty(name, value2, depth + 1))
    }
  };
}
function isCSSStyleDeclaration(value) {
  return typeof value.getPropertyValue === "function" && typeof value.setProperty === "function" && value.$styles;
}
function formatCSSStyleDeclaration(style, depth) {
  return {
    type: "object",
    value: {
      properties: Object.entries(style.$styles).map(([name, value]) => formatObjectProperty(name, value, depth + 1))
    }
  };
}
function formatObjectProperty(name, value, depth) {
  const result = formatArg(value, depth);
  result.name = name;
  return result;
}
function formatArrayElement(value, index2, depth) {
  const result = formatArg(value, depth);
  result.name = `${index2}`;
  return result;
}
function formatSetEntry(value, depth) {
  return {
    value: formatArg(value, depth)
  };
}
function formatMapEntry(value, depth) {
  return {
    key: formatArg(value[0], depth),
    value: formatArg(value[1], depth)
  };
}
let sendConsole = null;
const messageQueue = [];
const messageExtra = {};
const EXCEPTION_BEGIN_MARK = "---BEGIN:EXCEPTION---";
const EXCEPTION_END_MARK = "---END:EXCEPTION---";
function sendConsoleMessages(messages) {
  if (sendConsole == null) {
    messageQueue.push(...messages);
    return;
  }
  sendConsole(JSON.stringify(Object.assign({
    type: "console",
    data: messages
  }, messageExtra)));
}
function setSendConsole(value, extra = {}) {
  sendConsole = value;
  Object.assign(messageExtra, extra);
  if (value != null && messageQueue.length > 0) {
    const messages = messageQueue.slice();
    messageQueue.length = 0;
    sendConsoleMessages(messages);
  }
}
const atFileRegex = /^\s*at\s+[\w/./-]+:\d+$/;
function rewriteConsole() {
  function wrapConsole(type) {
    return function(...args) {
      {
        const originalArgs = [...args];
        if (originalArgs.length) {
          const maybeAtFile = originalArgs[originalArgs.length - 1];
          if (typeof maybeAtFile === "string" && atFileRegex.test(maybeAtFile)) {
            originalArgs.pop();
          }
        }
        originalConsole[type](...originalArgs);
      }
      if (type === "error" && args.length === 1) {
        const arg = args[0];
        if (typeof arg === "string" && arg.startsWith(EXCEPTION_BEGIN_MARK)) {
          const startIndex = EXCEPTION_BEGIN_MARK.length;
          const endIndex = arg.length - EXCEPTION_END_MARK.length;
          sendErrorMessages([arg.slice(startIndex, endIndex)]);
          return;
        } else if (arg instanceof Error) {
          sendErrorMessages([arg]);
          return;
        }
      }
      sendConsoleMessages([formatMessage(type, args)]);
    };
  }
  if (isConsoleWritable()) {
    CONSOLE_TYPES.forEach((type) => {
      console[type] = wrapConsole(type);
    });
    return function restoreConsole() {
      CONSOLE_TYPES.forEach((type) => {
        console[type] = originalConsole[type];
      });
    };
  } else {
    {
      if (typeof index$1 !== "undefined" && index$1.__f__) {
        const oldLog = index$1.__f__;
        if (oldLog) {
          index$1.__f__ = function(...args) {
            const [type, filename, ...rest] = args;
            oldLog(type, "", ...rest);
            sendConsoleMessages([formatMessage(type, [...rest, filename])]);
          };
          return function restoreConsole() {
            index$1.__f__ = oldLog;
          };
        }
      }
    }
  }
  return function restoreConsole() {
  };
}
function isConsoleWritable() {
  const value = console.log;
  const sym = Symbol();
  try {
    console.log = sym;
  } catch (ex) {
    return false;
  }
  const isWritable = console.log === sym;
  console.log = value;
  return isWritable;
}
function initRuntimeSocketService() {
  const hosts = "192.168.137.1,192.168.225.1,192.168.182.1,192.168.171.203,127.0.0.1";
  const port = "8090";
  const id = "mp-weixin_JYXY9z";
  const lazy = typeof swan !== "undefined";
  let restoreError = lazy ? () => {
  } : initOnError();
  let restoreConsole = lazy ? () => {
  } : rewriteConsole();
  return Promise.resolve().then(() => {
    if (lazy) {
      restoreError = initOnError();
      restoreConsole = rewriteConsole();
    }
    return initRuntimeSocket(hosts, port, id).then((socket) => {
      if (!socket) {
        restoreError();
        restoreConsole();
        originalConsole.error(wrapError("开发模式下日志通道建立 socket 连接失败。"));
        {
          originalConsole.error(wrapError("小程序平台，请勾选不校验合法域名配置。"));
        }
        originalConsole.error(wrapError("如果是运行到真机，请确认手机与电脑处于同一网络。"));
        return false;
      }
      {
        initMiniProgramGlobalFlag();
      }
      socket.onClose(() => {
        {
          originalConsole.error(wrapError("开发模式下日志通道 socket 连接关闭，请在 HBuilderX 中重新运行。"));
        }
        restoreError();
        restoreConsole();
      });
      setSendConsole((data) => {
        socket.send({
          data
        });
      });
      setSendError((data) => {
        socket.send({
          data
        });
      });
      return true;
    });
  });
}
const ERROR_CHAR = "‌";
function wrapError(error) {
  return `${ERROR_CHAR}${error}${ERROR_CHAR}`;
}
function initMiniProgramGlobalFlag() {
  if (typeof wx$1 !== "undefined") {
    wx$1.__uni_console__ = true;
  } else if (typeof my !== "undefined") {
    my.__uni_console__ = true;
  } else if (typeof tt !== "undefined") {
    tt.__uni_console__ = true;
  } else if (typeof swan !== "undefined") {
    swan.__uni_console__ = true;
  } else if (typeof qq !== "undefined") {
    qq.__uni_console__ = true;
  } else if (typeof ks !== "undefined") {
    ks.__uni_console__ = true;
  } else if (typeof jd !== "undefined") {
    jd.__uni_console__ = true;
  } else if (typeof xhs !== "undefined") {
    xhs.__uni_console__ = true;
  } else if (typeof has !== "undefined") {
    has.__uni_console__ = true;
  } else if (typeof qa !== "undefined") {
    qa.__uni_console__ = true;
  }
}
initRuntimeSocketService();
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
function initVueIds(vueIds, mpInstance) {
  if (!vueIds) {
    return;
  }
  const ids = vueIds.split(",");
  const len = ids.length;
  if (len === 1) {
    mpInstance._$vueId = ids[0];
  } else if (len === 2) {
    mpInstance._$vueId = ids[0];
    mpInstance._$vuePid = ids[1];
  }
}
const EXTRAS = ["externalClasses"];
function initExtraOptions(miniProgramComponentOptions, vueOptions) {
  EXTRAS.forEach((name) => {
    if (hasOwn(vueOptions, name)) {
      miniProgramComponentOptions[name] = vueOptions[name];
    }
  });
}
const WORKLET_RE = /_(.*)_worklet_factory_/;
function initWorkletMethods(mpMethods, vueMethods) {
  if (vueMethods) {
    Object.keys(vueMethods).forEach((name) => {
      const matches = name.match(WORKLET_RE);
      if (matches) {
        const workletName = matches[1];
        mpMethods[name] = vueMethods[name];
        mpMethods[workletName] = vueMethods[workletName];
      }
    });
  }
}
function initWxsCallMethods(methods, wxsCallMethods) {
  if (!isArray$1(wxsCallMethods)) {
    return;
  }
  wxsCallMethods.forEach((callMethod) => {
    methods[callMethod] = function(args) {
      return this.$vm[callMethod](args);
    };
  });
}
function selectAllComponents(mpInstance, selector, $refs) {
  const components = mpInstance.selectAllComponents(selector);
  components.forEach((component) => {
    const ref2 = component.properties.uR;
    $refs[ref2] = component.$vm || component;
  });
}
function initRefs(instance, mpInstance) {
  Object.defineProperty(instance, "refs", {
    get() {
      const $refs = {};
      selectAllComponents(mpInstance, ".r", $refs);
      const forComponents = mpInstance.selectAllComponents(".r-i-f");
      forComponents.forEach((component) => {
        const ref2 = component.properties.uR;
        if (!ref2) {
          return;
        }
        if (!$refs[ref2]) {
          $refs[ref2] = [];
        }
        $refs[ref2].push(component.$vm || component);
      });
      return $refs;
    }
  });
}
function findVmByVueId(instance, vuePid) {
  const $children = instance.$children;
  for (let i2 = $children.length - 1; i2 >= 0; i2--) {
    const childVm = $children[i2];
    if (childVm.$scope._$vueId === vuePid) {
      return childVm;
    }
  }
  let parentVm;
  for (let i2 = $children.length - 1; i2 >= 0; i2--) {
    parentVm = findVmByVueId($children[i2], vuePid);
    if (parentVm) {
      return parentVm;
    }
  }
}
function getLocaleLanguage() {
  var _a;
  let localeLanguage = "";
  {
    const appBaseInfo = ((_a = wx.getAppBaseInfo) === null || _a === void 0 ? void 0 : _a.call(wx)) || wx.getSystemInfoSync();
    const language = appBaseInfo && appBaseInfo.language ? appBaseInfo.language : LOCALE_EN;
    localeLanguage = normalizeLocale$1(language) || LOCALE_EN;
  }
  return localeLanguage;
}
const MP_METHODS = [
  "createSelectorQuery",
  "createIntersectionObserver",
  "selectAllComponents",
  "selectComponent"
];
function createEmitFn(oldEmit, ctx) {
  return function emit2(event, ...args) {
    const scope = ctx.$scope;
    if (scope && event) {
      const detail = { __args__: args };
      {
        scope.triggerEvent(event, detail);
      }
    }
    return oldEmit.apply(this, [event, ...args]);
  };
}
function initBaseInstance(instance, options) {
  const ctx = instance.ctx;
  ctx.mpType = options.mpType;
  ctx.$mpType = options.mpType;
  ctx.$mpPlatform = "mp-weixin";
  ctx.$scope = options.mpInstance;
  {
    Object.defineProperties(ctx, {
      // only id
      [VIRTUAL_HOST_ID]: {
        get() {
          const id = this.$scope.data[VIRTUAL_HOST_ID];
          return id === void 0 ? "" : id;
        }
      }
    });
  }
  ctx.$mp = {};
  {
    ctx._self = {};
  }
  instance.slots = {};
  if (isArray$1(options.slots) && options.slots.length) {
    options.slots.forEach((name) => {
      instance.slots[name] = true;
    });
    if (instance.slots[SLOT_DEFAULT_NAME]) {
      instance.slots.default = true;
    }
  }
  ctx.getOpenerEventChannel = function() {
    {
      return options.mpInstance.getOpenerEventChannel();
    }
  };
  ctx.$hasHook = hasHook;
  ctx.$callHook = callHook;
  instance.emit = createEmitFn(instance.emit, ctx);
}
function initComponentInstance(instance, options) {
  initBaseInstance(instance, options);
  const ctx = instance.ctx;
  MP_METHODS.forEach((method) => {
    ctx[method] = function(...args) {
      const mpInstance = ctx.$scope;
      if (mpInstance && mpInstance[method]) {
        return mpInstance[method].apply(mpInstance, args);
      }
    };
  });
}
function initMocks(instance, mpInstance, mocks2) {
  const ctx = instance.ctx;
  mocks2.forEach((mock) => {
    if (hasOwn(mpInstance, mock)) {
      instance[mock] = ctx[mock] = mpInstance[mock];
    }
  });
}
function hasHook(name) {
  const hooks2 = this.$[name];
  if (hooks2 && hooks2.length) {
    return true;
  }
  return false;
}
function callHook(name, args) {
  if (name === "mounted") {
    callHook.call(this, "bm");
    this.$.isMounted = true;
    name = "m";
  }
  const hooks2 = this.$[name];
  return hooks2 && invokeArrayFns(hooks2, args);
}
const PAGE_INIT_HOOKS = [
  ON_LOAD,
  ON_SHOW,
  ON_HIDE,
  ON_UNLOAD,
  ON_RESIZE,
  ON_TAB_ITEM_TAP,
  ON_REACH_BOTTOM,
  ON_PULL_DOWN_REFRESH,
  ON_ADD_TO_FAVORITES
  // 'onReady', // lifetimes.ready
  // 'onPageScroll', // 影响性能，开发者手动注册
  // 'onShareTimeline', // 右上角菜单，开发者手动注册
  // 'onShareAppMessage' // 右上角菜单，开发者手动注册
];
function findHooks(vueOptions, hooks2 = /* @__PURE__ */ new Set()) {
  if (vueOptions) {
    Object.keys(vueOptions).forEach((name) => {
      if (isUniLifecycleHook(name, vueOptions[name])) {
        hooks2.add(name);
      }
    });
    {
      const { extends: extendsOptions, mixins } = vueOptions;
      if (mixins) {
        mixins.forEach((mixin) => findHooks(mixin, hooks2));
      }
      if (extendsOptions) {
        findHooks(extendsOptions, hooks2);
      }
    }
  }
  return hooks2;
}
function initHook(mpOptions, hook, excludes) {
  if (excludes.indexOf(hook) === -1 && !hasOwn(mpOptions, hook)) {
    mpOptions[hook] = function(args) {
      return this.$vm && this.$vm.$callHook(hook, args);
    };
  }
}
const EXCLUDE_HOOKS = [ON_READY];
function initHooks(mpOptions, hooks2, excludes = EXCLUDE_HOOKS) {
  hooks2.forEach((hook) => initHook(mpOptions, hook, excludes));
}
function initUnknownHooks(mpOptions, vueOptions, excludes = EXCLUDE_HOOKS) {
  findHooks(vueOptions).forEach((hook) => initHook(mpOptions, hook, excludes));
}
function initRuntimeHooks(mpOptions, runtimeHooks) {
  if (!runtimeHooks) {
    return;
  }
  const hooks2 = Object.keys(MINI_PROGRAM_PAGE_RUNTIME_HOOKS);
  hooks2.forEach((hook) => {
    if (runtimeHooks & MINI_PROGRAM_PAGE_RUNTIME_HOOKS[hook]) {
      initHook(mpOptions, hook, []);
    }
  });
}
const findMixinRuntimeHooks = /* @__PURE__ */ once(() => {
  const runtimeHooks = [];
  const app = isFunction$1(getApp) && getApp({ allowDefault: true });
  if (app && app.$vm && app.$vm.$) {
    const mixins = app.$vm.$.appContext.mixins;
    if (isArray$1(mixins)) {
      const hooks2 = Object.keys(MINI_PROGRAM_PAGE_RUNTIME_HOOKS);
      mixins.forEach((mixin) => {
        hooks2.forEach((hook) => {
          if (hasOwn(mixin, hook) && !runtimeHooks.includes(hook)) {
            runtimeHooks.push(hook);
          }
        });
      });
    }
  }
  return runtimeHooks;
});
function initMixinRuntimeHooks(mpOptions) {
  initHooks(mpOptions, findMixinRuntimeHooks());
}
const HOOKS = [
  ON_SHOW,
  ON_HIDE,
  ON_ERROR,
  ON_THEME_CHANGE,
  ON_PAGE_NOT_FOUND,
  ON_UNHANDLE_REJECTION
];
function parseApp(instance, parseAppOptions) {
  const internalInstance = instance.$;
  const appOptions = {
    globalData: instance.$options && instance.$options.globalData || {},
    $vm: instance,
    // mp-alipay 组件 data 初始化比 onLaunch 早，提前挂载
    onLaunch(options) {
      this.$vm = instance;
      const ctx = internalInstance.ctx;
      if (this.$vm && ctx.$scope && ctx.$callHook) {
        return;
      }
      initBaseInstance(internalInstance, {
        mpType: "app",
        mpInstance: this,
        slots: []
      });
      ctx.globalData = this.globalData;
      instance.$callHook(ON_LAUNCH, options);
    }
  };
  const onErrorHandlers = wx.$onErrorHandlers;
  if (onErrorHandlers) {
    onErrorHandlers.forEach((fn2) => {
      injectHook(ON_ERROR, fn2, internalInstance);
    });
    onErrorHandlers.length = 0;
  }
  initLocale(instance);
  const vueOptions = instance.$.type;
  initHooks(appOptions, HOOKS);
  initUnknownHooks(appOptions, vueOptions);
  {
    const methods = vueOptions.methods;
    methods && extend$1(appOptions, methods);
  }
  return appOptions;
}
function initCreateApp(parseAppOptions) {
  return function createApp2(vm) {
    return App(parseApp(vm));
  };
}
function initCreateSubpackageApp(parseAppOptions) {
  return function createApp2(vm) {
    const appOptions = parseApp(vm);
    const app = isFunction$1(getApp) && getApp({
      allowDefault: true
    });
    if (!app)
      return;
    vm.$.ctx.$scope = app;
    const globalData = app.globalData;
    if (globalData) {
      Object.keys(appOptions.globalData).forEach((name) => {
        if (!hasOwn(globalData, name)) {
          globalData[name] = appOptions.globalData[name];
        }
      });
    }
    Object.keys(appOptions).forEach((name) => {
      if (!hasOwn(app, name)) {
        app[name] = appOptions[name];
      }
    });
    initAppLifecycle(appOptions, vm);
  };
}
function initAppLifecycle(appOptions, vm) {
  if (isFunction$1(appOptions.onLaunch)) {
    const args = wx.getLaunchOptionsSync && wx.getLaunchOptionsSync();
    appOptions.onLaunch(args);
  }
  if (isFunction$1(appOptions.onShow) && wx.onAppShow) {
    wx.onAppShow((args) => {
      vm.$callHook("onShow", args);
    });
  }
  if (isFunction$1(appOptions.onHide) && wx.onAppHide) {
    wx.onAppHide((args) => {
      vm.$callHook("onHide", args);
    });
  }
}
function initLocale(appVm) {
  const locale2 = ref(getLocaleLanguage());
  Object.defineProperty(appVm, "$locale", {
    get() {
      return locale2.value;
    },
    set(v2) {
      locale2.value = v2;
    }
  });
}
const builtInProps = [
  // 百度小程序,快手小程序自定义组件不支持绑定动态事件，动态dataset，故通过props传递事件信息
  // event-opts
  "eO",
  // 组件 ref
  "uR",
  // 组件 ref-in-for
  "uRIF",
  // 组件 id
  "uI",
  // 组件类型 m: 小程序组件
  "uT",
  // 组件 props
  "uP",
  // 小程序不能直接定义 $slots 的 props，所以通过 vueSlots 转换到 $slots
  "uS"
];
function initDefaultProps(options, isBehavior = false) {
  const properties = {};
  if (!isBehavior) {
    let observerSlots = function(newVal) {
      const $slots = /* @__PURE__ */ Object.create(null);
      newVal && newVal.forEach((slotName) => {
        $slots[slotName] = true;
      });
      this.setData({
        $slots
      });
    };
    builtInProps.forEach((name) => {
      properties[name] = {
        type: null,
        value: ""
      };
    });
    properties.uS = {
      type: null,
      value: []
    };
    {
      properties.uS.observer = observerSlots;
    }
  }
  if (options.behaviors) {
    if (options.behaviors.includes("wx://form-field")) {
      if (!options.properties || !options.properties.name) {
        properties.name = {
          type: null,
          value: ""
        };
      }
      if (!options.properties || !options.properties.value) {
        properties.value = {
          type: null,
          value: ""
        };
      }
    }
  }
  return properties;
}
function initVirtualHostProps(options) {
  const properties = {};
  {
    if (options && options.virtualHost) {
      properties[VIRTUAL_HOST_STYLE] = {
        type: null,
        value: ""
      };
      properties[VIRTUAL_HOST_CLASS] = {
        type: null,
        value: ""
      };
      properties[VIRTUAL_HOST_HIDDEN] = {
        type: null,
        value: ""
      };
      properties[VIRTUAL_HOST_ID] = {
        type: null,
        value: ""
      };
    }
  }
  return properties;
}
function initProps(mpComponentOptions) {
  if (!mpComponentOptions.properties) {
    mpComponentOptions.properties = {};
  }
  extend$1(mpComponentOptions.properties, initDefaultProps(mpComponentOptions), initVirtualHostProps(mpComponentOptions.options));
}
const PROP_TYPES = [String, Number, Boolean, Object, Array, null];
function parsePropType(type, defaultValue) {
  if (isArray$1(type) && type.length === 1) {
    return type[0];
  }
  return type;
}
function normalizePropType(type, defaultValue) {
  const res2 = parsePropType(type);
  return PROP_TYPES.indexOf(res2) !== -1 ? res2 : null;
}
function initPageProps({ properties }, rawProps) {
  if (isArray$1(rawProps)) {
    rawProps.forEach((key) => {
      properties[key] = {
        type: String,
        value: ""
      };
    });
  } else if (isPlainObject(rawProps)) {
    Object.keys(rawProps).forEach((key) => {
      const opts = rawProps[key];
      if (isPlainObject(opts)) {
        let value = opts.default;
        if (isFunction$1(value)) {
          value = value();
        }
        const type = opts.type;
        opts.type = normalizePropType(type);
        properties[key] = {
          type: opts.type,
          value
        };
      } else {
        properties[key] = {
          type: normalizePropType(opts)
        };
      }
    });
  }
}
function findPropsData(properties, isPage2) {
  return (isPage2 ? findPagePropsData(properties) : findComponentPropsData(resolvePropValue(properties.uP))) || {};
}
function findPagePropsData(properties) {
  const propsData = {};
  if (isPlainObject(properties)) {
    Object.keys(properties).forEach((name) => {
      if (builtInProps.indexOf(name) === -1) {
        propsData[name] = resolvePropValue(properties[name]);
      }
    });
  }
  return propsData;
}
function initFormField(vm) {
  const vueOptions = vm.$options;
  if (isArray$1(vueOptions.behaviors) && vueOptions.behaviors.includes("uni://form-field")) {
    vm.$watch("modelValue", () => {
      vm.$scope && vm.$scope.setData({
        name: vm.name,
        value: vm.modelValue
      });
    }, {
      immediate: true
    });
  }
}
function resolvePropValue(prop) {
  return prop;
}
function initData(_2) {
  return {};
}
function initPropsObserver(componentOptions) {
  const observe = function observe2() {
    const up = this.properties.uP;
    if (!up) {
      return;
    }
    if (this.$vm) {
      updateComponentProps(resolvePropValue(up), this.$vm.$);
    } else if (resolvePropValue(this.properties.uT) === "m") {
      updateMiniProgramComponentProperties(resolvePropValue(up), this);
    } else
      ;
  };
  {
    if (!componentOptions.observers) {
      componentOptions.observers = {};
    }
    componentOptions.observers.uP = observe;
  }
}
function updateMiniProgramComponentProperties(up, mpInstance) {
  const prevProps = mpInstance.properties;
  const nextProps = findComponentPropsData(up) || {};
  if (hasPropsChanged(prevProps, nextProps, false)) {
    mpInstance.setData(nextProps);
  }
}
function updateComponentProps(up, instance) {
  const prevProps = toRaw(instance.props);
  const nextProps = findComponentPropsData(up) || {};
  if (hasPropsChanged(prevProps, nextProps)) {
    updateProps(instance, nextProps, prevProps, false);
    if (hasQueueJob(instance.update)) {
      invalidateJob(instance.update);
    }
    {
      instance.update();
    }
  }
}
function hasPropsChanged(prevProps, nextProps, checkLen = true) {
  const nextKeys = Object.keys(nextProps);
  if (checkLen && nextKeys.length !== Object.keys(prevProps).length) {
    return true;
  }
  for (let i2 = 0; i2 < nextKeys.length; i2++) {
    const key = nextKeys[i2];
    if (nextProps[key] !== prevProps[key]) {
      return true;
    }
  }
  return false;
}
function initBehaviors(vueOptions) {
  const vueBehaviors = vueOptions.behaviors;
  let vueProps = vueOptions.props;
  if (!vueProps) {
    vueOptions.props = vueProps = [];
  }
  const behaviors = [];
  if (isArray$1(vueBehaviors)) {
    vueBehaviors.forEach((behavior) => {
      behaviors.push(behavior.replace("uni://", "wx://"));
      if (behavior === "uni://form-field") {
        if (isArray$1(vueProps)) {
          vueProps.push("name");
          vueProps.push("modelValue");
        } else {
          vueProps.name = {
            type: String,
            default: ""
          };
          vueProps.modelValue = {
            type: [String, Number, Boolean, Array, Object, Date],
            default: ""
          };
        }
      }
    });
  }
  return behaviors;
}
function applyOptions(componentOptions, vueOptions) {
  componentOptions.data = initData();
  componentOptions.behaviors = initBehaviors(vueOptions);
}
function parseComponent(vueOptions, { parse, mocks: mocks2, isPage: isPage2, isPageInProject, initRelation: initRelation2, handleLink: handleLink2, initLifetimes: initLifetimes2 }) {
  vueOptions = vueOptions.default || vueOptions;
  const options = {
    multipleSlots: true,
    // styleIsolation: 'apply-shared',
    addGlobalClass: true,
    pureDataPattern: /^uP$/
  };
  if (isArray$1(vueOptions.mixins)) {
    vueOptions.mixins.forEach((item) => {
      if (isObject$2(item.options)) {
        extend$1(options, item.options);
      }
    });
  }
  if (vueOptions.options) {
    extend$1(options, vueOptions.options);
  }
  const mpComponentOptions = {
    options,
    lifetimes: initLifetimes2({ mocks: mocks2, isPage: isPage2, initRelation: initRelation2, vueOptions }),
    pageLifetimes: {
      show() {
        this.$vm && this.$vm.$callHook("onPageShow");
      },
      hide() {
        this.$vm && this.$vm.$callHook("onPageHide");
      },
      resize(size2) {
        this.$vm && this.$vm.$callHook("onPageResize", size2);
      }
    },
    methods: {
      __l: handleLink2
    }
  };
  {
    applyOptions(mpComponentOptions, vueOptions);
  }
  initProps(mpComponentOptions);
  initPropsObserver(mpComponentOptions);
  initExtraOptions(mpComponentOptions, vueOptions);
  initWxsCallMethods(mpComponentOptions.methods, vueOptions.wxsCallMethods);
  {
    initWorkletMethods(mpComponentOptions.methods, vueOptions.methods);
  }
  if (parse) {
    parse(mpComponentOptions, { handleLink: handleLink2 });
  }
  return mpComponentOptions;
}
function initCreateComponent(parseOptions2) {
  return function createComponent2(vueComponentOptions) {
    return Component(parseComponent(vueComponentOptions, parseOptions2));
  };
}
let $createComponentFn;
let $destroyComponentFn;
function getAppVm() {
  return getApp().$vm;
}
function $createComponent(initialVNode, options) {
  if (!$createComponentFn) {
    $createComponentFn = getAppVm().$createComponent;
  }
  const proxy = $createComponentFn(initialVNode, options);
  return getExposeProxy(proxy.$) || proxy;
}
function $destroyComponent(instance) {
  if (!$destroyComponentFn) {
    $destroyComponentFn = getAppVm().$destroyComponent;
  }
  return $destroyComponentFn(instance);
}
function parsePage(vueOptions, parseOptions2) {
  const { parse, mocks: mocks2, isPage: isPage2, initRelation: initRelation2, handleLink: handleLink2, initLifetimes: initLifetimes2 } = parseOptions2;
  const miniProgramPageOptions = parseComponent(vueOptions, {
    mocks: mocks2,
    isPage: isPage2,
    isPageInProject: true,
    initRelation: initRelation2,
    handleLink: handleLink2,
    initLifetimes: initLifetimes2
  });
  initPageProps(miniProgramPageOptions, (vueOptions.default || vueOptions).props);
  const methods = miniProgramPageOptions.methods;
  methods.onLoad = function(query) {
    {
      this.options = query;
    }
    this.$page = {
      fullPath: addLeadingSlash(this.route + stringifyQuery(query))
    };
    return this.$vm && this.$vm.$callHook(ON_LOAD, query);
  };
  initHooks(methods, PAGE_INIT_HOOKS);
  {
    initUnknownHooks(methods, vueOptions);
  }
  initRuntimeHooks(methods, vueOptions.__runtimeHooks);
  initMixinRuntimeHooks(methods);
  parse && parse(miniProgramPageOptions, { handleLink: handleLink2 });
  return miniProgramPageOptions;
}
function initCreatePage(parseOptions2) {
  return function createPage2(vuePageOptions) {
    return Component(parsePage(vuePageOptions, parseOptions2));
  };
}
function initCreatePluginApp(parseAppOptions) {
  return function createApp2(vm) {
    initAppLifecycle(parseApp(vm), vm);
  };
}
const MPPage = Page;
const MPComponent = Component;
function initTriggerEvent(mpInstance) {
  const oldTriggerEvent = mpInstance.triggerEvent;
  const newTriggerEvent = function(event, ...args) {
    return oldTriggerEvent.apply(mpInstance, [
      customizeEvent(event),
      ...args
    ]);
  };
  try {
    mpInstance.triggerEvent = newTriggerEvent;
  } catch (error) {
    mpInstance._triggerEvent = newTriggerEvent;
  }
}
function initMiniProgramHook(name, options, isComponent) {
  const oldHook = options[name];
  if (!oldHook) {
    options[name] = function() {
      initTriggerEvent(this);
    };
  } else {
    options[name] = function(...args) {
      initTriggerEvent(this);
      return oldHook.apply(this, args);
    };
  }
}
Page = function(options) {
  initMiniProgramHook(ON_LOAD, options);
  return MPPage(options);
};
Component = function(options) {
  initMiniProgramHook("created", options);
  const isVueComponent = options.properties && options.properties.uP;
  if (!isVueComponent) {
    initProps(options);
    initPropsObserver(options);
  }
  return MPComponent(options);
};
function initLifetimes({ mocks: mocks2, isPage: isPage2, initRelation: initRelation2, vueOptions }) {
  return {
    attached() {
      let properties = this.properties;
      initVueIds(properties.uI, this);
      const relationOptions = {
        vuePid: this._$vuePid
      };
      initRelation2(this, relationOptions);
      const mpInstance = this;
      const isMiniProgramPage = isPage2(mpInstance);
      let propsData = properties;
      this.$vm = $createComponent({
        type: vueOptions,
        props: findPropsData(propsData, isMiniProgramPage)
      }, {
        mpType: isMiniProgramPage ? "page" : "component",
        mpInstance,
        slots: properties.uS || {},
        // vueSlots
        parentComponent: relationOptions.parent && relationOptions.parent.$,
        onBeforeSetup(instance, options) {
          initRefs(instance, mpInstance);
          initMocks(instance, mpInstance, mocks2);
          initComponentInstance(instance, options);
        }
      });
      if (!isMiniProgramPage) {
        initFormField(this.$vm);
      }
    },
    ready() {
      if (this.$vm) {
        {
          this.$vm.$callHook("mounted");
          this.$vm.$callHook(ON_READY);
        }
      }
    },
    detached() {
      if (this.$vm) {
        pruneComponentPropsCache(this.$vm.$.uid);
        $destroyComponent(this.$vm);
      }
    }
  };
}
const mocks = ["__route__", "__wxExparserNodeId__", "__wxWebviewId__"];
function isPage(mpInstance) {
  return !!mpInstance.route;
}
function initRelation(mpInstance, detail) {
  mpInstance.triggerEvent("__l", detail);
}
function handleLink(event) {
  const detail = event.detail || event.value;
  const vuePid = detail.vuePid;
  let parentVm;
  if (vuePid) {
    parentVm = findVmByVueId(this.$vm, vuePid);
  }
  if (!parentVm) {
    parentVm = this.$vm;
  }
  detail.parent = parentVm;
}
var parseOptions = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  handleLink,
  initLifetimes,
  initRelation,
  isPage,
  mocks
});
const createApp = initCreateApp();
const createPage = initCreatePage(parseOptions);
const createComponent = initCreateComponent(parseOptions);
const createPluginApp = initCreatePluginApp();
const createSubpackageApp = initCreateSubpackageApp();
{
  wx.createApp = global.createApp = createApp;
  wx.createPage = createPage;
  wx.createComponent = createComponent;
  wx.createPluginApp = global.createPluginApp = createPluginApp;
  wx.createSubpackageApp = global.createSubpackageApp = createSubpackageApp;
}
function getDefaultExportFromCjs(x) {
  return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
}
var goeasy_min = { exports: {} };
(function(module2, exports2) {
  !function(e2, t2) {
    module2.exports = t2();
  }(window, function() {
    return function(e2) {
      var t2 = {};
      function n2(o2) {
        if (t2[o2])
          return t2[o2].exports;
        var r2 = t2[o2] = { i: o2, l: false, exports: {} };
        return e2[o2].call(r2.exports, r2, r2.exports, n2), r2.l = true, r2.exports;
      }
      return n2.m = e2, n2.c = t2, n2.d = function(e3, t3, o2) {
        n2.o(e3, t3) || Object.defineProperty(e3, t3, { enumerable: true, get: o2 });
      }, n2.r = function(e3) {
        "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e3, Symbol.toStringTag, { value: "Module" }), Object.defineProperty(e3, "__esModule", { value: true });
      }, n2.t = function(e3, t3) {
        if (1 & t3 && (e3 = n2(e3)), 8 & t3)
          return e3;
        if (4 & t3 && "object" == typeof e3 && e3 && e3.__esModule)
          return e3;
        var o2 = /* @__PURE__ */ Object.create(null);
        if (n2.r(o2), Object.defineProperty(o2, "default", { enumerable: true, value: e3 }), 2 & t3 && "string" != typeof e3)
          for (var r2 in e3)
            n2.d(o2, r2, (function(t4) {
              return e3[t4];
            }).bind(null, r2));
        return o2;
      }, n2.n = function(e3) {
        var t3 = e3 && e3.__esModule ? function() {
          return e3["default"];
        } : function() {
          return e3;
        };
        return n2.d(t3, "a", t3), t3;
      }, n2.o = function(e3, t3) {
        return Object.prototype.hasOwnProperty.call(e3, t3);
      }, n2.p = "", n2(n2.s = 32);
    }([function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.noop = t2.GoEasyDomainNumber = t2.goEasyArray = t2.UUID = t2.calibrator = void 0;
      var o2 = n2(35), r2 = n2(61), i2 = n2(65), s2 = n2(36);
      t2.calibrator = o2.calibrator, t2.UUID = r2.UUID, t2.goEasyArray = i2.goEasyArray, t2.GoEasyDomainNumber = s2.GoEasyDomainNumber, t2.noop = function() {
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2["default"] = { WRITE: "WRITE", READ: "READ", NONE: "NONE" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2["default"] = { "default": "default", text: "text", image: "image", video: "video", audio: "audio", emoji: "emoji", file: "file" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(0), s2 = n2(1), a2 = (o2 = s2) && o2.__esModule ? o2 : { "default": o2 };
      var u2 = function() {
        function e3(t3) {
          var n3 = this;
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.uuid = null, this.name = "", this.params = null, this.success = null, this.fail = null, this.permission = a2["default"].NONE, this.singleTimeout = 0, this.totalTimeout = 0, this.startTime = 0, this.complete = false, this.retried = 0, this.uuid = i2.UUID.get(), this.name = t3.name, this.params = t3.params, this.permission = t3.permission, this.totalTimeout = t3.totalTimeout, this.singleTimeout = t3.singleTimeout, this.success = function(e4) {
            n3.complete || (n3.complete = true, t3.success(e4));
          }, this.fail = function(e4) {
            n3.complete || (n3.complete = true, t3.fail(e4));
          };
        }
        return r2(e3, [{ key: "start", value: function() {
          this.startTime = Date.now();
        } }, { key: "isTimeout", value: function() {
          return this.startTime + this.totalTimeout < Date.now();
        } }]), e3;
      }();
      t2["default"] = u2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2.SocketTimeout = { connect: 1500, reconnectionDelayMax: 3e3, commonQuerySingle: 2500, commonQueryTotal: 12e3, commonRequestSingle: 1700, commonRequestTotal: 12e3, commonInfiniteSingle: 1700, commonInfiniteTotal: 864e5 };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2.EmitType = { authorize: "authorize", manualDisconnect: "manualDisconnect", subscribe: "subscribe", unsubscribe: "unsubscribe", publish: "publish", ack: "ack", historyMessages: "historyMessages", hereNow: "hereNow", hereNowByUserIds: "hereNowByUserIds", imLastConversations: "imLastConversations", markPrivateMessageAsRead: "markPrivateMessageAsRead", markGroupMessageAsRead: "markGroupMessageAsRead", imGroupOnlineCount: "imGroupOnlineCount", imHereNow: "imHereNow", imGroupHereNow: "imGroupHereNow", publishIM: "publishIM", imHistory: "imHistory", subscribeUserPresence: "subscribeUserPresence", unsubscribeUserPresence: "unsubscribeUserPresence", subscribeGroupPresence: "subscribeGroupPresence", unsubscribeGroupPresence: "unsubscribeGroupPresence", removeConversation: "removeConversation", topConversation: "topConversation", imData: "imData", subscribeGroups: "subscribeGroups", unsubscribeGroup: "unsubscribeGroup" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.str = t2.noop = t2.GoEasyDomainNumber = t2.goEasyArray = t2.UUID = t2.calibrator = void 0;
      var o2 = n2(69), r2 = n2(0);
      t2.calibrator = r2.calibrator, t2.UUID = r2.UUID, t2.goEasyArray = r2.goEasyArray, t2.GoEasyDomainNumber = r2.GoEasyDomainNumber, t2.noop = r2.noop, t2.str = o2.str;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.Conversion = t2.ConversationType = t2.Conversations = void 0;
      var o2 = n2(38), r2 = n2(23), i2 = n2(107);
      t2.Conversations = i2.Conversations, t2.ConversationType = r2.ConversationType, t2.Conversion = o2.Conversion;
    }, function(e2, t2, n2) {
      e2.exports = function() {
        return function() {
        };
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2["default"] = { DISCONNECTED: "disconnected", DISCONNECTING: "disconnecting", CONNECTING: "connecting", CONNECTED: "connected", RECONNECTING: "reconnecting", RECONNECTED: "reconnected", EXPIRED_RECONNECTED: "reconnected", CONNECT_FAILED: "connect_failed" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.ImEventType = t2.eventCenter = void 0;
      var o2 = n2(33), r2 = n2(34);
      t2.eventCenter = o2.eventCenter, t2.ImEventType = r2.ImEventType;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.im = t2.IM = void 0;
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(7), i2 = n2(68), s2 = w2(n2(2)), a2 = w2(n2(80)), u2 = w2(n2(96)), c2 = w2(n2(43)), l2 = w2(n2(97)), f2 = w2(n2(98)), p2 = w2(n2(99)), d2 = w2(n2(100)), h2 = w2(n2(101)), y2 = w2(n2(102)), v2 = w2(n2(103)), b2 = w2(n2(104)), m2 = w2(n2(106)), g2 = n2(33);
      function w2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var _2 = t2.IM = function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this._event = g2.eventCenter, this._goEasyUploader = null, this._goEasySocket = null, this._dataCache = null, this._messageSender = null, this._history = null, this._conversations = null, this._iMReceiver = null, this._groupMessageReceive = null, this._groupPresenceSubscriber = null, this._groupOnlineCount = null, this._groupHereNow = null, this._privateMessageReceive = null, this._userPresenceSubscriber = null, this._userHereNow = null;
        }
        return o2(e3, [{ key: "on", value: function(e4, t3) {
          this._event.on(e4, t3);
        } }, { key: "initialBeforeConnect", value: function(t3) {
          e3.userId = t3.id, e3.userData = t3.data, this._dataCache = new m2["default"](this, t3), this._messageSender = new a2["default"](this), this._history = new u2["default"](this), this._goEasyUploader = new c2["default"](this), this._userHereNow = new y2["default"](this), this._groupHereNow = new v2["default"](this), this._groupOnlineCount = new p2["default"](this);
        } }, { key: "initialAfterConnect", value: function() {
          this._iMReceiver = new b2["default"](this), this._conversations = new r2.Conversations(this), this._groupPresenceSubscriber = new d2["default"](this), this._groupMessageReceive = new l2["default"](this), this._userPresenceSubscriber = new h2["default"](this), this._privateMessageReceive = new f2["default"](this);
        } }, { key: "initialGoEasySocket", value: function(e4) {
          this._goEasySocket = e4;
        } }, { key: "createTextMessage", value: function(e4) {
          return i2.messageCreator.create(s2["default"].text, e4);
        } }, { key: "createImageMessage", value: function(e4) {
          return i2.messageCreator.create(s2["default"].image, e4);
        } }, { key: "createFileMessage", value: function(e4) {
          return i2.messageCreator.create(s2["default"].file, e4);
        } }, { key: "createAudioMessage", value: function(e4) {
          return i2.messageCreator.create(s2["default"].audio, e4);
        } }, { key: "createVideoMessage", value: function(e4) {
          return i2.messageCreator.create(s2["default"].video, e4);
        } }, { key: "createCustomMessage", value: function(e4) {
          return i2.messageCreator.create(e4.type, e4);
        } }, { key: "latestConversations", value: function() {
          return this._conversations ? this._conversations.latestConversations() : Promise.reject({ code: 500, content: "Please connect GoEasyIM first." });
        } }, { key: "groupMarkAsRead", value: function(e4, t3) {
          return this._conversations.groupMarkAsRead(e4, t3);
        } }, { key: "privateMarkAsRead", value: function(e4, t3) {
          return this._conversations.privateMarkAsRead(e4, t3);
        } }, { key: "removePrivateConversation", value: function(e4) {
          return this._conversations.removeConversation(e4, r2.ConversationType.PRIVATE);
        } }, { key: "removeGroupConversation", value: function(e4) {
          return this._conversations.removeConversation(e4, r2.ConversationType.GROUP);
        } }, { key: "topPrivateConversation", value: function(e4, t3) {
          return this._conversations.topConversation(e4, t3, r2.ConversationType.PRIVATE);
        } }, { key: "topGroupConversation", value: function(e4, t3) {
          return this._conversations.topConversation(e4, t3, r2.ConversationType.GROUP);
        } }, { key: "history", value: function(e4) {
          return this._history.history(e4);
        } }, { key: "upload", value: function(e4, t3, n3) {
          return this._goEasyUploader.upload(e4, t3, n3);
        } }, { key: "sendSystemMessage", value: function(e4, t3) {
          return this._messageSender.send(e4, t3, r2.ConversationType.SYSTEM);
        } }, { key: "sendMessage", value: function(e4) {
          return this._messageSender.sendMessage(e4);
        } }, { key: "sendPrivateMessage", value: function(e4, t3) {
          return this._messageSender.send(e4, t3, r2.ConversationType.PRIVATE);
        } }, { key: "subscribeUserPresence", value: function(e4) {
          return this._userPresenceSubscriber.presence(e4);
        } }, { key: "unsubscribeUserPresence", value: function(e4) {
          return this._userPresenceSubscriber.unPresence(e4);
        } }, { key: "hereNow", value: function(e4) {
          return this._userHereNow.hereNow(e4, r2.ConversationType.PRIVATE);
        } }, { key: "sendGroupMessage", value: function(e4, t3) {
          return this._messageSender.send(e4, t3, r2.ConversationType.GROUP);
        } }, { key: "subscribeGroup", value: function(e4) {
          return this._groupMessageReceive.subscribe(e4);
        } }, { key: "unsubscribeGroup", value: function(e4) {
          return this._groupMessageReceive.unsubscribe(e4);
        } }, { key: "subscribeGroupPresence", value: function(e4) {
          return this._groupPresenceSubscriber.presence(e4);
        } }, { key: "unsubscribeGroupPresence", value: function(e4) {
          return this._groupPresenceSubscriber.unPresence(e4);
        } }, { key: "groupHereNow", value: function(e4) {
          return this._groupHereNow.hereNow(e4);
        } }, { key: "groupOnlineCount", value: function(e4) {
          return this._groupOnlineCount.get(e4);
        } }]), e3;
      }();
      _2.version = null, _2.userId = void 0, _2.userData = null;
      var E2 = new _2();
      t2.im = E2;
    }, function(e2, t2, n2) {
      function o2(e3) {
        if (e3)
          return function(e4) {
            for (var t3 in o2.prototype)
              e4[t3] = o2.prototype[t3];
            return e4;
          }(e3);
      }
      e2.exports = o2, o2.prototype.on = o2.prototype.addEventListener = function(e3, t3) {
        return this._callbacks = this._callbacks || {}, (this._callbacks["$" + e3] = this._callbacks["$" + e3] || []).push(t3), this;
      }, o2.prototype.once = function(e3, t3) {
        function n3() {
          this.off(e3, n3), t3.apply(this, arguments);
        }
        return n3.fn = t3, this.on(e3, n3), this;
      }, o2.prototype.off = o2.prototype.removeListener = o2.prototype.removeAllListeners = o2.prototype.removeEventListener = function(e3, t3) {
        if (this._callbacks = this._callbacks || {}, 0 == arguments.length)
          return this._callbacks = {}, this;
        var n3, o3 = this._callbacks["$" + e3];
        if (!o3)
          return this;
        if (1 == arguments.length)
          return delete this._callbacks["$" + e3], this;
        for (var r2 = 0; r2 < o3.length; r2++)
          if ((n3 = o3[r2]) === t3 || n3.fn === t3) {
            o3.splice(r2, 1);
            break;
          }
        return this;
      }, o2.prototype.emit = function(e3) {
        this._callbacks = this._callbacks || {};
        var t3 = [].slice.call(arguments, 1), n3 = this._callbacks["$" + e3];
        if (n3)
          for (var o3 = 0, r2 = (n3 = n3.slice(0)).length; o3 < r2; ++o3)
            n3[o3].apply(this, t3);
        return this;
      }, o2.prototype.listeners = function(e3) {
        return this._callbacks = this._callbacks || {}, this._callbacks["$" + e3] || [];
      }, o2.prototype.hasListeners = function(e3) {
        return !!this.listeners(e3).length;
      };
    }, function(e2, t2, n2) {
      var o2 = n2(116), r2 = n2(52), i2 = n2(120), s2 = n2(121);
      t2.protocol = 3;
      var a2 = t2.packets = { open: 0, close: 1, ping: 2, pong: 3, message: 4, upgrade: 5, noop: 6 }, u2 = o2(a2), c2 = { type: "error", data: "parser error" }, l2 = n2(122);
      t2.encodePacket = function(e3, t3, n3, o3) {
        "function" == typeof t3 && (o3 = t3, t3 = false), "function" == typeof n3 && (o3 = n3, n3 = null);
        e3.data === void 0 ? void 0 : e3.data.buffer || e3.data;
        var r3 = a2[e3.type];
        return void 0 !== e3.data && (r3 += n3 ? s2.encode(String(e3.data), { strict: false }) : String(e3.data)), o3("" + r3);
      }, t2.decodePacket = function(e3, t3, n3) {
        if (e3 === void 0)
          return c2;
        if ("string" == typeof e3) {
          if (n3 && false === (e3 = function(e4) {
            try {
              e4 = s2.decode(e4, { strict: false });
            } catch (t4) {
              return false;
            }
            return e4;
          }(e3)))
            return c2;
          var o3 = e3.charAt(0);
          return Number(o3) == o3 && u2[o3] ? e3.length > 1 ? { type: u2[o3], data: e3.substring(1) } : { type: u2[o3] } : c2;
        }
        o3 = new Uint8Array(e3)[0];
        var r3 = sliceBuffer(e3, 1);
        return l2 && "blob" === t3 && (r3 = new l2([r3])), { type: u2[o3], data: r3 };
      }, t2.encodePayload = function(e3, n3, o3) {
        "function" == typeof n3 && (o3 = n3, n3 = null);
        var s3 = r2(e3);
        if (!e3.length)
          return o3("0:");
        !function(e4, t3, n4) {
          for (var o4 = new Array(e4.length), r3 = i2(e4.length, n4), s4 = function(e5, n5, r4) {
            t3(n5, function(t4, n6) {
              o4[e5] = n6, r4(t4, o4);
            });
          }, a3 = 0; a3 < e4.length; a3++)
            s4(a3, e4[a3], r3);
        }(e3, function(e4, o4) {
          t2.encodePacket(e4, !!s3 && n3, true, function(e5) {
            o4(null, function(e6) {
              return e6.length + ":" + e6;
            }(e5));
          });
        }, function(e4, t3) {
          return o3(t3.join(""));
        });
      }, t2.decodePayload = function(e3, n3, o3) {
        var r3;
        if ("function" == typeof n3 && (o3 = n3, n3 = null), "" === e3)
          return o3(c2, 0, 1);
        for (var i3, s3, a3 = "", u3 = 0, l3 = e3.length; u3 < l3; u3++) {
          var f2 = e3.charAt(u3);
          if (":" === f2) {
            if ("" === a3 || a3 != (i3 = Number(a3)))
              return o3(c2, 0, 1);
            if (a3 != (s3 = e3.substr(u3 + 1, i3)).length)
              return o3(c2, 0, 1);
            if (s3.length) {
              if (r3 = t2.decodePacket(s3, n3, true), c2.type === r3.type && c2.data === r3.data)
                return o3(c2, 0, 1);
              if (false === o3(r3, u3 + i3, l3))
                return;
            }
            u3 += i3, a3 = "";
          } else
            a3 += f2;
        }
        return "" !== a3 ? o3(c2, 0, 1) : void 0;
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(11), i2 = n2(0), s2 = (u2(n2(2)), u2(n2(19))), a2 = n2(7);
      function u2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var c2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.type = "", this.to = { type: null, id: null, data: null }, this.timestamp = Date.now(), this.senderId = null, this.payload = null, this.messageId = i2.UUID.get(), this.status = s2["default"]["new"], this.validate(t3), this.setSenderId(), this.setType(t3), this.setNotification(t3), this.setPayload(t3), this.setTo(t3), this.setData();
        }
        return o2(e3, [{ key: "validate", value: function(e4) {
          if (!i2.calibrator.isObject(e4))
            throw Error("it is an empty message.");
        } }, { key: "setType", value: function(e4) {
          throw Error("Abstract method");
        } }, { key: "setNotification", value: function(e4) {
          if (e4.notification) {
            if (!i2.calibrator.isObject(e4.notification))
              throw Error("notification require an object.");
            if (i2.calibrator.isEmpty(e4.notification.title))
              throw Error("notification's title is empty.");
            if (i2.calibrator.isEmpty(e4.notification.body))
              throw Error("notification's body is empty.");
            if (e4.notification.title.length > 32)
              throw Error("notification's title over max length 32");
            if (e4.notification.body.length > 50)
              throw Error("notification's body over max length 50");
            this.notification = e4.notification;
          }
        } }, { key: "setPayload", value: function(e4) {
          this.payload = /* @__PURE__ */ Object.create(null);
        } }, { key: "setSenderId", value: function() {
          if (!r2.IM.userId)
            throw Error("please call connect() first.");
          this.senderId = r2.IM.userId;
        } }, { key: "setTo", value: function(e4) {
          this.to = e4.to;
        } }, { key: "setData", value: function() {
          this.to && this.to.type == a2.ConversationType.GROUP && (this.senderData = r2.IM.userData);
        } }]), e3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      (function(e3) {
        var n3, o2 = this && this.__values || function(e4) {
          var t3 = "function" == typeof Symbol && Symbol.iterator, n4 = t3 && e4[t3], o3 = 0;
          if (n4)
            return n4.call(e4);
          if (e4 && "number" == typeof e4.length)
            return { next: function() {
              return e4 && o3 >= e4.length && (e4 = void 0), { value: e4 && e4[o3++], done: !e4 };
            } };
          throw new TypeError(t3 ? "Object is not iterable." : "Symbol.iterator is not defined.");
        };
        t2.__esModule = true, t2.FrameworkDetector = t2.Framework = void 0, function(e4) {
          e4.UNIAPP = "UNIAPP", e4.REACT_NATIVE = "REACT_NATIVE", e4.TARO = "TARO", e4.IONIC = "IONIC", e4.NATIVE_APPLET_WX = "NATIVE_APPLET_WX", e4.NATIVE_APPLET_ALIPAY = "NATIVE_APPLET_ALIPAY", e4.UNKNOWN = "UNKNOWN";
        }(n3 = t2.Framework || (t2.Framework = {}));
        var r2 = function() {
          function t3() {
            var e4, t4, r3;
            this.framework = null, this.methods = ((e4 = {})[n3.UNIAPP] = this.isUniApp, e4[n3.REACT_NATIVE] = this.isReactNative, e4[n3.NATIVE_APPLET_WX] = this.isWXApplet, e4);
            var i2 = this.methods, s2 = Object.keys(i2);
            try {
              for (var a2 = o2(s2), u2 = a2.next(); !u2.done; u2 = a2.next()) {
                var c2 = u2.value;
                if ((0, i2[c2])()) {
                  this.framework = c2;
                  break;
                }
              }
            } catch (l2) {
              t4 = { error: l2 };
            } finally {
              try {
                u2 && !u2.done && (r3 = a2["return"]) && r3.call(a2);
              } finally {
                if (t4)
                  throw t4.error;
              }
            }
            this.framework = this.framework || n3.UNKNOWN, this.framework;
          }
          return t3.currentFramework = function() {
            return this.instance.framework;
          }, t3.prototype.isUniApp = function() {
            return "object" == typeof index$1 && !!index$1.getSystemInfoSync;
          }, t3.prototype.isReactNative = function() {
            return void 0 !== e3 && e3.__fbGenNativeModule;
          }, t3.prototype.isTaro = function() {
            return false;
          }, t3.prototype.isWXApplet = function() {
            return "undefined" != typeof wx$1 && wx$1.getLocation && "undefined" == typeof index$1;
          }, t3.instance = new t3(), t3;
        }();
        t2.FrameworkDetector = r2;
      }).call(this, n2(25));
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(0), s2 = n2(7), a2 = n2(19), u2 = (o2 = a2) && o2.__esModule ? o2 : { "default": o2 };
      var c2 = function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3);
        }
        return r2(e3, null, [{ key: "assemble", value: function(e4) {
          if (!i2.calibrator.isDef(e4))
            return null;
          try {
            var t3 = /* @__PURE__ */ Object.create(null);
            return t3.type = e4.mt, t3.timestamp = e4.ts, t3.senderId = e4.s, t3.payload = JSON.parse(e4.p), t3.messageId = e4.i, t3.status = u2["default"].success, e4.t == s2.ConversationType.GROUP ? (t3.groupId = e4.r, t3.senderData = e4.d ? JSON.parse(e4.d) : {}) : t3.receiverId = e4.r, t3;
          } catch (n3) {
            throw Error(n3);
          }
        } }]), e3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2["default"] = { message: "message", imMessage: "imMessage", userPresence: "userPresence", groupPresence: "groupPresence" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = function l2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : l2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, s2 = n2(24), a2 = (o2 = s2) && o2.__esModule ? o2 : { "default": o2 }, u2 = n2(6);
      var c2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, a2["default"]), r2(t3, [{ key: "validate", value: function(e4) {
          if (i2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4), !u2.calibrator.isDef(e4.file))
            throw Error("file is empty.");
        } }, { key: "setPayload", value: function(e4) {
          i2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4);
        } }]), t3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2["default"] = { "new": "new", sending: "sending", success: "success", fail: "fail" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = function l2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : l2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, s2 = n2(6), a2 = n2(24), u2 = (o2 = a2) && o2.__esModule ? o2 : { "default": o2 };
      var c2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, u2["default"]), r2(t3, [{ key: "validate", value: function(e4) {
          if (i2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4), !s2.calibrator.isDef(e4.file))
            throw Error("file is empty.");
        } }, { key: "setPayload", value: function(e4) {
          i2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4);
        } }]), t3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = function c2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : c2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, s2 = n2(24), a2 = (o2 = s2) && o2.__esModule ? o2 : { "default": o2 };
      var u2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, a2["default"]), r2(t3, [{ key: "validate", value: function(e4) {
          if (i2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4), !(e4.file instanceof File))
            throw Error("wrong file type.");
          if (0 == e4.file.size)
            throw Error("File size is 0.");
          if (e4.file.size > 31457280)
            throw Error("message-length limit 30mib");
        } }, { key: "setPayload", value: function(e4) {
          i2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4), this.payload.contentType = e4.file.type, this.payload.name = e4.file.name, this.payload.size = e4.file.size;
          var n3 = (window.URL || window.webkitURL).createObjectURL(e4.file);
          this.payload.url = n3;
        } }]), t3;
      }();
      t2["default"] = u2;
    }, function(e2, t2) {
      t2.encode = function(e3) {
        var t3 = "";
        for (var n2 in e3)
          e3.hasOwnProperty(n2) && (t3.length && (t3 += "&"), t3 += encodeURIComponent(n2) + "=" + encodeURIComponent(e3[n2]));
        return t3;
      }, t2.decode = function(e3) {
        for (var t3 = {}, n2 = e3.split("&"), o2 = 0, r2 = n2.length; o2 < r2; o2++) {
          var i2 = n2[o2].split("=");
          t3[decodeURIComponent(i2[0])] = decodeURIComponent(i2[1]);
        }
        return t3;
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2.ConversationType = { GROUP: "group", PRIVATE: "private" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = function c2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : c2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, i2 = a2(n2(14)), s2 = a2(n2(2));
      function a2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var u2 = function(e3) {
        function t3(e4) {
          !function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3);
          var n3 = function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
          return n3.file = null, n3.onProgress = null, n3.setFile(e4.file), n3.setOnProgress(e4.onProgress), n3;
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, i2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4);
        } }, { key: "setPayload", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4), this.payload.size = "", this.payload.contentType = "", this.payload.name = "", this.payload.url = "";
        } }, { key: "setType", value: function(e4) {
          this.type = s2["default"].file;
        } }, { key: "setFile", value: function(e4) {
          this.file = e4;
        } }, { key: "setOnProgress", value: function(e4) {
          this.onProgress = e4;
        } }]), t3;
      }();
      t2["default"] = u2;
    }, function(e2, t2) {
      var n2;
      n2 = /* @__PURE__ */ function() {
        return this;
      }();
      try {
        n2 = n2 || new Function("return this")();
      } catch (o2) {
        "object" == typeof window && (n2 = window);
      }
      e2.exports = n2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }();
      var r2 = function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3);
        }
        return o2(e3, [{ key: "upload", value: function(e4) {
          throw Error("Not implementation yet.");
        } }]), e3;
      }();
      t2["default"] = r2;
    }, function(e2, t2, n2) {
      t2.__esModule = true, t2.GoEasyEventCenter = void 0;
      var o2 = n2(105), r2 = function() {
        function e3() {
        }
        return e3.on = function(t3, n3) {
          e3.eventDriver.on(t3, n3);
        }, e3.fire = function(t3, n3) {
          e3.eventDriver.fire(t3, n3);
        }, e3.eventDriver = new o2.EmitterEventDriver(), e3;
      }();
      t2.GoEasyEventCenter = r2;
    }, function(e2, t2, n2) {
      n2(8)("socket.io-parser");
      var o2 = n2(12), r2 = n2(49);
      function i2() {
      }
      t2.protocol = 4, t2.types = ["CONNECT", "DISCONNECT", "EVENT", "ACK", "ERROR", "BINARY_EVENT", "BINARY_ACK"], t2.CONNECT = 0, t2.DISCONNECT = 1, t2.EVENT = 2, t2.ACK = 3, t2.ERROR = 4, t2.BINARY_EVENT = 5, t2.BINARY_ACK = 6, t2.Encoder = i2, t2.Decoder = a2;
      var s2 = t2.ERROR + '"encode error"';
      function a2() {
        this.reconstructor = null;
      }
      function c2(e3) {
        return { type: t2.ERROR, data: "parser error: " + e3 };
      }
      i2.prototype.encode = function(e3, n3) {
        n3([function(e4) {
          var n4 = "" + e4.type;
          t2.BINARY_EVENT !== e4.type && t2.BINARY_ACK !== e4.type || (n4 += e4.attachments + "-");
          e4.nsp && "/" !== e4.nsp && (n4 += e4.nsp + ",");
          null != e4.id && (n4 += e4.id);
          if (null != e4.data) {
            var o3 = function(e5) {
              try {
                return JSON.stringify(e5);
              } catch (t3) {
                return false;
              }
            }(e4.data);
            if (false === o3)
              return s2;
            n4 += o3;
          }
          return n4;
        }(e3)]);
      }, o2(a2.prototype), a2.prototype.add = function(e3) {
        var n3;
        if ("string" != typeof e3)
          throw new Error("Unknown type: " + e3);
        n3 = function(e4) {
          var n4 = 0, o3 = { type: Number(e4.charAt(0)) };
          if (null == t2.types[o3.type])
            return c2("unknown packet type " + o3.type);
          if (t2.BINARY_EVENT === o3.type || t2.BINARY_ACK === o3.type) {
            for (var i3 = ""; "-" !== e4.charAt(++n4) && (i3 += e4.charAt(n4), n4 != e4.length); )
              ;
            if (i3 != Number(i3) || "-" !== e4.charAt(n4))
              throw new Error("Illegal attachments");
            o3.attachments = Number(i3);
          }
          if ("/" === e4.charAt(n4 + 1))
            for (o3.nsp = ""; ++n4; ) {
              var s3 = e4.charAt(n4);
              if ("," === s3)
                break;
              if (o3.nsp += s3, n4 === e4.length)
                break;
            }
          else
            o3.nsp = "/";
          var a3 = e4.charAt(n4 + 1);
          if ("" !== a3 && Number(a3) == a3) {
            for (o3.id = ""; ++n4; ) {
              var s3 = e4.charAt(n4);
              if (null == s3 || Number(s3) != s3) {
                --n4;
                break;
              }
              if (o3.id += e4.charAt(n4), n4 === e4.length)
                break;
            }
            o3.id = Number(o3.id);
          }
          if (e4.charAt(++n4)) {
            var u2 = function(e5) {
              try {
                return JSON.parse(e5);
              } catch (t3) {
                return false;
              }
            }(e4.substr(n4)), l2 = false !== u2 && (o3.type === t2.ERROR || r2(u2));
            if (!l2)
              return c2("invalid payload");
            o3.data = u2;
          }
          return o3;
        }(e3), this.emit("decoded", n3);
      }, a2.prototype.destroy = function() {
        this.reconstructor && this.reconstructor.finishedReconstruction();
      };
    }, function(e2, t2, n2) {
      var o2 = n2(13), r2 = n2(12);
      function i2(e3) {
        this.path = e3.path, this.hostname = e3.hostname, this.port = e3.port, this.secure = e3.secure, this.query = e3.query, this.timestampParam = e3.timestampParam, this.timestampRequests = e3.timestampRequests, this.readyState = "", this.agent = e3.agent || false, this.socket = e3.socket, this.enablesXDR = e3.enablesXDR, this.pfx = e3.pfx, this.key = e3.key, this.passphrase = e3.passphrase, this.cert = e3.cert, this.ca = e3.ca, this.ciphers = e3.ciphers, this.rejectUnauthorized = e3.rejectUnauthorized, this.forceNode = e3.forceNode, this.isReactNative = e3.isReactNative, this.extraHeaders = e3.extraHeaders, this.localAddress = e3.localAddress;
      }
      e2.exports = i2, r2(i2.prototype), i2.prototype.onError = function(e3, t3) {
        var n3 = new Error(e3);
        return n3.type = "TransportError", n3.description = t3, this.emit("error", n3), this;
      }, i2.prototype.open = function() {
        return "closed" !== this.readyState && "" !== this.readyState || (this.readyState = "opening", this.doOpen()), this;
      }, i2.prototype.close = function() {
        return "opening" !== this.readyState && "open" !== this.readyState || (this.doClose(), this.onClose()), this;
      }, i2.prototype.send = function(e3) {
        if ("open" !== this.readyState)
          throw new Error("Transport not open");
        this.write(e3);
      }, i2.prototype.onOpen = function() {
        this.readyState = "open", this.writable = true, this.emit("open");
      }, i2.prototype.onData = function(e3) {
        var t3 = o2.decodePacket(e3, this.socket.binaryType);
        this.onPacket(t3);
      }, i2.prototype.onPacket = function(e3) {
        this.emit("packet", e3);
      }, i2.prototype.onClose = function() {
        this.readyState = "closed", this.emit("close");
      };
    }, function(e2, t2) {
      e2.exports = function(e3, t3) {
        var n2 = function() {
        };
        n2.prototype = t3.prototype, e3.prototype = new n2(), e3.prototype.constructor = e3;
      };
    }, function(e2, t2, n2) {
      var o2, r2 = this && this.__values || function(e3) {
        var t3 = "function" == typeof Symbol && Symbol.iterator, n3 = t3 && e3[t3], o3 = 0;
        if (n3)
          return n3.call(e3);
        if (e3 && "number" == typeof e3.length)
          return { next: function() {
            return e3 && o3 >= e3.length && (e3 = void 0), { value: e3 && e3[o3++], done: !e3 };
          } };
        throw new TypeError(t3 ? "Object is not iterable." : "Symbol.iterator is not defined.");
      };
      t2.__esModule = true, t2.PlatformDetector = t2.Platform = void 0, function(e3) {
        e3.BROWSER = "BROWSER", e3.UNKNOWN = "UNKNOWN", e3.APP_IOS = "APP_IOS", e3.APP_ANDROID = "APP_ANDROID", e3.APPLET_WX = "APPLET_WX", e3.APPLET_ALIPAY = "APPLET_ALIPAY", e3.APPLET_BYTEDANCE = "APPLET_BYTEDANCE";
      }(o2 = t2.Platform || (t2.Platform = {}));
      var i2 = function() {
        function e3() {
          var e4, t3, n3;
          this.platform = null, this.methods = ((e4 = {})[o2.BROWSER] = this.isBrowser, e4[o2.APP_IOS] = this.isAppiOS, e4[o2.APP_ANDROID] = this.isAppAndroid, e4[o2.APPLET_WX] = this.isWXApplet, e4);
          var i3 = this.methods, s2 = Object.keys(i3);
          try {
            for (var a2 = r2(s2), u2 = a2.next(); !u2.done; u2 = a2.next()) {
              var c2 = u2.value;
              if ((0, i3[c2])()) {
                this.platform = c2;
                break;
              }
            }
          } catch (l2) {
            t3 = { error: l2 };
          } finally {
            try {
              u2 && !u2.done && (n3 = a2["return"]) && n3.call(a2);
            } finally {
              if (t3)
                throw t3.error;
            }
          }
          this.platform = this.platform || o2.UNKNOWN, this.platform;
        }
        return e3.currentPlatform = function() {
          return e3.instance.platform;
        }, e3.prototype.isBrowser = function() {
          return "undefined" != typeof navigator && "undefined" != typeof document && !!document.getElementById;
        }, e3.prototype.isAppiOS = function() {
          return "object" == typeof index$1 && !!index$1.getSystemInfoSync && "ios" === index$1.getSystemInfoSync().platform;
        }, e3.prototype.isAppAndroid = function() {
          return "object" == typeof index$1 && !!index$1.getSystemInfoSync && "android" === index$1.getSystemInfoSync().platform;
        }, e3.prototype.isWXApplet = function() {
          return "object" == typeof wx$1 && !!wx$1.getSystemInfoSync && "undefined" == typeof WebSocket && "undefined" == typeof XMLHttpRequest;
        }, e3.prototype.isAlipayApplet = function() {
          return false;
        }, e3.prototype.isBytedanceApplet = function() {
          return false;
        }, e3.prototype.isQQApplet = function() {
          return false;
        }, e3.prototype.isBaiduApplet = function() {
          return false;
        }, e3.instance = new e3(), e3;
      }();
      t2.PlatformDetector = i2;
    }, function(e2, t2, n2) {
      t2.__esModule = true, t2.GoEasyIM = t2.PubSub = t2.MessageStatus = void 0;
      var o2 = n2(10), r2 = n2(7), i2 = n2(9), s2 = n2(108), a2 = n2(0), u2 = n2(133), c2 = n2(11), l2 = n2(134), f2 = n2(135), p2 = n2(136), d2 = n2(137), h2 = n2(139), y2 = n2(141);
      !function(e3) {
        e3["new"] = "new", e3.sending = "sending", e3.success = "success", e3.fail = "fail";
      }(t2.MessageStatus || (t2.MessageStatus = {}));
      var v2 = function() {
        function e3(e4) {
          this.options = null, this.goEasySocket = null, this.publisher = null, this.subscriber = null, this.presence = null, this.histories = null, this.hereNows = null, this.neverConnect = true, this.options = e4;
        }
        return e3.prototype.initialGoEasySocket = function(e4) {
          this.goEasySocket = e4, this.subscriber.initialGoEasySocket(), this.presence.initialGoEasySocket();
        }, e3.prototype.initialBeforeConnect = function() {
          this.neverConnect = false, this.publisher = new p2["default"](this), this.subscriber = new d2["default"](this), this.histories = new l2["default"](this), this.presence = new h2["default"](this), this.hereNows = new f2["default"](this);
        }, e3.prototype.validateOptions = function() {
          var e4 = this.options;
          if (!e4.modules || !e4.modules.includes(u2.ModuleType.PUBSUB))
            throw Error("Invalid options: module '" + u2.ModuleType.PUBSUB + "' is not enabled");
        }, e3.prototype.publish = function(e4) {
          this.validateOptions(), this.publisher.publish(e4);
        }, e3.prototype.subscribe = function(e4) {
          this.validateOptions(), this.subscriber.subscribe(e4);
        }, e3.prototype.unsubscribe = function(e4) {
          this.validateOptions(), this.subscriber.unsubscribe(e4);
        }, e3.prototype.subscribePresence = function(e4) {
          this.validateOptions(), this.presence.subscribePresence(e4);
        }, e3.prototype.unsubscribePresence = function(e4) {
          this.validateOptions(), this.presence.unsubscribePresence(e4);
        }, e3.prototype.history = function(e4) {
          this.validateOptions(), this.histories.get(e4);
        }, e3.prototype.hereNow = function(e4) {
          this.validateOptions(), this.hereNows.byChannel(e4);
        }, e3.prototype.hereNowByUserIds = function(e4) {
          this.validateOptions(), this.hereNows.byUserId(e4);
        }, e3.instance = null, e3;
      }();
      t2.PubSub = v2;
      var b2 = function() {
        function e3(e4) {
          this.options = e4;
        }
        return e3.prototype.initialBeforeConnect = function(e4) {
          c2.im.initialBeforeConnect(e4);
        }, e3.prototype.initialAfterConnect = function() {
          c2.im.initialAfterConnect();
        }, e3.prototype.initialGoEasySocket = function(e4) {
          c2.im.initialGoEasySocket(e4);
        }, e3.prototype.validateOptions = function() {
          var e4 = this.options;
          if (!e4.modules || !e4.modules.includes(u2.ModuleType.IM))
            throw Error("Invalid options: module '" + u2.ModuleType.IM + "' is not enabled");
        }, e3.prototype.validateMessageToData = function(e4) {
          if (!a2.calibrator.isObject(e4.to))
            throw { code: 400, content: "TypeError: to requires an object." };
          if (!a2.calibrator.isObject(e4.to.data))
            throw { code: 400, content: "TypeError: to.data requires an object." };
        }, e3.prototype.on = function(e4, t3) {
          this.validateOptions(), c2.im.on(e4, t3);
        }, e3.prototype.createTextMessage = function(e4) {
          if (this.validateOptions(), this.validateMessageToData(e4), !a2.calibrator.isString(e4.text))
            throw { code: 400, content: "TypeError: text requires string." };
          return c2.im.createTextMessage(e4);
        }, e3.prototype.createImageMessage = function(e4) {
          return this.validateOptions(), this.validateMessageToData(e4), c2.im.createImageMessage(e4);
        }, e3.prototype.createFileMessage = function(e4) {
          return this.validateOptions(), this.validateMessageToData(e4), c2.im.createFileMessage(e4);
        }, e3.prototype.createAudioMessage = function(e4) {
          return this.validateOptions(), this.validateMessageToData(e4), c2.im.createAudioMessage(e4);
        }, e3.prototype.createVideoMessage = function(e4) {
          return this.validateOptions(), this.validateMessageToData(e4), c2.im.createVideoMessage(e4);
        }, e3.prototype.createCustomMessage = function(e4) {
          if (this.validateOptions(), this.validateMessageToData(e4), !a2.calibrator.isObject(e4.payload))
            throw { code: 400, content: "TypeError: payload requires an object." };
          return c2.im.createCustomMessage(e4);
        }, e3.prototype.latestConversations = function(e4) {
          this.validateOptions(), c2.im.latestConversations().then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.removePrivateConversation = function(e4) {
          this.validateOptions(), c2.im.removePrivateConversation(e4.userId).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess();
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.removeGroupConversation = function(e4) {
          this.validateOptions(), c2.im.removeGroupConversation(e4.groupId).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess();
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.history = function(e4) {
          this.validateOptions();
          var t3 = Object.assign(e4, { friendId: e4.userId });
          c2.im.history(t3).then(function(t4) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t4);
          })["catch"](function(t4) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t4);
          });
        }, e3.prototype.upload = function(e4) {
          this.validateOptions(), c2.im.upload(e4.file, e4.name, e4.onProgress).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.sendMessage = function(e4) {
          this.validateOptions(), c2.im.sendMessage(e4.message).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.markGroupMessageAsRead = function(e4) {
          this.validateOptions(), c2.im.groupMarkAsRead(e4.groupId, e4.timestamp).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.markPrivateMessageAsRead = function(e4) {
          this.validateOptions(), c2.im.privateMarkAsRead(e4.userId, e4.timestamp).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.topPrivateConversation = function(e4) {
          this.validateOptions(), c2.im.topPrivateConversation(e4.userId, e4.top).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess();
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.topGroupConversation = function(e4) {
          this.validateOptions(), c2.im.topGroupConversation(e4.groupId, e4.top).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess();
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.subscribeUserPresence = function(e4) {
          this.validateOptions(), c2.im.subscribeUserPresence(e4.userIds).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.unsubscribeUserPresence = function(e4) {
          this.validateOptions(), c2.im.unsubscribeUserPresence(e4.userId).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.hereNow = function(e4) {
          this.validateOptions(), c2.im.hereNow(e4).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.subscribeGroup = function(e4) {
          this.validateOptions(), c2.im.subscribeGroup(e4.groupIds).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.unsubscribeGroup = function(e4) {
          this.validateOptions(), c2.im.unsubscribeGroup(e4.groupId).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.subscribeGroupPresence = function(e4) {
          this.validateOptions(), c2.im.subscribeGroupPresence(e4.groupIds).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.unsubscribeGroupPresence = function(e4) {
          this.validateOptions(), c2.im.unsubscribeGroupPresence(e4.groupId).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.groupHereNow = function(e4) {
          this.validateOptions(), c2.im.groupHereNow(e4.groupId).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.groupOnlineCount = function(e4) {
          this.validateOptions(), c2.im.groupOnlineCount(e4.groupId).then(function(t3) {
            a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess(t3);
          })["catch"](function(t3) {
            a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3;
      }();
      t2.GoEasyIM = b2;
      var m2 = function() {
        function e3(t3) {
          if (this.im = null, this.pubsub = null, this.goEasySocket = null, this.notification = null, null !== e3.instance && e3.instance.getConnectionStatus() !== i2["default"].DISCONNECTED)
            return e3.instance;
          this.validateOptions(t3), this.options = t3, this.pubsub = new v2(this.options), this.im = new b2(this.options), this.notification = new y2.GoEasyNotification(this.options.allowNotification);
        }
        return e3.getInstance = function(t3) {
          return null === e3.instance && (e3.instance = new e3(t3)), e3.instance;
        }, e3.prototype.connect = function(e4) {
          this.getConnectionStatus() !== i2["default"].DISCONNECTED && a2.calibrator.isObject(e4) && a2.calibrator.isFunction(e4.onFailed) ? e4.onFailed({ code: 408, content: "It is already connected, don't try again until disconnect() is called. " }) : (this.confirmUserId(e4), this.pubsub.initialBeforeConnect(), this.im.initialBeforeConnect({ id: e4.id, data: e4.data }), this.goEasySocket = new s2["default"](this.options, e4), this.im.initialGoEasySocket(this.goEasySocket), this.goEasySocket.connect(this.notification), this.pubsub.initialGoEasySocket(this.goEasySocket), this.im.initialAfterConnect());
        }, e3.prototype.disconnect = function(e4) {
          this.goEasySocket.disconnect(e4).then(function() {
            a2.calibrator.isObject(e4) && a2.calibrator.isFunction(e4.onSuccess) && e4.onSuccess();
          })["catch"](function(t3) {
            a2.calibrator.isObject(e4) && a2.calibrator.isFunction(e4.onFailed) && e4.onFailed(t3);
          });
        }, e3.prototype.getConnectionStatus = function() {
          return this.goEasySocket ? this.goEasySocket.getStatus() : i2["default"].DISCONNECTED;
        }, e3.prototype.validateOptions = function(e4) {
          var t3 = "";
          if (!a2.calibrator.isObject(e4))
            throw t3 = "options is require an object.", Error(t3);
          if (!a2.calibrator.isPrimitive(e4.appkey) || 0 == e4.appkey.length)
            throw t3 = "Invalid options:'host' is empty.", Error(t3);
          if (!a2.calibrator.isPrimitive(e4.host) || 0 == e4.host.length)
            throw t3 = "Invalid options:'host' is empty.", Error(t3);
          if (!a2.calibrator.isArray(e4.modules))
            throw t3 = "Invalid options: 'modules' must be nonempty array", Error(t3);
          var n3 = [u2.ModuleType.IM, u2.ModuleType.PUBSUB], o3 = e4.modules.map(function(e5) {
            var o4 = e5.toUpperCase();
            if (!n3.includes(o4))
              throw t3 = "Invalid options: module '" + e5 + "' is not support", Error(t3);
            return o4;
          });
          e4.modules = o3;
        }, e3.prototype.onClickNotification = function(e4) {
          this.notification.onClickNotification(e4);
        }, e3.prototype.confirmUserId = function(e4) {
          if (this.options.modules.includes(u2.ModuleType.IM) && (a2.calibrator.isEmpty(e4.id) || !a2.calibrator.isStringOrNumber(e4.id)))
            throw { code: 400, content: "TypeError: id requires number or string." };
        }, e3.instance = null, e3.version = "2.1.11", e3.IM_EVENT = o2.ImEventType, e3.IM_SCENE = r2.ConversationType, e3;
      }();
      t2["default"] = m2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.eventCenter = void 0;
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(34), i2 = n2(0);
      var s2 = new (function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.subs = null, this.subs = /* @__PURE__ */ Object.create(null);
        }
        return o2(e3, [{ key: "on", value: function(e4, t3) {
          if (!i2.calibrator.isString(e4))
            throw Error("eventType require a string.");
          if (!i2.calibrator.isDef(r2.ImEventType[e4]))
            throw Error("event not found.");
          if (!i2.calibrator.isFunction(t3))
            throw Error("event require a callback.");
          this.subs[e4] = t3;
        } }, { key: "notify", value: function(e4, t3) {
          var n3 = this.subs[e4];
          n3 && n3(t3);
        } }]), e3;
      }())();
      t2.eventCenter = s2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2.ImEventType = { PRIVATE_MESSAGE_RECEIVED: "PRIVATE_MESSAGE_RECEIVED", GROUP_MESSAGE_RECEIVED: "GROUP_MESSAGE_RECEIVED", SYSTEM_MESSAGE_RECEIVED: "SYSTEM_MESSAGE_RECEIVED", CONVERSATIONS_UPDATED: "CONVERSATIONS_UPDATED", CONNECTED: "CONNECTED", CONNECTING: "CONNECTING", DISCONNECTED: "DISCONNECTED", USER_PRESENCE: "USER_PRESENCE", GROUP_PRESENCE: "GROUP_PRESENCE" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e3) {
        return typeof e3;
      } : function(e3) {
        return e3 && "function" == typeof Symbol && e3.constructor === Symbol && e3 !== Symbol.prototype ? "symbol" : typeof e3;
      }, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }();
      var i2 = new (function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3);
        }
        return r2(e3, [{ key: "isUndef", value: function(e4) {
          return e4 === void 0 || null === e4;
        } }, { key: "isTrue", value: function(e4) {
          return true === e4;
        } }, { key: "isFalse", value: function(e4) {
          return false === e4;
        } }, { key: "isPrimitive", value: function(e4) {
          return "string" == typeof e4 || "number" == typeof e4 || "symbol" === (void 0 === e4 ? "undefined" : o2(e4)) || "boolean" == typeof e4;
        } }, { key: "isDef", value: function(e4) {
          return e4 !== void 0 && null !== e4;
        } }, { key: "isObject", value: function(e4) {
          return null !== e4 && "object" === (void 0 === e4 ? "undefined" : o2(e4));
        } }, { key: "isPlainObject", value: function(e4) {
          return "[object Object]" === Object.prototype.toString.call(e4);
        } }, { key: "isRegExp", value: function(e4) {
          return "[object RegExp]" === Object.prototype.toString.call(e4);
        } }, { key: "isValidArrayIndex", value: function(e4) {
          var t3 = parseFloat(String(e4));
          return t3 >= 0 && Math.floor(t3) === t3 && isFinite(e4);
        } }, { key: "isStringOrNumber", value: function(e4) {
          return "string" == typeof e4 || "number" == typeof e4;
        } }, { key: "isString", value: function(e4) {
          return "string" == typeof e4;
        } }, { key: "isNumber", value: function(e4) {
          return "number" == typeof e4;
        } }, { key: "isArray", value: function(e4) {
          return "[object Array]" == Object.prototype.toString.call(e4);
        } }, { key: "isEmpty", value: function(e4) {
          return this.isArray(e4) ? 0 == e4.length : this.isObject(e4) ? !this.isDef(e4) : !this.isNumber(e4) && (this.isString(e4) ? "" == e4.trim() : !this.isDef(e4));
        } }, { key: "isNative", value: function(e4) {
          return "function" == typeof e4 && /native code/.test(e4.toString());
        } }, { key: "isFunction", value: function(e4) {
          return "function" == typeof e4;
        } }]), e3;
      }())();
      t2.calibrator = i2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.GoEasyDomainNumber = void 0;
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(66), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 }, a2 = n2(37);
      var u2 = function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3);
        }
        return r2(e3, null, [{ key: "refreshNumber", value: function() {
          var t3 = e3.GOEASY_DOMAIN_NUMBER, n3 = a2.LocalStorageDispatcher.localStorage(), o3 = Math.floor(Math.random() * (s2["default"].maxNumber - 1) + 1);
          return null !== n3 && (o3 = parseInt(n3.get(t3)) || o3), o3 > 0 && o3 < s2["default"].maxNumber ? o3 += 1 : o3 == s2["default"].maxNumber && (o3 = 1), null !== n3 && n3.put(t3, o3), o3;
        } }]), e3;
      }();
      u2.GOEASY_DOMAIN_NUMBER = "GOEASY_DOMAIN_NUMBER", t2.GoEasyDomainNumber = u2;
    }, function(e2, t2, n2) {
      var o2 = this && this.__values || function(e3) {
        var t3 = "function" == typeof Symbol && Symbol.iterator, n3 = t3 && e3[t3], o3 = 0;
        if (n3)
          return n3.call(e3);
        if (e3 && "number" == typeof e3.length)
          return { next: function() {
            return e3 && o3 >= e3.length && (e3 = void 0), { value: e3 && e3[o3++], done: !e3 };
          } };
        throw new TypeError(t3 ? "Object is not iterable." : "Symbol.iterator is not defined.");
      };
      t2.__esModule = true, t2.LocalStorageDispatcher = void 0;
      var r2 = n2(67), i2 = function() {
        function e3() {
          this.domain = null;
          this.domain = "undefined" != typeof location && /^(?:[A-za-z0-9-]+\.)+[A-za-z]{2,4}(?:[\/\?#][\/=\?%\-&~`@[\]\':+!\.#\w]*)?$/.test(location.host) ? location.host.split(".").slice(-2).join(".") : null;
        }
        return e3.prototype.get = function(e4) {
          var t3 = r2.Cookie.get(e4) || null;
          return JSON.parse(t3);
        }, e3.prototype.put = function(e4, t3) {
          var n3 = new Date(2030, 12, 31, 0, 0, 0, 0), o3 = this.domain;
          r2.Cookie.set(e4, JSON.stringify(t3), n3, o3);
        }, e3.prototype.remove = function(e4) {
          var t3 = this.domain;
          r2.Cookie.remove(e4, t3);
        }, e3.prototype.support = function() {
          return navigator && true === navigator.cookieEnabled;
        }, e3;
      }(), s2 = function() {
        function e3() {
        }
        return e3.prototype.get = function(e4) {
          var t3 = localStorage.getItem(e4);
          return JSON.parse(t3);
        }, e3.prototype.put = function(e4, t3) {
          var n3 = localStorage.setItem(e4, JSON.stringify(t3));
          JSON.stringify(n3);
        }, e3.prototype.remove = function(e4) {
          localStorage.removeItem(e4);
        }, e3.prototype.support = function() {
          return !("undefined" == typeof localStorage || !localStorage.setItem);
        }, e3;
      }(), a2 = function() {
        function e3() {
        }
        return e3.prototype.get = function(e4) {
          var t3 = index$1.getStorageSync(e4) || null;
          return JSON.parse(t3);
        }, e3.prototype.put = function(e4, t3) {
          index$1.setStorageSync(e4, JSON.stringify(t3));
        }, e3.prototype.remove = function(e4) {
          index$1.removeStorageSync(e4);
        }, e3.prototype.support = function() {
          return !("object" != typeof index$1 || !index$1.getStorageSync);
        }, e3;
      }(), u2 = function() {
        function e3() {
        }
        return e3.prototype.get = function(e4) {
          var t3 = wx$1.getStorageSync(e4) || null;
          return JSON.parse(t3);
        }, e3.prototype.put = function(e4, t3) {
          wx$1.setStorageSync(e4, JSON.stringify(t3));
        }, e3.prototype.remove = function(e4) {
          wx$1.removeStorageSync(e4);
        }, e3.prototype.support = function() {
          return !("object" != typeof wx$1 || !wx$1.getStorageSync);
        }, e3;
      }(), c2 = function() {
        function e3() {
          this.supportedStorage = null;
          var t3 = e3.storages;
          t3.push(new a2()), t3.push(new s2()), t3.push(new u2()), t3.push(new i2()), this.dispatch(), this.supportedStorage;
        }
        return e3.localStorage = function() {
          return this.instance.supportedStorage;
        }, e3.prototype.dispatch = function() {
          var t3, n3;
          try {
            for (var r3 = o2(e3.storages), i3 = r3.next(); !i3.done; i3 = r3.next()) {
              var s3 = i3.value;
              if (s3.support()) {
                this.supportedStorage = s3;
                break;
              }
            }
          } catch (a3) {
            t3 = { error: a3 };
          } finally {
            try {
              i3 && !i3.done && (n3 = r3["return"]) && n3.call(r3);
            } finally {
              if (t3)
                throw t3.error;
            }
          }
        }, e3.storages = new Array(), e3.instance = new e3(), e3;
      }();
      t2.LocalStorageDispatcher = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.Conversion = void 0;
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(23), s2 = n2(11), a2 = n2(16), u2 = (o2 = a2) && o2.__esModule ? o2 : { "default": o2 };
      t2.Conversion = function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.type = "", this.lastMessage = null, this.unread = 0, this.top = false, this.data = null, this.lc = 0, this.lm = 0;
        }
        return r2(e3, null, [{ key: "buildByInMessage", value: function(t3) {
          var n3 = new e3();
          return n3.data = {}, n3.type = t3.t, n3.lastMessage = u2["default"].assemble(t3), n3.lc = n3.lastMessage.timestamp - 1, n3.lm = n3.lastMessage.timestamp, n3.unread = 0, t3.t == i2.ConversationType.GROUP ? n3.groupId = t3.r : s2.IM.userId == t3.r ? n3.userId = t3.s : n3.userId = t3.r, n3;
        } }, { key: "buildByOutMessage", value: function(t3, n3, o3, r3) {
          var s3 = new e3();
          return s3.type = n3, s3.lastMessage = t3, s3.lm = s3.lastMessage.timestamp, s3.lc = s3.lm, s3.unread = 0, n3 == i2.ConversationType.GROUP ? (s3.groupId = o3, s3.lastMessage.groupId = o3) : (s3.userId = o3, s3.lastMessage.receiverId = o3), s3;
        } }, { key: "buildByConversation", value: function(t3, n3) {
          var o3 = new e3();
          o3.type = n3.t, n3.lmsg.t = n3.t, o3.lastMessage = u2["default"].assemble(n3.lmsg), o3.unread = 0, o3.lc = n3.lcts, o3.lm = o3.lastMessage.timestamp, o3.top = n3.top || false;
          var r3 = n3.d ? JSON.parse(n3.d) : {};
          return o3.data = r3, n3.t == i2.ConversationType.GROUP ? (o3.groupId = n3.g, t3.putGroupData(o3.groupId, r3)) : (o3.userId = n3.uid, t3.putUserData(o3.userId, r3), s2.IM.userId == n3.lmsg.s ? o3.lastMessage.senderData = s2.IM.userData : o3.lastMessage.senderData = r3), o3;
        } }]), e3;
      }();
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = a2(n2(14)), i2 = a2(n2(2)), s2 = n2(0);
      function a2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var u2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, r2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          if (s2.calibrator.isEmpty(e4.text) || "" == e4.text.trim())
            throw Error("text is empty");
        } }, { key: "setType", value: function(e4) {
          this.type = i2["default"].text;
        } }, { key: "setPayload", value: function(e4) {
          (function n3(e5, t4, o3) {
            null === e5 && (e5 = Function.prototype);
            var r3 = Object.getOwnPropertyDescriptor(e5, t4);
            if (r3 === void 0) {
              var i3 = Object.getPrototypeOf(e5);
              return null === i3 ? void 0 : n3(i3, t4, o3);
            }
            if ("value" in r3)
              return r3.value;
            var s3 = r3.get;
            return s3 === void 0 ? void 0 : s3.call(o3);
          })(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4), this.payload.text = e4.text;
        } }]), t3;
      }();
      t2["default"] = u2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }();
      var r2 = function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3);
        }
        return o2(e3, [{ key: "build", value: function() {
          throw Error("Not implementation yet.");
        } }]), e3;
      }();
      t2["default"] = r2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = u2(n2(42)), i2 = u2(n2(2)), s2 = u2(n2(43)), a2 = u2(n2(40));
      function u2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var c2 = function(e3) {
        function t3(e4) {
          !function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3);
          var n3 = function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this));
          return n3.im = null, n3.goEasyUploader = new s2["default"](e4), n3;
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, a2["default"]), o2(t3, [{ key: "build", value: function(e4) {
          var t4 = this;
          return new Promise(function(n3, o3) {
            var i3 = new r2["default"]();
            t4.upload(e4).then(function(t5) {
              var o4 = t5.content, r3 = o4 === void 0 ? {} : o4;
              (i3 = e4.payload).url = r3.url, i3.name = r3.newFileName, n3(i3);
            })["catch"](function(e5) {
              o3(e5);
            });
          });
        } }, { key: "upload", value: function(e4) {
          var t4 = e4.type == i2["default"].video ? e4.payload.video.name : e4.payload.name;
          return this.goEasyUploader.upload(e4.file, t4, e4.onProgress, e4.type);
        } }]), t3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2["default"] = function o2(e3) {
        !function(e4, t3) {
          if (!(e4 instanceof t3))
            throw new TypeError("Cannot call a class as a function");
        }(this, o2);
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(86), s2 = n2(90), a2 = (o2 = s2) && o2.__esModule ? o2 : { "default": o2 };
      var u2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.requestBuilder = null, this.fileUploader = i2.fileUploader, this.requestBuilder = new a2["default"](t3);
        }
        return r2(e3, [{ key: "upload", value: function(e4, t3, n3, o3) {
          var r3 = this;
          return new Promise(function(i3, s3) {
            r3.requestBuilder.build(e4, t3, o3).then(function(e5) {
              i3(r3.doUpload(e5, n3));
            })["catch"](function(e5) {
              s3(e5);
            });
          });
        } }, { key: "customizeUpload", value: function(e4, t3) {
          this.doUpload(e4, t3);
        } }, { key: "doUpload", value: function(e4, t3) {
          return this.fileUploader.upload(e4, t3);
        } }]), e3;
      }();
      t2["default"] = u2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2["default"] = function o2(e3, t3, n3, r2, i2) {
        !function(e4, t4) {
          if (!(e4 instanceof t4))
            throw new TypeError("Cannot call a class as a function");
        }(this, o2), this.host = "", this.headers = {}, this.parameters = {}, this.file = {}, this.payload = {}, this.host = e3, this.headers = t3, this.parameters = n3, this.file = r2, this.payload = i2;
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }();
      var r2 = function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3);
        }
        return o2(e3, [{ key: "build", value: function(e4, t3) {
        } }, { key: "newFileName", value: function(e4) {
          return e4 && e4.newFilename || "";
        } }]), e3;
      }();
      t2["default"] = r2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2.IM_INTERNAL_EVENTS = { IM_INTERNAL: "IM_INTERNAL_", MESSAGE_RECEIVED: "IM_INTERNAL_MESSAGE_RECEIVED" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = c2(n2(9)), i2 = c2(n2(1)), s2 = c2(n2(109)), a2 = c2(n2(110)), u2 = n2(0);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.io = a2["default"], this.status = r2["default"].DISCONNECTED, this.permissions = [i2["default"].NONE], this.emitter = null, this.connectedObservers = [], this.disconnectedObservers = [], this.emitter = new s2["default"](this);
        }
        return o2(e3, [{ key: "connect", value: function() {
          this.status = r2["default"].CONNECTING;
        } }, { key: "emit", value: function(e4) {
          this.emitter.emit(e4);
        } }, { key: "doEmit", value: function(e4, t3, n3) {
        } }, { key: "on", value: function(e4, t3) {
          this.io.on(e4, t3);
        } }, { key: "disconnect", value: function() {
          this.io.disconnect();
        } }, { key: "getStatus", value: function() {
          return this.status;
        } }, { key: "addConnectedObserver", value: function(e4) {
          u2.calibrator.isFunction(e4) && this.connectedObservers.push(e4);
        } }, { key: "addDisconnectedObserver", value: function(e4) {
          u2.calibrator.isFunction(e4) && this.disconnectedObservers.push(e4);
        } }, { key: "notify", value: function(e4, t3) {
          for (var n3 = 0; n3 < e4.length; n3++)
            e4[n3](t3);
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2) {
      var n2 = /^(?:(?![^:@]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@]*)(?::([^:@]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/, o2 = ["source", "protocol", "authority", "userInfo", "user", "password", "host", "port", "relative", "path", "directory", "file", "query", "anchor"];
      e2.exports = function(e3) {
        var t3 = e3, r2 = e3.indexOf("["), i2 = e3.indexOf("]");
        -1 != r2 && -1 != i2 && (e3 = e3.substring(0, r2) + e3.substring(r2, i2).replace(/:/g, ";") + e3.substring(i2, e3.length));
        for (var s2 = n2.exec(e3 || ""), a2 = {}, u2 = 14; u2--; )
          a2[o2[u2]] = s2[u2] || "";
        return -1 != r2 && -1 != i2 && (a2.source = t3, a2.host = a2.host.substring(1, a2.host.length - 1).replace(/;/g, ":"), a2.authority = a2.authority.replace("[", "").replace("]", "").replace(/;/g, ":"), a2.ipv6uri = true), a2;
      };
    }, function(e2, t2) {
      var n2 = {}.toString;
      e2.exports = Array.isArray || function(e3) {
        return "[object Array]" == n2.call(e3);
      };
    }, function(e2, t2, n2) {
      var o2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e3) {
        return typeof e3;
      } : function(e3) {
        return e3 && "function" == typeof Symbol && e3.constructor === Symbol && e3 !== Symbol.prototype ? "symbol" : typeof e3;
      }, r2 = n2(112), i2 = n2(56), s2 = n2(12), a2 = n2(28), u2 = n2(57), c2 = n2(58), l2 = (n2(8)("socket.io-client:manager"), n2(55)), f2 = n2(128), p2 = n2(36).GoEasyDomainNumber, d2 = Object.prototype.hasOwnProperty;
      function h2(e3, t3) {
        if (!(this instanceof h2))
          return new h2(e3, t3);
        e3 && "object" === (void 0 === e3 ? "undefined" : o2(e3)) && (t3 = e3, e3 = void 0), (t3 = t3 || {}).path = t3.path || "/socket.io", this.nsps = {}, this.subs = [], this.opts = t3, this.reconnection(false !== t3.reconnection), this.reconnectionAttempts(t3.reconnectionAttempts || Infinity), this.reconnectionDelay(t3.reconnectionDelay || 1e3), this.reconnectionDelayMax(t3.reconnectionDelayMax || 5e3), this.randomizationFactor(t3.randomizationFactor || 0.5), this.backoff = new f2({ min: this.reconnectionDelay(), max: this.reconnectionDelayMax(), jitter: this.randomizationFactor() }), this.timeout(null == t3.timeout ? 2e4 : t3.timeout), this.readyState = "closed", this.uri = e3, this.connecting = [], this.lastPing = null, this.encoding = false, this.packetBuffer = [];
        var n3 = t3.parser || a2;
        this.encoder = new n3.Encoder(), this.decoder = new n3.Decoder(), this.autoConnect = false !== t3.autoConnect, this.autoConnect && this.open();
      }
      function y2() {
        var e3 = false;
        return "object" === ("undefined" == typeof index$1 ? "undefined" : o2(index$1)) && index$1.getSystemInfo && (e3 = true), e3 && true === getApp().uniAppRunningBackend;
      }
      e2.exports = h2, h2.prototype.emitAll = function() {
        for (var e3 in this.emit.apply(this, arguments), this.nsps)
          d2.call(this.nsps, e3) && this.nsps[e3].emit.apply(this.nsps[e3], arguments);
      }, h2.prototype.updateSocketIds = function() {
        for (var e3 in this.nsps)
          d2.call(this.nsps, e3) && (this.nsps[e3].id = this.generateId(e3));
      }, h2.prototype.generateId = function(e3) {
        return ("/" === e3 ? "" : e3 + "#") + this.engine.id;
      }, s2(h2.prototype), h2.prototype.reconnection = function(e3) {
        return arguments.length ? (this._reconnection = !!e3, this) : this._reconnection;
      }, h2.prototype.reconnectionAttempts = function(e3) {
        return arguments.length ? (this._reconnectionAttempts = e3, this) : this._reconnectionAttempts;
      }, h2.prototype.reconnectionDelay = function(e3) {
        return arguments.length ? (this._reconnectionDelay = e3, this.backoff && this.backoff.setMin(e3), this) : this._reconnectionDelay;
      }, h2.prototype.randomizationFactor = function(e3) {
        return arguments.length ? (this._randomizationFactor = e3, this.backoff && this.backoff.setJitter(e3), this) : this._randomizationFactor;
      }, h2.prototype.reconnectionDelayMax = function(e3) {
        return arguments.length ? (this._reconnectionDelayMax = e3, this.backoff && this.backoff.setMax(e3), this) : this._reconnectionDelayMax;
      }, h2.prototype.timeout = function(e3) {
        return arguments.length ? (this._timeout = e3, this) : this._timeout;
      }, h2.prototype.maybeReconnectOnOpen = function() {
        !this.reconnecting && this._reconnection && 0 === this.backoff.attempts && this.reconnect();
      }, h2.prototype.open = h2.prototype.connect = function(e3, t3) {
        if (this.readyState, ~this.readyState.indexOf("open"))
          return this;
        this.uri, this.engine = r2(this.uri, this.opts);
        var n3 = this.engine, o3 = this;
        this.readyState = "opening", this.skipReconnect = false;
        var i3 = u2(n3, "open", function() {
          o3.onopen(), e3 && e3();
        }), s3 = u2(n3, "error", function(t4) {
          if ("undefined" != typeof window) {
            var n4 = parseInt(o3.uri.match(/[1-9][0-9]*/g)[0]), r3 = p2.refreshNumber();
            o3.uri = o3.uri.replace(n4, r3);
          }
          if (o3.cleanup(), o3.readyState = "closed", o3.emitAll("connect_error", t4), e3) {
            var i4 = new Error("Connection error");
            i4.data = t4, e3(i4);
          } else
            o3.maybeReconnectOnOpen();
        });
        if (false !== this._timeout) {
          var a3 = this._timeout, c3 = setTimeout(function() {
            i3.destroy(), n3.close(), n3.emit("error", "timeout"), o3.emitAll("connect_timeout", a3);
          }, a3);
          this.subs.push({ destroy: function() {
            clearTimeout(c3);
          } });
        }
        return this.subs.push(i3), this.subs.push(s3), this;
      }, h2.prototype.onopen = function() {
        this.cleanup(), this.readyState = "open", this.emit("open");
        var e3 = this.engine;
        this.subs.push(u2(e3, "data", c2(this, "ondata"))), this.subs.push(u2(e3, "ping", c2(this, "onping"))), this.subs.push(u2(e3, "pong", c2(this, "onpong"))), this.subs.push(u2(e3, "error", c2(this, "onerror"))), this.subs.push(u2(e3, "close", c2(this, "onclose"))), this.subs.push(u2(this.decoder, "decoded", c2(this, "ondecoded")));
      }, h2.prototype.onping = function() {
        this.lastPing = /* @__PURE__ */ new Date(), this.emitAll("ping");
      }, h2.prototype.onpong = function() {
        this.emitAll("pong", /* @__PURE__ */ new Date() - this.lastPing);
      }, h2.prototype.ondata = function(e3) {
        this.decoder.add(e3);
      }, h2.prototype.ondecoded = function(e3) {
        this.emit("packet", e3);
      }, h2.prototype.onerror = function(e3) {
        this.emitAll("error", e3);
      }, h2.prototype.socket = function(e3, t3) {
        var n3 = this.nsps[e3];
        if (!n3) {
          n3 = new i2(this, e3, t3), this.nsps[e3] = n3;
          var o3 = this;
          n3.on("connecting", r3), n3.on("connect", function() {
            n3.id = o3.generateId(e3);
          }), this.autoConnect && r3();
        }
        function r3() {
          ~l2(o3.connecting, n3) || o3.connecting.push(n3);
        }
        return n3;
      }, h2.prototype.destroy = function(e3) {
        var t3 = l2(this.connecting, e3);
        ~t3 && this.connecting.splice(t3, 1), this.connecting.length || this.close();
      }, h2.prototype.packet = function(e3) {
        var t3 = this;
        e3.query && 0 === e3.type && (e3.nsp += "?" + e3.query), t3.encoding ? t3.packetBuffer.push(e3) : (t3.encoding = true, this.encoder.encode(e3, function(n3) {
          for (var o3 = 0; o3 < n3.length; o3++)
            t3.engine.write(n3[o3], e3.options);
          t3.encoding = false, t3.processPacketQueue();
        }));
      }, h2.prototype.processPacketQueue = function() {
        if (this.packetBuffer.length > 0 && !this.encoding) {
          var e3 = this.packetBuffer.shift();
          this.packet(e3);
        }
      }, h2.prototype.cleanup = function() {
        for (var e3 = this.subs.length, t3 = 0; t3 < e3; t3++) {
          this.subs.shift().destroy();
        }
        this.packetBuffer = [], this.encoding = false, this.lastPing = null, this.decoder.destroy();
      }, h2.prototype.close = h2.prototype.disconnect = function() {
        this.skipReconnect = true, this.reconnecting = false, "opening" === this.readyState && this.cleanup(), this.backoff.reset(), this.readyState = "closed", this.engine && this.engine.close();
      }, h2.prototype.onclose = function(e3) {
        this.cleanup(), this.backoff.reset(), this.readyState = "closed", this.emit("close", e3), this._reconnection && !this.skipReconnect && this.reconnect();
      }, h2.prototype.reconnect = function() {
        if (y2(), this.reconnecting || this.skipReconnect)
          return this;
        var e3 = this;
        if (this.backoff.attempts >= this._reconnectionAttempts)
          this.backoff.reset(), this.emitAll("reconnect_failed"), this.reconnecting = false;
        else {
          var t3 = this.backoff.duration();
          this.reconnecting = true;
          var n3 = setTimeout(function() {
            e3.skipReconnect || (e3.emitAll("reconnect_attempt", e3.backoff.attempts), e3.emitAll("reconnecting", e3.backoff.attempts), e3.skipReconnect || (y2() ? (e3.reconnecting = false, e3.reconnect(), e3.emitAll("reconnect_error", "Uniapp running backend, skipped reconnect...")) : e3.open(function(t4) {
              t4 ? (e3.reconnecting = false, e3.reconnect(), e3.emitAll("reconnect_error", t4.data)) : e3.onreconnect();
            })));
          }, t3);
          this.subs.push({ destroy: function() {
            clearTimeout(n3);
          } });
        }
      }, h2.prototype.onreconnect = function() {
        var e3 = this.backoff.attempts;
        this.reconnecting = false, this.backoff.reset(), this.updateSocketIds(), this.emitAll("reconnect", e3);
      };
    }, function(e2, t2, n2) {
      var o2 = n2(114), r2 = n2(125);
      t2.polling = function(e3) {
        var t3 = false, n3 = false;
        e3.jsonp;
        if ("undefined" != typeof location) {
          var r3 = "https:" === location.protocol, i2 = location.port;
          i2 || (i2 = r3 ? 443 : 80), t3 = e3.hostname !== location.hostname || i2 !== e3.port, n3 = e3.secure !== r3;
        }
        return e3.xdomain = t3, e3.xscheme = n3, new o2(e3);
      }, t2.websocket = r2;
    }, function(e2, t2, n2) {
      (function(t3) {
        var o2 = n2(49), r2 = Object.prototype.toString, i2 = "function" == typeof Blob || "undefined" != typeof Blob && "[object BlobConstructor]" === r2.call(Blob), s2 = "function" == typeof File || "undefined" != typeof File && "[object FileConstructor]" === r2.call(File);
        e2.exports = function a2(e3) {
          if (!e3 || "object" != typeof e3)
            return false;
          if (o2(e3)) {
            for (var n3 = 0, r3 = e3.length; n3 < r3; n3++)
              if (a2(e3[n3]))
                return true;
            return false;
          }
          if ("function" == typeof t3 && t3.isBuffer && t3.isBuffer(e3) || "function" == typeof ArrayBuffer && e3 instanceof ArrayBuffer || i2 && e3 instanceof Blob || s2 && e3 instanceof File)
            return true;
          if (e3.toJSON && "function" == typeof e3.toJSON && 1 === arguments.length)
            return a2(e3.toJSON(), true);
          for (var u2 in e3)
            if (Object.prototype.hasOwnProperty.call(e3, u2) && a2(e3[u2]))
              return true;
          return false;
        };
      }).call(this, n2(53).Buffer);
    }, function(e2, t2, n2) {
      (function(e3) {
        /*!
         * The buffer module from node.js, for the browser.
         *
         * @author   Feross Aboukhadijeh <http://feross.org>
         * @license  MIT
         */
        var o2 = n2(117), r2 = n2(118), i2 = n2(119);
        function s2() {
          return u2.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823;
        }
        function a2(e4, t3) {
          if (s2() < t3)
            throw new RangeError("Invalid typed array length");
          return u2.TYPED_ARRAY_SUPPORT ? (e4 = new Uint8Array(t3)).__proto__ = u2.prototype : (null === e4 && (e4 = new u2(t3)), e4.length = t3), e4;
        }
        function u2(e4, t3, n3) {
          if (!(u2.TYPED_ARRAY_SUPPORT || this instanceof u2))
            return new u2(e4, t3, n3);
          if ("number" == typeof e4) {
            if ("string" == typeof t3)
              throw new Error("If encoding is specified then the first argument must be a string");
            return f2(this, e4);
          }
          return c2(this, e4, t3, n3);
        }
        function c2(e4, t3, n3, o3) {
          if ("number" == typeof t3)
            throw new TypeError('"value" argument must not be a number');
          return "undefined" != typeof ArrayBuffer && t3 instanceof ArrayBuffer ? function(e5, t4, n4, o4) {
            if (t4.byteLength, n4 < 0 || t4.byteLength < n4)
              throw new RangeError("'offset' is out of bounds");
            if (t4.byteLength < n4 + (o4 || 0))
              throw new RangeError("'length' is out of bounds");
            t4 = n4 === void 0 && o4 === void 0 ? new Uint8Array(t4) : o4 === void 0 ? new Uint8Array(t4, n4) : new Uint8Array(t4, n4, o4);
            u2.TYPED_ARRAY_SUPPORT ? (e5 = t4).__proto__ = u2.prototype : e5 = p2(e5, t4);
            return e5;
          }(e4, t3, n3, o3) : "string" == typeof t3 ? function(e5, t4, n4) {
            "string" == typeof n4 && "" !== n4 || (n4 = "utf8");
            if (!u2.isEncoding(n4))
              throw new TypeError('"encoding" must be a valid string encoding');
            var o4 = 0 | h2(t4, n4), r3 = (e5 = a2(e5, o4)).write(t4, n4);
            r3 !== o4 && (e5 = e5.slice(0, r3));
            return e5;
          }(e4, t3, n3) : function(e5, t4) {
            if (u2.isBuffer(t4)) {
              var n4 = 0 | d2(t4.length);
              return 0 === (e5 = a2(e5, n4)).length ? e5 : (t4.copy(e5, 0, 0, n4), e5);
            }
            if (t4) {
              if ("undefined" != typeof ArrayBuffer && t4.buffer instanceof ArrayBuffer || "length" in t4)
                return "number" != typeof t4.length || (o4 = t4.length) != o4 ? a2(e5, 0) : p2(e5, t4);
              if ("Buffer" === t4.type && i2(t4.data))
                return p2(e5, t4.data);
            }
            var o4;
            throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
          }(e4, t3);
        }
        function l2(e4) {
          if ("number" != typeof e4)
            throw new TypeError('"size" argument must be a number');
          if (e4 < 0)
            throw new RangeError('"size" argument must not be negative');
        }
        function f2(e4, t3) {
          if (l2(t3), e4 = a2(e4, t3 < 0 ? 0 : 0 | d2(t3)), !u2.TYPED_ARRAY_SUPPORT)
            for (var n3 = 0; n3 < t3; ++n3)
              e4[n3] = 0;
          return e4;
        }
        function p2(e4, t3) {
          var n3 = t3.length < 0 ? 0 : 0 | d2(t3.length);
          e4 = a2(e4, n3);
          for (var o3 = 0; o3 < n3; o3 += 1)
            e4[o3] = 255 & t3[o3];
          return e4;
        }
        function d2(e4) {
          if (e4 >= s2())
            throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + s2().toString(16) + " bytes");
          return 0 | e4;
        }
        function h2(e4, t3) {
          if (u2.isBuffer(e4))
            return e4.length;
          if ("undefined" != typeof ArrayBuffer && "function" == typeof ArrayBuffer.isView && (ArrayBuffer.isView(e4) || e4 instanceof ArrayBuffer))
            return e4.byteLength;
          "string" != typeof e4 && (e4 = "" + e4);
          var n3 = e4.length;
          if (0 === n3)
            return 0;
          for (var o3 = false; ; )
            switch (t3) {
              case "ascii":
              case "latin1":
              case "binary":
                return n3;
              case "utf8":
              case "utf-8":
              case void 0:
                return q2(e4).length;
              case "ucs2":
              case "ucs-2":
              case "utf16le":
              case "utf-16le":
                return 2 * n3;
              case "hex":
                return n3 >>> 1;
              case "base64":
                return L2(e4).length;
              default:
                if (o3)
                  return q2(e4).length;
                t3 = ("" + t3).toLowerCase(), o3 = true;
            }
        }
        function y2(e4, t3, n3) {
          var o3 = e4[t3];
          e4[t3] = e4[n3], e4[n3] = o3;
        }
        function v2(e4, t3, n3, o3, r3) {
          if (0 === e4.length)
            return -1;
          if ("string" == typeof n3 ? (o3 = n3, n3 = 0) : n3 > 2147483647 ? n3 = 2147483647 : n3 < -2147483648 && (n3 = -2147483648), n3 = +n3, isNaN(n3) && (n3 = r3 ? 0 : e4.length - 1), n3 < 0 && (n3 = e4.length + n3), n3 >= e4.length) {
            if (r3)
              return -1;
            n3 = e4.length - 1;
          } else if (n3 < 0) {
            if (!r3)
              return -1;
            n3 = 0;
          }
          if ("string" == typeof t3 && (t3 = u2.from(t3, o3)), u2.isBuffer(t3))
            return 0 === t3.length ? -1 : b2(e4, t3, n3, o3, r3);
          if ("number" == typeof t3)
            return t3 &= 255, u2.TYPED_ARRAY_SUPPORT && "function" == typeof Uint8Array.prototype.indexOf ? r3 ? Uint8Array.prototype.indexOf.call(e4, t3, n3) : Uint8Array.prototype.lastIndexOf.call(e4, t3, n3) : b2(e4, [t3], n3, o3, r3);
          throw new TypeError("val must be string, number or Buffer");
        }
        function b2(e4, t3, n3, o3, r3) {
          var i3, s3 = 1, a3 = e4.length, u3 = t3.length;
          if (o3 !== void 0 && ("ucs2" === (o3 = String(o3).toLowerCase()) || "ucs-2" === o3 || "utf16le" === o3 || "utf-16le" === o3)) {
            if (e4.length < 2 || t3.length < 2)
              return -1;
            s3 = 2, a3 /= 2, u3 /= 2, n3 /= 2;
          }
          function c3(e5, t4) {
            return 1 === s3 ? e5[t4] : e5.readUInt16BE(t4 * s3);
          }
          if (r3) {
            var l3 = -1;
            for (i3 = n3; i3 < a3; i3++)
              if (c3(e4, i3) === c3(t3, -1 === l3 ? 0 : i3 - l3)) {
                if (-1 === l3 && (l3 = i3), i3 - l3 + 1 === u3)
                  return l3 * s3;
              } else
                -1 !== l3 && (i3 -= i3 - l3), l3 = -1;
          } else
            for (n3 + u3 > a3 && (n3 = a3 - u3), i3 = n3; i3 >= 0; i3--) {
              for (var f3 = true, p3 = 0; p3 < u3; p3++)
                if (c3(e4, i3 + p3) !== c3(t3, p3)) {
                  f3 = false;
                  break;
                }
              if (f3)
                return i3;
            }
          return -1;
        }
        function m2(e4, t3, n3, o3) {
          n3 = Number(n3) || 0;
          var r3 = e4.length - n3;
          o3 ? (o3 = Number(o3)) > r3 && (o3 = r3) : o3 = r3;
          var i3 = t3.length;
          if (i3 % 2 != 0)
            throw new TypeError("Invalid hex string");
          o3 > i3 / 2 && (o3 = i3 / 2);
          for (var s3 = 0; s3 < o3; ++s3) {
            var a3 = parseInt(t3.substr(2 * s3, 2), 16);
            if (isNaN(a3))
              return s3;
            e4[n3 + s3] = a3;
          }
          return s3;
        }
        function g2(e4, t3, n3, o3) {
          return G2(q2(t3, e4.length - n3), e4, n3, o3);
        }
        function w2(e4, t3, n3, o3) {
          return G2(function(e5) {
            for (var t4 = [], n4 = 0; n4 < e5.length; ++n4)
              t4.push(255 & e5.charCodeAt(n4));
            return t4;
          }(t3), e4, n3, o3);
        }
        function _2(e4, t3, n3, o3) {
          return w2(e4, t3, n3, o3);
        }
        function E2(e4, t3, n3, o3) {
          return G2(L2(t3), e4, n3, o3);
        }
        function O(e4, t3, n3, o3) {
          return G2(function(e5, t4) {
            for (var n4, o4, r3, i3 = [], s3 = 0; s3 < e5.length && !((t4 -= 2) < 0); ++s3)
              n4 = e5.charCodeAt(s3), o4 = n4 >> 8, r3 = n4 % 256, i3.push(r3), i3.push(o4);
            return i3;
          }(t3, e4.length - n3), e4, n3, o3);
        }
        function k(e4, t3, n3) {
          return 0 === t3 && n3 === e4.length ? o2.fromByteArray(e4) : o2.fromByteArray(e4.slice(t3, n3));
        }
        function S2(e4, t3, n3) {
          n3 = Math.min(e4.length, n3);
          for (var o3 = [], r3 = t3; r3 < n3; ) {
            var i3, s3, a3, u3, c3 = e4[r3], l3 = null, f3 = c3 > 239 ? 4 : c3 > 223 ? 3 : c3 > 191 ? 2 : 1;
            if (r3 + f3 <= n3)
              switch (f3) {
                case 1:
                  c3 < 128 && (l3 = c3);
                  break;
                case 2:
                  128 == (192 & (i3 = e4[r3 + 1])) && (u3 = (31 & c3) << 6 | 63 & i3) > 127 && (l3 = u3);
                  break;
                case 3:
                  i3 = e4[r3 + 1], s3 = e4[r3 + 2], 128 == (192 & i3) && 128 == (192 & s3) && (u3 = (15 & c3) << 12 | (63 & i3) << 6 | 63 & s3) > 2047 && (u3 < 55296 || u3 > 57343) && (l3 = u3);
                  break;
                case 4:
                  i3 = e4[r3 + 1], s3 = e4[r3 + 2], a3 = e4[r3 + 3], 128 == (192 & i3) && 128 == (192 & s3) && 128 == (192 & a3) && (u3 = (15 & c3) << 18 | (63 & i3) << 12 | (63 & s3) << 6 | 63 & a3) > 65535 && u3 < 1114112 && (l3 = u3);
              }
            null === l3 ? (l3 = 65533, f3 = 1) : l3 > 65535 && (l3 -= 65536, o3.push(l3 >>> 10 & 1023 | 55296), l3 = 56320 | 1023 & l3), o3.push(l3), r3 += f3;
          }
          return function(e5) {
            var t4 = e5.length;
            if (t4 <= P2)
              return String.fromCharCode.apply(String, e5);
            var n4 = "", o4 = 0;
            for (; o4 < t4; )
              n4 += String.fromCharCode.apply(String, e5.slice(o4, o4 += P2));
            return n4;
          }(o3);
        }
        t2.Buffer = u2, t2.SlowBuffer = function(e4) {
          +e4 != e4 && (e4 = 0);
          return u2.alloc(+e4);
        }, t2.INSPECT_MAX_BYTES = 50, u2.TYPED_ARRAY_SUPPORT = e3.TYPED_ARRAY_SUPPORT !== void 0 ? e3.TYPED_ARRAY_SUPPORT : function() {
          try {
            var e4 = new Uint8Array(1);
            return e4.__proto__ = { __proto__: Uint8Array.prototype, foo: function() {
              return 42;
            } }, 42 === e4.foo() && "function" == typeof e4.subarray && 0 === e4.subarray(1, 1).byteLength;
          } catch (t3) {
            return false;
          }
        }(), t2.kMaxLength = s2(), u2.poolSize = 8192, u2._augment = function(e4) {
          return e4.__proto__ = u2.prototype, e4;
        }, u2.from = function(e4, t3, n3) {
          return c2(null, e4, t3, n3);
        }, u2.TYPED_ARRAY_SUPPORT && (u2.prototype.__proto__ = Uint8Array.prototype, u2.__proto__ = Uint8Array, "undefined" != typeof Symbol && Symbol.species && u2[Symbol.species] === u2 && Object.defineProperty(u2, Symbol.species, { value: null, configurable: true })), u2.alloc = function(e4, t3, n3) {
          return function(e5, t4, n4, o3) {
            return l2(t4), t4 <= 0 ? a2(e5, t4) : n4 !== void 0 ? "string" == typeof o3 ? a2(e5, t4).fill(n4, o3) : a2(e5, t4).fill(n4) : a2(e5, t4);
          }(null, e4, t3, n3);
        }, u2.allocUnsafe = function(e4) {
          return f2(null, e4);
        }, u2.allocUnsafeSlow = function(e4) {
          return f2(null, e4);
        }, u2.isBuffer = function(e4) {
          return !(null == e4 || !e4._isBuffer);
        }, u2.compare = function(e4, t3) {
          if (!u2.isBuffer(e4) || !u2.isBuffer(t3))
            throw new TypeError("Arguments must be Buffers");
          if (e4 === t3)
            return 0;
          for (var n3 = e4.length, o3 = t3.length, r3 = 0, i3 = Math.min(n3, o3); r3 < i3; ++r3)
            if (e4[r3] !== t3[r3]) {
              n3 = e4[r3], o3 = t3[r3];
              break;
            }
          return n3 < o3 ? -1 : o3 < n3 ? 1 : 0;
        }, u2.isEncoding = function(e4) {
          switch (String(e4).toLowerCase()) {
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
        }, u2.concat = function(e4, t3) {
          if (!i2(e4))
            throw new TypeError('"list" argument must be an Array of Buffers');
          if (0 === e4.length)
            return u2.alloc(0);
          var n3;
          if (t3 === void 0)
            for (t3 = 0, n3 = 0; n3 < e4.length; ++n3)
              t3 += e4[n3].length;
          var o3 = u2.allocUnsafe(t3), r3 = 0;
          for (n3 = 0; n3 < e4.length; ++n3) {
            var s3 = e4[n3];
            if (!u2.isBuffer(s3))
              throw new TypeError('"list" argument must be an Array of Buffers');
            s3.copy(o3, r3), r3 += s3.length;
          }
          return o3;
        }, u2.byteLength = h2, u2.prototype._isBuffer = true, u2.prototype.swap16 = function() {
          var e4 = this.length;
          if (e4 % 2 != 0)
            throw new RangeError("Buffer size must be a multiple of 16-bits");
          for (var t3 = 0; t3 < e4; t3 += 2)
            y2(this, t3, t3 + 1);
          return this;
        }, u2.prototype.swap32 = function() {
          var e4 = this.length;
          if (e4 % 4 != 0)
            throw new RangeError("Buffer size must be a multiple of 32-bits");
          for (var t3 = 0; t3 < e4; t3 += 4)
            y2(this, t3, t3 + 3), y2(this, t3 + 1, t3 + 2);
          return this;
        }, u2.prototype.swap64 = function() {
          var e4 = this.length;
          if (e4 % 8 != 0)
            throw new RangeError("Buffer size must be a multiple of 64-bits");
          for (var t3 = 0; t3 < e4; t3 += 8)
            y2(this, t3, t3 + 7), y2(this, t3 + 1, t3 + 6), y2(this, t3 + 2, t3 + 5), y2(this, t3 + 3, t3 + 4);
          return this;
        }, u2.prototype.toString = function() {
          var e4 = 0 | this.length;
          return 0 === e4 ? "" : 0 === arguments.length ? S2(this, 0, e4) : (function(e5, t3, n3) {
            var o3 = false;
            if ((t3 === void 0 || t3 < 0) && (t3 = 0), t3 > this.length)
              return "";
            if ((n3 === void 0 || n3 > this.length) && (n3 = this.length), n3 <= 0)
              return "";
            if ((n3 >>>= 0) <= (t3 >>>= 0))
              return "";
            for (e5 || (e5 = "utf8"); ; )
              switch (e5) {
                case "hex":
                  return I2(this, t3, n3);
                case "utf8":
                case "utf-8":
                  return S2(this, t3, n3);
                case "ascii":
                  return T2(this, t3, n3);
                case "latin1":
                case "binary":
                  return C2(this, t3, n3);
                case "base64":
                  return k(this, t3, n3);
                case "ucs2":
                case "ucs-2":
                case "utf16le":
                case "utf-16le":
                  return N2(this, t3, n3);
                default:
                  if (o3)
                    throw new TypeError("Unknown encoding: " + e5);
                  e5 = (e5 + "").toLowerCase(), o3 = true;
              }
          }).apply(this, arguments);
        }, u2.prototype.equals = function(e4) {
          if (!u2.isBuffer(e4))
            throw new TypeError("Argument must be a Buffer");
          return this === e4 || 0 === u2.compare(this, e4);
        }, u2.prototype.inspect = function() {
          var e4 = "", n3 = t2.INSPECT_MAX_BYTES;
          return this.length > 0 && (e4 = this.toString("hex", 0, n3).match(/.{2}/g).join(" "), this.length > n3 && (e4 += " ... ")), "<Buffer " + e4 + ">";
        }, u2.prototype.compare = function(e4, t3, n3, o3, r3) {
          if (!u2.isBuffer(e4))
            throw new TypeError("Argument must be a Buffer");
          if (t3 === void 0 && (t3 = 0), n3 === void 0 && (n3 = e4 ? e4.length : 0), o3 === void 0 && (o3 = 0), r3 === void 0 && (r3 = this.length), t3 < 0 || n3 > e4.length || o3 < 0 || r3 > this.length)
            throw new RangeError("out of range index");
          if (o3 >= r3 && t3 >= n3)
            return 0;
          if (o3 >= r3)
            return -1;
          if (t3 >= n3)
            return 1;
          if (t3 >>>= 0, n3 >>>= 0, o3 >>>= 0, r3 >>>= 0, this === e4)
            return 0;
          for (var i3 = r3 - o3, s3 = n3 - t3, a3 = Math.min(i3, s3), c3 = this.slice(o3, r3), l3 = e4.slice(t3, n3), f3 = 0; f3 < a3; ++f3)
            if (c3[f3] !== l3[f3]) {
              i3 = c3[f3], s3 = l3[f3];
              break;
            }
          return i3 < s3 ? -1 : s3 < i3 ? 1 : 0;
        }, u2.prototype.includes = function(e4, t3, n3) {
          return -1 !== this.indexOf(e4, t3, n3);
        }, u2.prototype.indexOf = function(e4, t3, n3) {
          return v2(this, e4, t3, n3, true);
        }, u2.prototype.lastIndexOf = function(e4, t3, n3) {
          return v2(this, e4, t3, n3, false);
        }, u2.prototype.write = function(e4, t3, n3, o3) {
          if (t3 === void 0)
            o3 = "utf8", n3 = this.length, t3 = 0;
          else if (n3 === void 0 && "string" == typeof t3)
            o3 = t3, n3 = this.length, t3 = 0;
          else {
            if (!isFinite(t3))
              throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
            t3 |= 0, isFinite(n3) ? (n3 |= 0, o3 === void 0 && (o3 = "utf8")) : (o3 = n3, n3 = void 0);
          }
          var r3 = this.length - t3;
          if ((n3 === void 0 || n3 > r3) && (n3 = r3), e4.length > 0 && (n3 < 0 || t3 < 0) || t3 > this.length)
            throw new RangeError("Attempt to write outside buffer bounds");
          o3 || (o3 = "utf8");
          for (var i3 = false; ; )
            switch (o3) {
              case "hex":
                return m2(this, e4, t3, n3);
              case "utf8":
              case "utf-8":
                return g2(this, e4, t3, n3);
              case "ascii":
                return w2(this, e4, t3, n3);
              case "latin1":
              case "binary":
                return _2(this, e4, t3, n3);
              case "base64":
                return E2(this, e4, t3, n3);
              case "ucs2":
              case "ucs-2":
              case "utf16le":
              case "utf-16le":
                return O(this, e4, t3, n3);
              default:
                if (i3)
                  throw new TypeError("Unknown encoding: " + o3);
                o3 = ("" + o3).toLowerCase(), i3 = true;
            }
        }, u2.prototype.toJSON = function() {
          return { type: "Buffer", data: Array.prototype.slice.call(this._arr || this, 0) };
        };
        var P2 = 4096;
        function T2(e4, t3, n3) {
          var o3 = "";
          n3 = Math.min(e4.length, n3);
          for (var r3 = t3; r3 < n3; ++r3)
            o3 += String.fromCharCode(127 & e4[r3]);
          return o3;
        }
        function C2(e4, t3, n3) {
          var o3 = "";
          n3 = Math.min(e4.length, n3);
          for (var r3 = t3; r3 < n3; ++r3)
            o3 += String.fromCharCode(e4[r3]);
          return o3;
        }
        function I2(e4, t3, n3) {
          var o3 = e4.length;
          (!t3 || t3 < 0) && (t3 = 0), (!n3 || n3 < 0 || n3 > o3) && (n3 = o3);
          for (var r3 = "", i3 = t3; i3 < n3; ++i3)
            r3 += B2(e4[i3]);
          return r3;
        }
        function N2(e4, t3, n3) {
          for (var o3 = e4.slice(t3, n3), r3 = "", i3 = 0; i3 < o3.length; i3 += 2)
            r3 += String.fromCharCode(o3[i3] + 256 * o3[i3 + 1]);
          return r3;
        }
        function j2(e4, t3, n3) {
          if (e4 % 1 != 0 || e4 < 0)
            throw new RangeError("offset is not uint");
          if (e4 + t3 > n3)
            throw new RangeError("Trying to access beyond buffer length");
        }
        function M2(e4, t3, n3, o3, r3, i3) {
          if (!u2.isBuffer(e4))
            throw new TypeError('"buffer" argument must be a Buffer instance');
          if (t3 > r3 || t3 < i3)
            throw new RangeError('"value" argument is out of bounds');
          if (n3 + o3 > e4.length)
            throw new RangeError("Index out of range");
        }
        function R2(e4, t3, n3, o3) {
          t3 < 0 && (t3 = 65535 + t3 + 1);
          for (var r3 = 0, i3 = Math.min(e4.length - n3, 2); r3 < i3; ++r3)
            e4[n3 + r3] = (t3 & 255 << 8 * (o3 ? r3 : 1 - r3)) >>> 8 * (o3 ? r3 : 1 - r3);
        }
        function A2(e4, t3, n3, o3) {
          t3 < 0 && (t3 = 4294967295 + t3 + 1);
          for (var r3 = 0, i3 = Math.min(e4.length - n3, 4); r3 < i3; ++r3)
            e4[n3 + r3] = t3 >>> 8 * (o3 ? r3 : 3 - r3) & 255;
        }
        function D2(e4, t3, n3, o3, r3, i3) {
          if (n3 + o3 > e4.length)
            throw new RangeError("Index out of range");
          if (n3 < 0)
            throw new RangeError("Index out of range");
        }
        function F2(e4, t3, n3, o3, i3) {
          return i3 || D2(e4, 0, n3, 4), r2.write(e4, t3, n3, o3, 23, 4), n3 + 4;
        }
        function U(e4, t3, n3, o3, i3) {
          return i3 || D2(e4, 0, n3, 8), r2.write(e4, t3, n3, o3, 52, 8), n3 + 8;
        }
        u2.prototype.slice = function(e4, t3) {
          var n3, o3 = this.length;
          if (e4 = ~~e4, t3 = t3 === void 0 ? o3 : ~~t3, e4 < 0 ? (e4 += o3) < 0 && (e4 = 0) : e4 > o3 && (e4 = o3), t3 < 0 ? (t3 += o3) < 0 && (t3 = 0) : t3 > o3 && (t3 = o3), t3 < e4 && (t3 = e4), u2.TYPED_ARRAY_SUPPORT)
            (n3 = this.subarray(e4, t3)).__proto__ = u2.prototype;
          else {
            var r3 = t3 - e4;
            n3 = new u2(r3, void 0);
            for (var i3 = 0; i3 < r3; ++i3)
              n3[i3] = this[i3 + e4];
          }
          return n3;
        }, u2.prototype.readUIntLE = function(e4, t3, n3) {
          e4 |= 0, t3 |= 0, n3 || j2(e4, t3, this.length);
          for (var o3 = this[e4], r3 = 1, i3 = 0; ++i3 < t3 && (r3 *= 256); )
            o3 += this[e4 + i3] * r3;
          return o3;
        }, u2.prototype.readUIntBE = function(e4, t3, n3) {
          e4 |= 0, t3 |= 0, n3 || j2(e4, t3, this.length);
          for (var o3 = this[e4 + --t3], r3 = 1; t3 > 0 && (r3 *= 256); )
            o3 += this[e4 + --t3] * r3;
          return o3;
        }, u2.prototype.readUInt8 = function(e4, t3) {
          return t3 || j2(e4, 1, this.length), this[e4];
        }, u2.prototype.readUInt16LE = function(e4, t3) {
          return t3 || j2(e4, 2, this.length), this[e4] | this[e4 + 1] << 8;
        }, u2.prototype.readUInt16BE = function(e4, t3) {
          return t3 || j2(e4, 2, this.length), this[e4] << 8 | this[e4 + 1];
        }, u2.prototype.readUInt32LE = function(e4, t3) {
          return t3 || j2(e4, 4, this.length), (this[e4] | this[e4 + 1] << 8 | this[e4 + 2] << 16) + 16777216 * this[e4 + 3];
        }, u2.prototype.readUInt32BE = function(e4, t3) {
          return t3 || j2(e4, 4, this.length), 16777216 * this[e4] + (this[e4 + 1] << 16 | this[e4 + 2] << 8 | this[e4 + 3]);
        }, u2.prototype.readIntLE = function(e4, t3, n3) {
          e4 |= 0, t3 |= 0, n3 || j2(e4, t3, this.length);
          for (var o3 = this[e4], r3 = 1, i3 = 0; ++i3 < t3 && (r3 *= 256); )
            o3 += this[e4 + i3] * r3;
          return o3 >= (r3 *= 128) && (o3 -= Math.pow(2, 8 * t3)), o3;
        }, u2.prototype.readIntBE = function(e4, t3, n3) {
          e4 |= 0, t3 |= 0, n3 || j2(e4, t3, this.length);
          for (var o3 = t3, r3 = 1, i3 = this[e4 + --o3]; o3 > 0 && (r3 *= 256); )
            i3 += this[e4 + --o3] * r3;
          return i3 >= (r3 *= 128) && (i3 -= Math.pow(2, 8 * t3)), i3;
        }, u2.prototype.readInt8 = function(e4, t3) {
          return t3 || j2(e4, 1, this.length), 128 & this[e4] ? -1 * (255 - this[e4] + 1) : this[e4];
        }, u2.prototype.readInt16LE = function(e4, t3) {
          t3 || j2(e4, 2, this.length);
          var n3 = this[e4] | this[e4 + 1] << 8;
          return 32768 & n3 ? 4294901760 | n3 : n3;
        }, u2.prototype.readInt16BE = function(e4, t3) {
          t3 || j2(e4, 2, this.length);
          var n3 = this[e4 + 1] | this[e4] << 8;
          return 32768 & n3 ? 4294901760 | n3 : n3;
        }, u2.prototype.readInt32LE = function(e4, t3) {
          return t3 || j2(e4, 4, this.length), this[e4] | this[e4 + 1] << 8 | this[e4 + 2] << 16 | this[e4 + 3] << 24;
        }, u2.prototype.readInt32BE = function(e4, t3) {
          return t3 || j2(e4, 4, this.length), this[e4] << 24 | this[e4 + 1] << 16 | this[e4 + 2] << 8 | this[e4 + 3];
        }, u2.prototype.readFloatLE = function(e4, t3) {
          return t3 || j2(e4, 4, this.length), r2.read(this, e4, true, 23, 4);
        }, u2.prototype.readFloatBE = function(e4, t3) {
          return t3 || j2(e4, 4, this.length), r2.read(this, e4, false, 23, 4);
        }, u2.prototype.readDoubleLE = function(e4, t3) {
          return t3 || j2(e4, 8, this.length), r2.read(this, e4, true, 52, 8);
        }, u2.prototype.readDoubleBE = function(e4, t3) {
          return t3 || j2(e4, 8, this.length), r2.read(this, e4, false, 52, 8);
        }, u2.prototype.writeUIntLE = function(e4, t3, n3, o3) {
          (e4 = +e4, t3 |= 0, n3 |= 0, o3) || M2(this, e4, t3, n3, Math.pow(2, 8 * n3) - 1, 0);
          var r3 = 1, i3 = 0;
          for (this[t3] = 255 & e4; ++i3 < n3 && (r3 *= 256); )
            this[t3 + i3] = e4 / r3 & 255;
          return t3 + n3;
        }, u2.prototype.writeUIntBE = function(e4, t3, n3, o3) {
          (e4 = +e4, t3 |= 0, n3 |= 0, o3) || M2(this, e4, t3, n3, Math.pow(2, 8 * n3) - 1, 0);
          var r3 = n3 - 1, i3 = 1;
          for (this[t3 + r3] = 255 & e4; --r3 >= 0 && (i3 *= 256); )
            this[t3 + r3] = e4 / i3 & 255;
          return t3 + n3;
        }, u2.prototype.writeUInt8 = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 1, 255, 0), u2.TYPED_ARRAY_SUPPORT || (e4 = Math.floor(e4)), this[t3] = 255 & e4, t3 + 1;
        }, u2.prototype.writeUInt16LE = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 2, 65535, 0), u2.TYPED_ARRAY_SUPPORT ? (this[t3] = 255 & e4, this[t3 + 1] = e4 >>> 8) : R2(this, e4, t3, true), t3 + 2;
        }, u2.prototype.writeUInt16BE = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 2, 65535, 0), u2.TYPED_ARRAY_SUPPORT ? (this[t3] = e4 >>> 8, this[t3 + 1] = 255 & e4) : R2(this, e4, t3, false), t3 + 2;
        }, u2.prototype.writeUInt32LE = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 4, 4294967295, 0), u2.TYPED_ARRAY_SUPPORT ? (this[t3 + 3] = e4 >>> 24, this[t3 + 2] = e4 >>> 16, this[t3 + 1] = e4 >>> 8, this[t3] = 255 & e4) : A2(this, e4, t3, true), t3 + 4;
        }, u2.prototype.writeUInt32BE = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 4, 4294967295, 0), u2.TYPED_ARRAY_SUPPORT ? (this[t3] = e4 >>> 24, this[t3 + 1] = e4 >>> 16, this[t3 + 2] = e4 >>> 8, this[t3 + 3] = 255 & e4) : A2(this, e4, t3, false), t3 + 4;
        }, u2.prototype.writeIntLE = function(e4, t3, n3, o3) {
          if (e4 = +e4, t3 |= 0, !o3) {
            var r3 = Math.pow(2, 8 * n3 - 1);
            M2(this, e4, t3, n3, r3 - 1, -r3);
          }
          var i3 = 0, s3 = 1, a3 = 0;
          for (this[t3] = 255 & e4; ++i3 < n3 && (s3 *= 256); )
            e4 < 0 && 0 === a3 && 0 !== this[t3 + i3 - 1] && (a3 = 1), this[t3 + i3] = (e4 / s3 >> 0) - a3 & 255;
          return t3 + n3;
        }, u2.prototype.writeIntBE = function(e4, t3, n3, o3) {
          if (e4 = +e4, t3 |= 0, !o3) {
            var r3 = Math.pow(2, 8 * n3 - 1);
            M2(this, e4, t3, n3, r3 - 1, -r3);
          }
          var i3 = n3 - 1, s3 = 1, a3 = 0;
          for (this[t3 + i3] = 255 & e4; --i3 >= 0 && (s3 *= 256); )
            e4 < 0 && 0 === a3 && 0 !== this[t3 + i3 + 1] && (a3 = 1), this[t3 + i3] = (e4 / s3 >> 0) - a3 & 255;
          return t3 + n3;
        }, u2.prototype.writeInt8 = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 1, 127, -128), u2.TYPED_ARRAY_SUPPORT || (e4 = Math.floor(e4)), e4 < 0 && (e4 = 255 + e4 + 1), this[t3] = 255 & e4, t3 + 1;
        }, u2.prototype.writeInt16LE = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 2, 32767, -32768), u2.TYPED_ARRAY_SUPPORT ? (this[t3] = 255 & e4, this[t3 + 1] = e4 >>> 8) : R2(this, e4, t3, true), t3 + 2;
        }, u2.prototype.writeInt16BE = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 2, 32767, -32768), u2.TYPED_ARRAY_SUPPORT ? (this[t3] = e4 >>> 8, this[t3 + 1] = 255 & e4) : R2(this, e4, t3, false), t3 + 2;
        }, u2.prototype.writeInt32LE = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 4, 2147483647, -2147483648), u2.TYPED_ARRAY_SUPPORT ? (this[t3] = 255 & e4, this[t3 + 1] = e4 >>> 8, this[t3 + 2] = e4 >>> 16, this[t3 + 3] = e4 >>> 24) : A2(this, e4, t3, true), t3 + 4;
        }, u2.prototype.writeInt32BE = function(e4, t3, n3) {
          return e4 = +e4, t3 |= 0, n3 || M2(this, e4, t3, 4, 2147483647, -2147483648), e4 < 0 && (e4 = 4294967295 + e4 + 1), u2.TYPED_ARRAY_SUPPORT ? (this[t3] = e4 >>> 24, this[t3 + 1] = e4 >>> 16, this[t3 + 2] = e4 >>> 8, this[t3 + 3] = 255 & e4) : A2(this, e4, t3, false), t3 + 4;
        }, u2.prototype.writeFloatLE = function(e4, t3, n3) {
          return F2(this, e4, t3, true, n3);
        }, u2.prototype.writeFloatBE = function(e4, t3, n3) {
          return F2(this, e4, t3, false, n3);
        }, u2.prototype.writeDoubleLE = function(e4, t3, n3) {
          return U(this, e4, t3, true, n3);
        }, u2.prototype.writeDoubleBE = function(e4, t3, n3) {
          return U(this, e4, t3, false, n3);
        }, u2.prototype.copy = function(e4, t3, n3, o3) {
          if (n3 || (n3 = 0), o3 || 0 === o3 || (o3 = this.length), t3 >= e4.length && (t3 = e4.length), t3 || (t3 = 0), o3 > 0 && o3 < n3 && (o3 = n3), o3 === n3)
            return 0;
          if (0 === e4.length || 0 === this.length)
            return 0;
          if (t3 < 0)
            throw new RangeError("targetStart out of bounds");
          if (n3 < 0 || n3 >= this.length)
            throw new RangeError("sourceStart out of bounds");
          if (o3 < 0)
            throw new RangeError("sourceEnd out of bounds");
          o3 > this.length && (o3 = this.length), e4.length - t3 < o3 - n3 && (o3 = e4.length - t3 + n3);
          var r3, i3 = o3 - n3;
          if (this === e4 && n3 < t3 && t3 < o3)
            for (r3 = i3 - 1; r3 >= 0; --r3)
              e4[r3 + t3] = this[r3 + n3];
          else if (i3 < 1e3 || !u2.TYPED_ARRAY_SUPPORT)
            for (r3 = 0; r3 < i3; ++r3)
              e4[r3 + t3] = this[r3 + n3];
          else
            Uint8Array.prototype.set.call(e4, this.subarray(n3, n3 + i3), t3);
          return i3;
        }, u2.prototype.fill = function(e4, t3, n3, o3) {
          if ("string" == typeof e4) {
            if ("string" == typeof t3 ? (o3 = t3, t3 = 0, n3 = this.length) : "string" == typeof n3 && (o3 = n3, n3 = this.length), 1 === e4.length) {
              var r3 = e4.charCodeAt(0);
              r3 < 256 && (e4 = r3);
            }
            if (o3 !== void 0 && "string" != typeof o3)
              throw new TypeError("encoding must be a string");
            if ("string" == typeof o3 && !u2.isEncoding(o3))
              throw new TypeError("Unknown encoding: " + o3);
          } else
            "number" == typeof e4 && (e4 &= 255);
          if (t3 < 0 || this.length < t3 || this.length < n3)
            throw new RangeError("Out of range index");
          if (n3 <= t3)
            return this;
          var i3;
          if (t3 >>>= 0, n3 = n3 === void 0 ? this.length : n3 >>> 0, e4 || (e4 = 0), "number" == typeof e4)
            for (i3 = t3; i3 < n3; ++i3)
              this[i3] = e4;
          else {
            var s3 = u2.isBuffer(e4) ? e4 : q2(new u2(e4, o3).toString()), a3 = s3.length;
            for (i3 = 0; i3 < n3 - t3; ++i3)
              this[i3 + t3] = s3[i3 % a3];
          }
          return this;
        };
        var x = /[^+\/0-9A-Za-z-_]/g;
        function B2(e4) {
          return e4 < 16 ? "0" + e4.toString(16) : e4.toString(16);
        }
        function q2(e4, t3) {
          var n3;
          t3 = t3 || Infinity;
          for (var o3 = e4.length, r3 = null, i3 = [], s3 = 0; s3 < o3; ++s3) {
            if ((n3 = e4.charCodeAt(s3)) > 55295 && n3 < 57344) {
              if (!r3) {
                if (n3 > 56319) {
                  (t3 -= 3) > -1 && i3.push(239, 191, 189);
                  continue;
                }
                if (s3 + 1 === o3) {
                  (t3 -= 3) > -1 && i3.push(239, 191, 189);
                  continue;
                }
                r3 = n3;
                continue;
              }
              if (n3 < 56320) {
                (t3 -= 3) > -1 && i3.push(239, 191, 189), r3 = n3;
                continue;
              }
              n3 = 65536 + (r3 - 55296 << 10 | n3 - 56320);
            } else
              r3 && (t3 -= 3) > -1 && i3.push(239, 191, 189);
            if (r3 = null, n3 < 128) {
              if ((t3 -= 1) < 0)
                break;
              i3.push(n3);
            } else if (n3 < 2048) {
              if ((t3 -= 2) < 0)
                break;
              i3.push(n3 >> 6 | 192, 63 & n3 | 128);
            } else if (n3 < 65536) {
              if ((t3 -= 3) < 0)
                break;
              i3.push(n3 >> 12 | 224, n3 >> 6 & 63 | 128, 63 & n3 | 128);
            } else {
              if (!(n3 < 1114112))
                throw new Error("Invalid code point");
              if ((t3 -= 4) < 0)
                break;
              i3.push(n3 >> 18 | 240, n3 >> 12 & 63 | 128, n3 >> 6 & 63 | 128, 63 & n3 | 128);
            }
          }
          return i3;
        }
        function L2(e4) {
          return o2.toByteArray(function(e5) {
            if ((e5 = function(e6) {
              return e6.trim ? e6.trim() : e6.replace(/^\s+|\s+$/g, "");
            }(e5).replace(x, "")).length < 2)
              return "";
            for (; e5.length % 4 != 0; )
              e5 += "=";
            return e5;
          }(e4));
        }
        function G2(e4, t3, n3, o3) {
          for (var r3 = 0; r3 < o3 && !(r3 + n3 >= t3.length || r3 >= e4.length); ++r3)
            t3[r3 + n3] = e4[r3];
          return r3;
        }
      }).call(this, n2(25));
    }, function(e2, t2, n2) {
      var o2, r2 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_".split(""), i2 = 64, s2 = {}, a2 = 0, u2 = 0;
      function c2(e3) {
        var t3 = "";
        do {
          t3 = r2[e3 % i2] + t3, e3 = Math.floor(e3 / i2);
        } while (e3 > 0);
        return t3;
      }
      function l2() {
        var e3 = c2(+/* @__PURE__ */ new Date());
        return e3 !== o2 ? (a2 = 0, o2 = e3) : e3 + "." + c2(a2++);
      }
      for (; u2 < i2; u2++)
        s2[r2[u2]] = u2;
      l2.encode = c2, l2.decode = function(e3) {
        var t3 = 0;
        for (u2 = 0; u2 < e3.length; u2++)
          t3 = t3 * i2 + s2[e3.charAt(u2)];
        return t3;
      }, e2.exports = l2;
    }, function(e2, t2) {
      var n2 = [].indexOf;
      e2.exports = function(e3, t3) {
        if (n2)
          return e3.indexOf(t3);
        for (var o2 = 0; o2 < e3.length; ++o2)
          if (e3[o2] === t3)
            return o2;
        return -1;
      };
    }, function(e2, t2, n2) {
      var o2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e3) {
        return typeof e3;
      } : function(e3) {
        return e3 && "function" == typeof Symbol && e3.constructor === Symbol && e3 !== Symbol.prototype ? "symbol" : typeof e3;
      }, r2 = n2(28), i2 = n2(12), s2 = n2(127), a2 = n2(57), u2 = n2(58), c2 = (n2(8)("socket.io-client:socket"), n2(22)), l2 = n2(52);
      e2.exports = d2;
      var f2 = { connect: 1, connect_error: 1, connect_timeout: 1, connecting: 1, disconnect: 1, error: 1, reconnect: 1, reconnect_attempt: 1, reconnect_failed: 1, reconnect_error: 1, reconnecting: 1, ping: 1, pong: 1 }, p2 = i2.prototype.emit;
      function d2(e3, t3, n3) {
        this.io = e3, this.nsp = t3, this.json = this, this.ids = 0, this.acks = {}, this.receiveBuffer = [], this.sendBuffer = [], this.connected = false, this.disconnected = true, this.flags = {}, n3 && n3.query && (this.query = n3.query), this.io.autoConnect && this.open();
      }
      i2(d2.prototype), d2.prototype.subEvents = function() {
        if (!this.subs) {
          var e3 = this.io;
          this.subs = [a2(e3, "open", u2(this, "onopen")), a2(e3, "packet", u2(this, "onpacket")), a2(e3, "close", u2(this, "onclose"))];
        }
      }, d2.prototype.open = d2.prototype.connect = function() {
        return this.connected ? this : (this.subEvents(), this.io.open(), "open" === this.io.readyState && this.onopen(), this.emit("connecting"), this);
      }, d2.prototype.send = function() {
        var e3 = s2(arguments);
        return e3.unshift("message"), this.emit.apply(this, e3), this;
      }, d2.prototype.emit = function(e3) {
        if (f2.hasOwnProperty(e3))
          return p2.apply(this, arguments), this;
        var t3 = s2(arguments), n3 = { type: (this.flags.binary !== void 0 ? this.flags.binary : l2(t3)) ? r2.BINARY_EVENT : r2.EVENT, data: t3, options: {} };
        return n3.options.compress = !this.flags || false !== this.flags.compress, "function" == typeof t3[t3.length - 1] && (this.ids, this.acks[this.ids] = t3.pop(), n3.id = this.ids++), this.connected ? this.packet(n3) : this.sendBuffer.push(n3), this.flags = {}, this;
      }, d2.prototype.packet = function(e3) {
        e3.nsp = this.nsp, this.io.packet(e3);
      }, d2.prototype.onopen = function() {
        if ("/" !== this.nsp)
          if (this.query) {
            var e3 = "object" === o2(this.query) ? c2.encode(this.query) : this.query;
            this.packet({ type: r2.CONNECT, query: e3 });
          } else
            this.packet({ type: r2.CONNECT });
      }, d2.prototype.onclose = function(e3) {
        this.connected = false, this.disconnected = true, delete this.id, this.emit("disconnect", e3);
      }, d2.prototype.onpacket = function(e3) {
        var t3 = e3.nsp === this.nsp, n3 = e3.type === r2.ERROR && "/" === e3.nsp;
        if (t3 || n3)
          switch (e3.type) {
            case r2.CONNECT:
              this.onconnect();
              break;
            case r2.EVENT:
            case r2.BINARY_EVENT:
              this.onevent(e3);
              break;
            case r2.ACK:
            case r2.BINARY_ACK:
              this.onack(e3);
              break;
            case r2.DISCONNECT:
              this.ondisconnect();
              break;
            case r2.ERROR:
              this.emit("error", e3.data);
          }
      }, d2.prototype.onevent = function(e3) {
        var t3 = e3.data || [];
        null != e3.id && t3.push(this.ack(e3.id)), this.connected ? p2.apply(this, t3) : this.receiveBuffer.push(t3);
      }, d2.prototype.ack = function(e3) {
        var t3 = this, n3 = false;
        return function() {
          if (!n3) {
            n3 = true;
            var o3 = s2(arguments);
            t3.packet({ type: l2(o3) ? r2.BINARY_ACK : r2.ACK, id: e3, data: o3 });
          }
        };
      }, d2.prototype.onack = function(e3) {
        var t3 = this.acks[e3.id];
        "function" == typeof t3 ? (e3.id, e3.data, t3.apply(this, e3.data), delete this.acks[e3.id]) : e3.id;
      }, d2.prototype.onconnect = function() {
        this.connected = true, this.disconnected = false, this.emit("connect"), this.emitBuffered();
      }, d2.prototype.emitBuffered = function() {
        var e3;
        for (e3 = 0; e3 < this.receiveBuffer.length; e3++)
          p2.apply(this, this.receiveBuffer[e3]);
        for (this.receiveBuffer = [], e3 = 0; e3 < this.sendBuffer.length; e3++)
          this.packet(this.sendBuffer[e3]);
        this.sendBuffer = [];
      }, d2.prototype.ondisconnect = function() {
        this.nsp, this.destroy(), this.onclose("io server disconnect");
      }, d2.prototype.destroy = function() {
        if (this.subs) {
          for (var e3 = 0; e3 < this.subs.length; e3++)
            this.subs[e3].destroy();
          this.subs = null;
        }
        this.io.destroy(this);
      }, d2.prototype.close = d2.prototype.disconnect = function() {
        return this.connected && (this.nsp, this.packet({ type: r2.DISCONNECT })), this.destroy(), this.connected && this.onclose("io client disconnect"), this;
      }, d2.prototype.compress = function(e3) {
        return this.flags.compress = e3, this;
      }, d2.prototype.binary = function(e3) {
        return this.flags.binary = e3, this;
      };
    }, function(e2, t2, n2) {
      e2.exports = function(e3, t3, n3) {
        return e3.on(t3, n3), { destroy: function() {
          e3.removeListener(t3, n3);
        } };
      };
    }, function(e2, t2) {
      var n2 = [].slice;
      e2.exports = function(e3, t3) {
        if ("string" == typeof t3 && (t3 = e3[t3]), "function" != typeof t3)
          throw new Error("bind() requires a function");
        var o2 = n2.call(arguments, 2);
        return function() {
          return t3.apply(e3, o2.concat(n2.call(arguments)));
        };
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.uniApp = void 0;
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(15);
      var i2 = new (function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.overrided = false;
        }
        return o2(e3, [{ key: "overrideUniShowHideMethods", value: function() {
          if (r2.FrameworkDetector.currentFramework() === r2.Framework.UNIAPP && !this.overrided && getApp() && "undefined" != typeof getApp().$options) {
            this.overrided = true;
            var e4 = getApp().$options;
            if ("undefined" != typeof e4.onShow) {
              var t3 = e4.onShow[0];
              e4.onShow[0] = function() {
                getApp().uniAppRunningBackend = false, t3 && t3.call(e4);
              };
            }
            if ("undefined" != typeof e4.onHide) {
              var n3 = e4.onHide[0];
              e4.onHide[0] = function() {
                getApp().uniAppRunningBackend = true, n3 && n3.call(e4);
              };
            }
          }
        } }, { key: "runningBackend", value: function() {
          return getApp().uniAppRunningBackend;
        } }]), e3;
      }())();
      t2.uniApp = i2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2.PUBSUB_INTERNAL_EVENTS = { MESSAGE_RECEIVED: "PUBSUB_INTERNAL_MESSAGE_RECEIVED" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.UUID = void 0;
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(62), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 };
      var a2 = function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3);
        }
        return r2(e3, null, [{ key: "get", value: function() {
          return (0, s2["default"])().replace(/-/g, "");
        } }]), e3;
      }();
      t2.UUID = a2;
    }, function(e2, t2, n2) {
      var o2, r2, i2 = n2(63), s2 = n2(64), a2 = 0, u2 = 0;
      e2.exports = function(e3, t3, n3) {
        var c2 = t3 && n3 || 0, l2 = t3 || [], f2 = (e3 = e3 || {}).node || o2, p2 = e3.clockseq !== void 0 ? e3.clockseq : r2;
        if (null == f2 || null == p2) {
          var d2 = i2();
          null == f2 && (f2 = o2 = [1 | d2[0], d2[1], d2[2], d2[3], d2[4], d2[5]]), null == p2 && (p2 = r2 = 16383 & (d2[6] << 8 | d2[7]));
        }
        var h2 = e3.msecs !== void 0 ? e3.msecs : (/* @__PURE__ */ new Date()).getTime(), y2 = e3.nsecs !== void 0 ? e3.nsecs : u2 + 1, v2 = h2 - a2 + (y2 - u2) / 1e4;
        if (v2 < 0 && e3.clockseq === void 0 && (p2 = p2 + 1 & 16383), (v2 < 0 || h2 > a2) && e3.nsecs === void 0 && (y2 = 0), y2 >= 1e4)
          throw new Error("uuid.v1(): Can't create more than 10M uuids/sec");
        a2 = h2, u2 = y2, r2 = p2;
        var b2 = (1e4 * (268435455 & (h2 += 122192928e5)) + y2) % 4294967296;
        l2[c2++] = b2 >>> 24 & 255, l2[c2++] = b2 >>> 16 & 255, l2[c2++] = b2 >>> 8 & 255, l2[c2++] = 255 & b2;
        var m2 = h2 / 4294967296 * 1e4 & 268435455;
        l2[c2++] = m2 >>> 8 & 255, l2[c2++] = 255 & m2, l2[c2++] = m2 >>> 24 & 15 | 16, l2[c2++] = m2 >>> 16 & 255, l2[c2++] = p2 >>> 8 | 128, l2[c2++] = 255 & p2;
        for (var g2 = 0; g2 < 6; ++g2)
          l2[c2 + g2] = f2[g2];
        return t3 || s2(l2);
      };
    }, function(e2, t2) {
      var n2 = "undefined" != typeof crypto && crypto.getRandomValues && crypto.getRandomValues.bind(crypto) || "undefined" != typeof msCrypto && "function" == typeof window.msCrypto.getRandomValues && msCrypto.getRandomValues.bind(msCrypto);
      if (n2) {
        var o2 = new Uint8Array(16);
        e2.exports = function() {
          return n2(o2), o2;
        };
      } else {
        var r2 = new Array(16);
        e2.exports = function() {
          for (var e3, t3 = 0; t3 < 16; t3++)
            0 == (3 & t3) && (e3 = 4294967296 * Math.random()), r2[t3] = e3 >>> ((3 & t3) << 3) & 255;
          return r2;
        };
      }
    }, function(e2, t2) {
      for (var n2 = [], o2 = 0; o2 < 256; ++o2)
        n2[o2] = (o2 + 256).toString(16).substr(1);
      e2.exports = function(e3, t3) {
        var o3 = t3 || 0, r2 = n2;
        return [r2[e3[o3++]], r2[e3[o3++]], r2[e3[o3++]], r2[e3[o3++]], "-", r2[e3[o3++]], r2[e3[o3++]], "-", r2[e3[o3++]], r2[e3[o3++]], "-", r2[e3[o3++]], r2[e3[o3++]], "-", r2[e3[o3++]], r2[e3[o3++]], r2[e3[o3++]], r2[e3[o3++]], r2[e3[o3++]], r2[e3[o3++]]].join("");
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }();
      var r2 = new (function(e3) {
        function t3() {
          return function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e4, t4) {
            if (!e4)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e4 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).apply(this, arguments));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, Array), o2(t3, [{ key: "deleteByKey", value: function(e4, t4, n3) {
          var o3 = e4.findIndex(function(e5) {
            return e5[t4] == n3;
          });
          o3 > -1 && e4.splice(o3, 1);
        } }, { key: "unshiftGuid", value: function(e4) {
          var t4 = false, n3 = this.findIndex(function(t5) {
            return t5 == e4;
          });
          for (n3 > -1 && (t4 = true, this.splice(n3, 1)), this.unshift(e4); this.length > 300; )
            this.pop();
          return t4;
        } }]), t3;
      }())();
      t2.goEasyArray = r2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2["default"] = { maxNumber: 5 };
    }, function(e2, t2, n2) {
      var o2 = this && this.__values || function(e3) {
        var t3 = "function" == typeof Symbol && Symbol.iterator, n3 = t3 && e3[t3], o3 = 0;
        if (n3)
          return n3.call(e3);
        if (e3 && "number" == typeof e3.length)
          return { next: function() {
            return e3 && o3 >= e3.length && (e3 = void 0), { value: e3 && e3[o3++], done: !e3 };
          } };
        throw new TypeError(t3 ? "Object is not iterable." : "Symbol.iterator is not defined.");
      };
      t2.__esModule = true, t2.Cookie = void 0;
      var r2 = function() {
        function e3() {
        }
        return e3.get = function(e4) {
          var t3, n3, r3 = encodeURIComponent(e4) + "=", i2 = document.cookie.split("; ");
          try {
            for (var s2 = o2(i2), a2 = s2.next(); !a2.done; a2 = s2.next()) {
              var u2 = a2.value;
              if (u2.startsWith(r3))
                return decodeURIComponent(u2.substring(r3.length));
            }
          } catch (c2) {
            t3 = { error: c2 };
          } finally {
            try {
              a2 && !a2.done && (n3 = s2["return"]) && n3.call(s2);
            } finally {
              if (t3)
                throw t3.error;
            }
          }
          return null;
        }, e3.set = function(e4, t3, n3, o3, r3, i2) {
          void 0 === r3 && (r3 = "/"), void 0 === i2 && (i2 = false);
          var s2 = encodeURIComponent(e4) + "=" + encodeURIComponent(t3);
          n3 instanceof Date && (s2 += "; expires=" + n3.toGMTString()), r3 && (s2 += "; path=" + r3), o3 && (s2 += "; domain=" + o3), i2 && (s2 += "; secure"), document.cookie = s2;
        }, e3.remove = function(t3, n3, o3, r3) {
          void 0 === o3 && (o3 = "/"), void 0 === r3 && (r3 = false), e3.set(t3, "", /* @__PURE__ */ new Date(0), n3, o3, r3);
        }, e3;
      }();
      t2.Cookie = r2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.messageCreator = void 0;
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = g2(n2(18)), i2 = g2(n2(70)), s2 = g2(n2(71)), a2 = g2(n2(72)), u2 = g2(n2(20)), c2 = g2(n2(73)), l2 = g2(n2(74)), f2 = g2(n2(75)), p2 = g2(n2(76)), d2 = g2(n2(77)), h2 = g2(n2(78)), y2 = g2(n2(39)), v2 = g2(n2(21)), b2 = g2(n2(79)), m2 = n2(15);
      function g2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      function w2(e3, t3, n3) {
        return t3 in e3 ? Object.defineProperty(e3, t3, { value: n3, enumerable: true, configurable: true, writable: true }) : e3[t3] = n3, e3;
      }
      var _2 = new (function() {
        function e3() {
          var t3;
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.messageTypes = (w2(t3 = {}, m2.Framework.NATIVE_APPLET_WX, { image: i2["default"], file: r2["default"], audio: s2["default"], video: a2["default"], text: y2["default"] }), w2(t3, m2.Framework.UNIAPP, { image: f2["default"], file: u2["default"], audio: c2["default"], video: l2["default"], text: y2["default"] }), w2(t3, m2.Framework.UNKNOWN, { image: p2["default"], file: v2["default"], audio: d2["default"], video: h2["default"], text: y2["default"] }), t3);
        }
        return o2(e3, [{ key: "create", value: function(e4, t3) {
          var n3 = m2.FrameworkDetector.currentFramework(), o3 = this.messageTypes[n3][e4];
          return o3 ? new o3(t3) : new b2["default"](t3);
        } }]), e3;
      }())();
      t2.messageCreator = _2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.str = void 0;
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(35);
      var i2 = new (function() {
        function e3() {
          !function(e4, t3) {
            if (!(e4 instanceof t3))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3);
        }
        return o2(e3, [{ key: "fileExtension", value: function(e4, t3) {
          if (r2.calibrator.isString(e4))
            try {
              var n3 = e4.split(t3);
              return n3[n3.length - 1];
            } catch (o3) {
              throw Error(o3);
            }
        } }]), e3;
      }())();
      t2.str = i2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = function l2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : l2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, i2 = u2(n2(18)), s2 = u2(n2(2)), a2 = n2(6);
      function u2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var c2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, i2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          if (r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4), !a2.calibrator.isDef(e4.file.tempFiles) || 0 == e4.file.tempFiles[0].length)
            throw Error("tempFiles is empty.");
        } }, { key: "setType", value: function(e4) {
          this.type = s2["default"].image;
        } }, { key: "setFile", value: function(e4) {
          var t4 = "chooseMedia:ok" == e4.errMsg ? e4.tempFiles[0].tempFilePath : e4.tempFiles[0].path;
          e4.tempFiles[0].path = t4, this.file = e4;
        } }, { key: "setPayload", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4);
          var n3 = this, o3 = e4.file.tempFiles[0], i3 = "chooseMedia:ok" == e4.file.errMsg ? o3.tempFilePath : o3.path;
          this.payload.url = i3, this.payload.size = o3.size, this.payload.width = "", this.payload.height = "", this.payload.contentType = "";
          var s3 = a2.calibrator.isEmpty(o3.name) || o3.name == void 0 ? i3 : o3.name;
          this.payload.name = "wx-image." + a2.str.fileExtension(s3, "."), this.payload.contentType = "image/" + a2.str.fileExtension(s3, "."), wx$1.getImageInfo({ src: i3, success: function(e5) {
            n3.payload.width = e5.width, n3.payload.height = e5.height;
          } });
        } }]), t3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = function l2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : l2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, i2 = u2(n2(18)), s2 = u2(n2(2)), a2 = n2(6);
      function u2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var c2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, i2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4);
        } }, { key: "setType", value: function(e4) {
          this.type = s2["default"].audio;
        } }, { key: "setPayload", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4);
          var n3 = e4.file.tempFilePath;
          this.payload.url = n3, this.payload.duration = e4.file.duration / 1e3, this.payload.size = e4.file.fileSize;
          var o3 = a2.calibrator.isEmpty(e4.file.name) || e4.file.name == void 0 ? n3 : e4.file.name;
          this.payload.contentType = "audio/" + a2.str.fileExtension(o3, "."), this.payload.name = "wx-audio." + a2.str.fileExtension(o3, ".");
        } }]), t3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = u2(n2(18)), i2 = u2(n2(2)), s2 = n2(0), a2 = n2(6);
      function u2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var c2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, r2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          (function n3(e5, t4, o3) {
            null === e5 && (e5 = Function.prototype);
            var r3 = Object.getOwnPropertyDescriptor(e5, t4);
            if (r3 === void 0) {
              var i3 = Object.getPrototypeOf(e5);
              return null === i3 ? void 0 : n3(i3, t4, o3);
            }
            if ("value" in r3)
              return r3.value;
            var s3 = r3.get;
            return s3 === void 0 ? void 0 : s3.call(o3);
          })(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4);
        } }, { key: "setType", value: function(e4) {
          this.type = i2["default"].video;
        } }, { key: "setFile", value: function(e4) {
          this.file = "chooseMedia:ok" == e4.errMsg ? e4.tempFiles[0] : e4;
        } }, { key: "setPayload", value: function(e4) {
          this.payload = /* @__PURE__ */ Object.create(null);
          var t4 = /* @__PURE__ */ Object.create(null), n3 = /* @__PURE__ */ Object.create(null), o3 = "chooseMedia:ok" == e4.file.errMsg ? e4.file.tempFiles[0] : e4.file, r3 = o3.duration, i3 = o3.height, u3 = o3.size, c3 = o3.tempFilePath, l2 = o3.thumbTempFilePath, f2 = o3.width, p2 = o3.name, d2 = p2 === void 0 ? "" : p2, h2 = s2.calibrator.isEmpty(d2) ? c3 : d2;
          t4.contentType = "video/" + a2.str.fileExtension(h2, "."), t4.name = "wx-video." + a2.str.fileExtension(h2, "."), t4.url = c3, t4.width = n3.width = f2, t4.height = n3.height = i3, t4.size = u3, t4.duration = r3, n3.url = l2, n3.contentType = "image/jpg", n3.name = "wx-thumbnail.jpg", this.payload.video = t4, this.payload.thumbnail = n3;
        } }]), t3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = function l2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : l2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, i2 = u2(n2(20)), s2 = u2(n2(2)), a2 = n2(6);
      function u2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var c2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, i2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4);
        } }, { key: "setType", value: function(e4) {
          this.type = s2["default"].audio;
        } }, { key: "setPayload", value: function(e4) {
          var n3 = this;
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4);
          var o3 = this, i3 = e4.file.tempFilePath;
          this.payload.url = i3;
          var s3 = a2.calibrator.isEmpty(e4.file.name) || e4.file.name == void 0 ? i3 : e4.file.name;
          if (this.payload.contentType = "audio/" + a2.str.fileExtension(s3, "."), this.payload.name = "uni-audio." + a2.str.fileExtension(s3, "."), a2.calibrator.isDef(e4.file.duration))
            this.payload.duration = e4.file.duration / 1e3;
          else {
            this.payload.duration = 0;
            var u3 = index$1.createInnerAudioContext();
            u3.src = i3, u3.onCanplay(function(e5) {
              o3.payload.duration = u3.duration, u3.destroy();
            });
          }
          index$1.getFileInfo({ filePath: i3, success: function(e5) {
            n3.payload.size = e5.size;
          } });
        } }]), t3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = a2(n2(20)), i2 = a2(n2(2)), s2 = n2(6);
      function a2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var u2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, r2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          (function n3(e5, t4, o3) {
            null === e5 && (e5 = Function.prototype);
            var r3 = Object.getOwnPropertyDescriptor(e5, t4);
            if (r3 === void 0) {
              var i3 = Object.getPrototypeOf(e5);
              return null === i3 ? void 0 : n3(i3, t4, o3);
            }
            if ("value" in r3)
              return r3.value;
            var s3 = r3.get;
            return s3 === void 0 ? void 0 : s3.call(o3);
          })(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4);
        } }, { key: "setType", value: function(e4) {
          this.type = i2["default"].video;
        } }, { key: "setPayload", value: function(e4) {
          var t4 = /* @__PURE__ */ Object.create(null), n3 = /* @__PURE__ */ Object.create(null);
          this.payload = /* @__PURE__ */ Object.create(null);
          var o3 = e4.file, r3 = o3.duration, i3 = o3.height, a3 = o3.size, u3 = o3.tempFilePath, c2 = o3.width, l2 = o3.name, f2 = l2 === void 0 ? "" : l2, p2 = s2.calibrator.isEmpty(f2) ? u3 : f2;
          t4.contentType = "video/" + s2.str.fileExtension(p2, "."), t4.name = "uni-video." + s2.str.fileExtension(p2, "."), t4.size = a3, t4.duration = r3, t4.url = n3.url = u3, t4.width = n3.width = c2, t4.height = n3.height = i3, n3.contentType = "image/jpg", n3.name = "wx-thumbnail.jpg", this.payload.video = t4, this.payload.thumbnail = n3;
        } }]), t3;
      }();
      t2["default"] = u2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = function l2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : l2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, i2 = u2(n2(20)), s2 = n2(6), a2 = u2(n2(2));
      function u2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var c2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, i2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          if (r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4), !s2.calibrator.isDef(e4.file.tempFiles) || 0 == e4.file.tempFiles[0].length)
            throw Error("tempFiles is empty.");
        } }, { key: "setType", value: function(e4) {
          this.type = a2["default"].image;
        } }, { key: "setPayload", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4);
          var n3 = this, o3 = e4.file.tempFiles[0];
          this.payload.url = o3.path, this.payload.size = o3.size, this.payload.width = "", this.payload.height = "";
          var i3 = s2.calibrator.isEmpty(o3.name) || o3.name == void 0 ? o3.path : o3.name;
          this.payload.contentType = "image/" + s2.str.fileExtension(i3, "."), this.payload.name = "uni-image." + s2.str.fileExtension(i3, "."), index$1.getImageInfo({ src: o3.path, success: function(e5) {
            n3.payload.width = e5.width, n3.payload.height = e5.height;
          } });
        } }]), t3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = function c2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : c2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, i2 = a2(n2(21)), s2 = a2(n2(2));
      function a2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var u2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, i2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4);
          var n3 = ["gif", "jpg", "png", "jpeg"];
          if (!n3.find(function(t4) {
            return t4 == e4.file.type.split("/")[1].toLowerCase();
          }))
            throw Error("Only " + n3.join(",") + " is supported image.");
        } }, { key: "setType", value: function(e4) {
          this.type = s2["default"].image;
        } }, { key: "setPayload", value: function(e4) {
          var n3 = this;
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4);
          var o3 = window.URL || window.webkitURL, i3 = new Image();
          i3.src = o3.createObjectURL(e4.file), i3.onload = function() {
            n3.payload.width = i3.width, n3.payload.height = i3.height, o3.revokeObjectURL(i3.src);
          };
        } }]), t3;
      }();
      t2["default"] = u2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = function c2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : c2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, i2 = a2(n2(21)), s2 = a2(n2(2));
      function a2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var u2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, i2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4);
          var n3 = ["mp3", "ogg", "wav", "wma", "ape", "acc", "mpeg"];
          if (!n3.find(function(t4) {
            return t4 == e4.file.type.split("/")[1].toLowerCase();
          }))
            throw Error("Only " + n3.join(",") + " is supported audio.");
        } }, { key: "setType", value: function(e4) {
          this.type = s2["default"].audio;
        } }, { key: "setPayload", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "setPayload", this).call(this, e4);
          var n3 = this, o3 = window.URL || window.webkitURL, i3 = document.createElement("audio");
          i3.src = o3.createObjectURL(e4.file), i3.onloadedmetadata = function() {
            n3.payload.duration = i3.duration, o3.revokeObjectURL(i3.src);
          };
        } }]), t3;
      }();
      t2["default"] = u2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = s2(n2(21)), i2 = s2(n2(2));
      function s2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var a2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, r2["default"]), o2(t3, [{ key: "validate", value: function(e4) {
          (function o3(e5, t4, n4) {
            null === e5 && (e5 = Function.prototype);
            var r3 = Object.getOwnPropertyDescriptor(e5, t4);
            if (r3 === void 0) {
              var i3 = Object.getPrototypeOf(e5);
              return null === i3 ? void 0 : o3(i3, t4, n4);
            }
            if ("value" in r3)
              return r3.value;
            var s3 = r3.get;
            return s3 === void 0 ? void 0 : s3.call(n4);
          })(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "validate", this).call(this, e4);
          var n3 = ["avi", "mov", "rmvb", "rm", "flv", "mp4", "3gp", "quicktime"];
          if (!n3.find(function(t4) {
            return t4 == e4.file.type.split("/")[1].toLowerCase();
          }))
            throw Error("Only " + n3.join(",") + " is supported video.");
        } }, { key: "setType", value: function(e4) {
          this.type = i2["default"].video;
        } }, { key: "setPayload", value: function(e4) {
          this.payload = /* @__PURE__ */ Object.create(null);
          var t4 = /* @__PURE__ */ Object.create(null), n3 = /* @__PURE__ */ Object.create(null);
          t4.contentType = e4.file.type, t4.size = e4.file.size, t4.duration = 0, t4.url = n3.url = "", t4.name = e4.file.name, t4.width = n3.width = 0, t4.height = n3.height = 0, n3.contentType = "image/jpg", this.payload.video = t4, this.payload.thumbnail = n3;
          var o3 = this, r3 = window.URL || window.webkitURL, i3 = document.createElement("video"), s3 = r3.createObjectURL(e4.file);
          i3.src = s3, i3.onloadedmetadata = function() {
            o3.payload.video.duration = i3.duration, o3.payload.video.width = o3.payload.thumbnail.width = i3.videoWidth, o3.payload.video.height = o3.payload.thumbnail.height = i3.videoHeight, o3.payload.video.url = s3, o3.payload.thumbnail.url = function(e5) {
              var t5 = document.createElement("canvas");
              return t5.width = e5.videoWidth, t5.height = e5.videoHeight, t5.getContext("2d").drawImage(e5, 0, 0, t5.width, t5.height), t5.toDataURL("image/png");
            }(i3), r3.revokeObjectURL(i3.src);
          };
        } }]), t3;
      }();
      t2["default"] = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(14), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 }, a2 = n2(0);
      var u2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, s2["default"]), r2(t3, [{ key: "setType", value: function(e4) {
          if (!a2.calibrator.isStringOrNumber(e4.type))
            throw Error("type require a string or number.");
          if (a2.calibrator.isEmpty(e4.type))
            throw Error("type is empty.");
          this.type = e4.type;
        } }, { key: "setPayload", value: function(e4) {
          if (a2.calibrator.isEmpty(e4.payload))
            throw Error("payload is empty.");
          if (!a2.calibrator.isPlainObject(e4.payload) && !a2.calibrator.isStringOrNumber(e4.payload))
            throw Error("payload require object | string | number.");
          this.payload = e4.payload;
        } }]), t3;
      }();
      t2["default"] = u2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = d2(n2(81)), i2 = d2(n2(3)), s2 = d2(n2(1)), a2 = n2(5), u2 = d2(n2(19)), c2 = n2(7), l2 = d2(n2(14)), f2 = n2(0), p2 = n2(4);
      function d2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var h2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.bulletMessageBuilder = null, this.im = t3, this.bulletMessageBuilder = new r2["default"](t3);
        }
        return o2(e3, [{ key: "send", value: function(e4, t3, n3) {
          var o3 = this;
          return new Promise(function(r3, c3) {
            t3.status === u2["default"]["new"] ? (t3.status = u2["default"].sending, o3.bulletMessageBuilder.build(e4, t3, n3).then(function(e5) {
              var n4 = new i2["default"]({ name: a2.EmitType.publishIM, params: e5, permission: s2["default"].WRITE, singleTimeout: p2.SocketTimeout.commonRequestSingle, totalTimeout: p2.SocketTimeout.commonRequestTotal, fail: function(e6) {
                t3.status = u2["default"].fail, c3({ code: e6.resultCode || 408, content: e6.content || "Failed to send private message." });
              }, success: function(e6) {
                t3.status = u2["default"].success, 200 == e6.resultCode ? r3({ code: 200, content: e6.content }) : c3(e6);
              } });
              o3.im._goEasySocket.emit(n4);
            })["catch"](function(e5) {
              c3({ code: e5.code || 400, content: e5.content || e5 });
            })) : c3({ code: 400, content: "Please create a new message, a message can only be sent once" });
          });
        } }, { key: "sendMessage", value: function(e4) {
          var t3 = this, n3 = this.im;
          return new Promise(function(o3, r3) {
            if (e4 instanceof l2["default"])
              if (e4.status === u2["default"]["new"]) {
                e4.status = u2["default"].sending;
                var d3 = e4.to;
                if (delete e4.to, d3)
                  if (!d3.type || d3.type != c2.ConversationType.GROUP && d3.type != c2.ConversationType.PRIVATE)
                    r3({ code: 400, content: "message require property to.type" });
                  else if (d3.id)
                    if (d3.data && f2.calibrator.isFunction(d3.data))
                      r3({ code: 400, content: "to.data can not be function" });
                    else {
                      var h3 = e4.notification;
                      if (h3) {
                        if (f2.calibrator.isObject(h3)) {
                          if (f2.calibrator.isEmpty(h3.title))
                            return void r3({ code: 400, content: "notification title is required" });
                          if (!f2.calibrator.isString(h3.title))
                            return void r3({ code: 400, content: "notification title must be string" });
                          if (f2.calibrator.isEmpty(e4.notification.body))
                            return void r3({ code: 400, content: "notification body is required" });
                          if (!f2.calibrator.isString(e4.notification.body))
                            return void r3({ code: 400, content: "notification body must be string" });
                        } else if (f2.calibrator.isPrimitive(e4.notification))
                          return void r3({ code: 400, content: "notification must be an json object" });
                      }
                      d3.data || (d3.data = {}), n3._conversations.updateByOutMessage(e4, d3.type, d3.id, d3.data), t3.bulletMessageBuilder.build(d3.id, e4, d3.type).then(function(t4) {
                        t4.d = JSON.stringify(d3.data);
                        var c3 = new i2["default"]({ name: a2.EmitType.publishIM, params: t4, permission: s2["default"].WRITE, singleTimeout: p2.SocketTimeout.commonRequestSingle, totalTimeout: p2.SocketTimeout.commonRequestTotal, fail: function(t5) {
                          e4.status = u2["default"].fail, r3({ code: t5.resultCode || 408, content: t5.content || "Failed to send private message." });
                        }, success: function(t5) {
                          e4.status = u2["default"].success, e4.timestamp = t5.content.timestamp, o3(e4), n3._conversations.updateByOutMessage(e4, d3.type, d3.id, d3.data);
                        } });
                        n3._goEasySocket.emit(c3);
                      })["catch"](function(t4) {
                        e4.status = u2["default"].fail, r3({ code: t4.code || 400, content: t4.content || t4 });
                      });
                    }
                  else
                    r3({ code: 400, content: "message require property to.id" });
                else
                  r3({ code: 400, content: "message require property to." });
              } else
                r3({ code: 400, content: "Please create a new message, a message can only be sent once" });
            else
              r3({ code: 400, content: "it is invalid message" });
          });
        } }]), e3;
      }();
      t2["default"] = h2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = s2(n2(82)), i2 = s2(n2(83));
      s2(n2(2));
      function s2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var a2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3;
        }
        return o2(e3, [{ key: "build", value: function(e4, t3, n3) {
          var o3 = this;
          return new Promise(function(s3, a3) {
            var u2 = new r2["default"]({ to: e4, message: t3, conversationType: n3 }), c2 = t3.type;
            new i2["default"](c2, o3.im).build(t3).then(function(e5) {
              u2.p = JSON.stringify(e5), s3(u2);
            })["catch"](function(e5) {
              a3(e5);
            });
          });
        } }]), e3;
      }();
      t2["default"] = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(6), i2 = c2(n2(14)), s2 = c2(n2(39)), a2 = c2(n2(2)), u2 = n2(11);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.mt = null, this.to = null, this.p = null, this.t = null, this.guid = null, this.nt = null, this.validate(t3.to, t3.message), this.mt = t3.message.type, this.to = t3.to, this.t = t3.conversationType, this.guid = t3.message.messageId, this.p = t3.message.payload, this.nt = t3.message.notification;
        }
        return o2(e3, [{ key: "validate", value: function(e4, t3) {
          if (!(t3 instanceof i2["default"]))
            throw Error("createMessage first.");
          if (r2.calibrator.isEmpty(e4))
            throw Error("userId is empty.");
          if (!r2.calibrator.isStringOrNumber(e4))
            throw Error("userId should be a string or number.");
          if (u2.IM.userId == e4)
            throw Error("userId can not be the same as your id.");
          if (t3.type == a2["default"].text) {
            if (!(t3 instanceof s2["default"]))
              throw Error("it is not textMessage");
            if (JSON.stringify(t3.payload).length > 3072)
              throw Error("message-length limit 3kb");
          }
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = n2(84), r2 = a2(n2(85)), i2 = a2(n2(41)), s2 = a2(n2(2));
      function a2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      t2["default"] = function u2(e3, t3) {
        return function(e4, t4) {
          if (!(e4 instanceof t4))
            throw new TypeError("Cannot call a class as a function");
        }(this, u2), e3 == s2["default"].video ? new r2["default"](t3) : e3 == s2["default"].audio || e3 == s2["default"].image || e3 == s2["default"].file ? new i2["default"](t3) : o2.simplePayloadBuilder;
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.simplePayloadBuilder = void 0;
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(40), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 };
      var a2 = new (function(e3) {
        function t3() {
          return function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e4, t4) {
            if (!e4)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e4 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, s2["default"]), r2(t3, [{ key: "build", value: function(e4) {
          return new Promise(function(t4, n3) {
            try {
              t4(e4.payload);
            } catch (o3) {
              n3(o3);
            }
          });
        } }]), t3;
      }())();
      t2.simplePayloadBuilder = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = s2(n2(41)), i2 = s2(n2(42));
      function s2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var a2 = function(e3) {
        function t3(e4) {
          return function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this, e4));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, r2["default"]), o2(t3, [{ key: "build", value: function(e4) {
          var t4 = this;
          return new Promise(function(n3, o3) {
            var r3 = new i2["default"]();
            t4.upload(e4).then(function(t5) {
              t5.content;
              r3 = e4.payload;
              var i3 = "?x-oss-process=video/snapshot,t_0000,f_jpg,w_" + e4.payload.video.width + ",m_fast,ar_auto";
              r3.video.url = t5.content.url, r3.thumbnail.url = t5.content.url + i3, r3.video.name = t5.content.newFileName, n3(r3);
            })["catch"](function(e5) {
              o3(e5);
            });
          });
        } }]), t3;
      }();
      t2["default"] = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.fileUploader = t2.FileUploader = void 0;
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(87), i2 = n2(88), s2 = n2(89), a2 = n2(15);
      function u2(e3, t3, n3) {
        return t3 in e3 ? Object.defineProperty(e3, t3, { value: n3, enumerable: true, configurable: true, writable: true }) : e3[t3] = n3, e3;
      }
      var c2 = new (t2.FileUploader = function() {
        function e3() {
          var t3;
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.uploader = (u2(t3 = {}, a2.Framework.UNIAPP, r2.uniAppFileUploader), u2(t3, a2.Framework.NATIVE_APPLET_WX, i2.wxFileUploader), u2(t3, a2.Framework.UNKNOWN, s2.htmlFileUploader), t3);
        }
        return o2(e3, [{ key: "upload", value: function(e4, t3) {
          var n3 = a2.FrameworkDetector.currentFramework();
          return this.uploader[n3].upload(e4, t3);
        } }]), e3;
      }())();
      t2.fileUploader = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.uniAppFileUploader = void 0;
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(26), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 };
      var a2 = new (function(e3) {
        function t3() {
          return function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e4, t4) {
            if (!e4)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e4 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, s2["default"]), r2(t3, [{ key: "upload", value: function(e4, t4) {
          var n3 = this;
          try {
            return new Promise(function(o3, r3) {
              index$1.uploadFile({ url: e4.host, filePath: n3.getTempFilePath(e4), name: "file", formData: e4.parameters, success: function(t5) {
                if (200 === t5.statusCode) {
                  var n4 = e4.payload;
                  n4.message = t5.errMsg, o3({ code: 200, content: n4 });
                } else
                  r3({ code: t5.statusCode, content: t5.errMsg });
              }, fail: function(e5) {
                r3({ code: 500, content: e5.errMsg });
              } }).onProgressUpdate(function(e5) {
                t4 && t4(e5);
              });
            });
          } catch (o3) {
            return new Promise(function(e5, t5) {
              t5({ code: 500, content: o3 });
            });
          }
        } }, { key: "getTempFilePath", value: function(e4) {
          var t4 = e4.file || e4.fileRes;
          return Array.isArray(t4.tempFiles) ? t4.tempFiles[0].path : t4.tempFilePath;
        } }]), t3;
      }())();
      t2.uniAppFileUploader = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.wxFileUploader = void 0;
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(26), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 };
      var a2 = new (function(e3) {
        function t3() {
          return function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e4, t4) {
            if (!e4)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e4 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).apply(this, arguments));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, s2["default"]), r2(t3, [{ key: "upload", value: function(e4, t4) {
          var n3 = this;
          try {
            return new Promise(function(o3, r3) {
              wx$1.uploadFile({ url: e4.host, filePath: n3.getTempFilePath(e4), name: "file", formData: e4.parameters, success: function(t5) {
                if (200 === t5.statusCode) {
                  var n4 = e4.payload;
                  n4.message = t5.errMsg, o3({ code: 200, content: n4 });
                } else
                  r3({ code: t5.statusCode, content: t5.errMsg });
              }, fail: function(e5) {
                r3({ code: 500, content: e5.errMsg });
              } }).onProgressUpdate(function(e5) {
                t4 && t4(e5);
              });
            });
          } catch (o3) {
            return new Promise(function(e5, t5) {
              t5({ code: 500, content: o3 });
            });
          }
        } }, { key: "getTempFilePath", value: function(e4) {
          var t4 = e4.file || e4.fileRes;
          return Array.isArray(t4.tempFiles) ? t4.tempFiles[0].path : t4.tempFilePath;
        } }]), t3;
      }())();
      t2.wxFileUploader = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.htmlFileUploader = void 0;
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(26), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 };
      var a2 = new (function(e3) {
        function t3() {
          return function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e4, t4) {
            if (!e4)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e4 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, s2["default"]), r2(t3, [{ key: "upload", value: function(e4, t4) {
          try {
            return new Promise(function(n3, o3) {
              var r3 = new XMLHttpRequest();
              for (var i3 in r3.open("post", e4.host, true), e4.headers)
                r3.setRequestHeader(i3, e4.headers[i3]);
              r3.upload.onprogress = function(e5) {
                t4 && t4(e5);
              }, r3.upload.onloadstart = function(e5) {
                t4 && t4(e5);
              }, r3.upload.onloadend = function(e5) {
                t4 && t4(e5);
              };
              var s3 = new FormData();
              for (var a3 in e4.parameters)
                "fileRes" == a3 ? s3.append("file", e4.parameters[a3]) : s3.append(a3, e4.parameters[a3]);
              r3.send(s3), r3.onreadystatechange = function() {
                if (4 == r3.readyState)
                  if (r3.status >= 200 && r3.status < 300 || 304 == r3.status) {
                    var t5 = e4.payload;
                    t5.message = r3.responseText, n3({ code: 200, content: t5 });
                  } else
                    o3({ code: r3.status, content: r3.responseText });
              };
            });
          } catch (n3) {
            return new Promise(function(e5, t5) {
              t5({ code: 500, content: n3 });
            });
          }
        } }]), t3;
      }())();
      t2.htmlFileUploader = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = s2(n2(91)), i2 = s2(n2(95));
      function s2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var a2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.uploadTokenResolver = null, this.uploadTokenResolver = new i2["default"](t3);
        }
        return o2(e3, [{ key: "build", value: function(e4, t3, n3) {
          var o3 = this;
          return new Promise(function(i3, s3) {
            o3.uploadTokenResolver.resolve(t3).then(function(t4) {
              var o4 = t4.content;
              i3(new r2["default"](o4.vendor).build(o4, e4, n3));
            })["catch"](function(e5) {
              s3(e5);
            });
          });
        } }]), e3;
      }();
      t2["default"] = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = n2(92), r2 = n2(93), i2 = n2(94);
      t2["default"] = function s2(e3) {
        return function(e4, t3) {
          if (!(e4 instanceof t3))
            throw new TypeError("Cannot call a class as a function");
        }(this, s2), e3 == o2.OssType.aliYun ? r2.aliYunOSSRequestBuilder : i2.qiNiuYunOSSRequestBuilder;
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2.OssType = { aliYun: "ALI", qiNiu: "QN" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.aliYunOSSRequestBuilder = void 0;
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = a2(n2(44)), i2 = a2(n2(45)), s2 = a2(n2(2));
      function a2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var u2 = function(e3) {
        function t3() {
          return function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e4, t4) {
            if (!e4)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e4 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, i2["default"]), o2(t3, [{ key: "url", value: function(e4) {
          return e4.host + "/" + e4.dir + "/" + this.newFileName(e4);
        } }, { key: "build", value: function(e4, t4, n3) {
          var o3 = { key: e4.dir + "/" + this.newFileName(e4), OSSAccessKeyId: e4.accessKeyId, policy: e4.policy, signature: e4.signature, success_action_status: "200", fileRes: t4 };
          s2["default"].file === n3 && (o3 = { key: e4.dir + "/" + this.newFileName(e4), OSSAccessKeyId: e4.accessKeyId, policy: e4.policy, signature: e4.signature, success_action_status: "200", "Content-Disposition": "attachment;filename=" + t4.name, fileRes: t4 });
          var i3 = { newFileName: this.newFileName(e4), url: this.url(e4) };
          return new r2["default"](e4.host, null, o3, t4, i3);
        } }]), t3;
      }();
      t2["default"] = u2;
      var c2 = new u2();
      t2.aliYunOSSRequestBuilder = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.qiNiuYunOSSRequestBuilder = void 0;
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = s2(n2(45)), i2 = s2(n2(44));
      function s2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var a2 = new (function(e3) {
        function t3() {
          return function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3), function(e4, t4) {
            if (!e4)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e4 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this));
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, r2["default"]), o2(t3, [{ key: "url", value: function(e4) {
          return e4.downloadUrl;
        } }, { key: "build", value: function(e4, t4) {
          var n3 = { key: this.newFileName(e4), token: e4.token, file: t4 }, o3 = { newFileName: this.newFileName(e4), url: this.url(e4) };
          return new i2["default"](e4.host, null, n3, t4, o3);
        } }]), t3;
      }())();
      t2.qiNiuYunOSSRequestBuilder = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = a2(n2(3)), i2 = a2(n2(1)), s2 = n2(4);
      function a2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var u2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3;
        }
        return o2(e3, [{ key: "resolve", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            var a3 = new r2["default"]({ name: "uploadToken", params: { filename: e4 }, permission: i2["default"].WRITE, singleTimeout: s2.SocketTimeout.commonRequestSingle, totalTimeout: s2.SocketTimeout.commonRequestTotal, fail: function(e5) {
              o3(e5);
            }, success: function(e5) {
              200 == e5.code ? n3(e5) : o3(e5);
            } });
            t3.im._goEasySocket.emit(a3);
          });
        } }]), e3;
      }();
      t2["default"] = u2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(6), i2 = c2(n2(3)), s2 = c2(n2(1)), a2 = n2(5), u2 = n2(4);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3;
        }
        return o2(e3, [{ key: "history", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            t3.transformOptions(e4);
            var r3 = new i2["default"]({ name: a2.EmitType.imHistory, params: e4, permission: s2["default"].READ, singleTimeout: u2.SocketTimeout.commonQuerySingle, totalTimeout: u2.SocketTimeout.commonQueryTotal, fail: function(e5) {
              o3({ code: e5.code || 408, content: e5.content || "Failed to query message" });
            }, success: function(r4) {
              if (200 == r4.code) {
                var i3 = t3.transformHistories(r4, e4);
                n3({ code: 200, content: i3 });
              } else
                o3(r4);
            } });
            t3.im._goEasySocket.emit(r3);
          });
        } }, { key: "transformOptions", value: function(e4) {
          if (!r2.calibrator.isObject(e4) || !r2.calibrator.isDef(e4.friendId) && !r2.calibrator.isDef(e4.groupId))
            throw Error("friendId or groupId is not define.");
          if (r2.calibrator.isDef(e4.friendId) && r2.calibrator.isDef(e4.groupId))
            throw Error("only contain friendId or groupId.");
          if (r2.calibrator.isDef(e4.limit) || (e4.limit = 10), e4.limit > 30 && (e4.limit = 30), r2.calibrator.isDef(e4.friendId)) {
            if (!r2.calibrator.isStringOrNumber(e4.friendId))
              throw Error("TypeError: friendId require string or number.");
            r2.calibrator.isNumber(e4.friendId) && (e4.friendId = e4.friendId.toString());
          } else {
            if (!r2.calibrator.isStringOrNumber(e4.groupId))
              throw Error("TypeError: groupId require string or number.");
            r2.calibrator.isNumber(e4.groupId) && (e4.groupId = e4.groupId.toString());
          }
          return e4;
        } }, { key: "transformHistories", value: function(e4, t3) {
          var n3 = [];
          return e4 && e4.content && e4.content.map(function(e5) {
            var o3 = /* @__PURE__ */ Object.create(null);
            o3.messageId = e5.i, o3.timestamp = e5.ts, o3.senderId = e5.s, o3.type = e5.mt, o3.payload = JSON.parse(e5.p), t3.groupId && e5.d && (o3.senderData = JSON.parse(e5.d)), n3.push(o3);
          }), n3;
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = p2(n2(3)), i2 = n2(5), s2 = p2(n2(1)), a2 = n2(4), u2 = n2(7), c2 = p2(n2(16)), l2 = n2(0), f2 = n2(10);
      function p2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var d2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3, t3._iMReceiver.addIMMessageObserver(this.newNewMessageReceived.bind(this));
        }
        return o2(e3, [{ key: "newNewMessageReceived", value: function(e4) {
          if (e4.t === u2.ConversationType.GROUP) {
            var t3 = c2["default"].assemble(e4);
            this.im._event.notify(f2.ImEventType.GROUP_MESSAGE_RECEIVED, t3);
          }
        } }, { key: "subscribe", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            if (Array.isArray(e4) && 0 != e4.length) {
              for (var u3 = 0; u3 < e4.length; u3++) {
                if (!l2.calibrator.isStringOrNumber(e4[u3]))
                  return void o3({ code: 400, content: "TypeError: groups item require string or number." });
                l2.calibrator.isNumber(e4[u3]) && (e4[u3] = e4[u3].toString());
              }
              var c3 = new r2["default"]({ name: i2.EmitType.subscribeGroups, params: { groupIds: e4 }, permission: s2["default"].WRITE, singleTimeout: a2.SocketTimeout.commonInfiniteSingle, totalTimeout: a2.SocketTimeout.commonInfiniteTotal, success: function() {
                n3({ code: 200, content: "ok" });
              }, fail: function(e5) {
                o3({ code: e5.resultCode || 408, content: e5.content || "Failed to subscribe group message" });
              } });
              t3.im._goEasySocket.emit(c3);
            } else
              o3({ code: 400, content: "TypeError: groups require array." });
          });
        } }, { key: "unsubscribe", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            if (l2.calibrator.isStringOrNumber(e4)) {
              e4 = e4.toString();
              var u3 = new r2["default"]({ name: i2.EmitType.unsubscribeGroup, params: { groupId: e4 }, permission: s2["default"].READ, singleTimeout: a2.SocketTimeout.commonRequestSingle, totalTimeout: a2.SocketTimeout.commonRequestTotal, success: function() {
                n3({ code: 200, content: "ok" });
              }, fail: function(e5) {
                o3({ code: e5.resultCode || 408, content: e5.content || "Failed to unsubscribe group message" });
              } });
              t3.im._goEasySocket.emit(u3);
            } else
              o3({ code: 400, content: "TypeError: channel require string or number." });
          });
        } }]), e3;
      }();
      t2["default"] = d2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(16), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 }, a2 = n2(7), u2 = n2(10);
      var c2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3, t3._iMReceiver.addIMMessageObserver(this.onNewMessageReceived.bind(this));
        }
        return r2(e3, [{ key: "onNewMessageReceived", value: function(e4) {
          if (e4.t === a2.ConversationType.PRIVATE) {
            var t3 = s2["default"].assemble(e4);
            this.im._event.notify(u2.ImEventType.PRIVATE_MESSAGE_RECEIVED, t3);
          }
        } }]), e3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = c2(n2(3)), i2 = n2(5), s2 = c2(n2(1)), a2 = n2(4), u2 = n2(0);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3;
        }
        return o2(e3, [{ key: "get", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            if (u2.calibrator.isStringOrNumber(e4)) {
              u2.calibrator.isNumber(e4) && (e4 = e4.toString());
              var c3 = new r2["default"]({ name: i2.EmitType.imGroupOnlineCount, params: { groupId: e4 }, permission: s2["default"].READ, singleTimeout: a2.SocketTimeout.commonQuerySingle, totalTimeout: a2.SocketTimeout.commonQueryTotal, fail: function(e5) {
                o3(e5 || { code: 408, content: "Failed to query online group users" });
              }, success: function(e5) {
                200 == e5.code ? n3(e5) : o3(e5);
              } });
              t3.im._goEasySocket.emit(c3);
            } else
              o3({ code: 400, content: "TypeError: groupId require string or number." });
          });
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = f2(n2(3)), i2 = f2(n2(1)), s2 = n2(4), a2 = n2(5), u2 = n2(0), c2 = n2(10), l2 = f2(n2(17));
      function f2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var p2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3, t3._goEasySocket.addMessageObserver(l2["default"].groupPresence, this.newMessageReceived.bind(this));
        }
        return o2(e3, [{ key: "presence", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            if (Array.isArray(e4) && 0 != e4.length) {
              for (var r3 = 0; r3 < e4.length; r3++) {
                if (!u2.calibrator.isStringOrNumber(e4[r3]))
                  return void o3({ code: 400, content: "TypeError: groupIds item require string or number." });
                if (u2.calibrator.isNumber(e4[r3]) && (e4[r3] = e4[r3].toString()), 0 == e4[r3].length)
                  return void o3({ code: 400, content: "TypeError: groupIds has empty item." });
              }
              var i3 = { groupIds: e4 };
              t3.emitRocket(a2.EmitType.subscribeGroupPresence, i3, function() {
                n3({ code: 200, content: "ok" });
              }, function(e5) {
                o3({ code: e5.code || 408, content: e5.content || "Failed to subscribe group message" });
              }, s2.SocketTimeout.commonInfiniteSingle, s2.SocketTimeout.commonInfiniteTotal);
            } else
              o3({ code: 400, content: "TypeError: groupIds require array." });
          });
        } }, { key: "unPresence", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            if (u2.calibrator.isStringOrNumber(e4)) {
              u2.calibrator.isNumber(e4) && (e4 = e4.toString());
              var r3 = { groupId: e4 };
              t3.emitRocket(a2.EmitType.unsubscribeGroupPresence, r3, function() {
                n3({ code: 200, content: "ok" });
              }, function(e5) {
                o3({ code: e5.code || 408, content: e5.content || "Failed to unsubscribe presence" });
              }, s2.SocketTimeout.commonRequestSingle, s2.SocketTimeout.commonRequestTotal);
            } else
              o3({ code: 400, content: "TypeError: groupId require string or number." });
          });
        } }, { key: "emitRocket", value: function(e4, t3, n3, o3, s3, a3) {
          var u3 = new r2["default"]({ name: e4, params: t3, singleTimeout: s3, totalTimeout: a3, permission: i2["default"].WRITE, success: n3, fail: o3 });
          this.im._goEasySocket.emit(u3);
        } }, { key: "newMessageReceived", value: function(e4) {
          var t3 = this, n3 = null;
          e4.c && (n3 = JSON.parse(e4.c)), n3 && n3.events && n3.events.map(function(e5) {
            var o3 = e5.userData ? JSON.parse(e5.userData) : {}, r3 = { time: e5.time, action: e5.action, groupOnlineCount: n3.userAmount, groupId: n3.groupId, id: e5.userId, data: o3 };
            t3.im._event.notify(c2.ImEventType.GROUP_PRESENCE, r3);
          });
        } }]), e3;
      }();
      t2["default"] = p2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = f2(n2(3)), i2 = f2(n2(1)), s2 = n2(4), a2 = n2(5), u2 = n2(0), c2 = n2(10), l2 = f2(n2(17));
      function f2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var p2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3, this.im._goEasySocket.addMessageObserver(l2["default"].userPresence, this.newMessageReceived.bind(this));
        }
        return o2(e3, [{ key: "presence", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            if (Array.isArray(e4) && 0 != e4.length) {
              for (var r3 = 0; r3 < e4.length; r3++) {
                if (!u2.calibrator.isStringOrNumber(e4[r3]))
                  return void o3({ code: 400, content: "TypeError: userIds item require string or number." });
                if (u2.calibrator.isNumber(e4[r3]) && (e4[r3] = e4[r3].toString()), 0 == e4[r3].length)
                  return void o3({ code: 400, content: "TypeError: userIds has empty item." });
              }
              var i3 = { userIds: e4 };
              t3.emitRocket(a2.EmitType.subscribeUserPresence, i3, function() {
                n3({ code: 200, content: "ok" });
              }, function(e5) {
                o3({ code: e5.code || 408, content: e5.content || "Failed to subscribe group message" });
              }, s2.SocketTimeout.commonInfiniteSingle, s2.SocketTimeout.commonInfiniteTotal);
            } else
              o3({ code: 400, content: "TypeError: userIds require array." });
          });
        } }, { key: "unPresence", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            if (u2.calibrator.isStringOrNumber(e4)) {
              u2.calibrator.isNumber(e4) && (e4 = e4.toString());
              var r3 = { userId: e4 };
              t3.emitRocket(a2.EmitType.unsubscribeUserPresence, r3, function() {
                n3({ code: 200, content: "ok" });
              }, function(e5) {
                o3({ code: e5.code || 408, content: e5.content || "Failed to unsubscribe presence" });
              }, s2.SocketTimeout.commonRequestSingle, s2.SocketTimeout.commonRequestTotal);
            } else
              o3({ code: 400, content: "TypeError: id require string or number." });
          });
        } }, { key: "emitRocket", value: function(e4, t3, n3, o3, s3, a3) {
          var u3 = new r2["default"]({ name: e4, params: t3, singleTimeout: s3, totalTimeout: a3, permission: i2["default"].WRITE, success: n3, fail: o3 });
          this.im._goEasySocket.emit(u3);
        } }, { key: "newMessageReceived", value: function(e4) {
          var t3 = this, n3 = [];
          e4.c && (n3 = JSON.parse(e4.c).events || []), n3.map(function(e5) {
            var n4 = e5.userData ? JSON.parse(e5.userData) : {}, o3 = { time: e5.time, action: e5.action, id: e5.userId, data: n4 };
            t3.im._event.notify(c2.ImEventType.USER_PRESENCE, o3);
          });
        } }]), e3;
      }();
      t2["default"] = p2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(5), i2 = c2(n2(3)), s2 = c2(n2(1)), a2 = n2(4), u2 = n2(0);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3;
        }
        return o2(e3, [{ key: "hereNow", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            if (e4.userIds && Array.isArray(e4.userIds) && 0 != e4.userIds.length) {
              for (var c3 = 0; c3 < e4.userIds.length; c3++) {
                if (!u2.calibrator.isStringOrNumber(e4.userIds[c3]))
                  return void o3({ code: 400, content: "TypeError: userIds item require string or number." });
                if (u2.calibrator.isNumber(e4.userIds[c3]) && (e4.userIds[c3] = e4.userIds[c3].toString()), 0 == e4.userIds[c3].length)
                  return void o3({ code: 400, content: "TypeError: userIds has empty item." });
              }
              var l3 = new i2["default"]({ name: r2.EmitType.imHereNow, params: e4, permission: s2["default"].READ, singleTimeout: a2.SocketTimeout.commonQuerySingle, totalTimeout: a2.SocketTimeout.commonQueryTotal, fail: function(e5) {
                o3({ code: e5.resultCode || 408, content: e5.content || "Failed to query online users" });
              }, success: function(e5) {
                if (200 == e5.code) {
                  var t4 = e5.content;
                  e5.content = t4.map(function(e6) {
                    var t5 = e6.userData ? JSON.parse(e6.userData) : {};
                    return { id: e6.userId, data: t5 };
                  }), n3(e5);
                } else
                  o3(e5);
              } });
              t3.im._goEasySocket.emit(l3);
            } else
              o3({ code: 400, content: "TypeError: userIds require array." });
          });
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(5), i2 = c2(n2(3)), s2 = c2(n2(1)), a2 = n2(4), u2 = n2(6);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.im = t3;
        }
        return o2(e3, [{ key: "hereNow", value: function(e4) {
          var t3 = this;
          return new Promise(function(n3, o3) {
            if (u2.calibrator.isStringOrNumber(e4)) {
              u2.calibrator.isNumber(e4) && (e4 = e4.toString());
              var c3 = new i2["default"]({ name: r2.EmitType.imGroupHereNow, params: { groupId: e4 }, permission: s2["default"].READ, singleTimeout: a2.SocketTimeout.commonQuerySingle, totalTimeout: a2.SocketTimeout.commonQueryTotal, fail: function(e5) {
                o3({ code: e5.resultCode || 408, content: e5.content || "Failed to query online group users" });
              }, success: function(e5) {
                if (200 == e5.code) {
                  var t4 = e5.content;
                  e5.content = t4.map(function(e6) {
                    var t5 = e6.userData ? JSON.parse(e6.userData) : {};
                    return { id: e6.userId, data: t5 };
                  }), n3(e5);
                } else
                  o3(e5);
              } });
              t3.im._goEasySocket.emit(c3);
            } else
              o3({ code: 400, content: "TypeError: groupId require string or number." });
          });
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(17), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 }, a2 = n2(46), u2 = n2(27);
      var c2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.observers = [], this.im = t3, t3._goEasySocket.addMessageObserver(s2["default"].imMessage, this.newNewMessageReceived.bind(this));
        }
        return r2(e3, [{ key: "newNewMessageReceived", value: function(e4) {
          this.sendAck(e4), this.notify(e4), u2.GoEasyEventCenter.fire(a2.IM_INTERNAL_EVENTS.MESSAGE_RECEIVED, e4);
        } }, { key: "addIMMessageObserver", value: function(e4) {
          this.observers.push(e4);
        } }, { key: "sendAck", value: function(e4) {
          this.im._goEasySocket.sendAck("imAck", { publishGuid: e4.i });
        } }, { key: "notify", value: function(e4) {
          for (var t3 = 0; t3 < this.observers.length; t3++)
            this.observers[t3](e4);
        } }]), e3;
      }();
      t2["default"] = c2;
    }, function(e2, t2, n2) {
      t2.__esModule = true, t2.EmitterEventDriver = void 0;
      var o2 = n2(12), r2 = function() {
        function e3() {
          this.emitter = new o2();
        }
        return e3.prototype.on = function(e4, t3) {
          return this.emitter.on(e4, t3), this;
        }, e3.prototype.once = function(e4, t3) {
          return this.emitter.once(e4, t3), this;
        }, e3.prototype.off = function(e4, t3) {
          return this.emitter.off(e4, t3), this;
        }, e3.prototype.fire = function(e4, t3) {
          return this.emitter.emit(e4, t3), this;
        }, e3;
      }();
      t2.EmitterEventDriver = r2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = c2(n2(3)), i2 = n2(5), s2 = c2(n2(1)), a2 = n2(4), u2 = n2(7);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3(t3, n3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.userData = {}, this.groupData = {}, this.im = t3, this.putUserData(n3.id, n3.data);
        }
        return o2(e3, [{ key: "putData", value: function(e4, t3, n3) {
          n3 || (n3 = {}), e4 == u2.ConversationType.PRIVATE ? this.userData[t3] = n3 : this.groupData[t3] = n3;
        } }, { key: "putUserData", value: function(e4, t3) {
          this.userData[e4] = t3;
        } }, { key: "putGroupData", value: function(e4, t3) {
          this.groupData[e4] = t3;
        } }, { key: "loadData", value: function(e4, t3) {
          var n3 = this;
          return new Promise(function(o3, c3) {
            var l3 = void 0;
            if ((l3 = u2.ConversationType.PRIVATE === t3 ? n3.userData : n3.groupData)[e4] && 0 != Object.keys(l3[e4]).length)
              o3(l3[e4]);
            else {
              var f2 = { targetId: e4, type: t3 }, p2 = new r2["default"]({ name: i2.EmitType.imData, params: f2, permission: s2["default"].READ, singleTimeout: a2.SocketTimeout.commonQuerySingle, totalTimeout: a2.SocketTimeout.commonQueryTotal, success: function(t4) {
                t4.content ? l3[e4] = JSON.parse(t4.content) : l3[e4] = {}, o3(l3[e4]);
              }, fail: function(e5) {
                c3(e5);
              } });
              n3.im._goEasySocket.emit(p2);
            }
          });
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true }), t2.Conversations = void 0;
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(38), i2 = n2(11), s2 = n2(10), a2 = n2(23), u2 = y2(n2(3)), c2 = y2(n2(1)), l2 = n2(4), f2 = n2(5), p2 = n2(0), d2 = y2(n2(16)), h2 = y2(n2(19));
      function y2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      t2.Conversations = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.im = null, this.list = [], this.synchronized = false, this.im = t3, t3._iMReceiver.addIMMessageObserver(this.updateByInMessage.bind(this));
        }
        return o2(e3, [{ key: "onUpdated", value: function() {
          var e4 = this;
          this.latestConversations().then(function() {
            e4.im._event.notify(s2.ImEventType.CONVERSATIONS_UPDATED, { unreadTotal: e4.getUnreadTotal(e4.list), conversations: e4.list.slice(0) });
          });
        } }, { key: "latestConversations", value: function() {
          return this.synchronized ? this.loadLocalConversations() : this.loadServerConversations();
        } }, { key: "updateByInMessage", value: function(e4) {
          var t3 = this, n3 = null;
          n3 = e4.t == a2.ConversationType.GROUP ? e4.r : i2.IM.userId == e4.r ? e4.s : e4.r;
          var o3 = this.list.findIndex(function(t4) {
            return e4.t == a2.ConversationType.GROUP && n3 == t4.groupId || e4.t == a2.ConversationType.PRIVATE && n3 == t4.userId;
          }), s3 = void 0;
          function u3(e5) {
            e5.type === a2.ConversationType.PRIVATE && (i2.IM.userId === e5.lastMessage.senderId ? e5.lastMessage.senderData = i2.IM.userData : e5.lastMessage.senderData = e5.data);
          }
          o3 > -1 ? (s3 = this.list[o3], this.list.splice(o3, 1), s3.lc < e4.ts && (s3.lastMessage = d2["default"].assemble(e4), s3.lm = e4.ts), i2.IM.userId != e4.senderId && (s3.unread += 1), u3(s3), this.insertOne(s3), this.onUpdated()) : (s3 = r2.Conversion.buildByInMessage(e4), i2.IM.userId != e4.senderId && (s3.unread += 1), this.insertOne(s3), this.im._dataCache.loadData(n3, e4.t).then(function(e5) {
            s3.data = e5, u3(s3), t3.onUpdated();
          })["catch"](function(t4) {
            e4.t;
          }));
        } }, { key: "updateByOutMessage", value: function(e4, t3, n3, o3) {
          var s3 = {};
          Object.assign(s3, e4), delete s3.file;
          var u3 = this.list.findIndex(function(e5) {
            return e5.type == a2.ConversationType.GROUP && n3 == e5.groupId || e5.type == a2.ConversationType.PRIVATE && n3 == e5.userId;
          }), c3 = void 0;
          u3 > -1 ? (c3 = this.list[u3], this.list.splice(u3, 1), c3.unread = 0, c3.lc = c3.lm, c3.lastMessage = s3, e4.status === h2["default"].success && (c3.lc = e4.timestamp, c3.lm = e4.timestamp)) : c3 = r2.Conversion.buildByOutMessage(s3, t3, n3, o3), c3.data = o3;
          var l3 = this.im._dataCache;
          t3 === a2.ConversationType.GROUP ? l3.putGroupData(c3.groupId, o3) : (l3.putUserData(c3.userId, o3), c3.lastMessage.senderData = i2.IM.userData), this.insertOne(c3), this.onUpdated();
        } }, { key: "imLastConversations", value: function(e4, t3) {
          var n3 = new u2["default"]({ name: f2.EmitType.imLastConversations, params: {}, permission: c2["default"].READ, singleTimeout: l2.SocketTimeout.commonQuerySingle, totalTimeout: l2.SocketTimeout.commonQueryTotal, fail: t3, success: e4 });
          this.im._goEasySocket.emit(n3);
        } }, { key: "loadServerConversations", value: function() {
          var e4 = this, t3 = this.im;
          return new Promise(function(n3, o3) {
            e4.imLastConversations(function(i3) {
              if (200 == i3.code) {
                for (var s3 = i3.content, u3 = function(n4, o4) {
                  var i4 = s3[n4], u4 = e4.list.find(function(e5) {
                    return i4.t == a2.ConversationType.GROUP && i4.g == e5.groupId || i4.t == a2.ConversationType.PRIVATE && i4.uid == e5.userId;
                  });
                  p2.calibrator.isDef(u4) ? u4.top = i4.top : (u4 = r2.Conversion.buildByConversation(t3._dataCache, i4), e4.insertOne(u4));
                }, c3 = 0, l3 = s3.length; c3 < l3; c3++)
                  u3(c3);
                e4.synchronized = true, n3({ code: 200, content: { unreadTotal: e4.getUnreadTotal(e4.list), conversations: e4.list.slice(0) } });
              } else
                o3(i3);
            }, function(e5) {
              o3({ code: e5.resultCode, content: e5.content });
            });
          });
        } }, { key: "loadLocalConversations", value: function() {
          var e4 = this, t3 = [];
          return this.list.map(function(n3) {
            if (!n3.data) {
              var o3 = "private" == n3.t ? n3.userId : n3.groupId, r3 = e4.im._dataCache.loadData(o3, n3.t);
              r3.then(function(e5) {
                n3.data = e5;
              })["catch"](function(e5) {
                n3.type;
              }), t3.push(r3);
            }
          }), 0 != t3.length ? new Promise(function(n3, o3) {
            Promise.all(t3).then(function() {
              n3({ code: 200, content: { unreadTotal: e4.getUnreadTotal(e4.list), conversations: e4.list.slice(0) } });
            })["catch"](function(e5) {
              o3({ code: 408, content: e5.message });
            });
          }) : Promise.resolve({ code: 200, content: { unreadTotal: this.getUnreadTotal(this.list), conversations: this.list } });
        } }, { key: "privateMarkAsRead", value: function(e4) {
          var t3 = this.list.find(function(t4) {
            return t4.userId == e4;
          }), n3 = { friendId: e4 };
          return this.markAsRead(n3, t3);
        } }, { key: "groupMarkAsRead", value: function(e4) {
          var t3 = this.list.find(function(t4) {
            return t4.groupId === e4;
          }), n3 = { groupId: e4 };
          return this.markAsRead(n3, t3);
        } }, { key: "markAsRead", value: function(e4, t3) {
          var n3 = this;
          if (!t3 || t3.unread <= 0)
            return Promise.resolve({ code: 200, content: "OK" });
          var o3 = t3.lm;
          return t3.mt = o3, e4.lastTimestamp = o3, e4.lastConsumedTimestamp = t3.lc, new Promise(function(r3, i3) {
            var s3 = t3.type == a2.ConversationType.PRIVATE ? f2.EmitType.markPrivateMessageAsRead : f2.EmitType.markGroupMessageAsRead;
            n3.requestEmit(s3, e4, function(e5) {
              200 == e5.code ? (o3 === t3.mt && n3.resetConversation(t3, t3.lm, e5.content.amount), r3({ code: 200, content: "OK" })) : i3(e5);
            }, function(e5) {
              i3(e5 || { code: e5.code || 408, content: e5.content || "Failed to query message" });
            });
          });
        } }, { key: "resetConversation", value: function(e4, t3, n3) {
          t3 <= e4.lc || (e4.unread -= n3, e4.lc = t3, this.onUpdated());
        } }, { key: "getUnreadTotal", value: function(e4) {
          for (var t3 = 0, n3 = 0, o3 = e4.length; n3 < o3; n3++)
            t3 += e4[n3].unread;
          return t3;
        } }, { key: "insertOne", value: function(e4) {
          var t3 = this.getPosIndex(e4);
          this.list.splice(t3 + 1, 0, e4);
        } }, { key: "getPosIndex", value: function(e4) {
          if (0 == this.list.length)
            return -1;
          for (var t3, n3, o3 = 0, r3 = this.list.length; r3 - o3 > 1; ) {
            t3 = Math.floor((o3 + r3) / 2), n3 = this.list[t3];
            var i3 = this.compares(e4, n3);
            if (0 == i3)
              return t3;
            i3 > 0 ? o3 = t3 : r3 = t3;
          }
          return 0 == o3 && this.compares(this.list[0], e4) > 0 ? -1 : o3;
        } }, { key: "compares", value: function(e4, t3) {
          var n3 = void 0;
          return (n3 = e4.top == t3.top ? t3.lastMessage.timestamp - e4.lastMessage.timestamp : e4.top ? -1 : 1) > 0 ? 1 : 0 === n3 ? 0 : -1;
        } }, { key: "removeConversation", value: function(e4, t3) {
          var n3 = this, o3 = t3 == a2.ConversationType.PRIVATE ? "userId" : "groupId";
          return p2.calibrator.isStringOrNumber(e4) ? (p2.calibrator.isNumber(e4) && (e4 = e4.toString()), -1 == this.findConversationIndex(t3, e4) ? Promise.reject({ code: 400, content: "Failed to remove conversation, " + o3 + " does not exists." }) : new Promise(function(o4, r3) {
            var i3 = { targetId: e4, type: t3 };
            n3.requestEmit(f2.EmitType.removeConversation, i3, function(i4) {
              var s3 = n3.findConversationIndex(t3, e4);
              s3 > -1 && n3.list.splice(s3, 1), n3.onUpdated(), 200 == i4.code ? o4({}) : r3({ code: i4.code || 408, content: i4.content || "Failed to remove conversation" });
            }, function(e5) {
              r3({ code: e5.code || 408, content: e5.content || "Failed to remove conversation" });
            });
          })) : Promise.reject({ code: 400, content: "Failed to remove conversation, " + o3 + " must be  a string or integer." });
        } }, { key: "topConversation", value: function(e4, t3, n3) {
          var o3 = this, r3 = n3 == a2.ConversationType.PRIVATE ? "userId" : "groupId";
          if (!p2.calibrator.isStringOrNumber(e4))
            return Promise.reject({ code: 400, content: "Failed to top conversation, " + r3 + " must be a string or integer." });
          p2.calibrator.isNumber(e4) && (e4 = e4.toString());
          var i3 = this.findConversationIndex(n3, e4);
          return -1 == i3 || this.list[i3].top == t3 ? Promise.reject({ code: 400, content: "Failed to top conversation, " + r3 + " does not exists." }) : new Promise(function(r4, i4) {
            var s3 = { targetId: e4, top: t3, type: n3 };
            o3.requestEmit(f2.EmitType.topConversation, s3, function() {
              var i5 = o3.findConversationIndex(n3, e4), s4 = o3.list[i5];
              s4.top = t3, o3.list.splice(i5, 1), o3.insertOne(s4), o3.onUpdated(), r4({});
            }, function(e5) {
              i4({ code: e5.code || 408, content: e5.content || "Failed to top Conversation" });
            });
          });
        } }, { key: "requestEmit", value: function(e4, t3, n3, o3) {
          var r3 = new u2["default"]({ name: e4, params: t3, permission: c2["default"].WRITE, singleTimeout: l2.SocketTimeout.commonRequestSingle, totalTimeout: l2.SocketTimeout.commonRequestTotal, success: n3, fail: o3 });
          this.im._goEasySocket.emit(r3);
        } }, { key: "findConversationIndex", value: function(e4, t3) {
          return this.list.findIndex(function(n3) {
            return e4 == a2.ConversationType.PRIVATE ? n3.type == e4 && n3.userId == t3 : n3.type == e4 && n3.groupId == t3;
          });
        } }]), e3;
      }();
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = function _2(e3, t3, n3) {
        null === e3 && (e3 = Function.prototype);
        var o3 = Object.getOwnPropertyDescriptor(e3, t3);
        if (o3 === void 0) {
          var r3 = Object.getPrototypeOf(e3);
          return null === r3 ? void 0 : _2(r3, t3, n3);
        }
        if ("value" in o3)
          return o3.value;
        var i3 = o3.get;
        return i3 === void 0 ? void 0 : i3.call(n3);
      }, i2 = g2(n2(47)), s2 = n2(5), a2 = g2(n2(129)), u2 = g2(n2(3)), c2 = g2(n2(1)), l2 = g2(n2(9)), f2 = g2(n2(130)), p2 = n2(0), d2 = n2(59), h2 = n2(4), y2 = g2(n2(32)), v2 = n2(31), b2 = n2(131), m2 = n2(132);
      function g2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var w2 = function(e3) {
        function t3(e4, n3) {
          !function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3);
          var o3 = function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this));
          return o3.ioSocket = null, o3.sid = null, o3.appKey = null, o3.anonymous = false, o3.userId = null, o3.userData = null, o3.otp = null, o3.artifactVersion = "0.0.0", o3.uri = null, o3.ioOpts = null, o3.allowNotification = false, o3.reconnectingTimes = 0, o3.messageObservers = {}, o3.connectFailedObservers = [], o3.connectingObservers = [], o3.expiredReconnectedObservers = [], o3.onConnectSuccess = p2.noop, o3.onConnectFailed = p2.noop, o3.onConnectProgress = p2.noop, o3.setUriAndOpts(e4), o3.extendOptions(n3), o3.ioSocket = new a2["default"]({ onDisconnected: o3.onIoDisconnected.bind(o3), onReconnecting: o3.onIoReconnecting.bind(o3) }), o3.ioSocket.addConnectedObserver(o3.onIoReconnected.bind(o3)), o3.appKey = e4.appkey, o3.allowNotification = e4.allowNotification, o3.modules = e4.modules, p2.calibrator.isEmpty(n3.id) ? (o3.anonymous = true, o3.userId = b2.AnonymousUserIdRepository.get()) : o3.userId = n3.id, o3.artifactVersion = y2["default"].version, o3.addConnectedObserver(o3.onConnectSuccess), o3.addConnectFailedObserver(o3.onConnectFailed), o3.addConnectingObserver(o3.onConnectProgress), o3;
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, i2["default"]), o2(t3, [{ key: "extendOptions", value: function(e4) {
          if (p2.calibrator.isFunction(e4.onSuccess) && (this.onConnectSuccess = e4.onSuccess), p2.calibrator.isFunction(e4.onFailed) && (this.onConnectFailed = e4.onFailed), p2.calibrator.isFunction(e4.onProgress) && (this.onConnectProgress = e4.onProgress), p2.calibrator.isDef(e4.data) && !p2.calibrator.isObject(e4.data))
            throw { code: 400, content: "TypeError: data requires an object." };
          if ((p2.calibrator.isDef(e4.data) ? String(e4.data).length : 0) > 300) {
            if (p2.calibrator.isObject(e4) && p2.calibrator.isFunction(e4.onFailed))
              throw { code: 400, content: "user.data-length limit 300 byte." };
          } else
            this.userData = e4.data;
          this.otp = e4.otp || null;
        } }, { key: "setUriAndOpts", value: function(e4) {
          var t4 = "://" + p2.GoEasyDomainNumber.refreshNumber() + e4.host, n3 = true;
          if (v2.PlatformDetector.currentPlatform() === v2.Platform.BROWSER) {
            var o3 = void 0;
            true === e4.supportOldBrowser ? (o3 = ["polling", "websocket"], n3 = false) : o3 = ["websocket"], false !== e4.forceTLS && n3 ? this.uri = "https" + t4 + ":443" : this.uri = "http" + t4 + ":80", this.ioOpts = { transports: o3, timeout: h2.SocketTimeout.connect };
          } else
            this.uri = "https://wx-" + e4.host + ":443", this.ioOpts = { transports: ["websocket"], reconnectionDelayMax: h2.SocketTimeout.reconnectionDelayMax };
        } }, { key: "onIoReconnected", value: function() {
          this.status === l2["default"].RECONNECTING && this.authorize();
        } }, { key: "emit", value: function(e4) {
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "emit", this).call(this, e4);
        } }, { key: "doEmit", value: function(e4, t4, n3) {
          d2.uniApp.overrideUniShowHideMethods(), t4.sid = this.sid, this.ioSocket.doEmit(e4, t4, n3);
        } }, { key: "sendAck", value: function(e4, t4) {
          this.ioSocket.io.emit(e4, t4);
        } }, { key: "connect", value: function(e4) {
          var n3 = this;
          r2(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "connect", this).call(this), this.onConnecting(this.reconnectingTimes), this.ioSocket.connect({ uri: this.uri, opts: this.ioOpts }), e4 && e4.supportNotification() && e4.getRegIdPromise() ? e4.getRegIdPromise().then(function(e5) {
            n3.regId = e5, n3.authorize();
          })["catch"](function(e5) {
            index$1.__f__("warn", "at node_modules/goeasy/goeasy.min.js:8", "Failed to register the Manufacturers Push service：" + JSON.stringify(e5)), n3.authorize();
          }) : this.authorize();
        } }, { key: "disconnect", value: function() {
          var e4 = this;
          return new Promise(function(t4, n3) {
            var o3 = function() {
              e4.status = l2["default"].DISCONNECTED, e4.ioSocket.disconnect(), t4();
            };
            if (e4.allowNotification) {
              var r3 = new u2["default"]({ name: s2.EmitType.manualDisconnect, params: {}, permission: c2["default"].READ, singleTimeout: h2.SocketTimeout.commonInfiniteSingle, totalTimeout: h2.SocketTimeout.commonInfiniteTotal, fail: function(e5) {
                n3(e5);
              }, success: o3 });
              e4.emit(r3);
            } else
              o3();
          });
        } }, { key: "authorize", value: function() {
          var e4 = { appkey: this.appKey, userId: this.userId, userData: JSON.stringify(this.userData), otp: this.otp, artifactVersion: this.artifactVersion, sid: this.sid, allowNT: this.allowNotification, regId: this.regId, modules: this.modules, a: this.anonymous, z: m2.clientInfo.z };
          JSON.stringify(e4);
          var t4 = new u2["default"]({ name: s2.EmitType.authorize, params: e4, permission: c2["default"].NONE, singleTimeout: h2.SocketTimeout.commonInfiniteSingle, totalTimeout: h2.SocketTimeout.commonInfiniteTotal, success: this.onAuthorizeSuccess.bind(this), fail: this.onAuthorizeFailed.bind(this) });
          this.ioSocket.emit(t4);
        } }, { key: "onConnecting", value: function() {
          this.notify(this.connectingObservers, this.reconnectingTimes);
        } }, { key: "onIoReconnecting", value: function() {
          d2.uniApp.overrideUniShowHideMethods(), this.reconnectingTimes++, this.status == l2["default"].CONNECTED || this.status == l2["default"].EXPIRED_RECONNECTED || this.status == l2["default"].RECONNECTING ? this.status = l2["default"].RECONNECTING : this.status = l2["default"].CONNECTING, this.onConnecting();
        } }, { key: "onIoDisconnected", value: function() {
          this.status == l2["default"].DISCONNECTING && (this.status = l2["default"].DISCONNECTED, this.notify(this.disconnectedObservers));
        } }, { key: "onAuthorizeSuccess", value: function(e4) {
          (true === this.anonymous && e4.u && (b2.AnonymousUserIdRepository.put(e4.u), this.userId = e4.u), this.status === l2["default"].RECONNECTING) ? this.sid !== e4.sid ? (this.status = l2["default"].EXPIRED_RECONNECTED, this.notify(this.expiredReconnectedObservers)) : this.status = l2["default"].RECONNECTED : (this.status = l2["default"].CONNECTED, this.sid = e4.sid);
          e4.enablePublish && (this.permissions.find(function(e5) {
            return e5 == c2["default"].WRITE;
          }) || this.permissions.push(c2["default"].WRITE)), e4.enableSubscribe && (this.permissions.find(function(e5) {
            return e5 == c2["default"].READ;
          }) || this.permissions.push(c2["default"].READ)), this.reconnectingTimes = 0, this.notify(this.connectedObservers);
        } }, { key: "onAuthorizeFailed", value: function(e4) {
          this.ioSocket.disconnect(), this.status = l2["default"].CONNECT_FAILED;
          var t4 = { code: e4.resultCode || 408, content: e4.content || "Host unreachable or timeout" };
          this.notify(this.connectFailedObservers, t4);
        } }, { key: "addConnectingObserver", value: function(e4) {
          p2.calibrator.isFunction(e4) && this.connectingObservers.push(e4);
        } }, { key: "addConnectFailedObserver", value: function(e4) {
          p2.calibrator.isFunction(e4) && this.connectFailedObservers.push(e4);
        } }, { key: "addExpiredReconnectedObserver", value: function(e4) {
          p2.calibrator.isFunction(e4) && this.expiredReconnectedObservers.push(e4);
        } }, { key: "addMessageObserver", value: function(e4, t4) {
          var n3 = this;
          this.ioSocket.io.on(e4, function(t5) {
            n3.notifyMessageObservers(e4, t5);
          }), this.messageObservers[e4] || (this.messageObservers[e4] = []), this.messageObservers[e4].push(new f2["default"](t4));
        } }, { key: "notifyMessageObservers", value: function(e4, t4) {
          for (var n3 = this.messageObservers[e4], o3 = 0; o3 < n3.length; o3++)
            n3[o3].onMessage(e4, t4);
        } }]), t3;
      }();
      t2["default"] = w2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2, r2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), i2 = n2(9), s2 = (o2 = i2) && o2.__esModule ? o2 : { "default": o2 };
      var a2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.socket = null, this.socket = t3;
        }
        return r2(e3, [{ key: "emit", value: function(e4) {
          this.socket.status !== s2["default"].CONNECT_FAILED && this.socket.status !== s2["default"].DISCONNECTED ? (e4.start(), this.doEmit(e4)) : e4.fail({ resultCode: "409", content: "Please connect first" });
        } }, { key: "doEmit", value: function(e4) {
          var t3 = this;
          if (e4.isTimeout())
            e4.fail({ resultCode: 408, content: "Host unreachable or timeout" });
          else if (this.socket.status !== s2["default"].CONNECT_FAILED)
            if (this.authenticated())
              if (this.hasPermission(e4))
                if (this.socket.status === s2["default"].CONNECTED || this.socket.status === s2["default"].RECONNECTED || this.socket.status === s2["default"].EXPIRED_RECONNECTED) {
                  if (!e4.complete) {
                    var n3 = setTimeout(function() {
                      t3.doEmit(e4);
                    }, e4.singleTimeout);
                    this.socket.doEmit(e4.name, e4.params, function(t4) {
                      clearTimeout(n3), 200 === t4.resultCode || 200 == t4.code ? e4.success(t4) : e4.fail(t4);
                    }), e4.retried++;
                  }
                } else
                  setTimeout(function() {
                    t3.doEmit(e4);
                  }, 500);
              else
                e4.fail({ resultCode: 401, content: "No permission" });
            else
              setTimeout(function() {
                t3.doEmit(e4);
              }, 500);
          else
            e4.fail({ resultCode: 408, content: "Failed to connect GoEasy." });
        } }, { key: "hasPermission", value: function(e4) {
          return !!this.socket.permissions.find(function(t3) {
            return t3 === e4.permission;
          });
        } }, { key: "authenticated", value: function() {
          return this.socket.status === s2["default"].CONNECTED || this.socket.status === s2["default"].RECONNECTING || this.socket.status === s2["default"].RECONNECTED || this.socket.status === s2["default"].EXPIRED_RECONNECTED;
        } }]), e3;
      }();
      t2["default"] = a2;
    }, function(e2, t2, n2) {
      var o2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e3) {
        return typeof e3;
      } : function(e3) {
        return e3 && "function" == typeof Symbol && e3.constructor === Symbol && e3 !== Symbol.prototype ? "symbol" : typeof e3;
      }, r2 = n2(111), i2 = n2(28), s2 = n2(50);
      n2(8)("socket.io-client");
      e2.exports = t2 = u2;
      var a2 = t2.managers = {};
      function u2(e3, t3) {
        "object" === (void 0 === e3 ? "undefined" : o2(e3)) && (t3 = e3, e3 = void 0), t3 = t3 || {};
        var n3, i3 = r2(e3), u3 = i3.source, c2 = i3.id, l2 = i3.path, f2 = a2[c2] && l2 in a2[c2].nsps;
        return t3.forceNew || t3["force new connection"] || false === t3.multiplex || f2 ? n3 = s2(u3, t3) : (a2[c2] || (a2[c2] = s2(u3, t3)), n3 = a2[c2]), i3.query && !t3.query && (t3.query = i3.query), n3.socket(i3.path, t3);
      }
      t2.protocol = i2.protocol, t2.connect = u2, t2.Manager = n2(50), t2.Socket = n2(56);
    }, function(e2, t2, n2) {
      var o2 = n2(48);
      n2(8)("socket.io-client:url");
      e2.exports = function(e3, t3) {
        var n3 = e3;
        t3 = t3 || "undefined" != typeof location && location, null == e3 && (e3 = t3.protocol + "//" + t3.host);
        "string" == typeof e3 && ("/" === e3.charAt(0) && (e3 = "/" === e3.charAt(1) ? t3.protocol + e3 : t3.host + e3), /^(https?|wss?):\/\//.test(e3) || (e3 = void 0 !== t3 ? t3.protocol + "//" + e3 : "https://" + e3), n3 = o2(e3));
        n3.port || (/^(http|ws)$/.test(n3.protocol) ? n3.port = "80" : /^(http|ws)s$/.test(n3.protocol) && (n3.port = "443"));
        n3.path = n3.path || "/";
        var r2 = -1 !== n3.host.indexOf(":") ? "[" + n3.host + "]" : n3.host;
        return n3.id = n3.protocol + "://" + r2 + ":" + n3.port, n3.href = n3.protocol + "://" + r2 + (t3 && t3.port === n3.port ? "" : ":" + n3.port), n3;
      };
    }, function(e2, t2, n2) {
      e2.exports = n2(113), e2.exports.parser = n2(13);
    }, function(e2, t2, n2) {
      var o2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e3) {
        return typeof e3;
      } : function(e3) {
        return e3 && "function" == typeof Symbol && e3.constructor === Symbol && e3 !== Symbol.prototype ? "symbol" : typeof e3;
      }, r2 = n2(51), i2 = n2(12), s2 = (n2(8)("engine.io-client:socket"), n2(55)), a2 = n2(13), u2 = n2(48), c2 = n2(22);
      function l2(e3, t3) {
        if (!(this instanceof l2))
          return new l2(e3, t3);
        t3 = t3 || {}, e3 && "object" === (void 0 === e3 ? "undefined" : o2(e3)) && (t3 = e3, e3 = null), e3 ? (e3 = u2(e3), t3.hostname = e3.host, t3.secure = "https" === e3.protocol || "wss" === e3.protocol, t3.port = e3.port, e3.query && (t3.query = e3.query)) : t3.host && (t3.hostname = u2(t3.host).host), this.secure = null != t3.secure ? t3.secure : "undefined" != typeof location && "https:" === location.protocol, t3.hostname && !t3.port && (t3.port = this.secure ? "443" : "80"), this.agent = t3.agent || false, this.hostname = t3.hostname || ("undefined" != typeof location ? location.hostname : "localhost"), this.port = t3.port || ("undefined" != typeof location && location.port ? location.port : this.secure ? 443 : 80), this.query = t3.query || {}, "string" == typeof this.query && (this.query = c2.decode(this.query)), this.upgrade = false !== t3.upgrade, this.path = (t3.path || "/engine.io").replace(/\/$/, "") + "/", this.forceJSONP = !!t3.forceJSONP, this.jsonp = false !== t3.jsonp, this.forceBase64 = !!t3.forceBase64, this.enablesXDR = !!t3.enablesXDR, this.timestampParam = t3.timestampParam || "t", this.timestampRequests = t3.timestampRequests, this.transports = t3.transports || ["polling", "websocket"], this.transportOptions = t3.transportOptions || {}, this.readyState = "", this.writeBuffer = [], this.prevBufferLen = 0, this.policyPort = t3.policyPort || 843, this.rememberUpgrade = t3.rememberUpgrade || false, this.binaryType = null, this.onlyBinaryUpgrades = t3.onlyBinaryUpgrades, this.perMessageDeflate = false !== t3.perMessageDeflate && (t3.perMessageDeflate || {}), true === this.perMessageDeflate && (this.perMessageDeflate = {}), this.perMessageDeflate && null == this.perMessageDeflate.threshold && (this.perMessageDeflate.threshold = 1024), this.pfx = t3.pfx || null, this.key = t3.key || null, this.passphrase = t3.passphrase || null, this.cert = t3.cert || null, this.ca = t3.ca || null, this.ciphers = t3.ciphers || null, this.rejectUnauthorized = t3.rejectUnauthorized === void 0 || t3.rejectUnauthorized, this.forceNode = !!t3.forceNode, this.isReactNative = "undefined" != typeof navigator && "string" == typeof navigator.product && "reactnative" === navigator.product.toLowerCase(), ("undefined" == typeof self || this.isReactNative) && (t3.extraHeaders && Object.keys(t3.extraHeaders).length > 0 && (this.extraHeaders = t3.extraHeaders), t3.localAddress && (this.localAddress = t3.localAddress)), this.id = null, this.upgrades = null, this.pingInterval = null, this.pingTimeout = null, this.pingIntervalTimer = null, this.pingTimeoutTimer = null, this.open();
      }
      e2.exports = l2, l2.priorWebsocketSuccess = false, i2(l2.prototype), l2.protocol = a2.protocol, l2.Socket = l2, l2.Transport = n2(29), l2.transports = n2(51), l2.parser = n2(13), l2.prototype.createTransport = function(e3) {
        var t3 = function(e4) {
          var t4 = {};
          for (var n4 in e4)
            e4.hasOwnProperty(n4) && (t4[n4] = e4[n4]);
          return t4;
        }(this.query);
        t3.EIO = a2.protocol, t3.transport = e3;
        var n3 = this.transportOptions[e3] || {};
        return this.id && (t3.sid = this.id), new r2[e3]({ query: t3, socket: this, agent: n3.agent || this.agent, hostname: n3.hostname || this.hostname, port: n3.port || this.port, secure: n3.secure || this.secure, path: n3.path || this.path, forceJSONP: n3.forceJSONP || this.forceJSONP, jsonp: n3.jsonp || this.jsonp, forceBase64: n3.forceBase64 || this.forceBase64, enablesXDR: n3.enablesXDR || this.enablesXDR, timestampRequests: n3.timestampRequests || this.timestampRequests, timestampParam: n3.timestampParam || this.timestampParam, policyPort: n3.policyPort || this.policyPort, pfx: n3.pfx || this.pfx, key: n3.key || this.key, passphrase: n3.passphrase || this.passphrase, cert: n3.cert || this.cert, ca: n3.ca || this.ca, ciphers: n3.ciphers || this.ciphers, rejectUnauthorized: n3.rejectUnauthorized || this.rejectUnauthorized, perMessageDeflate: n3.perMessageDeflate || this.perMessageDeflate, extraHeaders: n3.extraHeaders || this.extraHeaders, forceNode: n3.forceNode || this.forceNode, localAddress: n3.localAddress || this.localAddress, requestTimeout: n3.requestTimeout || this.requestTimeout, protocols: n3.protocols || void 0, isReactNative: this.isReactNative });
      }, l2.prototype.open = function() {
        var e3;
        if (this.rememberUpgrade && l2.priorWebsocketSuccess && -1 !== this.transports.indexOf("websocket"))
          e3 = "websocket";
        else {
          if (0 === this.transports.length) {
            var t3 = this;
            return void setTimeout(function() {
              t3.emit("error", "No transports available");
            }, 0);
          }
          e3 = this.transports[0];
        }
        this.readyState = "opening";
        try {
          e3 = this.createTransport(e3);
        } catch (n3) {
          return this.transports.shift(), void this.open();
        }
        e3.open(), this.setTransport(e3);
      }, l2.prototype.setTransport = function(e3) {
        e3.name;
        var t3 = this;
        this.transport && (this.transport.name, this.transport.removeAllListeners()), this.transport = e3, e3.on("drain", function() {
          t3.onDrain();
        }).on("packet", function(e4) {
          t3.onPacket(e4);
        }).on("error", function(e4) {
          t3.onError(e4);
        }).on("close", function() {
          t3.onClose("transport close");
        });
      }, l2.prototype.probe = function(e3) {
        var t3 = this.createTransport(e3, { probe: 1 }), n3 = false, o3 = this;
        function r3() {
          if (o3.onlyBinaryUpgrades) {
            var e4 = !this.supportsBinary && o3.transport.supportsBinary;
            n3 = n3 || e4;
          }
          n3 || (t3.send([{ type: "ping", data: "probe" }]), t3.once("packet", function(e5) {
            if (!n3)
              if ("pong" === e5.type && "probe" === e5.data) {
                if (o3.upgrading = true, o3.emit("upgrading", t3), !t3)
                  return;
                l2.priorWebsocketSuccess = "websocket" === t3.name, o3.transport.name, o3.transport.pause(function() {
                  n3 || "closed" !== o3.readyState && (f2(), o3.setTransport(t3), t3.send([{ type: "upgrade" }]), o3.emit("upgrade", t3), t3 = null, o3.upgrading = false, o3.flush());
                });
              } else {
                var r4 = new Error("probe error");
                r4.transport = t3.name, o3.emit("upgradeError", r4);
              }
          }));
        }
        function i3() {
          n3 || (n3 = true, f2(), t3.close(), t3 = null);
        }
        function s3(e4) {
          var n4 = new Error("probe error: " + e4);
          n4.transport = t3.name, i3(), o3.emit("upgradeError", n4);
        }
        function a3() {
          s3("transport closed");
        }
        function u3() {
          s3("socket closed");
        }
        function c3(e4) {
          t3 && e4.name !== t3.name && (e4.name, t3.name, i3());
        }
        function f2() {
          t3.removeListener("open", r3), t3.removeListener("error", s3), t3.removeListener("close", a3), o3.removeListener("close", u3), o3.removeListener("upgrading", c3);
        }
        l2.priorWebsocketSuccess = false, t3.once("open", r3), t3.once("error", s3), t3.once("close", a3), this.once("close", u3), this.once("upgrading", c3), t3.open();
      }, l2.prototype.onOpen = function() {
        if (this.readyState = "open", l2.priorWebsocketSuccess = "websocket" === this.transport.name, this.emit("open"), this.flush(), "open" === this.readyState && this.upgrade && this.transport.pause)
          for (var e3 = 0, t3 = this.upgrades.length; e3 < t3; e3++)
            this.probe(this.upgrades[e3]);
      }, l2.prototype.onPacket = function(e3) {
        if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState)
          switch (e3.type, e3.data, this.emit("packet", e3), this.emit("heartbeat"), e3.type) {
            case "open":
              this.onHandshake(JSON.parse(e3.data));
              break;
            case "pong":
              this.setPing(), this.emit("pong");
              break;
            case "error":
              var t3 = new Error("server error");
              t3.code = e3.data, this.onError(t3);
              break;
            case "message":
              this.emit("data", e3.data), this.emit("message", e3.data);
          }
        else
          this.readyState;
      }, l2.prototype.onHandshake = function(e3) {
        this.emit("handshake", e3), this.id = e3.sid, this.transport.query.sid = e3.sid, this.upgrades = this.filterUpgrades(e3.upgrades), this.pingInterval = e3.pingInterval, this.pingTimeout = e3.pingTimeout, this.onOpen(), "closed" !== this.readyState && (this.setPing(), this.removeListener("heartbeat", this.onHeartbeat), this.on("heartbeat", this.onHeartbeat));
      }, l2.prototype.onHeartbeat = function(e3) {
        clearTimeout(this.pingTimeoutTimer);
        var t3 = this;
        t3.pingTimeoutTimer = setTimeout(function() {
          "closed" !== t3.readyState && t3.onClose("ping timeout");
        }, e3 || t3.pingInterval + t3.pingTimeout);
      }, l2.prototype.setPing = function() {
        var e3 = this;
        clearTimeout(e3.pingIntervalTimer), e3.pingIntervalTimer = setTimeout(function() {
          e3.pingTimeout, e3.ping(), e3.onHeartbeat(e3.pingTimeout);
        }, e3.pingInterval);
      }, l2.prototype.ping = function() {
        var e3 = this;
        this.sendPacket("ping", function() {
          e3.emit("ping");
        });
      }, l2.prototype.onDrain = function() {
        this.writeBuffer.splice(0, this.prevBufferLen), this.prevBufferLen = 0, 0 === this.writeBuffer.length ? this.emit("drain") : this.flush();
      }, l2.prototype.flush = function() {
        "closed" !== this.readyState && this.transport.writable && !this.upgrading && this.writeBuffer.length && (this.writeBuffer.length, this.transport.send(this.writeBuffer), this.prevBufferLen = this.writeBuffer.length, this.emit("flush"));
      }, l2.prototype.write = l2.prototype.send = function(e3, t3, n3) {
        return this.sendPacket("message", e3, t3, n3), this;
      }, l2.prototype.sendPacket = function(e3, t3, n3, o3) {
        if ("function" == typeof t3 && (o3 = t3, t3 = void 0), "function" == typeof n3 && (o3 = n3, n3 = null), "closing" !== this.readyState && "closed" !== this.readyState) {
          (n3 = n3 || {}).compress = false !== n3.compress;
          var r3 = { type: e3, data: t3, options: n3 };
          this.emit("packetCreate", r3), this.writeBuffer.push(r3), o3 && this.once("flush", o3), this.flush();
        }
      }, l2.prototype.close = function() {
        if ("opening" === this.readyState || "open" === this.readyState) {
          this.readyState = "closing";
          var e3 = this;
          this.writeBuffer.length ? this.once("drain", function() {
            this.upgrading ? o3() : t3();
          }) : this.upgrading ? o3() : t3();
        }
        function t3() {
          e3.onClose("forced close"), e3.transport.close();
        }
        function n3() {
          e3.removeListener("upgrade", n3), e3.removeListener("upgradeError", n3), t3();
        }
        function o3() {
          e3.once("upgrade", n3), e3.once("upgradeError", n3);
        }
        return this;
      }, l2.prototype.onError = function(e3) {
        l2.priorWebsocketSuccess = false, this.emit("error", e3), this.onClose("transport error", e3);
      }, l2.prototype.onClose = function(e3, t3) {
        if ("opening" === this.readyState || "open" === this.readyState || "closing" === this.readyState) {
          clearTimeout(this.pingIntervalTimer), clearTimeout(this.pingTimeoutTimer), this.transport.removeAllListeners("close"), this.transport.close(), this.transport.removeAllListeners(), this.readyState = "closed", this.id = null, this.emit("close", e3, t3), this.writeBuffer = [], this.prevBufferLen = 0;
        }
      }, l2.prototype.filterUpgrades = function(e3) {
        for (var t3 = [], n3 = 0, o3 = e3.length; n3 < o3; n3++)
          ~s2(this.transports, e3[n3]) && t3.push(e3[n3]);
        return t3;
      };
    }, function(e2, t2, n2) {
      (function(t3) {
        var o2 = n2(115), r2 = n2(30);
        e2.exports = l2;
        var i2, s2 = /\n/g, a2 = /\\n/g;
        function u2() {
        }
        function c2() {
          return "undefined" != typeof self ? self : "undefined" != typeof window ? window : void 0 !== t3 ? t3 : {};
        }
        function l2(e3) {
          if (o2.call(this, e3), this.query = this.query || {}, !i2) {
            var t4 = c2();
            i2 = t4.___eio = t4.___eio || [];
          }
          this.index = i2.length;
          var n3 = this;
          i2.push(function(e4) {
            n3.onData(e4);
          }), this.query.j = this.index, "function" == typeof addEventListener && addEventListener("beforeunload", function() {
            n3.script && (n3.script.onerror = u2);
          }, false);
        }
        r2(l2, o2), l2.prototype.supportsBinary = false, l2.prototype.doClose = function() {
          this.script && (this.script.parentNode.removeChild(this.script), this.script = null), this.form && (this.form.parentNode.removeChild(this.form), this.form = null, this.iframe = null), o2.prototype.doClose.call(this);
        }, l2.prototype.doPoll = function() {
          var e3 = this, t4 = document.createElement("script");
          this.script && (this.script.parentNode.removeChild(this.script), this.script = null), t4.async = true, t4.src = this.uri(), t4.onerror = function(t5) {
            e3.onError("jsonp poll error", t5);
          };
          var n3 = document.getElementsByTagName("script")[0];
          n3 ? n3.parentNode.insertBefore(t4, n3) : (document.head || document.body).appendChild(t4), this.script = t4, "undefined" != typeof navigator && /gecko/i.test(navigator.userAgent) && setTimeout(function() {
            var e4 = document.createElement("iframe");
            document.body.appendChild(e4), document.body.removeChild(e4);
          }, 100);
        }, l2.prototype.doWrite = function(e3, t4) {
          var n3 = this;
          if (!this.form) {
            var o3, r3 = document.createElement("form"), i3 = document.createElement("textarea"), u3 = this.iframeId = "eio_iframe_" + this.index;
            r3.className = "socketio", r3.style.position = "absolute", r3.style.top = "-1000px", r3.style.left = "-1000px", r3.target = u3, r3.method = "POST", r3.setAttribute("accept-charset", "utf-8"), i3.name = "d", r3.appendChild(i3), document.body.appendChild(r3), this.form = r3, this.area = i3;
          }
          function c3() {
            l3(), t4();
          }
          function l3() {
            if (n3.iframe)
              try {
                n3.form.removeChild(n3.iframe);
              } catch (t5) {
                n3.onError("jsonp polling iframe removal error", t5);
              }
            try {
              var e4 = '<iframe src="javascript:0" name="' + n3.iframeId + '">';
              o3 = document.createElement(e4);
            } catch (t5) {
              (o3 = document.createElement("iframe")).name = n3.iframeId, o3.src = "javascript:0";
            }
            o3.id = n3.iframeId, n3.form.appendChild(o3), n3.iframe = o3;
          }
          this.form.action = this.uri(), l3(), e3 = e3.replace(a2, "\\\n"), this.area.value = e3.replace(s2, "\\n");
          try {
            this.form.submit();
          } catch (f2) {
          }
          this.iframe.attachEvent ? this.iframe.onreadystatechange = function() {
            "complete" === n3.iframe.readyState && c3();
          } : this.iframe.onload = c3;
        };
      }).call(this, n2(25));
    }, function(e2, t2, n2) {
      var o2 = n2(29), r2 = n2(22), i2 = n2(13), s2 = n2(30), a2 = n2(54);
      n2(8)("engine.io-client:polling");
      e2.exports = c2;
      var u2 = null != new (n2(123))({ xdomain: false }).responseType;
      function c2(e3) {
        var t3 = e3 && e3.forceBase64;
        u2 && !t3 || (this.supportsBinary = false), o2.call(this, e3);
      }
      s2(c2, o2), c2.prototype.name = "polling", c2.prototype.doOpen = function() {
        this.poll();
      }, c2.prototype.pause = function(e3) {
        var t3 = this;
        function n3() {
          t3.readyState = "paused", e3();
        }
        if (this.readyState = "pausing", this.polling || !this.writable) {
          var o3 = 0;
          this.polling && (o3++, this.once("pollComplete", function() {
            --o3 || n3();
          })), this.writable || (o3++, this.once("drain", function() {
            --o3 || n3();
          }));
        } else
          n3();
      }, c2.prototype.poll = function() {
        this.polling = true, this.doPoll(), this.emit("poll");
      }, c2.prototype.onData = function(e3) {
        var t3 = this;
        i2.decodePayload(e3, this.socket.binaryType, function(e4, n3, o3) {
          if ("opening" === t3.readyState && t3.onOpen(), "close" === e4.type)
            return t3.onClose(), false;
          t3.onPacket(e4);
        }), "closed" !== this.readyState && (this.polling = false, this.emit("pollComplete"), "open" === this.readyState ? this.poll() : this.readyState);
      }, c2.prototype.doClose = function() {
        var e3 = this;
        function t3() {
          e3.write([{ type: "close" }]);
        }
        "open" === this.readyState ? t3() : this.once("open", t3);
      }, c2.prototype.write = function(e3) {
        var t3 = this;
        this.writable = false;
        var n3 = function() {
          t3.writable = true, t3.emit("drain");
        };
        i2.encodePayload(e3, this.supportsBinary, function(e4) {
          t3.doWrite(e4, n3);
        });
      }, c2.prototype.uri = function() {
        var e3 = this.query || {}, t3 = this.secure ? "https" : "http", n3 = "";
        return false !== this.timestampRequests && (e3[this.timestampParam] = a2()), this.supportsBinary || e3.sid || (e3.b64 = 1), e3 = r2.encode(e3), this.port && ("https" === t3 && 443 !== Number(this.port) || "http" === t3 && 80 !== Number(this.port)) && (n3 = ":" + this.port), e3.length && (e3 = "?" + e3), t3 + "://" + (-1 !== this.hostname.indexOf(":") ? "[" + this.hostname + "]" : this.hostname) + n3 + this.path + e3;
      };
    }, function(e2, t2, n2) {
      e2.exports = Object.keys || function(e3) {
        var t3 = [], n3 = Object.prototype.hasOwnProperty;
        for (var o2 in e3)
          n3.call(e3, o2) && t3.push(o2);
        return t3;
      };
    }, function(e2, t2, n2) {
      t2.byteLength = function(e3) {
        var t3 = c2(e3), n3 = t3[0], o3 = t3[1];
        return 3 * (n3 + o3) / 4 - o3;
      }, t2.toByteArray = function(e3) {
        var t3, n3, o3 = c2(e3), s3 = o3[0], a3 = o3[1], u3 = new i2(function(e4, t4, n4) {
          return 3 * (t4 + n4) / 4 - n4;
        }(0, s3, a3)), l3 = 0, f2 = a3 > 0 ? s3 - 4 : s3;
        for (n3 = 0; n3 < f2; n3 += 4)
          t3 = r2[e3.charCodeAt(n3)] << 18 | r2[e3.charCodeAt(n3 + 1)] << 12 | r2[e3.charCodeAt(n3 + 2)] << 6 | r2[e3.charCodeAt(n3 + 3)], u3[l3++] = t3 >> 16 & 255, u3[l3++] = t3 >> 8 & 255, u3[l3++] = 255 & t3;
        2 === a3 && (t3 = r2[e3.charCodeAt(n3)] << 2 | r2[e3.charCodeAt(n3 + 1)] >> 4, u3[l3++] = 255 & t3);
        1 === a3 && (t3 = r2[e3.charCodeAt(n3)] << 10 | r2[e3.charCodeAt(n3 + 1)] << 4 | r2[e3.charCodeAt(n3 + 2)] >> 2, u3[l3++] = t3 >> 8 & 255, u3[l3++] = 255 & t3);
        return u3;
      }, t2.fromByteArray = function(e3) {
        for (var t3, n3 = e3.length, r3 = n3 % 3, i3 = [], s3 = 0, a3 = n3 - r3; s3 < a3; s3 += 16383)
          i3.push(l2(e3, s3, s3 + 16383 > a3 ? a3 : s3 + 16383));
        1 === r3 ? (t3 = e3[n3 - 1], i3.push(o2[t3 >> 2] + o2[t3 << 4 & 63] + "==")) : 2 === r3 && (t3 = (e3[n3 - 2] << 8) + e3[n3 - 1], i3.push(o2[t3 >> 10] + o2[t3 >> 4 & 63] + o2[t3 << 2 & 63] + "="));
        return i3.join("");
      };
      for (var o2 = [], r2 = [], i2 = "undefined" != typeof Uint8Array ? Uint8Array : Array, s2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", a2 = 0, u2 = s2.length; a2 < u2; ++a2)
        o2[a2] = s2[a2], r2[s2.charCodeAt(a2)] = a2;
      function c2(e3) {
        var t3 = e3.length;
        if (t3 % 4 > 0)
          throw new Error("Invalid string. Length must be a multiple of 4");
        var n3 = e3.indexOf("=");
        return -1 === n3 && (n3 = t3), [n3, n3 === t3 ? 0 : 4 - n3 % 4];
      }
      function l2(e3, t3, n3) {
        for (var r3, i3, s3 = [], a3 = t3; a3 < n3; a3 += 3)
          r3 = (e3[a3] << 16 & 16711680) + (e3[a3 + 1] << 8 & 65280) + (255 & e3[a3 + 2]), s3.push(o2[(i3 = r3) >> 18 & 63] + o2[i3 >> 12 & 63] + o2[i3 >> 6 & 63] + o2[63 & i3]);
        return s3.join("");
      }
      r2["-".charCodeAt(0)] = 62, r2["_".charCodeAt(0)] = 63;
    }, function(e2, t2) {
      /*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */
      t2.read = function(e3, t3, n2, o2, r2) {
        var i2, s2, a2 = 8 * r2 - o2 - 1, u2 = (1 << a2) - 1, c2 = u2 >> 1, l2 = -7, f2 = n2 ? r2 - 1 : 0, p2 = n2 ? -1 : 1, d2 = e3[t3 + f2];
        for (f2 += p2, i2 = d2 & (1 << -l2) - 1, d2 >>= -l2, l2 += a2; l2 > 0; i2 = 256 * i2 + e3[t3 + f2], f2 += p2, l2 -= 8)
          ;
        for (s2 = i2 & (1 << -l2) - 1, i2 >>= -l2, l2 += o2; l2 > 0; s2 = 256 * s2 + e3[t3 + f2], f2 += p2, l2 -= 8)
          ;
        if (0 === i2)
          i2 = 1 - c2;
        else {
          if (i2 === u2)
            return s2 ? NaN : (d2 ? -1 : 1) * Infinity;
          s2 += Math.pow(2, o2), i2 -= c2;
        }
        return (d2 ? -1 : 1) * s2 * Math.pow(2, i2 - o2);
      }, t2.write = function(e3, t3, n2, o2, r2, i2) {
        var s2, a2, u2, c2 = 8 * i2 - r2 - 1, l2 = (1 << c2) - 1, f2 = l2 >> 1, p2 = 23 === r2 ? Math.pow(2, -24) - Math.pow(2, -77) : 0, d2 = o2 ? 0 : i2 - 1, h2 = o2 ? 1 : -1, y2 = t3 < 0 || 0 === t3 && 1 / t3 < 0 ? 1 : 0;
        for (t3 = Math.abs(t3), isNaN(t3) || t3 === Infinity ? (a2 = isNaN(t3) ? 1 : 0, s2 = l2) : (s2 = Math.floor(Math.log(t3) / Math.LN2), t3 * (u2 = Math.pow(2, -s2)) < 1 && (s2--, u2 *= 2), (t3 += s2 + f2 >= 1 ? p2 / u2 : p2 * Math.pow(2, 1 - f2)) * u2 >= 2 && (s2++, u2 /= 2), s2 + f2 >= l2 ? (a2 = 0, s2 = l2) : s2 + f2 >= 1 ? (a2 = (t3 * u2 - 1) * Math.pow(2, r2), s2 += f2) : (a2 = t3 * Math.pow(2, f2 - 1) * Math.pow(2, r2), s2 = 0)); r2 >= 8; e3[n2 + d2] = 255 & a2, d2 += h2, a2 /= 256, r2 -= 8)
          ;
        for (s2 = s2 << r2 | a2, c2 += r2; c2 > 0; e3[n2 + d2] = 255 & s2, d2 += h2, s2 /= 256, c2 -= 8)
          ;
        e3[n2 + d2 - h2] |= 128 * y2;
      };
    }, function(e2, t2) {
      var n2 = {}.toString;
      e2.exports = Array.isArray || function(e3) {
        return "[object Array]" == n2.call(e3);
      };
    }, function(e2, t2) {
      function n2() {
      }
      e2.exports = function(e3, t3, o2) {
        var r2 = false;
        return o2 = o2 || n2, i2.count = e3, 0 === e3 ? t3() : i2;
        function i2(e4, n3) {
          if (i2.count <= 0)
            throw new Error("after called too many times");
          --i2.count, e4 ? (r2 = true, t3(e4), t3 = o2) : 0 !== i2.count || r2 || t3(null, n3);
        }
      };
    }, function(e2, t2, n2) {
      /*! https://mths.be/utf8js v2.1.2 by @mathias */
      var o2, r2, i2, s2 = String.fromCharCode;
      function a2(e3) {
        for (var t3, n3, o3 = [], r3 = 0, i3 = e3.length; r3 < i3; )
          (t3 = e3.charCodeAt(r3++)) >= 55296 && t3 <= 56319 && r3 < i3 ? 56320 == (64512 & (n3 = e3.charCodeAt(r3++))) ? o3.push(((1023 & t3) << 10) + (1023 & n3) + 65536) : (o3.push(t3), r3--) : o3.push(t3);
        return o3;
      }
      function u2(e3, t3) {
        if (e3 >= 55296 && e3 <= 57343) {
          if (t3)
            throw Error("Lone surrogate U+" + e3.toString(16).toUpperCase() + " is not a scalar value");
          return false;
        }
        return true;
      }
      function c2(e3, t3) {
        return s2(e3 >> t3 & 63 | 128);
      }
      function l2(e3, t3) {
        if (0 == (4294967168 & e3))
          return s2(e3);
        var n3 = "";
        return 0 == (4294965248 & e3) ? n3 = s2(e3 >> 6 & 31 | 192) : 0 == (4294901760 & e3) ? (u2(e3, t3) || (e3 = 65533), n3 = s2(e3 >> 12 & 15 | 224), n3 += c2(e3, 6)) : 0 == (4292870144 & e3) && (n3 = s2(e3 >> 18 & 7 | 240), n3 += c2(e3, 12), n3 += c2(e3, 6)), n3 += s2(63 & e3 | 128);
      }
      function f2() {
        if (i2 >= r2)
          throw Error("Invalid byte index");
        var e3 = 255 & o2[i2];
        if (i2++, 128 == (192 & e3))
          return 63 & e3;
        throw Error("Invalid continuation byte");
      }
      function p2(e3) {
        var t3, n3;
        if (i2 > r2)
          throw Error("Invalid byte index");
        if (i2 == r2)
          return false;
        if (t3 = 255 & o2[i2], i2++, 0 == (128 & t3))
          return t3;
        if (192 == (224 & t3)) {
          if ((n3 = (31 & t3) << 6 | f2()) >= 128)
            return n3;
          throw Error("Invalid continuation byte");
        }
        if (224 == (240 & t3)) {
          if ((n3 = (15 & t3) << 12 | f2() << 6 | f2()) >= 2048)
            return u2(n3, e3) ? n3 : 65533;
          throw Error("Invalid continuation byte");
        }
        if (240 == (248 & t3) && (n3 = (7 & t3) << 18 | f2() << 12 | f2() << 6 | f2()) >= 65536 && n3 <= 1114111)
          return n3;
        throw Error("Invalid UTF-8 detected");
      }
      e2.exports = { version: "2.1.2", encode: function(e3, t3) {
        for (var n3 = false !== (t3 = t3 || {}).strict, o3 = a2(e3), r3 = o3.length, i3 = -1, s3 = ""; ++i3 < r3; )
          s3 += l2(o3[i3], n3);
        return s3;
      }, decode: function(e3, t3) {
        var n3 = false !== (t3 = t3 || {}).strict;
        o2 = a2(e3), r2 = o2.length, i2 = 0;
        for (var u3, c3 = []; false !== (u3 = p2(n3)); )
          c3.push(u3);
        return function(e4) {
          for (var t4, n4 = e4.length, o3 = -1, r3 = ""; ++o3 < n4; )
            (t4 = e4[o3]) > 65535 && (r3 += s2((t4 -= 65536) >>> 10 & 1023 | 55296), t4 = 56320 | 1023 & t4), r3 += s2(t4);
          return r3;
        }(c3);
      } };
    }, function(e2, t2) {
      var n2 = void 0 !== n2 ? n2 : "undefined" != typeof WebKitBlobBuilder ? WebKitBlobBuilder : "undefined" != typeof MSBlobBuilder ? MSBlobBuilder : "undefined" != typeof MozBlobBuilder && MozBlobBuilder, o2 = function() {
        try {
          return 2 === new Blob(["hi"]).size;
        } catch (e3) {
          return false;
        }
      }(), r2 = o2 && function() {
        try {
          return 2 === new Blob([new Uint8Array([1, 2])]).size;
        } catch (e3) {
          return false;
        }
      }(), i2 = n2 && n2.prototype.append && n2.prototype.getBlob;
      function s2(e3) {
        return e3.map(function(e4) {
          if (e4.buffer instanceof ArrayBuffer) {
            var t3 = e4.buffer;
            if (e4.byteLength !== t3.byteLength) {
              var n3 = new Uint8Array(e4.byteLength);
              n3.set(new Uint8Array(t3, e4.byteOffset, e4.byteLength)), t3 = n3.buffer;
            }
            return t3;
          }
          return e4;
        });
      }
      function a2(e3, t3) {
        t3 = t3 || {};
        var o3 = new n2();
        return s2(e3).forEach(function(e4) {
          o3.append(e4);
        }), t3.type ? o3.getBlob(t3.type) : o3.getBlob();
      }
      function u2(e3, t3) {
        return new Blob(s2(e3), t3 || {});
      }
      "undefined" != typeof Blob && (a2.prototype = Blob.prototype, u2.prototype = Blob.prototype), e2.exports = o2 ? r2 ? Blob : u2 : i2 ? a2 : void 0;
    }, function(e2, t2, n2) {
      var o2 = n2(124);
      e2.exports = function(e3) {
        var t3 = e3.xdomain, n3 = e3.xscheme, r2 = e3.enablesXDR;
        try {
          if ("undefined" != typeof XMLHttpRequest && (!t3 || o2))
            return new XMLHttpRequest();
        } catch (i2) {
        }
        try {
          if ("undefined" != typeof XDomainRequest && !n3 && r2)
            return new XDomainRequest();
        } catch (i2) {
        }
        if (!t3)
          try {
            return new self[["Active"].concat("Object").join("X")]("Microsoft.XMLHTTP");
          } catch (i2) {
          }
      };
    }, function(e2, t2) {
      try {
        e2.exports = "undefined" != typeof XMLHttpRequest && "withCredentials" in new XMLHttpRequest();
      } catch (n2) {
        e2.exports = false;
      }
    }, function(e2, t2, n2) {
      (function(t3) {
        var o2, r2, i2 = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(e3) {
          return typeof e3;
        } : function(e3) {
          return e3 && "function" == typeof Symbol && e3.constructor === Symbol && e3 !== Symbol.prototype ? "symbol" : typeof e3;
        }, s2 = n2(29), a2 = n2(13), u2 = n2(22), c2 = n2(30), l2 = n2(54);
        n2(8)("engine.io-client:websocket");
        if ("undefined" == typeof index$1 && "undefined" == typeof wx$1 || "undefined" != typeof WebSocket)
          if ("undefined" != typeof WebSocket)
            o2 = WebSocket;
          else if ("undefined" != typeof self)
            o2 = self.WebSocket || self.MozWebSocket;
          else
            try {
              r2 = n2(126);
            } catch (d2) {
            }
        var f2 = o2 || r2;
        function p2(e3) {
          e3 && e3.forceBase64 && (this.supportsBinary = false), ("undefined" == typeof index$1 && "undefined" == typeof wx$1 || "undefined" != typeof WebSocket) && (this.perMessageDeflate = e3.perMessageDeflate, this.usingBrowserWebSocket = o2 && !e3.forceNode, this.protocols = e3.protocols, this.usingBrowserWebSocket || (f2 = r2)), s2.call(this, e3);
        }
        "undefined" == typeof index$1 && "undefined" == typeof wx$1 || "undefined" != typeof WebSocket || (f2 = function(e3) {
          var t4 = this;
          if (t4.onopen = function() {
          }, t4.onclose = function() {
          }, t4.onmessage = function(e4) {
          }, t4.onerror = function(e4) {
          }, "object" === ("undefined" == typeof tt ? "undefined" : i2(tt)) && tt.getSystemInfo) {
            var n3 = tt.connectSocket({ url: e3 });
            t4.send = function(e4) {
              n3.send({ data: e4 });
            }, t4.close = function() {
              n3.close();
            }, n3.onOpen(function() {
              t4.onopen();
            }), n3.onError(function(e4) {
              t4.onerror(e4);
            }), n3.onMessage(function(e4) {
              t4.onmessage(e4);
            }), n3.onClose(function() {
              t4.onclose();
            });
          } else if ("undefined" != typeof index$1)
            t4.send = function(e4) {
              index$1.sendSocketMessage({ data: e4 });
            }, t4.close = function() {
              index$1.closeSocket();
            }, index$1.onSocketOpen(function(e4) {
              t4.onopen();
            }), index$1.onSocketError(function(e4) {
              t4.onerror(e4);
            }), index$1.onSocketMessage(function(e4) {
              t4.onmessage(e4);
            }), index$1.onSocketClose(function(e4) {
              t4.onclose();
            }), index$1.connectSocket({ url: e3 });
          else {
            var o3 = wx$1.connectSocket({ url: e3 });
            t4.send = function(e4) {
              o3.send({ data: e4 });
            }, t4.close = function(e4) {
              o3.close({ code: 1e3 });
            }, o3.onOpen(function() {
              t4.onopen();
            }), o3.onError(function(e4) {
              t4.onerror(e4);
            }), o3.onMessage(function(e4) {
              t4.onmessage(e4);
            }), o3.onClose(function(e4) {
              t4.onclose(e4);
            });
          }
        }), e2.exports = p2, c2(p2, s2), p2.prototype.name = "websocket", p2.prototype.supportsBinary = false, p2.prototype.doOpen = function() {
          if (this.check()) {
            var e3, t4, n3 = this.uri();
            ("undefined" == typeof index$1 && "undefined" == typeof wx$1 || "undefined" != typeof WebSocket) && (e3 = this.protocols), (t4 = "undefined" == typeof index$1 && "undefined" == typeof wx$1 || "undefined" != typeof WebSocket ? { agent: this.agent, perMessageDeflate: this.perMessageDeflate } : { agent: this.agent }).pfx = this.pfx, t4.key = this.key, t4.passphrase = this.passphrase, t4.cert = this.cert, t4.ca = this.ca, t4.ciphers = this.ciphers, t4.rejectUnauthorized = this.rejectUnauthorized, this.extraHeaders && (t4.headers = this.extraHeaders), this.localAddress && (t4.localAddress = this.localAddress);
            try {
              "undefined" == typeof index$1 && "undefined" == typeof wx$1 || "undefined" != typeof WebSocket ? this.ws = this.usingBrowserWebSocket && !this.isReactNative ? e3 ? new f2(n3, e3) : new f2(n3) : new f2(n3, e3, t4) : this.ws = new f2(n3);
            } catch (o3) {
              return this.emit("error", o3);
            }
            this.ws.binaryType === void 0 && (this.supportsBinary = false), this.ws.supports && this.ws.supports.binary ? (this.supportsBinary = true, this.ws.binaryType = "nodebuffer") : this.ws.binaryType = "arraybuffer", this.addEventListeners();
          }
        }, p2.prototype.addEventListeners = function() {
          var e3 = this;
          this.ws.onopen = function() {
            e3.onOpen();
          }, this.ws.onclose = function() {
            e3.onClose();
          }, this.ws.onmessage = function(t4) {
            e3.onData(t4.data);
          }, this.ws.onerror = function(t4) {
            e3.onError("websocket error", t4);
          };
        }, p2.prototype.write = function(e3) {
          var n3 = this;
          this.writable = false;
          for (var o3 = e3.length, r3 = 0, i3 = o3; r3 < i3; r3++)
            !function(e4) {
              a2.encodePacket(e4, n3.supportsBinary, function(r4) {
                if ("undefined" == typeof index$1 && "undefined" == typeof wx$1 || "undefined" != typeof WebSocket) {
                  if (!n3.usingBrowserWebSocket) {
                    var i4 = {};
                    if (e4.options && (i4.compress = e4.options.compress), n3.perMessageDeflate)
                      ("string" == typeof r4 ? t3.byteLength(r4) : r4.length) < n3.perMessageDeflate.threshold && (i4.compress = false);
                  }
                  try {
                    n3.usingBrowserWebSocket ? n3.ws.send(r4) : n3.ws.send(r4, i4);
                  } catch (d2) {
                  }
                } else
                  try {
                    n3.ws.send(r4);
                  } catch (d2) {
                  }
                --o3 || s3();
              });
            }(e3[r3]);
          function s3() {
            n3.emit("flush"), setTimeout(function() {
              n3.writable = true, n3.emit("drain");
            }, 0);
          }
        }, p2.prototype.onClose = function() {
          s2.prototype.onClose.call(this);
        }, p2.prototype.doClose = function() {
          "undefined" != typeof this.ws && this.ws.close();
        }, p2.prototype.uri = function() {
          var e3 = this.query || {}, t4 = this.secure ? "wss" : "ws", n3 = "";
          return this.port && ("wss" === t4 && 443 !== Number(this.port) || "ws" === t4 && 80 !== Number(this.port)) && (n3 = ":" + this.port), this.timestampRequests && (e3[this.timestampParam] = l2()), this.supportsBinary || (e3.b64 = 1), (e3 = u2.encode(e3)).length && (e3 = "?" + e3), t4 + "://" + (-1 !== this.hostname.indexOf(":") ? "[" + this.hostname + "]" : this.hostname) + n3 + this.path + e3;
        }, p2.prototype.check = function() {
          return !(!f2 || "__initialize" in f2 && this.name === p2.prototype.name);
        };
      }).call(this, n2(53).Buffer);
    }, function(e2, t2) {
    }, function(e2, t2) {
      e2.exports = function(e3, t3) {
        for (var n2 = [], o2 = (t3 = t3 || 0) || 0; o2 < e3.length; o2++)
          n2[o2 - t3] = e3[o2];
        return n2;
      };
    }, function(e2, t2) {
      function n2(e3) {
        e3 = e3 || {}, this.ms = e3.min || 100, this.max = e3.max || 1e4, this.factor = e3.factor || 2, this.jitter = e3.jitter > 0 && e3.jitter <= 1 ? e3.jitter : 0, this.attempts = 0;
      }
      e2.exports = n2, n2.prototype.duration = function() {
        var e3 = this.ms * Math.pow(this.factor, this.attempts++);
        if (this.jitter) {
          var t3 = Math.random(), n3 = Math.floor(t3 * this.jitter * e3);
          e3 = 0 == (1 & Math.floor(10 * t3)) ? e3 - n3 : e3 + n3;
        }
        return 0 | Math.min(e3, this.max);
      }, n2.prototype.reset = function() {
        this.attempts = 0;
      }, n2.prototype.setMin = function(e3) {
        this.ms = e3;
      }, n2.prototype.setMax = function(e3) {
        this.max = e3;
      }, n2.prototype.setJitter = function(e3) {
        this.jitter = e3;
      };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = s2(n2(47)), i2 = s2(n2(9));
      function s2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var a2 = function(e3) {
        function t3(e4) {
          !function(e5, t4) {
            if (!(e5 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, t3);
          var n3 = function(e5, t4) {
            if (!e5)
              throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !t4 || "object" != typeof t4 && "function" != typeof t4 ? e5 : t4;
          }(this, (t3.__proto__ || Object.getPrototypeOf(t3)).call(this));
          return n3.reconnectingObservers = [], n3.addReconnectingObserver(e4.onReconnecting), n3.addDisconnectedObserver(e4.onDisconnected), n3;
        }
        return function(e4, t4) {
          if ("function" != typeof t4 && null !== t4)
            throw new TypeError("Super expression must either be null or a function, not " + typeof t4);
          e4.prototype = Object.create(t4 && t4.prototype, { constructor: { value: e4, enumerable: false, writable: true, configurable: true } }), t4 && (Object.setPrototypeOf ? Object.setPrototypeOf(e4, t4) : e4.__proto__ = t4);
        }(t3, r2["default"]), o2(t3, [{ key: "connect", value: function(e4) {
          (function n3(e5, t4, o3) {
            null === e5 && (e5 = Function.prototype);
            var r3 = Object.getOwnPropertyDescriptor(e5, t4);
            if (r3 === void 0) {
              var i3 = Object.getPrototypeOf(e5);
              return null === i3 ? void 0 : n3(i3, t4, o3);
            }
            if ("value" in r3)
              return r3.value;
            var s3 = r3.get;
            return s3 === void 0 ? void 0 : s3.call(o3);
          })(t3.prototype.__proto__ || Object.getPrototypeOf(t3.prototype), "connect", this).call(this), this.io = this.io.connect(e4.uri, e4.opts), this.initListener();
        } }, { key: "doEmit", value: function(e4, t4, n3) {
          this.io.emit(e4, t4, n3);
        } }, { key: "initListener", value: function() {
          var e4 = this;
          this.io.on("reconnecting", function(t4) {
            e4.status = i2["default"].CONNECTING, e4.notify(e4.reconnectingObservers, t4);
          }), this.io.on("connect", function() {
            e4.status = i2["default"].CONNECTED, e4.notify(e4.connectedObservers);
          }), this.io.on("disconnect", function() {
            e4.status = i2["default"].DISCONNECTED, e4.notify(e4.disconnectedObservers);
          }), this.io.on("connect_error", function(e5) {
          });
        } }, { key: "addReconnectingObserver", value: function(e4) {
          this.reconnectingObservers.push(e4);
        } }]), t3;
      }();
      t2["default"] = a2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(0);
      var i2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.callback = r2.noop, this.guidList = [], this.callback = t3;
        }
        return o2(e3, [{ key: "onMessage", value: function(e4, t3) {
          "string" == typeof t3 && (t3 = JSON.parse(t3)), this.guidList.findIndex(function(e5) {
            return e5 === t3.i;
          }) > -1 || (this.guidList.unshift(t3.i), this.guidList.length > 300 && this.guidList.pop(), this.callback(t3));
        } }]), e3;
      }();
      t2["default"] = i2;
    }, function(e2, t2, n2) {
      t2.__esModule = true, t2.AnonymousUserIdRepository = void 0;
      var o2 = n2(0), r2 = n2(37), i2 = function() {
        function e3() {
        }
        return e3.get = function() {
          var t3 = e3.storage;
          if (null !== t3) {
            var n3 = t3.get(e3.ANONYMOUS_USER_ID_KEY);
            if (!o2.calibrator.isEmpty(n3))
              return n3;
          }
          return null;
        }, e3.put = function(t3) {
          var n3 = e3.storage;
          null !== n3 && n3.put(e3.ANONYMOUS_USER_ID_KEY, t3);
        }, e3.storage = r2.LocalStorageDispatcher.localStorage(), e3.ANONYMOUS_USER_ID_KEY = "goeasy-anonymous-user-id", e3;
      }();
      t2.AnonymousUserIdRepository = i2;
    }, function(e2, t2, n2) {
      t2.__esModule = true, t2.clientInfo = void 0;
      var o2 = n2(31), r2 = n2(15), i2 = new (function() {
        function e3() {
          this.platform = o2.PlatformDetector.currentPlatform(), this.framework = r2.FrameworkDetector.currentFramework(), this.z = this.toZ();
        }
        return e3.prototype.toZ = function() {
          for (var e4 = JSON.stringify({ platform: this.platform, framework: this.framework }), t3 = "", n3 = 0; n3 < e4.length; n3++) {
            var o3 = e4.charCodeAt(n3);
            t3 += String.fromCharCode(o3 + 5);
          }
          return t3;
        }, e3;
      }())();
      t2.clientInfo = i2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      t2.ModuleType = { IM: "IM", PUBSUB: "PUBSUB" };
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(0), i2 = n2(5), s2 = c2(n2(3)), a2 = c2(n2(1)), u2 = n2(4);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.pubSub = null, this.pubSub = t3;
        }
        return o2(e3, [{ key: "get", value: function(e4, t3) {
          if (r2.calibrator.isFunction(e4.onSuccess) || (e4.onSuccess = r2.noop), r2.calibrator.isFunction(e4.onFailed) || (e4.onFailed = r2.noop), r2.calibrator.isDef(e4.channel)) {
            r2.calibrator.isNumber(e4.channel) && (e4.channel = e4.channel.toString());
            var n3 = new s2["default"]({ name: i2.EmitType.historyMessages, permission: a2["default"].READ, params: e4, singleTimeout: u2.SocketTimeout.commonQuerySingle, totalTimeout: u2.SocketTimeout.commonQueryTotal, success: function(t4) {
              e4.onSuccess({ code: t4.resultCode || t4.code || 200, content: t4.content });
            }, fail: function(t4) {
              e4.onFailed({ code: t4.resultCode || t4.code, content: t4.content });
            } });
            this.pubSub.goEasySocket.emit(n3);
          } else
            e4.onFailed(res);
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(0), i2 = n2(5), s2 = c2(n2(3)), a2 = c2(n2(1)), u2 = n2(4);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.pubSub = null, this.pubSub = t3;
        }
        return o2(e3, [{ key: "byChannel", value: function(e4) {
          var t3 = { channels: [], includeUsers: false, distinct: false };
          if (r2.calibrator.isFunction(e4.onSuccess) || (e4.onSuccess = r2.noop), r2.calibrator.isFunction(e4.onFailed) || (e4.onFailed = r2.noop), Array.isArray(e4.channels))
            for (var n3 = 0; n3 < e4.channels.length; n3++) {
              var o3 = e4.channels[n3];
              r2.calibrator.isNumber(o3) && (o3 = o3.toString()), t3.channels.push(o3);
            }
          if (0 != t3.channels.length) {
            1 == e4.includeUsers && (t3.includeUsers = true), 1 == e4.distinct && (t3.distinct = true);
            var c3 = new s2["default"]({ name: i2.EmitType.hereNow, permission: a2["default"].READ, params: t3, singleTimeout: u2.SocketTimeout.commonQuerySingle, totalTimeout: u2.SocketTimeout.commonQueryTotal, success: function(t4) {
              var n4 = t4.content, o4 = n4.channels;
              for (var r3 in o4)
                if (o4.hasOwnProperty(r3)) {
                  var i3 = o4[r3];
                  i3.users = i3.users.map(function(e5) {
                    return e5.data = JSON.parse(e5.data), e5;
                  });
                }
              e4.onSuccess({ code: t4.resultCode || t4.code || 200, content: n4 });
            }, fail: function(t4) {
              e4.onFailed({ code: t4.resultCode || t4.code || 200, content: t4.content });
            } });
            this.pubSub.goEasySocket.emit(c3);
          } else
            e4.onFailed({ code: 408, content: "channels is required." });
        } }, { key: "byUserId", value: function(e4) {
          var t3 = { userIds: [], distinct: true };
          if (r2.calibrator.isFunction(e4.onSuccess) || (e4.onSuccess = r2.noop), r2.calibrator.isFunction(e4.onFailed) || (e4.onFailed = r2.noop), r2.calibrator.isDef(e4.userIds) && (t3.userIds = e4.userIds), 0 == e4.distinct && (t3.distinct = false), 0 === t3.userIds.length)
            e4.onFailed({ code: 400, content: "userIds is required" });
          else if (t3.userIds.length > 500)
            e4.onFailed({ code: 400, content: "userIds is over max length 500" });
          else {
            var n3 = new s2["default"]({ name: i2.EmitType.hereNowByUserIds, permission: a2["default"].READ, params: t3, singleTimeout: u2.SocketTimeout.commonQuerySingle, totalTimeout: u2.SocketTimeout.commonQueryTotal, success: function(t4) {
              var n4 = t4.content;
              n4 = n4.map(function(e5) {
                var t5 = {};
                return t5.id = e5.userId, t5.data = e5.userData ? JSON.parse(e5.userData) : {}, t5;
              }), e4.onSuccess({ code: t4.resultCode || t4.code || 200, content: n4 });
            }, fail: function(t4) {
              e4.onFailed({ code: t4.resultCode || t4.code || 200, content: t4.content });
            } });
            this.pubSub.goEasySocket.emit(n3);
          }
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(0), i2 = c2(n2(3)), s2 = n2(5), a2 = c2(n2(1)), u2 = n2(4);
      function c2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var l2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.pubSub = null, this.pubSub = t3;
        }
        return o2(e3, [{ key: "publish", value: function(e4) {
          if (r2.calibrator.isFunction(e4.onFailed) || (e4.onFailed = r2.noop), r2.calibrator.isFunction(e4.onSuccess) || (e4.onSuccess = r2.noop), r2.calibrator.isEmpty(e4.channel))
            throw { code: 400, content: "channel is required." };
          if (r2.calibrator.isNumber(e4.channel) && (e4.channel = e4.channel.toString()), r2.calibrator.isEmpty(e4.message))
            throw { code: 400, content: "message is required." };
          if (r2.calibrator.isNumber(e4.message) && (e4.message = e4.message.toString()), !r2.calibrator.isString(e4.message))
            throw { code: 400, content: "TypeError: message requires string." };
          if (r2.calibrator.isObject(e4.notification)) {
            if (r2.calibrator.isEmpty(e4.notification.title))
              throw { code: 400, content: "notification.title is required." };
            if (!r2.calibrator.isString(e4.notification.title))
              throw { code: 400, content: "TypeError: notification.title requires string." };
            if (e4.notification.title.length > 32)
              throw { code: 400, content: "TypeError: notification.title over max length 32." };
            if (r2.calibrator.isEmpty(e4.notification.body))
              throw { code: 400, content: "notification.body is required." };
            if (!r2.calibrator.isString(e4.notification.body))
              throw { code: 400, content: "TypeError: notification.body must be string." };
            if (e4.notification.body.length > 50)
              throw { code: 400, content: "notification.body over max length 50." };
          } else if (r2.calibrator.isPrimitive(e4.notification))
            throw { code: 400, content: "TypeError: notification requires an object." };
          var t3 = { channel: e4.channel, content: e4.message, nt: e4.notification, guid: r2.UUID.get() }, n3 = new i2["default"]({ name: s2.EmitType.publish, params: t3, singleTimeout: u2.SocketTimeout.commonRequestSingle, totalTimeout: u2.SocketTimeout.commonRequestTotal, permission: a2["default"].WRITE, success: function(t4) {
            e4.onSuccess({ code: 200, content: "ok" });
          }, fail: function(t4) {
            e4.onFailed({ code: t4.resultCode, content: t4.content });
          } });
          this.pubSub.goEasySocket.emit(n3);
        } }]), e3;
      }();
      t2["default"] = l2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(0), i2 = h2(n2(3)), s2 = n2(5), a2 = h2(n2(1)), u2 = h2(n2(138)), c2 = h2(n2(17)), l2 = n2(4), f2 = h2(n2(9)), p2 = n2(27), d2 = n2(60);
      function h2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var y2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.subscriptions = [], this.pubSub = null, this.pubSub = t3;
        }
        return o2(e3, [{ key: "initialGoEasySocket", value: function() {
          var e4 = this.pubSub.goEasySocket;
          e4.addMessageObserver(c2["default"].message, this.onNewMessage.bind(this)), e4.addExpiredReconnectedObserver(this.onExpiredReconnected.bind(this)), e4.addConnectedObserver(this.onReconnected.bind(this));
        } }, { key: "resubscribe", value: function() {
          var e4 = this.subscriptions.slice(0);
          this.subscriptions = [];
          for (var t3 = 0; t3 < e4.length; t3++)
            0 != e4[t3].channels.length && this.subscribe(e4[t3]);
        } }, { key: "onExpiredReconnected", value: function() {
          this.resubscribe();
        } }, { key: "onReconnected", value: function() {
          this.pubSub.neverConnect || this.pubSub.goEasySocket.status == f2["default"].RECONNECTED || this.resubscribe();
        } }, { key: "onNewMessage", value: function(e4) {
          if (!(e4.n.indexOf("_presence") > -1)) {
            e4.a && this.pubSub.goEasySocket.sendAck("ack", { publishGuid: e4.i });
            var t3 = { time: e4.t, channel: e4.n, content: e4.c };
            p2.GoEasyEventCenter.fire(d2.PUBSUB_INTERNAL_EVENTS.MESSAGE_RECEIVED, e4), this.findSubscriptionByChannel(t3.channel).onMessage(t3);
          }
        } }, { key: "formatOptions", value: function(e4) {
          var t3 = !r2.calibrator.isEmpty(e4.channel), n3 = !r2.calibrator.isEmpty(e4.channels);
          if (this.formatCallback(e4), r2.calibrator.isFunction(e4.onMessage) || (e4.onMessage = r2.noop), !t3 && !n3)
            return e4.onFailed({ code: 400, content: "channel is required" }), false;
          if (!t3 || !n3) {
            if (t3 && (r2.calibrator.isNumber(e4.channel) && (e4.channel = e4.channel.toString()), e4.channels = [e4.channel]), n3) {
              if (!Array.isArray(e4.channels) || 0 == e4.channels.length)
                return void e4.onFailed({ code: 400, content: "channels must be an array" });
              if (e4.channels.length > 500)
                return e4.onFailed({ code: 400, content: "channels over max length:500" }), false;
              for (var o3 = 0, i3 = e4.channels.length; o3 < i3; o3++)
                if (r2.calibrator.isNumber(e4.channels[o3]) && (e4.channels[o3] = e4.channels[o3].toString()), r2.calibrator.isEmpty(e4.channels[o3]))
                  return e4.onFailed({ code: 400, content: "Channels array contains empty channel" }), false;
            }
            return true;
          }
          e4.onFailed({ code: 400, content: "subscribe to either channel or channels, not both" });
        } }, { key: "formatCallback", value: function(e4) {
          r2.calibrator.isFunction(e4.onSuccess) || (e4.onSuccess = r2.noop), r2.calibrator.isFunction(e4.onFailed) || (e4.onFailed = r2.noop);
        } }, { key: "subscribe", value: function(e4) {
          var t3 = this;
          if (this.formatOptions(e4)) {
            var n3 = new i2["default"]({ name: s2.EmitType.subscribe, permission: a2["default"].READ, singleTimeout: l2.SocketTimeout.commonInfiniteSingle, totalTimeout: l2.SocketTimeout.commonInfiniteTotal, params: { channels: e4.channels }, success: function() {
              var n4 = new u2["default"]({ channels: e4.channels, onSuccess: e4.onSuccess, onFailed: e4.onFailed, onMessage: e4.onMessage });
              t3.subscriptions.push(n4), e4.onSuccess({ code: 200, content: "ok" });
            }, fail: function(t4) {
              e4.onFailed({ code: t4.resultCode, content: t4.content });
            } });
            this.pubSub.goEasySocket.emit(n3);
          }
        } }, { key: "unsubscribe", value: function(e4) {
          var t3 = this;
          if (this.formatCallback(e4), r2.calibrator.isDef(e4.channel))
            if (r2.calibrator.isNumber(e4.channel) && (e4.channel = e4.channel.toString()), this.findSubscriptionByChannel(e4.channel)) {
              var n3 = new i2["default"]({ name: s2.EmitType.unsubscribe, params: { channel: e4.channel }, permission: a2["default"].READ, singleTimeout: l2.SocketTimeout.commonRequestSingle, totalTimeout: l2.SocketTimeout.commonRequestTotal, success: function() {
                e4.onSuccess({ code: 200, content: "ok" }), t3.removeChannel(e4.channel);
              }, fail: function(t4) {
                e4.onFailed({ code: t4.resultCode, content: t4.content });
              } });
              this.pubSub.goEasySocket.emit(n3);
            } else
              e4.onFailed({ code: 400, content: "channel[" + e4.channel + "] is not subscribed" });
          else
            e4.onFailed({ code: 400, content: "channel is required" });
        } }, { key: "removeChannel", value: function(e4) {
          for (var t3 = 0; t3 < this.subscriptions.length; t3++)
            for (var n3 = this.subscriptions[t3].channels, o3 = 0; o3 < n3.length; o3++)
              if (n3[o3] == e4) {
                this.subscriptions[t3].channels.splice(o3, 1);
                break;
              }
        } }, { key: "findSubscriptionByChannel", value: function(e4) {
          for (var t3 = false, n3 = null, o3 = this.subscriptions.length - 1; o3 >= 0; o3--) {
            for (var r3 = this.subscriptions[o3].channels, i3 = 0; i3 < r3.length; i3++)
              if (r3[i3] == e4) {
                t3 = true, n3 = this.subscriptions[o3];
                break;
              }
            if (t3)
              break;
          }
          return n3;
        } }]), e3;
      }();
      t2["default"] = y2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }();
      var r2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.channels = [], this.onSuccess = null, this.onFailed = null, this.onMessage = null, this.channels = t3.channels, this.onSuccess = t3.onSuccess, this.onFailed = t3.onFailed, this.onMessage = t3.onMessage;
        }
        return o2(e3, [{ key: "empty", value: function() {
        } }]), e3;
      }();
      t2["default"] = r2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }(), r2 = n2(0), i2 = p2(n2(3)), s2 = n2(5), a2 = p2(n2(1)), u2 = n2(4), c2 = p2(n2(17)), l2 = p2(n2(140)), f2 = p2(n2(9));
      function p2(e3) {
        return e3 && e3.__esModule ? e3 : { "default": e3 };
      }
      var d2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.presenters = [], this.pubSub = null, this.pubSub = t3;
        }
        return o2(e3, [{ key: "initialGoEasySocket", value: function() {
          var e4 = this.pubSub.goEasySocket;
          e4.addMessageObserver(c2["default"].message, this.onNewMessage.bind(this)), e4.addExpiredReconnectedObserver(this.onExpiredReconnected.bind(this)), e4.addConnectedObserver(this.onReconnected.bind(this));
        } }, { key: "resubscribe", value: function() {
          var e4 = this.presenters.slice(0);
          this.presenters = [];
          for (var t3 = 0; t3 < e4.length; t3++) {
            for (var n3 = 0; n3 < e4[t3].channels.length; n3++) {
              var o3 = e4[t3].channels[n3].split("_presence");
              e4[t3].channels[n3] = o3[0];
            }
            0 != e4[t3].channels.length && this.subscribePresence(e4[t3]);
          }
        } }, { key: "onExpiredReconnected", value: function() {
          this.resubscribe();
        } }, { key: "onReconnected", value: function() {
          this.pubSub.neverConnect || this.pubSub.goEasySocket.status == f2["default"].RECONNECTED || this.resubscribe();
        } }, { key: "onNewMessage", value: function(e4) {
          if (-1 != e4.n.indexOf("_presence")) {
            var t3 = this.findPresenceByChannel(e4.n);
            if (t3) {
              var n3 = JSON.parse(e4.c);
              n3.events = n3.events.map(function(e5) {
                var t4 = e5.userData ? JSON.parse(e5.userData) : {};
                return { time: e5.time, action: e5.action, id: e5.userId, data: t4 };
              }), t3.onPresence(n3);
            }
          }
        } }, { key: "formatOptions", value: function(e4) {
          var t3 = !r2.calibrator.isEmpty(e4.channel), n3 = !r2.calibrator.isEmpty(e4.channels);
          if (this.formatCallback(e4), r2.calibrator.isFunction(e4.onPresence) || (e4.onPresence = r2.noop), !t3 && !n3)
            return e4.onFailed({ code: 400, content: "channel is required" }), false;
          if (!t3 || !n3) {
            if (t3 && (r2.calibrator.isNumber(e4.channel) && (e4.channel = e4.channel.toString()), e4.channels = [e4.channel]), n3) {
              if (!Array.isArray(e4.channels) || 0 == e4.channels.length)
                return void e4.onFailed({ code: 400, content: "channels must be an array" });
              if (e4.channels.length > 500)
                return e4.onFailed({ code: 400, content: "channels over max length:500" }), false;
              for (var o3 = 0, i3 = e4.channels.length; o3 < i3; o3++)
                if (r2.calibrator.isNumber(e4.channels[o3]) && (e4.channels[o3] = e4.channels[o3].toString()), r2.calibrator.isEmpty(e4.channels[o3]))
                  return e4.onFailed({ code: 400, content: "Channels array contains empty channel" }), false;
            }
            return true;
          }
          e4.onFailed({ code: 400, content: "subscribe to either channel or channels, not both" });
        } }, { key: "formatCallback", value: function(e4) {
          r2.calibrator.isFunction(e4.onSuccess) || (e4.onSuccess = r2.noop), r2.calibrator.isFunction(e4.onFailed) || (e4.onFailed = r2.noop);
        } }, { key: "subscribePresence", value: function(e4) {
          var t3 = this;
          if (this.formatOptions(e4)) {
            Array.isArray(e4.channels) && (e4.channels = e4.channels.map(function(e5) {
              return e5 += "_presence";
            }));
            var n3 = new i2["default"]({ name: s2.EmitType.subscribe, permission: a2["default"].READ, singleTimeout: u2.SocketTimeout.commonInfiniteSingle, totalTimeout: u2.SocketTimeout.commonInfiniteTotal, params: { channels: e4.channels }, success: function() {
              var n4 = new l2["default"]({ channels: e4.channels, onSuccess: e4.onSuccess, onFailed: e4.onFailed, onPresence: e4.onPresence });
              t3.presenters.push(n4), e4.onSuccess({ code: 200, content: "ok" });
            }, fail: function(t4) {
              e4.onFailed({ code: t4.resultCode, content: t4.content });
            } });
            this.pubSub.goEasySocket.emit(n3);
          }
        } }, { key: "unsubscribePresence", value: function(e4) {
          var t3 = this;
          if (this.formatCallback(e4), r2.calibrator.isDef(e4.channel))
            if (e4.channel += "_presence", this.findPresenceByChannel(e4.channel)) {
              var n3 = new i2["default"]({ name: s2.EmitType.unsubscribe, params: { channel: e4.channel }, permission: a2["default"].READ, singleTimeout: u2.SocketTimeout.commonRequestSingle, totalTimeout: u2.SocketTimeout.commonRequestTotal, success: function() {
                e4.onSuccess({ code: 200, content: "ok" }), t3.removeChannel(e4.channel);
              }, fail: function(t4) {
                e4.onFailed({ code: t4.resultCode, content: t4.content });
              } });
              this.pubSub.goEasySocket.emit(n3);
            } else
              e4.onFailed({ code: 400, content: "channel[" + e4.channel + "] is not subscribed" });
          else
            e4.onFailed({ code: 400, content: "channel is required" });
        } }, { key: "removeChannel", value: function(e4) {
          for (var t3 = 0; t3 < this.presenters.length; t3++)
            for (var n3 = this.presenters[t3].channels, o3 = 0; o3 < n3.length; o3++)
              if (n3[o3] == e4) {
                this.presenters[t3].channels.splice(o3, 1);
                break;
              }
        } }, { key: "findPresenceByChannel", value: function(e4) {
          for (var t3 = false, n3 = null, o3 = this.presenters.length - 1; o3 >= 0; o3--) {
            for (var r3 = this.presenters[o3].channels, i3 = 0; i3 < r3.length; i3++)
              if (r3[i3] == e4) {
                t3 = true, n3 = this.presenters[o3];
                break;
              }
            if (t3)
              break;
          }
          return n3;
        } }]), e3;
      }();
      t2["default"] = d2;
    }, function(e2, t2, n2) {
      Object.defineProperty(t2, "__esModule", { value: true });
      var o2 = /* @__PURE__ */ function() {
        function e3(e4, t3) {
          for (var n3 = 0; n3 < t3.length; n3++) {
            var o3 = t3[n3];
            o3.enumerable = o3.enumerable || false, o3.configurable = true, "value" in o3 && (o3.writable = true), Object.defineProperty(e4, o3.key, o3);
          }
        }
        return function(t3, n3, o3) {
          return n3 && e3(t3.prototype, n3), o3 && e3(t3, o3), t3;
        };
      }();
      var r2 = function() {
        function e3(t3) {
          !function(e4, t4) {
            if (!(e4 instanceof t4))
              throw new TypeError("Cannot call a class as a function");
          }(this, e3), this.channels = [], this.onSuccess = null, this.onFailed = null, this.onPresence = null, this.channels = t3.channels, this.onSuccess = t3.onSuccess, this.onFailed = t3.onFailed, this.onPresence = t3.onPresence;
        }
        return o2(e3, [{ key: "empty", value: function() {
        } }]), e3;
      }();
      t2["default"] = r2;
    }, function(e2, t2, n2) {
      var o2 = this && this.__read || function(e3, t3) {
        var n3 = "function" == typeof Symbol && e3[Symbol.iterator];
        if (!n3)
          return e3;
        var o3, r3, i3 = n3.call(e3), s3 = [];
        try {
          for (; (void 0 === t3 || t3-- > 0) && !(o3 = i3.next()).done; )
            s3.push(o3.value);
        } catch (a3) {
          r3 = { error: a3 };
        } finally {
          try {
            o3 && !o3.done && (n3 = i3["return"]) && n3.call(i3);
          } finally {
            if (r3)
              throw r3.error;
          }
        }
        return s3;
      };
      t2.__esModule = true, t2.GoEasyNotification = void 0;
      var r2 = n2(59), i2 = n2(0), s2 = n2(27), a2 = n2(46), u2 = n2(60), c2 = n2(15), l2 = n2(31), f2 = n2(16), p2 = n2(11), d2 = n2(7), h2 = function() {
        function e3(e4) {
          this.uniappPlugin = null, this.regIdPromise = null, this.onClickNotificationCallback = null, this.allowNotification = e4, this.supportNotification() && (this.uniappPlugin = index$1.requireNativePlugin("GoEasy-Uniapp"), this.uniappPlugin ? this.regIdPromise = this.askRegId() : index$1.__f__("warn", "at node_modules/goeasy/goeasy.min.js:11", "No GoEasy-Uniapp Native Plugin."), this.listenNewMessage());
        }
        return e3.prototype.listenNewMessage = function() {
          var e4 = this;
          s2.GoEasyEventCenter.on(a2.IM_INTERNAL_EVENTS.MESSAGE_RECEIVED, function(t3) {
            return e4.onReceivedIMMessage(t3);
          }), s2.GoEasyEventCenter.on(u2.PUBSUB_INTERNAL_EVENTS.MESSAGE_RECEIVED, function(t3) {
            return e4.onReceivedPubSubMessage(t3);
          });
        }, e3.prototype.onReceivedIMMessage = function(e4) {
          var t3 = this;
          if (i2.calibrator.isObject(e4.nt) && r2.uniApp.runningBackend()) {
            var n3 = f2["default"].assemble(e4), s3 = { id: n3.messageId, tm: n3.timestamp, t: n3.type, sid: n3.senderId, rid: n3.receiverId, gid: n3.groupId, tt: e4.t, nt: e4.nt, sd: null, gd: null };
            e4.t === d2.ConversationType.PRIVATE ? p2.im._dataCache.loadData(n3.senderId, d2.ConversationType.PRIVATE).then(function(e5) {
              s3.sd = JSON.stringify(e5), t3.createLocalNotification(s3);
            })["catch"](function(e5) {
              t3.createLocalNotification(s3);
            }) : e4.t === d2.ConversationType.GROUP ? Promise.all([p2.im._dataCache.loadData(n3.senderId, d2.ConversationType.PRIVATE), p2.im._dataCache.loadData(n3.groupId, d2.ConversationType.GROUP)]).then(function(e5) {
              var n4 = o2(e5, 2), r3 = n4[0], i3 = n4[1];
              s3.sd = JSON.stringify(r3), s3.gd = JSON.stringify(i3), t3.createLocalNotification(s3);
            })["catch"](function(e5) {
              t3.createLocalNotification(s3);
            }) : this.createLocalNotification(s3);
          }
        }, e3.prototype.onReceivedPubSubMessage = function(e4) {
          if (i2.calibrator.isObject(e4.nt) && r2.uniApp.runningBackend()) {
            var t3 = { ch: e4.n, ctt: e4.c, nt: e4.nt };
            this.createLocalNotification(t3);
          }
        }, e3.prototype.createLocalNotification = function(e4) {
          var t3 = e4.nt.t, n3 = e4.nt.c, o3 = Object.assign({ title: t3, body: n3 }, e4, { g: 1 });
          delete o3.nt, i2.calibrator.isObject(o3) && o3.body && o3.title ? this.uniappPlugin ? this.uniappPlugin.createLocalNotification(o3) : "undefined" != typeof plus && plus.push.createMessage(o3.body, JSON.stringify(o3), { title: o3.title }) : index$1.__f__("warn", "at node_modules/goeasy/goeasy.min.js:11", "The notification message must contain the <title> and <body> fields");
        }, e3.prototype.askRegId = function() {
          var e4 = this, t3 = null, n3 = 0, o3 = function() {
            return new Promise(function(r3, i3) {
              e4.uniappPlugin.regId(function(e5) {
                r3(e5);
              }, function(r4) {
                if (!(1e6 === r4.data.code && n3 <= 10))
                  return clearTimeout(t3), i3(r4);
                t3 = setTimeout(function() {
                  n3++, e4.regIdPromise = o3();
                }, 3500);
              });
            });
          };
          return o3();
        }, e3.prototype.getRegIdPromise = function() {
          return this.regIdPromise;
        }, e3.prototype.supportNotification = function() {
          var e4 = l2.PlatformDetector.currentPlatform(), t3 = c2.FrameworkDetector.currentFramework();
          return this.allowNotification && t3 === c2.Framework.UNIAPP && (e4 === l2.Platform.APP_ANDROID || e4 === l2.Platform.APP_IOS);
        }, e3.prototype.parseMessage = function(e4) {
          return e4.ch ? { channel: e4.ch, content: e4.ctt } : { messageId: e4.id, timestamp: e4.tm, type: e4.t, senderId: e4.sid, senderData: e4.sd ? JSON.parse(e4.sd) : void 0, toType: e4.tt, groupId: e4.gid, groupData: e4.gd ? JSON.parse(e4.gd) : void 0 };
        }, e3.prototype.listenIOSUserNotificationClick = function() {
          var e4 = this;
          this.uniappPlugin.onClickNotification(function(t3) {
            if (e4.availableIntent(t3)) {
              var n3 = e4.parseMessage(t3);
              e4.onClickNotificationCallback(n3);
            }
          });
        }, e3.prototype.listenAndroidNewIntent = function() {
          var e4 = this;
          plus.globalEvent.addEventListener("newintent", function() {
            var t3 = plus.runtime.arguments;
            try {
              var n3 = JSON.parse(t3);
              if (n3 = e4.extactIntentIfXiaoMi(n3), !e4.availableIntent(n3))
                return;
              var o3 = e4.parseMessage(n3);
              e4.onClickNotificationCallback(o3);
            } catch (r3) {
            }
          }, false);
        }, e3.prototype.listenPlusClickNotification = function() {
          var e4 = this;
          plus.push.addEventListener("click", function(t3) {
            if (t3 && t3.payload)
              try {
                var n3 = "string" == typeof t3.payload ? JSON.parse(t3.payload) : t3.payload, o3 = e4.parseMessage(n3);
                e4.onClickNotificationCallback(o3);
              } catch (r3) {
              }
          });
        }, e3.prototype.listenGoEasyClickNotification = function() {
          var e4 = l2.PlatformDetector.currentPlatform();
          e4 === l2.Platform.APP_IOS ? this.listenIOSUserNotificationClick() : e4 === l2.Platform.APP_ANDROID && this.listenAndroidNewIntent(), this.getIntentData();
        }, e3.prototype.availableIntent = function(e4) {
          return e4 && Object.keys(e4).length && e4.g && 1 === parseInt(e4.g);
        }, e3.prototype.extactIntentIfXiaoMi = function(e4) {
          var t3 = /content=\{(\{.*\})\},/;
          if (e4.key_message && t3.exec(e4.key_message)) {
            var n3 = e4.key_message.match(t3);
            e4 = n3.length ? JSON.parse(n3[1]) : null;
          }
          return e4;
        }, e3.prototype.getIntentData = function() {
          var e4 = this;
          this.uniappPlugin.getIntentData(function(t3) {
            if (e4.availableIntent(t3)) {
              var n3 = e4.parseMessage(t3);
              e4.onClickNotificationCallback(n3);
            }
          });
        }, e3.prototype.onClickNotification = function(e4) {
          if (this.supportNotification()) {
            if (!i2.calibrator.isFunction(e4))
              throw new Error("The arguments must be a function.");
            null === this.onClickNotificationCallback ? (this.onClickNotificationCallback = e4, this.uniappPlugin ? this.listenGoEasyClickNotification() : this.listenPlusClickNotification()) : index$1.__f__("warn", "at node_modules/goeasy/goeasy.min.js:11", "The onClickNotification event has been listened on. Please do not listen to it more than once.");
          } else
            index$1.__f__("warn", "at node_modules/goeasy/goeasy.min.js:11", "The current environment doesn't support or allowNotification is false.");
        }, e3;
      }();
      t2.GoEasyNotification = h2;
    }])["default"];
  });
})(goeasy_min);
var goeasy_minExports = goeasy_min.exports;
const GoEasy = /* @__PURE__ */ getDefaultExportFromCjs(goeasy_minExports);
//! moment.js
//! version : 2.29.3
//! authors : Tim Wood, Iskren Chernev, Moment.js contributors
//! license : MIT
//! momentjs.com
var hookCallback;
function hooks() {
  return hookCallback.apply(null, arguments);
}
function setHookCallback(callback) {
  hookCallback = callback;
}
function isArray(input) {
  return input instanceof Array || Object.prototype.toString.call(input) === "[object Array]";
}
function isObject$1(input) {
  return input != null && Object.prototype.toString.call(input) === "[object Object]";
}
function hasOwnProp(a2, b2) {
  return Object.prototype.hasOwnProperty.call(a2, b2);
}
function isObjectEmpty(obj) {
  if (Object.getOwnPropertyNames) {
    return Object.getOwnPropertyNames(obj).length === 0;
  } else {
    var k;
    for (k in obj) {
      if (hasOwnProp(obj, k)) {
        return false;
      }
    }
    return true;
  }
}
function isUndefined(input) {
  return input === void 0;
}
function isNumber(input) {
  return typeof input === "number" || Object.prototype.toString.call(input) === "[object Number]";
}
function isDate(input) {
  return input instanceof Date || Object.prototype.toString.call(input) === "[object Date]";
}
function map(arr, fn2) {
  var res2 = [], i2, arrLen = arr.length;
  for (i2 = 0; i2 < arrLen; ++i2) {
    res2.push(fn2(arr[i2], i2));
  }
  return res2;
}
function extend(a2, b2) {
  for (var i2 in b2) {
    if (hasOwnProp(b2, i2)) {
      a2[i2] = b2[i2];
    }
  }
  if (hasOwnProp(b2, "toString")) {
    a2.toString = b2.toString;
  }
  if (hasOwnProp(b2, "valueOf")) {
    a2.valueOf = b2.valueOf;
  }
  return a2;
}
function createUTC(input, format2, locale2, strict) {
  return createLocalOrUTC(input, format2, locale2, strict, true).utc();
}
function defaultParsingFlags() {
  return {
    empty: false,
    unusedTokens: [],
    unusedInput: [],
    overflow: -2,
    charsLeftOver: 0,
    nullInput: false,
    invalidEra: null,
    invalidMonth: null,
    invalidFormat: false,
    userInvalidated: false,
    iso: false,
    parsedDateParts: [],
    era: null,
    meridiem: null,
    rfc2822: false,
    weekdayMismatch: false
  };
}
function getParsingFlags(m2) {
  if (m2._pf == null) {
    m2._pf = defaultParsingFlags();
  }
  return m2._pf;
}
var some;
if (Array.prototype.some) {
  some = Array.prototype.some;
} else {
  some = function(fun) {
    var t2 = Object(this), len = t2.length >>> 0, i2;
    for (i2 = 0; i2 < len; i2++) {
      if (i2 in t2 && fun.call(this, t2[i2], i2, t2)) {
        return true;
      }
    }
    return false;
  };
}
function isValid(m2) {
  if (m2._isValid == null) {
    var flags = getParsingFlags(m2), parsedParts = some.call(flags.parsedDateParts, function(i2) {
      return i2 != null;
    }), isNowValid = !isNaN(m2._d.getTime()) && flags.overflow < 0 && !flags.empty && !flags.invalidEra && !flags.invalidMonth && !flags.invalidWeekday && !flags.weekdayMismatch && !flags.nullInput && !flags.invalidFormat && !flags.userInvalidated && (!flags.meridiem || flags.meridiem && parsedParts);
    if (m2._strict) {
      isNowValid = isNowValid && flags.charsLeftOver === 0 && flags.unusedTokens.length === 0 && flags.bigHour === void 0;
    }
    if (Object.isFrozen == null || !Object.isFrozen(m2)) {
      m2._isValid = isNowValid;
    } else {
      return isNowValid;
    }
  }
  return m2._isValid;
}
function createInvalid(flags) {
  var m2 = createUTC(NaN);
  if (flags != null) {
    extend(getParsingFlags(m2), flags);
  } else {
    getParsingFlags(m2).userInvalidated = true;
  }
  return m2;
}
var momentProperties = hooks.momentProperties = [], updateInProgress = false;
function copyConfig(to2, from2) {
  var i2, prop, val, momentPropertiesLen = momentProperties.length;
  if (!isUndefined(from2._isAMomentObject)) {
    to2._isAMomentObject = from2._isAMomentObject;
  }
  if (!isUndefined(from2._i)) {
    to2._i = from2._i;
  }
  if (!isUndefined(from2._f)) {
    to2._f = from2._f;
  }
  if (!isUndefined(from2._l)) {
    to2._l = from2._l;
  }
  if (!isUndefined(from2._strict)) {
    to2._strict = from2._strict;
  }
  if (!isUndefined(from2._tzm)) {
    to2._tzm = from2._tzm;
  }
  if (!isUndefined(from2._isUTC)) {
    to2._isUTC = from2._isUTC;
  }
  if (!isUndefined(from2._offset)) {
    to2._offset = from2._offset;
  }
  if (!isUndefined(from2._pf)) {
    to2._pf = getParsingFlags(from2);
  }
  if (!isUndefined(from2._locale)) {
    to2._locale = from2._locale;
  }
  if (momentPropertiesLen > 0) {
    for (i2 = 0; i2 < momentPropertiesLen; i2++) {
      prop = momentProperties[i2];
      val = from2[prop];
      if (!isUndefined(val)) {
        to2[prop] = val;
      }
    }
  }
  return to2;
}
function Moment(config) {
  copyConfig(this, config);
  this._d = new Date(config._d != null ? config._d.getTime() : NaN);
  if (!this.isValid()) {
    this._d = /* @__PURE__ */ new Date(NaN);
  }
  if (updateInProgress === false) {
    updateInProgress = true;
    hooks.updateOffset(this);
    updateInProgress = false;
  }
}
function isMoment(obj) {
  return obj instanceof Moment || obj != null && obj._isAMomentObject != null;
}
function warn(msg) {
  if (hooks.suppressDeprecationWarnings === false && typeof console !== "undefined" && console.warn) {
    index$1.__f__("warn", "at node_modules/moment/dist/moment.js:281", "Deprecation warning: " + msg);
  }
}
function deprecate(msg, fn2) {
  var firstTime = true;
  return extend(function() {
    if (hooks.deprecationHandler != null) {
      hooks.deprecationHandler(null, msg);
    }
    if (firstTime) {
      var args = [], arg, i2, key, argLen = arguments.length;
      for (i2 = 0; i2 < argLen; i2++) {
        arg = "";
        if (typeof arguments[i2] === "object") {
          arg += "\n[" + i2 + "] ";
          for (key in arguments[0]) {
            if (hasOwnProp(arguments[0], key)) {
              arg += key + ": " + arguments[0][key] + ", ";
            }
          }
          arg = arg.slice(0, -2);
        } else {
          arg = arguments[i2];
        }
        args.push(arg);
      }
      warn(
        msg + "\nArguments: " + Array.prototype.slice.call(args).join("") + "\n" + new Error().stack
      );
      firstTime = false;
    }
    return fn2.apply(this, arguments);
  }, fn2);
}
var deprecations = {};
function deprecateSimple(name, msg) {
  if (hooks.deprecationHandler != null) {
    hooks.deprecationHandler(name, msg);
  }
  if (!deprecations[name]) {
    warn(msg);
    deprecations[name] = true;
  }
}
hooks.suppressDeprecationWarnings = false;
hooks.deprecationHandler = null;
function isFunction(input) {
  return typeof Function !== "undefined" && input instanceof Function || Object.prototype.toString.call(input) === "[object Function]";
}
function set(config) {
  var prop, i2;
  for (i2 in config) {
    if (hasOwnProp(config, i2)) {
      prop = config[i2];
      if (isFunction(prop)) {
        this[i2] = prop;
      } else {
        this["_" + i2] = prop;
      }
    }
  }
  this._config = config;
  this._dayOfMonthOrdinalParseLenient = new RegExp(
    (this._dayOfMonthOrdinalParse.source || this._ordinalParse.source) + "|" + /\d{1,2}/.source
  );
}
function mergeConfigs(parentConfig, childConfig) {
  var res2 = extend({}, parentConfig), prop;
  for (prop in childConfig) {
    if (hasOwnProp(childConfig, prop)) {
      if (isObject$1(parentConfig[prop]) && isObject$1(childConfig[prop])) {
        res2[prop] = {};
        extend(res2[prop], parentConfig[prop]);
        extend(res2[prop], childConfig[prop]);
      } else if (childConfig[prop] != null) {
        res2[prop] = childConfig[prop];
      } else {
        delete res2[prop];
      }
    }
  }
  for (prop in parentConfig) {
    if (hasOwnProp(parentConfig, prop) && !hasOwnProp(childConfig, prop) && isObject$1(parentConfig[prop])) {
      res2[prop] = extend({}, res2[prop]);
    }
  }
  return res2;
}
function Locale(config) {
  if (config != null) {
    this.set(config);
  }
}
var keys;
if (Object.keys) {
  keys = Object.keys;
} else {
  keys = function(obj) {
    var i2, res2 = [];
    for (i2 in obj) {
      if (hasOwnProp(obj, i2)) {
        res2.push(i2);
      }
    }
    return res2;
  };
}
var defaultCalendar = {
  sameDay: "[Today at] LT",
  nextDay: "[Tomorrow at] LT",
  nextWeek: "dddd [at] LT",
  lastDay: "[Yesterday at] LT",
  lastWeek: "[Last] dddd [at] LT",
  sameElse: "L"
};
function calendar(key, mom, now2) {
  var output = this._calendar[key] || this._calendar["sameElse"];
  return isFunction(output) ? output.call(mom, now2) : output;
}
function zeroFill(number, targetLength, forceSign) {
  var absNumber = "" + Math.abs(number), zerosToFill = targetLength - absNumber.length, sign2 = number >= 0;
  return (sign2 ? forceSign ? "+" : "" : "-") + Math.pow(10, Math.max(0, zerosToFill)).toString().substr(1) + absNumber;
}
var formattingTokens = /(\[[^\[]*\])|(\\)?([Hh]mm(ss)?|Mo|MM?M?M?|Do|DDDo|DD?D?D?|ddd?d?|do?|w[o|w]?|W[o|W]?|Qo?|N{1,5}|YYYYYY|YYYYY|YYYY|YY|y{2,4}|yo?|gg(ggg?)?|GG(GGG?)?|e|E|a|A|hh?|HH?|kk?|mm?|ss?|S{1,9}|x|X|zz?|ZZ?|.)/g, localFormattingTokens = /(\[[^\[]*\])|(\\)?(LTS|LT|LL?L?L?|l{1,4})/g, formatFunctions = {}, formatTokenFunctions = {};
function addFormatToken(token2, padded, ordinal2, callback) {
  var func = callback;
  if (typeof callback === "string") {
    func = function() {
      return this[callback]();
    };
  }
  if (token2) {
    formatTokenFunctions[token2] = func;
  }
  if (padded) {
    formatTokenFunctions[padded[0]] = function() {
      return zeroFill(func.apply(this, arguments), padded[1], padded[2]);
    };
  }
  if (ordinal2) {
    formatTokenFunctions[ordinal2] = function() {
      return this.localeData().ordinal(
        func.apply(this, arguments),
        token2
      );
    };
  }
}
function removeFormattingTokens(input) {
  if (input.match(/\[[\s\S]/)) {
    return input.replace(/^\[|\]$/g, "");
  }
  return input.replace(/\\/g, "");
}
function makeFormatFunction(format2) {
  var array = format2.match(formattingTokens), i2, length;
  for (i2 = 0, length = array.length; i2 < length; i2++) {
    if (formatTokenFunctions[array[i2]]) {
      array[i2] = formatTokenFunctions[array[i2]];
    } else {
      array[i2] = removeFormattingTokens(array[i2]);
    }
  }
  return function(mom) {
    var output = "", i3;
    for (i3 = 0; i3 < length; i3++) {
      output += isFunction(array[i3]) ? array[i3].call(mom, format2) : array[i3];
    }
    return output;
  };
}
function formatMoment(m2, format2) {
  if (!m2.isValid()) {
    return m2.localeData().invalidDate();
  }
  format2 = expandFormat(format2, m2.localeData());
  formatFunctions[format2] = formatFunctions[format2] || makeFormatFunction(format2);
  return formatFunctions[format2](m2);
}
function expandFormat(format2, locale2) {
  var i2 = 5;
  function replaceLongDateFormatTokens(input) {
    return locale2.longDateFormat(input) || input;
  }
  localFormattingTokens.lastIndex = 0;
  while (i2 >= 0 && localFormattingTokens.test(format2)) {
    format2 = format2.replace(
      localFormattingTokens,
      replaceLongDateFormatTokens
    );
    localFormattingTokens.lastIndex = 0;
    i2 -= 1;
  }
  return format2;
}
var defaultLongDateFormat = {
  LTS: "h:mm:ss A",
  LT: "h:mm A",
  L: "MM/DD/YYYY",
  LL: "MMMM D, YYYY",
  LLL: "MMMM D, YYYY h:mm A",
  LLLL: "dddd, MMMM D, YYYY h:mm A"
};
function longDateFormat(key) {
  var format2 = this._longDateFormat[key], formatUpper = this._longDateFormat[key.toUpperCase()];
  if (format2 || !formatUpper) {
    return format2;
  }
  this._longDateFormat[key] = formatUpper.match(formattingTokens).map(function(tok) {
    if (tok === "MMMM" || tok === "MM" || tok === "DD" || tok === "dddd") {
      return tok.slice(1);
    }
    return tok;
  }).join("");
  return this._longDateFormat[key];
}
var defaultInvalidDate = "Invalid date";
function invalidDate() {
  return this._invalidDate;
}
var defaultOrdinal = "%d", defaultDayOfMonthOrdinalParse = /\d{1,2}/;
function ordinal(number) {
  return this._ordinal.replace("%d", number);
}
var defaultRelativeTime = {
  future: "in %s",
  past: "%s ago",
  s: "a few seconds",
  ss: "%d seconds",
  m: "a minute",
  mm: "%d minutes",
  h: "an hour",
  hh: "%d hours",
  d: "a day",
  dd: "%d days",
  w: "a week",
  ww: "%d weeks",
  M: "a month",
  MM: "%d months",
  y: "a year",
  yy: "%d years"
};
function relativeTime(number, withoutSuffix, string, isFuture) {
  var output = this._relativeTime[string];
  return isFunction(output) ? output(number, withoutSuffix, string, isFuture) : output.replace(/%d/i, number);
}
function pastFuture(diff2, output) {
  var format2 = this._relativeTime[diff2 > 0 ? "future" : "past"];
  return isFunction(format2) ? format2(output) : format2.replace(/%s/i, output);
}
var aliases = {};
function addUnitAlias(unit, shorthand) {
  var lowerCase = unit.toLowerCase();
  aliases[lowerCase] = aliases[lowerCase + "s"] = aliases[shorthand] = unit;
}
function normalizeUnits(units) {
  return typeof units === "string" ? aliases[units] || aliases[units.toLowerCase()] : void 0;
}
function normalizeObjectUnits(inputObject) {
  var normalizedInput = {}, normalizedProp, prop;
  for (prop in inputObject) {
    if (hasOwnProp(inputObject, prop)) {
      normalizedProp = normalizeUnits(prop);
      if (normalizedProp) {
        normalizedInput[normalizedProp] = inputObject[prop];
      }
    }
  }
  return normalizedInput;
}
var priorities = {};
function addUnitPriority(unit, priority) {
  priorities[unit] = priority;
}
function getPrioritizedUnits(unitsObj) {
  var units = [], u2;
  for (u2 in unitsObj) {
    if (hasOwnProp(unitsObj, u2)) {
      units.push({ unit: u2, priority: priorities[u2] });
    }
  }
  units.sort(function(a2, b2) {
    return a2.priority - b2.priority;
  });
  return units;
}
function isLeapYear(year) {
  return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
}
function absFloor(number) {
  if (number < 0) {
    return Math.ceil(number) || 0;
  } else {
    return Math.floor(number);
  }
}
function toInt(argumentForCoercion) {
  var coercedNumber = +argumentForCoercion, value = 0;
  if (coercedNumber !== 0 && isFinite(coercedNumber)) {
    value = absFloor(coercedNumber);
  }
  return value;
}
function makeGetSet(unit, keepTime) {
  return function(value) {
    if (value != null) {
      set$1(this, unit, value);
      hooks.updateOffset(this, keepTime);
      return this;
    } else {
      return get(this, unit);
    }
  };
}
function get(mom, unit) {
  return mom.isValid() ? mom._d["get" + (mom._isUTC ? "UTC" : "") + unit]() : NaN;
}
function set$1(mom, unit, value) {
  if (mom.isValid() && !isNaN(value)) {
    if (unit === "FullYear" && isLeapYear(mom.year()) && mom.month() === 1 && mom.date() === 29) {
      value = toInt(value);
      mom._d["set" + (mom._isUTC ? "UTC" : "") + unit](
        value,
        mom.month(),
        daysInMonth(value, mom.month())
      );
    } else {
      mom._d["set" + (mom._isUTC ? "UTC" : "") + unit](value);
    }
  }
}
function stringGet(units) {
  units = normalizeUnits(units);
  if (isFunction(this[units])) {
    return this[units]();
  }
  return this;
}
function stringSet(units, value) {
  if (typeof units === "object") {
    units = normalizeObjectUnits(units);
    var prioritized = getPrioritizedUnits(units), i2, prioritizedLen = prioritized.length;
    for (i2 = 0; i2 < prioritizedLen; i2++) {
      this[prioritized[i2].unit](units[prioritized[i2].unit]);
    }
  } else {
    units = normalizeUnits(units);
    if (isFunction(this[units])) {
      return this[units](value);
    }
  }
  return this;
}
var match1 = /\d/, match2 = /\d\d/, match3 = /\d{3}/, match4 = /\d{4}/, match6 = /[+-]?\d{6}/, match1to2 = /\d\d?/, match3to4 = /\d\d\d\d?/, match5to6 = /\d\d\d\d\d\d?/, match1to3 = /\d{1,3}/, match1to4 = /\d{1,4}/, match1to6 = /[+-]?\d{1,6}/, matchUnsigned = /\d+/, matchSigned = /[+-]?\d+/, matchOffset = /Z|[+-]\d\d:?\d\d/gi, matchShortOffset = /Z|[+-]\d\d(?::?\d\d)?/gi, matchTimestamp = /[+-]?\d+(\.\d{1,3})?/, matchWord = /[0-9]{0,256}['a-z\u00A0-\u05FF\u0700-\uD7FF\uF900-\uFDCF\uFDF0-\uFF07\uFF10-\uFFEF]{1,256}|[\u0600-\u06FF\/]{1,256}(\s*?[\u0600-\u06FF]{1,256}){1,2}/i, regexes;
regexes = {};
function addRegexToken(token2, regex, strictRegex) {
  regexes[token2] = isFunction(regex) ? regex : function(isStrict, localeData2) {
    return isStrict && strictRegex ? strictRegex : regex;
  };
}
function getParseRegexForToken(token2, config) {
  if (!hasOwnProp(regexes, token2)) {
    return new RegExp(unescapeFormat(token2));
  }
  return regexes[token2](config._strict, config._locale);
}
function unescapeFormat(s2) {
  return regexEscape(
    s2.replace("\\", "").replace(
      /\\(\[)|\\(\])|\[([^\]\[]*)\]|\\(.)/g,
      function(matched, p1, p2, p3, p4) {
        return p1 || p2 || p3 || p4;
      }
    )
  );
}
function regexEscape(s2) {
  return s2.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");
}
var tokens = {};
function addParseToken(token2, callback) {
  var i2, func = callback, tokenLen;
  if (typeof token2 === "string") {
    token2 = [token2];
  }
  if (isNumber(callback)) {
    func = function(input, array) {
      array[callback] = toInt(input);
    };
  }
  tokenLen = token2.length;
  for (i2 = 0; i2 < tokenLen; i2++) {
    tokens[token2[i2]] = func;
  }
}
function addWeekParseToken(token2, callback) {
  addParseToken(token2, function(input, array, config, token3) {
    config._w = config._w || {};
    callback(input, config._w, config, token3);
  });
}
function addTimeToArrayFromToken(token2, input, config) {
  if (input != null && hasOwnProp(tokens, token2)) {
    tokens[token2](input, config._a, config, token2);
  }
}
var YEAR = 0, MONTH = 1, DATE = 2, HOUR = 3, MINUTE = 4, SECOND = 5, MILLISECOND = 6, WEEK = 7, WEEKDAY = 8;
function mod(n2, x) {
  return (n2 % x + x) % x;
}
var indexOf;
if (Array.prototype.indexOf) {
  indexOf = Array.prototype.indexOf;
} else {
  indexOf = function(o2) {
    var i2;
    for (i2 = 0; i2 < this.length; ++i2) {
      if (this[i2] === o2) {
        return i2;
      }
    }
    return -1;
  };
}
function daysInMonth(year, month) {
  if (isNaN(year) || isNaN(month)) {
    return NaN;
  }
  var modMonth = mod(month, 12);
  year += (month - modMonth) / 12;
  return modMonth === 1 ? isLeapYear(year) ? 29 : 28 : 31 - modMonth % 7 % 2;
}
addFormatToken("M", ["MM", 2], "Mo", function() {
  return this.month() + 1;
});
addFormatToken("MMM", 0, 0, function(format2) {
  return this.localeData().monthsShort(this, format2);
});
addFormatToken("MMMM", 0, 0, function(format2) {
  return this.localeData().months(this, format2);
});
addUnitAlias("month", "M");
addUnitPriority("month", 8);
addRegexToken("M", match1to2);
addRegexToken("MM", match1to2, match2);
addRegexToken("MMM", function(isStrict, locale2) {
  return locale2.monthsShortRegex(isStrict);
});
addRegexToken("MMMM", function(isStrict, locale2) {
  return locale2.monthsRegex(isStrict);
});
addParseToken(["M", "MM"], function(input, array) {
  array[MONTH] = toInt(input) - 1;
});
addParseToken(["MMM", "MMMM"], function(input, array, config, token2) {
  var month = config._locale.monthsParse(input, token2, config._strict);
  if (month != null) {
    array[MONTH] = month;
  } else {
    getParsingFlags(config).invalidMonth = input;
  }
});
var defaultLocaleMonths = "January_February_March_April_May_June_July_August_September_October_November_December".split(
  "_"
), defaultLocaleMonthsShort = "Jan_Feb_Mar_Apr_May_Jun_Jul_Aug_Sep_Oct_Nov_Dec".split("_"), MONTHS_IN_FORMAT = /D[oD]?(\[[^\[\]]*\]|\s)+MMMM?/, defaultMonthsShortRegex = matchWord, defaultMonthsRegex = matchWord;
function localeMonths(m2, format2) {
  if (!m2) {
    return isArray(this._months) ? this._months : this._months["standalone"];
  }
  return isArray(this._months) ? this._months[m2.month()] : this._months[(this._months.isFormat || MONTHS_IN_FORMAT).test(format2) ? "format" : "standalone"][m2.month()];
}
function localeMonthsShort(m2, format2) {
  if (!m2) {
    return isArray(this._monthsShort) ? this._monthsShort : this._monthsShort["standalone"];
  }
  return isArray(this._monthsShort) ? this._monthsShort[m2.month()] : this._monthsShort[MONTHS_IN_FORMAT.test(format2) ? "format" : "standalone"][m2.month()];
}
function handleStrictParse(monthName, format2, strict) {
  var i2, ii, mom, llc = monthName.toLocaleLowerCase();
  if (!this._monthsParse) {
    this._monthsParse = [];
    this._longMonthsParse = [];
    this._shortMonthsParse = [];
    for (i2 = 0; i2 < 12; ++i2) {
      mom = createUTC([2e3, i2]);
      this._shortMonthsParse[i2] = this.monthsShort(
        mom,
        ""
      ).toLocaleLowerCase();
      this._longMonthsParse[i2] = this.months(mom, "").toLocaleLowerCase();
    }
  }
  if (strict) {
    if (format2 === "MMM") {
      ii = indexOf.call(this._shortMonthsParse, llc);
      return ii !== -1 ? ii : null;
    } else {
      ii = indexOf.call(this._longMonthsParse, llc);
      return ii !== -1 ? ii : null;
    }
  } else {
    if (format2 === "MMM") {
      ii = indexOf.call(this._shortMonthsParse, llc);
      if (ii !== -1) {
        return ii;
      }
      ii = indexOf.call(this._longMonthsParse, llc);
      return ii !== -1 ? ii : null;
    } else {
      ii = indexOf.call(this._longMonthsParse, llc);
      if (ii !== -1) {
        return ii;
      }
      ii = indexOf.call(this._shortMonthsParse, llc);
      return ii !== -1 ? ii : null;
    }
  }
}
function localeMonthsParse(monthName, format2, strict) {
  var i2, mom, regex;
  if (this._monthsParseExact) {
    return handleStrictParse.call(this, monthName, format2, strict);
  }
  if (!this._monthsParse) {
    this._monthsParse = [];
    this._longMonthsParse = [];
    this._shortMonthsParse = [];
  }
  for (i2 = 0; i2 < 12; i2++) {
    mom = createUTC([2e3, i2]);
    if (strict && !this._longMonthsParse[i2]) {
      this._longMonthsParse[i2] = new RegExp(
        "^" + this.months(mom, "").replace(".", "") + "$",
        "i"
      );
      this._shortMonthsParse[i2] = new RegExp(
        "^" + this.monthsShort(mom, "").replace(".", "") + "$",
        "i"
      );
    }
    if (!strict && !this._monthsParse[i2]) {
      regex = "^" + this.months(mom, "") + "|^" + this.monthsShort(mom, "");
      this._monthsParse[i2] = new RegExp(regex.replace(".", ""), "i");
    }
    if (strict && format2 === "MMMM" && this._longMonthsParse[i2].test(monthName)) {
      return i2;
    } else if (strict && format2 === "MMM" && this._shortMonthsParse[i2].test(monthName)) {
      return i2;
    } else if (!strict && this._monthsParse[i2].test(monthName)) {
      return i2;
    }
  }
}
function setMonth(mom, value) {
  var dayOfMonth;
  if (!mom.isValid()) {
    return mom;
  }
  if (typeof value === "string") {
    if (/^\d+$/.test(value)) {
      value = toInt(value);
    } else {
      value = mom.localeData().monthsParse(value);
      if (!isNumber(value)) {
        return mom;
      }
    }
  }
  dayOfMonth = Math.min(mom.date(), daysInMonth(mom.year(), value));
  mom._d["set" + (mom._isUTC ? "UTC" : "") + "Month"](value, dayOfMonth);
  return mom;
}
function getSetMonth(value) {
  if (value != null) {
    setMonth(this, value);
    hooks.updateOffset(this, true);
    return this;
  } else {
    return get(this, "Month");
  }
}
function getDaysInMonth() {
  return daysInMonth(this.year(), this.month());
}
function monthsShortRegex(isStrict) {
  if (this._monthsParseExact) {
    if (!hasOwnProp(this, "_monthsRegex")) {
      computeMonthsParse.call(this);
    }
    if (isStrict) {
      return this._monthsShortStrictRegex;
    } else {
      return this._monthsShortRegex;
    }
  } else {
    if (!hasOwnProp(this, "_monthsShortRegex")) {
      this._monthsShortRegex = defaultMonthsShortRegex;
    }
    return this._monthsShortStrictRegex && isStrict ? this._monthsShortStrictRegex : this._monthsShortRegex;
  }
}
function monthsRegex(isStrict) {
  if (this._monthsParseExact) {
    if (!hasOwnProp(this, "_monthsRegex")) {
      computeMonthsParse.call(this);
    }
    if (isStrict) {
      return this._monthsStrictRegex;
    } else {
      return this._monthsRegex;
    }
  } else {
    if (!hasOwnProp(this, "_monthsRegex")) {
      this._monthsRegex = defaultMonthsRegex;
    }
    return this._monthsStrictRegex && isStrict ? this._monthsStrictRegex : this._monthsRegex;
  }
}
function computeMonthsParse() {
  function cmpLenRev(a2, b2) {
    return b2.length - a2.length;
  }
  var shortPieces = [], longPieces = [], mixedPieces = [], i2, mom;
  for (i2 = 0; i2 < 12; i2++) {
    mom = createUTC([2e3, i2]);
    shortPieces.push(this.monthsShort(mom, ""));
    longPieces.push(this.months(mom, ""));
    mixedPieces.push(this.months(mom, ""));
    mixedPieces.push(this.monthsShort(mom, ""));
  }
  shortPieces.sort(cmpLenRev);
  longPieces.sort(cmpLenRev);
  mixedPieces.sort(cmpLenRev);
  for (i2 = 0; i2 < 12; i2++) {
    shortPieces[i2] = regexEscape(shortPieces[i2]);
    longPieces[i2] = regexEscape(longPieces[i2]);
  }
  for (i2 = 0; i2 < 24; i2++) {
    mixedPieces[i2] = regexEscape(mixedPieces[i2]);
  }
  this._monthsRegex = new RegExp("^(" + mixedPieces.join("|") + ")", "i");
  this._monthsShortRegex = this._monthsRegex;
  this._monthsStrictRegex = new RegExp(
    "^(" + longPieces.join("|") + ")",
    "i"
  );
  this._monthsShortStrictRegex = new RegExp(
    "^(" + shortPieces.join("|") + ")",
    "i"
  );
}
addFormatToken("Y", 0, 0, function() {
  var y2 = this.year();
  return y2 <= 9999 ? zeroFill(y2, 4) : "+" + y2;
});
addFormatToken(0, ["YY", 2], 0, function() {
  return this.year() % 100;
});
addFormatToken(0, ["YYYY", 4], 0, "year");
addFormatToken(0, ["YYYYY", 5], 0, "year");
addFormatToken(0, ["YYYYYY", 6, true], 0, "year");
addUnitAlias("year", "y");
addUnitPriority("year", 1);
addRegexToken("Y", matchSigned);
addRegexToken("YY", match1to2, match2);
addRegexToken("YYYY", match1to4, match4);
addRegexToken("YYYYY", match1to6, match6);
addRegexToken("YYYYYY", match1to6, match6);
addParseToken(["YYYYY", "YYYYYY"], YEAR);
addParseToken("YYYY", function(input, array) {
  array[YEAR] = input.length === 2 ? hooks.parseTwoDigitYear(input) : toInt(input);
});
addParseToken("YY", function(input, array) {
  array[YEAR] = hooks.parseTwoDigitYear(input);
});
addParseToken("Y", function(input, array) {
  array[YEAR] = parseInt(input, 10);
});
function daysInYear(year) {
  return isLeapYear(year) ? 366 : 365;
}
hooks.parseTwoDigitYear = function(input) {
  return toInt(input) + (toInt(input) > 68 ? 1900 : 2e3);
};
var getSetYear = makeGetSet("FullYear", true);
function getIsLeapYear() {
  return isLeapYear(this.year());
}
function createDate(y2, m2, d2, h2, M2, s2, ms2) {
  var date;
  if (y2 < 100 && y2 >= 0) {
    date = new Date(y2 + 400, m2, d2, h2, M2, s2, ms2);
    if (isFinite(date.getFullYear())) {
      date.setFullYear(y2);
    }
  } else {
    date = new Date(y2, m2, d2, h2, M2, s2, ms2);
  }
  return date;
}
function createUTCDate(y2) {
  var date, args;
  if (y2 < 100 && y2 >= 0) {
    args = Array.prototype.slice.call(arguments);
    args[0] = y2 + 400;
    date = new Date(Date.UTC.apply(null, args));
    if (isFinite(date.getUTCFullYear())) {
      date.setUTCFullYear(y2);
    }
  } else {
    date = new Date(Date.UTC.apply(null, arguments));
  }
  return date;
}
function firstWeekOffset(year, dow, doy) {
  var fwd = 7 + dow - doy, fwdlw = (7 + createUTCDate(year, 0, fwd).getUTCDay() - dow) % 7;
  return -fwdlw + fwd - 1;
}
function dayOfYearFromWeeks(year, week, weekday, dow, doy) {
  var localWeekday = (7 + weekday - dow) % 7, weekOffset = firstWeekOffset(year, dow, doy), dayOfYear = 1 + 7 * (week - 1) + localWeekday + weekOffset, resYear, resDayOfYear;
  if (dayOfYear <= 0) {
    resYear = year - 1;
    resDayOfYear = daysInYear(resYear) + dayOfYear;
  } else if (dayOfYear > daysInYear(year)) {
    resYear = year + 1;
    resDayOfYear = dayOfYear - daysInYear(year);
  } else {
    resYear = year;
    resDayOfYear = dayOfYear;
  }
  return {
    year: resYear,
    dayOfYear: resDayOfYear
  };
}
function weekOfYear(mom, dow, doy) {
  var weekOffset = firstWeekOffset(mom.year(), dow, doy), week = Math.floor((mom.dayOfYear() - weekOffset - 1) / 7) + 1, resWeek, resYear;
  if (week < 1) {
    resYear = mom.year() - 1;
    resWeek = week + weeksInYear(resYear, dow, doy);
  } else if (week > weeksInYear(mom.year(), dow, doy)) {
    resWeek = week - weeksInYear(mom.year(), dow, doy);
    resYear = mom.year() + 1;
  } else {
    resYear = mom.year();
    resWeek = week;
  }
  return {
    week: resWeek,
    year: resYear
  };
}
function weeksInYear(year, dow, doy) {
  var weekOffset = firstWeekOffset(year, dow, doy), weekOffsetNext = firstWeekOffset(year + 1, dow, doy);
  return (daysInYear(year) - weekOffset + weekOffsetNext) / 7;
}
addFormatToken("w", ["ww", 2], "wo", "week");
addFormatToken("W", ["WW", 2], "Wo", "isoWeek");
addUnitAlias("week", "w");
addUnitAlias("isoWeek", "W");
addUnitPriority("week", 5);
addUnitPriority("isoWeek", 5);
addRegexToken("w", match1to2);
addRegexToken("ww", match1to2, match2);
addRegexToken("W", match1to2);
addRegexToken("WW", match1to2, match2);
addWeekParseToken(
  ["w", "ww", "W", "WW"],
  function(input, week, config, token2) {
    week[token2.substr(0, 1)] = toInt(input);
  }
);
function localeWeek(mom) {
  return weekOfYear(mom, this._week.dow, this._week.doy).week;
}
var defaultLocaleWeek = {
  dow: 0,
  // Sunday is the first day of the week.
  doy: 6
  // The week that contains Jan 6th is the first week of the year.
};
function localeFirstDayOfWeek() {
  return this._week.dow;
}
function localeFirstDayOfYear() {
  return this._week.doy;
}
function getSetWeek(input) {
  var week = this.localeData().week(this);
  return input == null ? week : this.add((input - week) * 7, "d");
}
function getSetISOWeek(input) {
  var week = weekOfYear(this, 1, 4).week;
  return input == null ? week : this.add((input - week) * 7, "d");
}
addFormatToken("d", 0, "do", "day");
addFormatToken("dd", 0, 0, function(format2) {
  return this.localeData().weekdaysMin(this, format2);
});
addFormatToken("ddd", 0, 0, function(format2) {
  return this.localeData().weekdaysShort(this, format2);
});
addFormatToken("dddd", 0, 0, function(format2) {
  return this.localeData().weekdays(this, format2);
});
addFormatToken("e", 0, 0, "weekday");
addFormatToken("E", 0, 0, "isoWeekday");
addUnitAlias("day", "d");
addUnitAlias("weekday", "e");
addUnitAlias("isoWeekday", "E");
addUnitPriority("day", 11);
addUnitPriority("weekday", 11);
addUnitPriority("isoWeekday", 11);
addRegexToken("d", match1to2);
addRegexToken("e", match1to2);
addRegexToken("E", match1to2);
addRegexToken("dd", function(isStrict, locale2) {
  return locale2.weekdaysMinRegex(isStrict);
});
addRegexToken("ddd", function(isStrict, locale2) {
  return locale2.weekdaysShortRegex(isStrict);
});
addRegexToken("dddd", function(isStrict, locale2) {
  return locale2.weekdaysRegex(isStrict);
});
addWeekParseToken(["dd", "ddd", "dddd"], function(input, week, config, token2) {
  var weekday = config._locale.weekdaysParse(input, token2, config._strict);
  if (weekday != null) {
    week.d = weekday;
  } else {
    getParsingFlags(config).invalidWeekday = input;
  }
});
addWeekParseToken(["d", "e", "E"], function(input, week, config, token2) {
  week[token2] = toInt(input);
});
function parseWeekday(input, locale2) {
  if (typeof input !== "string") {
    return input;
  }
  if (!isNaN(input)) {
    return parseInt(input, 10);
  }
  input = locale2.weekdaysParse(input);
  if (typeof input === "number") {
    return input;
  }
  return null;
}
function parseIsoWeekday(input, locale2) {
  if (typeof input === "string") {
    return locale2.weekdaysParse(input) % 7 || 7;
  }
  return isNaN(input) ? null : input;
}
function shiftWeekdays(ws2, n2) {
  return ws2.slice(n2, 7).concat(ws2.slice(0, n2));
}
var defaultLocaleWeekdays = "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"), defaultLocaleWeekdaysShort = "Sun_Mon_Tue_Wed_Thu_Fri_Sat".split("_"), defaultLocaleWeekdaysMin = "Su_Mo_Tu_We_Th_Fr_Sa".split("_"), defaultWeekdaysRegex = matchWord, defaultWeekdaysShortRegex = matchWord, defaultWeekdaysMinRegex = matchWord;
function localeWeekdays(m2, format2) {
  var weekdays = isArray(this._weekdays) ? this._weekdays : this._weekdays[m2 && m2 !== true && this._weekdays.isFormat.test(format2) ? "format" : "standalone"];
  return m2 === true ? shiftWeekdays(weekdays, this._week.dow) : m2 ? weekdays[m2.day()] : weekdays;
}
function localeWeekdaysShort(m2) {
  return m2 === true ? shiftWeekdays(this._weekdaysShort, this._week.dow) : m2 ? this._weekdaysShort[m2.day()] : this._weekdaysShort;
}
function localeWeekdaysMin(m2) {
  return m2 === true ? shiftWeekdays(this._weekdaysMin, this._week.dow) : m2 ? this._weekdaysMin[m2.day()] : this._weekdaysMin;
}
function handleStrictParse$1(weekdayName, format2, strict) {
  var i2, ii, mom, llc = weekdayName.toLocaleLowerCase();
  if (!this._weekdaysParse) {
    this._weekdaysParse = [];
    this._shortWeekdaysParse = [];
    this._minWeekdaysParse = [];
    for (i2 = 0; i2 < 7; ++i2) {
      mom = createUTC([2e3, 1]).day(i2);
      this._minWeekdaysParse[i2] = this.weekdaysMin(
        mom,
        ""
      ).toLocaleLowerCase();
      this._shortWeekdaysParse[i2] = this.weekdaysShort(
        mom,
        ""
      ).toLocaleLowerCase();
      this._weekdaysParse[i2] = this.weekdays(mom, "").toLocaleLowerCase();
    }
  }
  if (strict) {
    if (format2 === "dddd") {
      ii = indexOf.call(this._weekdaysParse, llc);
      return ii !== -1 ? ii : null;
    } else if (format2 === "ddd") {
      ii = indexOf.call(this._shortWeekdaysParse, llc);
      return ii !== -1 ? ii : null;
    } else {
      ii = indexOf.call(this._minWeekdaysParse, llc);
      return ii !== -1 ? ii : null;
    }
  } else {
    if (format2 === "dddd") {
      ii = indexOf.call(this._weekdaysParse, llc);
      if (ii !== -1) {
        return ii;
      }
      ii = indexOf.call(this._shortWeekdaysParse, llc);
      if (ii !== -1) {
        return ii;
      }
      ii = indexOf.call(this._minWeekdaysParse, llc);
      return ii !== -1 ? ii : null;
    } else if (format2 === "ddd") {
      ii = indexOf.call(this._shortWeekdaysParse, llc);
      if (ii !== -1) {
        return ii;
      }
      ii = indexOf.call(this._weekdaysParse, llc);
      if (ii !== -1) {
        return ii;
      }
      ii = indexOf.call(this._minWeekdaysParse, llc);
      return ii !== -1 ? ii : null;
    } else {
      ii = indexOf.call(this._minWeekdaysParse, llc);
      if (ii !== -1) {
        return ii;
      }
      ii = indexOf.call(this._weekdaysParse, llc);
      if (ii !== -1) {
        return ii;
      }
      ii = indexOf.call(this._shortWeekdaysParse, llc);
      return ii !== -1 ? ii : null;
    }
  }
}
function localeWeekdaysParse(weekdayName, format2, strict) {
  var i2, mom, regex;
  if (this._weekdaysParseExact) {
    return handleStrictParse$1.call(this, weekdayName, format2, strict);
  }
  if (!this._weekdaysParse) {
    this._weekdaysParse = [];
    this._minWeekdaysParse = [];
    this._shortWeekdaysParse = [];
    this._fullWeekdaysParse = [];
  }
  for (i2 = 0; i2 < 7; i2++) {
    mom = createUTC([2e3, 1]).day(i2);
    if (strict && !this._fullWeekdaysParse[i2]) {
      this._fullWeekdaysParse[i2] = new RegExp(
        "^" + this.weekdays(mom, "").replace(".", "\\.?") + "$",
        "i"
      );
      this._shortWeekdaysParse[i2] = new RegExp(
        "^" + this.weekdaysShort(mom, "").replace(".", "\\.?") + "$",
        "i"
      );
      this._minWeekdaysParse[i2] = new RegExp(
        "^" + this.weekdaysMin(mom, "").replace(".", "\\.?") + "$",
        "i"
      );
    }
    if (!this._weekdaysParse[i2]) {
      regex = "^" + this.weekdays(mom, "") + "|^" + this.weekdaysShort(mom, "") + "|^" + this.weekdaysMin(mom, "");
      this._weekdaysParse[i2] = new RegExp(regex.replace(".", ""), "i");
    }
    if (strict && format2 === "dddd" && this._fullWeekdaysParse[i2].test(weekdayName)) {
      return i2;
    } else if (strict && format2 === "ddd" && this._shortWeekdaysParse[i2].test(weekdayName)) {
      return i2;
    } else if (strict && format2 === "dd" && this._minWeekdaysParse[i2].test(weekdayName)) {
      return i2;
    } else if (!strict && this._weekdaysParse[i2].test(weekdayName)) {
      return i2;
    }
  }
}
function getSetDayOfWeek(input) {
  if (!this.isValid()) {
    return input != null ? this : NaN;
  }
  var day = this._isUTC ? this._d.getUTCDay() : this._d.getDay();
  if (input != null) {
    input = parseWeekday(input, this.localeData());
    return this.add(input - day, "d");
  } else {
    return day;
  }
}
function getSetLocaleDayOfWeek(input) {
  if (!this.isValid()) {
    return input != null ? this : NaN;
  }
  var weekday = (this.day() + 7 - this.localeData()._week.dow) % 7;
  return input == null ? weekday : this.add(input - weekday, "d");
}
function getSetISODayOfWeek(input) {
  if (!this.isValid()) {
    return input != null ? this : NaN;
  }
  if (input != null) {
    var weekday = parseIsoWeekday(input, this.localeData());
    return this.day(this.day() % 7 ? weekday : weekday - 7);
  } else {
    return this.day() || 7;
  }
}
function weekdaysRegex(isStrict) {
  if (this._weekdaysParseExact) {
    if (!hasOwnProp(this, "_weekdaysRegex")) {
      computeWeekdaysParse.call(this);
    }
    if (isStrict) {
      return this._weekdaysStrictRegex;
    } else {
      return this._weekdaysRegex;
    }
  } else {
    if (!hasOwnProp(this, "_weekdaysRegex")) {
      this._weekdaysRegex = defaultWeekdaysRegex;
    }
    return this._weekdaysStrictRegex && isStrict ? this._weekdaysStrictRegex : this._weekdaysRegex;
  }
}
function weekdaysShortRegex(isStrict) {
  if (this._weekdaysParseExact) {
    if (!hasOwnProp(this, "_weekdaysRegex")) {
      computeWeekdaysParse.call(this);
    }
    if (isStrict) {
      return this._weekdaysShortStrictRegex;
    } else {
      return this._weekdaysShortRegex;
    }
  } else {
    if (!hasOwnProp(this, "_weekdaysShortRegex")) {
      this._weekdaysShortRegex = defaultWeekdaysShortRegex;
    }
    return this._weekdaysShortStrictRegex && isStrict ? this._weekdaysShortStrictRegex : this._weekdaysShortRegex;
  }
}
function weekdaysMinRegex(isStrict) {
  if (this._weekdaysParseExact) {
    if (!hasOwnProp(this, "_weekdaysRegex")) {
      computeWeekdaysParse.call(this);
    }
    if (isStrict) {
      return this._weekdaysMinStrictRegex;
    } else {
      return this._weekdaysMinRegex;
    }
  } else {
    if (!hasOwnProp(this, "_weekdaysMinRegex")) {
      this._weekdaysMinRegex = defaultWeekdaysMinRegex;
    }
    return this._weekdaysMinStrictRegex && isStrict ? this._weekdaysMinStrictRegex : this._weekdaysMinRegex;
  }
}
function computeWeekdaysParse() {
  function cmpLenRev(a2, b2) {
    return b2.length - a2.length;
  }
  var minPieces = [], shortPieces = [], longPieces = [], mixedPieces = [], i2, mom, minp, shortp, longp;
  for (i2 = 0; i2 < 7; i2++) {
    mom = createUTC([2e3, 1]).day(i2);
    minp = regexEscape(this.weekdaysMin(mom, ""));
    shortp = regexEscape(this.weekdaysShort(mom, ""));
    longp = regexEscape(this.weekdays(mom, ""));
    minPieces.push(minp);
    shortPieces.push(shortp);
    longPieces.push(longp);
    mixedPieces.push(minp);
    mixedPieces.push(shortp);
    mixedPieces.push(longp);
  }
  minPieces.sort(cmpLenRev);
  shortPieces.sort(cmpLenRev);
  longPieces.sort(cmpLenRev);
  mixedPieces.sort(cmpLenRev);
  this._weekdaysRegex = new RegExp("^(" + mixedPieces.join("|") + ")", "i");
  this._weekdaysShortRegex = this._weekdaysRegex;
  this._weekdaysMinRegex = this._weekdaysRegex;
  this._weekdaysStrictRegex = new RegExp(
    "^(" + longPieces.join("|") + ")",
    "i"
  );
  this._weekdaysShortStrictRegex = new RegExp(
    "^(" + shortPieces.join("|") + ")",
    "i"
  );
  this._weekdaysMinStrictRegex = new RegExp(
    "^(" + minPieces.join("|") + ")",
    "i"
  );
}
function hFormat() {
  return this.hours() % 12 || 12;
}
function kFormat() {
  return this.hours() || 24;
}
addFormatToken("H", ["HH", 2], 0, "hour");
addFormatToken("h", ["hh", 2], 0, hFormat);
addFormatToken("k", ["kk", 2], 0, kFormat);
addFormatToken("hmm", 0, 0, function() {
  return "" + hFormat.apply(this) + zeroFill(this.minutes(), 2);
});
addFormatToken("hmmss", 0, 0, function() {
  return "" + hFormat.apply(this) + zeroFill(this.minutes(), 2) + zeroFill(this.seconds(), 2);
});
addFormatToken("Hmm", 0, 0, function() {
  return "" + this.hours() + zeroFill(this.minutes(), 2);
});
addFormatToken("Hmmss", 0, 0, function() {
  return "" + this.hours() + zeroFill(this.minutes(), 2) + zeroFill(this.seconds(), 2);
});
function meridiem(token2, lowercase) {
  addFormatToken(token2, 0, 0, function() {
    return this.localeData().meridiem(
      this.hours(),
      this.minutes(),
      lowercase
    );
  });
}
meridiem("a", true);
meridiem("A", false);
addUnitAlias("hour", "h");
addUnitPriority("hour", 13);
function matchMeridiem(isStrict, locale2) {
  return locale2._meridiemParse;
}
addRegexToken("a", matchMeridiem);
addRegexToken("A", matchMeridiem);
addRegexToken("H", match1to2);
addRegexToken("h", match1to2);
addRegexToken("k", match1to2);
addRegexToken("HH", match1to2, match2);
addRegexToken("hh", match1to2, match2);
addRegexToken("kk", match1to2, match2);
addRegexToken("hmm", match3to4);
addRegexToken("hmmss", match5to6);
addRegexToken("Hmm", match3to4);
addRegexToken("Hmmss", match5to6);
addParseToken(["H", "HH"], HOUR);
addParseToken(["k", "kk"], function(input, array, config) {
  var kInput = toInt(input);
  array[HOUR] = kInput === 24 ? 0 : kInput;
});
addParseToken(["a", "A"], function(input, array, config) {
  config._isPm = config._locale.isPM(input);
  config._meridiem = input;
});
addParseToken(["h", "hh"], function(input, array, config) {
  array[HOUR] = toInt(input);
  getParsingFlags(config).bigHour = true;
});
addParseToken("hmm", function(input, array, config) {
  var pos = input.length - 2;
  array[HOUR] = toInt(input.substr(0, pos));
  array[MINUTE] = toInt(input.substr(pos));
  getParsingFlags(config).bigHour = true;
});
addParseToken("hmmss", function(input, array, config) {
  var pos1 = input.length - 4, pos2 = input.length - 2;
  array[HOUR] = toInt(input.substr(0, pos1));
  array[MINUTE] = toInt(input.substr(pos1, 2));
  array[SECOND] = toInt(input.substr(pos2));
  getParsingFlags(config).bigHour = true;
});
addParseToken("Hmm", function(input, array, config) {
  var pos = input.length - 2;
  array[HOUR] = toInt(input.substr(0, pos));
  array[MINUTE] = toInt(input.substr(pos));
});
addParseToken("Hmmss", function(input, array, config) {
  var pos1 = input.length - 4, pos2 = input.length - 2;
  array[HOUR] = toInt(input.substr(0, pos1));
  array[MINUTE] = toInt(input.substr(pos1, 2));
  array[SECOND] = toInt(input.substr(pos2));
});
function localeIsPM(input) {
  return (input + "").toLowerCase().charAt(0) === "p";
}
var defaultLocaleMeridiemParse = /[ap]\.?m?\.?/i, getSetHour = makeGetSet("Hours", true);
function localeMeridiem(hours2, minutes2, isLower) {
  if (hours2 > 11) {
    return isLower ? "pm" : "PM";
  } else {
    return isLower ? "am" : "AM";
  }
}
var baseConfig = {
  calendar: defaultCalendar,
  longDateFormat: defaultLongDateFormat,
  invalidDate: defaultInvalidDate,
  ordinal: defaultOrdinal,
  dayOfMonthOrdinalParse: defaultDayOfMonthOrdinalParse,
  relativeTime: defaultRelativeTime,
  months: defaultLocaleMonths,
  monthsShort: defaultLocaleMonthsShort,
  week: defaultLocaleWeek,
  weekdays: defaultLocaleWeekdays,
  weekdaysMin: defaultLocaleWeekdaysMin,
  weekdaysShort: defaultLocaleWeekdaysShort,
  meridiemParse: defaultLocaleMeridiemParse
};
var locales = {}, localeFamilies = {}, globalLocale;
function commonPrefix(arr1, arr2) {
  var i2, minl = Math.min(arr1.length, arr2.length);
  for (i2 = 0; i2 < minl; i2 += 1) {
    if (arr1[i2] !== arr2[i2]) {
      return i2;
    }
  }
  return minl;
}
function normalizeLocale(key) {
  return key ? key.toLowerCase().replace("_", "-") : key;
}
function chooseLocale(names) {
  var i2 = 0, j2, next, locale2, split;
  while (i2 < names.length) {
    split = normalizeLocale(names[i2]).split("-");
    j2 = split.length;
    next = normalizeLocale(names[i2 + 1]);
    next = next ? next.split("-") : null;
    while (j2 > 0) {
      locale2 = loadLocale(split.slice(0, j2).join("-"));
      if (locale2) {
        return locale2;
      }
      if (next && next.length >= j2 && commonPrefix(split, next) >= j2 - 1) {
        break;
      }
      j2--;
    }
    i2++;
  }
  return globalLocale;
}
function isLocaleNameSane(name) {
  return name.match("^[^/\\\\]*$") != null;
}
function loadLocale(name) {
  var oldLocale = null, aliasedRequire;
  if (locales[name] === void 0 && typeof module !== "undefined" && module && module.exports && isLocaleNameSane(name)) {
    try {
      oldLocale = globalLocale._abbr;
      aliasedRequire = require;
      aliasedRequire("./locale/" + name);
      getSetGlobalLocale(oldLocale);
    } catch (e2) {
      locales[name] = null;
    }
  }
  return locales[name];
}
function getSetGlobalLocale(key, values) {
  var data;
  if (key) {
    if (isUndefined(values)) {
      data = getLocale(key);
    } else {
      data = defineLocale(key, values);
    }
    if (data) {
      globalLocale = data;
    } else {
      if (typeof console !== "undefined" && console.warn) {
        index$1.__f__(
          "warn",
          "at node_modules/moment/dist/moment.js:2125",
          "Locale " + key + " not found. Did you forget to load it?"
        );
      }
    }
  }
  return globalLocale._abbr;
}
function defineLocale(name, config) {
  if (config !== null) {
    var locale2, parentConfig = baseConfig;
    config.abbr = name;
    if (locales[name] != null) {
      deprecateSimple(
        "defineLocaleOverride",
        "use moment.updateLocale(localeName, config) to change an existing locale. moment.defineLocale(localeName, config) should only be used for creating a new locale See http://momentjs.com/guides/#/warnings/define-locale/ for more info."
      );
      parentConfig = locales[name]._config;
    } else if (config.parentLocale != null) {
      if (locales[config.parentLocale] != null) {
        parentConfig = locales[config.parentLocale]._config;
      } else {
        locale2 = loadLocale(config.parentLocale);
        if (locale2 != null) {
          parentConfig = locale2._config;
        } else {
          if (!localeFamilies[config.parentLocale]) {
            localeFamilies[config.parentLocale] = [];
          }
          localeFamilies[config.parentLocale].push({
            name,
            config
          });
          return null;
        }
      }
    }
    locales[name] = new Locale(mergeConfigs(parentConfig, config));
    if (localeFamilies[name]) {
      localeFamilies[name].forEach(function(x) {
        defineLocale(x.name, x.config);
      });
    }
    getSetGlobalLocale(name);
    return locales[name];
  } else {
    delete locales[name];
    return null;
  }
}
function updateLocale(name, config) {
  if (config != null) {
    var locale2, tmpLocale, parentConfig = baseConfig;
    if (locales[name] != null && locales[name].parentLocale != null) {
      locales[name].set(mergeConfigs(locales[name]._config, config));
    } else {
      tmpLocale = loadLocale(name);
      if (tmpLocale != null) {
        parentConfig = tmpLocale._config;
      }
      config = mergeConfigs(parentConfig, config);
      if (tmpLocale == null) {
        config.abbr = name;
      }
      locale2 = new Locale(config);
      locale2.parentLocale = locales[name];
      locales[name] = locale2;
    }
    getSetGlobalLocale(name);
  } else {
    if (locales[name] != null) {
      if (locales[name].parentLocale != null) {
        locales[name] = locales[name].parentLocale;
        if (name === getSetGlobalLocale()) {
          getSetGlobalLocale(name);
        }
      } else if (locales[name] != null) {
        delete locales[name];
      }
    }
  }
  return locales[name];
}
function getLocale(key) {
  var locale2;
  if (key && key._locale && key._locale._abbr) {
    key = key._locale._abbr;
  }
  if (!key) {
    return globalLocale;
  }
  if (!isArray(key)) {
    locale2 = loadLocale(key);
    if (locale2) {
      return locale2;
    }
    key = [key];
  }
  return chooseLocale(key);
}
function listLocales() {
  return keys(locales);
}
function checkOverflow(m2) {
  var overflow, a2 = m2._a;
  if (a2 && getParsingFlags(m2).overflow === -2) {
    overflow = a2[MONTH] < 0 || a2[MONTH] > 11 ? MONTH : a2[DATE] < 1 || a2[DATE] > daysInMonth(a2[YEAR], a2[MONTH]) ? DATE : a2[HOUR] < 0 || a2[HOUR] > 24 || a2[HOUR] === 24 && (a2[MINUTE] !== 0 || a2[SECOND] !== 0 || a2[MILLISECOND] !== 0) ? HOUR : a2[MINUTE] < 0 || a2[MINUTE] > 59 ? MINUTE : a2[SECOND] < 0 || a2[SECOND] > 59 ? SECOND : a2[MILLISECOND] < 0 || a2[MILLISECOND] > 999 ? MILLISECOND : -1;
    if (getParsingFlags(m2)._overflowDayOfYear && (overflow < YEAR || overflow > DATE)) {
      overflow = DATE;
    }
    if (getParsingFlags(m2)._overflowWeeks && overflow === -1) {
      overflow = WEEK;
    }
    if (getParsingFlags(m2)._overflowWeekday && overflow === -1) {
      overflow = WEEKDAY;
    }
    getParsingFlags(m2).overflow = overflow;
  }
  return m2;
}
var extendedIsoRegex = /^\s*((?:[+-]\d{6}|\d{4})-(?:\d\d-\d\d|W\d\d-\d|W\d\d|\d\d\d|\d\d))(?:(T| )(\d\d(?::\d\d(?::\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|\s*Z)?)?$/, basicIsoRegex = /^\s*((?:[+-]\d{6}|\d{4})(?:\d\d\d\d|W\d\d\d|W\d\d|\d\d\d|\d\d|))(?:(T| )(\d\d(?:\d\d(?:\d\d(?:[.,]\d+)?)?)?)([+-]\d\d(?::?\d\d)?|\s*Z)?)?$/, tzRegex = /Z|[+-]\d\d(?::?\d\d)?/, isoDates = [
  ["YYYYYY-MM-DD", /[+-]\d{6}-\d\d-\d\d/],
  ["YYYY-MM-DD", /\d{4}-\d\d-\d\d/],
  ["GGGG-[W]WW-E", /\d{4}-W\d\d-\d/],
  ["GGGG-[W]WW", /\d{4}-W\d\d/, false],
  ["YYYY-DDD", /\d{4}-\d{3}/],
  ["YYYY-MM", /\d{4}-\d\d/, false],
  ["YYYYYYMMDD", /[+-]\d{10}/],
  ["YYYYMMDD", /\d{8}/],
  ["GGGG[W]WWE", /\d{4}W\d{3}/],
  ["GGGG[W]WW", /\d{4}W\d{2}/, false],
  ["YYYYDDD", /\d{7}/],
  ["YYYYMM", /\d{6}/, false],
  ["YYYY", /\d{4}/, false]
], isoTimes = [
  ["HH:mm:ss.SSSS", /\d\d:\d\d:\d\d\.\d+/],
  ["HH:mm:ss,SSSS", /\d\d:\d\d:\d\d,\d+/],
  ["HH:mm:ss", /\d\d:\d\d:\d\d/],
  ["HH:mm", /\d\d:\d\d/],
  ["HHmmss.SSSS", /\d\d\d\d\d\d\.\d+/],
  ["HHmmss,SSSS", /\d\d\d\d\d\d,\d+/],
  ["HHmmss", /\d\d\d\d\d\d/],
  ["HHmm", /\d\d\d\d/],
  ["HH", /\d\d/]
], aspNetJsonRegex = /^\/?Date\((-?\d+)/i, rfc2822 = /^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|([+-]\d{4}))$/, obsOffsets = {
  UT: 0,
  GMT: 0,
  EDT: -4 * 60,
  EST: -5 * 60,
  CDT: -5 * 60,
  CST: -6 * 60,
  MDT: -6 * 60,
  MST: -7 * 60,
  PDT: -7 * 60,
  PST: -8 * 60
};
function configFromISO(config) {
  var i2, l2, string = config._i, match = extendedIsoRegex.exec(string) || basicIsoRegex.exec(string), allowTime, dateFormat, timeFormat, tzFormat, isoDatesLen = isoDates.length, isoTimesLen = isoTimes.length;
  if (match) {
    getParsingFlags(config).iso = true;
    for (i2 = 0, l2 = isoDatesLen; i2 < l2; i2++) {
      if (isoDates[i2][1].exec(match[1])) {
        dateFormat = isoDates[i2][0];
        allowTime = isoDates[i2][2] !== false;
        break;
      }
    }
    if (dateFormat == null) {
      config._isValid = false;
      return;
    }
    if (match[3]) {
      for (i2 = 0, l2 = isoTimesLen; i2 < l2; i2++) {
        if (isoTimes[i2][1].exec(match[3])) {
          timeFormat = (match[2] || " ") + isoTimes[i2][0];
          break;
        }
      }
      if (timeFormat == null) {
        config._isValid = false;
        return;
      }
    }
    if (!allowTime && timeFormat != null) {
      config._isValid = false;
      return;
    }
    if (match[4]) {
      if (tzRegex.exec(match[4])) {
        tzFormat = "Z";
      } else {
        config._isValid = false;
        return;
      }
    }
    config._f = dateFormat + (timeFormat || "") + (tzFormat || "");
    configFromStringAndFormat(config);
  } else {
    config._isValid = false;
  }
}
function extractFromRFC2822Strings(yearStr, monthStr, dayStr, hourStr, minuteStr, secondStr) {
  var result = [
    untruncateYear(yearStr),
    defaultLocaleMonthsShort.indexOf(monthStr),
    parseInt(dayStr, 10),
    parseInt(hourStr, 10),
    parseInt(minuteStr, 10)
  ];
  if (secondStr) {
    result.push(parseInt(secondStr, 10));
  }
  return result;
}
function untruncateYear(yearStr) {
  var year = parseInt(yearStr, 10);
  if (year <= 49) {
    return 2e3 + year;
  } else if (year <= 999) {
    return 1900 + year;
  }
  return year;
}
function preprocessRFC2822(s2) {
  return s2.replace(/\([^)]*\)|[\n\t]/g, " ").replace(/(\s\s+)/g, " ").replace(/^\s\s*/, "").replace(/\s\s*$/, "");
}
function checkWeekday(weekdayStr, parsedInput, config) {
  if (weekdayStr) {
    var weekdayProvided = defaultLocaleWeekdaysShort.indexOf(weekdayStr), weekdayActual = new Date(
      parsedInput[0],
      parsedInput[1],
      parsedInput[2]
    ).getDay();
    if (weekdayProvided !== weekdayActual) {
      getParsingFlags(config).weekdayMismatch = true;
      config._isValid = false;
      return false;
    }
  }
  return true;
}
function calculateOffset(obsOffset, militaryOffset, numOffset) {
  if (obsOffset) {
    return obsOffsets[obsOffset];
  } else if (militaryOffset) {
    return 0;
  } else {
    var hm = parseInt(numOffset, 10), m2 = hm % 100, h2 = (hm - m2) / 100;
    return h2 * 60 + m2;
  }
}
function configFromRFC2822(config) {
  var match = rfc2822.exec(preprocessRFC2822(config._i)), parsedArray;
  if (match) {
    parsedArray = extractFromRFC2822Strings(
      match[4],
      match[3],
      match[2],
      match[5],
      match[6],
      match[7]
    );
    if (!checkWeekday(match[1], parsedArray, config)) {
      return;
    }
    config._a = parsedArray;
    config._tzm = calculateOffset(match[8], match[9], match[10]);
    config._d = createUTCDate.apply(null, config._a);
    config._d.setUTCMinutes(config._d.getUTCMinutes() - config._tzm);
    getParsingFlags(config).rfc2822 = true;
  } else {
    config._isValid = false;
  }
}
function configFromString(config) {
  var matched = aspNetJsonRegex.exec(config._i);
  if (matched !== null) {
    config._d = /* @__PURE__ */ new Date(+matched[1]);
    return;
  }
  configFromISO(config);
  if (config._isValid === false) {
    delete config._isValid;
  } else {
    return;
  }
  configFromRFC2822(config);
  if (config._isValid === false) {
    delete config._isValid;
  } else {
    return;
  }
  if (config._strict) {
    config._isValid = false;
  } else {
    hooks.createFromInputFallback(config);
  }
}
hooks.createFromInputFallback = deprecate(
  "value provided is not in a recognized RFC2822 or ISO format. moment construction falls back to js Date(), which is not reliable across all browsers and versions. Non RFC2822/ISO date formats are discouraged. Please refer to http://momentjs.com/guides/#/warnings/js-date/ for more info.",
  function(config) {
    config._d = /* @__PURE__ */ new Date(config._i + (config._useUTC ? " UTC" : ""));
  }
);
function defaults(a2, b2, c2) {
  if (a2 != null) {
    return a2;
  }
  if (b2 != null) {
    return b2;
  }
  return c2;
}
function currentDateArray(config) {
  var nowValue = new Date(hooks.now());
  if (config._useUTC) {
    return [
      nowValue.getUTCFullYear(),
      nowValue.getUTCMonth(),
      nowValue.getUTCDate()
    ];
  }
  return [nowValue.getFullYear(), nowValue.getMonth(), nowValue.getDate()];
}
function configFromArray(config) {
  var i2, date, input = [], currentDate, expectedWeekday, yearToUse;
  if (config._d) {
    return;
  }
  currentDate = currentDateArray(config);
  if (config._w && config._a[DATE] == null && config._a[MONTH] == null) {
    dayOfYearFromWeekInfo(config);
  }
  if (config._dayOfYear != null) {
    yearToUse = defaults(config._a[YEAR], currentDate[YEAR]);
    if (config._dayOfYear > daysInYear(yearToUse) || config._dayOfYear === 0) {
      getParsingFlags(config)._overflowDayOfYear = true;
    }
    date = createUTCDate(yearToUse, 0, config._dayOfYear);
    config._a[MONTH] = date.getUTCMonth();
    config._a[DATE] = date.getUTCDate();
  }
  for (i2 = 0; i2 < 3 && config._a[i2] == null; ++i2) {
    config._a[i2] = input[i2] = currentDate[i2];
  }
  for (; i2 < 7; i2++) {
    config._a[i2] = input[i2] = config._a[i2] == null ? i2 === 2 ? 1 : 0 : config._a[i2];
  }
  if (config._a[HOUR] === 24 && config._a[MINUTE] === 0 && config._a[SECOND] === 0 && config._a[MILLISECOND] === 0) {
    config._nextDay = true;
    config._a[HOUR] = 0;
  }
  config._d = (config._useUTC ? createUTCDate : createDate).apply(
    null,
    input
  );
  expectedWeekday = config._useUTC ? config._d.getUTCDay() : config._d.getDay();
  if (config._tzm != null) {
    config._d.setUTCMinutes(config._d.getUTCMinutes() - config._tzm);
  }
  if (config._nextDay) {
    config._a[HOUR] = 24;
  }
  if (config._w && typeof config._w.d !== "undefined" && config._w.d !== expectedWeekday) {
    getParsingFlags(config).weekdayMismatch = true;
  }
}
function dayOfYearFromWeekInfo(config) {
  var w2, weekYear, week, weekday, dow, doy, temp, weekdayOverflow, curWeek;
  w2 = config._w;
  if (w2.GG != null || w2.W != null || w2.E != null) {
    dow = 1;
    doy = 4;
    weekYear = defaults(
      w2.GG,
      config._a[YEAR],
      weekOfYear(createLocal(), 1, 4).year
    );
    week = defaults(w2.W, 1);
    weekday = defaults(w2.E, 1);
    if (weekday < 1 || weekday > 7) {
      weekdayOverflow = true;
    }
  } else {
    dow = config._locale._week.dow;
    doy = config._locale._week.doy;
    curWeek = weekOfYear(createLocal(), dow, doy);
    weekYear = defaults(w2.gg, config._a[YEAR], curWeek.year);
    week = defaults(w2.w, curWeek.week);
    if (w2.d != null) {
      weekday = w2.d;
      if (weekday < 0 || weekday > 6) {
        weekdayOverflow = true;
      }
    } else if (w2.e != null) {
      weekday = w2.e + dow;
      if (w2.e < 0 || w2.e > 6) {
        weekdayOverflow = true;
      }
    } else {
      weekday = dow;
    }
  }
  if (week < 1 || week > weeksInYear(weekYear, dow, doy)) {
    getParsingFlags(config)._overflowWeeks = true;
  } else if (weekdayOverflow != null) {
    getParsingFlags(config)._overflowWeekday = true;
  } else {
    temp = dayOfYearFromWeeks(weekYear, week, weekday, dow, doy);
    config._a[YEAR] = temp.year;
    config._dayOfYear = temp.dayOfYear;
  }
}
hooks.ISO_8601 = function() {
};
hooks.RFC_2822 = function() {
};
function configFromStringAndFormat(config) {
  if (config._f === hooks.ISO_8601) {
    configFromISO(config);
    return;
  }
  if (config._f === hooks.RFC_2822) {
    configFromRFC2822(config);
    return;
  }
  config._a = [];
  getParsingFlags(config).empty = true;
  var string = "" + config._i, i2, parsedInput, tokens2, token2, skipped, stringLength = string.length, totalParsedInputLength = 0, era, tokenLen;
  tokens2 = expandFormat(config._f, config._locale).match(formattingTokens) || [];
  tokenLen = tokens2.length;
  for (i2 = 0; i2 < tokenLen; i2++) {
    token2 = tokens2[i2];
    parsedInput = (string.match(getParseRegexForToken(token2, config)) || [])[0];
    if (parsedInput) {
      skipped = string.substr(0, string.indexOf(parsedInput));
      if (skipped.length > 0) {
        getParsingFlags(config).unusedInput.push(skipped);
      }
      string = string.slice(
        string.indexOf(parsedInput) + parsedInput.length
      );
      totalParsedInputLength += parsedInput.length;
    }
    if (formatTokenFunctions[token2]) {
      if (parsedInput) {
        getParsingFlags(config).empty = false;
      } else {
        getParsingFlags(config).unusedTokens.push(token2);
      }
      addTimeToArrayFromToken(token2, parsedInput, config);
    } else if (config._strict && !parsedInput) {
      getParsingFlags(config).unusedTokens.push(token2);
    }
  }
  getParsingFlags(config).charsLeftOver = stringLength - totalParsedInputLength;
  if (string.length > 0) {
    getParsingFlags(config).unusedInput.push(string);
  }
  if (config._a[HOUR] <= 12 && getParsingFlags(config).bigHour === true && config._a[HOUR] > 0) {
    getParsingFlags(config).bigHour = void 0;
  }
  getParsingFlags(config).parsedDateParts = config._a.slice(0);
  getParsingFlags(config).meridiem = config._meridiem;
  config._a[HOUR] = meridiemFixWrap(
    config._locale,
    config._a[HOUR],
    config._meridiem
  );
  era = getParsingFlags(config).era;
  if (era !== null) {
    config._a[YEAR] = config._locale.erasConvertYear(era, config._a[YEAR]);
  }
  configFromArray(config);
  checkOverflow(config);
}
function meridiemFixWrap(locale2, hour, meridiem2) {
  var isPm;
  if (meridiem2 == null) {
    return hour;
  }
  if (locale2.meridiemHour != null) {
    return locale2.meridiemHour(hour, meridiem2);
  } else if (locale2.isPM != null) {
    isPm = locale2.isPM(meridiem2);
    if (isPm && hour < 12) {
      hour += 12;
    }
    if (!isPm && hour === 12) {
      hour = 0;
    }
    return hour;
  } else {
    return hour;
  }
}
function configFromStringAndArray(config) {
  var tempConfig, bestMoment, scoreToBeat, i2, currentScore, validFormatFound, bestFormatIsValid = false, configfLen = config._f.length;
  if (configfLen === 0) {
    getParsingFlags(config).invalidFormat = true;
    config._d = /* @__PURE__ */ new Date(NaN);
    return;
  }
  for (i2 = 0; i2 < configfLen; i2++) {
    currentScore = 0;
    validFormatFound = false;
    tempConfig = copyConfig({}, config);
    if (config._useUTC != null) {
      tempConfig._useUTC = config._useUTC;
    }
    tempConfig._f = config._f[i2];
    configFromStringAndFormat(tempConfig);
    if (isValid(tempConfig)) {
      validFormatFound = true;
    }
    currentScore += getParsingFlags(tempConfig).charsLeftOver;
    currentScore += getParsingFlags(tempConfig).unusedTokens.length * 10;
    getParsingFlags(tempConfig).score = currentScore;
    if (!bestFormatIsValid) {
      if (scoreToBeat == null || currentScore < scoreToBeat || validFormatFound) {
        scoreToBeat = currentScore;
        bestMoment = tempConfig;
        if (validFormatFound) {
          bestFormatIsValid = true;
        }
      }
    } else {
      if (currentScore < scoreToBeat) {
        scoreToBeat = currentScore;
        bestMoment = tempConfig;
      }
    }
  }
  extend(config, bestMoment || tempConfig);
}
function configFromObject(config) {
  if (config._d) {
    return;
  }
  var i2 = normalizeObjectUnits(config._i), dayOrDate = i2.day === void 0 ? i2.date : i2.day;
  config._a = map(
    [i2.year, i2.month, dayOrDate, i2.hour, i2.minute, i2.second, i2.millisecond],
    function(obj) {
      return obj && parseInt(obj, 10);
    }
  );
  configFromArray(config);
}
function createFromConfig(config) {
  var res2 = new Moment(checkOverflow(prepareConfig(config)));
  if (res2._nextDay) {
    res2.add(1, "d");
    res2._nextDay = void 0;
  }
  return res2;
}
function prepareConfig(config) {
  var input = config._i, format2 = config._f;
  config._locale = config._locale || getLocale(config._l);
  if (input === null || format2 === void 0 && input === "") {
    return createInvalid({ nullInput: true });
  }
  if (typeof input === "string") {
    config._i = input = config._locale.preparse(input);
  }
  if (isMoment(input)) {
    return new Moment(checkOverflow(input));
  } else if (isDate(input)) {
    config._d = input;
  } else if (isArray(format2)) {
    configFromStringAndArray(config);
  } else if (format2) {
    configFromStringAndFormat(config);
  } else {
    configFromInput(config);
  }
  if (!isValid(config)) {
    config._d = null;
  }
  return config;
}
function configFromInput(config) {
  var input = config._i;
  if (isUndefined(input)) {
    config._d = new Date(hooks.now());
  } else if (isDate(input)) {
    config._d = new Date(input.valueOf());
  } else if (typeof input === "string") {
    configFromString(config);
  } else if (isArray(input)) {
    config._a = map(input.slice(0), function(obj) {
      return parseInt(obj, 10);
    });
    configFromArray(config);
  } else if (isObject$1(input)) {
    configFromObject(config);
  } else if (isNumber(input)) {
    config._d = new Date(input);
  } else {
    hooks.createFromInputFallback(config);
  }
}
function createLocalOrUTC(input, format2, locale2, strict, isUTC) {
  var c2 = {};
  if (format2 === true || format2 === false) {
    strict = format2;
    format2 = void 0;
  }
  if (locale2 === true || locale2 === false) {
    strict = locale2;
    locale2 = void 0;
  }
  if (isObject$1(input) && isObjectEmpty(input) || isArray(input) && input.length === 0) {
    input = void 0;
  }
  c2._isAMomentObject = true;
  c2._useUTC = c2._isUTC = isUTC;
  c2._l = locale2;
  c2._i = input;
  c2._f = format2;
  c2._strict = strict;
  return createFromConfig(c2);
}
function createLocal(input, format2, locale2, strict) {
  return createLocalOrUTC(input, format2, locale2, strict, false);
}
var prototypeMin = deprecate(
  "moment().min is deprecated, use moment.max instead. http://momentjs.com/guides/#/warnings/min-max/",
  function() {
    var other = createLocal.apply(null, arguments);
    if (this.isValid() && other.isValid()) {
      return other < this ? this : other;
    } else {
      return createInvalid();
    }
  }
), prototypeMax = deprecate(
  "moment().max is deprecated, use moment.min instead. http://momentjs.com/guides/#/warnings/min-max/",
  function() {
    var other = createLocal.apply(null, arguments);
    if (this.isValid() && other.isValid()) {
      return other > this ? this : other;
    } else {
      return createInvalid();
    }
  }
);
function pickBy(fn2, moments) {
  var res2, i2;
  if (moments.length === 1 && isArray(moments[0])) {
    moments = moments[0];
  }
  if (!moments.length) {
    return createLocal();
  }
  res2 = moments[0];
  for (i2 = 1; i2 < moments.length; ++i2) {
    if (!moments[i2].isValid() || moments[i2][fn2](res2)) {
      res2 = moments[i2];
    }
  }
  return res2;
}
function min() {
  var args = [].slice.call(arguments, 0);
  return pickBy("isBefore", args);
}
function max() {
  var args = [].slice.call(arguments, 0);
  return pickBy("isAfter", args);
}
var now = function() {
  return Date.now ? Date.now() : +/* @__PURE__ */ new Date();
};
var ordering = [
  "year",
  "quarter",
  "month",
  "week",
  "day",
  "hour",
  "minute",
  "second",
  "millisecond"
];
function isDurationValid(m2) {
  var key, unitHasDecimal = false, i2, orderLen = ordering.length;
  for (key in m2) {
    if (hasOwnProp(m2, key) && !(indexOf.call(ordering, key) !== -1 && (m2[key] == null || !isNaN(m2[key])))) {
      return false;
    }
  }
  for (i2 = 0; i2 < orderLen; ++i2) {
    if (m2[ordering[i2]]) {
      if (unitHasDecimal) {
        return false;
      }
      if (parseFloat(m2[ordering[i2]]) !== toInt(m2[ordering[i2]])) {
        unitHasDecimal = true;
      }
    }
  }
  return true;
}
function isValid$1() {
  return this._isValid;
}
function createInvalid$1() {
  return createDuration(NaN);
}
function Duration(duration) {
  var normalizedInput = normalizeObjectUnits(duration), years2 = normalizedInput.year || 0, quarters = normalizedInput.quarter || 0, months2 = normalizedInput.month || 0, weeks2 = normalizedInput.week || normalizedInput.isoWeek || 0, days2 = normalizedInput.day || 0, hours2 = normalizedInput.hour || 0, minutes2 = normalizedInput.minute || 0, seconds2 = normalizedInput.second || 0, milliseconds2 = normalizedInput.millisecond || 0;
  this._isValid = isDurationValid(normalizedInput);
  this._milliseconds = +milliseconds2 + seconds2 * 1e3 + // 1000
  minutes2 * 6e4 + // 1000 * 60
  hours2 * 1e3 * 60 * 60;
  this._days = +days2 + weeks2 * 7;
  this._months = +months2 + quarters * 3 + years2 * 12;
  this._data = {};
  this._locale = getLocale();
  this._bubble();
}
function isDuration(obj) {
  return obj instanceof Duration;
}
function absRound(number) {
  if (number < 0) {
    return Math.round(-1 * number) * -1;
  } else {
    return Math.round(number);
  }
}
function compareArrays(array1, array2, dontConvert) {
  var len = Math.min(array1.length, array2.length), lengthDiff = Math.abs(array1.length - array2.length), diffs = 0, i2;
  for (i2 = 0; i2 < len; i2++) {
    if (dontConvert && array1[i2] !== array2[i2] || !dontConvert && toInt(array1[i2]) !== toInt(array2[i2])) {
      diffs++;
    }
  }
  return diffs + lengthDiff;
}
function offset(token2, separator) {
  addFormatToken(token2, 0, 0, function() {
    var offset2 = this.utcOffset(), sign2 = "+";
    if (offset2 < 0) {
      offset2 = -offset2;
      sign2 = "-";
    }
    return sign2 + zeroFill(~~(offset2 / 60), 2) + separator + zeroFill(~~offset2 % 60, 2);
  });
}
offset("Z", ":");
offset("ZZ", "");
addRegexToken("Z", matchShortOffset);
addRegexToken("ZZ", matchShortOffset);
addParseToken(["Z", "ZZ"], function(input, array, config) {
  config._useUTC = true;
  config._tzm = offsetFromString(matchShortOffset, input);
});
var chunkOffset = /([\+\-]|\d\d)/gi;
function offsetFromString(matcher, string) {
  var matches = (string || "").match(matcher), chunk, parts, minutes2;
  if (matches === null) {
    return null;
  }
  chunk = matches[matches.length - 1] || [];
  parts = (chunk + "").match(chunkOffset) || ["-", 0, 0];
  minutes2 = +(parts[1] * 60) + toInt(parts[2]);
  return minutes2 === 0 ? 0 : parts[0] === "+" ? minutes2 : -minutes2;
}
function cloneWithOffset(input, model) {
  var res2, diff2;
  if (model._isUTC) {
    res2 = model.clone();
    diff2 = (isMoment(input) || isDate(input) ? input.valueOf() : createLocal(input).valueOf()) - res2.valueOf();
    res2._d.setTime(res2._d.valueOf() + diff2);
    hooks.updateOffset(res2, false);
    return res2;
  } else {
    return createLocal(input).local();
  }
}
function getDateOffset(m2) {
  return -Math.round(m2._d.getTimezoneOffset());
}
hooks.updateOffset = function() {
};
function getSetOffset(input, keepLocalTime, keepMinutes) {
  var offset2 = this._offset || 0, localAdjust;
  if (!this.isValid()) {
    return input != null ? this : NaN;
  }
  if (input != null) {
    if (typeof input === "string") {
      input = offsetFromString(matchShortOffset, input);
      if (input === null) {
        return this;
      }
    } else if (Math.abs(input) < 16 && !keepMinutes) {
      input = input * 60;
    }
    if (!this._isUTC && keepLocalTime) {
      localAdjust = getDateOffset(this);
    }
    this._offset = input;
    this._isUTC = true;
    if (localAdjust != null) {
      this.add(localAdjust, "m");
    }
    if (offset2 !== input) {
      if (!keepLocalTime || this._changeInProgress) {
        addSubtract(
          this,
          createDuration(input - offset2, "m"),
          1,
          false
        );
      } else if (!this._changeInProgress) {
        this._changeInProgress = true;
        hooks.updateOffset(this, true);
        this._changeInProgress = null;
      }
    }
    return this;
  } else {
    return this._isUTC ? offset2 : getDateOffset(this);
  }
}
function getSetZone(input, keepLocalTime) {
  if (input != null) {
    if (typeof input !== "string") {
      input = -input;
    }
    this.utcOffset(input, keepLocalTime);
    return this;
  } else {
    return -this.utcOffset();
  }
}
function setOffsetToUTC(keepLocalTime) {
  return this.utcOffset(0, keepLocalTime);
}
function setOffsetToLocal(keepLocalTime) {
  if (this._isUTC) {
    this.utcOffset(0, keepLocalTime);
    this._isUTC = false;
    if (keepLocalTime) {
      this.subtract(getDateOffset(this), "m");
    }
  }
  return this;
}
function setOffsetToParsedOffset() {
  if (this._tzm != null) {
    this.utcOffset(this._tzm, false, true);
  } else if (typeof this._i === "string") {
    var tZone = offsetFromString(matchOffset, this._i);
    if (tZone != null) {
      this.utcOffset(tZone);
    } else {
      this.utcOffset(0, true);
    }
  }
  return this;
}
function hasAlignedHourOffset(input) {
  if (!this.isValid()) {
    return false;
  }
  input = input ? createLocal(input).utcOffset() : 0;
  return (this.utcOffset() - input) % 60 === 0;
}
function isDaylightSavingTime() {
  return this.utcOffset() > this.clone().month(0).utcOffset() || this.utcOffset() > this.clone().month(5).utcOffset();
}
function isDaylightSavingTimeShifted() {
  if (!isUndefined(this._isDSTShifted)) {
    return this._isDSTShifted;
  }
  var c2 = {}, other;
  copyConfig(c2, this);
  c2 = prepareConfig(c2);
  if (c2._a) {
    other = c2._isUTC ? createUTC(c2._a) : createLocal(c2._a);
    this._isDSTShifted = this.isValid() && compareArrays(c2._a, other.toArray()) > 0;
  } else {
    this._isDSTShifted = false;
  }
  return this._isDSTShifted;
}
function isLocal() {
  return this.isValid() ? !this._isUTC : false;
}
function isUtcOffset() {
  return this.isValid() ? this._isUTC : false;
}
function isUtc() {
  return this.isValid() ? this._isUTC && this._offset === 0 : false;
}
var aspNetRegex = /^(-|\+)?(?:(\d*)[. ])?(\d+):(\d+)(?::(\d+)(\.\d*)?)?$/, isoRegex = /^(-|\+)?P(?:([-+]?[0-9,.]*)Y)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)W)?(?:([-+]?[0-9,.]*)D)?(?:T(?:([-+]?[0-9,.]*)H)?(?:([-+]?[0-9,.]*)M)?(?:([-+]?[0-9,.]*)S)?)?$/;
function createDuration(input, key) {
  var duration = input, match = null, sign2, ret, diffRes;
  if (isDuration(input)) {
    duration = {
      ms: input._milliseconds,
      d: input._days,
      M: input._months
    };
  } else if (isNumber(input) || !isNaN(+input)) {
    duration = {};
    if (key) {
      duration[key] = +input;
    } else {
      duration.milliseconds = +input;
    }
  } else if (match = aspNetRegex.exec(input)) {
    sign2 = match[1] === "-" ? -1 : 1;
    duration = {
      y: 0,
      d: toInt(match[DATE]) * sign2,
      h: toInt(match[HOUR]) * sign2,
      m: toInt(match[MINUTE]) * sign2,
      s: toInt(match[SECOND]) * sign2,
      ms: toInt(absRound(match[MILLISECOND] * 1e3)) * sign2
      // the millisecond decimal point is included in the match
    };
  } else if (match = isoRegex.exec(input)) {
    sign2 = match[1] === "-" ? -1 : 1;
    duration = {
      y: parseIso(match[2], sign2),
      M: parseIso(match[3], sign2),
      w: parseIso(match[4], sign2),
      d: parseIso(match[5], sign2),
      h: parseIso(match[6], sign2),
      m: parseIso(match[7], sign2),
      s: parseIso(match[8], sign2)
    };
  } else if (duration == null) {
    duration = {};
  } else if (typeof duration === "object" && ("from" in duration || "to" in duration)) {
    diffRes = momentsDifference(
      createLocal(duration.from),
      createLocal(duration.to)
    );
    duration = {};
    duration.ms = diffRes.milliseconds;
    duration.M = diffRes.months;
  }
  ret = new Duration(duration);
  if (isDuration(input) && hasOwnProp(input, "_locale")) {
    ret._locale = input._locale;
  }
  if (isDuration(input) && hasOwnProp(input, "_isValid")) {
    ret._isValid = input._isValid;
  }
  return ret;
}
createDuration.fn = Duration.prototype;
createDuration.invalid = createInvalid$1;
function parseIso(inp, sign2) {
  var res2 = inp && parseFloat(inp.replace(",", "."));
  return (isNaN(res2) ? 0 : res2) * sign2;
}
function positiveMomentsDifference(base, other) {
  var res2 = {};
  res2.months = other.month() - base.month() + (other.year() - base.year()) * 12;
  if (base.clone().add(res2.months, "M").isAfter(other)) {
    --res2.months;
  }
  res2.milliseconds = +other - +base.clone().add(res2.months, "M");
  return res2;
}
function momentsDifference(base, other) {
  var res2;
  if (!(base.isValid() && other.isValid())) {
    return { milliseconds: 0, months: 0 };
  }
  other = cloneWithOffset(other, base);
  if (base.isBefore(other)) {
    res2 = positiveMomentsDifference(base, other);
  } else {
    res2 = positiveMomentsDifference(other, base);
    res2.milliseconds = -res2.milliseconds;
    res2.months = -res2.months;
  }
  return res2;
}
function createAdder(direction, name) {
  return function(val, period) {
    var dur, tmp;
    if (period !== null && !isNaN(+period)) {
      deprecateSimple(
        name,
        "moment()." + name + "(period, number) is deprecated. Please use moment()." + name + "(number, period). See http://momentjs.com/guides/#/warnings/add-inverted-param/ for more info."
      );
      tmp = val;
      val = period;
      period = tmp;
    }
    dur = createDuration(val, period);
    addSubtract(this, dur, direction);
    return this;
  };
}
function addSubtract(mom, duration, isAdding, updateOffset) {
  var milliseconds2 = duration._milliseconds, days2 = absRound(duration._days), months2 = absRound(duration._months);
  if (!mom.isValid()) {
    return;
  }
  updateOffset = updateOffset == null ? true : updateOffset;
  if (months2) {
    setMonth(mom, get(mom, "Month") + months2 * isAdding);
  }
  if (days2) {
    set$1(mom, "Date", get(mom, "Date") + days2 * isAdding);
  }
  if (milliseconds2) {
    mom._d.setTime(mom._d.valueOf() + milliseconds2 * isAdding);
  }
  if (updateOffset) {
    hooks.updateOffset(mom, days2 || months2);
  }
}
var add = createAdder(1, "add"), subtract = createAdder(-1, "subtract");
function isString(input) {
  return typeof input === "string" || input instanceof String;
}
function isMomentInput(input) {
  return isMoment(input) || isDate(input) || isString(input) || isNumber(input) || isNumberOrStringArray(input) || isMomentInputObject(input) || input === null || input === void 0;
}
function isMomentInputObject(input) {
  var objectTest = isObject$1(input) && !isObjectEmpty(input), propertyTest = false, properties = [
    "years",
    "year",
    "y",
    "months",
    "month",
    "M",
    "days",
    "day",
    "d",
    "dates",
    "date",
    "D",
    "hours",
    "hour",
    "h",
    "minutes",
    "minute",
    "m",
    "seconds",
    "second",
    "s",
    "milliseconds",
    "millisecond",
    "ms"
  ], i2, property, propertyLen = properties.length;
  for (i2 = 0; i2 < propertyLen; i2 += 1) {
    property = properties[i2];
    propertyTest = propertyTest || hasOwnProp(input, property);
  }
  return objectTest && propertyTest;
}
function isNumberOrStringArray(input) {
  var arrayTest = isArray(input), dataTypeTest = false;
  if (arrayTest) {
    dataTypeTest = input.filter(function(item) {
      return !isNumber(item) && isString(input);
    }).length === 0;
  }
  return arrayTest && dataTypeTest;
}
function isCalendarSpec(input) {
  var objectTest = isObject$1(input) && !isObjectEmpty(input), propertyTest = false, properties = [
    "sameDay",
    "nextDay",
    "lastDay",
    "nextWeek",
    "lastWeek",
    "sameElse"
  ], i2, property;
  for (i2 = 0; i2 < properties.length; i2 += 1) {
    property = properties[i2];
    propertyTest = propertyTest || hasOwnProp(input, property);
  }
  return objectTest && propertyTest;
}
function getCalendarFormat(myMoment, now2) {
  var diff2 = myMoment.diff(now2, "days", true);
  return diff2 < -6 ? "sameElse" : diff2 < -1 ? "lastWeek" : diff2 < 0 ? "lastDay" : diff2 < 1 ? "sameDay" : diff2 < 2 ? "nextDay" : diff2 < 7 ? "nextWeek" : "sameElse";
}
function calendar$1(time, formats) {
  if (arguments.length === 1) {
    if (!arguments[0]) {
      time = void 0;
      formats = void 0;
    } else if (isMomentInput(arguments[0])) {
      time = arguments[0];
      formats = void 0;
    } else if (isCalendarSpec(arguments[0])) {
      formats = arguments[0];
      time = void 0;
    }
  }
  var now2 = time || createLocal(), sod = cloneWithOffset(now2, this).startOf("day"), format2 = hooks.calendarFormat(this, sod) || "sameElse", output = formats && (isFunction(formats[format2]) ? formats[format2].call(this, now2) : formats[format2]);
  return this.format(
    output || this.localeData().calendar(format2, this, createLocal(now2))
  );
}
function clone() {
  return new Moment(this);
}
function isAfter(input, units) {
  var localInput = isMoment(input) ? input : createLocal(input);
  if (!(this.isValid() && localInput.isValid())) {
    return false;
  }
  units = normalizeUnits(units) || "millisecond";
  if (units === "millisecond") {
    return this.valueOf() > localInput.valueOf();
  } else {
    return localInput.valueOf() < this.clone().startOf(units).valueOf();
  }
}
function isBefore(input, units) {
  var localInput = isMoment(input) ? input : createLocal(input);
  if (!(this.isValid() && localInput.isValid())) {
    return false;
  }
  units = normalizeUnits(units) || "millisecond";
  if (units === "millisecond") {
    return this.valueOf() < localInput.valueOf();
  } else {
    return this.clone().endOf(units).valueOf() < localInput.valueOf();
  }
}
function isBetween(from2, to2, units, inclusivity) {
  var localFrom = isMoment(from2) ? from2 : createLocal(from2), localTo = isMoment(to2) ? to2 : createLocal(to2);
  if (!(this.isValid() && localFrom.isValid() && localTo.isValid())) {
    return false;
  }
  inclusivity = inclusivity || "()";
  return (inclusivity[0] === "(" ? this.isAfter(localFrom, units) : !this.isBefore(localFrom, units)) && (inclusivity[1] === ")" ? this.isBefore(localTo, units) : !this.isAfter(localTo, units));
}
function isSame(input, units) {
  var localInput = isMoment(input) ? input : createLocal(input), inputMs;
  if (!(this.isValid() && localInput.isValid())) {
    return false;
  }
  units = normalizeUnits(units) || "millisecond";
  if (units === "millisecond") {
    return this.valueOf() === localInput.valueOf();
  } else {
    inputMs = localInput.valueOf();
    return this.clone().startOf(units).valueOf() <= inputMs && inputMs <= this.clone().endOf(units).valueOf();
  }
}
function isSameOrAfter(input, units) {
  return this.isSame(input, units) || this.isAfter(input, units);
}
function isSameOrBefore(input, units) {
  return this.isSame(input, units) || this.isBefore(input, units);
}
function diff(input, units, asFloat) {
  var that, zoneDelta, output;
  if (!this.isValid()) {
    return NaN;
  }
  that = cloneWithOffset(input, this);
  if (!that.isValid()) {
    return NaN;
  }
  zoneDelta = (that.utcOffset() - this.utcOffset()) * 6e4;
  units = normalizeUnits(units);
  switch (units) {
    case "year":
      output = monthDiff(this, that) / 12;
      break;
    case "month":
      output = monthDiff(this, that);
      break;
    case "quarter":
      output = monthDiff(this, that) / 3;
      break;
    case "second":
      output = (this - that) / 1e3;
      break;
    case "minute":
      output = (this - that) / 6e4;
      break;
    case "hour":
      output = (this - that) / 36e5;
      break;
    case "day":
      output = (this - that - zoneDelta) / 864e5;
      break;
    case "week":
      output = (this - that - zoneDelta) / 6048e5;
      break;
    default:
      output = this - that;
  }
  return asFloat ? output : absFloor(output);
}
function monthDiff(a2, b2) {
  if (a2.date() < b2.date()) {
    return -monthDiff(b2, a2);
  }
  var wholeMonthDiff = (b2.year() - a2.year()) * 12 + (b2.month() - a2.month()), anchor = a2.clone().add(wholeMonthDiff, "months"), anchor2, adjust;
  if (b2 - anchor < 0) {
    anchor2 = a2.clone().add(wholeMonthDiff - 1, "months");
    adjust = (b2 - anchor) / (anchor - anchor2);
  } else {
    anchor2 = a2.clone().add(wholeMonthDiff + 1, "months");
    adjust = (b2 - anchor) / (anchor2 - anchor);
  }
  return -(wholeMonthDiff + adjust) || 0;
}
hooks.defaultFormat = "YYYY-MM-DDTHH:mm:ssZ";
hooks.defaultFormatUtc = "YYYY-MM-DDTHH:mm:ss[Z]";
function toString() {
  return this.clone().locale("en").format("ddd MMM DD YYYY HH:mm:ss [GMT]ZZ");
}
function toISOString(keepOffset) {
  if (!this.isValid()) {
    return null;
  }
  var utc = keepOffset !== true, m2 = utc ? this.clone().utc() : this;
  if (m2.year() < 0 || m2.year() > 9999) {
    return formatMoment(
      m2,
      utc ? "YYYYYY-MM-DD[T]HH:mm:ss.SSS[Z]" : "YYYYYY-MM-DD[T]HH:mm:ss.SSSZ"
    );
  }
  if (isFunction(Date.prototype.toISOString)) {
    if (utc) {
      return this.toDate().toISOString();
    } else {
      return new Date(this.valueOf() + this.utcOffset() * 60 * 1e3).toISOString().replace("Z", formatMoment(m2, "Z"));
    }
  }
  return formatMoment(
    m2,
    utc ? "YYYY-MM-DD[T]HH:mm:ss.SSS[Z]" : "YYYY-MM-DD[T]HH:mm:ss.SSSZ"
  );
}
function inspect() {
  if (!this.isValid()) {
    return "moment.invalid(/* " + this._i + " */)";
  }
  var func = "moment", zone = "", prefix, year, datetime, suffix;
  if (!this.isLocal()) {
    func = this.utcOffset() === 0 ? "moment.utc" : "moment.parseZone";
    zone = "Z";
  }
  prefix = "[" + func + '("]';
  year = 0 <= this.year() && this.year() <= 9999 ? "YYYY" : "YYYYYY";
  datetime = "-MM-DD[T]HH:mm:ss.SSS";
  suffix = zone + '[")]';
  return this.format(prefix + year + datetime + suffix);
}
function format(inputString) {
  if (!inputString) {
    inputString = this.isUtc() ? hooks.defaultFormatUtc : hooks.defaultFormat;
  }
  var output = formatMoment(this, inputString);
  return this.localeData().postformat(output);
}
function from(time, withoutSuffix) {
  if (this.isValid() && (isMoment(time) && time.isValid() || createLocal(time).isValid())) {
    return createDuration({ to: this, from: time }).locale(this.locale()).humanize(!withoutSuffix);
  } else {
    return this.localeData().invalidDate();
  }
}
function fromNow(withoutSuffix) {
  return this.from(createLocal(), withoutSuffix);
}
function to(time, withoutSuffix) {
  if (this.isValid() && (isMoment(time) && time.isValid() || createLocal(time).isValid())) {
    return createDuration({ from: this, to: time }).locale(this.locale()).humanize(!withoutSuffix);
  } else {
    return this.localeData().invalidDate();
  }
}
function toNow(withoutSuffix) {
  return this.to(createLocal(), withoutSuffix);
}
function locale(key) {
  var newLocaleData;
  if (key === void 0) {
    return this._locale._abbr;
  } else {
    newLocaleData = getLocale(key);
    if (newLocaleData != null) {
      this._locale = newLocaleData;
    }
    return this;
  }
}
var lang = deprecate(
  "moment().lang() is deprecated. Instead, use moment().localeData() to get the language configuration. Use moment().locale() to change languages.",
  function(key) {
    if (key === void 0) {
      return this.localeData();
    } else {
      return this.locale(key);
    }
  }
);
function localeData() {
  return this._locale;
}
var MS_PER_SECOND = 1e3, MS_PER_MINUTE = 60 * MS_PER_SECOND, MS_PER_HOUR = 60 * MS_PER_MINUTE, MS_PER_400_YEARS = (365 * 400 + 97) * 24 * MS_PER_HOUR;
function mod$1(dividend, divisor) {
  return (dividend % divisor + divisor) % divisor;
}
function localStartOfDate(y2, m2, d2) {
  if (y2 < 100 && y2 >= 0) {
    return new Date(y2 + 400, m2, d2) - MS_PER_400_YEARS;
  } else {
    return new Date(y2, m2, d2).valueOf();
  }
}
function utcStartOfDate(y2, m2, d2) {
  if (y2 < 100 && y2 >= 0) {
    return Date.UTC(y2 + 400, m2, d2) - MS_PER_400_YEARS;
  } else {
    return Date.UTC(y2, m2, d2);
  }
}
function startOf(units) {
  var time, startOfDate;
  units = normalizeUnits(units);
  if (units === void 0 || units === "millisecond" || !this.isValid()) {
    return this;
  }
  startOfDate = this._isUTC ? utcStartOfDate : localStartOfDate;
  switch (units) {
    case "year":
      time = startOfDate(this.year(), 0, 1);
      break;
    case "quarter":
      time = startOfDate(
        this.year(),
        this.month() - this.month() % 3,
        1
      );
      break;
    case "month":
      time = startOfDate(this.year(), this.month(), 1);
      break;
    case "week":
      time = startOfDate(
        this.year(),
        this.month(),
        this.date() - this.weekday()
      );
      break;
    case "isoWeek":
      time = startOfDate(
        this.year(),
        this.month(),
        this.date() - (this.isoWeekday() - 1)
      );
      break;
    case "day":
    case "date":
      time = startOfDate(this.year(), this.month(), this.date());
      break;
    case "hour":
      time = this._d.valueOf();
      time -= mod$1(
        time + (this._isUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
        MS_PER_HOUR
      );
      break;
    case "minute":
      time = this._d.valueOf();
      time -= mod$1(time, MS_PER_MINUTE);
      break;
    case "second":
      time = this._d.valueOf();
      time -= mod$1(time, MS_PER_SECOND);
      break;
  }
  this._d.setTime(time);
  hooks.updateOffset(this, true);
  return this;
}
function endOf(units) {
  var time, startOfDate;
  units = normalizeUnits(units);
  if (units === void 0 || units === "millisecond" || !this.isValid()) {
    return this;
  }
  startOfDate = this._isUTC ? utcStartOfDate : localStartOfDate;
  switch (units) {
    case "year":
      time = startOfDate(this.year() + 1, 0, 1) - 1;
      break;
    case "quarter":
      time = startOfDate(
        this.year(),
        this.month() - this.month() % 3 + 3,
        1
      ) - 1;
      break;
    case "month":
      time = startOfDate(this.year(), this.month() + 1, 1) - 1;
      break;
    case "week":
      time = startOfDate(
        this.year(),
        this.month(),
        this.date() - this.weekday() + 7
      ) - 1;
      break;
    case "isoWeek":
      time = startOfDate(
        this.year(),
        this.month(),
        this.date() - (this.isoWeekday() - 1) + 7
      ) - 1;
      break;
    case "day":
    case "date":
      time = startOfDate(this.year(), this.month(), this.date() + 1) - 1;
      break;
    case "hour":
      time = this._d.valueOf();
      time += MS_PER_HOUR - mod$1(
        time + (this._isUTC ? 0 : this.utcOffset() * MS_PER_MINUTE),
        MS_PER_HOUR
      ) - 1;
      break;
    case "minute":
      time = this._d.valueOf();
      time += MS_PER_MINUTE - mod$1(time, MS_PER_MINUTE) - 1;
      break;
    case "second":
      time = this._d.valueOf();
      time += MS_PER_SECOND - mod$1(time, MS_PER_SECOND) - 1;
      break;
  }
  this._d.setTime(time);
  hooks.updateOffset(this, true);
  return this;
}
function valueOf() {
  return this._d.valueOf() - (this._offset || 0) * 6e4;
}
function unix() {
  return Math.floor(this.valueOf() / 1e3);
}
function toDate() {
  return new Date(this.valueOf());
}
function toArray() {
  var m2 = this;
  return [
    m2.year(),
    m2.month(),
    m2.date(),
    m2.hour(),
    m2.minute(),
    m2.second(),
    m2.millisecond()
  ];
}
function toObject() {
  var m2 = this;
  return {
    years: m2.year(),
    months: m2.month(),
    date: m2.date(),
    hours: m2.hours(),
    minutes: m2.minutes(),
    seconds: m2.seconds(),
    milliseconds: m2.milliseconds()
  };
}
function toJSON() {
  return this.isValid() ? this.toISOString() : null;
}
function isValid$2() {
  return isValid(this);
}
function parsingFlags() {
  return extend({}, getParsingFlags(this));
}
function invalidAt() {
  return getParsingFlags(this).overflow;
}
function creationData() {
  return {
    input: this._i,
    format: this._f,
    locale: this._locale,
    isUTC: this._isUTC,
    strict: this._strict
  };
}
addFormatToken("N", 0, 0, "eraAbbr");
addFormatToken("NN", 0, 0, "eraAbbr");
addFormatToken("NNN", 0, 0, "eraAbbr");
addFormatToken("NNNN", 0, 0, "eraName");
addFormatToken("NNNNN", 0, 0, "eraNarrow");
addFormatToken("y", ["y", 1], "yo", "eraYear");
addFormatToken("y", ["yy", 2], 0, "eraYear");
addFormatToken("y", ["yyy", 3], 0, "eraYear");
addFormatToken("y", ["yyyy", 4], 0, "eraYear");
addRegexToken("N", matchEraAbbr);
addRegexToken("NN", matchEraAbbr);
addRegexToken("NNN", matchEraAbbr);
addRegexToken("NNNN", matchEraName);
addRegexToken("NNNNN", matchEraNarrow);
addParseToken(
  ["N", "NN", "NNN", "NNNN", "NNNNN"],
  function(input, array, config, token2) {
    var era = config._locale.erasParse(input, token2, config._strict);
    if (era) {
      getParsingFlags(config).era = era;
    } else {
      getParsingFlags(config).invalidEra = input;
    }
  }
);
addRegexToken("y", matchUnsigned);
addRegexToken("yy", matchUnsigned);
addRegexToken("yyy", matchUnsigned);
addRegexToken("yyyy", matchUnsigned);
addRegexToken("yo", matchEraYearOrdinal);
addParseToken(["y", "yy", "yyy", "yyyy"], YEAR);
addParseToken(["yo"], function(input, array, config, token2) {
  var match;
  if (config._locale._eraYearOrdinalRegex) {
    match = input.match(config._locale._eraYearOrdinalRegex);
  }
  if (config._locale.eraYearOrdinalParse) {
    array[YEAR] = config._locale.eraYearOrdinalParse(input, match);
  } else {
    array[YEAR] = parseInt(input, 10);
  }
});
function localeEras(m2, format2) {
  var i2, l2, date, eras = this._eras || getLocale("en")._eras;
  for (i2 = 0, l2 = eras.length; i2 < l2; ++i2) {
    switch (typeof eras[i2].since) {
      case "string":
        date = hooks(eras[i2].since).startOf("day");
        eras[i2].since = date.valueOf();
        break;
    }
    switch (typeof eras[i2].until) {
      case "undefined":
        eras[i2].until = Infinity;
        break;
      case "string":
        date = hooks(eras[i2].until).startOf("day").valueOf();
        eras[i2].until = date.valueOf();
        break;
    }
  }
  return eras;
}
function localeErasParse(eraName, format2, strict) {
  var i2, l2, eras = this.eras(), name, abbr, narrow;
  eraName = eraName.toUpperCase();
  for (i2 = 0, l2 = eras.length; i2 < l2; ++i2) {
    name = eras[i2].name.toUpperCase();
    abbr = eras[i2].abbr.toUpperCase();
    narrow = eras[i2].narrow.toUpperCase();
    if (strict) {
      switch (format2) {
        case "N":
        case "NN":
        case "NNN":
          if (abbr === eraName) {
            return eras[i2];
          }
          break;
        case "NNNN":
          if (name === eraName) {
            return eras[i2];
          }
          break;
        case "NNNNN":
          if (narrow === eraName) {
            return eras[i2];
          }
          break;
      }
    } else if ([name, abbr, narrow].indexOf(eraName) >= 0) {
      return eras[i2];
    }
  }
}
function localeErasConvertYear(era, year) {
  var dir = era.since <= era.until ? 1 : -1;
  if (year === void 0) {
    return hooks(era.since).year();
  } else {
    return hooks(era.since).year() + (year - era.offset) * dir;
  }
}
function getEraName() {
  var i2, l2, val, eras = this.localeData().eras();
  for (i2 = 0, l2 = eras.length; i2 < l2; ++i2) {
    val = this.clone().startOf("day").valueOf();
    if (eras[i2].since <= val && val <= eras[i2].until) {
      return eras[i2].name;
    }
    if (eras[i2].until <= val && val <= eras[i2].since) {
      return eras[i2].name;
    }
  }
  return "";
}
function getEraNarrow() {
  var i2, l2, val, eras = this.localeData().eras();
  for (i2 = 0, l2 = eras.length; i2 < l2; ++i2) {
    val = this.clone().startOf("day").valueOf();
    if (eras[i2].since <= val && val <= eras[i2].until) {
      return eras[i2].narrow;
    }
    if (eras[i2].until <= val && val <= eras[i2].since) {
      return eras[i2].narrow;
    }
  }
  return "";
}
function getEraAbbr() {
  var i2, l2, val, eras = this.localeData().eras();
  for (i2 = 0, l2 = eras.length; i2 < l2; ++i2) {
    val = this.clone().startOf("day").valueOf();
    if (eras[i2].since <= val && val <= eras[i2].until) {
      return eras[i2].abbr;
    }
    if (eras[i2].until <= val && val <= eras[i2].since) {
      return eras[i2].abbr;
    }
  }
  return "";
}
function getEraYear() {
  var i2, l2, dir, val, eras = this.localeData().eras();
  for (i2 = 0, l2 = eras.length; i2 < l2; ++i2) {
    dir = eras[i2].since <= eras[i2].until ? 1 : -1;
    val = this.clone().startOf("day").valueOf();
    if (eras[i2].since <= val && val <= eras[i2].until || eras[i2].until <= val && val <= eras[i2].since) {
      return (this.year() - hooks(eras[i2].since).year()) * dir + eras[i2].offset;
    }
  }
  return this.year();
}
function erasNameRegex(isStrict) {
  if (!hasOwnProp(this, "_erasNameRegex")) {
    computeErasParse.call(this);
  }
  return isStrict ? this._erasNameRegex : this._erasRegex;
}
function erasAbbrRegex(isStrict) {
  if (!hasOwnProp(this, "_erasAbbrRegex")) {
    computeErasParse.call(this);
  }
  return isStrict ? this._erasAbbrRegex : this._erasRegex;
}
function erasNarrowRegex(isStrict) {
  if (!hasOwnProp(this, "_erasNarrowRegex")) {
    computeErasParse.call(this);
  }
  return isStrict ? this._erasNarrowRegex : this._erasRegex;
}
function matchEraAbbr(isStrict, locale2) {
  return locale2.erasAbbrRegex(isStrict);
}
function matchEraName(isStrict, locale2) {
  return locale2.erasNameRegex(isStrict);
}
function matchEraNarrow(isStrict, locale2) {
  return locale2.erasNarrowRegex(isStrict);
}
function matchEraYearOrdinal(isStrict, locale2) {
  return locale2._eraYearOrdinalRegex || matchUnsigned;
}
function computeErasParse() {
  var abbrPieces = [], namePieces = [], narrowPieces = [], mixedPieces = [], i2, l2, eras = this.eras();
  for (i2 = 0, l2 = eras.length; i2 < l2; ++i2) {
    namePieces.push(regexEscape(eras[i2].name));
    abbrPieces.push(regexEscape(eras[i2].abbr));
    narrowPieces.push(regexEscape(eras[i2].narrow));
    mixedPieces.push(regexEscape(eras[i2].name));
    mixedPieces.push(regexEscape(eras[i2].abbr));
    mixedPieces.push(regexEscape(eras[i2].narrow));
  }
  this._erasRegex = new RegExp("^(" + mixedPieces.join("|") + ")", "i");
  this._erasNameRegex = new RegExp("^(" + namePieces.join("|") + ")", "i");
  this._erasAbbrRegex = new RegExp("^(" + abbrPieces.join("|") + ")", "i");
  this._erasNarrowRegex = new RegExp(
    "^(" + narrowPieces.join("|") + ")",
    "i"
  );
}
addFormatToken(0, ["gg", 2], 0, function() {
  return this.weekYear() % 100;
});
addFormatToken(0, ["GG", 2], 0, function() {
  return this.isoWeekYear() % 100;
});
function addWeekYearFormatToken(token2, getter) {
  addFormatToken(0, [token2, token2.length], 0, getter);
}
addWeekYearFormatToken("gggg", "weekYear");
addWeekYearFormatToken("ggggg", "weekYear");
addWeekYearFormatToken("GGGG", "isoWeekYear");
addWeekYearFormatToken("GGGGG", "isoWeekYear");
addUnitAlias("weekYear", "gg");
addUnitAlias("isoWeekYear", "GG");
addUnitPriority("weekYear", 1);
addUnitPriority("isoWeekYear", 1);
addRegexToken("G", matchSigned);
addRegexToken("g", matchSigned);
addRegexToken("GG", match1to2, match2);
addRegexToken("gg", match1to2, match2);
addRegexToken("GGGG", match1to4, match4);
addRegexToken("gggg", match1to4, match4);
addRegexToken("GGGGG", match1to6, match6);
addRegexToken("ggggg", match1to6, match6);
addWeekParseToken(
  ["gggg", "ggggg", "GGGG", "GGGGG"],
  function(input, week, config, token2) {
    week[token2.substr(0, 2)] = toInt(input);
  }
);
addWeekParseToken(["gg", "GG"], function(input, week, config, token2) {
  week[token2] = hooks.parseTwoDigitYear(input);
});
function getSetWeekYear(input) {
  return getSetWeekYearHelper.call(
    this,
    input,
    this.week(),
    this.weekday(),
    this.localeData()._week.dow,
    this.localeData()._week.doy
  );
}
function getSetISOWeekYear(input) {
  return getSetWeekYearHelper.call(
    this,
    input,
    this.isoWeek(),
    this.isoWeekday(),
    1,
    4
  );
}
function getISOWeeksInYear() {
  return weeksInYear(this.year(), 1, 4);
}
function getISOWeeksInISOWeekYear() {
  return weeksInYear(this.isoWeekYear(), 1, 4);
}
function getWeeksInYear() {
  var weekInfo = this.localeData()._week;
  return weeksInYear(this.year(), weekInfo.dow, weekInfo.doy);
}
function getWeeksInWeekYear() {
  var weekInfo = this.localeData()._week;
  return weeksInYear(this.weekYear(), weekInfo.dow, weekInfo.doy);
}
function getSetWeekYearHelper(input, week, weekday, dow, doy) {
  var weeksTarget;
  if (input == null) {
    return weekOfYear(this, dow, doy).year;
  } else {
    weeksTarget = weeksInYear(input, dow, doy);
    if (week > weeksTarget) {
      week = weeksTarget;
    }
    return setWeekAll.call(this, input, week, weekday, dow, doy);
  }
}
function setWeekAll(weekYear, week, weekday, dow, doy) {
  var dayOfYearData = dayOfYearFromWeeks(weekYear, week, weekday, dow, doy), date = createUTCDate(dayOfYearData.year, 0, dayOfYearData.dayOfYear);
  this.year(date.getUTCFullYear());
  this.month(date.getUTCMonth());
  this.date(date.getUTCDate());
  return this;
}
addFormatToken("Q", 0, "Qo", "quarter");
addUnitAlias("quarter", "Q");
addUnitPriority("quarter", 7);
addRegexToken("Q", match1);
addParseToken("Q", function(input, array) {
  array[MONTH] = (toInt(input) - 1) * 3;
});
function getSetQuarter(input) {
  return input == null ? Math.ceil((this.month() + 1) / 3) : this.month((input - 1) * 3 + this.month() % 3);
}
addFormatToken("D", ["DD", 2], "Do", "date");
addUnitAlias("date", "D");
addUnitPriority("date", 9);
addRegexToken("D", match1to2);
addRegexToken("DD", match1to2, match2);
addRegexToken("Do", function(isStrict, locale2) {
  return isStrict ? locale2._dayOfMonthOrdinalParse || locale2._ordinalParse : locale2._dayOfMonthOrdinalParseLenient;
});
addParseToken(["D", "DD"], DATE);
addParseToken("Do", function(input, array) {
  array[DATE] = toInt(input.match(match1to2)[0]);
});
var getSetDayOfMonth = makeGetSet("Date", true);
addFormatToken("DDD", ["DDDD", 3], "DDDo", "dayOfYear");
addUnitAlias("dayOfYear", "DDD");
addUnitPriority("dayOfYear", 4);
addRegexToken("DDD", match1to3);
addRegexToken("DDDD", match3);
addParseToken(["DDD", "DDDD"], function(input, array, config) {
  config._dayOfYear = toInt(input);
});
function getSetDayOfYear(input) {
  var dayOfYear = Math.round(
    (this.clone().startOf("day") - this.clone().startOf("year")) / 864e5
  ) + 1;
  return input == null ? dayOfYear : this.add(input - dayOfYear, "d");
}
addFormatToken("m", ["mm", 2], 0, "minute");
addUnitAlias("minute", "m");
addUnitPriority("minute", 14);
addRegexToken("m", match1to2);
addRegexToken("mm", match1to2, match2);
addParseToken(["m", "mm"], MINUTE);
var getSetMinute = makeGetSet("Minutes", false);
addFormatToken("s", ["ss", 2], 0, "second");
addUnitAlias("second", "s");
addUnitPriority("second", 15);
addRegexToken("s", match1to2);
addRegexToken("ss", match1to2, match2);
addParseToken(["s", "ss"], SECOND);
var getSetSecond = makeGetSet("Seconds", false);
addFormatToken("S", 0, 0, function() {
  return ~~(this.millisecond() / 100);
});
addFormatToken(0, ["SS", 2], 0, function() {
  return ~~(this.millisecond() / 10);
});
addFormatToken(0, ["SSS", 3], 0, "millisecond");
addFormatToken(0, ["SSSS", 4], 0, function() {
  return this.millisecond() * 10;
});
addFormatToken(0, ["SSSSS", 5], 0, function() {
  return this.millisecond() * 100;
});
addFormatToken(0, ["SSSSSS", 6], 0, function() {
  return this.millisecond() * 1e3;
});
addFormatToken(0, ["SSSSSSS", 7], 0, function() {
  return this.millisecond() * 1e4;
});
addFormatToken(0, ["SSSSSSSS", 8], 0, function() {
  return this.millisecond() * 1e5;
});
addFormatToken(0, ["SSSSSSSSS", 9], 0, function() {
  return this.millisecond() * 1e6;
});
addUnitAlias("millisecond", "ms");
addUnitPriority("millisecond", 16);
addRegexToken("S", match1to3, match1);
addRegexToken("SS", match1to3, match2);
addRegexToken("SSS", match1to3, match3);
var token, getSetMillisecond;
for (token = "SSSS"; token.length <= 9; token += "S") {
  addRegexToken(token, matchUnsigned);
}
function parseMs(input, array) {
  array[MILLISECOND] = toInt(("0." + input) * 1e3);
}
for (token = "S"; token.length <= 9; token += "S") {
  addParseToken(token, parseMs);
}
getSetMillisecond = makeGetSet("Milliseconds", false);
addFormatToken("z", 0, 0, "zoneAbbr");
addFormatToken("zz", 0, 0, "zoneName");
function getZoneAbbr() {
  return this._isUTC ? "UTC" : "";
}
function getZoneName() {
  return this._isUTC ? "Coordinated Universal Time" : "";
}
var proto = Moment.prototype;
proto.add = add;
proto.calendar = calendar$1;
proto.clone = clone;
proto.diff = diff;
proto.endOf = endOf;
proto.format = format;
proto.from = from;
proto.fromNow = fromNow;
proto.to = to;
proto.toNow = toNow;
proto.get = stringGet;
proto.invalidAt = invalidAt;
proto.isAfter = isAfter;
proto.isBefore = isBefore;
proto.isBetween = isBetween;
proto.isSame = isSame;
proto.isSameOrAfter = isSameOrAfter;
proto.isSameOrBefore = isSameOrBefore;
proto.isValid = isValid$2;
proto.lang = lang;
proto.locale = locale;
proto.localeData = localeData;
proto.max = prototypeMax;
proto.min = prototypeMin;
proto.parsingFlags = parsingFlags;
proto.set = stringSet;
proto.startOf = startOf;
proto.subtract = subtract;
proto.toArray = toArray;
proto.toObject = toObject;
proto.toDate = toDate;
proto.toISOString = toISOString;
proto.inspect = inspect;
if (typeof Symbol !== "undefined" && Symbol.for != null) {
  proto[Symbol.for("nodejs.util.inspect.custom")] = function() {
    return "Moment<" + this.format() + ">";
  };
}
proto.toJSON = toJSON;
proto.toString = toString;
proto.unix = unix;
proto.valueOf = valueOf;
proto.creationData = creationData;
proto.eraName = getEraName;
proto.eraNarrow = getEraNarrow;
proto.eraAbbr = getEraAbbr;
proto.eraYear = getEraYear;
proto.year = getSetYear;
proto.isLeapYear = getIsLeapYear;
proto.weekYear = getSetWeekYear;
proto.isoWeekYear = getSetISOWeekYear;
proto.quarter = proto.quarters = getSetQuarter;
proto.month = getSetMonth;
proto.daysInMonth = getDaysInMonth;
proto.week = proto.weeks = getSetWeek;
proto.isoWeek = proto.isoWeeks = getSetISOWeek;
proto.weeksInYear = getWeeksInYear;
proto.weeksInWeekYear = getWeeksInWeekYear;
proto.isoWeeksInYear = getISOWeeksInYear;
proto.isoWeeksInISOWeekYear = getISOWeeksInISOWeekYear;
proto.date = getSetDayOfMonth;
proto.day = proto.days = getSetDayOfWeek;
proto.weekday = getSetLocaleDayOfWeek;
proto.isoWeekday = getSetISODayOfWeek;
proto.dayOfYear = getSetDayOfYear;
proto.hour = proto.hours = getSetHour;
proto.minute = proto.minutes = getSetMinute;
proto.second = proto.seconds = getSetSecond;
proto.millisecond = proto.milliseconds = getSetMillisecond;
proto.utcOffset = getSetOffset;
proto.utc = setOffsetToUTC;
proto.local = setOffsetToLocal;
proto.parseZone = setOffsetToParsedOffset;
proto.hasAlignedHourOffset = hasAlignedHourOffset;
proto.isDST = isDaylightSavingTime;
proto.isLocal = isLocal;
proto.isUtcOffset = isUtcOffset;
proto.isUtc = isUtc;
proto.isUTC = isUtc;
proto.zoneAbbr = getZoneAbbr;
proto.zoneName = getZoneName;
proto.dates = deprecate(
  "dates accessor is deprecated. Use date instead.",
  getSetDayOfMonth
);
proto.months = deprecate(
  "months accessor is deprecated. Use month instead",
  getSetMonth
);
proto.years = deprecate(
  "years accessor is deprecated. Use year instead",
  getSetYear
);
proto.zone = deprecate(
  "moment().zone is deprecated, use moment().utcOffset instead. http://momentjs.com/guides/#/warnings/zone/",
  getSetZone
);
proto.isDSTShifted = deprecate(
  "isDSTShifted is deprecated. See http://momentjs.com/guides/#/warnings/dst-shifted/ for more information",
  isDaylightSavingTimeShifted
);
function createUnix(input) {
  return createLocal(input * 1e3);
}
function createInZone() {
  return createLocal.apply(null, arguments).parseZone();
}
function preParsePostFormat(string) {
  return string;
}
var proto$1 = Locale.prototype;
proto$1.calendar = calendar;
proto$1.longDateFormat = longDateFormat;
proto$1.invalidDate = invalidDate;
proto$1.ordinal = ordinal;
proto$1.preparse = preParsePostFormat;
proto$1.postformat = preParsePostFormat;
proto$1.relativeTime = relativeTime;
proto$1.pastFuture = pastFuture;
proto$1.set = set;
proto$1.eras = localeEras;
proto$1.erasParse = localeErasParse;
proto$1.erasConvertYear = localeErasConvertYear;
proto$1.erasAbbrRegex = erasAbbrRegex;
proto$1.erasNameRegex = erasNameRegex;
proto$1.erasNarrowRegex = erasNarrowRegex;
proto$1.months = localeMonths;
proto$1.monthsShort = localeMonthsShort;
proto$1.monthsParse = localeMonthsParse;
proto$1.monthsRegex = monthsRegex;
proto$1.monthsShortRegex = monthsShortRegex;
proto$1.week = localeWeek;
proto$1.firstDayOfYear = localeFirstDayOfYear;
proto$1.firstDayOfWeek = localeFirstDayOfWeek;
proto$1.weekdays = localeWeekdays;
proto$1.weekdaysMin = localeWeekdaysMin;
proto$1.weekdaysShort = localeWeekdaysShort;
proto$1.weekdaysParse = localeWeekdaysParse;
proto$1.weekdaysRegex = weekdaysRegex;
proto$1.weekdaysShortRegex = weekdaysShortRegex;
proto$1.weekdaysMinRegex = weekdaysMinRegex;
proto$1.isPM = localeIsPM;
proto$1.meridiem = localeMeridiem;
function get$1(format2, index2, field, setter) {
  var locale2 = getLocale(), utc = createUTC().set(setter, index2);
  return locale2[field](utc, format2);
}
function listMonthsImpl(format2, index2, field) {
  if (isNumber(format2)) {
    index2 = format2;
    format2 = void 0;
  }
  format2 = format2 || "";
  if (index2 != null) {
    return get$1(format2, index2, field, "month");
  }
  var i2, out = [];
  for (i2 = 0; i2 < 12; i2++) {
    out[i2] = get$1(format2, i2, field, "month");
  }
  return out;
}
function listWeekdaysImpl(localeSorted, format2, index2, field) {
  if (typeof localeSorted === "boolean") {
    if (isNumber(format2)) {
      index2 = format2;
      format2 = void 0;
    }
    format2 = format2 || "";
  } else {
    format2 = localeSorted;
    index2 = format2;
    localeSorted = false;
    if (isNumber(format2)) {
      index2 = format2;
      format2 = void 0;
    }
    format2 = format2 || "";
  }
  var locale2 = getLocale(), shift = localeSorted ? locale2._week.dow : 0, i2, out = [];
  if (index2 != null) {
    return get$1(format2, (index2 + shift) % 7, field, "day");
  }
  for (i2 = 0; i2 < 7; i2++) {
    out[i2] = get$1(format2, (i2 + shift) % 7, field, "day");
  }
  return out;
}
function listMonths(format2, index2) {
  return listMonthsImpl(format2, index2, "months");
}
function listMonthsShort(format2, index2) {
  return listMonthsImpl(format2, index2, "monthsShort");
}
function listWeekdays(localeSorted, format2, index2) {
  return listWeekdaysImpl(localeSorted, format2, index2, "weekdays");
}
function listWeekdaysShort(localeSorted, format2, index2) {
  return listWeekdaysImpl(localeSorted, format2, index2, "weekdaysShort");
}
function listWeekdaysMin(localeSorted, format2, index2) {
  return listWeekdaysImpl(localeSorted, format2, index2, "weekdaysMin");
}
getSetGlobalLocale("en", {
  eras: [
    {
      since: "0001-01-01",
      until: Infinity,
      offset: 1,
      name: "Anno Domini",
      narrow: "AD",
      abbr: "AD"
    },
    {
      since: "0000-12-31",
      until: -Infinity,
      offset: 1,
      name: "Before Christ",
      narrow: "BC",
      abbr: "BC"
    }
  ],
  dayOfMonthOrdinalParse: /\d{1,2}(th|st|nd|rd)/,
  ordinal: function(number) {
    var b2 = number % 10, output = toInt(number % 100 / 10) === 1 ? "th" : b2 === 1 ? "st" : b2 === 2 ? "nd" : b2 === 3 ? "rd" : "th";
    return number + output;
  }
});
hooks.lang = deprecate(
  "moment.lang is deprecated. Use moment.locale instead.",
  getSetGlobalLocale
);
hooks.langData = deprecate(
  "moment.langData is deprecated. Use moment.localeData instead.",
  getLocale
);
var mathAbs = Math.abs;
function abs() {
  var data = this._data;
  this._milliseconds = mathAbs(this._milliseconds);
  this._days = mathAbs(this._days);
  this._months = mathAbs(this._months);
  data.milliseconds = mathAbs(data.milliseconds);
  data.seconds = mathAbs(data.seconds);
  data.minutes = mathAbs(data.minutes);
  data.hours = mathAbs(data.hours);
  data.months = mathAbs(data.months);
  data.years = mathAbs(data.years);
  return this;
}
function addSubtract$1(duration, input, value, direction) {
  var other = createDuration(input, value);
  duration._milliseconds += direction * other._milliseconds;
  duration._days += direction * other._days;
  duration._months += direction * other._months;
  return duration._bubble();
}
function add$1(input, value) {
  return addSubtract$1(this, input, value, 1);
}
function subtract$1(input, value) {
  return addSubtract$1(this, input, value, -1);
}
function absCeil(number) {
  if (number < 0) {
    return Math.floor(number);
  } else {
    return Math.ceil(number);
  }
}
function bubble() {
  var milliseconds2 = this._milliseconds, days2 = this._days, months2 = this._months, data = this._data, seconds2, minutes2, hours2, years2, monthsFromDays;
  if (!(milliseconds2 >= 0 && days2 >= 0 && months2 >= 0 || milliseconds2 <= 0 && days2 <= 0 && months2 <= 0)) {
    milliseconds2 += absCeil(monthsToDays(months2) + days2) * 864e5;
    days2 = 0;
    months2 = 0;
  }
  data.milliseconds = milliseconds2 % 1e3;
  seconds2 = absFloor(milliseconds2 / 1e3);
  data.seconds = seconds2 % 60;
  minutes2 = absFloor(seconds2 / 60);
  data.minutes = minutes2 % 60;
  hours2 = absFloor(minutes2 / 60);
  data.hours = hours2 % 24;
  days2 += absFloor(hours2 / 24);
  monthsFromDays = absFloor(daysToMonths(days2));
  months2 += monthsFromDays;
  days2 -= absCeil(monthsToDays(monthsFromDays));
  years2 = absFloor(months2 / 12);
  months2 %= 12;
  data.days = days2;
  data.months = months2;
  data.years = years2;
  return this;
}
function daysToMonths(days2) {
  return days2 * 4800 / 146097;
}
function monthsToDays(months2) {
  return months2 * 146097 / 4800;
}
function as$1(units) {
  if (!this.isValid()) {
    return NaN;
  }
  var days2, months2, milliseconds2 = this._milliseconds;
  units = normalizeUnits(units);
  if (units === "month" || units === "quarter" || units === "year") {
    days2 = this._days + milliseconds2 / 864e5;
    months2 = this._months + daysToMonths(days2);
    switch (units) {
      case "month":
        return months2;
      case "quarter":
        return months2 / 3;
      case "year":
        return months2 / 12;
    }
  } else {
    days2 = this._days + Math.round(monthsToDays(this._months));
    switch (units) {
      case "week":
        return days2 / 7 + milliseconds2 / 6048e5;
      case "day":
        return days2 + milliseconds2 / 864e5;
      case "hour":
        return days2 * 24 + milliseconds2 / 36e5;
      case "minute":
        return days2 * 1440 + milliseconds2 / 6e4;
      case "second":
        return days2 * 86400 + milliseconds2 / 1e3;
      case "millisecond":
        return Math.floor(days2 * 864e5) + milliseconds2;
      default:
        throw new Error("Unknown unit " + units);
    }
  }
}
function valueOf$1() {
  if (!this.isValid()) {
    return NaN;
  }
  return this._milliseconds + this._days * 864e5 + this._months % 12 * 2592e6 + toInt(this._months / 12) * 31536e6;
}
function makeAs(alias) {
  return function() {
    return this.as(alias);
  };
}
var asMilliseconds = makeAs("ms"), asSeconds = makeAs("s"), asMinutes = makeAs("m"), asHours = makeAs("h"), asDays = makeAs("d"), asWeeks = makeAs("w"), asMonths = makeAs("M"), asQuarters = makeAs("Q"), asYears = makeAs("y");
function clone$1() {
  return createDuration(this);
}
function get$2(units) {
  units = normalizeUnits(units);
  return this.isValid() ? this[units + "s"]() : NaN;
}
function makeGetter(name) {
  return function() {
    return this.isValid() ? this._data[name] : NaN;
  };
}
var milliseconds = makeGetter("milliseconds"), seconds = makeGetter("seconds"), minutes = makeGetter("minutes"), hours = makeGetter("hours"), days = makeGetter("days"), months = makeGetter("months"), years = makeGetter("years");
function weeks() {
  return absFloor(this.days() / 7);
}
var round = Math.round, thresholds = {
  ss: 44,
  // a few seconds to seconds
  s: 45,
  // seconds to minute
  m: 45,
  // minutes to hour
  h: 22,
  // hours to day
  d: 26,
  // days to month/week
  w: null,
  // weeks to month
  M: 11
  // months to year
};
function substituteTimeAgo(string, number, withoutSuffix, isFuture, locale2) {
  return locale2.relativeTime(number || 1, !!withoutSuffix, string, isFuture);
}
function relativeTime$1(posNegDuration, withoutSuffix, thresholds2, locale2) {
  var duration = createDuration(posNegDuration).abs(), seconds2 = round(duration.as("s")), minutes2 = round(duration.as("m")), hours2 = round(duration.as("h")), days2 = round(duration.as("d")), months2 = round(duration.as("M")), weeks2 = round(duration.as("w")), years2 = round(duration.as("y")), a2 = seconds2 <= thresholds2.ss && ["s", seconds2] || seconds2 < thresholds2.s && ["ss", seconds2] || minutes2 <= 1 && ["m"] || minutes2 < thresholds2.m && ["mm", minutes2] || hours2 <= 1 && ["h"] || hours2 < thresholds2.h && ["hh", hours2] || days2 <= 1 && ["d"] || days2 < thresholds2.d && ["dd", days2];
  if (thresholds2.w != null) {
    a2 = a2 || weeks2 <= 1 && ["w"] || weeks2 < thresholds2.w && ["ww", weeks2];
  }
  a2 = a2 || months2 <= 1 && ["M"] || months2 < thresholds2.M && ["MM", months2] || years2 <= 1 && ["y"] || ["yy", years2];
  a2[2] = withoutSuffix;
  a2[3] = +posNegDuration > 0;
  a2[4] = locale2;
  return substituteTimeAgo.apply(null, a2);
}
function getSetRelativeTimeRounding(roundingFunction) {
  if (roundingFunction === void 0) {
    return round;
  }
  if (typeof roundingFunction === "function") {
    round = roundingFunction;
    return true;
  }
  return false;
}
function getSetRelativeTimeThreshold(threshold, limit) {
  if (thresholds[threshold] === void 0) {
    return false;
  }
  if (limit === void 0) {
    return thresholds[threshold];
  }
  thresholds[threshold] = limit;
  if (threshold === "s") {
    thresholds.ss = limit - 1;
  }
  return true;
}
function humanize(argWithSuffix, argThresholds) {
  if (!this.isValid()) {
    return this.localeData().invalidDate();
  }
  var withSuffix = false, th = thresholds, locale2, output;
  if (typeof argWithSuffix === "object") {
    argThresholds = argWithSuffix;
    argWithSuffix = false;
  }
  if (typeof argWithSuffix === "boolean") {
    withSuffix = argWithSuffix;
  }
  if (typeof argThresholds === "object") {
    th = Object.assign({}, thresholds, argThresholds);
    if (argThresholds.s != null && argThresholds.ss == null) {
      th.ss = argThresholds.s - 1;
    }
  }
  locale2 = this.localeData();
  output = relativeTime$1(this, !withSuffix, th, locale2);
  if (withSuffix) {
    output = locale2.pastFuture(+this, output);
  }
  return locale2.postformat(output);
}
var abs$1 = Math.abs;
function sign(x) {
  return (x > 0) - (x < 0) || +x;
}
function toISOString$1() {
  if (!this.isValid()) {
    return this.localeData().invalidDate();
  }
  var seconds2 = abs$1(this._milliseconds) / 1e3, days2 = abs$1(this._days), months2 = abs$1(this._months), minutes2, hours2, years2, s2, total = this.asSeconds(), totalSign, ymSign, daysSign, hmsSign;
  if (!total) {
    return "P0D";
  }
  minutes2 = absFloor(seconds2 / 60);
  hours2 = absFloor(minutes2 / 60);
  seconds2 %= 60;
  minutes2 %= 60;
  years2 = absFloor(months2 / 12);
  months2 %= 12;
  s2 = seconds2 ? seconds2.toFixed(3).replace(/\.?0+$/, "") : "";
  totalSign = total < 0 ? "-" : "";
  ymSign = sign(this._months) !== sign(total) ? "-" : "";
  daysSign = sign(this._days) !== sign(total) ? "-" : "";
  hmsSign = sign(this._milliseconds) !== sign(total) ? "-" : "";
  return totalSign + "P" + (years2 ? ymSign + years2 + "Y" : "") + (months2 ? ymSign + months2 + "M" : "") + (days2 ? daysSign + days2 + "D" : "") + (hours2 || minutes2 || seconds2 ? "T" : "") + (hours2 ? hmsSign + hours2 + "H" : "") + (minutes2 ? hmsSign + minutes2 + "M" : "") + (seconds2 ? hmsSign + s2 + "S" : "");
}
var proto$2 = Duration.prototype;
proto$2.isValid = isValid$1;
proto$2.abs = abs;
proto$2.add = add$1;
proto$2.subtract = subtract$1;
proto$2.as = as$1;
proto$2.asMilliseconds = asMilliseconds;
proto$2.asSeconds = asSeconds;
proto$2.asMinutes = asMinutes;
proto$2.asHours = asHours;
proto$2.asDays = asDays;
proto$2.asWeeks = asWeeks;
proto$2.asMonths = asMonths;
proto$2.asQuarters = asQuarters;
proto$2.asYears = asYears;
proto$2.valueOf = valueOf$1;
proto$2._bubble = bubble;
proto$2.clone = clone$1;
proto$2.get = get$2;
proto$2.milliseconds = milliseconds;
proto$2.seconds = seconds;
proto$2.minutes = minutes;
proto$2.hours = hours;
proto$2.days = days;
proto$2.weeks = weeks;
proto$2.months = months;
proto$2.years = years;
proto$2.humanize = humanize;
proto$2.toISOString = toISOString$1;
proto$2.toString = toISOString$1;
proto$2.toJSON = toISOString$1;
proto$2.locale = locale;
proto$2.localeData = localeData;
proto$2.toIsoString = deprecate(
  "toIsoString() is deprecated. Please use toISOString() instead (notice the capitals)",
  toISOString$1
);
proto$2.lang = lang;
addFormatToken("X", 0, 0, "unix");
addFormatToken("x", 0, 0, "valueOf");
addRegexToken("x", matchSigned);
addRegexToken("X", matchTimestamp);
addParseToken("X", function(input, array, config) {
  config._d = new Date(parseFloat(input) * 1e3);
});
addParseToken("x", function(input, array, config) {
  config._d = new Date(toInt(input));
});
//! moment.js
hooks.version = "2.29.3";
setHookCallback(createLocal);
hooks.fn = proto;
hooks.min = min;
hooks.max = max;
hooks.now = now;
hooks.utc = createUTC;
hooks.unix = createUnix;
hooks.months = listMonths;
hooks.isDate = isDate;
hooks.locale = getSetGlobalLocale;
hooks.invalid = createInvalid;
hooks.duration = createDuration;
hooks.isMoment = isMoment;
hooks.weekdays = listWeekdays;
hooks.parseZone = createInZone;
hooks.localeData = getLocale;
hooks.isDuration = isDuration;
hooks.monthsShort = listMonthsShort;
hooks.weekdaysMin = listWeekdaysMin;
hooks.defineLocale = defineLocale;
hooks.updateLocale = updateLocale;
hooks.locales = listLocales;
hooks.weekdaysShort = listWeekdaysShort;
hooks.normalizeUnits = normalizeUnits;
hooks.relativeTimeRounding = getSetRelativeTimeRounding;
hooks.relativeTimeThreshold = getSetRelativeTimeThreshold;
hooks.calendarFormat = getCalendarFormat;
hooks.prototype = proto;
hooks.HTML5_FMT = {
  DATETIME_LOCAL: "YYYY-MM-DDTHH:mm",
  // <input type="datetime-local" />
  DATETIME_LOCAL_SECONDS: "YYYY-MM-DDTHH:mm:ss",
  // <input type="datetime-local" step="1" />
  DATETIME_LOCAL_MS: "YYYY-MM-DDTHH:mm:ss.SSS",
  // <input type="datetime-local" step="0.001" />
  DATE: "YYYY-MM-DD",
  // <input type="date" />
  TIME: "HH:mm",
  // <input type="time" />
  TIME_SECONDS: "HH:mm:ss",
  // <input type="time" step="1" />
  TIME_MS: "HH:mm:ss.SSS",
  // <input type="time" step="0.001" />
  WEEK: "GGGG-[W]WW",
  // <input type="week" />
  MONTH: "YYYY-MM"
  // <input type="month" />
};
/*!
 * vuex v4.1.0
 * (c) 2022 Evan You
 * @license MIT
 */
var storeKey = "store";
function useStore(key) {
  if (key === void 0)
    key = null;
  return inject(key !== null ? key : storeKey);
}
function find(list, f2) {
  return list.filter(f2)[0];
}
function deepCopy(obj, cache) {
  if (cache === void 0)
    cache = [];
  if (obj === null || typeof obj !== "object") {
    return obj;
  }
  var hit = find(cache, function(c2) {
    return c2.original === obj;
  });
  if (hit) {
    return hit.copy;
  }
  var copy = Array.isArray(obj) ? [] : {};
  cache.push({
    original: obj,
    copy
  });
  Object.keys(obj).forEach(function(key) {
    copy[key] = deepCopy(obj[key], cache);
  });
  return copy;
}
function forEachValue(obj, fn2) {
  Object.keys(obj).forEach(function(key) {
    return fn2(obj[key], key);
  });
}
function isObject(obj) {
  return obj !== null && typeof obj === "object";
}
function isPromise(val) {
  return val && typeof val.then === "function";
}
function assert(condition, msg) {
  if (!condition) {
    throw new Error("[vuex] " + msg);
  }
}
function partial(fn2, arg) {
  return function() {
    return fn2(arg);
  };
}
function genericSubscribe(fn2, subs, options) {
  if (subs.indexOf(fn2) < 0) {
    options && options.prepend ? subs.unshift(fn2) : subs.push(fn2);
  }
  return function() {
    var i2 = subs.indexOf(fn2);
    if (i2 > -1) {
      subs.splice(i2, 1);
    }
  };
}
function resetStore(store, hot) {
  store._actions = /* @__PURE__ */ Object.create(null);
  store._mutations = /* @__PURE__ */ Object.create(null);
  store._wrappedGetters = /* @__PURE__ */ Object.create(null);
  store._modulesNamespaceMap = /* @__PURE__ */ Object.create(null);
  var state = store.state;
  installModule(store, state, [], store._modules.root, true);
  resetStoreState(store, state, hot);
}
function resetStoreState(store, state, hot) {
  var oldState = store._state;
  var oldScope = store._scope;
  store.getters = {};
  store._makeLocalGettersCache = /* @__PURE__ */ Object.create(null);
  var wrappedGetters = store._wrappedGetters;
  var computedObj = {};
  var computedCache = {};
  var scope = effectScope(true);
  scope.run(function() {
    forEachValue(wrappedGetters, function(fn2, key) {
      computedObj[key] = partial(fn2, store);
      computedCache[key] = computed(function() {
        return computedObj[key]();
      });
      Object.defineProperty(store.getters, key, {
        get: function() {
          return computedCache[key].value;
        },
        enumerable: true
        // for local getters
      });
    });
  });
  store._state = reactive({
    data: state
  });
  store._scope = scope;
  if (store.strict) {
    enableStrictMode(store);
  }
  if (oldState) {
    if (hot) {
      store._withCommit(function() {
        oldState.data = null;
      });
    }
  }
  if (oldScope) {
    oldScope.stop();
  }
}
function installModule(store, rootState, path, module2, hot) {
  var isRoot = !path.length;
  var namespace = store._modules.getNamespace(path);
  if (module2.namespaced) {
    if (store._modulesNamespaceMap[namespace] && true) {
      console.error("[vuex] duplicate namespace " + namespace + " for the namespaced module " + path.join("/"));
    }
    store._modulesNamespaceMap[namespace] = module2;
  }
  if (!isRoot && !hot) {
    var parentState = getNestedState(rootState, path.slice(0, -1));
    var moduleName = path[path.length - 1];
    store._withCommit(function() {
      {
        if (moduleName in parentState) {
          console.warn(
            '[vuex] state field "' + moduleName + '" was overridden by a module with the same name at "' + path.join(".") + '"'
          );
        }
      }
      parentState[moduleName] = module2.state;
    });
  }
  var local = module2.context = makeLocalContext(store, namespace, path);
  module2.forEachMutation(function(mutation, key) {
    var namespacedType = namespace + key;
    registerMutation(store, namespacedType, mutation, local);
  });
  module2.forEachAction(function(action, key) {
    var type = action.root ? key : namespace + key;
    var handler = action.handler || action;
    registerAction(store, type, handler, local);
  });
  module2.forEachGetter(function(getter, key) {
    var namespacedType = namespace + key;
    registerGetter(store, namespacedType, getter, local);
  });
  module2.forEachChild(function(child, key) {
    installModule(store, rootState, path.concat(key), child, hot);
  });
}
function makeLocalContext(store, namespace, path) {
  var noNamespace = namespace === "";
  var local = {
    dispatch: noNamespace ? store.dispatch : function(_type, _payload, _options) {
      var args = unifyObjectStyle(_type, _payload, _options);
      var payload = args.payload;
      var options = args.options;
      var type = args.type;
      if (!options || !options.root) {
        type = namespace + type;
        if (!store._actions[type]) {
          console.error("[vuex] unknown local action type: " + args.type + ", global type: " + type);
          return;
        }
      }
      return store.dispatch(type, payload);
    },
    commit: noNamespace ? store.commit : function(_type, _payload, _options) {
      var args = unifyObjectStyle(_type, _payload, _options);
      var payload = args.payload;
      var options = args.options;
      var type = args.type;
      if (!options || !options.root) {
        type = namespace + type;
        if (!store._mutations[type]) {
          console.error("[vuex] unknown local mutation type: " + args.type + ", global type: " + type);
          return;
        }
      }
      store.commit(type, payload, options);
    }
  };
  Object.defineProperties(local, {
    getters: {
      get: noNamespace ? function() {
        return store.getters;
      } : function() {
        return makeLocalGetters(store, namespace);
      }
    },
    state: {
      get: function() {
        return getNestedState(store.state, path);
      }
    }
  });
  return local;
}
function makeLocalGetters(store, namespace) {
  if (!store._makeLocalGettersCache[namespace]) {
    var gettersProxy = {};
    var splitPos = namespace.length;
    Object.keys(store.getters).forEach(function(type) {
      if (type.slice(0, splitPos) !== namespace) {
        return;
      }
      var localType = type.slice(splitPos);
      Object.defineProperty(gettersProxy, localType, {
        get: function() {
          return store.getters[type];
        },
        enumerable: true
      });
    });
    store._makeLocalGettersCache[namespace] = gettersProxy;
  }
  return store._makeLocalGettersCache[namespace];
}
function registerMutation(store, type, handler, local) {
  var entry = store._mutations[type] || (store._mutations[type] = []);
  entry.push(function wrappedMutationHandler(payload) {
    handler.call(store, local.state, payload);
  });
}
function registerAction(store, type, handler, local) {
  var entry = store._actions[type] || (store._actions[type] = []);
  entry.push(function wrappedActionHandler(payload) {
    var res2 = handler.call(store, {
      dispatch: local.dispatch,
      commit: local.commit,
      getters: local.getters,
      state: local.state,
      rootGetters: store.getters,
      rootState: store.state
    }, payload);
    if (!isPromise(res2)) {
      res2 = Promise.resolve(res2);
    }
    if (store._devtoolHook) {
      return res2.catch(function(err) {
        store._devtoolHook.emit("vuex:error", err);
        throw err;
      });
    } else {
      return res2;
    }
  });
}
function registerGetter(store, type, rawGetter, local) {
  if (store._wrappedGetters[type]) {
    {
      console.error("[vuex] duplicate getter key: " + type);
    }
    return;
  }
  store._wrappedGetters[type] = function wrappedGetter(store2) {
    return rawGetter(
      local.state,
      // local state
      local.getters,
      // local getters
      store2.state,
      // root state
      store2.getters
      // root getters
    );
  };
}
function enableStrictMode(store) {
  watch(function() {
    return store._state.data;
  }, function() {
    {
      assert(store._committing, "do not mutate vuex store state outside mutation handlers.");
    }
  }, { deep: true, flush: "sync" });
}
function getNestedState(state, path) {
  return path.reduce(function(state2, key) {
    return state2[key];
  }, state);
}
function unifyObjectStyle(type, payload, options) {
  if (isObject(type) && type.type) {
    options = payload;
    payload = type;
    type = type.type;
  }
  {
    assert(typeof type === "string", "expects string as the type, but found " + typeof type + ".");
  }
  return { type, payload, options };
}
var Module = function Module2(rawModule, runtime) {
  this.runtime = runtime;
  this._children = /* @__PURE__ */ Object.create(null);
  this._rawModule = rawModule;
  var rawState = rawModule.state;
  this.state = (typeof rawState === "function" ? rawState() : rawState) || {};
};
var prototypeAccessors$1 = { namespaced: { configurable: true } };
prototypeAccessors$1.namespaced.get = function() {
  return !!this._rawModule.namespaced;
};
Module.prototype.addChild = function addChild(key, module2) {
  this._children[key] = module2;
};
Module.prototype.removeChild = function removeChild(key) {
  delete this._children[key];
};
Module.prototype.getChild = function getChild(key) {
  return this._children[key];
};
Module.prototype.hasChild = function hasChild(key) {
  return key in this._children;
};
Module.prototype.update = function update(rawModule) {
  this._rawModule.namespaced = rawModule.namespaced;
  if (rawModule.actions) {
    this._rawModule.actions = rawModule.actions;
  }
  if (rawModule.mutations) {
    this._rawModule.mutations = rawModule.mutations;
  }
  if (rawModule.getters) {
    this._rawModule.getters = rawModule.getters;
  }
};
Module.prototype.forEachChild = function forEachChild(fn2) {
  forEachValue(this._children, fn2);
};
Module.prototype.forEachGetter = function forEachGetter(fn2) {
  if (this._rawModule.getters) {
    forEachValue(this._rawModule.getters, fn2);
  }
};
Module.prototype.forEachAction = function forEachAction(fn2) {
  if (this._rawModule.actions) {
    forEachValue(this._rawModule.actions, fn2);
  }
};
Module.prototype.forEachMutation = function forEachMutation(fn2) {
  if (this._rawModule.mutations) {
    forEachValue(this._rawModule.mutations, fn2);
  }
};
Object.defineProperties(Module.prototype, prototypeAccessors$1);
var ModuleCollection = function ModuleCollection2(rawRootModule) {
  this.register([], rawRootModule, false);
};
ModuleCollection.prototype.get = function get2(path) {
  return path.reduce(function(module2, key) {
    return module2.getChild(key);
  }, this.root);
};
ModuleCollection.prototype.getNamespace = function getNamespace(path) {
  var module2 = this.root;
  return path.reduce(function(namespace, key) {
    module2 = module2.getChild(key);
    return namespace + (module2.namespaced ? key + "/" : "");
  }, "");
};
ModuleCollection.prototype.update = function update$1(rawRootModule) {
  update2([], this.root, rawRootModule);
};
ModuleCollection.prototype.register = function register(path, rawModule, runtime) {
  var this$1$1 = this;
  if (runtime === void 0)
    runtime = true;
  {
    assertRawModule(path, rawModule);
  }
  var newModule = new Module(rawModule, runtime);
  if (path.length === 0) {
    this.root = newModule;
  } else {
    var parent = this.get(path.slice(0, -1));
    parent.addChild(path[path.length - 1], newModule);
  }
  if (rawModule.modules) {
    forEachValue(rawModule.modules, function(rawChildModule, key) {
      this$1$1.register(path.concat(key), rawChildModule, runtime);
    });
  }
};
ModuleCollection.prototype.unregister = function unregister(path) {
  var parent = this.get(path.slice(0, -1));
  var key = path[path.length - 1];
  var child = parent.getChild(key);
  if (!child) {
    {
      console.warn(
        "[vuex] trying to unregister module '" + key + "', which is not registered"
      );
    }
    return;
  }
  if (!child.runtime) {
    return;
  }
  parent.removeChild(key);
};
ModuleCollection.prototype.isRegistered = function isRegistered(path) {
  var parent = this.get(path.slice(0, -1));
  var key = path[path.length - 1];
  if (parent) {
    return parent.hasChild(key);
  }
  return false;
};
function update2(path, targetModule, newModule) {
  {
    assertRawModule(path, newModule);
  }
  targetModule.update(newModule);
  if (newModule.modules) {
    for (var key in newModule.modules) {
      if (!targetModule.getChild(key)) {
        {
          console.warn(
            "[vuex] trying to add a new module '" + key + "' on hot reloading, manual reload is needed"
          );
        }
        return;
      }
      update2(
        path.concat(key),
        targetModule.getChild(key),
        newModule.modules[key]
      );
    }
  }
}
var functionAssert = {
  assert: function(value) {
    return typeof value === "function";
  },
  expected: "function"
};
var objectAssert = {
  assert: function(value) {
    return typeof value === "function" || typeof value === "object" && typeof value.handler === "function";
  },
  expected: 'function or object with "handler" function'
};
var assertTypes = {
  getters: functionAssert,
  mutations: functionAssert,
  actions: objectAssert
};
function assertRawModule(path, rawModule) {
  Object.keys(assertTypes).forEach(function(key) {
    if (!rawModule[key]) {
      return;
    }
    var assertOptions = assertTypes[key];
    forEachValue(rawModule[key], function(value, type) {
      assert(
        assertOptions.assert(value),
        makeAssertionMessage(path, key, type, value, assertOptions.expected)
      );
    });
  });
}
function makeAssertionMessage(path, key, type, value, expected) {
  var buf = key + " should be " + expected + ' but "' + key + "." + type + '"';
  if (path.length > 0) {
    buf += ' in module "' + path.join(".") + '"';
  }
  buf += " is " + JSON.stringify(value) + ".";
  return buf;
}
function createStore(options) {
  return new Store(options);
}
var Store = function Store2(options) {
  var this$1$1 = this;
  if (options === void 0)
    options = {};
  {
    assert(typeof Promise !== "undefined", "vuex requires a Promise polyfill in this browser.");
    assert(this instanceof Store2, "store must be called with the new operator.");
  }
  var plugins = options.plugins;
  if (plugins === void 0)
    plugins = [];
  var strict = options.strict;
  if (strict === void 0)
    strict = false;
  var devtools2 = options.devtools;
  this._committing = false;
  this._actions = /* @__PURE__ */ Object.create(null);
  this._actionSubscribers = [];
  this._mutations = /* @__PURE__ */ Object.create(null);
  this._wrappedGetters = /* @__PURE__ */ Object.create(null);
  this._modules = new ModuleCollection(options);
  this._modulesNamespaceMap = /* @__PURE__ */ Object.create(null);
  this._subscribers = [];
  this._makeLocalGettersCache = /* @__PURE__ */ Object.create(null);
  this._scope = null;
  this._devtools = devtools2;
  var store = this;
  var ref2 = this;
  var dispatch2 = ref2.dispatch;
  var commit2 = ref2.commit;
  this.dispatch = function boundDispatch(type, payload) {
    return dispatch2.call(store, type, payload);
  };
  this.commit = function boundCommit(type, payload, options2) {
    return commit2.call(store, type, payload, options2);
  };
  this.strict = strict;
  var state = this._modules.root.state;
  installModule(this, state, [], this._modules.root);
  resetStoreState(this, state);
  plugins.forEach(function(plugin2) {
    return plugin2(this$1$1);
  });
};
var prototypeAccessors = { state: { configurable: true } };
Store.prototype.install = function install(app, injectKey) {
  app.provide(injectKey || storeKey, this);
  app.config.globalProperties.$store = this;
  this._devtools !== void 0 ? this._devtools : true;
};
prototypeAccessors.state.get = function() {
  return this._state.data;
};
prototypeAccessors.state.set = function(v2) {
  {
    assert(false, "use store.replaceState() to explicit replace store state.");
  }
};
Store.prototype.commit = function commit(_type, _payload, _options) {
  var this$1$1 = this;
  var ref2 = unifyObjectStyle(_type, _payload, _options);
  var type = ref2.type;
  var payload = ref2.payload;
  var options = ref2.options;
  var mutation = { type, payload };
  var entry = this._mutations[type];
  if (!entry) {
    {
      console.error("[vuex] unknown mutation type: " + type);
    }
    return;
  }
  this._withCommit(function() {
    entry.forEach(function commitIterator(handler) {
      handler(payload);
    });
  });
  this._subscribers.slice().forEach(function(sub) {
    return sub(mutation, this$1$1.state);
  });
  if (options && options.silent) {
    console.warn(
      "[vuex] mutation type: " + type + ". Silent option has been removed. Use the filter functionality in the vue-devtools"
    );
  }
};
Store.prototype.dispatch = function dispatch(_type, _payload) {
  var this$1$1 = this;
  var ref2 = unifyObjectStyle(_type, _payload);
  var type = ref2.type;
  var payload = ref2.payload;
  var action = { type, payload };
  var entry = this._actions[type];
  if (!entry) {
    {
      console.error("[vuex] unknown action type: " + type);
    }
    return;
  }
  try {
    this._actionSubscribers.slice().filter(function(sub) {
      return sub.before;
    }).forEach(function(sub) {
      return sub.before(action, this$1$1.state);
    });
  } catch (e2) {
    {
      console.warn("[vuex] error in before action subscribers: ");
      console.error(e2);
    }
  }
  var result = entry.length > 1 ? Promise.all(entry.map(function(handler) {
    return handler(payload);
  })) : entry[0](payload);
  return new Promise(function(resolve2, reject) {
    result.then(function(res2) {
      try {
        this$1$1._actionSubscribers.filter(function(sub) {
          return sub.after;
        }).forEach(function(sub) {
          return sub.after(action, this$1$1.state);
        });
      } catch (e2) {
        {
          console.warn("[vuex] error in after action subscribers: ");
          console.error(e2);
        }
      }
      resolve2(res2);
    }, function(error) {
      try {
        this$1$1._actionSubscribers.filter(function(sub) {
          return sub.error;
        }).forEach(function(sub) {
          return sub.error(action, this$1$1.state, error);
        });
      } catch (e2) {
        {
          console.warn("[vuex] error in error action subscribers: ");
          console.error(e2);
        }
      }
      reject(error);
    });
  });
};
Store.prototype.subscribe = function subscribe(fn2, options) {
  return genericSubscribe(fn2, this._subscribers, options);
};
Store.prototype.subscribeAction = function subscribeAction(fn2, options) {
  var subs = typeof fn2 === "function" ? { before: fn2 } : fn2;
  return genericSubscribe(subs, this._actionSubscribers, options);
};
Store.prototype.watch = function watch$1(getter, cb, options) {
  var this$1$1 = this;
  {
    assert(typeof getter === "function", "store.watch only accepts a function.");
  }
  return watch(function() {
    return getter(this$1$1.state, this$1$1.getters);
  }, cb, Object.assign({}, options));
};
Store.prototype.replaceState = function replaceState(state) {
  var this$1$1 = this;
  this._withCommit(function() {
    this$1$1._state.data = state;
  });
};
Store.prototype.registerModule = function registerModule(path, rawModule, options) {
  if (options === void 0)
    options = {};
  if (typeof path === "string") {
    path = [path];
  }
  {
    assert(Array.isArray(path), "module path must be a string or an Array.");
    assert(path.length > 0, "cannot register the root module by using registerModule.");
  }
  this._modules.register(path, rawModule);
  installModule(this, this.state, path, this._modules.get(path), options.preserveState);
  resetStoreState(this, this.state);
};
Store.prototype.unregisterModule = function unregisterModule(path) {
  var this$1$1 = this;
  if (typeof path === "string") {
    path = [path];
  }
  {
    assert(Array.isArray(path), "module path must be a string or an Array.");
  }
  this._modules.unregister(path);
  this._withCommit(function() {
    var parentState = getNestedState(this$1$1.state, path.slice(0, -1));
    delete parentState[path[path.length - 1]];
  });
  resetStore(this);
};
Store.prototype.hasModule = function hasModule(path) {
  if (typeof path === "string") {
    path = [path];
  }
  {
    assert(Array.isArray(path), "module path must be a string or an Array.");
  }
  return this._modules.isRegistered(path);
};
Store.prototype.hotUpdate = function hotUpdate(newOptions) {
  this._modules.update(newOptions);
  resetStore(this, true);
};
Store.prototype._withCommit = function _withCommit(fn2) {
  var committing = this._committing;
  this._committing = true;
  fn2();
  this._committing = committing;
};
Object.defineProperties(Store.prototype, prototypeAccessors);
var mapState = normalizeNamespace(function(namespace, states) {
  var res2 = {};
  if (!isValidMap(states)) {
    console.error("[vuex] mapState: mapper parameter must be either an Array or an Object");
  }
  normalizeMap(states).forEach(function(ref2) {
    var key = ref2.key;
    var val = ref2.val;
    res2[key] = function mappedState() {
      var state = this.$store.state;
      var getters = this.$store.getters;
      if (namespace) {
        var module2 = getModuleByNamespace(this.$store, "mapState", namespace);
        if (!module2) {
          return;
        }
        state = module2.context.state;
        getters = module2.context.getters;
      }
      return typeof val === "function" ? val.call(this, state, getters) : state[val];
    };
    res2[key].vuex = true;
  });
  return res2;
});
var mapMutations = normalizeNamespace(function(namespace, mutations) {
  var res2 = {};
  if (!isValidMap(mutations)) {
    console.error("[vuex] mapMutations: mapper parameter must be either an Array or an Object");
  }
  normalizeMap(mutations).forEach(function(ref2) {
    var key = ref2.key;
    var val = ref2.val;
    res2[key] = function mappedMutation() {
      var args = [], len = arguments.length;
      while (len--)
        args[len] = arguments[len];
      var commit2 = this.$store.commit;
      if (namespace) {
        var module2 = getModuleByNamespace(this.$store, "mapMutations", namespace);
        if (!module2) {
          return;
        }
        commit2 = module2.context.commit;
      }
      return typeof val === "function" ? val.apply(this, [commit2].concat(args)) : commit2.apply(this.$store, [val].concat(args));
    };
  });
  return res2;
});
var mapGetters = normalizeNamespace(function(namespace, getters) {
  var res2 = {};
  if (!isValidMap(getters)) {
    console.error("[vuex] mapGetters: mapper parameter must be either an Array or an Object");
  }
  normalizeMap(getters).forEach(function(ref2) {
    var key = ref2.key;
    var val = ref2.val;
    val = namespace + val;
    res2[key] = function mappedGetter() {
      if (namespace && !getModuleByNamespace(this.$store, "mapGetters", namespace)) {
        return;
      }
      if (!(val in this.$store.getters)) {
        console.error("[vuex] unknown getter: " + val);
        return;
      }
      return this.$store.getters[val];
    };
    res2[key].vuex = true;
  });
  return res2;
});
var mapActions = normalizeNamespace(function(namespace, actions) {
  var res2 = {};
  if (!isValidMap(actions)) {
    console.error("[vuex] mapActions: mapper parameter must be either an Array or an Object");
  }
  normalizeMap(actions).forEach(function(ref2) {
    var key = ref2.key;
    var val = ref2.val;
    res2[key] = function mappedAction() {
      var args = [], len = arguments.length;
      while (len--)
        args[len] = arguments[len];
      var dispatch2 = this.$store.dispatch;
      if (namespace) {
        var module2 = getModuleByNamespace(this.$store, "mapActions", namespace);
        if (!module2) {
          return;
        }
        dispatch2 = module2.context.dispatch;
      }
      return typeof val === "function" ? val.apply(this, [dispatch2].concat(args)) : dispatch2.apply(this.$store, [val].concat(args));
    };
  });
  return res2;
});
var createNamespacedHelpers = function(namespace) {
  return {
    mapState: mapState.bind(null, namespace),
    mapGetters: mapGetters.bind(null, namespace),
    mapMutations: mapMutations.bind(null, namespace),
    mapActions: mapActions.bind(null, namespace)
  };
};
function normalizeMap(map2) {
  if (!isValidMap(map2)) {
    return [];
  }
  return Array.isArray(map2) ? map2.map(function(key) {
    return { key, val: key };
  }) : Object.keys(map2).map(function(key) {
    return { key, val: map2[key] };
  });
}
function isValidMap(map2) {
  return Array.isArray(map2) || isObject(map2);
}
function normalizeNamespace(fn2) {
  return function(namespace, map2) {
    if (typeof namespace !== "string") {
      map2 = namespace;
      namespace = "";
    } else if (namespace.charAt(namespace.length - 1) !== "/") {
      namespace += "/";
    }
    return fn2(namespace, map2);
  };
}
function getModuleByNamespace(store, helper, namespace) {
  var module2 = store._modulesNamespaceMap[namespace];
  if (!module2) {
    console.error("[vuex] module namespace not found in " + helper + "(): " + namespace);
  }
  return module2;
}
function createLogger(ref2) {
  if (ref2 === void 0)
    ref2 = {};
  var collapsed = ref2.collapsed;
  if (collapsed === void 0)
    collapsed = true;
  var filter = ref2.filter;
  if (filter === void 0)
    filter = function(mutation, stateBefore, stateAfter) {
      return true;
    };
  var transformer = ref2.transformer;
  if (transformer === void 0)
    transformer = function(state) {
      return state;
    };
  var mutationTransformer = ref2.mutationTransformer;
  if (mutationTransformer === void 0)
    mutationTransformer = function(mut) {
      return mut;
    };
  var actionFilter = ref2.actionFilter;
  if (actionFilter === void 0)
    actionFilter = function(action, state) {
      return true;
    };
  var actionTransformer = ref2.actionTransformer;
  if (actionTransformer === void 0)
    actionTransformer = function(act) {
      return act;
    };
  var logMutations = ref2.logMutations;
  if (logMutations === void 0)
    logMutations = true;
  var logActions = ref2.logActions;
  if (logActions === void 0)
    logActions = true;
  var logger = ref2.logger;
  if (logger === void 0)
    logger = console;
  return function(store) {
    var prevState = deepCopy(store.state);
    if (typeof logger === "undefined") {
      return;
    }
    if (logMutations) {
      store.subscribe(function(mutation, state) {
        var nextState = deepCopy(state);
        if (filter(mutation, prevState, nextState)) {
          var formattedTime = getFormattedTime();
          var formattedMutation = mutationTransformer(mutation);
          var message = "mutation " + mutation.type + formattedTime;
          startMessage(logger, message, collapsed);
          logger.log("%c prev state", "color: #9E9E9E; font-weight: bold", transformer(prevState));
          logger.log("%c mutation", "color: #03A9F4; font-weight: bold", formattedMutation);
          logger.log("%c next state", "color: #4CAF50; font-weight: bold", transformer(nextState));
          endMessage(logger);
        }
        prevState = nextState;
      });
    }
    if (logActions) {
      store.subscribeAction(function(action, state) {
        if (actionFilter(action, state)) {
          var formattedTime = getFormattedTime();
          var formattedAction = actionTransformer(action);
          var message = "action " + action.type + formattedTime;
          startMessage(logger, message, collapsed);
          logger.log("%c action", "color: #03A9F4; font-weight: bold", formattedAction);
          endMessage(logger);
        }
      });
    }
  };
}
function startMessage(logger, message, collapsed) {
  var startMessage2 = collapsed ? logger.groupCollapsed : logger.group;
  try {
    startMessage2.call(logger, message);
  } catch (e2) {
    logger.log(message);
  }
}
function endMessage(logger) {
  try {
    logger.groupEnd();
  } catch (e2) {
    logger.log("—— log end ——");
  }
}
function getFormattedTime() {
  var time = /* @__PURE__ */ new Date();
  return " @ " + pad(time.getHours(), 2) + ":" + pad(time.getMinutes(), 2) + ":" + pad(time.getSeconds(), 2) + "." + pad(time.getMilliseconds(), 3);
}
function repeat(str, times) {
  return new Array(times + 1).join(str);
}
function pad(num, maxLength) {
  return repeat("0", maxLength - num.toString().length) + num;
}
var index = {
  version: "4.1.0",
  Store,
  storeKey,
  createStore,
  useStore,
  mapState,
  mapMutations,
  mapGetters,
  mapActions,
  createNamespacedHelpers,
  createLogger
};
const pages = [
  {
    path: "pages/index/index",
    style: {
      navigationBarTitleText: "选择人数",
      navigationBarBackgroundColor: "#fefefe",
      navigationStyle: "custom"
    }
  },
  {
    path: "pages/saoma/saoma",
    style: {
      navigationBarTitleText: "扫码点餐",
      navigationBarBackgroundColor: "#fefefe"
    }
  },
  {
    path: "pages/home-page/page",
    style: {
      navigationBarBackgroundColor: "#339bd1",
      navigationStyle: "custom"
    }
  },
  {
    path: "pages/search/search",
    style: {
      navigationBarTitleText: "搜索菜品",
      navigationBarBackgroundColor: "#fefefe"
    }
  },
  {
    path: "pages/order-details/details",
    style: {
      navigationBarTitleText: "订单详情",
      navigationBarBackgroundColor: "#339bd1"
    }
  },
  {
    path: "pages/my-order/my-order",
    style: {
      navigationBarTitleText: "我的订单",
      navigationBarBackgroundColor: "#fefefe"
    }
  }
];
const globalStyle = {
  navigationBarTextStyle: "black",
  navigationBarTitleText: "uni-app",
  navigationBarBackgroundColor: "#F8F8F8",
  backgroundColor: "#F8F8F8"
};
const e = {
  pages,
  globalStyle
};
var define_process_env_UNI_SECURE_NETWORK_CONFIG_default = [];
function t(e2) {
  return e2 && e2.__esModule && Object.prototype.hasOwnProperty.call(e2, "default") ? e2.default : e2;
}
function n(e2, t2, n2) {
  return e2(n2 = { path: t2, exports: {}, require: function(e3, t3) {
    return function() {
      throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs");
    }(null == t3 && n2.path);
  } }, n2.exports), n2.exports;
}
var s = n(function(e2, t2) {
  var n2;
  e2.exports = (n2 = n2 || function(e3, t3) {
    var n3 = Object.create || /* @__PURE__ */ function() {
      function e4() {
      }
      return function(t4) {
        var n4;
        return e4.prototype = t4, n4 = new e4(), e4.prototype = null, n4;
      };
    }(), s2 = {}, r2 = s2.lib = {}, i2 = r2.Base = { extend: function(e4) {
      var t4 = n3(this);
      return e4 && t4.mixIn(e4), t4.hasOwnProperty("init") && this.init !== t4.init || (t4.init = function() {
        t4.$super.init.apply(this, arguments);
      }), t4.init.prototype = t4, t4.$super = this, t4;
    }, create: function() {
      var e4 = this.extend();
      return e4.init.apply(e4, arguments), e4;
    }, init: function() {
    }, mixIn: function(e4) {
      for (var t4 in e4)
        e4.hasOwnProperty(t4) && (this[t4] = e4[t4]);
      e4.hasOwnProperty("toString") && (this.toString = e4.toString);
    }, clone: function() {
      return this.init.prototype.extend(this);
    } }, o2 = r2.WordArray = i2.extend({ init: function(e4, n4) {
      e4 = this.words = e4 || [], this.sigBytes = n4 != t3 ? n4 : 4 * e4.length;
    }, toString: function(e4) {
      return (e4 || c2).stringify(this);
    }, concat: function(e4) {
      var t4 = this.words, n4 = e4.words, s3 = this.sigBytes, r3 = e4.sigBytes;
      if (this.clamp(), s3 % 4)
        for (var i3 = 0; i3 < r3; i3++) {
          var o3 = n4[i3 >>> 2] >>> 24 - i3 % 4 * 8 & 255;
          t4[s3 + i3 >>> 2] |= o3 << 24 - (s3 + i3) % 4 * 8;
        }
      else
        for (i3 = 0; i3 < r3; i3 += 4)
          t4[s3 + i3 >>> 2] = n4[i3 >>> 2];
      return this.sigBytes += r3, this;
    }, clamp: function() {
      var t4 = this.words, n4 = this.sigBytes;
      t4[n4 >>> 2] &= 4294967295 << 32 - n4 % 4 * 8, t4.length = e3.ceil(n4 / 4);
    }, clone: function() {
      var e4 = i2.clone.call(this);
      return e4.words = this.words.slice(0), e4;
    }, random: function(t4) {
      for (var n4, s3 = [], r3 = function(t5) {
        t5 = t5;
        var n5 = 987654321, s4 = 4294967295;
        return function() {
          var r4 = ((n5 = 36969 * (65535 & n5) + (n5 >> 16) & s4) << 16) + (t5 = 18e3 * (65535 & t5) + (t5 >> 16) & s4) & s4;
          return r4 /= 4294967296, (r4 += 0.5) * (e3.random() > 0.5 ? 1 : -1);
        };
      }, i3 = 0; i3 < t4; i3 += 4) {
        var a3 = r3(4294967296 * (n4 || e3.random()));
        n4 = 987654071 * a3(), s3.push(4294967296 * a3() | 0);
      }
      return new o2.init(s3, t4);
    } }), a2 = s2.enc = {}, c2 = a2.Hex = { stringify: function(e4) {
      for (var t4 = e4.words, n4 = e4.sigBytes, s3 = [], r3 = 0; r3 < n4; r3++) {
        var i3 = t4[r3 >>> 2] >>> 24 - r3 % 4 * 8 & 255;
        s3.push((i3 >>> 4).toString(16)), s3.push((15 & i3).toString(16));
      }
      return s3.join("");
    }, parse: function(e4) {
      for (var t4 = e4.length, n4 = [], s3 = 0; s3 < t4; s3 += 2)
        n4[s3 >>> 3] |= parseInt(e4.substr(s3, 2), 16) << 24 - s3 % 8 * 4;
      return new o2.init(n4, t4 / 2);
    } }, u2 = a2.Latin1 = { stringify: function(e4) {
      for (var t4 = e4.words, n4 = e4.sigBytes, s3 = [], r3 = 0; r3 < n4; r3++) {
        var i3 = t4[r3 >>> 2] >>> 24 - r3 % 4 * 8 & 255;
        s3.push(String.fromCharCode(i3));
      }
      return s3.join("");
    }, parse: function(e4) {
      for (var t4 = e4.length, n4 = [], s3 = 0; s3 < t4; s3++)
        n4[s3 >>> 2] |= (255 & e4.charCodeAt(s3)) << 24 - s3 % 4 * 8;
      return new o2.init(n4, t4);
    } }, h2 = a2.Utf8 = { stringify: function(e4) {
      try {
        return decodeURIComponent(escape(u2.stringify(e4)));
      } catch (e5) {
        throw new Error("Malformed UTF-8 data");
      }
    }, parse: function(e4) {
      return u2.parse(unescape(encodeURIComponent(e4)));
    } }, l2 = r2.BufferedBlockAlgorithm = i2.extend({ reset: function() {
      this._data = new o2.init(), this._nDataBytes = 0;
    }, _append: function(e4) {
      "string" == typeof e4 && (e4 = h2.parse(e4)), this._data.concat(e4), this._nDataBytes += e4.sigBytes;
    }, _process: function(t4) {
      var n4 = this._data, s3 = n4.words, r3 = n4.sigBytes, i3 = this.blockSize, a3 = r3 / (4 * i3), c3 = (a3 = t4 ? e3.ceil(a3) : e3.max((0 | a3) - this._minBufferSize, 0)) * i3, u3 = e3.min(4 * c3, r3);
      if (c3) {
        for (var h3 = 0; h3 < c3; h3 += i3)
          this._doProcessBlock(s3, h3);
        var l3 = s3.splice(0, c3);
        n4.sigBytes -= u3;
      }
      return new o2.init(l3, u3);
    }, clone: function() {
      var e4 = i2.clone.call(this);
      return e4._data = this._data.clone(), e4;
    }, _minBufferSize: 0 });
    r2.Hasher = l2.extend({ cfg: i2.extend(), init: function(e4) {
      this.cfg = this.cfg.extend(e4), this.reset();
    }, reset: function() {
      l2.reset.call(this), this._doReset();
    }, update: function(e4) {
      return this._append(e4), this._process(), this;
    }, finalize: function(e4) {
      return e4 && this._append(e4), this._doFinalize();
    }, blockSize: 16, _createHelper: function(e4) {
      return function(t4, n4) {
        return new e4.init(n4).finalize(t4);
      };
    }, _createHmacHelper: function(e4) {
      return function(t4, n4) {
        return new d2.HMAC.init(e4, n4).finalize(t4);
      };
    } });
    var d2 = s2.algo = {};
    return s2;
  }(Math), n2);
}), r = s, i = (n(function(e2, t2) {
  var n2;
  e2.exports = (n2 = r, function(e3) {
    var t3 = n2, s2 = t3.lib, r2 = s2.WordArray, i2 = s2.Hasher, o2 = t3.algo, a2 = [];
    !function() {
      for (var t4 = 0; t4 < 64; t4++)
        a2[t4] = 4294967296 * e3.abs(e3.sin(t4 + 1)) | 0;
    }();
    var c2 = o2.MD5 = i2.extend({ _doReset: function() {
      this._hash = new r2.init([1732584193, 4023233417, 2562383102, 271733878]);
    }, _doProcessBlock: function(e4, t4) {
      for (var n3 = 0; n3 < 16; n3++) {
        var s3 = t4 + n3, r3 = e4[s3];
        e4[s3] = 16711935 & (r3 << 8 | r3 >>> 24) | 4278255360 & (r3 << 24 | r3 >>> 8);
      }
      var i3 = this._hash.words, o3 = e4[t4 + 0], c3 = e4[t4 + 1], p2 = e4[t4 + 2], f2 = e4[t4 + 3], g2 = e4[t4 + 4], m2 = e4[t4 + 5], y2 = e4[t4 + 6], _2 = e4[t4 + 7], w2 = e4[t4 + 8], v2 = e4[t4 + 9], I2 = e4[t4 + 10], S2 = e4[t4 + 11], b2 = e4[t4 + 12], k2 = e4[t4 + 13], A2 = e4[t4 + 14], T2 = e4[t4 + 15], C2 = i3[0], P2 = i3[1], O2 = i3[2], E2 = i3[3];
      C2 = u2(C2, P2, O2, E2, o3, 7, a2[0]), E2 = u2(E2, C2, P2, O2, c3, 12, a2[1]), O2 = u2(O2, E2, C2, P2, p2, 17, a2[2]), P2 = u2(P2, O2, E2, C2, f2, 22, a2[3]), C2 = u2(C2, P2, O2, E2, g2, 7, a2[4]), E2 = u2(E2, C2, P2, O2, m2, 12, a2[5]), O2 = u2(O2, E2, C2, P2, y2, 17, a2[6]), P2 = u2(P2, O2, E2, C2, _2, 22, a2[7]), C2 = u2(C2, P2, O2, E2, w2, 7, a2[8]), E2 = u2(E2, C2, P2, O2, v2, 12, a2[9]), O2 = u2(O2, E2, C2, P2, I2, 17, a2[10]), P2 = u2(P2, O2, E2, C2, S2, 22, a2[11]), C2 = u2(C2, P2, O2, E2, b2, 7, a2[12]), E2 = u2(E2, C2, P2, O2, k2, 12, a2[13]), O2 = u2(O2, E2, C2, P2, A2, 17, a2[14]), C2 = h2(C2, P2 = u2(P2, O2, E2, C2, T2, 22, a2[15]), O2, E2, c3, 5, a2[16]), E2 = h2(E2, C2, P2, O2, y2, 9, a2[17]), O2 = h2(O2, E2, C2, P2, S2, 14, a2[18]), P2 = h2(P2, O2, E2, C2, o3, 20, a2[19]), C2 = h2(C2, P2, O2, E2, m2, 5, a2[20]), E2 = h2(E2, C2, P2, O2, I2, 9, a2[21]), O2 = h2(O2, E2, C2, P2, T2, 14, a2[22]), P2 = h2(P2, O2, E2, C2, g2, 20, a2[23]), C2 = h2(C2, P2, O2, E2, v2, 5, a2[24]), E2 = h2(E2, C2, P2, O2, A2, 9, a2[25]), O2 = h2(O2, E2, C2, P2, f2, 14, a2[26]), P2 = h2(P2, O2, E2, C2, w2, 20, a2[27]), C2 = h2(C2, P2, O2, E2, k2, 5, a2[28]), E2 = h2(E2, C2, P2, O2, p2, 9, a2[29]), O2 = h2(O2, E2, C2, P2, _2, 14, a2[30]), C2 = l2(C2, P2 = h2(P2, O2, E2, C2, b2, 20, a2[31]), O2, E2, m2, 4, a2[32]), E2 = l2(E2, C2, P2, O2, w2, 11, a2[33]), O2 = l2(O2, E2, C2, P2, S2, 16, a2[34]), P2 = l2(P2, O2, E2, C2, A2, 23, a2[35]), C2 = l2(C2, P2, O2, E2, c3, 4, a2[36]), E2 = l2(E2, C2, P2, O2, g2, 11, a2[37]), O2 = l2(O2, E2, C2, P2, _2, 16, a2[38]), P2 = l2(P2, O2, E2, C2, I2, 23, a2[39]), C2 = l2(C2, P2, O2, E2, k2, 4, a2[40]), E2 = l2(E2, C2, P2, O2, o3, 11, a2[41]), O2 = l2(O2, E2, C2, P2, f2, 16, a2[42]), P2 = l2(P2, O2, E2, C2, y2, 23, a2[43]), C2 = l2(C2, P2, O2, E2, v2, 4, a2[44]), E2 = l2(E2, C2, P2, O2, b2, 11, a2[45]), O2 = l2(O2, E2, C2, P2, T2, 16, a2[46]), C2 = d2(C2, P2 = l2(P2, O2, E2, C2, p2, 23, a2[47]), O2, E2, o3, 6, a2[48]), E2 = d2(E2, C2, P2, O2, _2, 10, a2[49]), O2 = d2(O2, E2, C2, P2, A2, 15, a2[50]), P2 = d2(P2, O2, E2, C2, m2, 21, a2[51]), C2 = d2(C2, P2, O2, E2, b2, 6, a2[52]), E2 = d2(E2, C2, P2, O2, f2, 10, a2[53]), O2 = d2(O2, E2, C2, P2, I2, 15, a2[54]), P2 = d2(P2, O2, E2, C2, c3, 21, a2[55]), C2 = d2(C2, P2, O2, E2, w2, 6, a2[56]), E2 = d2(E2, C2, P2, O2, T2, 10, a2[57]), O2 = d2(O2, E2, C2, P2, y2, 15, a2[58]), P2 = d2(P2, O2, E2, C2, k2, 21, a2[59]), C2 = d2(C2, P2, O2, E2, g2, 6, a2[60]), E2 = d2(E2, C2, P2, O2, S2, 10, a2[61]), O2 = d2(O2, E2, C2, P2, p2, 15, a2[62]), P2 = d2(P2, O2, E2, C2, v2, 21, a2[63]), i3[0] = i3[0] + C2 | 0, i3[1] = i3[1] + P2 | 0, i3[2] = i3[2] + O2 | 0, i3[3] = i3[3] + E2 | 0;
    }, _doFinalize: function() {
      var t4 = this._data, n3 = t4.words, s3 = 8 * this._nDataBytes, r3 = 8 * t4.sigBytes;
      n3[r3 >>> 5] |= 128 << 24 - r3 % 32;
      var i3 = e3.floor(s3 / 4294967296), o3 = s3;
      n3[15 + (r3 + 64 >>> 9 << 4)] = 16711935 & (i3 << 8 | i3 >>> 24) | 4278255360 & (i3 << 24 | i3 >>> 8), n3[14 + (r3 + 64 >>> 9 << 4)] = 16711935 & (o3 << 8 | o3 >>> 24) | 4278255360 & (o3 << 24 | o3 >>> 8), t4.sigBytes = 4 * (n3.length + 1), this._process();
      for (var a3 = this._hash, c3 = a3.words, u3 = 0; u3 < 4; u3++) {
        var h3 = c3[u3];
        c3[u3] = 16711935 & (h3 << 8 | h3 >>> 24) | 4278255360 & (h3 << 24 | h3 >>> 8);
      }
      return a3;
    }, clone: function() {
      var e4 = i2.clone.call(this);
      return e4._hash = this._hash.clone(), e4;
    } });
    function u2(e4, t4, n3, s3, r3, i3, o3) {
      var a3 = e4 + (t4 & n3 | ~t4 & s3) + r3 + o3;
      return (a3 << i3 | a3 >>> 32 - i3) + t4;
    }
    function h2(e4, t4, n3, s3, r3, i3, o3) {
      var a3 = e4 + (t4 & s3 | n3 & ~s3) + r3 + o3;
      return (a3 << i3 | a3 >>> 32 - i3) + t4;
    }
    function l2(e4, t4, n3, s3, r3, i3, o3) {
      var a3 = e4 + (t4 ^ n3 ^ s3) + r3 + o3;
      return (a3 << i3 | a3 >>> 32 - i3) + t4;
    }
    function d2(e4, t4, n3, s3, r3, i3, o3) {
      var a3 = e4 + (n3 ^ (t4 | ~s3)) + r3 + o3;
      return (a3 << i3 | a3 >>> 32 - i3) + t4;
    }
    t3.MD5 = i2._createHelper(c2), t3.HmacMD5 = i2._createHmacHelper(c2);
  }(Math), n2.MD5);
}), n(function(e2, t2) {
  var n2;
  e2.exports = (n2 = r, void function() {
    var e3 = n2, t3 = e3.lib.Base, s2 = e3.enc.Utf8;
    e3.algo.HMAC = t3.extend({ init: function(e4, t4) {
      e4 = this._hasher = new e4.init(), "string" == typeof t4 && (t4 = s2.parse(t4));
      var n3 = e4.blockSize, r2 = 4 * n3;
      t4.sigBytes > r2 && (t4 = e4.finalize(t4)), t4.clamp();
      for (var i2 = this._oKey = t4.clone(), o2 = this._iKey = t4.clone(), a2 = i2.words, c2 = o2.words, u2 = 0; u2 < n3; u2++)
        a2[u2] ^= 1549556828, c2[u2] ^= 909522486;
      i2.sigBytes = o2.sigBytes = r2, this.reset();
    }, reset: function() {
      var e4 = this._hasher;
      e4.reset(), e4.update(this._iKey);
    }, update: function(e4) {
      return this._hasher.update(e4), this;
    }, finalize: function(e4) {
      var t4 = this._hasher, n3 = t4.finalize(e4);
      return t4.reset(), t4.finalize(this._oKey.clone().concat(n3));
    } });
  }());
}), n(function(e2, t2) {
  e2.exports = r.HmacMD5;
})), o = n(function(e2, t2) {
  e2.exports = r.enc.Utf8;
}), a = n(function(e2, t2) {
  var n2;
  e2.exports = (n2 = r, function() {
    var e3 = n2, t3 = e3.lib.WordArray;
    function s2(e4, n3, s3) {
      for (var r2 = [], i2 = 0, o2 = 0; o2 < n3; o2++)
        if (o2 % 4) {
          var a2 = s3[e4.charCodeAt(o2 - 1)] << o2 % 4 * 2, c2 = s3[e4.charCodeAt(o2)] >>> 6 - o2 % 4 * 2;
          r2[i2 >>> 2] |= (a2 | c2) << 24 - i2 % 4 * 8, i2++;
        }
      return t3.create(r2, i2);
    }
    e3.enc.Base64 = { stringify: function(e4) {
      var t4 = e4.words, n3 = e4.sigBytes, s3 = this._map;
      e4.clamp();
      for (var r2 = [], i2 = 0; i2 < n3; i2 += 3)
        for (var o2 = (t4[i2 >>> 2] >>> 24 - i2 % 4 * 8 & 255) << 16 | (t4[i2 + 1 >>> 2] >>> 24 - (i2 + 1) % 4 * 8 & 255) << 8 | t4[i2 + 2 >>> 2] >>> 24 - (i2 + 2) % 4 * 8 & 255, a2 = 0; a2 < 4 && i2 + 0.75 * a2 < n3; a2++)
          r2.push(s3.charAt(o2 >>> 6 * (3 - a2) & 63));
      var c2 = s3.charAt(64);
      if (c2)
        for (; r2.length % 4; )
          r2.push(c2);
      return r2.join("");
    }, parse: function(e4) {
      var t4 = e4.length, n3 = this._map, r2 = this._reverseMap;
      if (!r2) {
        r2 = this._reverseMap = [];
        for (var i2 = 0; i2 < n3.length; i2++)
          r2[n3.charCodeAt(i2)] = i2;
      }
      var o2 = n3.charAt(64);
      if (o2) {
        var a2 = e4.indexOf(o2);
        -1 !== a2 && (t4 = a2);
      }
      return s2(e4, t4, r2);
    }, _map: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=" };
  }(), n2.enc.Base64);
});
const c = "FUNCTION", u = "OBJECT", h = "CLIENT_DB", l = "pending", d = "fulfilled", p = "rejected";
function f(e2) {
  return Object.prototype.toString.call(e2).slice(8, -1).toLowerCase();
}
function g(e2) {
  return "object" === f(e2);
}
function m(e2) {
  return "function" == typeof e2;
}
function y(e2) {
  return function() {
    try {
      return e2.apply(e2, arguments);
    } catch (e3) {
      console.error(e3);
    }
  };
}
const _ = "REJECTED", w = "NOT_PENDING";
class v {
  constructor({ createPromise: e2, retryRule: t2 = _ } = {}) {
    this.createPromise = e2, this.status = null, this.promise = null, this.retryRule = t2;
  }
  get needRetry() {
    if (!this.status)
      return true;
    switch (this.retryRule) {
      case _:
        return this.status === p;
      case w:
        return this.status !== l;
    }
  }
  exec() {
    return this.needRetry ? (this.status = l, this.promise = this.createPromise().then((e2) => (this.status = d, Promise.resolve(e2)), (e2) => (this.status = p, Promise.reject(e2))), this.promise) : this.promise;
  }
}
function I(e2) {
  return e2 && "string" == typeof e2 ? JSON.parse(e2) : e2;
}
const S = true, b = "mp-weixin", A = I(define_process_env_UNI_SECURE_NETWORK_CONFIG_default), T = b, C = I('{"address":["127.0.0.1","192.168.137.1","192.168.225.1","192.168.182.1","192.168.171.203"],"servePort":7000,"debugPort":9000,"initialLaunchType":"local","skipFiles":["<node_internals>/**","D:/HBuilder X/HBuilderX.5.07.2026041610-alpha/HBuilderX/plugins/unicloud/**/*.js"]}'), P = I('[{"provider":"aliyun","spaceName":"demo","spaceId":"mp-31c3df77-3659-49cd-b6c0-9261c3d114bb","clientSecret":"JWDYessC6du8QSttewQMgw==","endpoint":"https://api.next.bspapp.com","failoverEndpoint":""}]') || [];
let E = "";
try {
  E = "__UNI__9D1DD87";
} catch (e2) {
}
let L = {};
function R(e2, t2 = {}) {
  var n2, s2;
  return n2 = L, s2 = e2, Object.prototype.hasOwnProperty.call(n2, s2) || (L[e2] = t2), L[e2];
}
const N = ["invoke", "success", "fail", "complete"], D = R("_globalUniCloudInterceptor");
function M(e2, t2) {
  D[e2] || (D[e2] = {}), g(t2) && Object.keys(t2).forEach((n2) => {
    N.indexOf(n2) > -1 && function(e3, t3, n3) {
      let s2 = D[e3][t3];
      s2 || (s2 = D[e3][t3] = []), -1 === s2.indexOf(n3) && m(n3) && s2.push(n3);
    }(e2, n2, t2[n2]);
  });
}
function q(e2, t2) {
  D[e2] || (D[e2] = {}), g(t2) ? Object.keys(t2).forEach((n2) => {
    N.indexOf(n2) > -1 && function(e3, t3, n3) {
      const s2 = D[e3][t3];
      if (!s2)
        return;
      const r2 = s2.indexOf(n3);
      r2 > -1 && s2.splice(r2, 1);
    }(e2, n2, t2[n2]);
  }) : delete D[e2];
}
function F(e2, t2) {
  return e2 && 0 !== e2.length ? e2.reduce((e3, n2) => e3.then(() => n2(t2)), Promise.resolve()) : Promise.resolve();
}
function K(e2, t2) {
  return D[e2] && D[e2][t2] || [];
}
function j(e2) {
  M("callObject", e2);
}
const $ = R("_globalUniCloudListener"), B = "response", W = "needLogin", H = "refreshToken", J = "failover", z = "clientdb", V = "cloudfunction", G = "cloudobject";
function Q(e2) {
  return $[e2] || ($[e2] = []), $[e2];
}
function Y(e2, t2) {
  const n2 = Q(e2);
  n2.includes(t2) || n2.push(t2);
}
function X(e2, t2) {
  const n2 = Q(e2), s2 = n2.indexOf(t2);
  -1 !== s2 && n2.splice(s2, 1);
}
function Z(e2, t2) {
  const n2 = Q(e2);
  for (let e3 = 0; e3 < n2.length; e3++) {
    (0, n2[e3])(t2);
  }
}
let ee, te = false;
function ne() {
  return ee || (ee = new Promise((e2) => {
    te && e2(), function t2() {
      if ("function" == typeof getCurrentPages) {
        const t3 = getCurrentPages();
        t3 && t3[0] && (te = true, e2());
      }
      te || setTimeout(() => {
        t2();
      }, 30);
    }();
  }), ee);
}
function se(e2) {
  const t2 = {};
  for (const n2 in e2) {
    const s2 = e2[n2];
    m(s2) && (t2[n2] = y(s2));
  }
  return t2;
}
class re extends Error {
  constructor(e2) {
    const t2 = e2.message || e2.errMsg || "unknown system error";
    super(t2), this.errMsg = t2, this.code = this.errCode = e2.code || e2.errCode || "SYSTEM_ERROR", this.errSubject = this.subject = e2.subject || e2.errSubject, this.cause = e2.cause, this.requestId = e2.requestId;
  }
  toJson(e2 = 0) {
    if (!(e2 >= 10))
      return e2++, { errCode: this.errCode, errMsg: this.errMsg, errSubject: this.errSubject, cause: this.cause && this.cause.toJson ? this.cause.toJson(e2) : this.cause };
  }
}
var ie = { request: (e2) => index$1.request(e2), uploadFile: (e2) => index$1.uploadFile(e2), setStorageSync: (e2, t2) => index$1.setStorageSync(e2, t2), getStorageSync: (e2) => index$1.getStorageSync(e2), removeStorageSync: (e2) => index$1.removeStorageSync(e2), clearStorageSync: () => index$1.clearStorageSync(), connectSocket: (e2) => index$1.connectSocket(e2) };
function oe(e2) {
  return e2 && oe(e2.__v_raw) || e2;
}
function ae() {
  return { token: ie.getStorageSync("uni_id_token") || ie.getStorageSync("uniIdToken"), tokenExpired: ie.getStorageSync("uni_id_token_expired") };
}
function ce({ token: e2, tokenExpired: t2 } = {}) {
  e2 && ie.setStorageSync("uni_id_token", e2), t2 && ie.setStorageSync("uni_id_token_expired", t2);
}
let ue, he;
function le() {
  return ue || (ue = wx$1.canIUse("getAppBaseInfo") && wx$1.canIUse("getDeviceInfo") ? { ...index$1.getAppBaseInfo(), ...index$1.getDeviceInfo() } : index$1.getSystemInfoSync()), ue;
}
function de() {
  let e2, t2;
  try {
    if (index$1.getLaunchOptionsSync) {
      if (index$1.getLaunchOptionsSync.toString().indexOf("not yet implemented") > -1)
        return;
      const { scene: n2, channel: s2 } = index$1.getLaunchOptionsSync();
      e2 = s2, t2 = n2;
    }
  } catch (e3) {
  }
  return { channel: e2, scene: t2 };
}
let pe = {};
function fe() {
  const e2 = index$1.getLocale && index$1.getLocale() || "en";
  if (he)
    return { ...pe, ...he, locale: e2, LOCALE: e2 };
  const t2 = le(), { deviceId: n2, osName: s2, uniPlatform: r2, appId: i2 } = t2, o2 = ["appId", "appLanguage", "appName", "appVersion", "appVersionCode", "appWgtVersion", "browserName", "browserVersion", "deviceBrand", "deviceId", "deviceModel", "deviceType", "osName", "osVersion", "romName", "romVersion", "ua", "hostName", "hostVersion", "uniPlatform", "uniRuntimeVersion", "uniRuntimeVersionCode", "uniCompilerVersion", "uniCompilerVersionCode"];
  for (const e3 in t2)
    Object.hasOwnProperty.call(t2, e3) && -1 === o2.indexOf(e3) && delete t2[e3];
  return he = { PLATFORM: r2, OS: s2, APPID: i2, DEVICEID: n2, ...de(), ...t2 }, { ...pe, ...he, locale: e2, LOCALE: e2 };
}
var ge = { sign: function(e2, t2) {
  let n2 = "";
  return Object.keys(e2).sort().forEach(function(t3) {
    e2[t3] && (n2 = n2 + "&" + t3 + "=" + e2[t3]);
  }), n2 = n2.slice(1), i(n2, t2).toString();
}, wrappedRequest: function(e2, t2) {
  return new Promise((n2, s2) => {
    t2(Object.assign(e2, { complete(e3) {
      e3 || (e3 = {});
      const t3 = e3.data && e3.data.header && e3.data.header["x-serverless-request-id"] || e3.header && e3.header["request-id"];
      if (!e3.statusCode || e3.statusCode >= 400) {
        const n3 = e3.data && e3.data.error && e3.data.error.code || "SYS_ERR", r3 = e3.data && e3.data.error && e3.data.error.message || e3.errMsg || "request:fail";
        return s2(new re({ code: n3, message: r3, requestId: t3 }));
      }
      const r2 = e3.data;
      if (r2.error)
        return s2(new re({ code: r2.error.code, message: r2.error.message, requestId: t3 }));
      r2.result = r2.data, r2.requestId = t3, delete r2.data, n2(r2);
    } }));
  });
}, toBase64: function(e2) {
  return a.stringify(o.parse(e2));
} };
var me = class {
  constructor(e2) {
    ["spaceId", "clientSecret"].forEach((t2) => {
      if (!Object.prototype.hasOwnProperty.call(e2, t2))
        throw new Error(`${t2} required`);
    }), this.config = Object.assign({}, { endpoint: 0 === e2.spaceId.indexOf("mp-") ? "https://api.next.bspapp.com" : "https://api.bspapp.com" }, e2), this.config.provider = "aliyun", this.config.requestUrl = this.config.endpoint + "/client", this.config.envType = this.config.envType || "public", this.config.accessTokenKey = "access_token_" + this.config.spaceId, this.adapter = ie, this._getAccessTokenPromiseHub = new v({ createPromise: () => this.requestAuth(this.setupRequest({ method: "serverless.auth.user.anonymousAuthorize", params: "{}" }, "auth")).then((e3) => {
      if (!e3.result || !e3.result.accessToken)
        throw new re({ code: "AUTH_FAILED", message: "获取accessToken失败" });
      this.setAccessToken(e3.result.accessToken);
    }), retryRule: w });
  }
  get hasAccessToken() {
    return !!this.accessToken;
  }
  setAccessToken(e2) {
    this.accessToken = e2;
  }
  requestWrapped(e2) {
    return ge.wrappedRequest(e2, this.adapter.request);
  }
  requestAuth(e2) {
    return this.requestWrapped(e2);
  }
  request(e2, t2) {
    return Promise.resolve().then(() => this.hasAccessToken ? t2 ? this.requestWrapped(e2) : this.requestWrapped(e2).catch((t3) => new Promise((e3, n2) => {
      !t3 || "GATEWAY_INVALID_TOKEN" !== t3.code && "InvalidParameter.InvalidToken" !== t3.code ? n2(t3) : e3();
    }).then(() => this.getAccessToken()).then(() => {
      const t4 = this.rebuildRequest(e2);
      return this.request(t4, true);
    })) : this.getAccessToken().then(() => {
      const t3 = this.rebuildRequest(e2);
      return this.request(t3, true);
    }));
  }
  rebuildRequest(e2) {
    const t2 = Object.assign({}, e2);
    return t2.data.token = this.accessToken, t2.header["x-basement-token"] = this.accessToken, t2.header["x-serverless-sign"] = ge.sign(t2.data, this.config.clientSecret), t2;
  }
  setupRequest(e2, t2) {
    const n2 = Object.assign({}, e2, { spaceId: this.config.spaceId, timestamp: Date.now() }), s2 = { "Content-Type": "application/json" };
    return "auth" !== t2 && (n2.token = this.accessToken, s2["x-basement-token"] = this.accessToken), s2["x-serverless-sign"] = ge.sign(n2, this.config.clientSecret), { url: this.config.requestUrl, method: "POST", data: n2, dataType: "json", header: s2 };
  }
  getAccessToken() {
    return this._getAccessTokenPromiseHub.exec();
  }
  async authorize() {
    await this.getAccessToken();
  }
  callFunction(e2) {
    const t2 = { method: "serverless.function.runtime.invoke", params: JSON.stringify({ functionTarget: e2.name, functionArgs: e2.data || {} }) };
    return this.request({ ...this.setupRequest(t2), timeout: e2.timeout });
  }
  getOSSUploadOptionsFromPath(e2) {
    const t2 = { method: "serverless.file.resource.generateProximalSign", params: JSON.stringify(e2) };
    return this.request(this.setupRequest(t2));
  }
  uploadFileToOSS({ url: e2, formData: t2, name: n2, filePath: s2, fileType: r2, onUploadProgress: i2 }) {
    return new Promise((o2, a2) => {
      const c2 = this.adapter.uploadFile({ url: e2, formData: t2, name: n2, filePath: s2, fileType: r2, header: { "X-OSS-server-side-encrpytion": "AES256" }, success(e3) {
        e3 && e3.statusCode < 400 ? o2(e3) : a2(new re({ code: "UPLOAD_FAILED", message: "文件上传失败" }));
      }, fail(e3) {
        a2(new re({ code: e3.code || "UPLOAD_FAILED", message: e3.message || e3.errMsg || "文件上传失败" }));
      } });
      "function" == typeof i2 && c2 && "function" == typeof c2.onProgressUpdate && c2.onProgressUpdate((e3) => {
        i2({ loaded: e3.totalBytesSent, total: e3.totalBytesExpectedToSend });
      });
    });
  }
  reportOSSUpload(e2) {
    const t2 = { method: "serverless.file.resource.report", params: JSON.stringify(e2) };
    return this.request(this.setupRequest(t2));
  }
  async uploadFile({ filePath: e2, cloudPath: t2, fileType: n2 = "image", cloudPathAsRealPath: s2 = false, onUploadProgress: r2, config: i2 }) {
    if ("string" !== f(t2))
      throw new re({ code: "INVALID_PARAM", message: "cloudPath必须为字符串类型" });
    if (!(t2 = t2.trim()))
      throw new re({ code: "INVALID_PARAM", message: "cloudPath不可为空" });
    if (/:\/\//.test(t2))
      throw new re({ code: "INVALID_PARAM", message: "cloudPath不合法" });
    const o2 = i2 && i2.envType || this.config.envType;
    if (s2 && ("/" !== t2[0] && (t2 = "/" + t2), t2.indexOf("\\") > -1))
      throw new re({ code: "INVALID_PARAM", message: "使用cloudPath作为路径时，cloudPath不可包含“\\”" });
    const a2 = (await this.getOSSUploadOptionsFromPath({ env: o2, filename: s2 ? t2.split("/").pop() : t2, fileId: s2 ? t2 : void 0 })).result, c2 = "https://" + a2.cdnDomain + "/" + a2.ossPath, { securityToken: u2, accessKeyId: h2, signature: l2, host: d2, ossPath: p2, id: g2, policy: m2, ossCallbackUrl: y2 } = a2, _2 = { "Cache-Control": "max-age=2592000", "Content-Disposition": "attachment", OSSAccessKeyId: h2, Signature: l2, host: d2, id: g2, key: p2, policy: m2, success_action_status: 200 };
    if (u2 && (_2["x-oss-security-token"] = u2), y2) {
      const e3 = JSON.stringify({ callbackUrl: y2, callbackBody: JSON.stringify({ fileId: g2, spaceId: this.config.spaceId }), callbackBodyType: "application/json" });
      _2.callback = ge.toBase64(e3);
    }
    const w2 = { url: "https://" + a2.host, formData: _2, fileName: "file", name: "file", filePath: e2, fileType: n2 };
    if (await this.uploadFileToOSS(Object.assign({}, w2, { onUploadProgress: r2 })), y2)
      return { success: true, filePath: e2, fileID: c2 };
    if ((await this.reportOSSUpload({ id: g2 })).success)
      return { success: true, filePath: e2, fileID: c2 };
    throw new re({ code: "UPLOAD_FAILED", message: "文件上传失败" });
  }
  getTempFileURL({ fileList: e2 } = {}) {
    return new Promise((t2, n2) => {
      Array.isArray(e2) && 0 !== e2.length || n2(new re({ code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" })), this.getFileInfo({ fileList: e2 }).then((n3) => {
        t2({ fileList: e2.map((e3, t3) => {
          const s2 = n3.fileList[t3];
          return { fileID: e3, tempFileURL: s2 && s2.url || e3 };
        }) });
      });
    });
  }
  async getFileInfo({ fileList: e2 } = {}) {
    if (!Array.isArray(e2) || 0 === e2.length)
      throw new re({ code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" });
    const t2 = { method: "serverless.file.resource.info", params: JSON.stringify({ id: e2.map((e3) => e3.split("?")[0]).join(",") }) };
    return { fileList: (await this.request(this.setupRequest(t2))).result };
  }
};
var ye = { init(e2) {
  const t2 = new me(e2), n2 = { signInAnonymously: function() {
    return t2.authorize();
  }, getLoginState: function() {
    return Promise.resolve(false);
  } };
  return t2.auth = function() {
    return n2;
  }, t2.customAuth = t2.auth, t2;
} };
const _e = "undefined" != typeof location && "http:" === location.protocol ? "http:" : "https:";
var we;
!function(e2) {
  e2.local = "local", e2.none = "none", e2.session = "session";
}(we || (we = {}));
var ve = function() {
}, Ie = n(function(e2, t2) {
  var n2;
  e2.exports = (n2 = r, function(e3) {
    var t3 = n2, s2 = t3.lib, r2 = s2.WordArray, i2 = s2.Hasher, o2 = t3.algo, a2 = [], c2 = [];
    !function() {
      function t4(t5) {
        for (var n4 = e3.sqrt(t5), s4 = 2; s4 <= n4; s4++)
          if (!(t5 % s4))
            return false;
        return true;
      }
      function n3(e4) {
        return 4294967296 * (e4 - (0 | e4)) | 0;
      }
      for (var s3 = 2, r3 = 0; r3 < 64; )
        t4(s3) && (r3 < 8 && (a2[r3] = n3(e3.pow(s3, 0.5))), c2[r3] = n3(e3.pow(s3, 1 / 3)), r3++), s3++;
    }();
    var u2 = [], h2 = o2.SHA256 = i2.extend({ _doReset: function() {
      this._hash = new r2.init(a2.slice(0));
    }, _doProcessBlock: function(e4, t4) {
      for (var n3 = this._hash.words, s3 = n3[0], r3 = n3[1], i3 = n3[2], o3 = n3[3], a3 = n3[4], h3 = n3[5], l2 = n3[6], d2 = n3[7], p2 = 0; p2 < 64; p2++) {
        if (p2 < 16)
          u2[p2] = 0 | e4[t4 + p2];
        else {
          var f2 = u2[p2 - 15], g2 = (f2 << 25 | f2 >>> 7) ^ (f2 << 14 | f2 >>> 18) ^ f2 >>> 3, m2 = u2[p2 - 2], y2 = (m2 << 15 | m2 >>> 17) ^ (m2 << 13 | m2 >>> 19) ^ m2 >>> 10;
          u2[p2] = g2 + u2[p2 - 7] + y2 + u2[p2 - 16];
        }
        var _2 = s3 & r3 ^ s3 & i3 ^ r3 & i3, w2 = (s3 << 30 | s3 >>> 2) ^ (s3 << 19 | s3 >>> 13) ^ (s3 << 10 | s3 >>> 22), v2 = d2 + ((a3 << 26 | a3 >>> 6) ^ (a3 << 21 | a3 >>> 11) ^ (a3 << 7 | a3 >>> 25)) + (a3 & h3 ^ ~a3 & l2) + c2[p2] + u2[p2];
        d2 = l2, l2 = h3, h3 = a3, a3 = o3 + v2 | 0, o3 = i3, i3 = r3, r3 = s3, s3 = v2 + (w2 + _2) | 0;
      }
      n3[0] = n3[0] + s3 | 0, n3[1] = n3[1] + r3 | 0, n3[2] = n3[2] + i3 | 0, n3[3] = n3[3] + o3 | 0, n3[4] = n3[4] + a3 | 0, n3[5] = n3[5] + h3 | 0, n3[6] = n3[6] + l2 | 0, n3[7] = n3[7] + d2 | 0;
    }, _doFinalize: function() {
      var t4 = this._data, n3 = t4.words, s3 = 8 * this._nDataBytes, r3 = 8 * t4.sigBytes;
      return n3[r3 >>> 5] |= 128 << 24 - r3 % 32, n3[14 + (r3 + 64 >>> 9 << 4)] = e3.floor(s3 / 4294967296), n3[15 + (r3 + 64 >>> 9 << 4)] = s3, t4.sigBytes = 4 * n3.length, this._process(), this._hash;
    }, clone: function() {
      var e4 = i2.clone.call(this);
      return e4._hash = this._hash.clone(), e4;
    } });
    t3.SHA256 = i2._createHelper(h2), t3.HmacSHA256 = i2._createHmacHelper(h2);
  }(Math), n2.SHA256);
}), Se = Ie, be = n(function(e2, t2) {
  e2.exports = r.HmacSHA256;
});
const ke = () => {
  let e2;
  if (!Promise) {
    e2 = () => {
    }, e2.promise = {};
    const t3 = () => {
      throw new re({ message: 'Your Node runtime does support ES6 Promises. Set "global.Promise" to your preferred implementation of promises.' });
    };
    return Object.defineProperty(e2.promise, "then", { get: t3 }), Object.defineProperty(e2.promise, "catch", { get: t3 }), e2;
  }
  const t2 = new Promise((t3, n2) => {
    e2 = (e3, s2) => e3 ? n2(e3) : t3(s2);
  });
  return e2.promise = t2, e2;
};
function Ae(e2) {
  return void 0 === e2;
}
function Te(e2) {
  return "[object Null]" === Object.prototype.toString.call(e2);
}
function Ce(e2 = "") {
  return e2.replace(/([\s\S]+)\s+(请前往云开发AI小助手查看问题：.*)/, "$1");
}
function Pe(e2 = 32) {
  const t2 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", n2 = t2.length;
  let s2 = "";
  for (let r2 = 0; r2 < e2; r2++)
    s2 += t2.charAt(Math.floor(Math.random() * n2));
  return s2;
}
var Oe;
function Ee(e2) {
  const t2 = (n2 = e2, "[object Array]" === Object.prototype.toString.call(n2) ? e2 : [e2]);
  var n2;
  for (const e3 of t2) {
    const { isMatch: t3, genAdapter: n3, runtime: s2 } = e3;
    if (t3())
      return { adapter: n3(), runtime: s2 };
  }
}
!function(e2) {
  e2.WEB = "web", e2.WX_MP = "wx_mp";
}(Oe || (Oe = {}));
const xe = { adapter: null, runtime: void 0 }, Le = ["anonymousUuidKey"];
class Re extends ve {
  constructor() {
    super(), xe.adapter.root.tcbObject || (xe.adapter.root.tcbObject = {});
  }
  setItem(e2, t2) {
    xe.adapter.root.tcbObject[e2] = t2;
  }
  getItem(e2) {
    return xe.adapter.root.tcbObject[e2];
  }
  removeItem(e2) {
    delete xe.adapter.root.tcbObject[e2];
  }
  clear() {
    delete xe.adapter.root.tcbObject;
  }
}
function Ue(e2, t2) {
  switch (e2) {
    case "local":
      return t2.localStorage || new Re();
    case "none":
      return new Re();
    default:
      return t2.sessionStorage || new Re();
  }
}
class Ne {
  constructor(e2) {
    if (!this._storage) {
      this._persistence = xe.adapter.primaryStorage || e2.persistence, this._storage = Ue(this._persistence, xe.adapter);
      const t2 = `access_token_${e2.env}`, n2 = `access_token_expire_${e2.env}`, s2 = `refresh_token_${e2.env}`, r2 = `anonymous_uuid_${e2.env}`, i2 = `login_type_${e2.env}`, o2 = "device_id", a2 = `token_type_${e2.env}`, c2 = `user_info_${e2.env}`;
      this.keys = { accessTokenKey: t2, accessTokenExpireKey: n2, refreshTokenKey: s2, anonymousUuidKey: r2, loginTypeKey: i2, userInfoKey: c2, deviceIdKey: o2, tokenTypeKey: a2 };
    }
  }
  updatePersistence(e2) {
    if (e2 === this._persistence)
      return;
    const t2 = "local" === this._persistence;
    this._persistence = e2;
    const n2 = Ue(e2, xe.adapter);
    for (const e3 in this.keys) {
      const s2 = this.keys[e3];
      if (t2 && Le.includes(e3))
        continue;
      const r2 = this._storage.getItem(s2);
      Ae(r2) || Te(r2) || (n2.setItem(s2, r2), this._storage.removeItem(s2));
    }
    this._storage = n2;
  }
  setStore(e2, t2, n2) {
    if (!this._storage)
      return;
    const s2 = { version: n2 || "localCachev1", content: t2 }, r2 = JSON.stringify(s2);
    try {
      this._storage.setItem(e2, r2);
    } catch (e3) {
      throw e3;
    }
  }
  getStore(e2, t2) {
    try {
      if (!this._storage)
        return;
    } catch (e3) {
      return "";
    }
    t2 = t2 || "localCachev1";
    const n2 = this._storage.getItem(e2);
    if (!n2)
      return "";
    if (n2.indexOf(t2) >= 0) {
      return JSON.parse(n2).content;
    }
    return "";
  }
  removeStore(e2) {
    this._storage.removeItem(e2);
  }
}
const De = {}, Me = {};
function qe(e2) {
  return De[e2];
}
class Fe {
  constructor(e2, t2) {
    this.data = t2 || null, this.name = e2;
  }
}
class Ke extends Fe {
  constructor(e2, t2) {
    super("error", { error: e2, data: t2 }), this.error = e2;
  }
}
const je = new class {
  constructor() {
    this._listeners = {};
  }
  on(e2, t2) {
    return function(e3, t3, n2) {
      n2[e3] = n2[e3] || [], n2[e3].push(t3);
    }(e2, t2, this._listeners), this;
  }
  off(e2, t2) {
    return function(e3, t3, n2) {
      if (n2 && n2[e3]) {
        const s2 = n2[e3].indexOf(t3);
        -1 !== s2 && n2[e3].splice(s2, 1);
      }
    }(e2, t2, this._listeners), this;
  }
  fire(e2, t2) {
    if (e2 instanceof Ke)
      return console.error(e2.error), this;
    const n2 = "string" == typeof e2 ? new Fe(e2, t2 || {}) : e2;
    const s2 = n2.name;
    if (this._listens(s2)) {
      n2.target = this;
      const e3 = this._listeners[s2] ? [...this._listeners[s2]] : [];
      for (const t3 of e3)
        t3.call(this, n2);
    }
    return this;
  }
  _listens(e2) {
    return this._listeners[e2] && this._listeners[e2].length > 0;
  }
}();
function $e(e2, t2) {
  je.on(e2, t2);
}
function Be(e2, t2 = {}) {
  je.fire(e2, t2);
}
function We(e2, t2) {
  je.off(e2, t2);
}
const He = "loginStateChanged", Je = "loginStateExpire", ze = "loginTypeChanged", Ve = "anonymousConverted", Ge = "refreshAccessToken";
var Qe;
!function(e2) {
  e2.ANONYMOUS = "ANONYMOUS", e2.WECHAT = "WECHAT", e2.WECHAT_PUBLIC = "WECHAT-PUBLIC", e2.WECHAT_OPEN = "WECHAT-OPEN", e2.CUSTOM = "CUSTOM", e2.EMAIL = "EMAIL", e2.USERNAME = "USERNAME", e2.NULL = "NULL";
}(Qe || (Qe = {}));
class Ye {
  constructor() {
    this._fnPromiseMap = /* @__PURE__ */ new Map();
  }
  async run(e2, t2) {
    let n2 = this._fnPromiseMap.get(e2);
    return n2 || (n2 = new Promise(async (n3, s2) => {
      try {
        await this._runIdlePromise();
        const s3 = t2();
        n3(await s3);
      } catch (e3) {
        s2(e3);
      } finally {
        this._fnPromiseMap.delete(e2);
      }
    }), this._fnPromiseMap.set(e2, n2)), n2;
  }
  _runIdlePromise() {
    return Promise.resolve();
  }
}
class Xe {
  constructor(e2) {
    this._singlePromise = new Ye(), this._cache = qe(e2.env), this._baseURL = `https://${e2.env}.ap-shanghai.tcb-api.tencentcloudapi.com`, this._reqClass = new xe.adapter.reqClass({ timeout: e2.timeout, timeoutMsg: `请求在${e2.timeout / 1e3}s内未完成，已中断`, restrictedMethods: ["post"] });
  }
  _getDeviceId() {
    if (this._deviceID)
      return this._deviceID;
    const { deviceIdKey: e2 } = this._cache.keys;
    let t2 = this._cache.getStore(e2);
    return "string" == typeof t2 && t2.length >= 16 && t2.length <= 48 || (t2 = Pe(), this._cache.setStore(e2, t2)), this._deviceID = t2, t2;
  }
  async _request(e2, t2, n2 = {}) {
    const s2 = { "x-request-id": Pe(), "x-device-id": this._getDeviceId() };
    if (n2.withAccessToken) {
      const { tokenTypeKey: e3 } = this._cache.keys, t3 = await this.getAccessToken(), n3 = this._cache.getStore(e3);
      s2.authorization = `${n3} ${t3}`;
    }
    return this._reqClass["get" === n2.method ? "get" : "post"]({ url: `${this._baseURL}${e2}`, data: t2, headers: s2 });
  }
  async _fetchAccessToken() {
    const { loginTypeKey: e2, accessTokenKey: t2, accessTokenExpireKey: n2, tokenTypeKey: s2 } = this._cache.keys, r2 = this._cache.getStore(e2);
    if (r2 && r2 !== Qe.ANONYMOUS)
      throw new re({ code: "INVALID_OPERATION", message: "非匿名登录不支持刷新 access token" });
    const i2 = await this._singlePromise.run("fetchAccessToken", async () => (await this._request("/auth/v1/signin/anonymously", {}, { method: "post" })).data), { access_token: o2, expires_in: a2, token_type: c2 } = i2;
    return this._cache.setStore(s2, c2), this._cache.setStore(t2, o2), this._cache.setStore(n2, Date.now() + 1e3 * a2), o2;
  }
  isAccessTokenExpired(e2, t2) {
    let n2 = true;
    return e2 && t2 && (n2 = t2 < Date.now()), n2;
  }
  async getAccessToken() {
    const { accessTokenKey: e2, accessTokenExpireKey: t2 } = this._cache.keys, n2 = this._cache.getStore(e2), s2 = this._cache.getStore(t2);
    return this.isAccessTokenExpired(n2, s2) ? this._fetchAccessToken() : n2;
  }
  async refreshAccessToken() {
    const { accessTokenKey: e2, accessTokenExpireKey: t2, loginTypeKey: n2 } = this._cache.keys;
    return this._cache.removeStore(e2), this._cache.removeStore(t2), this._cache.setStore(n2, Qe.ANONYMOUS), this.getAccessToken();
  }
  async getUserInfo() {
    return this._singlePromise.run("getUserInfo", async () => (await this._request("/auth/v1/user/me", {}, { withAccessToken: true, method: "get" })).data);
  }
}
const Ze = ["auth.getJwt", "auth.logout", "auth.signInWithTicket", "auth.signInAnonymously", "auth.signIn", "auth.fetchAccessTokenWithRefreshToken", "auth.signUpWithEmailAndPassword", "auth.activateEndUserMail", "auth.sendPasswordResetEmail", "auth.resetPasswordWithToken", "auth.isUsernameRegistered"], et = { "X-SDK-Version": "1.3.5" };
function tt$1(e2, t2, n2) {
  const s2 = e2[t2];
  e2[t2] = function(t3) {
    const r2 = {}, i2 = {};
    n2.forEach((n3) => {
      const { data: s3, headers: o3 } = n3.call(e2, t3);
      Object.assign(r2, s3), Object.assign(i2, o3);
    });
    const o2 = t3.data;
    return o2 && (() => {
      var e3;
      if (e3 = o2, "[object FormData]" !== Object.prototype.toString.call(e3))
        t3.data = { ...o2, ...r2 };
      else
        for (const e4 in r2)
          o2.append(e4, r2[e4]);
    })(), t3.headers = { ...t3.headers || {}, ...i2 }, s2.call(e2, t3);
  };
}
function nt() {
  const e2 = Math.random().toString(16).slice(2);
  return { data: { seqId: e2 }, headers: { ...et, "x-seqid": e2 } };
}
class st {
  constructor(e2 = {}) {
    var t2;
    this.config = e2, this._reqClass = new xe.adapter.reqClass({ timeout: this.config.timeout, timeoutMsg: `请求在${this.config.timeout / 1e3}s内未完成，已中断`, restrictedMethods: ["post"] }), this._cache = qe(this.config.env), this._localCache = (t2 = this.config.env, Me[t2]), this.oauth = new Xe(this.config), tt$1(this._reqClass, "post", [nt]), tt$1(this._reqClass, "upload", [nt]), tt$1(this._reqClass, "download", [nt]);
  }
  async post(e2) {
    return await this._reqClass.post(e2);
  }
  async upload(e2) {
    return await this._reqClass.upload(e2);
  }
  async download(e2) {
    return await this._reqClass.download(e2);
  }
  async refreshAccessToken() {
    let e2, t2;
    this._refreshAccessTokenPromise || (this._refreshAccessTokenPromise = this._refreshAccessToken());
    try {
      e2 = await this._refreshAccessTokenPromise;
    } catch (e3) {
      t2 = e3;
    }
    if (this._refreshAccessTokenPromise = null, this._shouldRefreshAccessTokenHook = null, t2)
      throw t2;
    return e2;
  }
  async _refreshAccessToken() {
    const { accessTokenKey: e2, accessTokenExpireKey: t2, refreshTokenKey: n2, loginTypeKey: s2, anonymousUuidKey: r2 } = this._cache.keys;
    this._cache.removeStore(e2), this._cache.removeStore(t2);
    let i2 = this._cache.getStore(n2);
    if (!i2)
      throw new re({ message: "未登录CloudBase" });
    const o2 = { refresh_token: i2 }, a2 = await this.request("auth.fetchAccessTokenWithRefreshToken", o2);
    if (a2.data.code) {
      const { code: e3 } = a2.data;
      if ("SIGN_PARAM_INVALID" === e3 || "REFRESH_TOKEN_EXPIRED" === e3 || "INVALID_REFRESH_TOKEN" === e3) {
        if (this._cache.getStore(s2) === Qe.ANONYMOUS && "INVALID_REFRESH_TOKEN" === e3) {
          const e4 = this._cache.getStore(r2), t3 = this._cache.getStore(n2), s3 = await this.send("auth.signInAnonymously", { anonymous_uuid: e4, refresh_token: t3 });
          return this.setRefreshToken(s3.refresh_token), this._refreshAccessToken();
        }
        Be(Je), this._cache.removeStore(n2);
      }
      throw new re({ code: a2.data.code, message: `刷新access token失败：${a2.data.code}` });
    }
    if (a2.data.access_token)
      return Be(Ge), this._cache.setStore(e2, a2.data.access_token), this._cache.setStore(t2, a2.data.access_token_expire + Date.now()), { accessToken: a2.data.access_token, accessTokenExpire: a2.data.access_token_expire };
    a2.data.refresh_token && (this._cache.removeStore(n2), this._cache.setStore(n2, a2.data.refresh_token), this._refreshAccessToken());
  }
  async getAccessToken() {
    const { accessTokenKey: e2, accessTokenExpireKey: t2, refreshTokenKey: n2 } = this._cache.keys;
    if (!this._cache.getStore(n2))
      throw new re({ message: "refresh token不存在，登录状态异常" });
    let s2 = this._cache.getStore(e2), r2 = this._cache.getStore(t2), i2 = true;
    return this._shouldRefreshAccessTokenHook && !await this._shouldRefreshAccessTokenHook(s2, r2) && (i2 = false), (!s2 || !r2 || r2 < Date.now()) && i2 ? this.refreshAccessToken() : { accessToken: s2, accessTokenExpire: r2 };
  }
  async request(e2, t2, n2) {
    const s2 = `x-tcb-trace_${this.config.env}`;
    let r2 = "application/x-www-form-urlencoded";
    const i2 = { action: e2, env: this.config.env, dataVersion: "2019-08-16", ...t2 };
    let o2;
    if (-1 === Ze.indexOf(e2) && (this._cache.keys, i2.access_token = await this.oauth.getAccessToken()), "storage.uploadFile" === e2) {
      o2 = new FormData();
      for (let e3 in o2)
        o2.hasOwnProperty(e3) && void 0 !== o2[e3] && o2.append(e3, i2[e3]);
      r2 = "multipart/form-data";
    } else {
      r2 = "application/json", o2 = {};
      for (let e3 in i2)
        void 0 !== i2[e3] && (o2[e3] = i2[e3]);
    }
    let a2 = { headers: { "content-type": r2 } };
    n2 && n2.timeout && (a2.timeout = n2.timeout), n2 && n2.onUploadProgress && (a2.onUploadProgress = n2.onUploadProgress);
    const c2 = this._localCache.getStore(s2);
    c2 && (a2.headers["X-TCB-Trace"] = c2);
    const { parse: u2, inQuery: h2, search: l2 } = t2;
    let d2 = { env: this.config.env };
    u2 && (d2.parse = true), h2 && (d2 = { ...h2, ...d2 });
    let p2 = function(e3, t3, n3 = {}) {
      const s3 = /\?/.test(t3);
      let r3 = "";
      for (let e4 in n3)
        "" === r3 ? !s3 && (t3 += "?") : r3 += "&", r3 += `${e4}=${encodeURIComponent(n3[e4])}`;
      return /^http(s)?\:\/\//.test(t3 += r3) ? t3 : `${e3}${t3}`;
    }(_e, "//tcb-api.tencentcloudapi.com/web", d2);
    l2 && (p2 += l2);
    const f2 = await this.post({ url: p2, data: o2, ...a2 }), g2 = f2.header && f2.header["x-tcb-trace"];
    if (g2 && this._localCache.setStore(s2, g2), 200 !== Number(f2.status) && 200 !== Number(f2.statusCode) || !f2.data)
      throw new re({ code: "NETWORK_ERROR", message: "network request error" });
    return f2;
  }
  async send(e2, t2 = {}, n2 = {}) {
    const s2 = await this.request(e2, t2, { ...n2, onUploadProgress: t2.onUploadProgress });
    if (("ACCESS_TOKEN_DISABLED" === s2.data.code || "ACCESS_TOKEN_EXPIRED" === s2.data.code) && -1 === Ze.indexOf(e2)) {
      await this.oauth.refreshAccessToken();
      const s3 = await this.request(e2, t2, { ...n2, onUploadProgress: t2.onUploadProgress });
      if (s3.data.code)
        throw new re({ code: s3.data.code, message: Ce(s3.data.message) });
      return s3.data;
    }
    if (s2.data.code)
      throw new re({ code: s2.data.code, message: Ce(s2.data.message) });
    return s2.data;
  }
  setRefreshToken(e2) {
    const { accessTokenKey: t2, accessTokenExpireKey: n2, refreshTokenKey: s2 } = this._cache.keys;
    this._cache.removeStore(t2), this._cache.removeStore(n2), this._cache.setStore(s2, e2);
  }
}
const rt = {};
function it(e2) {
  return rt[e2];
}
class ot {
  constructor(e2) {
    this.config = e2, this._cache = qe(e2.env), this._request = it(e2.env);
  }
  setRefreshToken(e2) {
    const { accessTokenKey: t2, accessTokenExpireKey: n2, refreshTokenKey: s2 } = this._cache.keys;
    this._cache.removeStore(t2), this._cache.removeStore(n2), this._cache.setStore(s2, e2);
  }
  setAccessToken(e2, t2) {
    const { accessTokenKey: n2, accessTokenExpireKey: s2 } = this._cache.keys;
    this._cache.setStore(n2, e2), this._cache.setStore(s2, t2);
  }
  async refreshUserInfo() {
    const { data: e2 } = await this._request.send("auth.getUserInfo", {});
    return this.setLocalUserInfo(e2), e2;
  }
  setLocalUserInfo(e2) {
    const { userInfoKey: t2 } = this._cache.keys;
    this._cache.setStore(t2, e2);
  }
}
class at {
  constructor(e2) {
    if (!e2)
      throw new re({ code: "PARAM_ERROR", message: "envId is not defined" });
    this._envId = e2, this._cache = qe(this._envId), this._request = it(this._envId), this.setUserInfo();
  }
  linkWithTicket(e2) {
    if ("string" != typeof e2)
      throw new re({ code: "PARAM_ERROR", message: "ticket must be string" });
    return this._request.send("auth.linkWithTicket", { ticket: e2 });
  }
  linkWithRedirect(e2) {
    e2.signInWithRedirect();
  }
  updatePassword(e2, t2) {
    return this._request.send("auth.updatePassword", { oldPassword: t2, newPassword: e2 });
  }
  updateEmail(e2) {
    return this._request.send("auth.updateEmail", { newEmail: e2 });
  }
  updateUsername(e2) {
    if ("string" != typeof e2)
      throw new re({ code: "PARAM_ERROR", message: "username must be a string" });
    return this._request.send("auth.updateUsername", { username: e2 });
  }
  async getLinkedUidList() {
    const { data: e2 } = await this._request.send("auth.getLinkedUidList", {});
    let t2 = false;
    const { users: n2 } = e2;
    return n2.forEach((e3) => {
      e3.wxOpenId && e3.wxPublicId && (t2 = true);
    }), { users: n2, hasPrimaryUid: t2 };
  }
  setPrimaryUid(e2) {
    return this._request.send("auth.setPrimaryUid", { uid: e2 });
  }
  unlink(e2) {
    return this._request.send("auth.unlink", { platform: e2 });
  }
  async update(e2) {
    const { nickName: t2, gender: n2, avatarUrl: s2, province: r2, country: i2, city: o2 } = e2, { data: a2 } = await this._request.send("auth.updateUserInfo", { nickName: t2, gender: n2, avatarUrl: s2, province: r2, country: i2, city: o2 });
    this.setLocalUserInfo(a2);
  }
  async refresh() {
    const e2 = await this._request.oauth.getUserInfo();
    return this.setLocalUserInfo(e2), e2;
  }
  setUserInfo() {
    const { userInfoKey: e2 } = this._cache.keys, t2 = this._cache.getStore(e2);
    ["uid", "loginType", "openid", "wxOpenId", "wxPublicId", "unionId", "qqMiniOpenId", "email", "hasPassword", "customUserId", "nickName", "gender", "avatarUrl"].forEach((e3) => {
      this[e3] = t2[e3];
    }), this.location = { country: t2.country, province: t2.province, city: t2.city };
  }
  setLocalUserInfo(e2) {
    const { userInfoKey: t2 } = this._cache.keys;
    this._cache.setStore(t2, e2), this.setUserInfo();
  }
}
class ct {
  constructor(e2) {
    if (!e2)
      throw new re({ code: "PARAM_ERROR", message: "envId is not defined" });
    this._cache = qe(e2);
    const { refreshTokenKey: t2, accessTokenKey: n2, accessTokenExpireKey: s2 } = this._cache.keys, r2 = this._cache.getStore(t2), i2 = this._cache.getStore(n2), o2 = this._cache.getStore(s2);
    this.credential = { refreshToken: r2, accessToken: i2, accessTokenExpire: o2 }, this.user = new at(e2);
  }
  get isAnonymousAuth() {
    return this.loginType === Qe.ANONYMOUS;
  }
  get isCustomAuth() {
    return this.loginType === Qe.CUSTOM;
  }
  get isWeixinAuth() {
    return this.loginType === Qe.WECHAT || this.loginType === Qe.WECHAT_OPEN || this.loginType === Qe.WECHAT_PUBLIC;
  }
  get loginType() {
    return this._cache.getStore(this._cache.keys.loginTypeKey);
  }
}
class ut extends ot {
  async signIn() {
    this._cache.updatePersistence("local"), await this._request.oauth.getAccessToken(), Be(He), Be(ze, { env: this.config.env, loginType: Qe.ANONYMOUS, persistence: "local" });
    const e2 = new ct(this.config.env);
    return await e2.user.refresh(), e2;
  }
  async linkAndRetrieveDataWithTicket(e2) {
    const { anonymousUuidKey: t2, refreshTokenKey: n2 } = this._cache.keys, s2 = this._cache.getStore(t2), r2 = this._cache.getStore(n2), i2 = await this._request.send("auth.linkAndRetrieveDataWithTicket", { anonymous_uuid: s2, refresh_token: r2, ticket: e2 });
    if (i2.refresh_token)
      return this._clearAnonymousUUID(), this.setRefreshToken(i2.refresh_token), await this._request.refreshAccessToken(), Be(Ve, { env: this.config.env }), Be(ze, { loginType: Qe.CUSTOM, persistence: "local" }), { credential: { refreshToken: i2.refresh_token } };
    throw new re({ message: "匿名转化失败" });
  }
  _setAnonymousUUID(e2) {
    const { anonymousUuidKey: t2, loginTypeKey: n2 } = this._cache.keys;
    this._cache.removeStore(t2), this._cache.setStore(t2, e2), this._cache.setStore(n2, Qe.ANONYMOUS);
  }
  _clearAnonymousUUID() {
    this._cache.removeStore(this._cache.keys.anonymousUuidKey);
  }
}
class ht extends ot {
  async signIn(e2) {
    if ("string" != typeof e2)
      throw new re({ code: "PARAM_ERROR", message: "ticket must be a string" });
    const { refreshTokenKey: t2 } = this._cache.keys, n2 = await this._request.send("auth.signInWithTicket", { ticket: e2, refresh_token: this._cache.getStore(t2) || "" });
    if (n2.refresh_token)
      return this.setRefreshToken(n2.refresh_token), await this._request.refreshAccessToken(), Be(He), Be(ze, { env: this.config.env, loginType: Qe.CUSTOM, persistence: this.config.persistence }), await this.refreshUserInfo(), new ct(this.config.env);
    throw new re({ message: "自定义登录失败" });
  }
}
class lt extends ot {
  async signIn(e2, t2) {
    if ("string" != typeof e2)
      throw new re({ code: "PARAM_ERROR", message: "email must be a string" });
    const { refreshTokenKey: n2 } = this._cache.keys, s2 = await this._request.send("auth.signIn", { loginType: "EMAIL", email: e2, password: t2, refresh_token: this._cache.getStore(n2) || "" }), { refresh_token: r2, access_token: i2, access_token_expire: o2 } = s2;
    if (r2)
      return this.setRefreshToken(r2), i2 && o2 ? this.setAccessToken(i2, o2) : await this._request.refreshAccessToken(), await this.refreshUserInfo(), Be(He), Be(ze, { env: this.config.env, loginType: Qe.EMAIL, persistence: this.config.persistence }), new ct(this.config.env);
    throw s2.code ? new re({ code: s2.code, message: `邮箱登录失败: ${s2.message}` }) : new re({ message: "邮箱登录失败" });
  }
  async activate(e2) {
    return this._request.send("auth.activateEndUserMail", { token: e2 });
  }
  async resetPasswordWithToken(e2, t2) {
    return this._request.send("auth.resetPasswordWithToken", { token: e2, newPassword: t2 });
  }
}
class dt extends ot {
  async signIn(e2, t2) {
    if ("string" != typeof e2)
      throw new re({ code: "PARAM_ERROR", message: "username must be a string" });
    "string" != typeof t2 && (t2 = "", console.warn("password is empty"));
    const { refreshTokenKey: n2 } = this._cache.keys, s2 = await this._request.send("auth.signIn", { loginType: Qe.USERNAME, username: e2, password: t2, refresh_token: this._cache.getStore(n2) || "" }), { refresh_token: r2, access_token_expire: i2, access_token: o2 } = s2;
    if (r2)
      return this.setRefreshToken(r2), o2 && i2 ? this.setAccessToken(o2, i2) : await this._request.refreshAccessToken(), await this.refreshUserInfo(), Be(He), Be(ze, { env: this.config.env, loginType: Qe.USERNAME, persistence: this.config.persistence }), new ct(this.config.env);
    throw s2.code ? new re({ code: s2.code, message: `用户名密码登录失败: ${s2.message}` }) : new re({ message: "用户名密码登录失败" });
  }
}
class pt {
  constructor(e2) {
    this.config = e2, this._cache = qe(e2.env), this._request = it(e2.env), this._onAnonymousConverted = this._onAnonymousConverted.bind(this), this._onLoginTypeChanged = this._onLoginTypeChanged.bind(this), $e(ze, this._onLoginTypeChanged);
  }
  get currentUser() {
    const e2 = this.hasLoginState();
    return e2 && e2.user || null;
  }
  get loginType() {
    return this._cache.getStore(this._cache.keys.loginTypeKey);
  }
  anonymousAuthProvider() {
    return new ut(this.config);
  }
  customAuthProvider() {
    return new ht(this.config);
  }
  emailAuthProvider() {
    return new lt(this.config);
  }
  usernameAuthProvider() {
    return new dt(this.config);
  }
  async signInAnonymously() {
    return new ut(this.config).signIn();
  }
  async signInWithEmailAndPassword(e2, t2) {
    return new lt(this.config).signIn(e2, t2);
  }
  signInWithUsernameAndPassword(e2, t2) {
    return new dt(this.config).signIn(e2, t2);
  }
  async linkAndRetrieveDataWithTicket(e2) {
    this._anonymousAuthProvider || (this._anonymousAuthProvider = new ut(this.config)), $e(Ve, this._onAnonymousConverted);
    return await this._anonymousAuthProvider.linkAndRetrieveDataWithTicket(e2);
  }
  async signOut() {
    if (this.loginType === Qe.ANONYMOUS)
      throw new re({ message: "匿名用户不支持登出操作" });
    const { refreshTokenKey: e2, accessTokenKey: t2, accessTokenExpireKey: n2 } = this._cache.keys, s2 = this._cache.getStore(e2);
    if (!s2)
      return;
    const r2 = await this._request.send("auth.logout", { refresh_token: s2 });
    return this._cache.removeStore(e2), this._cache.removeStore(t2), this._cache.removeStore(n2), Be(He), Be(ze, { env: this.config.env, loginType: Qe.NULL, persistence: this.config.persistence }), r2;
  }
  async signUpWithEmailAndPassword(e2, t2) {
    return this._request.send("auth.signUpWithEmailAndPassword", { email: e2, password: t2 });
  }
  async sendPasswordResetEmail(e2) {
    return this._request.send("auth.sendPasswordResetEmail", { email: e2 });
  }
  onLoginStateChanged(e2) {
    $e(He, () => {
      const t3 = this.hasLoginState();
      e2.call(this, t3);
    });
    const t2 = this.hasLoginState();
    e2.call(this, t2);
  }
  onLoginStateExpired(e2) {
    $e(Je, e2.bind(this));
  }
  onAccessTokenRefreshed(e2) {
    $e(Ge, e2.bind(this));
  }
  onAnonymousConverted(e2) {
    $e(Ve, e2.bind(this));
  }
  onLoginTypeChanged(e2) {
    $e(ze, () => {
      const t2 = this.hasLoginState();
      e2.call(this, t2);
    });
  }
  async getAccessToken() {
    return { accessToken: (await this._request.getAccessToken()).accessToken, env: this.config.env };
  }
  hasLoginState() {
    const { accessTokenKey: e2, accessTokenExpireKey: t2 } = this._cache.keys, n2 = this._cache.getStore(e2), s2 = this._cache.getStore(t2);
    return this._request.oauth.isAccessTokenExpired(n2, s2) ? null : new ct(this.config.env);
  }
  async isUsernameRegistered(e2) {
    if ("string" != typeof e2)
      throw new re({ code: "PARAM_ERROR", message: "username must be a string" });
    const { data: t2 } = await this._request.send("auth.isUsernameRegistered", { username: e2 });
    return t2 && t2.isRegistered;
  }
  getLoginState() {
    return Promise.resolve(this.hasLoginState());
  }
  async signInWithTicket(e2) {
    return new ht(this.config).signIn(e2);
  }
  shouldRefreshAccessToken(e2) {
    this._request._shouldRefreshAccessTokenHook = e2.bind(this);
  }
  getUserInfo() {
    return this._request.send("auth.getUserInfo", {}).then((e2) => e2.code ? e2 : { ...e2.data, requestId: e2.seqId });
  }
  getAuthHeader() {
    const { refreshTokenKey: e2, accessTokenKey: t2 } = this._cache.keys, n2 = this._cache.getStore(e2);
    return { "x-cloudbase-credentials": this._cache.getStore(t2) + "/@@/" + n2 };
  }
  _onAnonymousConverted(e2) {
    const { env: t2 } = e2.data;
    t2 === this.config.env && this._cache.updatePersistence(this.config.persistence);
  }
  _onLoginTypeChanged(e2) {
    const { loginType: t2, persistence: n2, env: s2 } = e2.data;
    s2 === this.config.env && (this._cache.updatePersistence(n2), this._cache.setStore(this._cache.keys.loginTypeKey, t2));
  }
}
const ft = function(e2, t2) {
  t2 = t2 || ke();
  const n2 = it(this.config.env), { cloudPath: s2, filePath: r2, onUploadProgress: i2, fileType: o2 = "image" } = e2;
  return n2.send("storage.getUploadMetadata", { path: s2 }).then((e3) => {
    const { data: { url: a2, authorization: c2, token: u2, fileId: h2, cosFileId: l2 }, requestId: d2 } = e3, p2 = { key: s2, signature: c2, "x-cos-meta-fileid": l2, success_action_status: "201", "x-cos-security-token": u2 };
    n2.upload({ url: a2, data: p2, file: r2, name: s2, fileType: o2, onUploadProgress: i2 }).then((e4) => {
      201 === e4.statusCode ? t2(null, { fileID: h2, requestId: d2 }) : t2(new re({ code: "STORAGE_REQUEST_FAIL", message: `STORAGE_REQUEST_FAIL: ${e4.data}` }));
    }).catch((e4) => {
      t2(e4);
    });
  }).catch((e3) => {
    t2(e3);
  }), t2.promise;
}, gt = function(e2, t2) {
  t2 = t2 || ke();
  const n2 = it(this.config.env), { cloudPath: s2 } = e2;
  return n2.send("storage.getUploadMetadata", { path: s2 }).then((e3) => {
    t2(null, e3);
  }).catch((e3) => {
    t2(e3);
  }), t2.promise;
}, mt = function({ fileList: e2 }, t2) {
  if (t2 = t2 || ke(), !e2 || !Array.isArray(e2))
    return { code: "INVALID_PARAM", message: "fileList必须是非空的数组" };
  for (let t3 of e2)
    if (!t3 || "string" != typeof t3)
      return { code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" };
  const n2 = { fileid_list: e2 };
  return it(this.config.env).send("storage.batchDeleteFile", n2).then((e3) => {
    e3.code ? t2(null, e3) : t2(null, { fileList: e3.data.delete_list, requestId: e3.requestId });
  }).catch((e3) => {
    t2(e3);
  }), t2.promise;
}, yt = function({ fileList: e2 }, t2) {
  t2 = t2 || ke(), e2 && Array.isArray(e2) || t2(null, { code: "INVALID_PARAM", message: "fileList必须是非空的数组" });
  let n2 = [];
  for (let s3 of e2)
    "object" == typeof s3 ? (s3.hasOwnProperty("fileID") && s3.hasOwnProperty("maxAge") || t2(null, { code: "INVALID_PARAM", message: "fileList的元素必须是包含fileID和maxAge的对象" }), n2.push({ fileid: s3.fileID, max_age: s3.maxAge })) : "string" == typeof s3 ? n2.push({ fileid: s3 }) : t2(null, { code: "INVALID_PARAM", message: "fileList的元素必须是字符串" });
  const s2 = { file_list: n2 };
  return it(this.config.env).send("storage.batchGetDownloadUrl", s2).then((e3) => {
    e3.code ? t2(null, e3) : t2(null, { fileList: e3.data.download_list, requestId: e3.requestId });
  }).catch((e3) => {
    t2(e3);
  }), t2.promise;
}, _t = async function({ fileID: e2 }, t2) {
  const n2 = (await yt.call(this, { fileList: [{ fileID: e2, maxAge: 600 }] })).fileList[0];
  if ("SUCCESS" !== n2.code)
    return t2 ? t2(n2) : new Promise((e3) => {
      e3(n2);
    });
  const s2 = it(this.config.env);
  let r2 = n2.download_url;
  if (r2 = encodeURI(r2), !t2)
    return s2.download({ url: r2 });
  t2(await s2.download({ url: r2 }));
}, wt = function({ name: e2, data: t2, query: n2, parse: s2, search: r2, timeout: i2 }, o2) {
  const a2 = o2 || ke();
  let c2;
  try {
    c2 = t2 ? JSON.stringify(t2) : "";
  } catch (e3) {
    return Promise.reject(e3);
  }
  if (!e2)
    return Promise.reject(new re({ code: "PARAM_ERROR", message: "函数名不能为空" }));
  const u2 = { inQuery: n2, parse: s2, search: r2, function_name: e2, request_data: c2 };
  return it(this.config.env).send("functions.invokeFunction", u2, { timeout: i2 }).then((e3) => {
    if (e3.code)
      a2(null, e3);
    else {
      let t3 = e3.data.response_data;
      if (s2)
        a2(null, { result: t3, requestId: e3.requestId });
      else
        try {
          t3 = JSON.parse(e3.data.response_data), a2(null, { result: t3, requestId: e3.requestId });
        } catch (e4) {
          a2(new re({ message: "response data must be json" }));
        }
    }
    return a2.promise;
  }).catch((e3) => {
    a2(e3);
  }), a2.promise;
}, vt = { timeout: 15e3, persistence: "session" }, It = {};
class St {
  constructor(e2) {
    this.config = e2 || this.config, this.authObj = void 0;
  }
  init(e2) {
    switch (xe.adapter || (this.requestClient = new xe.adapter.reqClass({ timeout: e2.timeout || 5e3, timeoutMsg: `请求在${(e2.timeout || 5e3) / 1e3}s内未完成，已中断` })), this.config = { ...vt, ...e2 }, true) {
      case this.config.timeout > 6e5:
        console.warn("timeout大于可配置上限[10分钟]，已重置为上限数值"), this.config.timeout = 6e5;
        break;
      case this.config.timeout < 100:
        console.warn("timeout小于可配置下限[100ms]，已重置为下限数值"), this.config.timeout = 100;
    }
    return new St(this.config);
  }
  auth({ persistence: e2 } = {}) {
    if (this.authObj)
      return this.authObj;
    const t2 = e2 || xe.adapter.primaryStorage || vt.persistence;
    var n2;
    return t2 !== this.config.persistence && (this.config.persistence = t2), function(e3) {
      const { env: t3 } = e3;
      De[t3] = new Ne(e3), Me[t3] = new Ne({ ...e3, persistence: "local" });
    }(this.config), n2 = this.config, rt[n2.env] = new st(n2), this.authObj = new pt(this.config), this.authObj;
  }
  on(e2, t2) {
    return $e.apply(this, [e2, t2]);
  }
  off(e2, t2) {
    return We.apply(this, [e2, t2]);
  }
  callFunction(e2, t2) {
    return wt.apply(this, [e2, t2]);
  }
  deleteFile(e2, t2) {
    return mt.apply(this, [e2, t2]);
  }
  getTempFileURL(e2, t2) {
    return yt.apply(this, [e2, t2]);
  }
  downloadFile(e2, t2) {
    return _t.apply(this, [e2, t2]);
  }
  uploadFile(e2, t2) {
    return ft.apply(this, [e2, t2]);
  }
  getUploadMetadata(e2, t2) {
    return gt.apply(this, [e2, t2]);
  }
  registerExtension(e2) {
    It[e2.name] = e2;
  }
  async invokeExtension(e2, t2) {
    const n2 = It[e2];
    if (!n2)
      throw new re({ message: `扩展${e2} 必须先注册` });
    return await n2.invoke(t2, this);
  }
  useAdapters(e2) {
    const { adapter: t2, runtime: n2 } = Ee(e2) || {};
    t2 && (xe.adapter = t2), n2 && (xe.runtime = n2);
  }
}
var bt = new St();
function kt(e2, t2, n2) {
  void 0 === n2 && (n2 = {});
  var s2 = /\?/.test(t2), r2 = "";
  for (var i2 in n2)
    "" === r2 ? !s2 && (t2 += "?") : r2 += "&", r2 += i2 + "=" + encodeURIComponent(n2[i2]);
  return /^http(s)?:\/\//.test(t2 += r2) ? t2 : "" + e2 + t2;
}
class At {
  get(e2) {
    const { url: t2, data: n2, headers: s2, timeout: r2 } = e2;
    return new Promise((e3, i2) => {
      ie.request({ url: kt("https:", t2), data: n2, method: "GET", header: s2, timeout: r2, success(t3) {
        e3(t3);
      }, fail(e4) {
        i2(e4);
      } });
    });
  }
  post(e2) {
    const { url: t2, data: n2, headers: s2, timeout: r2 } = e2;
    return new Promise((e3, i2) => {
      ie.request({ url: kt("https:", t2), data: n2, method: "POST", header: s2, timeout: r2, success(t3) {
        e3(t3);
      }, fail(e4) {
        i2(e4);
      } });
    });
  }
  upload(e2) {
    return new Promise((t2, n2) => {
      const { url: s2, file: r2, data: i2, headers: o2, fileType: a2 } = e2, c2 = ie.uploadFile({ url: kt("https:", s2), name: "file", formData: Object.assign({}, i2), filePath: r2, fileType: a2, header: o2, success(e3) {
        const n3 = { statusCode: e3.statusCode, data: e3.data || {} };
        200 === e3.statusCode && i2.success_action_status && (n3.statusCode = parseInt(i2.success_action_status, 10)), t2(n3);
      }, fail(e3) {
        n2(new Error(e3.errMsg || "uploadFile:fail"));
      } });
      "function" == typeof e2.onUploadProgress && c2 && "function" == typeof c2.onProgressUpdate && c2.onProgressUpdate((t3) => {
        e2.onUploadProgress({ loaded: t3.totalBytesSent, total: t3.totalBytesExpectedToSend });
      });
    });
  }
}
const Tt = { setItem(e2, t2) {
  ie.setStorageSync(e2, t2);
}, getItem: (e2) => ie.getStorageSync(e2), removeItem(e2) {
  ie.removeStorageSync(e2);
}, clear() {
  ie.clearStorageSync();
} };
var Ct = { genAdapter: function() {
  return { root: {}, reqClass: At, localStorage: Tt, primaryStorage: "local" };
}, isMatch: function() {
  return true;
}, runtime: "uni_app" };
bt.useAdapters(Ct);
const Pt = bt, Ot = Pt.init;
Pt.init = function(e2) {
  e2.env = e2.spaceId;
  const t2 = Ot.call(this, e2);
  t2.config.provider = "tencent", t2.config.spaceId = e2.spaceId;
  const n2 = t2.auth;
  return t2.auth = function(e3) {
    const t3 = n2.call(this, e3);
    return ["linkAndRetrieveDataWithTicket", "signInAnonymously", "signOut", "getAccessToken", "getLoginState", "signInWithTicket", "getUserInfo"].forEach((e4) => {
      var n3;
      t3[e4] = (n3 = t3[e4], function(e5) {
        e5 = e5 || {};
        const { success: t4, fail: s2, complete: r2 } = se(e5);
        if (!(t4 || s2 || r2))
          return n3.call(this, e5);
        n3.call(this, e5).then((e6) => {
          t4 && t4(e6), r2 && r2(e6);
        }, (e6) => {
          s2 && s2(e6), r2 && r2(e6);
        });
      }).bind(t3);
    }), t3;
  }, t2.customAuth = t2.auth, t2;
};
var Et = Pt;
async function xt(e2, t2) {
  const n2 = `http://${e2}:${t2}/system/ping`;
  try {
    const e3 = await (s2 = { url: n2, timeout: 500 }, new Promise((e4, t3) => {
      ie.request({ ...s2, success(t4) {
        e4(t4);
      }, fail(e5) {
        t3(e5);
      } });
    }));
    return !(!e3.data || 0 !== e3.data.code);
  } catch (e3) {
    return false;
  }
  var s2;
}
async function Lt(e2, t2) {
  let n2;
  for (let s2 = 0; s2 < e2.length; s2++) {
    const r2 = e2[s2];
    if (await xt(r2, t2)) {
      n2 = r2;
      break;
    }
  }
  return { address: n2, port: t2 };
}
const Rt = { "serverless.file.resource.generateProximalSign": "storage/generate-proximal-sign", "serverless.file.resource.report": "storage/report", "serverless.file.resource.delete": "storage/delete", "serverless.file.resource.getTempFileURL": "storage/get-temp-file-url", "system/check-storage": "system/check-storage" };
var Ut = class {
  constructor(e2) {
    if (["spaceId", "clientSecret"].forEach((t2) => {
      if (!Object.prototype.hasOwnProperty.call(e2, t2))
        throw new Error(`${t2} required`);
    }), !e2.endpoint)
      throw new Error("集群空间未配置ApiEndpoint，配置后需要重新关联服务空间后生效");
    this.config = Object.assign({}, e2), this.config.provider = "dcloud", this.config.requestUrl = this.config.endpoint + "/client", this.config.envType = this.config.envType || "public", this.adapter = ie;
  }
  async request(e2, t2 = true) {
    const n2 = t2;
    return Promise.resolve().then(() => n2 ? this.requestLocal(e2) : ge.wrappedRequest(this.setupRequest(e2), this.adapter.request));
  }
  async requestLocal(e2) {
    const t2 = await this.setupLocalRequest({ method: "system/check-storage", platform: T, provider: this.config.provider, spaceId: this.config.spaceId });
    return new Promise((e3) => {
      this.adapter.request(Object.assign({}, t2, { success: (t3) => {
        e3(t3);
      }, fail: () => {
        e3({ data: { code: "NETWORK_ERROR", message: "连接本地调试服务失败，请检查客户端是否和主机在同一局域网下，自动切换为已部署的云函数。" } });
      } }));
    }).then(({ data: e3 } = {}) => {
      const { code: t3, message: n2 } = e3 || {};
      return { code: 0 === t3 ? 0 : t3 || "SYS_ERR", message: n2 || "SYS_ERR" };
    }).then(({ code: t3, message: n2 }) => 0 !== t3 ? (console.error(t3, n2), ge.wrappedRequest(this.setupRequest(e2), this.adapter.request)) : new Promise((t4, n3) => {
      this.setupLocalRequest(e2).then((e3) => {
        this.adapter.request(Object.assign(e3, { complete(e4) {
          if (e4 || (e4 = {}), !e4.statusCode || e4.statusCode >= 400) {
            const t5 = e4.data && e4.data.code || "SYS_ERR", s3 = e4.data && e4.data.message || "request:fail";
            return n3(new re({ code: t5, message: s3 }));
          }
          const s2 = e4.data;
          if (s2.error)
            return n3(new re({ code: s2.error.code, message: s2.error.message }));
          t4({ success: true, result: s2 });
        } }));
      });
    }));
  }
  setupRequest(e2) {
    const t2 = Object.assign({}, e2, { spaceId: this.config.spaceId, timestamp: Date.now() }), n2 = { "Content-Type": "application/json" };
    n2["x-serverless-sign"] = ge.sign(t2, this.config.clientSecret);
    const s2 = fe();
    n2["x-client-info"] = encodeURIComponent(JSON.stringify(s2));
    const { token: r2 } = ae();
    return n2["x-client-token"] = r2, { url: this.config.requestUrl, method: "POST", data: t2, dataType: "json", header: JSON.parse(JSON.stringify(n2)) };
  }
  async setupLocalRequest(e2) {
    const t2 = fe(), { token: n2 } = ae(), s2 = Object.assign({}, e2, { spaceId: this.config.spaceId, timestamp: Date.now(), clientInfo: t2, token: n2 }), { address: r2, servePort: i2 } = this.__dev__ && this.__dev__.debugInfo || {}, { address: o2 } = await Lt(r2, i2);
    return { url: `http://${o2}:${i2}/${Rt[e2.method]}`, method: "POST", data: s2, dataType: "json", header: JSON.parse(JSON.stringify({ "Content-Type": "application/json" })) };
  }
  callFunction(e2) {
    const t2 = { method: "serverless.function.runtime.invoke", params: JSON.stringify({ functionTarget: e2.name, functionArgs: e2.data || {} }) };
    return this.request(t2, false);
  }
  getUploadFileOptions(e2) {
    const t2 = { method: "serverless.file.resource.generateProximalSign", params: JSON.stringify(e2) };
    return this.request(t2);
  }
  reportUploadFile(e2) {
    const t2 = { method: "serverless.file.resource.report", params: JSON.stringify(e2) };
    return this.request(t2);
  }
  uploadFile({ filePath: e2, cloudPath: t2, fileType: n2 = "image", onUploadProgress: s2 }) {
    if (!t2)
      throw new re({ code: "CLOUDPATH_REQUIRED", message: "cloudPath不可为空" });
    let r2;
    return this.getUploadFileOptions({ cloudPath: t2 }).then((t3) => {
      const { url: i2, formData: o2, name: a2 } = t3.result;
      return r2 = t3.result.fileUrl, new Promise((t4, r3) => {
        const c2 = this.adapter.uploadFile({ url: i2, formData: o2, name: a2, filePath: e2, fileType: n2, success(e3) {
          e3 && e3.statusCode < 400 ? t4(e3) : r3(new re({ code: "UPLOAD_FAILED", message: "文件上传失败" }));
        }, fail(e3) {
          r3(new re({ code: e3.code || "UPLOAD_FAILED", message: e3.message || e3.errMsg || "文件上传失败" }));
        } });
        "function" == typeof s2 && c2 && "function" == typeof c2.onProgressUpdate && c2.onProgressUpdate((e3) => {
          s2({ loaded: e3.totalBytesSent, total: e3.totalBytesExpectedToSend });
        });
      });
    }).then(() => this.reportUploadFile({ cloudPath: t2 })).then((t3) => new Promise((n3, s3) => {
      t3.success ? n3({ success: true, filePath: e2, fileID: r2 }) : s3(new re({ code: "UPLOAD_FAILED", message: "文件上传失败" }));
    }));
  }
  deleteFile({ fileList: e2 }) {
    const t2 = { method: "serverless.file.resource.delete", params: JSON.stringify({ fileList: e2 }) };
    return this.request(t2).then((e3) => {
      if (e3.success)
        return e3.result;
      throw new re({ code: "DELETE_FILE_FAILED", message: "删除文件失败" });
    });
  }
  getTempFileURL({ fileList: e2, maxAge: t2 } = {}) {
    if (!Array.isArray(e2) || 0 === e2.length)
      throw new re({ code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" });
    const n2 = { method: "serverless.file.resource.getTempFileURL", params: JSON.stringify({ fileList: e2, maxAge: t2 }) };
    return this.request(n2).then((e3) => {
      if (e3.success)
        return { fileList: e3.result.fileList.map((e4) => ({ fileID: e4.fileID, tempFileURL: e4.tempFileURL })) };
      throw new re({ code: "GET_TEMP_FILE_URL_FAILED", message: "获取临时文件链接失败" });
    });
  }
};
var Nt = { init(e2) {
  const t2 = new Ut(e2), n2 = { signInAnonymously: function() {
    return Promise.resolve();
  }, getLoginState: function() {
    return Promise.resolve(false);
  } };
  return t2.auth = function() {
    return n2;
  }, t2.customAuth = t2.auth, t2;
} }, Dt = n(function(e2, t2) {
  e2.exports = r.enc.Hex;
});
function Mt() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function(e2) {
    var t2 = 16 * Math.random() | 0;
    return ("x" === e2 ? t2 : 3 & t2 | 8).toString(16);
  });
}
function qt(e2) {
  return `${e2}.api-hz.cloudbasefunction.cn`;
}
function Ft(e2 = "", t2 = {}) {
  const { data: n2, functionName: s2, method: r2, headers: i2, signHeaderKeys: o2 = [], endpoint: a2, config: c2 } = t2, u2 = String(Date.now()), h2 = Mt(), l2 = Object.assign({}, i2, { "x-from-app-id": c2.spaceAppId, "x-from-env-id": c2.spaceId, "x-to-env-id": c2.spaceId, "x-from-instance-id": u2, "x-from-function-name": s2, "x-client-timestamp": u2, "x-alipay-source": "client", "x-request-id": h2, "x-alipay-callid": h2, "x-trace-id": h2 }), d2 = ["x-from-app-id", "x-from-env-id", "x-to-env-id", "x-from-instance-id", "x-from-function-name", "x-client-timestamp"].concat(o2), [p2 = "", f2 = ""] = e2.split("?") || [], g2 = function(e3) {
    const t3 = e3.signedHeaders.join(";"), n3 = e3.signedHeaders.map((t4) => `${t4.toLowerCase()}:${e3.headers[t4]}
`).join(""), s3 = Se(e3.body).toString(Dt), r3 = `${e3.method.toUpperCase()}
${e3.path}
${e3.query}
${n3}
${t3}
${s3}
`, i3 = Se(r3).toString(Dt), o3 = `HMAC-SHA256
${e3.timestamp}
${i3}
`, a3 = be(o3, e3.secretKey).toString(Dt);
    return `HMAC-SHA256 Credential=${e3.secretId}, SignedHeaders=${t3}, Signature=${a3}`;
  }({ path: p2, query: f2, method: r2, headers: l2, timestamp: u2, body: JSON.stringify(n2), secretId: c2.accessKey, secretKey: c2.secretKey, signedHeaders: d2.sort() });
  return { url: `${a2 || c2.endpoint}${e2}`, headers: Object.assign({}, l2, { Authorization: g2 }) };
}
function Kt({ url: e2, data: t2, method: n2 = "POST", headers: s2 = {}, timeout: r2 }) {
  return new Promise((i2, o2) => {
    ie.request({ url: e2, method: n2, data: "object" == typeof t2 ? JSON.stringify(t2) : t2, header: s2, dataType: "json", timeout: r2, complete: (e3 = {}) => {
      const t3 = s2["x-trace-id"] || "";
      if (!e3.statusCode || e3.statusCode >= 400) {
        const { message: n3, errMsg: s3, trace_id: r3 } = e3.data || {};
        return o2(new re({ code: "SYS_ERR", message: n3 || s3 || "request:fail", requestId: r3 || t3 }));
      }
      i2({ status: e3.statusCode, data: e3.data, headers: e3.header, requestId: t3 });
    } });
  });
}
function jt(e2, t2) {
  const { path: n2, data: s2, method: r2 = "GET" } = e2, { url: i2, headers: o2 } = Ft(n2, { functionName: "", data: s2, method: r2, headers: { "x-alipay-cloud-mode": "oss", "x-data-api-type": "oss", "x-expire-timestamp": String(Date.now() + 6e4) }, signHeaderKeys: ["x-data-api-type", "x-expire-timestamp"], config: t2, endpoint: `https://${qt(t2.spaceId)}` });
  return Kt({ url: i2, data: s2, method: r2, headers: o2 }).then((e3) => {
    const t3 = e3.data || {};
    if (!t3.success)
      throw new re({ code: e3.errCode, message: e3.errMsg, requestId: e3.requestId });
    return t3.data || {};
  }).catch((e3) => {
    throw new re({ code: e3.errCode, message: e3.errMsg, requestId: e3.requestId });
  });
}
function $t(e2 = "") {
  const t2 = e2.trim().replace(/^cloud:\/\//, ""), n2 = t2.indexOf("/");
  if (n2 <= 0)
    throw new re({ code: "INVALID_PARAM", message: "fileID不合法" });
  const s2 = t2.substring(0, n2), r2 = t2.substring(n2 + 1);
  return s2 !== this.config.spaceId && console.warn("file ".concat(e2, " does not belong to env ").concat(this.config.spaceId)), r2;
}
function Bt(e2 = "") {
  return "cloud://".concat(this.config.spaceId, "/").concat(e2.replace(/^\/+/, ""));
}
class Wt {
  constructor(e2) {
    this.config = e2;
  }
  signedURL(e2, t2 = {}) {
    const n2 = `/ws/function/${e2}`, s2 = this.config.wsEndpoint.replace(/^ws(s)?:\/\//, ""), r2 = Object.assign({}, t2, { accessKeyId: this.config.accessKey, signatureNonce: Mt(), timestamp: "" + Date.now() }), i2 = [n2, ["accessKeyId", "authorization", "signatureNonce", "timestamp"].sort().map(function(e3) {
      return r2[e3] ? "".concat(e3, "=").concat(r2[e3]) : null;
    }).filter(Boolean).join("&"), `host:${s2}`].join("\n"), o2 = ["HMAC-SHA256", Se(i2).toString(Dt)].join("\n"), a2 = be(o2, this.config.secretKey).toString(Dt), c2 = Object.keys(r2).map((e3) => `${e3}=${encodeURIComponent(r2[e3])}`).join("&");
    return `${this.config.wsEndpoint}${n2}?${c2}&signature=${a2}`;
  }
}
class Ht {
  constructor(e2) {
    this.config = e2;
  }
  signedURL(e2, t2 = {}) {
    const n2 = `/ws/sse/function/${e2}`, s2 = this.config.endpoint.replace(/^http(s)?:\/\//, ""), r2 = Object.assign({}, t2, { accessKeyId: this.config.accessKey, signatureNonce: Mt(), timestamp: "" + Date.now() }), i2 = ["accessKeyId", "authorization", "signatureNonce", "timestamp"].sort().map(function(e3) {
      return r2[e3] ? "".concat(e3, "=").concat(r2[e3]) : null;
    }).filter(Boolean).join("&"), o2 = [n2.replace("/ws", ""), i2, `host:${s2}`].join("\n"), a2 = ["HMAC-SHA256", Se(o2).toString(Dt)].join("\n"), c2 = be(a2, this.config.secretKey).toString(Dt), u2 = Object.keys(r2).map((e3) => `${e3}=${encodeURIComponent(r2[e3])}`).join("&");
    return `${this.config.endpoint}${n2}?${u2}&signature=${c2}`;
  }
}
var Jt = class {
  constructor(e2) {
    if (["spaceId", "spaceAppId", "accessKey", "secretKey"].forEach((t2) => {
      if (!Object.prototype.hasOwnProperty.call(e2, t2))
        throw new Error(`${t2} required`);
    }), e2.endpoint) {
      if ("string" != typeof e2.endpoint)
        throw new Error("endpoint must be string");
      if (!/^https:\/\//.test(e2.endpoint))
        throw new Error("endpoint must start with https://");
      e2.endpoint = e2.endpoint.replace(/\/$/, "");
    }
    this.config = Object.assign({}, e2, { endpoint: e2.endpoint || `https://${qt(e2.spaceId)}`, wsEndpoint: e2.wsEndpoint || `wss://${qt(e2.spaceId)}` }), this._websocket = new Wt(this.config), this._sse = new Ht(this.config);
  }
  callFunction(e2) {
    return function(e3, t2) {
      const { name: n2, data: s2, async: r2 = false, timeout: i2 } = e3, o2 = "POST", a2 = { "x-to-function-name": n2 };
      r2 && (a2["x-function-invoke-type"] = "async");
      const { url: c2, headers: u2 } = Ft("/functions/invokeFunction", { functionName: n2, data: s2, method: o2, headers: a2, signHeaderKeys: ["x-to-function-name"], config: t2 });
      return Kt({ url: c2, data: s2, method: o2, headers: u2, timeout: i2 }).then((e4) => {
        let t3 = 0;
        if (r2) {
          const n3 = e4.data || {};
          t3 = "200" === n3.errCode ? 0 : n3.errCode, e4.data = n3.data || {}, e4.errMsg = n3.errMsg;
        }
        if (0 !== t3)
          throw new re({ code: t3, message: e4.errMsg, requestId: e4.requestId });
        return { errCode: t3, success: 0 === t3, requestId: e4.requestId, result: e4.data };
      }).catch((e4) => {
        throw new re({ code: e4.errCode, message: e4.errMsg, requestId: e4.requestId });
      });
    }(e2, this.config);
  }
  uploadFileToOSS({ url: e2, filePath: t2, fileType: n2, formData: s2, onUploadProgress: r2 }) {
    return new Promise((i2, o2) => {
      const a2 = ie.uploadFile({ url: e2, filePath: t2, fileType: n2, formData: s2, name: "file", success(e3) {
        e3 && e3.statusCode < 400 ? i2(e3) : o2(new re({ code: "UPLOAD_FAILED", message: "文件上传失败" }));
      }, fail(e3) {
        o2(new re({ code: e3.code || "UPLOAD_FAILED", message: e3.message || e3.errMsg || "文件上传失败" }));
      } });
      "function" == typeof r2 && a2 && "function" == typeof a2.onProgressUpdate && a2.onProgressUpdate((e3) => {
        r2({ loaded: e3.totalBytesSent, total: e3.totalBytesExpectedToSend });
      });
    });
  }
  async uploadFile({ filePath: e2, cloudPath: t2 = "", fileType: n2 = "image", onUploadProgress: s2 }) {
    if ("string" !== f(t2))
      throw new re({ code: "INVALID_PARAM", message: "cloudPath必须为字符串类型" });
    if (!(t2 = t2.trim()))
      throw new re({ code: "INVALID_PARAM", message: "cloudPath不可为空" });
    if (/:\/\//.test(t2))
      throw new re({ code: "INVALID_PARAM", message: "cloudPath不合法" });
    const r2 = await jt({ path: "/".concat(t2.replace(/^\//, ""), "?post_url") }, this.config), { file_id: i2, upload_url: o2, form_data: a2 } = r2, c2 = a2 && a2.reduce((e3, t3) => (e3[t3.key] = t3.value, e3), {});
    return this.uploadFileToOSS({ url: o2, filePath: e2, fileType: n2, formData: c2, onUploadProgress: s2 }).then(() => ({ fileID: i2 }));
  }
  async getTempFileURL({ fileList: e2 }) {
    return new Promise((t2, n2) => {
      (!e2 || e2.length < 0) && t2({ code: "INVALID_PARAM", message: "fileList不能为空数组" }), e2.length > 50 && t2({ code: "INVALID_PARAM", message: "fileList数组长度不能超过50" });
      const s2 = [];
      for (const n3 of e2) {
        let e3;
        "string" !== f(n3) && t2({ code: "INVALID_PARAM", message: "fileList的元素必须是非空的字符串" });
        try {
          e3 = $t.call(this, n3);
        } catch (t3) {
          console.warn(t3.errCode, t3.errMsg), e3 = n3;
        }
        s2.push({ file_id: e3, expire: 600 });
      }
      jt({ path: "/?download_url", data: { file_list: s2 }, method: "POST" }, this.config).then((e3) => {
        const { file_list: n3 = [] } = e3;
        t2({ fileList: n3.map((e4) => ({ fileID: Bt.call(this, e4.file_id), tempFileURL: e4.download_url })) });
      }).catch((e3) => n2(e3));
    });
  }
  async connectWebSocket(e2) {
    const { name: t2, query: n2 } = e2;
    return ie.connectSocket({ url: this._websocket.signedURL(t2, n2), complete: () => {
    } });
  }
  requestSSE(e2) {
    const { name: t2, data: n2 } = e2;
    return ie.request({ method: "POST", url: this._sse.signedURL(t2), data: n2, header: { "content-type": "application/json" }, dataType: "json" });
  }
};
var zt = { init: (e2) => {
  e2.provider = "alipay";
  const t2 = new Jt(e2);
  return t2.auth = function() {
    return { signInAnonymously: function() {
      return Promise.resolve();
    }, getLoginState: function() {
      return Promise.resolve(true);
    } };
  }, t2;
} };
function Vt({ data: e2 }) {
  let t2;
  t2 = fe();
  const n2 = JSON.parse(JSON.stringify(e2 || {}));
  if (Object.assign(n2, { clientInfo: t2 }), !n2.uniIdToken) {
    const { token: e3 } = ae();
    e3 && (n2.uniIdToken = e3);
  }
  return n2;
}
const Gt = { enable: false, interval: 0, space: {} };
let Qt = null, Yt = 0, Xt = false;
function Zt() {
  return Array.isArray(P) && P.length ? P[0] : {};
}
function en(e2) {
  return `${e2}_${Zt().spaceId || "default"}`;
}
function tn() {
  if (Qt)
    return Qt;
  try {
    const e2 = ie.getStorageSync(en("UNICLOUD_FAILOVER_CONFIG"));
    if (g(e2))
      return Qt = e2, e2;
  } catch (e2) {
  }
  return null;
}
function nn(e2) {
  Yt = e2;
  try {
    ie.setStorageSync(en("UNICLOUD_FAILOVER_LAST_REQUEST"), e2);
  } catch (e3) {
  }
}
function sn(e2) {
  if (null === e2 || e2 < 0)
    return false;
  if (0 === e2)
    return true;
  const t2 = function() {
    if (Yt)
      return Yt;
    try {
      const e3 = ie.getStorageSync(en("UNICLOUD_FAILOVER_LAST_REQUEST"));
      if (e3 && "number" == typeof e3)
        return Yt = e3, e3;
    } catch (e3) {
    }
    return 0;
  }();
  if (!t2)
    return true;
  return Date.now() - t2 >= e2;
}
async function rn() {
  const e2 = Zt(), { failoverEndpoint: t2 } = e2;
  if (!t2)
    return null;
  if (Xt)
    return tn();
  Xt = true;
  try {
    const e3 = `${t2}/.unicloud/failover-cfg.json`, n2 = await ie.request({ url: e3, method: "GET", dataType: "json", timeout: 5e3 });
    if (nn(Date.now()), 200 !== n2.statusCode || !g(n2.data))
      return null;
    const s2 = { ...Gt, ...n2.data }, { enable: r2 = false, interval: i2 = 0, space: o2 = {} } = s2, a2 = tn(), c2 = a2 && a2.enable, u2 = function(e4, t3) {
      if (!e4)
        return t3.enable;
      if (e4.enable !== t3.enable)
        return true;
      if (e4.interval !== t3.interval)
        return true;
      if (t3._lastModifiedAt && e4._lastModifiedAt !== t3._lastModifiedAt)
        return true;
      if (JSON.stringify(e4.space) !== JSON.stringify(t3.space))
        return true;
      return false;
    }(a2, s2);
    return function(e4) {
      try {
        Qt = e4, e4 && e4.enable ? ie.setStorageSync(en("UNICLOUD_FAILOVER_CONFIG"), e4) : (ie.removeStorageSync(en("UNICLOUD_FAILOVER_CONFIG")), ie.removeStorageSync(en("UNICLOUD_FAILOVER_LAST_REQUEST")));
      } catch (e5) {
      }
    }({ enable: r2, interval: i2, space: o2, _lastModifiedAt: n2.data._lastModifiedAt || Date.now() }), u2 && Z(J, { isEnabled: r2, hasStatusChanged: c2 !== r2, failoverSpace: o2 }), s2;
  } catch (e3) {
    return tn();
  } finally {
    Xt = false;
  }
}
async function on(e2 = {}) {
  await this.__dev__.initLocalNetwork();
  const { localAddress: t2, localPort: n2 } = this.__dev__, s2 = Zt(), r2 = { aliyun: "aliyun", tencent: "tcb", alipay: "alipay", dcloud: "dcloud" }[s2.provider], i2 = s2.spaceId, o2 = `http://${t2}:${n2}/system/check-function`, a2 = `http://${t2}:${n2}/cloudfunctions/${e2.name}`;
  return new Promise((t3, n3) => {
    ie.request({ method: "POST", url: o2, data: { name: e2.name, platform: T, provider: r2, spaceId: i2 }, timeout: 3e3, success(e3) {
      t3(e3);
    }, fail() {
      t3({ data: { code: "NETWORK_ERROR", message: "连接本地调试服务失败，请检查客户端是否和主机在同一局域网下，自动切换为已部署的云函数。" } });
    } });
  }).then(({ data: e3 } = {}) => {
    const { code: t3, message: n3 } = e3 || {};
    return { code: 0 === t3 ? 0 : t3 || "SYS_ERR", message: n3 || "SYS_ERR" };
  }).then(({ code: t3, message: n3 }) => {
    if (0 !== t3) {
      switch (t3) {
        case "MODULE_ENCRYPTED":
          console.error(`此云函数（${e2.name}）依赖加密公共模块不可本地调试，自动切换为云端已部署的云函数`);
          break;
        case "FUNCTION_ENCRYPTED":
          console.error(`此云函数（${e2.name}）已加密不可本地调试，自动切换为云端已部署的云函数`);
          break;
        case "ACTION_ENCRYPTED":
          console.error(n3 || "需要访问加密的uni-clientDB-action，自动切换为云端环境");
          break;
        case "NETWORK_ERROR":
          console.error(n3 || "连接本地调试服务失败，请检查客户端是否和主机在同一局域网下");
          break;
        case "SWITCH_TO_CLOUD":
          break;
        default: {
          const e3 = `检测本地调试服务出现错误：${n3}，请检查网络环境或重启客户端再试`;
          throw console.error(e3), new Error(e3);
        }
      }
      return this._callCloudFunction(e2);
    }
    return new Promise((t4, n4) => {
      const s3 = Vt.call(this, { data: e2.data });
      ie.request({ method: "POST", url: a2, data: { provider: r2, platform: T, param: s3 }, timeout: e2.timeout, success: ({ statusCode: e3, data: s4 } = {}) => !e3 || e3 >= 400 ? n4(new re({ code: s4.code || "SYS_ERR", message: s4.message || "request:fail" })) : t4({ result: s4 }), fail(e3) {
        n4(new re({ code: e3.code || e3.errCode || "SYS_ERR", message: e3.message || e3.errMsg || "request:fail" }));
      } });
    });
  });
}
const an = [{ rule: /fc_function_not_found|FUNCTION_NOT_FOUND/, content: "，云函数[{functionName}]在云端不存在，请检查此云函数名称是否正确以及该云函数是否已上传到服务空间", mode: "append" }];
var cn = /[\\^$.*+?()[\]{}|]/g, un = RegExp(cn.source);
function hn(e2, t2, n2) {
  return e2.replace(new RegExp((s2 = t2) && un.test(s2) ? s2.replace(cn, "\\$&") : s2, "g"), n2);
  var s2;
}
const dn = "request", pn = "response", fn = "both", gn = { code: 2e4, message: "System error" }, mn = { code: 20101, message: "Invalid client" };
function wn(e2) {
  const { errSubject: t2, subject: n2, errCode: s2, errMsg: r2, code: i2, message: o2, cause: a2 } = e2 || {};
  return new re({ subject: t2 || n2 || "uni-secure-network", code: s2 || i2 || gn.code, message: r2 || o2, cause: a2 });
}
let ns;
function as({ secretType: e2 } = {}) {
  return e2 === dn || e2 === pn || e2 === fn;
}
function cs({ name: e2, data: t2 = {} } = {}) {
  return "app" === T;
}
function us({ provider: e2, spaceId: t2, functionName: n2 } = {}) {
  const { appId: s2, uniPlatform: r2, osName: i2 } = le();
  let o2 = r2;
  "app" === r2 && (o2 = i2);
  const a2 = function({ provider: e3, spaceId: t3 } = {}) {
    const n3 = A;
    if (!n3)
      return {};
    e3 = /* @__PURE__ */ function(e4) {
      return "tencent" === e4 ? "tcb" : e4;
    }(e3);
    const s3 = n3.find((n4) => n4.provider === e3 && n4.spaceId === t3);
    return s3 && s3.config;
  }({ provider: e2, spaceId: t2 });
  if (!a2 || !a2.accessControl || !a2.accessControl.enable)
    return false;
  const c2 = a2.accessControl.function || {}, u2 = Object.keys(c2);
  if (0 === u2.length)
    return true;
  const h2 = function(e3, t3) {
    let n3, s3, r3;
    for (let i3 = 0; i3 < e3.length; i3++) {
      const o3 = e3[i3];
      o3 !== t3 ? "*" !== o3 ? o3.split(",").map((e4) => e4.trim()).indexOf(t3) > -1 && (s3 = o3) : r3 = o3 : n3 = o3;
    }
    return n3 || s3 || r3;
  }(u2, n2);
  if (!h2)
    return false;
  if ((c2[h2] || []).find((e3 = {}) => e3.appId === s2 && (e3.platform || "").toLowerCase() === o2.toLowerCase()))
    return true;
  throw console.error(`此应用[appId: ${s2}, platform: ${o2}]不在云端配置的允许访问的应用列表内，参考：https://uniapp.dcloud.net.cn/uniCloud/secure-network.html#verify-client`), wn(mn);
}
function hs({ functionName: e2, result: t2, logPvd: n2 }) {
  if (this.__dev__.debugLog && t2 && t2.requestId) {
    const s2 = JSON.stringify({ spaceId: this.config.spaceId, functionName: e2, requestId: t2.requestId });
    console.log(`[${n2}-request]${s2}[/${n2}-request]`);
  }
}
function ls(e2) {
  const t2 = e2.callFunction, n2 = function(n3) {
    const s2 = n3.name;
    n3.data = Vt.call(e2, { data: n3.data });
    const r2 = { aliyun: "aliyun", tencent: "tcb", tcb: "tcb", alipay: "alipay", dcloud: "dcloud" }[this.config.provider], i2 = as(n3), o2 = cs(n3), a2 = i2 || o2;
    return t2.call(this, n3).then((e3) => (e3.errCode = 0, !a2 && hs.call(this, { functionName: s2, result: e3, logPvd: r2 }), Promise.resolve(e3)), (e3) => (!a2 && hs.call(this, { functionName: s2, result: e3, logPvd: r2 }), e3 && e3.message && (e3.message = function({ message: e4 = "", extraInfo: t3 = {}, formatter: n4 = [] } = {}) {
      for (let s3 = 0; s3 < n4.length; s3++) {
        const { rule: r3, content: i3, mode: o3 } = n4[s3], a3 = e4.match(r3);
        if (!a3)
          continue;
        let c2 = i3;
        for (let e5 = 1; e5 < a3.length; e5++)
          c2 = hn(c2, `{$${e5}}`, a3[e5]);
        for (const e5 in t3)
          c2 = hn(c2, `{${e5}}`, t3[e5]);
        return "replace" === o3 ? c2 : e4 + c2;
      }
      return e4;
    }({ message: `[${n3.name}]: ${e3.message}`, formatter: an, extraInfo: { functionName: s2 } })), Promise.reject(e3)));
  };
  e2.callFunction = function(t3) {
    const { provider: s2, spaceId: r2 } = e2.config, i2 = t3.name;
    let o2, a2;
    if (t3.data = t3.data || {}, e2.__dev__.debugInfo && !e2.__dev__.debugInfo.forceRemote && P && e2._isDefault ? (e2._callCloudFunction || (e2._callCloudFunction = n2, e2._callLocalFunction = on), o2 = on) : o2 = n2, o2 = o2.bind(e2), cs(t3))
      ;
    else if (function({ name: e3, data: t4 = {} }) {
      return "uni-id-co" === e3 && "secureNetworkHandshakeByWeixin" === t4.method;
    }(t3))
      a2 = o2.call(e2, t3);
    else if (as(t3)) {
      a2 = new ns({ secretType: t3.secretType, uniCloudIns: e2 }).wrapEncryptDataCallFunction(n2.bind(e2))(t3);
    } else if (us({ provider: s2, spaceId: r2, functionName: i2 })) {
      a2 = new ns({ secretType: t3.secretType, uniCloudIns: e2 }).wrapVerifyClientCallFunction(n2.bind(e2))(t3);
    } else
      a2 = o2(t3);
    return Object.defineProperty(a2, "result", { get: () => (console.warn("当前返回结果为Promise类型，不可直接访问其result属性，详情请参考：https://uniapp.dcloud.net.cn/uniCloud/faq?id=promise"), {}) }), a2.then((e3) => e3);
  };
}
ns = class {
  constructor() {
    throw wn({ message: `Platform ${T} is not enabled, please check whether secure network module is enabled in your manifest.json` });
  }
};
const ds = Symbol("CLIENT_DB_INTERNAL");
function ps(e2, t2) {
  return e2.then = "DoNotReturnProxyWithAFunctionNamedThen", e2._internalType = ds, e2.inspect = null, e2.__v_raw = void 0, new Proxy(e2, { get(e3, n2, s2) {
    if ("_uniClient" === n2)
      return null;
    if ("symbol" == typeof n2)
      return e3[n2];
    if (n2 in e3 || "string" != typeof n2) {
      const t3 = e3[n2];
      return "function" == typeof t3 ? t3.bind(e3) : t3;
    }
    return t2.get(e3, n2, s2);
  } });
}
function fs(e2) {
  return { on: (t2, n2) => {
    e2[t2] = e2[t2] || [], e2[t2].indexOf(n2) > -1 || e2[t2].push(n2);
  }, off: (t2, n2) => {
    e2[t2] = e2[t2] || [];
    const s2 = e2[t2].indexOf(n2);
    -1 !== s2 && e2[t2].splice(s2, 1);
  } };
}
const gs = ["db.Geo", "db.command", "command.aggregate"];
function ms(e2, t2) {
  return gs.indexOf(`${e2}.${t2}`) > -1;
}
function ys(e2) {
  switch (f(e2 = oe(e2))) {
    case "array":
      return e2.map((e3) => ys(e3));
    case "object":
      return e2._internalType === ds || Object.keys(e2).forEach((t2) => {
        e2[t2] = ys(e2[t2]);
      }), e2;
    case "regexp":
      return { $regexp: { source: e2.source, flags: e2.flags } };
    case "date":
      return { $date: e2.toISOString() };
    default:
      return e2;
  }
}
function _s(e2) {
  return e2 && e2.content && e2.content.$method;
}
class ws {
  constructor(e2, t2, n2) {
    this.content = e2, this.prevStage = t2 || null, this.udb = null, this._database = n2;
  }
  toJSON() {
    let e2 = this;
    const t2 = [e2.content];
    for (; e2.prevStage; )
      e2 = e2.prevStage, t2.push(e2.content);
    return { $db: t2.reverse().map((e3) => ({ $method: e3.$method, $param: ys(e3.$param) })) };
  }
  toString() {
    return JSON.stringify(this.toJSON());
  }
  getAction() {
    const e2 = this.toJSON().$db.find((e3) => "action" === e3.$method);
    return e2 && e2.$param && e2.$param[0];
  }
  getCommand() {
    return { $db: this.toJSON().$db.filter((e2) => "action" !== e2.$method) };
  }
  get isAggregate() {
    let e2 = this;
    for (; e2; ) {
      const t2 = _s(e2), n2 = _s(e2.prevStage);
      if ("aggregate" === t2 && "collection" === n2 || "pipeline" === t2)
        return true;
      e2 = e2.prevStage;
    }
    return false;
  }
  get isCommand() {
    let e2 = this;
    for (; e2; ) {
      if ("command" === _s(e2))
        return true;
      e2 = e2.prevStage;
    }
    return false;
  }
  get isAggregateCommand() {
    let e2 = this;
    for (; e2; ) {
      const t2 = _s(e2), n2 = _s(e2.prevStage);
      if ("aggregate" === t2 && "command" === n2)
        return true;
      e2 = e2.prevStage;
    }
    return false;
  }
  getNextStageFn(e2) {
    const t2 = this;
    return function() {
      return vs({ $method: e2, $param: ys(Array.from(arguments)) }, t2, t2._database);
    };
  }
  get count() {
    return this.isAggregate ? this.getNextStageFn("count") : function() {
      return this._send("count", Array.from(arguments));
    };
  }
  get remove() {
    return this.isCommand ? this.getNextStageFn("remove") : function() {
      return this._send("remove", Array.from(arguments));
    };
  }
  get() {
    return this._send("get", Array.from(arguments));
  }
  get add() {
    return this.isCommand ? this.getNextStageFn("add") : function() {
      return this._send("add", Array.from(arguments));
    };
  }
  update() {
    return this._send("update", Array.from(arguments));
  }
  end() {
    return this._send("end", Array.from(arguments));
  }
  get set() {
    return this.isCommand ? this.getNextStageFn("set") : function() {
      throw new Error("JQL禁止使用set方法");
    };
  }
  _send(e2, t2) {
    const n2 = this.getAction(), s2 = this.getCommand();
    if (s2.$db.push({ $method: e2, $param: ys(t2) }), S) {
      const e3 = s2.$db.find((e4) => "collection" === e4.$method), t3 = e3 && e3.$param;
      t3 && 1 === t3.length && "string" == typeof e3.$param[0] && e3.$param[0].indexOf(",") > -1 && console.warn("检测到使用JQL语法联表查询时，未使用getTemp先过滤主表数据，在主表数据量大的情况下可能会查询缓慢。\n- 如何优化请参考此文档：https://uniapp.dcloud.net.cn/uniCloud/jql?id=lookup-with-temp \n- 如果主表数据量很小请忽略此信息，项目发行时不会出现此提示。");
    }
    return this._database._callCloudFunction({ action: n2, command: s2 });
  }
}
function vs(e2, t2, n2) {
  return ps(new ws(e2, t2, n2), { get(e3, t3) {
    let s2 = "db";
    return e3 && e3.content && (s2 = e3.content.$method), ms(s2, t3) ? vs({ $method: t3 }, e3, n2) : function() {
      return vs({ $method: t3, $param: ys(Array.from(arguments)) }, e3, n2);
    };
  } });
}
function Is({ path: e2, method: t2 }) {
  return class {
    constructor() {
      this.param = Array.from(arguments);
    }
    toJSON() {
      return { $newDb: [...e2.map((e3) => ({ $method: e3 })), { $method: t2, $param: this.param }] };
    }
    toString() {
      return JSON.stringify(this.toJSON());
    }
  };
}
function Ss(e2, t2 = {}) {
  return ps(new e2(t2), { get: (e3, t3) => ms("db", t3) ? vs({ $method: t3 }, null, e3) : function() {
    return vs({ $method: t3, $param: ys(Array.from(arguments)) }, null, e3);
  } });
}
class bs extends class {
  constructor({ uniClient: e2 = {}, isJQL: t2 = false } = {}) {
    this._uniClient = e2, this._authCallBacks = {}, this._dbCallBacks = {}, e2._isDefault && (this._dbCallBacks = R("_globalUniCloudDatabaseCallback")), t2 || (this.auth = fs(this._authCallBacks)), this._isJQL = t2, Object.assign(this, fs(this._dbCallBacks)), this.env = ps({}, { get: (e3, t3) => ({ $env: t3 }) }), this.Geo = ps({}, { get: (e3, t3) => Is({ path: ["Geo"], method: t3 }) }), this.serverDate = Is({ path: [], method: "serverDate" }), this.RegExp = Is({ path: [], method: "RegExp" });
  }
  getCloudEnv(e2) {
    if ("string" != typeof e2 || !e2.trim())
      throw new Error("getCloudEnv参数错误");
    return { $env: e2.replace("$cloudEnv_", "") };
  }
  _callback(e2, t2) {
    const n2 = this._dbCallBacks;
    n2[e2] && n2[e2].forEach((e3) => {
      e3(...t2);
    });
  }
  _callbackAuth(e2, t2) {
    const n2 = this._authCallBacks;
    n2[e2] && n2[e2].forEach((e3) => {
      e3(...t2);
    });
  }
  multiSend() {
    const e2 = Array.from(arguments), t2 = e2.map((e3) => {
      const t3 = e3.getAction(), n2 = e3.getCommand();
      if ("getTemp" !== n2.$db[n2.$db.length - 1].$method)
        throw new Error("multiSend只支持子命令内使用getTemp");
      return { action: t3, command: n2 };
    });
    return this._callCloudFunction({ multiCommand: t2, queryList: e2 });
  }
  startTransaction() {
    throw new Error("JQL 事务仅支持在云端使用");
  }
  commit() {
    throw new Error("JQL 事务仅支持在云端使用");
  }
  rollback() {
    throw new Error("JQL 事务仅支持在云端使用");
  }
} {
  _parseResult(e2) {
    return this._isJQL ? e2.result : e2;
  }
  _callCloudFunction({ action: e2, command: t2, multiCommand: n2, queryList: s2 }) {
    function r2(e3, t3) {
      if (n2 && s2)
        for (let n3 = 0; n3 < s2.length; n3++) {
          const r3 = s2[n3];
          r3.udb && "function" == typeof r3.udb.setResult && (t3 ? r3.udb.setResult(t3) : r3.udb.setResult(e3.result.dataList[n3]));
        }
    }
    const i2 = this, o2 = this._isJQL ? "databaseForJQL" : "database";
    function a2(e3) {
      return i2._callback("error", [e3]), F(K(o2, "fail"), e3).then(() => F(K(o2, "complete"), e3)).then(() => (r2(null, e3), Z(B, { type: z, content: e3 }), Promise.reject(e3)));
    }
    const c2 = F(K(o2, "invoke")), u2 = this._uniClient;
    return c2.then(() => u2.callFunction({ name: "DCloud-clientDB", type: h, data: { action: e2, command: t2, multiCommand: n2 } })).then((e3) => {
      const { code: t3, message: n3, token: s3, tokenExpired: c3, systemInfo: u3 = [] } = e3.result;
      if (u3)
        for (let e4 = 0; e4 < u3.length; e4++) {
          const { level: t4, message: n4, detail: s4 } = u3[e4], r3 = console[t4] || console.log;
          let i3 = "[System Info]" + n4;
          s4 && (i3 = `${i3}
详细信息：${s4}`), r3(i3);
        }
      if (t3) {
        return a2(new re({ code: t3, message: n3, requestId: e3.requestId }));
      }
      e3.result.errCode = e3.result.errCode || e3.result.code, e3.result.errMsg = e3.result.errMsg || e3.result.message, s3 && c3 && (ce({ token: s3, tokenExpired: c3 }), this._callbackAuth("refreshToken", [{ token: s3, tokenExpired: c3 }]), this._callback("refreshToken", [{ token: s3, tokenExpired: c3 }]), Z(H, { token: s3, tokenExpired: c3 }));
      const h2 = [{ prop: "affectedDocs", tips: "affectedDocs不再推荐使用，请使用inserted/deleted/updated/data.length替代" }, { prop: "code", tips: "code不再推荐使用，请使用errCode替代" }, { prop: "message", tips: "message不再推荐使用，请使用errMsg替代" }];
      for (let t4 = 0; t4 < h2.length; t4++) {
        const { prop: n4, tips: s4 } = h2[t4];
        if (n4 in e3.result) {
          const t5 = e3.result[n4];
          Object.defineProperty(e3.result, n4, { get: () => (console.warn(s4), t5) });
        }
      }
      return function(e4) {
        return F(K(o2, "success"), e4).then(() => F(K(o2, "complete"), e4)).then(() => {
          r2(e4, null);
          const t4 = i2._parseResult(e4);
          return Z(B, { type: z, content: t4 }), Promise.resolve(t4);
        });
      }(e3);
    }, (e3) => {
      /fc_function_not_found|FUNCTION_NOT_FOUND/g.test(e3.message) && console.warn("clientDB未初始化，请在web控制台保存一次schema以开启clientDB");
      return a2(new re({ code: e3.code || "SYSTEM_ERROR", message: e3.message, requestId: e3.requestId }));
    });
  }
}
const ks$1 = "token无效，跳转登录页面", As = "token过期，跳转登录页面", Ts = { TOKEN_INVALID_TOKEN_EXPIRED: As, TOKEN_INVALID_INVALID_CLIENTID: ks$1, TOKEN_INVALID: ks$1, TOKEN_INVALID_WRONG_TOKEN: ks$1, TOKEN_INVALID_ANONYMOUS_USER: ks$1 }, Cs = { "uni-id-token-expired": As, "uni-id-check-token-failed": ks$1, "uni-id-token-not-exist": ks$1, "uni-id-check-device-feature-failed": ks$1 }, Ps = { ...Ts, ...Cs, default: "用户未登录或登录状态过期，自动跳转登录页面" };
function Os(e2, t2) {
  let n2 = "";
  return n2 = e2 ? `${e2}/${t2}` : t2, n2.replace(/^\//, "");
}
function Es(e2 = [], t2 = "") {
  const n2 = [], s2 = [];
  return e2.forEach((e3) => {
    true === e3.needLogin ? n2.push(Os(t2, e3.path)) : false === e3.needLogin && s2.push(Os(t2, e3.path));
  }), { needLoginPage: n2, notNeedLoginPage: s2 };
}
function xs(e2) {
  return e2.split("?")[0].replace(/^\//, "");
}
function Ls() {
  return function(e2) {
    let t2 = e2 && e2.$page && e2.$page.fullPath;
    return t2 ? ("/" !== t2.charAt(0) && (t2 = "/" + t2), t2) : "";
  }(function() {
    const e2 = getCurrentPages();
    return e2[e2.length - 1];
  }());
}
function Rs() {
  return xs(Ls());
}
function Us(e2 = "", t2 = {}) {
  if (!e2)
    return false;
  if (!(t2 && t2.list && t2.list.length))
    return false;
  const n2 = t2.list, s2 = xs(e2);
  return n2.some((e3) => e3.pagePath === s2);
}
const Ns = !!e.uniIdRouter;
const { loginPage: Ds, routerNeedLogin: Ms, resToLogin: qs, needLoginPage: Fs, notNeedLoginPage: Ks, loginPageInTabBar: js } = function({ pages: t2 = [], subPackages: n2 = [], uniIdRouter: s2 = {}, tabBar: r2 = {} } = e) {
  const { loginPage: i2, needLogin: o2 = [], resToLogin: a2 = true } = s2, { needLoginPage: c2, notNeedLoginPage: u2 } = Es(t2), { needLoginPage: h2, notNeedLoginPage: l2 } = function(e2 = []) {
    const t3 = [], n3 = [];
    return e2.forEach((e3) => {
      const { root: s3, pages: r3 = [] } = e3, { needLoginPage: i3, notNeedLoginPage: o3 } = Es(r3, s3);
      t3.push(...i3), n3.push(...o3);
    }), { needLoginPage: t3, notNeedLoginPage: n3 };
  }(n2);
  return { loginPage: i2, routerNeedLogin: o2, resToLogin: a2, needLoginPage: [...c2, ...h2], notNeedLoginPage: [...u2, ...l2], loginPageInTabBar: Us(i2, r2) };
}();
if (Fs.indexOf(Ds) > -1)
  throw new Error(`Login page [${Ds}] should not be "needLogin", please check your pages.json`);
function $s(e2) {
  const t2 = Rs();
  if ("/" === e2.charAt(0))
    return e2;
  const [n2, s2] = e2.split("?"), r2 = n2.replace(/^\//, "").split("/"), i2 = t2.split("/");
  i2.pop();
  for (let e3 = 0; e3 < r2.length; e3++) {
    const t3 = r2[e3];
    ".." === t3 ? i2.pop() : "." !== t3 && i2.push(t3);
  }
  return "" === i2[0] && i2.shift(), "/" + i2.join("/") + (s2 ? "?" + s2 : "");
}
function Bs(e2, t2) {
  return new RegExp(t2).test(e2);
}
function Ws({ redirect: e2 }) {
  const t2 = xs(e2), n2 = xs(Ds);
  return Rs() !== n2 && t2 !== n2;
}
function Hs({ api: e2, redirect: t2 } = {}) {
  if (!t2 || !Ws({ redirect: t2 }))
    return;
  const n2 = function(e3, t3) {
    return "/" !== e3.charAt(0) && (e3 = "/" + e3), t3 ? e3.indexOf("?") > -1 ? e3 + `&uniIdRedirectUrl=${encodeURIComponent(t3)}` : e3 + `?uniIdRedirectUrl=${encodeURIComponent(t3)}` : e3;
  }(Ds, t2);
  js ? "navigateTo" !== e2 && "redirectTo" !== e2 || (e2 = "switchTab") : "switchTab" === e2 && (e2 = "navigateTo");
  const s2 = { navigateTo: index$1.navigateTo, redirectTo: index$1.redirectTo, switchTab: index$1.switchTab, reLaunch: index$1.reLaunch };
  setTimeout(() => {
    s2[e2]({ url: n2 });
  }, 0);
}
function Js({ url: e2 } = {}) {
  const t2 = { abortLoginPageJump: false, autoToLoginPage: false }, n2 = function() {
    const { token: e3, tokenExpired: t3 } = ae();
    let n3;
    if (e3) {
      if (t3 < Date.now()) {
        const e4 = "uni-id-token-expired";
        n3 = { errCode: e4, errMsg: Ps[e4] };
      }
    } else {
      const e4 = "uni-id-check-token-failed";
      n3 = { errCode: e4, errMsg: Ps[e4] };
    }
    return n3;
  }();
  if (function(e3) {
    const t3 = xs($s(e3));
    return !(Ks.indexOf(t3) > -1) && (Fs.indexOf(t3) > -1 || Ms.some((n3) => Bs(t3, n3) || Bs(e3, n3)));
  }(e2) && n2) {
    n2.uniIdRedirectUrl = e2;
    if (Q(W).length > 0)
      return setTimeout(() => {
        Z(W, n2);
      }, 0), t2.abortLoginPageJump = true, t2;
    t2.autoToLoginPage = true;
  }
  return t2;
}
function zs() {
  const e2 = Ls(), { abortLoginPageJump: t2, autoToLoginPage: n2 } = Js({ url: e2 });
  t2 || n2 && Hs({ api: "redirectTo", redirect: e2 });
}
function Vs() {
  zs();
  const e2 = ["navigateTo", "redirectTo", "reLaunch", "switchTab"];
  for (let t2 = 0; t2 < e2.length; t2++) {
    const n2 = e2[t2];
    index$1.addInterceptor(n2, { invoke(e3) {
      const { abortLoginPageJump: t3, autoToLoginPage: s2 } = Js({ url: e3.url });
      return t3 ? e3 : s2 ? (Hs({ api: n2, redirect: $s(e3.url) }), false) : e3;
    } });
  }
}
function Gs() {
  this.onResponse((e2) => {
    const { type: t2, content: n2 } = e2;
    let s2 = false;
    switch (t2) {
      case "cloudobject":
        s2 = function(e3) {
          if ("object" != typeof e3)
            return false;
          const { errCode: t3 } = e3 || {};
          return t3 in Ps;
        }(n2);
        break;
      case "clientdb":
        s2 = function(e3) {
          if ("object" != typeof e3)
            return false;
          const { errCode: t3 } = e3 || {};
          return t3 in Ts;
        }(n2);
    }
    s2 && function(e3 = {}) {
      const t3 = Q(W);
      ne().then(() => {
        const n3 = Ls();
        if (n3 && Ws({ redirect: n3 }))
          return t3.length > 0 ? Z(W, Object.assign({ uniIdRedirectUrl: n3 }, e3)) : void (Ds && Hs({ api: "navigateTo", redirect: n3 }));
      });
    }(n2);
  });
}
function Qs(e2) {
  e2.onNeedLogin = function(e3) {
    Y(W, e3);
  }, e2.offNeedLogin = function(e3) {
    X(W, e3);
  }, Ns && (R("_globalUniCloudStatus").needLoginInit || (R("_globalUniCloudStatus").needLoginInit = true, ne().then(() => {
    Vs.call(e2);
  }), qs && Gs.call(e2)));
}
function Ys(e2) {
  e2.onFailover = function(e3) {
    Y(J, e3);
  }, e2.offFailover = function(e3) {
    X(J, e3);
  }, e2.refreshFailoverConfig = function() {
    return e2.config, nn(0), rn();
  }, e2.clearFailoverConfig = function() {
    !function() {
      Qt = null, Yt = 0;
      try {
        ie.removeStorageSync(en("UNICLOUD_FAILOVER_CONFIG")), ie.removeStorageSync(en("UNICLOUD_FAILOVER_LAST_REQUEST"));
      } catch (e3) {
      }
    }();
  };
}
function Xs(e2) {
  !function(e3) {
    e3.onResponse = function(e4) {
      Y(B, e4);
    }, e3.offResponse = function(e4) {
      X(B, e4);
    };
  }(e2), Qs(e2), function(e3) {
    e3.onRefreshToken = function(e4) {
      Y(H, e4);
    }, e3.offRefreshToken = function(e4) {
      X(H, e4);
    };
  }(e2), Ys(e2);
}
const Zs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=", er = /^(?:[A-Za-z\d+/]{4})*?(?:[A-Za-z\d+/]{2}(?:==)?|[A-Za-z\d+/]{3}=?)?$/;
function tr(e2) {
  return decodeURIComponent(function(e3) {
    if (e3 = String(e3).replace(/[\t\n\f\r ]+/g, ""), !er.test(e3))
      throw new Error("Failed to execute 'atob' on 'Window': The string to be decoded is not correctly encoded.");
    var t2;
    e3 += "==".slice(2 - (3 & e3.length));
    for (var n2, s2, r2 = "", i2 = 0; i2 < e3.length; )
      t2 = Zs.indexOf(e3.charAt(i2++)) << 18 | Zs.indexOf(e3.charAt(i2++)) << 12 | (n2 = Zs.indexOf(e3.charAt(i2++))) << 6 | (s2 = Zs.indexOf(e3.charAt(i2++))), r2 += 64 === n2 ? String.fromCharCode(t2 >> 16 & 255) : 64 === s2 ? String.fromCharCode(t2 >> 16 & 255, t2 >> 8 & 255) : String.fromCharCode(t2 >> 16 & 255, t2 >> 8 & 255, 255 & t2);
    return r2;
  }(e2).split("").map(function(e3) {
    return "%" + ("00" + e3.charCodeAt(0).toString(16)).slice(-2);
  }).join(""));
}
function nr() {
  const e2 = ae().token || "", t2 = e2.split(".");
  if (!e2 || 3 !== t2.length)
    return { uid: null, role: [], permission: [], tokenExpired: 0 };
  let n2;
  try {
    n2 = JSON.parse(tr(t2[1]));
  } catch (e3) {
    throw new Error("获取当前用户信息出错，详细错误信息为：" + e3.message);
  }
  return n2.tokenExpired = 1e3 * n2.exp, delete n2.exp, delete n2.iat, n2;
}
var sr = n(function(e2, t2) {
  Object.defineProperty(t2, "__esModule", { value: true });
  const n2 = "chooseAndUploadFile:ok", s2 = "chooseAndUploadFile:fail";
  function r2(e3, t3) {
    return e3.tempFiles.forEach((e4, n3) => {
      e4.name || (e4.name = e4.path.substring(e4.path.lastIndexOf("/") + 1)), t3 && (e4.fileType = t3), e4.cloudPath = Date.now() + "_" + n3 + e4.name.substring(e4.name.lastIndexOf("."));
    }), e3.tempFilePaths || (e3.tempFilePaths = e3.tempFiles.map((e4) => e4.path)), e3;
  }
  function i2(e3, t3, { onChooseFile: s3, onUploadProgress: r3 }) {
    return t3.then((e4) => {
      if (s3) {
        const t4 = s3(e4);
        if (void 0 !== t4)
          return Promise.resolve(t4).then((t5) => void 0 === t5 ? e4 : t5);
      }
      return e4;
    }).then((t4) => false === t4 ? { errMsg: n2, tempFilePaths: [], tempFiles: [] } : function(e4, t5, s4 = 5, r4) {
      (t5 = Object.assign({}, t5)).errMsg = n2;
      const i3 = t5.tempFiles, o2 = i3.length;
      let a2 = 0;
      return new Promise((n3) => {
        for (; a2 < s4; )
          c2();
        function c2() {
          const s5 = a2++;
          if (s5 >= o2)
            return void (!i3.find((e5) => !e5.url && !e5.errMsg) && n3(t5));
          const u2 = i3[s5];
          e4.uploadFile({ provider: u2.provider, filePath: u2.path, cloudPath: u2.cloudPath, fileType: u2.fileType, cloudPathAsRealPath: u2.cloudPathAsRealPath, onUploadProgress(e5) {
            e5.index = s5, e5.tempFile = u2, e5.tempFilePath = u2.path, r4 && r4(e5);
          } }).then((e5) => {
            u2.url = e5.fileID, s5 < o2 && c2();
          }).catch((e5) => {
            u2.errMsg = e5.errMsg || e5.message, s5 < o2 && c2();
          });
        }
      });
    }(e3, t4, 5, r3));
  }
  t2.initChooseAndUploadFile = function(e3) {
    return function(t3 = { type: "all" }) {
      return "image" === t3.type ? i2(e3, function(e4) {
        const { count: t4, sizeType: n3, sourceType: i3 = ["album", "camera"], extension: o2 } = e4;
        return new Promise((e5, a2) => {
          index$1.chooseImage({ count: t4, sizeType: n3, sourceType: i3, extension: o2, success(t5) {
            e5(r2(t5, "image"));
          }, fail(e6) {
            a2({ errMsg: e6.errMsg.replace("chooseImage:fail", s2) });
          } });
        });
      }(t3), t3) : "video" === t3.type ? i2(e3, function(e4) {
        const { camera: t4, compressed: n3, maxDuration: i3, sourceType: o2 = ["album", "camera"], extension: a2 } = e4;
        return new Promise((e5, c2) => {
          index$1.chooseVideo({ camera: t4, compressed: n3, maxDuration: i3, sourceType: o2, extension: a2, success(t5) {
            const { tempFilePath: n4, duration: s3, size: i4, height: o3, width: a3 } = t5;
            e5(r2({ errMsg: "chooseVideo:ok", tempFilePaths: [n4], tempFiles: [{ name: t5.tempFile && t5.tempFile.name || "", path: n4, size: i4, type: t5.tempFile && t5.tempFile.type || "", width: a3, height: o3, duration: s3, fileType: "video", cloudPath: "" }] }, "video"));
          }, fail(e6) {
            c2({ errMsg: e6.errMsg.replace("chooseVideo:fail", s2) });
          } });
        });
      }(t3), t3) : i2(e3, function(e4) {
        const { count: t4, extension: n3 } = e4;
        return new Promise((e5, i3) => {
          let o2 = index$1.chooseFile;
          if ("undefined" != typeof wx$1 && "function" == typeof wx$1.chooseMessageFile && (o2 = wx$1.chooseMessageFile), "function" != typeof o2)
            return i3({ errMsg: s2 + " 请指定 type 类型，该平台仅支持选择 image 或 video。" });
          o2({ type: "all", count: t4, extension: n3, success(t5) {
            e5(r2(t5));
          }, fail(e6) {
            i3({ errMsg: e6.errMsg.replace("chooseFile:fail", s2) });
          } });
        });
      }(t3), t3);
    };
  };
}), rr = t(sr);
const ir = "manual";
function or(e2) {
  return { props: { localdata: { type: Array, default: () => [] }, options: { type: [Object, Array], default: () => ({}) }, spaceInfo: { type: Object, default: () => ({}) }, collection: { type: [String, Array], default: "" }, action: { type: String, default: "" }, field: { type: String, default: "" }, orderby: { type: String, default: "" }, where: { type: [String, Object], default: "" }, pageData: { type: String, default: "add" }, pageCurrent: { type: Number, default: 1 }, pageSize: { type: Number, default: 20 }, getcount: { type: [Boolean, String], default: false }, gettree: { type: [Boolean, String], default: false }, gettreepath: { type: [Boolean, String], default: false }, startwith: { type: String, default: "" }, limitlevel: { type: Number, default: 10 }, groupby: { type: String, default: "" }, groupField: { type: String, default: "" }, distinct: { type: [Boolean, String], default: false }, foreignKey: { type: String, default: "" }, loadtime: { type: String, default: "auto" }, manual: { type: Boolean, default: false } }, data: () => ({ mixinDatacomLoading: false, mixinDatacomHasMore: false, mixinDatacomResData: [], mixinDatacomErrorMessage: "", mixinDatacomPage: {}, mixinDatacomError: null }), created() {
    this.mixinDatacomPage = { current: this.pageCurrent, size: this.pageSize, count: 0 }, this.$watch(() => {
      var e3 = [];
      return ["pageCurrent", "pageSize", "localdata", "collection", "action", "field", "orderby", "where", "getont", "getcount", "gettree", "groupby", "groupField", "distinct"].forEach((t2) => {
        e3.push(this[t2]);
      }), e3;
    }, (e3, t2) => {
      if (this.loadtime === ir)
        return;
      let n2 = false;
      const s2 = [];
      for (let r2 = 2; r2 < e3.length; r2++)
        e3[r2] !== t2[r2] && (s2.push(e3[r2]), n2 = true);
      e3[0] !== t2[0] && (this.mixinDatacomPage.current = this.pageCurrent), this.mixinDatacomPage.size = this.pageSize, this.onMixinDatacomPropsChange(n2, s2);
    });
  }, methods: { onMixinDatacomPropsChange(e3, t2) {
  }, mixinDatacomEasyGet({ getone: e3 = false, success: t2, fail: n2 } = {}) {
    this.mixinDatacomLoading || (this.mixinDatacomLoading = true, this.mixinDatacomErrorMessage = "", this.mixinDatacomError = null, this.mixinDatacomGet().then((n3) => {
      this.mixinDatacomLoading = false;
      const { data: s2, count: r2 } = n3.result;
      this.getcount && (this.mixinDatacomPage.count = r2), this.mixinDatacomHasMore = s2.length < this.pageSize;
      const i2 = e3 ? s2.length ? s2[0] : void 0 : s2;
      this.mixinDatacomResData = i2, t2 && t2(i2);
    }).catch((e4) => {
      this.mixinDatacomLoading = false, this.mixinDatacomErrorMessage = e4, this.mixinDatacomError = e4, n2 && n2(e4);
    }));
  }, mixinDatacomGet(t2 = {}) {
    let n2;
    t2 = t2 || {}, n2 = "undefined" != typeof __uniX && __uniX ? e2.databaseForJQL(this.spaceInfo) : e2.database(this.spaceInfo);
    const s2 = t2.action || this.action;
    s2 && (n2 = n2.action(s2));
    const r2 = t2.collection || this.collection;
    n2 = Array.isArray(r2) ? n2.collection(...r2) : n2.collection(r2);
    const i2 = t2.where || this.where;
    i2 && Object.keys(i2).length && (n2 = n2.where(i2));
    const o2 = t2.field || this.field;
    o2 && (n2 = n2.field(o2));
    const a2 = t2.foreignKey || this.foreignKey;
    a2 && (n2 = n2.foreignKey(a2));
    const c2 = t2.groupby || this.groupby;
    c2 && (n2 = n2.groupBy(c2));
    const u2 = t2.groupField || this.groupField;
    u2 && (n2 = n2.groupField(u2));
    true === (void 0 !== t2.distinct ? t2.distinct : this.distinct) && (n2 = n2.distinct());
    const h2 = t2.orderby || this.orderby;
    h2 && (n2 = n2.orderBy(h2));
    const l2 = void 0 !== t2.pageCurrent ? t2.pageCurrent : this.mixinDatacomPage.current, d2 = void 0 !== t2.pageSize ? t2.pageSize : this.mixinDatacomPage.size, p2 = void 0 !== t2.getcount ? t2.getcount : this.getcount, f2 = void 0 !== t2.gettree ? t2.gettree : this.gettree, g2 = void 0 !== t2.gettreepath ? t2.gettreepath : this.gettreepath, m2 = { getCount: p2 }, y2 = { limitLevel: void 0 !== t2.limitlevel ? t2.limitlevel : this.limitlevel, startWith: void 0 !== t2.startwith ? t2.startwith : this.startwith };
    return f2 && (m2.getTree = y2), g2 && (m2.getTreePath = y2), n2 = n2.skip(d2 * (l2 - 1)).limit(d2).get(m2), n2;
  } } };
}
function ar(e2) {
  return function(t2, n2 = {}) {
    n2 = function(e3, t3 = {}) {
      return e3.customUI = t3.customUI || e3.customUI, e3.parseSystemError = t3.parseSystemError || e3.parseSystemError, Object.assign(e3.loadingOptions, t3.loadingOptions), Object.assign(e3.errorOptions, t3.errorOptions), "object" == typeof t3.secretMethods && (e3.secretMethods = t3.secretMethods), e3;
    }({ customUI: false, loadingOptions: { title: "加载中...", mask: true }, errorOptions: { type: "modal", retry: false } }, n2);
    const { customUI: s2, loadingOptions: r2, errorOptions: i2, parseSystemError: o2 } = n2, a2 = !s2;
    return new Proxy({}, { get(s3, c2) {
      switch (c2) {
        case "toString":
          return "[object UniCloudObject]";
        case "toJSON":
          return {};
      }
      return function({ fn: e3, interceptorName: t3, getCallbackArgs: n3 } = {}) {
        return async function(...s4) {
          const r3 = n3 ? n3({ params: s4 }) : {};
          let i3, o3;
          try {
            return await F(K(t3, "invoke"), { ...r3 }), i3 = await e3(...s4), await F(K(t3, "success"), { ...r3, result: i3 }), i3;
          } catch (e4) {
            throw o3 = e4, await F(K(t3, "fail"), { ...r3, error: o3 }), o3;
          } finally {
            await F(K(t3, "complete"), o3 ? { ...r3, error: o3 } : { ...r3, result: i3 });
          }
        };
      }({ fn: async function s4(...h2) {
        let l2;
        a2 && index$1.showLoading({ title: r2.title, mask: r2.mask });
        const d2 = { name: t2, type: u, data: { method: c2, params: h2 } };
        "object" == typeof n2.secretMethods && function(e3, t3) {
          const n3 = t3.data.method, s5 = e3.secretMethods || {}, r3 = s5[n3] || s5["*"];
          r3 && (t3.secretType = r3);
        }(n2, d2);
        let p2 = false;
        try {
          l2 = await e2.callFunction(d2);
        } catch (e3) {
          p2 = true, l2 = { result: new re(e3) };
        }
        const { errSubject: f2, errCode: g2, errMsg: m2, newToken: y2 } = l2.result || {};
        if (a2 && index$1.hideLoading(), y2 && y2.token && y2.tokenExpired && (ce(y2), Z(H, { ...y2 })), g2) {
          let e3 = m2;
          if (p2 && o2) {
            e3 = (await o2({ objectName: t2, methodName: c2, params: h2, errSubject: f2, errCode: g2, errMsg: m2 })).errMsg || m2;
          }
          if (a2)
            if ("toast" === i2.type)
              index$1.showToast({ title: e3, icon: "none" });
            else {
              if ("modal" !== i2.type)
                throw new Error(`Invalid errorOptions.type: ${i2.type}`);
              {
                const { confirm: t3 } = await async function({ title: e4, content: t4, showCancel: n4, cancelText: s5, confirmText: r3 } = {}) {
                  return new Promise((i3, o3) => {
                    index$1.showModal({ title: e4, content: t4, showCancel: n4, cancelText: s5, confirmText: r3, success(e5) {
                      i3(e5);
                    }, fail() {
                      i3({ confirm: false, cancel: true });
                    } });
                  });
                }({ title: "提示", content: e3, showCancel: i2.retry, cancelText: "取消", confirmText: i2.retry ? "重试" : "确定" });
                if (i2.retry && t3)
                  return s4(...h2);
              }
            }
          const n3 = new re({ subject: f2, code: g2, message: m2, requestId: l2.requestId });
          throw n3.detail = l2.result, Z(B, { type: G, content: n3 }), n3;
        }
        return Z(B, { type: G, content: l2.result }), l2.result;
      }, interceptorName: "callObject", getCallbackArgs: function({ params: e3 } = {}) {
        return { objectName: t2, methodName: c2, params: e3 };
      } });
    } });
  };
}
function cr(e2) {
  return R("_globalUniCloudSecureNetworkCache__{spaceId}".replace("{spaceId}", e2.config.spaceId));
}
async function ur({ openid: e2, callLoginByWeixin: t2 = false } = {}) {
  const n2 = cr(this);
  if (e2 && t2)
    throw new Error("[SecureNetwork] openid and callLoginByWeixin cannot be passed at the same time");
  if (e2)
    return n2.mpWeixinOpenid = e2, {};
  const s2 = await new Promise((e3, t3) => {
    index$1.login({ success(t4) {
      e3(t4.code);
    }, fail(e4) {
      t3(new Error(e4.errMsg));
    } });
  }), r2 = this.importObject("uni-id-co", { customUI: true });
  return await r2.secureNetworkHandshakeByWeixin({ code: s2, callLoginByWeixin: t2 }), n2.mpWeixinCode = s2, { code: s2 };
}
async function hr(e2) {
  const t2 = cr(this);
  return t2.initPromise || (t2.initPromise = ur.call(this, e2).then((e3) => e3).catch((e3) => {
    throw delete t2.initPromise, e3;
  })), t2.initPromise;
}
function lr(e2) {
  return function({ openid: t2, callLoginByWeixin: n2 = false } = {}) {
    return hr.call(e2, { openid: t2, callLoginByWeixin: n2 });
  };
}
function dr(e2) {
  !function(e3) {
    pe = e3;
  }(e2);
}
function pr(e2) {
  const t2 = wx$1.canIUse("getAppBaseInfo"), n2 = { getAppBaseInfo: t2 ? index$1.getAppBaseInfo : index$1.getSystemInfo, getPushClientId: index$1.getPushClientId };
  return function(s2) {
    return new Promise((r2, i2) => {
      t2 && "getAppBaseInfo" === e2 ? r2(n2[e2]()) : n2[e2]({ ...s2, success(e3) {
        r2(e3);
      }, fail(e3) {
        i2(e3);
      } });
    });
  };
}
class fr extends class {
  constructor() {
    this._callback = {};
  }
  addListener(e2, t2) {
    this._callback[e2] || (this._callback[e2] = []), this._callback[e2].push(t2);
  }
  on(e2, t2) {
    return this.addListener(e2, t2);
  }
  removeListener(e2, t2) {
    if (!t2)
      throw new Error('The "listener" argument must be of type function. Received undefined');
    const n2 = this._callback[e2];
    if (!n2)
      return;
    const s2 = function(e3, t3) {
      for (let n3 = e3.length - 1; n3 >= 0; n3--)
        if (e3[n3] === t3)
          return n3;
      return -1;
    }(n2, t2);
    n2.splice(s2, 1);
  }
  off(e2, t2) {
    return this.removeListener(e2, t2);
  }
  removeAllListener(e2) {
    delete this._callback[e2];
  }
  emit(e2, ...t2) {
    const n2 = this._callback[e2];
    if (n2)
      for (let e3 = 0; e3 < n2.length; e3++)
        n2[e3](...t2);
  }
} {
  constructor() {
    super(), this._uniPushMessageCallback = this._receivePushMessage.bind(this), this._currentMessageId = -1, this._payloadQueue = [];
  }
  init() {
    return Promise.all([pr("getAppBaseInfo")(), pr("getPushClientId")()]).then(([{ appId: e2 } = {}, { cid: t2 } = {}] = []) => {
      if (!e2)
        throw new Error("Invalid appId, please check the manifest.json file");
      if (!t2)
        throw new Error("Invalid push client id");
      this._appId = e2, this._pushClientId = t2, this._seqId = Date.now() + "-" + Math.floor(9e5 * Math.random() + 1e5), this.emit("open"), this._initMessageListener();
    }, (e2) => {
      throw this.emit("error", e2), this.close(), e2;
    });
  }
  async open() {
    return this.init();
  }
  _isUniCloudSSE(e2) {
    if ("receive" !== e2.type)
      return false;
    const t2 = e2 && e2.data && e2.data.payload;
    return !(!t2 || "UNI_CLOUD_SSE" !== t2.channel || t2.seqId !== this._seqId);
  }
  _receivePushMessage(e2) {
    if (!this._isUniCloudSSE(e2))
      return;
    const t2 = e2 && e2.data && e2.data.payload, { action: n2, messageId: s2, message: r2 } = t2;
    this._payloadQueue.push({ action: n2, messageId: s2, message: r2 }), this._consumMessage();
  }
  _consumMessage() {
    for (; ; ) {
      const e2 = this._payloadQueue.find((e3) => e3.messageId === this._currentMessageId + 1);
      if (!e2)
        break;
      this._currentMessageId++, this._parseMessagePayload(e2);
    }
  }
  _parseMessagePayload(e2) {
    const { action: t2, messageId: n2, message: s2 } = e2;
    "end" === t2 ? this._end({ messageId: n2, message: s2 }) : "message" === t2 && this._appendMessage({ messageId: n2, message: s2 });
  }
  _appendMessage({ messageId: e2, message: t2 } = {}) {
    this.emit("message", t2);
  }
  _end({ messageId: e2, message: t2 } = {}) {
    this.emit("end", t2), this.close();
  }
  _initMessageListener() {
    index$1.onPushMessage(this._uniPushMessageCallback);
  }
  _destroy() {
    index$1.offPushMessage(this._uniPushMessageCallback);
  }
  toJSON() {
    return { appId: this._appId, pushClientId: this._pushClientId, seqId: this._seqId };
  }
  close() {
    this._destroy(), this.emit("close");
  }
}
async function gr(e2) {
  const t2 = e2.__dev__;
  if (!t2.debugInfo)
    return;
  const { address: n2, servePort: s2 } = t2.debugInfo, { address: r2 } = await Lt(n2, s2);
  if (r2)
    return t2.localAddress = r2, void (t2.localPort = s2);
  const i2 = console["warn"];
  let o2 = "";
  if ("remote" === t2.debugInfo.initialLaunchType ? (t2.debugInfo.forceRemote = true, o2 = "当前客户端和HBuilderX不在同一局域网下（或其他网络原因无法连接HBuilderX），uniCloud本地调试服务不对当前客户端生效。\n- 如果不使用uniCloud本地调试服务，请直接忽略此信息。\n- 如需使用uniCloud本地调试服务，请将客户端与主机连接到同一局域网下并重新运行到客户端。") : o2 = "无法连接uniCloud本地调试服务，请检查当前客户端是否与主机在同一局域网下。\n- 如需使用uniCloud本地调试服务，请将客户端与主机连接到同一局域网下并重新运行到客户端。", o2 += "\n- 如果在HBuilderX开启的状态下切换过网络环境，请重启HBuilderX后再试\n- 检查系统防火墙是否拦截了HBuilderX自带的nodejs\n- 检查是否错误的使用拦截器修改uni.request方法的参数", 0 === T.indexOf("mp-") && (o2 += "\n- 小程序中如何使用uniCloud，请参考：https://uniapp.dcloud.net.cn/uniCloud/publish.html#useinmp"), !t2.debugInfo.forceRemote)
    throw new Error(o2);
  i2(o2);
}
function mr(e2) {
  e2._initPromiseHub || (e2._initPromiseHub = new v({ createPromise: function() {
    let t2 = Promise.resolve();
    var n2;
    n2 = 1, t2 = new Promise((e3) => {
      setTimeout(() => {
        e3();
      }, n2);
    });
    const s2 = e2.auth();
    return t2.then(() => s2.getLoginState()).then((e3) => e3 ? Promise.resolve() : s2.signInAnonymously());
  } }));
}
const yr = { tcb: Et, tencent: Et, aliyun: ye, private: Nt, dcloud: Nt, alipay: zt };
let _r = new class {
  init(e2) {
    let t2 = {};
    const n2 = yr[e2.provider];
    if (!n2)
      throw new Error("未提供正确的provider参数");
    t2 = n2.init(e2), function(e3) {
      const t3 = {};
      e3.__dev__ = t3, t3.debugLog = "mp-harmony" === T;
      const n3 = C;
      n3 && !n3.code && (t3.debugInfo = n3);
      const s2 = new v({ createPromise: function() {
        return gr(e3);
      } });
      t3.initLocalNetwork = function() {
        return s2.exec();
      };
    }(t2), mr(t2), ls(t2), function(e3) {
      const t3 = e3.uploadFile;
      e3.uploadFile = function(e4) {
        return t3.call(this, e4);
      };
    }(t2), function(e3) {
      e3.database = function(t3) {
        if (t3 && Object.keys(t3).length > 0)
          return e3.init(t3).database();
        if (this._database)
          return this._database;
        const n3 = Ss(bs, { uniClient: e3 });
        return this._database = n3, n3;
      }, e3.databaseForJQL = function(t3) {
        if (t3 && Object.keys(t3).length > 0)
          return e3.init(t3).databaseForJQL();
        if (this._databaseForJQL)
          return this._databaseForJQL;
        const n3 = Ss(bs, { uniClient: e3, isJQL: true });
        return this._databaseForJQL = n3, n3;
      };
    }(t2), function(e3) {
      e3.getCurrentUserInfo = nr, e3.chooseAndUploadFile = rr.initChooseAndUploadFile(e3), Object.assign(e3, { get mixinDatacom() {
        return or(e3);
      } }), e3.SSEChannel = fr, e3.initSecureNetworkByWeixin = lr(e3), e3.setCustomClientInfo = dr, e3.importObject = ar(e3);
    }(t2);
    return ["callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile", "chooseAndUploadFile"].forEach((e3) => {
      if (!t2[e3])
        return;
      const n3 = t2[e3];
      t2[e3] = function() {
        return n3.apply(t2, Array.from(arguments));
      }, t2[e3] = (/* @__PURE__ */ function(e4, t3) {
        return function(n4) {
          let s2 = false;
          if ("callFunction" === t3) {
            const e5 = n4 && n4.type || c;
            s2 = e5 !== c;
          }
          const r2 = "callFunction" === t3 && !s2, i2 = this._initPromiseHub.exec();
          n4 = n4 || {};
          const { success: o2, fail: a2, complete: u2 } = se(n4), h2 = i2.then(() => s2 ? Promise.resolve() : F(K(t3, "invoke"), n4)).then(() => e4.call(this, n4)).then((e5) => s2 ? Promise.resolve(e5) : F(K(t3, "success"), e5).then(() => F(K(t3, "complete"), e5)).then(() => (r2 && Z(B, { type: V, content: e5 }), Promise.resolve(e5))), (e5) => s2 ? Promise.reject(e5) : F(K(t3, "fail"), e5).then(() => F(K(t3, "complete"), e5)).then(() => (Z(B, { type: V, content: e5 }), Promise.reject(e5))));
          if (!(o2 || a2 || u2))
            return h2;
          h2.then((e5) => {
            o2 && o2(e5), u2 && u2(e5), r2 && Z(B, { type: V, content: e5 });
          }, (e5) => {
            a2 && a2(e5), u2 && u2(e5), r2 && Z(B, { type: V, content: e5 });
          });
        };
      }(t2[e3], e3)).bind(t2);
    }), t2.init = this.init, t2;
  }
}();
(() => {
  const e2 = Array.isArray(P) ? P.length : 0, t2 = function() {
    const e3 = Zt(), t3 = tn();
    return t3 && t3.enable && g(t3.space) ? t3.space : e3;
  }();
  if (1 === e2)
    _r = _r.init(t2), _r._isDefault = true;
  else {
    const t3 = ["database", "getCurrentUserInfo", "importObject"];
    let n2;
    n2 = e2 > 0 ? "应用有多个服务空间，请通过uniCloud.init方法指定要使用的服务空间" : "应用未关联服务空间，请在uniCloud目录右键关联服务空间", [...["auth", "callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile"], ...t3].forEach((e3) => {
      _r[e3] = function() {
        if (console.error(n2), -1 === t3.indexOf(e3))
          return Promise.reject(new re({ code: "SYS_ERR", message: n2 }));
        console.error(n2);
      };
    });
  }
  if (Object.assign(_r, { get mixinDatacom() {
    return or(_r);
  } }), Xs(_r), _r.addInterceptor = M, _r.removeInterceptor = q, _r.interceptObject = j, "web" === T)
    ;
  !function() {
    const { failoverEndpoint: e3 } = Zt();
    if (!e3)
      return;
    rn().catch((e4) => {
      console.error("请求故障切换配置失败：", e4);
    });
    const t3 = { fail() {
      const e4 = tn();
      sn(e4 && e4.interval || 0) && rn().catch((e5) => {
        console.error("请求故障切换配置失败：", e5);
      });
    } };
    M("callFunction", t3), M("database", t3), M("uploadFile", t3);
  }();
})();
var wr = _r;
exports.GoEasy = GoEasy;
exports._export_sfc = _export_sfc;
exports.createSSRApp = createSSRApp;
exports.e = e$1;
exports.f = f$1;
exports.hooks = hooks;
exports.index = index;
exports.index$1 = index$1;
exports.n = n$1;
exports.o = o$1;
exports.p = p$1;
exports.resolveComponent = resolveComponent;
exports.s = s$1;
exports.sr = sr$1;
exports.t = t$1;
exports.wr = wr;
exports.wx$1 = wx$1;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/vendor.js.map
