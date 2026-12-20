// ==UserScript==
// @name         X(Twitter) Downloader
// @name:zh-CN   X（Twitter）下载器
// @author       mengshouer
// @version      1.3.3
// @description  For X(Twitter) add download buttons for images and videos. Settings available by hovering mouse to the bottom left corner or via Tampermonkey menu.
// @description:zh-CN  为 X(Twitter) 的图片和视频添加下载按钮。鼠标移入浏览器左下角或油猴菜单可打开设置。
// @include      *://twitter.com/*
// @include      *://*.twitter.com/*
// @include      *://x.com/*
// @include      *://*.x.com/*
// @license      GPL-3.0 License
// @namespace    https://github.com/mengshouer/UserScripts
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @run-at       document-start
// ==/UserScript==

(function() {
  "use strict";
  var n$3, l$4, u$4, t$5, i$4, r$3, o$4, e$3, f$4, c$4, a$4, s$4, h$2, p$4, v$2, y$2, d$3 = {}, w$2 = [], _$2 = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, g$3 = Array.isArray;
  function m$2(n2, l2) {
    for (var u2 in l2) n2[u2] = l2[u2];
    return n2;
  }
  function b$3(n2) {
    n2 && n2.parentNode && n2.parentNode.removeChild(n2);
  }
  function k$2(l2, u2, t2) {
    var i2, r2, o2, e2 = {};
    for (o2 in u2) "key" == o2 ? i2 = u2[o2] : "ref" == o2 ? r2 = u2[o2] : e2[o2] = u2[o2];
    if (arguments.length > 2 && (e2.children = arguments.length > 3 ? n$3.call(arguments, 2) : t2), "function" == typeof l2 && null != l2.defaultProps) for (o2 in l2.defaultProps) void 0 === e2[o2] && (e2[o2] = l2.defaultProps[o2]);
    return x$2(l2, e2, i2, r2, null);
  }
  function x$2(n2, t2, i2, r2, o2) {
    var e2 = { type: n2, props: t2, key: i2, ref: r2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o2 ? ++u$4 : o2, __i: -1, __u: 0 };
    return null == o2 && null != l$4.vnode && l$4.vnode(e2), e2;
  }
  function M() {
    return { current: null };
  }
  function S$1(n2) {
    return n2.children;
  }
  function C$2(n2, l2) {
    this.props = n2, this.context = l2;
  }
  function $(n2, l2) {
    if (null == l2) return n2.__ ? $(n2.__, n2.__i + 1) : null;
    for (var u2; l2 < n2.__k.length; l2++) if (null != (u2 = n2.__k[l2]) && null != u2.__e) return u2.__e;
    return "function" == typeof n2.type ? $(n2) : null;
  }
  function I(n2) {
    if (n2.__P && n2.__d) {
      var u2 = n2.__v, t2 = u2.__e, i2 = [], r2 = [], o2 = m$2({}, u2);
      o2.__v = u2.__v + 1, l$4.vnode && l$4.vnode(o2), q$1(n2.__P, o2, u2, n2.__n, n2.__P.namespaceURI, 32 & u2.__u ? [t2] : null, i2, null == t2 ? $(u2) : t2, !!(32 & u2.__u), r2), o2.__v = u2.__v, o2.__.__k[o2.__i] = o2, D$1(i2, o2, r2), u2.__e = u2.__ = null, o2.__e != t2 && P$2(o2);
    }
  }
  function P$2(n2) {
    if (null != (n2 = n2.__) && null != n2.__c) return n2.__e = n2.__c.base = null, n2.__k.some(function(l2) {
      if (null != l2 && null != l2.__e) return n2.__e = n2.__c.base = l2.__e;
    }), P$2(n2);
  }
  function A$1(n2) {
    (!n2.__d && (n2.__d = true) && i$4.push(n2) && !H.__r++ || r$3 != l$4.debounceRendering) && ((r$3 = l$4.debounceRendering) || o$4)(H);
  }
  function H() {
    try {
      for (var n2, l2 = 1; i$4.length; ) i$4.length > l2 && i$4.sort(e$3), n2 = i$4.shift(), l2 = i$4.length, I(n2);
    } finally {
      i$4.length = H.__r = 0;
    }
  }
  function L(n2, l2, u2, t2, i2, r2, o2, e2, f2, c2, a2) {
    var s2, h2, p2, v2, y2, _2, g2 = t2 && t2.__k || w$2, m2 = l2.length;
    for (f2 = T$2(u2, l2, g2, f2, m2), s2 = 0; s2 < m2; s2++) null != (p2 = u2.__k[s2]) && (h2 = -1 != p2.__i && g2[p2.__i] || d$3, p2.__i = s2, _2 = q$1(n2, p2, h2, i2, r2, o2, e2, f2, c2, a2), v2 = p2.__e, p2.ref && h2.ref != p2.ref && (h2.ref && J(h2.ref, null, p2), a2.push(p2.ref, p2.__c || v2, p2)), null == y2 && null != v2 && (y2 = v2), 4 & p2.__u ? (f2 = j$2(p2, f2, n2), h2.__e && (h2.__e = null)) : "function" == typeof p2.type && void 0 !== _2 ? f2 = _2 : v2 && (f2 = v2.nextSibling), p2.__u &= -7);
    return u2.__e = y2, f2;
  }
  function T$2(n2, l2, u2, t2, i2) {
    var r2, o2, e2, f2, c2, a2 = u2.length, s2 = a2, h2 = 0;
    for (n2.__k = new Array(i2), r2 = 0; r2 < i2; r2++) null != (o2 = l2[r2]) && "boolean" != typeof o2 && "function" != typeof o2 ? ("string" == typeof o2 || "number" == typeof o2 || "bigint" == typeof o2 || o2.constructor == String ? o2 = n2.__k[r2] = x$2(null, o2, null, null, null) : g$3(o2) ? o2 = n2.__k[r2] = x$2(S$1, { children: o2 }, null, null, null) : void 0 === o2.constructor && o2.__b > 0 ? o2 = n2.__k[r2] = x$2(o2.type, o2.props, o2.key, o2.ref ? o2.ref : null, o2.__v) : n2.__k[r2] = o2, f2 = r2 + h2, o2.__ = n2, o2.__b = n2.__b + 1, e2 = null, -1 != (c2 = o2.__i = O$1(o2, u2, f2, s2)) && (s2--, (e2 = u2[c2]) && (e2.__u |= 2)), null == e2 || null == e2.__v ? (-1 == c2 && (i2 > a2 ? h2-- : i2 < a2 && h2++), "function" != typeof o2.type && (o2.__u |= 4)) : c2 != f2 && (c2 == f2 - 1 ? h2-- : c2 == f2 + 1 ? h2++ : (c2 > f2 ? h2-- : h2++, o2.__u |= 4))) : n2.__k[r2] = null;
    if (s2) for (r2 = 0; r2 < a2; r2++) null != (e2 = u2[r2]) && 0 == (2 & e2.__u) && (e2.__e == t2 && (t2 = $(e2)), K(e2, e2));
    return t2;
  }
  function j$2(n2, l2, u2) {
    var t2, i2;
    if ("function" == typeof n2.type) {
      for (t2 = n2.__k, i2 = 0; t2 && i2 < t2.length; i2++) t2[i2] && (t2[i2].__ = n2, l2 = j$2(t2[i2], l2, u2));
      return l2;
    }
    n2.__e != l2 && (l2 && n2.type && !l2.parentNode && (l2 = $(n2)), l2 = u2.insertBefore(n2.__e, l2 || null));
    do {
      l2 = l2 && l2.nextSibling;
    } while (null != l2 && 8 == l2.nodeType);
    return l2;
  }
  function F$1(n2, l2) {
    return l2 = l2 || [], null == n2 || "boolean" == typeof n2 || (g$3(n2) ? n2.some(function(n3) {
      F$1(n3, l2);
    }) : l2.push(n2)), l2;
  }
  function O$1(n2, l2, u2, t2) {
    var i2, r2, o2, e2 = n2.key, f2 = n2.type, c2 = l2[u2], a2 = null != c2 && 0 == (2 & c2.__u);
    if (null === c2 && null == e2 || a2 && e2 == c2.key && f2 == c2.type) return u2;
    if (t2 > (a2 ? 1 : 0)) {
      for (i2 = u2 - 1, r2 = u2 + 1; i2 >= 0 || r2 < l2.length; ) if (null != (c2 = l2[o2 = i2 >= 0 ? i2-- : r2++]) && 0 == (2 & c2.__u) && e2 == c2.key && f2 == c2.type) return o2;
    }
    return -1;
  }
  function z$1(n2, l2, u2) {
    "-" == l2[0] ? n2.setProperty(l2, null == u2 ? "" : u2) : n2[l2] = null == u2 ? "" : "number" != typeof u2 || _$2.test(l2) ? u2 : u2 + "px";
  }
  function N(n2, l2, u2, t2, i2) {
    var r2, o2;
    n: if ("style" == l2) if ("string" == typeof u2) n2.style.cssText = u2;
    else {
      if ("string" == typeof t2 && (n2.style.cssText = t2 = ""), t2) for (l2 in t2) u2 && l2 in u2 || z$1(n2.style, l2, "");
      if (u2) for (l2 in u2) t2 && u2[l2] == t2[l2] || z$1(n2.style, l2, u2[l2]);
    }
    else if ("o" == l2[0] && "n" == l2[1]) r2 = l2 != (l2 = l2.replace(s$4, "$1")), o2 = l2.toLowerCase(), l2 = o2 in n2 || "onFocusOut" == l2 || "onFocusIn" == l2 ? o2.slice(2) : l2.slice(2), n2.l || (n2.l = {}), n2.l[l2 + r2] = u2, u2 ? t2 ? u2[a$4] = t2[a$4] : (u2[a$4] = h$2, n2.addEventListener(l2, r2 ? v$2 : p$4, r2)) : n2.removeEventListener(l2, r2 ? v$2 : p$4, r2);
    else {
      if ("http://www.w3.org/2000/svg" == i2) l2 = l2.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != l2 && "height" != l2 && "href" != l2 && "list" != l2 && "form" != l2 && "tabIndex" != l2 && "download" != l2 && "rowSpan" != l2 && "colSpan" != l2 && "role" != l2 && "popover" != l2 && l2 in n2) try {
        n2[l2] = null == u2 ? "" : u2;
        break n;
      } catch (n3) {
      }
      "function" == typeof u2 || (null == u2 || false === u2 && "-" != l2[4] ? n2.removeAttribute(l2) : n2.setAttribute(l2, "popover" == l2 && 1 == u2 ? "" : u2));
    }
  }
  function V(n2) {
    return function(u2) {
      if (this.l) {
        var t2 = this.l[u2.type + n2];
        if (null == u2[c$4]) u2[c$4] = h$2++;
        else if (u2[c$4] < t2[a$4]) return;
        return t2(l$4.event ? l$4.event(u2) : u2);
      }
    };
  }
  function q$1(n2, u2, t2, i2, r2, o2, e2, f2, c2, a2) {
    var s2, h2, p2, v2, y2, d2, _2, k2, x2, M2, I2, P2, A2, H2, T2, j2, F2 = u2.type;
    if (void 0 !== u2.constructor) return null;
    128 & t2.__u && (c2 = !!(32 & t2.__u), o2 = [f2 = u2.__e = t2.__e]), (s2 = l$4.__b) && s2(u2);
    n: if ("function" == typeof F2) {
      h2 = e2.length;
      try {
        if (x2 = u2.props, M2 = F2.prototype && F2.prototype.render, I2 = (s2 = F2.contextType) && i2[s2.__c], P2 = s2 ? I2 ? I2.props.value : s2.__ : i2, t2.__c ? k2 = (p2 = u2.__c = t2.__c).__ = p2.__E : (M2 ? u2.__c = p2 = new F2(x2, P2) : (u2.__c = p2 = new C$2(x2, P2), p2.constructor = F2, p2.render = Q), I2 && I2.sub(p2), p2.state || (p2.state = {}), p2.__n = i2, v2 = p2.__d = true, p2.__h = [], p2._sb = []), M2 && null == p2.__s && (p2.__s = p2.state), M2 && null != F2.getDerivedStateFromProps && (p2.__s == p2.state && (p2.__s = m$2({}, p2.__s)), m$2(p2.__s, F2.getDerivedStateFromProps(x2, p2.__s))), y2 = p2.props, d2 = p2.state, p2.__v = u2, v2) M2 && null == F2.getDerivedStateFromProps && null != p2.componentWillMount && p2.componentWillMount(), M2 && null != p2.componentDidMount && p2.__h.push(p2.componentDidMount);
        else {
          if (M2 && null == F2.getDerivedStateFromProps && x2 !== y2 && null != p2.componentWillReceiveProps && p2.componentWillReceiveProps(x2, P2), u2.__v == t2.__v || !p2.__e && null != p2.shouldComponentUpdate && false === p2.shouldComponentUpdate(x2, p2.__s, P2)) {
            u2.__v != t2.__v && (p2.props = x2, p2.state = p2.__s, p2.__d = false), u2.__e = t2.__e, u2.__k = t2.__k, u2.__k.some(function(n3) {
              n3 && (n3.__ = u2);
            }), w$2.push.apply(p2.__h, p2._sb), p2._sb = [], p2.__h.length && e2.push(p2), f2 = $(t2);
            break n;
          }
          null != p2.componentWillUpdate && p2.componentWillUpdate(x2, p2.__s, P2), M2 && null != p2.componentDidUpdate && p2.__h.push(function() {
            p2.componentDidUpdate(y2, d2, _2);
          });
        }
        if (p2.context = P2, p2.props = x2, p2.__P = n2, p2.__e = false, A2 = l$4.__r, H2 = 0, M2) p2.state = p2.__s, p2.__d = false, A2 && A2(u2), s2 = p2.render(p2.props, p2.state, p2.context), w$2.push.apply(p2.__h, p2._sb), p2._sb = [];
        else do {
          p2.__d = false, A2 && A2(u2), s2 = p2.render(p2.props, p2.state, p2.context), p2.state = p2.__s;
        } while (p2.__d && ++H2 < 25);
        p2.state = p2.__s, null != p2.getChildContext && (i2 = m$2(m$2({}, i2), p2.getChildContext())), M2 && !v2 && null != p2.getSnapshotBeforeUpdate && (_2 = p2.getSnapshotBeforeUpdate(y2, d2)), T2 = null != s2 && s2.type === S$1 && null == s2.key ? E$1(s2.props.children) : s2, f2 = L(n2, g$3(T2) ? T2 : [T2], u2, t2, i2, r2, o2, e2, f2, c2, a2), p2.base = u2.__e, u2.__u &= -161, p2.__h.length && e2.push(p2), k2 && (p2.__E = p2.__ = null);
      } catch (n3) {
        if (e2.length = h2, u2.__v = null, c2 || null != o2) {
          if (n3.then) {
            for (u2.__u |= c2 ? 160 : 128; f2 && 8 == f2.nodeType && f2.nextSibling; ) f2 = f2.nextSibling;
            null != o2 && (o2[o2.indexOf(f2)] = null), u2.__e = f2;
          } else if (null != o2) for (j2 = o2.length; j2--; ) b$3(o2[j2]);
        } else u2.__e = t2.__e;
        null == u2.__k && (u2.__k = t2.__k || []), n3.then || B$1(u2), l$4.__e(n3, u2, t2);
      }
    } else null == o2 && u2.__v == t2.__v ? (u2.__k = t2.__k, u2.__e = t2.__e) : f2 = u2.__e = G(t2.__e, u2, t2, i2, r2, o2, e2, c2, a2);
    return (s2 = l$4.diffed) && s2(u2), 128 & u2.__u ? void 0 : f2;
  }
  function B$1(n2) {
    n2 && (n2.__c && (n2.__c.__e = true), n2.__k && n2.__k.some(B$1));
  }
  function D$1(n2, u2, t2) {
    for (var i2 = 0; i2 < t2.length; i2++) J(t2[i2], t2[++i2], t2[++i2]);
    l$4.__c && l$4.__c(u2, n2), n2.some(function(u3) {
      try {
        n2 = u3.__h, u3.__h = [], n2.some(function(n3) {
          n3.call(u3);
        });
      } catch (n3) {
        l$4.__e(n3, u3.__v);
      }
    });
  }
  function E$1(n2) {
    return "object" != typeof n2 || null == n2 || n2.__b > 0 ? n2 : g$3(n2) ? n2.map(E$1) : void 0 !== n2.constructor ? null : m$2({}, n2);
  }
  function G(u2, t2, i2, r2, o2, e2, f2, c2, a2) {
    var s2, h2, p2, v2, y2, w2, _2, m2 = i2.props || d$3, k2 = t2.props, x2 = t2.type;
    if ("svg" == x2 ? o2 = "http://www.w3.org/2000/svg" : "math" == x2 ? o2 = "http://www.w3.org/1998/Math/MathML" : o2 || (o2 = "http://www.w3.org/1999/xhtml"), null != e2) {
      for (s2 = 0; s2 < e2.length; s2++) if ((y2 = e2[s2]) && "setAttribute" in y2 == !!x2 && (x2 ? y2.localName == x2 : 3 == y2.nodeType)) {
        u2 = y2, e2[s2] = null;
        break;
      }
    }
    if (null == u2) {
      if (null == x2) return document.createTextNode(k2);
      u2 = document.createElementNS(o2, x2, k2.is && k2), c2 && (l$4.__m && l$4.__m(t2, e2), c2 = false), e2 = null;
    }
    if (null == x2) m2 === k2 || c2 && u2.data == k2 || (u2.data = k2);
    else {
      if (e2 = "textarea" == x2 && null != k2.defaultValue ? null : e2 && n$3.call(u2.childNodes), !c2 && null != e2) for (m2 = {}, s2 = 0; s2 < u2.attributes.length; s2++) m2[(y2 = u2.attributes[s2]).name] = y2.value;
      for (s2 in m2) y2 = m2[s2], "dangerouslySetInnerHTML" == s2 ? p2 = y2 : "children" == s2 || s2 in k2 || "value" == s2 && "defaultValue" in k2 || "checked" == s2 && "defaultChecked" in k2 || N(u2, s2, null, y2, o2);
      for (s2 in k2) y2 = k2[s2], "children" == s2 ? v2 = y2 : "dangerouslySetInnerHTML" == s2 ? h2 = y2 : "value" == s2 ? w2 = y2 : "checked" == s2 ? _2 = y2 : c2 && "function" != typeof y2 || m2[s2] === y2 || N(u2, s2, y2, m2[s2], o2);
      if (h2) c2 || p2 && (h2.__html == p2.__html || h2.__html == u2.innerHTML) || (u2.innerHTML = h2.__html), t2.__k = [];
      else if (p2 && (u2.innerHTML = ""), L("template" == t2.type ? u2.content : u2, g$3(v2) ? v2 : [v2], t2, i2, r2, "foreignObject" == x2 ? "http://www.w3.org/1999/xhtml" : o2, e2, f2, e2 ? e2[0] : i2.__k && $(i2, 0), c2, a2), null != e2) for (s2 = e2.length; s2--; ) b$3(e2[s2]);
      c2 && "textarea" != x2 || (s2 = "value", "progress" == x2 && null == w2 ? u2.removeAttribute("value") : null != w2 && (w2 !== u2[s2] || "progress" == x2 && !w2 || "option" == x2 && w2 != m2[s2]) && N(u2, s2, w2, m2[s2], o2), s2 = "checked", null != _2 && _2 != u2[s2] && N(u2, s2, _2, m2[s2], o2));
    }
    return u2;
  }
  function J(n2, u2, t2) {
    try {
      if ("function" == typeof n2) {
        var i2 = "function" == typeof n2.__u;
        i2 && n2.__u(), i2 && null == u2 || (n2.__u = n2(u2));
      } else n2.current = u2;
    } catch (n3) {
      l$4.__e(n3, t2);
    }
  }
  function K(n2, u2, t2) {
    var i2, r2;
    if (l$4.unmount && l$4.unmount(n2), (i2 = n2.ref) && (i2.current && i2.current != n2.__e || J(i2, null, u2)), null != (i2 = n2.__c)) {
      if (i2.componentWillUnmount) try {
        i2.componentWillUnmount();
      } catch (n3) {
        l$4.__e(n3, u2);
      }
      i2.base = i2.__P = i2.__n = null;
    }
    if (i2 = n2.__k) for (r2 = 0; r2 < i2.length; r2++) i2[r2] && K(i2[r2], u2, t2 || "function" != typeof n2.type);
    t2 || b$3(n2.__e), n2.__c = n2.__ = n2.__e = void 0;
  }
  function Q(n2, l2, u2) {
    return this.constructor(n2, u2);
  }
  function R(u2, t2, i2) {
    var r2, o2, e2, f2;
    t2 == document && (t2 = document.documentElement), l$4.__ && l$4.__(u2, t2), o2 = (r2 = "function" == typeof i2) ? null : i2 && i2.__k || t2.__k, e2 = [], f2 = [], q$1(t2, u2 = (!r2 && i2 || t2).__k = k$2(S$1, null, [u2]), o2 || d$3, d$3, t2.namespaceURI, !r2 && i2 ? [i2] : o2 ? null : t2.firstChild ? n$3.call(t2.childNodes) : null, e2, !r2 && i2 ? i2 : o2 ? o2.__e : t2.firstChild, r2, f2), D$1(e2, u2, f2), u2.props.children = null;
  }
  function U(n2, l2) {
    R(n2, l2, U);
  }
  function W(l2, u2, t2) {
    var i2, r2, o2, e2, f2 = m$2({}, l2.props);
    for (o2 in l2.type && l2.type.defaultProps && (e2 = l2.type.defaultProps), u2) "key" == o2 ? i2 = u2[o2] : "ref" == o2 ? r2 = u2[o2] : f2[o2] = void 0 === u2[o2] && null != e2 ? e2[o2] : u2[o2];
    return arguments.length > 2 && (f2.children = arguments.length > 3 ? n$3.call(arguments, 2) : t2), x$2(l2.type, f2, i2 || l2.key, r2 || l2.ref, null);
  }
  function X(n2) {
    function l2(n3) {
      var u2, t2;
      return this.getChildContext || (u2 = /* @__PURE__ */ new Set(), (t2 = {})[l2.__c] = this, this.getChildContext = function() {
        return t2;
      }, this.componentWillUnmount = function() {
        u2 = null;
      }, this.shouldComponentUpdate = function(n4) {
        this.props.value != n4.value && u2.forEach(function(n5) {
          n5.__e = true, A$1(n5);
        });
      }, this.sub = function(n4) {
        u2.add(n4);
        var l3 = n4.componentWillUnmount;
        n4.componentWillUnmount = function() {
          u2 && u2.delete(n4), l3 && l3.call(n4);
        };
      }), n3.children;
    }
    return l2.__c = "__cC" + y$2++, l2.__ = n2, l2.Provider = l2.__l = (l2.Consumer = function(n3, l3) {
      return n3.children(l3);
    }).contextType = l2, l2;
  }
  n$3 = w$2.slice, l$4 = { __e: function(n2, l2, u2, t2) {
    for (var i2, r2, o2; l2 = l2.__; ) if ((i2 = l2.__c) && !i2.__) try {
      if ((r2 = i2.constructor) && null != r2.getDerivedStateFromError && (i2.setState(r2.getDerivedStateFromError(n2)), o2 = i2.__d), null != i2.componentDidCatch && (i2.componentDidCatch(n2, t2 || {}), o2 = i2.__d), o2) return i2.__E = i2;
    } catch (l3) {
      n2 = l3;
    }
    throw n2;
  } }, u$4 = 0, t$5 = function(n2) {
    return null != n2 && void 0 === n2.constructor;
  }, C$2.prototype.setState = function(n2, l2) {
    var u2;
    u2 = null != this.__s && this.__s != this.state ? this.__s : this.__s = m$2({}, this.state), "function" == typeof n2 && (n2 = n2(m$2({}, u2), this.props)), n2 && m$2(u2, n2), null != n2 && this.__v && (l2 && this._sb.push(l2), A$1(this));
  }, C$2.prototype.forceUpdate = function(n2) {
    this.__v && (this.__e = true, n2 && this.__h.push(n2), A$1(this));
  }, C$2.prototype.render = S$1, i$4 = [], o$4 = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e$3 = function(n2, l2) {
    return n2.__v.__b - l2.__v.__b;
  }, H.__r = 0, f$4 = Math.random().toString(8), c$4 = "__d" + f$4, a$4 = "__a" + f$4, s$4 = /(PointerCapture)$|Capture$/i, h$2 = 0, p$4 = V(false), v$2 = V(true), y$2 = 0;
  var t$4 = /["&<]/;
  function n$2(r2) {
    if (0 === r2.length || false === t$4.test(r2)) return r2;
    for (var e2 = 0, n2 = 0, o2 = "", f2 = ""; n2 < r2.length; n2++) {
      switch (r2.charCodeAt(n2)) {
        case 34:
          f2 = "&quot;";
          break;
        case 38:
          f2 = "&amp;";
          break;
        case 60:
          f2 = "&lt;";
          break;
        default:
          continue;
      }
      n2 !== e2 && (o2 += r2.slice(e2, n2)), o2 += f2, e2 = n2 + 1;
    }
    return n2 !== e2 && (o2 += r2.slice(e2, n2)), o2;
  }
  var o$3 = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, f$3 = 0, i$3 = Array.isArray;
  function u$3(e2, t2, n2, o2, i2, u2) {
    t2 || (t2 = {});
    var a2, c2, p2 = t2;
    if ("ref" in p2) for (c2 in p2 = {}, t2) "ref" == c2 ? a2 = t2[c2] : p2[c2] = t2[c2];
    var l2 = { type: e2, props: p2, key: n2, ref: a2, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f$3, __i: -1, __u: 0, __source: i2, __self: u2 };
    if ("function" == typeof e2 && (a2 = e2.defaultProps)) for (c2 in a2) void 0 === p2[c2] && (p2[c2] = a2[c2]);
    return l$4.vnode && l$4.vnode(l2), l2;
  }
  function a$3(r2) {
    var t2 = u$3(S$1, { tpl: r2, exprs: [].slice.call(arguments, 1) });
    return t2.key = t2.__v, t2;
  }
  var c$3 = {}, p$3 = /[A-Z]/g;
  function l$3(e2, t2) {
    if (l$4.attr) {
      var f2 = l$4.attr(e2, t2);
      if ("string" == typeof f2) return f2;
    }
    if (t2 = (function(r2) {
      return null !== r2 && "object" == typeof r2 && "function" == typeof r2.valueOf ? r2.valueOf() : r2;
    })(t2), "ref" === e2 || "key" === e2) return "";
    if ("style" === e2 && "object" == typeof t2) {
      var i2 = "";
      for (var u2 in t2) {
        var a2 = t2[u2];
        if (null != a2 && "" !== a2) {
          var l2 = "-" == u2[0] ? u2 : c$3[u2] || (c$3[u2] = u2.replace(p$3, "-$&").toLowerCase()), s2 = ";";
          "number" != typeof a2 || l2.startsWith("--") || o$3.test(l2) || (s2 = "px;"), i2 = i2 + l2 + ":" + a2 + s2;
        }
      }
      return e2 + '="' + n$2(i2) + '"';
    }
    return null == t2 || false === t2 || "function" == typeof t2 || "object" == typeof t2 ? "" : true === t2 ? e2 : e2 + '="' + n$2("" + t2) + '"';
  }
  function s$3(r2) {
    if (null == r2 || "boolean" == typeof r2 || "function" == typeof r2) return null;
    if ("object" == typeof r2) {
      if (void 0 === r2.constructor) return r2;
      if (i$3(r2)) {
        for (var e2 = 0; e2 < r2.length; e2++) r2[e2] = s$3(r2[e2]);
        return r2;
      }
    }
    return n$2("" + r2);
  }
  var t$3, r$2, u$2, i$2, o$2 = 0, f$2 = [], c$2 = l$4, e$2 = c$2.__b, a$2 = c$2.__r, v$1 = c$2.diffed, l$2 = c$2.__c, m$1 = c$2.unmount, p$2 = c$2.__;
  function s$2(n2, t2) {
    c$2.__h && c$2.__h(r$2, n2, o$2 || t2), o$2 = 0;
    var u2 = r$2.__H || (r$2.__H = { __: [], __h: [] });
    return n2 >= u2.__.length && u2.__.push({}), u2.__[n2];
  }
  function d$2(n2) {
    return o$2 = 1, y$1(D, n2);
  }
  function y$1(n2, u2, i2) {
    var o2 = s$2(t$3++, 2);
    if (o2.t = n2, !o2.__c && (o2.__ = [i2 ? i2(u2) : D(void 0, u2), function(n3) {
      var t2 = o2.__N ? o2.__N[0] : o2.__[0], r2 = o2.t(t2, n3);
      t2 !== r2 && (o2.__N = [r2, o2.__[1]], o2.__c.setState({}));
    }], o2.__c = r$2, !r$2.__f)) {
      var f2 = function(n3, t2, r2) {
        if (!o2.__c.__H) return true;
        var u3 = false, i3 = o2.__c.props !== n3;
        if (o2.__c.__H.__.some(function(n4) {
          if (n4.__N) {
            u3 = true;
            var t3 = n4.__[0];
            n4.__ = n4.__N, n4.__N = void 0, t3 !== n4.__[0] && (i3 = true);
          }
        }), c2) {
          var f3 = c2.call(this, n3, t2, r2);
          return u3 ? f3 || i3 : f3;
        }
        return !u3 || i3;
      };
      r$2.__f = true;
      var c2 = r$2.shouldComponentUpdate, e2 = r$2.componentWillUpdate;
      r$2.componentWillUpdate = function(n3, t2, r2) {
        if (this.__e) {
          var u3 = c2;
          c2 = void 0, f2(n3, t2, r2), c2 = u3;
        }
        e2 && e2.call(this, n3, t2, r2);
      }, r$2.shouldComponentUpdate = f2;
    }
    return o2.__N || o2.__;
  }
  function h$1(n2, u2) {
    var i2 = s$2(t$3++, 3);
    !c$2.__s && C$1(i2.__H, u2) && (i2.__ = n2, i2.u = u2, r$2.__H.__h.push(i2));
  }
  function _$1(n2, u2) {
    var i2 = s$2(t$3++, 4);
    !c$2.__s && C$1(i2.__H, u2) && (i2.__ = n2, i2.u = u2, r$2.__h.push(i2));
  }
  function A(n2) {
    return o$2 = 5, T$1(function() {
      return { current: n2 };
    }, []);
  }
  function F(n2, t2, r2) {
    o$2 = 6, _$1(function() {
      if ("function" == typeof n2) {
        var r3 = n2(t2());
        return function() {
          n2(null), r3 && "function" == typeof r3 && r3();
        };
      }
      if (n2) return n2.current = t2(), function() {
        return n2.current = null;
      };
    }, null == r2 ? r2 : r2.concat(n2));
  }
  function T$1(n2, r2) {
    var u2 = s$2(t$3++, 7);
    return C$1(u2.__H, r2) && (u2.__ = n2(), u2.__H = r2, u2.__h = n2), u2.__;
  }
  function q(n2, t2) {
    return o$2 = 8, T$1(function() {
      return n2;
    }, t2);
  }
  function x$1(n2) {
    var u2 = r$2.context[n2.__c], i2 = s$2(t$3++, 9);
    return i2.c = n2, u2 ? (null == i2.__ && (i2.__ = true, u2.sub(r$2)), u2.props.value) : n2.__;
  }
  function P$1(n2, t2) {
    c$2.useDebugValue && c$2.useDebugValue(t2 ? t2(n2) : n2);
  }
  function b$2(n2) {
    var u2 = s$2(t$3++, 10), i2 = d$2();
    return u2.__ = n2, r$2.componentDidCatch || (r$2.componentDidCatch = function(n3, t2) {
      u2.__ && u2.__(n3, t2), i2[1](n3);
    }), [i2[0], function() {
      i2[1](void 0);
    }];
  }
  function g$2() {
    var n2 = s$2(t$3++, 11);
    if (!n2.__) {
      for (var u2 = r$2.__v; null !== u2 && !u2.__m && null !== u2.__; ) u2 = u2.__;
      var i2 = u2.__m || (u2.__m = [0, 0]);
      n2.__ = "P" + i2[0] + "-" + i2[1]++;
    }
    return n2.__;
  }
  function j$1() {
    for (var n2; n2 = f$2.shift(); ) {
      var t2 = n2.__H;
      if (n2.__P && t2) try {
        t2.__h.some(z), t2.__h.some(B), t2.__h = [];
      } catch (r2) {
        t2.__h = [], c$2.__e(r2, n2.__v);
      }
    }
  }
  c$2.__b = function(n2) {
    r$2 = null, e$2 && e$2(n2);
  }, c$2.__ = function(n2, t2) {
    n2 && t2.__k && t2.__k.__m && (n2.__m = t2.__k.__m), p$2 && p$2(n2, t2);
  }, c$2.__r = function(n2) {
    a$2 && a$2(n2), t$3 = 0;
    var i2 = (r$2 = n2.__c).__H;
    i2 && (u$2 === r$2 ? (i2.__h = [], r$2.__h = [], i2.__.some(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })) : (i2.__h.some(z), i2.__h.some(B), i2.__h = [], t$3 = 0)), u$2 = r$2;
  }, c$2.diffed = function(n2) {
    v$1 && v$1(n2);
    var t2 = n2.__c;
    t2 && t2.__H && (t2.__H.__h.length && (1 !== f$2.push(t2) && i$2 === c$2.requestAnimationFrame || ((i$2 = c$2.requestAnimationFrame) || w$1)(j$1)), t2.__H.__.some(function(n3) {
      n3.u && (n3.__H = n3.u, n3.u = void 0);
    })), u$2 = r$2 = null;
  }, c$2.__c = function(n2, t2) {
    t2.some(function(n3) {
      try {
        n3.__h.some(z), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || B(n4);
        });
      } catch (r2) {
        t2.some(function(n4) {
          n4.__h && (n4.__h = []);
        }), t2 = [], c$2.__e(r2, n3.__v);
      }
    }), l$2 && l$2(n2, t2);
  }, c$2.unmount = function(n2) {
    m$1 && m$1(n2);
    var t2, r2 = n2.__c;
    r2 && r2.__H && (r2.__H.__.some(function(n3) {
      try {
        z(n3);
      } catch (n4) {
        t2 = n4;
      }
    }), r2.__H = void 0, t2 && c$2.__e(t2, r2.__v));
  };
  var k$1 = "function" == typeof requestAnimationFrame;
  function w$1(n2) {
    var t2, r2 = function() {
      clearTimeout(u2), k$1 && cancelAnimationFrame(t2), setTimeout(n2);
    }, u2 = setTimeout(r2, 35);
    k$1 && (t2 = requestAnimationFrame(r2));
  }
  function z(n2) {
    var t2 = r$2, u2 = n2.__c;
    "function" == typeof u2 && (n2.__c = void 0, u2()), r$2 = t2;
  }
  function B(n2) {
    var t2 = r$2;
    n2.__c = n2.__(), r$2 = t2;
  }
  function C$1(n2, t2) {
    return !n2 || n2.length !== t2.length || t2.some(function(t3, r2) {
      return t3 !== n2[r2];
    });
  }
  function D(n2, t2) {
    return "function" == typeof t2 ? t2(n2) : t2;
  }
  const STORAGE_KEY$1 = "m-userscript-settings";
  const OPEN_SETTINGS_EVENT = "m-open-settings-panel";
  const SETTINGS_CHANGE_EVENT = `${STORAGE_KEY$1}-changed`;
  const DEFAULT_MESSAGE_SETTINGS = {
    messagePlacement: "top",
    messageAlertDuration: "3000"
  };
  class StorageManager {
    constructor(storageKey, defaultSettings) {
      this.storageKey = storageKey;
      this.defaultSettings = defaultSettings;
    }
    /**
     * 加载设置
     */
    loadSettings() {
      try {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
          const parsed = JSON.parse(stored);
          return { ...this.defaultSettings, ...parsed };
        }
      } catch (error2) {
        /* @__PURE__ */ console.debug("Failed to load settings:", error2);
      }
      return { ...this.defaultSettings };
    }
    /**
     * 保存设置
     */
    saveSettings(newSettings) {
      const currentSettings = this.loadSettings();
      const updatedSettings = { ...currentSettings, ...newSettings };
      try {
        localStorage.setItem(this.storageKey, JSON.stringify(updatedSettings));
      } catch (error2) {
        /* @__PURE__ */ console.debug("Failed to save settings:", error2);
      }
      return updatedSettings;
    }
    /**
     * 重置为默认设置
     */
    resetSettings() {
      try {
        localStorage.removeItem(this.storageKey);
      } catch (error2) {
        /* @__PURE__ */ console.debug("Failed to reset settings:", error2);
      }
      return { ...this.defaultSettings };
    }
  }
  function formatPositionValue$1(value) {
    const trimmed = value.trim();
    if (/^\d+$/.test(trimmed)) {
      return `${trimmed}px`;
    }
    return trimmed;
  }
  function preventEventPropagation(e2) {
    e2.stopPropagation();
    e2.preventDefault();
  }
  let downloadCount = 0;
  const beforeUnloadHandler = (e2) => {
    e2.preventDefault();
    e2.returnValue = "";
  };
  const downloadGuard = {
    add: () => {
      if (downloadCount === 0) {
        window.addEventListener("beforeunload", beforeUnloadHandler);
      }
      downloadCount++;
    },
    remove: () => {
      downloadCount--;
      if (downloadCount <= 0) {
        downloadCount = 0;
        window.removeEventListener("beforeunload", beforeUnloadHandler);
      }
    }
  };
  async function downloadFile(url, fileName) {
    downloadGuard.add();
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const blob = await response.blob();
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      setTimeout(() => {
        link.remove();
        URL.revokeObjectURL(downloadUrl);
      }, 100);
    } catch (error2) {
      console.error(`Download failed: ${fileName}`, error2);
      throw error2;
    } finally {
      downloadGuard.remove();
    }
  }
  async function gmDownloadFile(url, fileName, options) {
    downloadGuard.add();
    return new Promise((resolve, reject) => {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        responseType: "blob",
        ...options?.headers && { headers: options.headers },
        onload: (response) => {
          try {
            const blob = response.response;
            const blobUrl = URL.createObjectURL(blob);
            const a2 = document.createElement("a");
            a2.href = blobUrl;
            a2.download = fileName;
            a2.style.display = "none";
            document.body.appendChild(a2);
            a2.click();
            setTimeout(() => {
              a2.remove();
              URL.revokeObjectURL(blobUrl);
            }, 100);
            resolve();
          } catch (error2) {
            reject(error2);
          } finally {
            downloadGuard.remove();
          }
        },
        onerror: (error2) => {
          downloadGuard.remove();
          reject(error2);
        }
      });
    });
  }
  function extractFileInfo(src) {
    const picname = src.split("?")[0]?.split("/").pop() || "";
    const ext = src.includes("format=png") ? "png" : "jpg";
    return { picname, ext };
  }
  function generateFileName(template, variables) {
    let result = template;
    for (const [key, value] of Object.entries(variables)) {
      result = result.replace(new RegExp(`<%${key}>`, "g"), value || "");
    }
    return result;
  }
  function extractUrlInfo(url) {
    const urlRegex = /https:\/\/(twitter|x)\.com\//;
    const array = url.replace(urlRegex, "").split("/");
    return {
      userid: array[0] || "unknown",
      tid: array[2] || "unknown",
      picno: array[4] || "1"
    };
  }
  let e$1, t$2, r$1, a$1 = { data: "" }, n$1 = (e2) => {
    let t2;
    return "object" == typeof window && "object" == typeof document ? (t2 = (e2 ? e2.querySelector("#_goober") : window._goober) || (t2 = document.createElement("style"), t2.id = "_goober", t2), t2.firstChild || (t2.textContent = " "), t2.nonce = window.__nonce__, t2.parentNode || (e2 || document.head).appendChild(t2), t2.firstChild) : e2 || a$1;
  }, l$1 = (e2) => {
    let t2 = n$1(e2), r2 = t2.data;
    return t2.data = "", r2;
  }, o$1 = /([^\s:;{}]+) ?:?([^;{]+);|([^;{}]*){|}/g, c$1 = (e2) => {
    let t2, r2, a2 = [{}];
    for (; t2 = o$1.exec(e2.replace(/\/\*[^]*?\*\/|  +/g, "")); ) t2[3] ? (r2 = t2[3].replace(/\n+/g, " ").trim(), a2.unshift(a2[0][r2] = a2[0][r2] || {})) : t2[1] ? a2[0][t2[1]] = t2[2].replace(/\n+/g, " ").trim() : a2.shift();
    return a2[0];
  }, s$1 = (e2, t2) => {
    let r2 = "", a2 = "", n2 = "";
    for (let l2 in e2) {
      let o2 = e2[l2];
      "@" == l2[0] ? "i" == l2[1] ? r2 = l2 + " " + o2 + ";" : a2 += "f" == l2[1] ? s$1(o2, l2) : l2 + "{" + s$1(o2, "k" == l2[1] ? "" : t2) + "}" : "object" == typeof o2 ? a2 += s$1(o2, t2 ? t2.replace(/(?:[^,(]|\([^)]*\))+/g, (e3) => l2.replace(/(?:[^,(]|\([^)]*\))+/g, (t3) => /&/.test(t3) ? t3.replace(/&/g, e3) : e3 ? e3 + " " + t3 : t3)) : l2) : null != o2 && (l2 = "-" == l2[1] ? l2 : l2.replace(/[A-Z]/g, "-$&").toLowerCase(), n2 += s$1.p ? s$1.p(l2, o2) : l2 + ":" + o2 + ";");
    }
    return r2 + (t2 && n2 ? t2 + "{" + n2 + "}" : n2) + a2;
  }, i$1 = {}, p$1 = (e2) => {
    if ("object" == typeof e2) {
      let t2 = "";
      for (let r2 in e2) t2 += r2 + p$1(e2[r2]);
      return t2;
    }
    return e2;
  }, d$1 = function(e2, ...t2) {
    let r2 = this && !this.Object ? this : {}, a2 = e2.call ? e2(r2.p) : e2;
    return ((e3, t3, r3, a3, n2) => {
      let l2 = p$1(e3), o2 = i$1[l2] || (i$1[l2] = (function(e4) {
        let t4 = 0, r4 = 11;
        for (; t4 < e4.length; ) r4 = 101 * r4 + e4.charCodeAt(t4++) >>> 0;
        return "go" + r4;
      })(l2)), d2 = i$1[o2] || (i$1[o2] = s$1(n2 ? { ["@keyframes " + o2]: l2 != e3 ? e3 : c$1(e3) } : l2 != e3 ? e3 : c$1(e3), r3 ? "" : "." + o2));
      return ((e4, t4, r4, a4) => {
        a4 && t4.data.includes(a4) ? t4.data = t4.data.replace(a4, e4) : t4.data.includes(e4) || (t4.data = r4 ? e4 + t4.data : t4.data + e4);
      })(d2, t3, a3, r3 && i$1.g), r3 && (i$1.g = d2), o2;
    })(a2.unshift ? a2.raw ? ((e3, t3, r3) => e3.reduce((e4, a3, n2) => {
      let l2 = t3[n2];
      if (l2 && l2.call) {
        let e5 = l2(r3), t4 = e5 && e5.props && e5.props.className || /^go/.test(e5) && e5;
        l2 = t4 ? "." + t4 : e5 && "object" == typeof e5 ? e5.props ? "" : s$1(e5, "") : false === e5 ? "" : e5;
      }
      return e4 + a3 + (null == l2 ? "" : l2);
    }, ""))(a2, t2, r2.p) : Object.assign({}, ...a2.map((e3) => e3 && e3.call ? e3(r2.p) : e3)) : a2, n$1(r2.target), r2.g, r2.o, r2.k);
  }, u$1 = d$1.bind({ g: 1 }), f$1 = d$1.bind({ k: 1 }), g$1 = (a2, n2, l2, o2) => {
    s$1.p = n2, e$1 = a2, t$2 = l2, r$1 = o2;
  }, b$1 = function(a2, n2) {
    let l2 = Object.create(this && !this.Object ? this : null);
    return (...o2) => {
      function c2(s2, i2) {
        let p2 = Object.assign({}, s2), u2 = p2.className || c2.className;
        l2.p = Object.assign({ theme: t$2 && t$2() }, p2), l2.o = /go\d/.test(u2), p2.className = d$1.apply(l2, o2) + (u2 ? " " + u2 : ""), n2 && (p2.ref = i2);
        let f2 = a2[0] && p2.as || a2;
        return a2[0] && delete p2.as, f2[0] && r$1 && r$1(p2), e$1(f2, p2);
      }
      return n2 ? n2(c2) : c2;
    };
  };
  g$1(k$2);
  const MessageContainer = b$1("div")`
  position: relative;
  min-width: 250px;
  max-width: 400px;
  padding: 12px 16px;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.4;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  color: #fff;

  &.message-success {
    --msg-color: 34, 197, 94;
  }

  &.message-error {
    --msg-color: 239, 68, 68;
  }

  &.message-warning {
    --msg-color: 245, 158, 11;
  }

  &.message-info {
    --msg-color: 59, 130, 246;
  }

  &[class*="message-"] {
    background-color: rgba(var(--msg-color), 0.4);
    border: 1px solid rgba(var(--msg-color), 0.7);
  }
`;
  const CloseIcon = b$1("span")`
  float: right;
  margin-left: 8px;
  font-weight: bold;
  opacity: 0.7;
  font-size: 16px;
  line-height: 1;

  &:hover {
    opacity: 1;
  }
`;
  function Message({
    type = "info",
    content,
    duration = 3e3,
    onClose,
    onClick,
    className,
    style
  }) {
    const timerRef = A(null);
    const startTimeRef = A(0);
    const remainingTimeRef = A(duration);
    const clearTimer = () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
    const startTimer = (time) => {
      clearTimer();
      if (time > 0) {
        startTimeRef.current = Date.now();
        timerRef.current = window.setTimeout(() => {
          onClose?.();
        }, time);
      }
    };
    const pauseTimer = () => {
      if (timerRef.current) {
        const elapsed = Date.now() - startTimeRef.current;
        remainingTimeRef.current = Math.max(0, remainingTimeRef.current - elapsed);
        clearTimer();
      }
    };
    const resumeTimer = () => {
      if (remainingTimeRef.current > 0) {
        startTimer(remainingTimeRef.current);
      }
    };
    h$1(() => {
      if (duration > 0) {
        remainingTimeRef.current = duration;
        startTimer(duration);
      }
      return clearTimer;
    }, [duration, onClose]);
    return /* @__PURE__ */ u$3(
      MessageContainer,
      {
        className: `message-${type} ${className || ""}`,
        style,
        onClick: () => {
          onClick?.();
          onClose?.();
        },
        onMouseEnter: pauseTimer,
        onMouseLeave: resumeTimer,
        children: [
          content,
          /* @__PURE__ */ u$3(CloseIcon, { children: "×" })
        ]
      }
    );
  }
  const DEFAULT_MESSAGE_DURATION = 3e3;
  const readSettings = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY$1) || "{}");
    } catch {
      return {};
    }
  };
  const getUserMessagePlacement = () => readSettings().messagePlacement || "top";
  const getAlertDuration = () => {
    const raw = readSettings().messageAlertDuration;
    if (raw === void 0 || raw === null || raw === "") {
      return DEFAULT_MESSAGE_DURATION;
    }
    const parsed = parseInt(String(raw), 10);
    return parsed > 0 ? parsed : 0;
  };
  const getDefaultDuration = (type) => type === "warning" || type === "error" ? getAlertDuration() : DEFAULT_MESSAGE_DURATION;
  const containers = /* @__PURE__ */ new Map();
  let messageCount = 0;
  const getPositionStyle = (placement) => {
    const [vertical, horizontal] = placement.split("-");
    const isBottom = vertical === "bottom";
    const direction = isBottom ? "column-reverse" : "column";
    let position = `${vertical}: 20px; display: flex; flex-direction: ${direction};`;
    if (horizontal) {
      position += ` ${horizontal}: 20px;`;
    } else {
      position += " left: 50%; transform: translateX(-50%);";
    }
    return position;
  };
  const getContainer = (placement = "top") => {
    if (!containers.has(placement)) {
      const container = document.createElement("div");
      container.id = `userscript-message-container-${placement}`;
      container.style.cssText = `
      position: fixed;
      z-index: 9999;
      pointer-events: none;
      ${getPositionStyle(placement)}
    `;
      document.body.appendChild(container);
      containers.set(placement, container);
    }
    return containers.get(placement);
  };
  const show = (config) => {
    const placement = config.placement || "top";
    const container = getContainer(placement);
    const messageId = `userscript-message-${++messageCount}`;
    const messageElement = document.createElement("div");
    messageElement.id = messageId;
    const isBottom = placement.startsWith("bottom");
    messageElement.style.cssText = `
    position: relative;
    margin-bottom: 8px;
    pointer-events: auto;
    animation: ${isBottom ? "messageSlideInBottom" : "messageSlideIn"} 0.3s ease-out;
  `;
    container.appendChild(messageElement);
    const onClose = () => {
      if (messageElement.parentNode) {
        const isBottom2 = placement.startsWith("bottom");
        messageElement.style.animation = `${isBottom2 ? "messageSlideOutBottom" : "messageSlideOut"} 0.3s ease-in forwards`;
        setTimeout(() => {
          if (messageElement.parentNode) {
            messageElement.parentNode.removeChild(messageElement);
          }
        }, 300);
      }
    };
    R(k$2(Message, { ...config, onClose }), messageElement);
    return onClose;
  };
  const createMessageMethod = (type) => (content, duration, placement, onClick) => show({
    type,
    content,
    placement: placement || getUserMessagePlacement(),
    duration: duration ?? getDefaultDuration(type),
    ...onClick && { onClick }
  });
  const success = createMessageMethod("success");
  const error = createMessageMethod("error");
  const warning = createMessageMethod("warning");
  const info = createMessageMethod("info");
  const destroy = () => {
    containers.forEach((container) => {
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
    });
    containers.clear();
  };
  const message = { success, error, warning, info, destroy };
  const MESSAGE_STYLE_ID = "userscript-message-styles";
  if (!document.getElementById(MESSAGE_STYLE_ID)) {
    const style = document.createElement("style");
    style.id = MESSAGE_STYLE_ID;
    style.textContent = `
  @keyframes messageSlideIn {
    from {
      transform: translateY(-100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes messageSlideOut {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(-100%);
      opacity: 0;
    }
  }

  @keyframes messageSlideInBottom {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @keyframes messageSlideOutBottom {
    from {
      transform: translateY(0);
      opacity: 1;
    }
    to {
      transform: translateY(100%);
      opacity: 0;
    }
  }
`;
    document.head.appendChild(style);
  }
  const DEFAULT_LOCALE = "en";
  const STORAGE_KEY = "userscript-locale";
  let currentLocale = DEFAULT_LOCALE;
  const translations = {};
  const listeners$2 = [];
  const detectBrowserLocale = () => navigator?.language?.toLowerCase().startsWith("zh") ? "zh" : "en";
  try {
    currentLocale = localStorage.getItem(STORAGE_KEY) || detectBrowserLocale();
  } catch {
    currentLocale = detectBrowserLocale();
  }
  const deepMerge = (target, source) => {
    const result = { ...target };
    for (const key of Object.keys(source)) {
      if (source[key] !== null && typeof source[key] === "object" && !Array.isArray(source[key]) && target[key] !== null && typeof target[key] === "object" && !Array.isArray(target[key])) {
        result[key] = deepMerge(target[key], source[key]);
      } else {
        result[key] = source[key];
      }
    }
    return result;
  };
  const getNestedValue = (obj, path) => {
    let result = obj;
    for (const key of path.split(".")) {
      result = result?.[key];
      if (!result) return void 0;
    }
    return typeof result === "string" ? result : void 0;
  };
  const interpolate = (template, params) => {
    if (!params) return template;
    return template.replace(/\{(\w+)\}/g, (_2, key) => params[key] ?? "{" + key + "}");
  };
  function t$1(keyOrOptions, params) {
    const key = typeof keyOrOptions === "string" ? keyOrOptions : keyOrOptions.key;
    const actualParams = typeof keyOrOptions === "string" ? params : keyOrOptions.params;
    const text = getNestedValue(translations[currentLocale], key) || getNestedValue(translations[DEFAULT_LOCALE], key) || key;
    return interpolate(text, actualParams);
  }
  const i18n = {
    addTranslations(locale, data) {
      translations[locale] = deepMerge(translations[locale] || {}, data);
    },
    setLocale(locale) {
      if (currentLocale !== locale) {
        currentLocale = locale;
        try {
          localStorage.setItem(STORAGE_KEY, locale);
        } catch {
        }
        listeners$2.forEach((callback) => callback());
      }
    },
    getLocale() {
      return currentLocale;
    },
    t: t$1,
    subscribe(callback) {
      listeners$2.push(callback);
      return () => {
        const index = listeners$2.indexOf(callback);
        if (index > -1) listeners$2.splice(index, 1);
      };
    }
  };
  function useI18n() {
    const [locale, setLocaleState] = d$2(i18n.getLocale());
    h$1(() => {
      const unsubscribe = i18n.subscribe(() => {
        setLocaleState(i18n.getLocale());
      });
      return unsubscribe;
    }, []);
    const setLocale = (newLocale) => i18n.setLocale(newLocale);
    return { t: i18n.t, locale, setLocale };
  }
  async function copyToClipboard(text) {
    try {
      let successful = false;
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        successful = true;
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        successful = document.execCommand("copy");
        document.body.removeChild(textArea);
      }
      if (successful) {
        message.success(i18n.t("ui.copied"));
      } else {
        message.error(i18n.t("ui.copyFailed"));
      }
      return successful;
    } catch (error2) {
      console.error("Failed to copy to clipboard:", error2);
      message.error(i18n.t("ui.copyFailed"));
      return false;
    }
  }
  function getThemeConfig(isDark) {
    return {
      textColor: isDark ? "#e1e8ed" : "#333",
      backgroundColor: isDark ? "#1e1e1e" : "white",
      borderColor: isDark ? "#38444d" : "#ddd",
      secondaryTextColor: isDark ? "#8b98a5" : "#666",
      inputBackground: isDark ? "#253341" : "white",
      inputBorder: isDark ? "#38444d" : "#ddd",
      panelBackground: isDark ? "#1e1e1e" : "white"
    };
  }
  function useTheme() {
    const [isDark, setIsDark] = d$2(
      () => window.matchMedia?.("(prefers-color-scheme: dark)").matches || false
    );
    h$1(() => {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      const handler = (e2) => setIsDark(e2.matches);
      if (media.addEventListener) {
        media.addEventListener("change", handler);
        return () => media.removeEventListener("change", handler);
      } else if (media.addListener) {
        media.addListener(handler);
        return () => media.removeListener?.(handler);
      }
      return void 0;
    }, []);
    return {
      theme: getThemeConfig(isDark),
      isDark
    };
  }
  var i = /* @__PURE__ */ Symbol.for("preact-signals");
  function t() {
    if (!(e > 1)) {
      var i2, t2 = false;
      !(function() {
        var i3 = c;
        c = void 0;
        while (void 0 !== i3) {
          var t3 = i3.S;
          if (t3.v === i3.v) {
            for (var n3 = t3.t; void 0 !== n3; n3 = n3.x) if (n3.i === i3.i) n3.i = t3.i;
          }
          i3 = i3.o;
        }
      })();
      while (void 0 !== v) {
        var n2 = v;
        v = void 0;
        h++;
        while (void 0 !== n2) {
          var r2 = n2.u;
          n2.u = void 0;
          n2.f &= -3;
          if (!(8 & n2.f) && w(n2)) try {
            n2.c();
          } catch (n3) {
            if (!t2) {
              i2 = n3;
              t2 = true;
            }
          }
          n2 = r2;
        }
      }
      h = 0;
      e--;
      if (t2) throw i2;
    } else e--;
  }
  function n(i2) {
    if (e > 0) return i2();
    u = ++s;
    e++;
    try {
      return i2();
    } finally {
      t();
    }
  }
  var r, o = void 0;
  function f(i2) {
    var t2 = o, n2 = r;
    o = void 0;
    r = void 0;
    try {
      return i2();
    } finally {
      o = t2;
      r = n2;
    }
  }
  var v = void 0, e = 0, h = 0, s = 0, u = 0, c = void 0, a = 0;
  function d(i2) {
    if (void 0 !== o) {
      var t2 = i2.n;
      if (void 0 === t2 || t2.t !== o) {
        t2 = { i: 0, S: i2, p: o.s, n: void 0, t: o, e: void 0, x: void 0, r: t2 };
        if (void 0 !== o.s) o.s.n = t2;
        o.s = t2;
        i2.n = t2;
        if (32 & o.f) i2.S(t2);
        return t2;
      } else if (-1 === t2.i) {
        t2.i = 0;
        if (void 0 !== t2.n) {
          t2.n.p = t2.p;
          if (void 0 !== t2.p) t2.p.n = t2.n;
          t2.p = o.s;
          t2.n = void 0;
          o.s.n = t2;
          o.s = t2;
        }
        return t2;
      }
    }
  }
  function l(i2, t2) {
    this.v = i2;
    this.i = 0;
    this.n = void 0;
    this.t = void 0;
    this.l = 0;
    this.W = null == t2 ? void 0 : t2.watched;
    this.Z = null == t2 ? void 0 : t2.unwatched;
    this.name = null == t2 ? void 0 : t2.name;
  }
  l.prototype.brand = i;
  l.prototype.h = function() {
    return true;
  };
  l.prototype.S = function(i2) {
    var t2 = this, n2 = this.t;
    if (n2 !== i2 && void 0 === i2.e) {
      i2.x = n2;
      this.t = i2;
      if (void 0 !== n2) n2.e = i2;
      else f(function() {
        var i3;
        null == (i3 = t2.W) || i3.call(t2);
      });
    }
  };
  l.prototype.U = function(i2) {
    var t2 = this;
    if (void 0 !== this.t) {
      var n2 = i2.e, r2 = i2.x;
      if (void 0 !== n2) {
        n2.x = r2;
        i2.e = void 0;
      }
      if (void 0 !== r2) {
        r2.e = n2;
        i2.x = void 0;
      }
      if (i2 === this.t) {
        this.t = r2;
        if (void 0 === r2) f(function() {
          var i3;
          null == (i3 = t2.Z) || i3.call(t2);
        });
      }
    }
  };
  l.prototype.subscribe = function(i2) {
    var t2 = this;
    return x(function() {
      var n2 = t2.value;
      f(function() {
        return i2(n2);
      });
    }, { name: "sub" });
  };
  l.prototype.valueOf = function() {
    return this.value;
  };
  l.prototype.toString = function() {
    return this.value + "";
  };
  l.prototype.toJSON = function() {
    return this.value;
  };
  l.prototype.peek = function() {
    var i2 = this;
    return f(function() {
      return i2.value;
    });
  };
  Object.defineProperty(l.prototype, "value", { get: function() {
    var i2 = d(this);
    if (void 0 !== i2) i2.i = this.i;
    return this.v;
  }, set: function(i2) {
    if (i2 !== this.v) {
      if (h > 100) throw new Error("Cycle detected");
      !(function(i3) {
        if (0 !== e && 0 === h) {
          if (i3.l !== u) {
            i3.l = u;
            c = { S: i3, v: i3.v, i: i3.i, o: c };
          }
        }
      })(this);
      this.v = i2;
      this.i++;
      a++;
      e++;
      try {
        for (var n2 = this.t; void 0 !== n2; n2 = n2.x) n2.t.N();
      } finally {
        t();
      }
    }
  } });
  function y(i2, t2) {
    return new l(i2, t2);
  }
  function w(i2) {
    for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) if (t2.S.i !== t2.i || !t2.S.h() || t2.S.i !== t2.i) return true;
    return false;
  }
  function b(i2) {
    for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) {
      var n2 = t2.S.n;
      if (void 0 !== n2) t2.r = n2;
      t2.S.n = t2;
      t2.i = -1;
      if (void 0 === t2.n) {
        i2.s = t2;
        break;
      }
    }
  }
  function _(i2) {
    var t2 = i2.s, n2 = void 0;
    while (void 0 !== t2) {
      var r2 = t2.p;
      if (-1 === t2.i) {
        t2.S.U(t2);
        if (void 0 !== r2) r2.n = t2.n;
        if (void 0 !== t2.n) t2.n.p = r2;
      } else n2 = t2;
      t2.S.n = t2.r;
      if (void 0 !== t2.r) t2.r = void 0;
      t2 = r2;
    }
    i2.s = n2;
  }
  function j(i2, t2) {
    l.call(this, void 0, t2);
    this.x = i2;
    this.s = void 0;
    this.g = a - 1;
    this.f = 4;
  }
  j.prototype = new l();
  j.prototype.h = function() {
    this.f &= -3;
    if (1 & this.f) return false;
    if (32 == (36 & this.f)) return true;
    this.f &= -5;
    if (this.g === a) return true;
    this.g = a;
    this.f |= 1;
    if (this.i > 0 && !w(this)) {
      this.f &= -2;
      return true;
    }
    var i2 = o;
    try {
      b(this);
      o = this;
      var t2 = this.x();
      if (16 & this.f || this.v !== t2 || 0 === this.i) {
        this.v = t2;
        this.f &= -17;
        this.i++;
      }
    } catch (i3) {
      this.v = i3;
      this.f |= 16;
      this.i++;
    }
    o = i2;
    _(this);
    this.f &= -2;
    return true;
  };
  j.prototype.S = function(i2) {
    if (void 0 === this.t) {
      this.f |= 36;
      for (var t2 = this.s; void 0 !== t2; t2 = t2.n) t2.S.S(t2);
    }
    l.prototype.S.call(this, i2);
  };
  j.prototype.U = function(i2) {
    if (void 0 !== this.t) {
      l.prototype.U.call(this, i2);
      if (void 0 === this.t) {
        this.f &= -33;
        for (var t2 = this.s; void 0 !== t2; t2 = t2.n) t2.S.U(t2);
      }
    }
  };
  j.prototype.N = function() {
    if (!(2 & this.f)) {
      this.f |= 6;
      for (var i2 = this.t; void 0 !== i2; i2 = i2.x) i2.t.N();
    }
  };
  Object.defineProperty(j.prototype, "value", { get: function() {
    if (1 & this.f) throw new Error("Cycle detected");
    var i2 = d(this);
    this.h();
    if (void 0 !== i2) i2.i = this.i;
    if (16 & this.f) throw this.v;
    return this.v;
  } });
  function p(i2, t2) {
    return new j(i2, t2);
  }
  function O(i2) {
    var n2 = i2.j;
    i2.j = void 0;
    if ("function" == typeof n2) {
      e++;
      var r2 = o;
      o = void 0;
      try {
        n2();
      } catch (t2) {
        i2.x = void 0;
        i2.f &= -2;
        i2.f |= 8;
        m(i2);
        throw t2;
      } finally {
        o = r2;
        t();
      }
    }
  }
  function m(i2) {
    for (var t2 = i2.s; void 0 !== t2; t2 = t2.n) t2.S.U(t2);
    i2.s = void 0;
    O(i2);
  }
  function g(i2) {
    if (o !== this) throw new Error("Out-of-order effect");
    _(this);
    o = i2;
    this.f &= -2;
    try {
      if (8 & this.f) m(this);
    } finally {
      t();
    }
  }
  function S(i2, t2) {
    this.x = i2;
    this.j = void 0;
    this.s = void 0;
    this.u = void 0;
    this.f = 32;
    this.name = null == t2 ? void 0 : t2.name;
    if (r) r.push(this);
  }
  S.prototype.c = function() {
    var i2 = this.S();
    try {
      if (8 & this.f) return;
      if (void 0 === this.x) return;
      var t2 = this.x();
      if ("function" == typeof t2) this.j = t2;
    } finally {
      i2();
    }
  };
  S.prototype.S = function() {
    if (1 & this.f) throw new Error("Cycle detected");
    this.f |= 1;
    this.f &= -9;
    O(this);
    b(this);
    e++;
    var i2 = o;
    o = this;
    return g.bind(this, i2);
  };
  S.prototype.N = function() {
    if (!(2 & this.f)) {
      this.f |= 2;
      this.u = v;
      v = this;
    }
  };
  S.prototype.d = function() {
    this.x = void 0;
    this.f |= 8;
    if (!(1 & this.f)) m(this);
  };
  S.prototype.dispose = function() {
    this.d();
  };
  function x(i2, t2) {
    var n2 = new S(i2, t2);
    try {
      n2.c();
    } catch (i3) {
      n2.d();
      throw i3;
    }
    var r2 = n2.d.bind(n2);
    r2[Symbol.dispose] = r2;
    return r2;
  }
  function E(i2) {
    return function() {
      var t2 = arguments, r2 = this;
      return n(function() {
        return f(function() {
          return i2.apply(r2, [].slice.call(t2));
        });
      });
    };
  }
  function C() {
    var i2 = r;
    r = [];
    return function() {
      var t2 = r;
      if (r && i2) i2 = i2.concat(r);
      r = i2;
      return t2;
    };
  }
  var k = function(i2, t2) {
    t2.push(i2);
    for (var n2 = "[object Object]" === Object.prototype.toString.call(i2), r2 = /* @__PURE__ */ Object.create(null), o2 = i2; o2 && o2 !== Object.prototype; o2 = n2 && Object.getPrototypeOf(o2)) {
      var f2 = Object.getOwnPropertyDescriptors(o2);
      for (var v2 in f2) if (!r2[v2]) {
        r2[v2] = true;
        var e2 = f2[v2].value;
        if ("function" == typeof e2) {
          if ("constructor" !== v2) i2[v2] = E(e2);
        } else if (o2 === i2 && "object" == typeof e2 && null !== e2 && !("brand" in e2) && t2.indexOf(e2) < 0) k(e2, t2);
      }
    }
  };
  function P(i2) {
    return function() {
      var t2, o2, f2 = C();
      try {
        o2 = i2.apply(void 0, [].slice.call(arguments));
      } catch (i3) {
        var v2 = r;
        r = void 0;
        if (v2) try {
          n(function() {
            for (var i4 = 0; i4 < v2.length; i4++) try {
              v2[i4].dispose();
            } catch (i5) {
            }
          });
        } catch (i4) {
        }
        throw i3;
      } finally {
        t2 = f2();
      }
      k(o2, []);
      o2[Symbol.dispose] = E(function(i3, n2) {
        var r2 = t2;
        if (i3 !== o2) t2 = void 0;
        if (r2) for (var f3 = 0; f3 < r2.length; f3++) {
          var v3 = r2[f3];
          if (i3 !== o2) v3.dispose();
          else if (n2) {
            if (v3.x && 8 & v3.f) v3.c();
          } else {
            v3.f |= 8;
            if (!(1 & v3.f)) m(v3);
          }
        }
      });
      return o2;
    };
  }
  function T(i2, t2) {
    var r2 = new l(void 0, t2), o2 = new l(false), f2 = new l(false), v2 = new l(false), e2 = new l(void 0), h2 = r2;
    h2.pending = o2;
    h2.settled = f2;
    h2.failed = v2;
    h2.error = e2;
    h2.settlement = void 0;
    var s2, u2 = 0;
    function c2() {
      h2.settlement = void 0;
      null == s2 || s2();
      s2 = void 0;
    }
    function a2(i3, t3, v3) {
      if (i3 === u2) n(function() {
        if (t3) e2.value = v3;
        else {
          e2.value = void 0;
          r2.value = v3;
        }
        h2.failed.value = t3;
        f2.value = true;
        o2.value = false;
        c2();
      });
    }
    var d2 = x(function() {
      var t3, n2, r3 = this, f3 = ++u2;
      try {
        n2 = null != (t3 = i2()) && "function" == typeof t3.then;
      } catch (i3) {
        a2(f3, true, i3);
        return function() {
          if (f3 === u2) u2++;
        };
      }
      if (n2) {
        h2.settlement = new Promise(function(i3) {
          s2 = i3;
        });
        o2.value = true;
        Promise.resolve(t3).then(function(i3) {
          return a2(f3, false, i3);
        }, function(i3) {
          return a2(f3, true, i3);
        });
      } else a2(f3, false, t3);
      return function i3() {
        if (r3.x && 8 & r3.f) r3.j = i3;
        else if (f3 === u2) {
          u2++;
          o2.value = false;
          c2();
        }
      };
    }, { name: null == t2 ? void 0 : t2.name });
    h2.dispose = d2;
    return h2;
  }
  const keySignals = /* @__PURE__ */ new Map();
  let globalEventListenersAttached = false;
  function getKeySignal(key) {
    if (!keySignals.has(key)) {
      const newSignal = y(false);
      keySignals.set(key, newSignal);
      return newSignal;
    }
    return keySignals.get(key);
  }
  const handleKeyDown = (e2) => {
    const keySignal = keySignals.get(e2.key);
    if (keySignal && !keySignal.value) {
      keySignal.value = true;
    }
  };
  const handleKeyUp = (e2) => {
    const keySignal = keySignals.get(e2.key);
    if (keySignal && keySignal.value) {
      keySignal.value = false;
    }
  };
  const handleBlur = () => {
    keySignals.forEach((keySignal) => {
      if (keySignal.value) {
        keySignal.value = false;
      }
    });
  };
  function attachGlobalEventListeners() {
    if (!globalEventListenersAttached) {
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("keyup", handleKeyUp);
      window.addEventListener("blur", handleBlur);
      globalEventListenersAttached = true;
    }
  }
  function useGlobalKey(key) {
    const keySignal = getKeySignal(key);
    const [keyState, setKeyState] = d$2(keySignal.value);
    h$1(() => {
      attachGlobalEventListeners();
      const unsubscribe = keySignal.subscribe((value) => {
        setKeyState(value);
      });
      setKeyState(keySignal.value);
      return () => {
        unsubscribe();
      };
    }, [key, keySignal]);
    return keyState ?? false;
  }
  const StyledButton$2 = b$1("button")`
  /* Base styles */
  border-radius: 6px;
  font-weight: 500;
  outline: none;
  border: none;
  cursor: var(--cursor);
  opacity: var(--opacity);

  /* Size variants */
  padding: var(--padding);
  font-size: var(--font-size);

  /* Color variants */
  background: var(--bg);
  color: var(--color);
  border: var(--border);
`;
  const buttonVariants = {
    primary: {
      "--bg": "#1da1f2",
      "--color": "white",
      "--border": "none"
    },
    secondary: (theme) => ({
      "--bg": theme.inputBackground,
      "--color": theme.textColor,
      "--border": `1px solid ${theme.borderColor}`
    }),
    danger: {
      "--bg": "#dc3545",
      "--color": "white",
      "--border": "none"
    }
  };
  const buttonSizes = {
    small: {
      "--padding": "6px 12px",
      "--font-size": "12px"
    },
    medium: {
      "--padding": "8px 16px",
      "--font-size": "14px"
    },
    large: {
      "--padding": "12px 24px",
      "--font-size": "16px"
    }
  };
  function Button({
    children,
    onClick,
    disabled = false,
    variant = "primary",
    size = "medium",
    className = "",
    style = {},
    type = "button"
  }) {
    const { theme } = useTheme();
    const variantStyles = (() => {
      const variantConfig = buttonVariants[variant];
      return typeof variantConfig === "function" ? variantConfig(theme) : variantConfig;
    })();
    const buttonStyle = {
      ...variantStyles,
      ...buttonSizes[size],
      "--cursor": disabled ? "not-allowed" : "pointer",
      "--opacity": disabled ? "0.6" : "1",
      ...style
    };
    return /* @__PURE__ */ u$3(
      StyledButton$2,
      {
        className,
        style: buttonStyle,
        onClick,
        disabled,
        type,
        children
      }
    );
  }
  const Label = b$1("label")`
  display: flex;
  align-items: center;
  cursor: var(--cursor);
  color: var(--text-color);
  opacity: var(--opacity);
`;
  const CheckboxInput = b$1("input")`
  margin-right: 8px;
  accent-color: #1da1f2;
  cursor: var(--cursor);
`;
  function Checkbox({
    checked,
    defaultChecked,
    disabled = false,
    onChange,
    children,
    className = "",
    style = {}
  }) {
    const { theme } = useTheme();
    const checkboxStyle = {
      "--cursor": disabled ? "not-allowed" : "pointer",
      "--text-color": theme.textColor,
      "--opacity": disabled ? "0.6" : "1",
      ...style
    };
    return /* @__PURE__ */ u$3(Label, { className, style: checkboxStyle, children: [
      /* @__PURE__ */ u$3(
        CheckboxInput,
        {
          type: "checkbox",
          checked,
          defaultChecked,
          disabled,
          onChange: (e2) => onChange?.(e2.currentTarget.checked),
          style: { "--cursor": disabled ? "not-allowed" : "pointer" }
        }
      ),
      children
    ] });
  }
  const StyledInput = b$1("input")`
  width: 100%;
  padding: 8px 12px;
  border: 1px solid var(--input-border);
  background: var(--input-bg);
  color: var(--input-text);
  border-radius: 6px;
  font-size: 14px;
  box-sizing: border-box;
  outline: none;
  transition: border-color 0.2s ease;

  &:focus {
    border-color: #1da1f2;
  }
`;
  function Input({
    type = "text",
    value,
    defaultValue,
    placeholder,
    disabled = false,
    onChange,
    onBlur,
    onFocus,
    className = "",
    style = {}
  }) {
    const { theme } = useTheme();
    const inputStyle = {
      "--input-border": theme.inputBorder,
      "--input-bg": theme.inputBackground,
      "--input-text": theme.textColor,
      ...style
    };
    return /* @__PURE__ */ u$3(
      StyledInput,
      {
        type,
        value,
        defaultValue,
        placeholder,
        disabled,
        className,
        style: inputStyle,
        onChange: (e2) => onChange?.(e2.currentTarget.value),
        onBlur,
        onFocus
      }
    );
  }
  function Select({ value, options, onChange, placeholder, className, style }) {
    const { theme } = useTheme();
    const selectStyle = {
      padding: "6px 8px",
      borderRadius: "4px",
      border: `1px solid ${theme.borderColor}`,
      backgroundColor: theme.backgroundColor,
      color: theme.textColor,
      fontSize: "14px",
      cursor: "pointer",
      outline: "none",
      ...style
    };
    const handleChange = (event) => {
      const target = event.target;
      onChange(target.value);
    };
    return /* @__PURE__ */ u$3("select", { value, onChange: handleChange, className, style: selectStyle, children: [
      placeholder && /* @__PURE__ */ u$3("option", { value: "", disabled: true, children: placeholder }),
      options.map((option) => /* @__PURE__ */ u$3("option", { value: option.value, children: option.label }, option.value))
    ] });
  }
  const Card = b$1("div")`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  padding: 0;
  margin-bottom: 16px;
  transition: all 0.2s ease;

  &:last-child {
    margin-bottom: 0;
  }
`;
  const CardHeader = b$1("div")`
  padding: 16px 20px;
  border-bottom: 1px solid var(--card-border);
  background: var(--card-header-bg);
  border-radius: 12px 12px 0 0;
`;
  const CardTitle = b$1("h3")`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--card-title-color);
  display: flex;
  align-items: center;
  gap: 8px;
`;
  const CardContent = b$1("div")`
  padding: 20px;
`;
  function SettingsCard({ title, children, className = "", style = {} }) {
    const { theme, isDark } = useTheme();
    const cardStyle = {
      "--card-bg": theme.panelBackground,
      "--card-border": theme.borderColor,
      "--card-header-bg": isDark ? "rgba(255, 255, 255, 0.02)" : "rgba(0, 0, 0, 0.01)",
      "--card-title-color": theme.textColor,
      ...style
    };
    return /* @__PURE__ */ u$3(Card, { className, style: cardStyle, children: [
      title && /* @__PURE__ */ u$3(CardHeader, { children: /* @__PURE__ */ u$3(CardTitle, { children: title }) }),
      /* @__PURE__ */ u$3(CardContent, { children })
    ] });
  }
  function GeneralSettingsCard({
    placement,
    alertDuration,
    onPlacementChange,
    onAlertDurationChange
  }) {
    const { theme } = useTheme();
    const { t: t2 } = useI18n();
    const placements = [
      { value: "top", label: t2("common.messagePlacement.top") },
      { value: "bottom", label: t2("common.messagePlacement.bottom") },
      { value: "top-left", label: t2("common.messagePlacement.topLeft") },
      { value: "top-right", label: t2("common.messagePlacement.topRight") },
      { value: "bottom-left", label: t2("common.messagePlacement.bottomLeft") },
      { value: "bottom-right", label: t2("common.messagePlacement.bottomRight") }
    ];
    const fieldStyle = {
      marginBottom: "20px"
    };
    const labelStyle = {
      display: "block",
      marginBottom: "8px",
      fontWeight: 500,
      fontSize: "14px",
      color: theme.textColor
    };
    const helpTextStyle = {
      marginTop: "6px",
      fontSize: "12px",
      color: theme.secondaryTextColor
    };
    const selectStyle = {
      width: "100%",
      boxSizing: "border-box"
    };
    return /* @__PURE__ */ u$3(SettingsCard, { title: t2("common.generalSettings.title"), children: [
      /* @__PURE__ */ u$3("div", { style: fieldStyle, children: [
        /* @__PURE__ */ u$3("label", { style: labelStyle, children: t2("common.messagePlacement.label") }),
        /* @__PURE__ */ u$3(
          Select,
          {
            value: placement,
            options: placements,
            onChange: (value) => onPlacementChange(value),
            style: selectStyle
          }
        )
      ] }),
      /* @__PURE__ */ u$3("div", { children: [
        /* @__PURE__ */ u$3("label", { style: labelStyle, children: t2("common.messageAlertDuration.label") }),
        /* @__PURE__ */ u$3(
          Input,
          {
            value: alertDuration,
            onChange: onAlertDurationChange,
            placeholder: t2("common.messageAlertDuration.placeholder")
          }
        ),
        /* @__PURE__ */ u$3("div", { style: helpTextStyle, children: t2("common.messageAlertDuration.help") })
      ] })
    ] });
  }
  const NEXT_LOCALE = {
    zh: "en",
    en: "zh"
  };
  const LOCALE_LABELS = {
    zh: "中文",
    en: "English"
  };
  function LanguageToggleButton() {
    const { locale, setLocale } = useI18n();
    const nextLocale = NEXT_LOCALE[locale];
    return /* @__PURE__ */ u$3(Button, { variant: "secondary", size: "small", onClick: () => setLocale(nextLocale), children: `🌐 ${LOCALE_LABELS[nextLocale]}` });
  }
  const Overlay = b$1("div")`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 10001;
  display: flex;
  align-items: center;
  justify-content: center;
`;
  const ModalContainer = b$1("div")`
  background: var(--modal-bg);
  color: var(--modal-text);
  border-radius: 12px;
  padding: 24px;
  min-width: 480px;
  width: auto;
  max-width: 50vw;
  max-height: 80vh;
  overflow-y: auto;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;

  @media (max-width: 640px) {
    min-width: auto;
    width: 90vw;
  }
`;
  function Modal({
    isOpen,
    onClose,
    title,
    headerActions,
    children,
    className = "",
    style = {}
  }) {
    const { theme } = useTheme();
    h$1(() => {
      if (!isOpen) return;
      const handleEsc = (e2) => {
        if (e2.key === "Escape") {
          onClose();
        }
      };
      document.addEventListener("keydown", handleEsc);
      return () => document.removeEventListener("keydown", handleEsc);
    }, [isOpen, onClose]);
    if (!isOpen) return null;
    const cssVariables = {
      "--modal-bg": theme.panelBackground,
      "--modal-text": theme.textColor,
      ...style
    };
    const headerStyle = {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: title || headerActions ? "20px" : "0"
    };
    const titleStyle = {
      margin: 0,
      color: theme.textColor,
      fontSize: "20px",
      fontWeight: 600
    };
    const closeButtonStyle = {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: theme.secondaryTextColor,
      padding: 0,
      width: "30px",
      height: "30px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "4px",
      transition: "background-color 0.2s ease"
    };
    return /* @__PURE__ */ u$3(Overlay, { onClick: onClose, children: /* @__PURE__ */ u$3(
      ModalContainer,
      {
        className,
        style: cssVariables,
        onClick: (e2) => e2.stopPropagation(),
        children: [
          /* @__PURE__ */ u$3("div", { style: headerStyle, children: [
            title && /* @__PURE__ */ u$3("h2", { style: titleStyle, children: title }),
            /* @__PURE__ */ u$3("div", { style: { display: "flex", alignItems: "center", gap: "12px", flexShrink: 0 }, children: [
              headerActions,
              /* @__PURE__ */ u$3(
                "button",
                {
                  style: closeButtonStyle,
                  onClick: onClose,
                  onMouseEnter: (e2) => {
                    const target = e2.currentTarget;
                    target.style.backgroundColor = theme.borderColor;
                  },
                  onMouseLeave: (e2) => {
                    const target = e2.currentTarget;
                    target.style.backgroundColor = "transparent";
                  },
                  children: /* @__PURE__ */ u$3(
                    "svg",
                    {
                      xmlns: "http://www.w3.org/2000/svg",
                      width: "18",
                      height: "18",
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      strokeWidth: "2",
                      strokeLinecap: "round",
                      children: /* @__PURE__ */ u$3("path", { d: "M6 6l12 12M18 6L6 18" })
                    }
                  )
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ u$3("div", { children })
        ]
      }
    ) });
  }
  const CONFIRM_TIMEOUT_MS = 4e3;
  function ResetSettingsButton({ onReset }) {
    const { t: t2 } = useI18n();
    const [confirming, setConfirming] = d$2(false);
    h$1(() => {
      if (!confirming) {
        return void 0;
      }
      const timer = window.setTimeout(() => setConfirming(false), CONFIRM_TIMEOUT_MS);
      return () => window.clearTimeout(timer);
    }, [confirming]);
    const handleClick = () => {
      if (!confirming) {
        setConfirming(true);
        return;
      }
      setConfirming(false);
      onReset();
    };
    return /* @__PURE__ */ u$3(Button, { variant: confirming ? "danger" : "secondary", onClick: handleClick, children: confirming ? t2("common.resetConfirm") : t2("common.resetSettings") });
  }
  const StyledButton$1 = b$1("button")`
  position: fixed;
  left: var(--left-position);
  bottom: 20px;
  width: 40px;
  height: 40px;
  background-color: ${(props) => props.$bgColor};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10000;
  color: white;
  transition:
    left 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94),
    opacity 0.2s ease,
    transform 0.2s ease;
  opacity: 0.9;
  border: none;

  &:hover {
    opacity: 1;
    transform: scale(1.05);
  }
`;
  const SettingsIcon = b$1("svg")`
  width: 20px;
  height: 20px;
  fill: currentColor;
`;
  function SettingsButton({
    onClick,
    isVisible,
    backgroundColor = "#1da1f2"
  }) {
    const buttonStyle = {
      "--left-position": isVisible ? "10px" : "-40px"
    };
    return /* @__PURE__ */ u$3(StyledButton$1, { style: buttonStyle, onClick, $bgColor: backgroundColor, children: /* @__PURE__ */ u$3(SettingsIcon, { viewBox: "0 0 24 24", children: /* @__PURE__ */ u$3("path", { d: "M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.82,11.69,4.82,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z" }) }) });
  }
  function ButtonPositionSettings({ values, onChange }) {
    const { theme } = useTheme();
    const { t: t2 } = useI18n();
    const labelStyle = {
      display: "block",
      marginBottom: "8px",
      fontWeight: 500,
      fontSize: "14px",
      color: theme.textColor
    };
    return /* @__PURE__ */ u$3(SettingsCard, { title: t2("settings.position.title"), children: /* @__PURE__ */ u$3("div", { style: { display: "flex", flexDirection: "column", gap: "16px" }, children: [
      /* @__PURE__ */ u$3("div", { style: { display: "flex", gap: "24px", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u$3("div", { style: { flex: "1", minWidth: "120px" }, children: [
          /* @__PURE__ */ u$3("label", { style: labelStyle, children: t2("settings.position.vertical") }),
          /* @__PURE__ */ u$3("div", { style: { display: "flex", gap: "8px" }, children: [
            /* @__PURE__ */ u$3(
              Button,
              {
                variant: values.buttonPositionVertical === "top" ? "primary" : "secondary",
                size: "small",
                onClick: () => onChange("buttonPositionVertical", "top"),
                children: t2("settings.position.top")
              }
            ),
            /* @__PURE__ */ u$3(
              Button,
              {
                variant: values.buttonPositionVertical === "bottom" ? "primary" : "secondary",
                size: "small",
                onClick: () => onChange("buttonPositionVertical", "bottom"),
                children: t2("settings.position.bottom")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ u$3("div", { style: { flex: "1", minWidth: "120px" }, children: [
          /* @__PURE__ */ u$3("label", { style: labelStyle, children: t2("settings.position.verticalValue") }),
          /* @__PURE__ */ u$3(
            Input,
            {
              value: values.buttonPositionVerticalValue,
              onChange: (value) => onChange("buttonPositionVerticalValue", value),
              placeholder: "8"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ u$3("div", { style: { display: "flex", gap: "24px", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ u$3("div", { style: { flex: "1", minWidth: "120px" }, children: [
          /* @__PURE__ */ u$3("label", { style: labelStyle, children: t2("settings.position.horizontal") }),
          /* @__PURE__ */ u$3("div", { style: { display: "flex", gap: "8px" }, children: [
            /* @__PURE__ */ u$3(
              Button,
              {
                variant: values.buttonPositionHorizontal === "left" ? "primary" : "secondary",
                size: "small",
                onClick: () => onChange("buttonPositionHorizontal", "left"),
                children: t2("settings.position.left")
              }
            ),
            /* @__PURE__ */ u$3(
              Button,
              {
                variant: values.buttonPositionHorizontal === "right" ? "primary" : "secondary",
                size: "small",
                onClick: () => onChange("buttonPositionHorizontal", "right"),
                children: t2("settings.position.right")
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ u$3("div", { style: { flex: "1", minWidth: "120px" }, children: [
          /* @__PURE__ */ u$3("label", { style: labelStyle, children: t2("settings.position.horizontalValue") }),
          /* @__PURE__ */ u$3(
            Input,
            {
              value: values.buttonPositionHorizontalValue,
              onChange: (value) => onChange("buttonPositionHorizontalValue", value),
              placeholder: "8"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ u$3("div", { style: { fontSize: "12px", color: theme.secondaryTextColor }, children: t2("settings.position.valueHelp") })
    ] }) });
  }
  function createSettingsHook(storageKey, defaultSettings) {
    const storageManager = new StorageManager(storageKey, defaultSettings);
    const settingsSignal = y(storageManager.loadSettings());
    const computedSettings = p(() => settingsSignal.value);
    const updateSettings = (newSettings) => {
      const updated = storageManager.saveSettings(newSettings);
      settingsSignal.value = updated;
      window.dispatchEvent(new CustomEvent(SETTINGS_CHANGE_EVENT));
    };
    const resetSettings = () => {
      const reset = storageManager.resetSettings();
      settingsSignal.value = reset;
      window.dispatchEvent(new CustomEvent(SETTINGS_CHANGE_EVENT));
      return reset;
    };
    const getSetting = (key) => {
      return settingsSignal.value[key];
    };
    const setSetting = (key, value) => {
      updateSettings({ [key]: value });
    };
    return {
      // 获取当前设置
      get settings() {
        return computedSettings.value;
      },
      // 更新设置
      updateSettings,
      // 重置设置
      resetSettings,
      // 获取单个设置项
      getSetting,
      // 设置单个设置项
      setSetting,
      // 响应式信号（用于组件订阅）
      signal: settingsSignal
    };
  }
  const DEFAULT_SETTINGS = {
    ...DEFAULT_MESSAGE_SETTINGS,
    fileName: "<%Userid> <%Tid>_p<%PicNo>",
    showDownloadButton: true,
    videoFileName: "<%Userid> <%Tid>",
    showVideoDownloadButton: false,
    showUniversalDownloadButton: true,
    showFollowBadge: true,
    autoLikeOnDownload: false,
    downloadOnManualLike: false,
    autoLikeApiFallback: false,
    buttonPositionVertical: "bottom",
    buttonPositionHorizontal: "right",
    buttonPositionVerticalValue: "64",
    buttonPositionHorizontalValue: "8",
    hideEditImageButton: false
  };
  const settingsHook = createSettingsHook(STORAGE_KEY$1, DEFAULT_SETTINGS);
  function useDownloaderSettings() {
    const [settings, setSettings] = d$2(settingsHook.signal.value);
    h$1(() => {
      const unsubscribe = settingsHook.signal.subscribe((value) => {
        setSettings(value);
      });
      return () => unsubscribe();
    }, []);
    return {
      settings,
      setSetting: settingsHook.setSetting,
      updateSettings: settingsHook.updateSettings,
      resetSettings: settingsHook.resetSettings,
      getSetting: settingsHook.getSetting
    };
  }
  const zhTranslations$1 = {
    common: {
      ok: "确定",
      cancel: "取消",
      close: "关闭",
      reset: "重置",
      resetSettings: "重置为默认设置",
      resetConfirm: "确认重置？",
      save: "保存",
      loading: "加载中...",
      error: "错误",
      success: "成功",
      warning: "警告",
      info: "信息",
      generalSettings: {
        title: "通用设置"
      },
      messagePlacement: {
        label: "消息弹窗位置",
        top: "顶部居中",
        bottom: "底部居中",
        topLeft: "左上角",
        topRight: "右上角",
        bottomLeft: "左下角",
        bottomRight: "右下角"
      },
      messageAlertDuration: {
        label: "警告提示时长(ms)",
        placeholder: "3000",
        help: "警告/错误提示的停留时长（毫秒）。填 0 或负数则常驻不消失，需手动关闭。成功提示固定 3 秒。"
      }
    },
    button: {
      download: "下载",
      settings: "设置"
    },
    settings: {
      position: {
        title: "按钮位置设置",
        vertical: "垂直方向",
        horizontal: "水平方向",
        top: "上",
        bottom: "下",
        left: "左",
        right: "右",
        verticalValue: "垂直距离",
        horizontalValue: "水平距离",
        valueHelp: "纯数字默认 px，也可输入带单位的值如 1rem、10%"
      }
    }
  };
  const enTranslations$1 = {
    common: {
      ok: "OK",
      cancel: "Cancel",
      close: "Close",
      reset: "Reset",
      resetSettings: "Reset to default settings",
      resetConfirm: "Confirm reset?",
      save: "Save",
      loading: "Loading...",
      error: "Error",
      success: "Success",
      warning: "Warning",
      info: "Info",
      generalSettings: {
        title: "General Settings"
      },
      messagePlacement: {
        label: "Message Placement",
        top: "Top Center",
        bottom: "Bottom Center",
        topLeft: "Top Left",
        topRight: "Top Right",
        bottomLeft: "Bottom Left",
        bottomRight: "Bottom Right"
      },
      messageAlertDuration: {
        label: "Alert Duration (ms)",
        placeholder: "3000",
        help: "How long warning/error messages stay, in milliseconds. 0 or negative keeps them until dismissed. Success messages always stay 3s."
      }
    },
    button: {
      download: "Download",
      settings: "Settings"
    },
    settings: {
      position: {
        title: "Button Position",
        vertical: "Vertical",
        horizontal: "Horizontal",
        top: "Top",
        bottom: "Bottom",
        left: "Left",
        right: "Right",
        verticalValue: "Vertical Offset",
        horizontalValue: "Horizontal Offset",
        valueHelp: "Pure numbers default to px, also supports values like 1rem, 10%"
      }
    }
  };
  const zhTranslations = {
    title: "X(Twitter) Downloader 设置",
    settings: {
      image: {
        title: "图片下载设置",
        fileName: "图片文件名格式",
        fileNamePlaceholder: "<%Userid> <%Tid>_p<%PicNo>",
        fileNameHelp: "可用变量：<%Userid>、<%Tid>、<%Time>、<%PicName>、<%PicNo>",
        showButton: "显示图片下载按钮"
      },
      video: {
        title: "视频下载设置",
        fileName: "视频文件名格式",
        fileNamePlaceholder: "<%Userid> <%Tid>_video_<%Time>",
        fileNameHelp: "可用变量：<%Userid>、<%Tid>、<%Time>",
        showButton: "显示视频下载按钮"
      },
      universal: {
        title: "通用下载设置",
        showButton: "显示通用下载按钮",
        showButtonHelp: "在推文操作栏中显示统一的下载按钮，自动检测媒体类型",
        showFollowBadge: "显示关注状态标识",
        showFollowBadgeHelp: "在推文用户名右侧显示是否已关注该用户",
        autoLike: "下载时自动点赞",
        autoLikeHelp: "下载图片或视频时自动为推文点赞。自动化点赞可能增加账号风控风险。",
        downloadOnManualLike: "手动点赞后自动下载",
        downloadOnManualLikeHelp: "手动点赞后自动下载推文中的图片或视频（无法确认点赞结果时仍会下载并提示）。按住 Shift 键点赞可临时禁用自动下载。",
        autoLikeApiFallback: "点赞失败时使用 API fallback",
        autoLikeApiFallbackHelp: "当无法监听到 X 原生点赞响应时，直接调用 FavoriteTweet API 重试。开启后可能增加机器人检测风险。",
        hideEditImage: "隐藏图片编辑按钮",
        hideEditImageHelp: '隐藏推文图片上的 "Edit image" 按钮'
      }
    },
    messages: {
      downloadStart: "开始下载",
      downloadSuccess: "下载成功",
      downloadError: "下载失败",
      noMediaFound: "未找到媒体文件",
      settingsReset: "设置已重置",
      imagesDownloadSuccess: "成功下载 {count} 张图片",
      videoDownloadSuccess: "视频下载成功",
      cannotRecognizeTweet: "无法识别推文，请重试",
      videoLinkNotFound: "未找到视频下载链接",
      tweetAlreadyLiked: "推文已点赞",
      likeSuccess: "点赞成功",
      likeButtonNotFound: "未找到点赞按钮",
      cannotGetAuthInfo: "无法获取认证信息",
      networkRequestFailed: "网络请求失败 ({status})",
      likeFailed: "点赞失败: {error}",
      likeResponseError: "点赞响应异常",
      manualLikeResponseUncertain: "@{user} 点赞响应异常，下载已继续（{error}）。点击打开该推文",
      manualLikeResponseMissing: "@{user} 点赞可能未成功（未收到响应），下载已继续。点击打开该推文",
      downloadFailed: "下载失败",
      videoDownloadFailed: "视频下载失败",
      imageDownloadFailed: "图片下载失败",
      fieldMissing: "无法获取 {fields}，文件名将包含 unknown，可能导致重复且无法溯源"
    },
    ui: {
      downloading: "下载中...",
      downloadVideo: "下载视频",
      downloadImage: "下载原图",
      downloadImages: "下载 {count} 张图片",
      downloadVideos: "下载 {count} 个视频",
      copied: "已复制到剪贴板",
      copyFailed: "复制失败"
    },
    badge: {
      following: "已关注",
      notFollowing: "未关注"
    }
  };
  const enTranslations = {
    title: "X(Twitter) Downloader Settings",
    settings: {
      image: {
        title: "Image Download Settings",
        fileName: "Image filename format",
        fileNamePlaceholder: "<%Userid> <%Tid>_p<%PicNo>",
        fileNameHelp: "Available variables: <%Userid>, <%Tid>, <%Time>, <%PicName>, <%PicNo>",
        showButton: "Show image download button"
      },
      video: {
        title: "Video Download Settings",
        fileName: "Video filename format",
        fileNamePlaceholder: "<%Userid> <%Tid>_video_<%Time>",
        fileNameHelp: "Available variables: <%Userid>, <%Tid>, <%Time>",
        showButton: "Show video download button"
      },
      universal: {
        title: "Universal Download Settings",
        showButton: "Show universal download button",
        showButtonHelp: "Display unified download button in tweet actions, automatically detects media type",
        showFollowBadge: "Show follow status badge",
        showFollowBadgeHelp: "Display whether you follow the user beside the tweet username",
        autoLike: "Auto-like on download",
        autoLikeHelp: "Automatically like the tweet when downloading images or videos. Automated likes may increase account risk.",
        downloadOnManualLike: "Download on manual like",
        downloadOnManualLikeHelp: "Automatically download tweet media after you manually like a tweet. If the like result cannot be confirmed, the download still proceeds with a notice. Hold Shift while clicking like to temporarily disable auto-download.",
        autoLikeApiFallback: "Use API fallback when auto-like fails",
        autoLikeApiFallbackHelp: "Directly calls the FavoriteTweet API when the native X like response cannot be observed. Enabling this may increase bot-detection risk.",
        hideEditImage: "Hide edit image button",
        hideEditImageHelp: 'Hide the "Edit image" button on tweet images'
      }
    },
    messages: {
      downloadStart: "Download started",
      downloadSuccess: "Download successful",
      downloadError: "Download failed",
      noMediaFound: "No media found",
      settingsReset: "Settings reset",
      imagesDownloadSuccess: "Successfully downloaded {count} images",
      videoDownloadSuccess: "Video download successful",
      cannotRecognizeTweet: "Cannot recognize tweet, please try again",
      videoLinkNotFound: "Video download link not found",
      tweetAlreadyLiked: "Tweet already liked",
      likeSuccess: "Like successful",
      likeButtonNotFound: "Like button not found",
      cannotGetAuthInfo: "Cannot get authentication info",
      networkRequestFailed: "Network request failed ({status})",
      likeFailed: "Like failed: {error}",
      likeResponseError: "Like response error",
      manualLikeResponseUncertain: "Like response error for @{user}, download continued ({error}). Click to open the tweet",
      manualLikeResponseMissing: "@{user} like may not have gone through (no response observed), download continued. Click to open the tweet",
      downloadFailed: "Download failed",
      videoDownloadFailed: "Video download failed",
      imageDownloadFailed: "Image download failed",
      fieldMissing: "Cannot resolve {fields}, filename will contain unknown, may cause duplicates"
    },
    ui: {
      downloading: "Downloading...",
      downloadVideo: "Download Video",
      downloadImage: "Download Image",
      downloadImages: "Download {count} Images",
      downloadVideos: "Download {count} Videos",
      copied: "Copied to clipboard",
      copyFailed: "Copy failed"
    },
    badge: {
      following: "Following",
      notFollowing: "Not following"
    }
  };
  i18n.addTranslations("zh", zhTranslations$1);
  i18n.addTranslations("zh", zhTranslations);
  i18n.addTranslations("en", enTranslations$1);
  i18n.addTranslations("en", enTranslations);
  function SettingsPanel({ isOpen, onClose }) {
    const { settings, setSetting, resetSettings } = useDownloaderSettings();
    const { t: t2 } = useI18n();
    const { theme } = useTheme();
    const [resetKey, setResetKey] = d$2(0);
    const fieldStyle = {
      marginBottom: "20px"
    };
    const labelStyle = {
      display: "block",
      marginBottom: "8px",
      fontWeight: 500,
      fontSize: "14px",
      color: theme.textColor
    };
    const helpTextStyle = {
      marginTop: "6px",
      fontSize: "12px",
      color: theme.secondaryTextColor,
      paddingLeft: "24px"
    };
    return /* @__PURE__ */ u$3(
      Modal,
      {
        isOpen,
        onClose,
        title: t2("title"),
        headerActions: /* @__PURE__ */ u$3(LanguageToggleButton, {}),
        children: /* @__PURE__ */ u$3("div", { children: [
          /* @__PURE__ */ u$3(
            GeneralSettingsCard,
            {
              placement: settings.messagePlacement,
              alertDuration: settings.messageAlertDuration,
              onPlacementChange: (placement) => setSetting("messagePlacement", placement),
              onAlertDurationChange: (value) => setSetting("messageAlertDuration", value)
            }
          ),
          /* @__PURE__ */ u$3(SettingsCard, { title: t2("settings.image.title"), children: [
            /* @__PURE__ */ u$3("div", { style: fieldStyle, children: [
              /* @__PURE__ */ u$3("label", { style: labelStyle, children: t2("settings.image.fileName") }),
              /* @__PURE__ */ u$3(
                Input,
                {
                  value: settings.fileName,
                  onChange: (value) => setSetting("fileName", value),
                  placeholder: t2("settings.image.fileNamePlaceholder")
                }
              ),
              /* @__PURE__ */ u$3("div", { style: { marginTop: "6px", fontSize: "12px", color: theme.secondaryTextColor }, children: t2("settings.image.fileNameHelp") })
            ] }),
            /* @__PURE__ */ u$3(
              Checkbox,
              {
                checked: settings.showDownloadButton,
                onChange: (checked) => setSetting("showDownloadButton", checked),
                children: t2("settings.image.showButton")
              }
            )
          ] }),
          /* @__PURE__ */ u$3(SettingsCard, { title: t2("settings.video.title"), children: [
            /* @__PURE__ */ u$3("div", { style: fieldStyle, children: [
              /* @__PURE__ */ u$3("label", { style: labelStyle, children: t2("settings.video.fileName") }),
              /* @__PURE__ */ u$3(
                Input,
                {
                  value: settings.videoFileName,
                  onChange: (value) => setSetting("videoFileName", value),
                  placeholder: t2("settings.video.fileNamePlaceholder")
                }
              ),
              /* @__PURE__ */ u$3("div", { style: { marginTop: "6px", fontSize: "12px", color: theme.secondaryTextColor }, children: t2("settings.video.fileNameHelp") })
            ] }),
            /* @__PURE__ */ u$3(
              Checkbox,
              {
                checked: settings.showVideoDownloadButton,
                onChange: (checked) => setSetting("showVideoDownloadButton", checked),
                children: t2("settings.video.showButton")
              }
            )
          ] }),
          /* @__PURE__ */ u$3(SettingsCard, { title: t2("settings.universal.title"), children: [
            /* @__PURE__ */ u$3("div", { children: [
              /* @__PURE__ */ u$3(
                Checkbox,
                {
                  checked: settings.showUniversalDownloadButton,
                  onChange: (checked) => setSetting("showUniversalDownloadButton", checked),
                  children: t2("settings.universal.showButton")
                }
              ),
              /* @__PURE__ */ u$3("div", { style: helpTextStyle, children: t2("settings.universal.showButtonHelp") })
            ] }),
            /* @__PURE__ */ u$3("div", { style: { marginTop: "16px" }, children: [
              /* @__PURE__ */ u$3(
                Checkbox,
                {
                  checked: settings.showFollowBadge,
                  onChange: (checked) => setSetting("showFollowBadge", checked),
                  children: t2("settings.universal.showFollowBadge")
                }
              ),
              /* @__PURE__ */ u$3("div", { style: helpTextStyle, children: t2("settings.universal.showFollowBadgeHelp") })
            ] }),
            /* @__PURE__ */ u$3("div", { style: { marginTop: "16px" }, children: [
              /* @__PURE__ */ u$3(
                Checkbox,
                {
                  checked: settings.downloadOnManualLike,
                  onChange: (checked) => setSetting("downloadOnManualLike", checked),
                  children: t2("settings.universal.downloadOnManualLike")
                }
              ),
              /* @__PURE__ */ u$3("div", { style: helpTextStyle, children: t2("settings.universal.downloadOnManualLikeHelp") })
            ] }),
            /* @__PURE__ */ u$3("div", { style: { marginTop: "16px" }, children: [
              /* @__PURE__ */ u$3(
                Checkbox,
                {
                  checked: settings.autoLikeOnDownload,
                  onChange: (checked) => setSetting("autoLikeOnDownload", checked),
                  children: t2("settings.universal.autoLike")
                }
              ),
              /* @__PURE__ */ u$3("div", { style: helpTextStyle, children: t2("settings.universal.autoLikeHelp") })
            ] }),
            /* @__PURE__ */ u$3("div", { style: { marginTop: "16px" }, children: [
              /* @__PURE__ */ u$3(
                Checkbox,
                {
                  checked: settings.autoLikeApiFallback,
                  onChange: (checked) => setSetting("autoLikeApiFallback", checked),
                  children: t2("settings.universal.autoLikeApiFallback")
                }
              ),
              /* @__PURE__ */ u$3("div", { style: helpTextStyle, children: t2("settings.universal.autoLikeApiFallbackHelp") })
            ] }),
            /* @__PURE__ */ u$3("div", { style: { marginTop: "16px" }, children: [
              /* @__PURE__ */ u$3(
                Checkbox,
                {
                  checked: settings.hideEditImageButton,
                  onChange: (checked) => setSetting("hideEditImageButton", checked),
                  children: t2("settings.universal.hideEditImage")
                }
              ),
              /* @__PURE__ */ u$3("div", { style: helpTextStyle, children: t2("settings.universal.hideEditImageHelp") })
            ] })
          ] }),
          /* @__PURE__ */ u$3(
            ButtonPositionSettings,
            {
              values: {
                buttonPositionVertical: settings.buttonPositionVertical,
                buttonPositionHorizontal: settings.buttonPositionHorizontal,
                buttonPositionVerticalValue: settings.buttonPositionVerticalValue,
                buttonPositionHorizontalValue: settings.buttonPositionHorizontalValue
              },
              onChange: (key, value) => setSetting(key, value)
            }
          ),
          /* @__PURE__ */ u$3("div", { style: { display: "flex", justifyContent: "flex-end" }, children: /* @__PURE__ */ u$3(
            ResetSettingsButton,
            {
              onReset: () => {
                resetSettings();
                setResetKey((prev) => prev + 1);
              }
            }
          ) })
        ] }, resetKey)
      }
    );
  }
  function App() {
    const [isSettingsPanelOpen, setIsSettingsPanelOpen] = d$2(false);
    const [isMouseNearLeft, setIsMouseNearLeft] = d$2(false);
    h$1(() => {
      const handleMouseMove = (e2) => {
        const isNear = e2.clientX < 100 && e2.clientY > window.innerHeight * (2 / 3);
        setIsMouseNearLeft(isNear);
      };
      const handleOpenSettings = () => setIsSettingsPanelOpen(true);
      document.addEventListener("mousemove", handleMouseMove);
      window.addEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener(OPEN_SETTINGS_EVENT, handleOpenSettings);
      };
    }, []);
    const isVisible = isMouseNearLeft || isSettingsPanelOpen;
    return /* @__PURE__ */ u$3(S$1, { children: [
      /* @__PURE__ */ u$3(
        SettingsButton,
        {
          onClick: () => setIsSettingsPanelOpen(!isSettingsPanelOpen),
          isVisible,
          backgroundColor: "#1da1f2"
        }
      ),
      /* @__PURE__ */ u$3(SettingsPanel, { isOpen: isSettingsPanelOpen, onClose: () => setIsSettingsPanelOpen(false) })
    ] });
  }
  const spin = f$1`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;
  const StyledButton = b$1("button")`
  position: absolute;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.8);
  border: 2px solid rgba(255, 255, 255, 0.9);
  cursor: pointer;
  opacity: 0.8;
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
  transform: scale(1);
  top: var(--top);
  right: var(--right);
  bottom: var(--bottom);
  left: var(--left);

  &:hover:not(:disabled) {
    opacity: 1;
    transform: scale(1.05);
  }
`;
  const DownloadIcon$1 = b$1("svg")`
  width: var(--icon-width, 20px);
  height: var(--icon-height, 20px);
  fill: var(--icon-color, white);
`;
  const LoadingIcon = b$1("svg")`
  width: var(--icon-width, 18px);
  height: var(--icon-height, 18px);
  animation: ${spin} 1s linear infinite;
  fill: none;
  color: var(--icon-color, white);
`;
  const defaultDownloadIcon = /* @__PURE__ */ u$3(DownloadIcon$1, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: /* @__PURE__ */ u$3("path", { d: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" }) });
  const defaultLoadingIcon = /* @__PURE__ */ u$3(LoadingIcon, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: /* @__PURE__ */ u$3(
    "circle",
    {
      cx: "12",
      cy: "12",
      r: "10",
      stroke: "currentColor",
      strokeWidth: "4",
      fill: "none",
      strokeDasharray: "31.416",
      strokeDashoffset: "15.708"
    }
  ) });
  const defaultCopyIcon = /* @__PURE__ */ u$3(DownloadIcon$1, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: /* @__PURE__ */ u$3("path", { d: "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z" }) });
  function DownloadButton({
    title,
    isDownloading = false,
    disabled = false,
    icon = defaultDownloadIcon,
    shiftIcon = defaultCopyIcon,
    loadingIcon = defaultLoadingIcon,
    style = {},
    className = "",
    onClick
  }) {
    const isDisabled = disabled || isDownloading;
    const isShiftPressed = useGlobalKey("Shift");
    const handleClick = (e2) => {
      preventEventPropagation(e2);
      if (isDisabled) return;
      onClick?.(e2, isShiftPressed);
    };
    const convertStyleToCSSVars = (styles) => {
      const cssVars = {};
      for (const [key, value] of Object.entries(styles)) {
        const cssVarName = `--${key.replace(/[A-Z]/g, "-$&").toLowerCase()}`;
        cssVars[cssVarName] = value;
      }
      return cssVars;
    };
    const buttonStyle = {
      // 功能性 CSS 变量
      "--cursor": isDisabled ? "not-allowed" : "pointer",
      "--opacity": isDownloading ? "0.5" : "0.8",
      "--transform": isDownloading ? "scale(0.95)" : "scale(1)",
      "--hover-transform": isDownloading ? "scale(0.95)" : "scale(1.05)",
      ...!style.top && !style.bottom && { "--bottom": "8px" },
      ...!style.right && !style.left && { "--right": "8px" },
      ...convertStyleToCSSVars(style)
    };
    return /* @__PURE__ */ u$3(
      StyledButton,
      {
        className,
        style: buttonStyle,
        onClick: handleClick,
        onMouseDown: (e2) => {
          e2.preventDefault();
          return false;
        },
        title,
        disabled: isDisabled,
        children: isDownloading ? loadingIcon : isShiftPressed && shiftIcon ? shiftIcon : icon
      }
    );
  }
  function handleDownloadError(error2, prefix = i18n.t("messages.downloadFailed")) {
    console.error(`${prefix}:`, error2);
    const errorMessage = error2 instanceof Error ? error2.message : String(error2);
    message.error(`${prefix}: ${errorMessage}`);
  }
  const DETAIL_TWEET_SELECTOR = '[data-navigation-stop]:not([data-href]) > article:not([role="none"])';
  const TWEET_SELECTOR = [
    'article[data-testid="tweet"]',
    '[role="article"][data-href*="/status/"]',
    DETAIL_TWEET_SELECTOR
  ].join(", ");
  const COMPOSER_SELECTOR = "[data-composer], [data-media-upload-dropzone]";
  const DIALOG_SELECTOR = '[role="dialog"]';
  const CONTAINER_SELECTOR = `${TWEET_SELECTOR}, ${DIALOG_SELECTOR}`;
  const LIKE_CONTROL_SELECTOR = [
    'button[data-testid="like"]',
    'button[data-testid="unlike"]',
    '[data-engagement-action="like"] button',
    'button[data-engagement-action="like"]'
  ].join(", ");
  const DETAIL_AUTHOR_SELECTOR = `${DETAIL_TWEET_SELECTOR} [data-anchor-to-hovered-child]`;
  const USER_NAME_SELECTOR = `[data-testid="User-Name"], [id$="-author"], ${DETAIL_AUTHOR_SELECTOR}`;
  const IMAGE_SELECTOR = 'img[src^="https://pbs.twimg.com/media/"]';
  const VIDEO_SELECTOR = "video";
  const GIF_VIDEO_SELECTOR = 'video[src^="https://video.twimg.com/tweet_video/"], video[poster^="https://pbs.twimg.com/tweet_video_thumb/"]';
  const VIDEO_GROUP_SELECTOR = '[role="group"][data-press-control]';
  function findTweetContainer(element) {
    return element.closest(CONTAINER_SELECTOR);
  }
  function parseStatusLink(href) {
    const match = href?.match(
      /^(?:https:\/\/(?:twitter|x)\.com)?\/(\w+|i\/web)\/status\/(\d+)(?:[/?#]|$)/i
    );
    if (!match) return void 0;
    return { tweetId: match[2], username: match[1] === "i/web" ? void 0 : match[1] };
  }
  function getPermalink(container) {
    if (!container.matches(DETAIL_TWEET_SELECTOR)) return parseStatusLink(container.dataset.href);
    const links = container.querySelectorAll(
      'a[aria-current="page"][href*="/status/"]'
    );
    for (const link of Array.from(links)) {
      if (findTweetContainer(link) !== container || link.closest(`[role="link"], ${COMPOSER_SELECTOR}`))
        continue;
      const status = parseStatusLink(link.getAttribute("href"));
      if (status) return status;
    }
    return void 0;
  }
  function isInsideQuoteTweet(element, container = findTweetContainer(element)) {
    const link = element.closest('[role="link"]');
    if (link && link !== container && (!container || container.contains(link)) && link.querySelector('time, a[id$="-time"][href*="/status/"]')) {
      return true;
    }
    if (!(element instanceof HTMLImageElement || element instanceof HTMLVideoElement)) return false;
    const card = element.closest('[id^="id"]:not([aria-labelledby])');
    if (card && card !== container && (!container || container.contains(card)) && card.querySelector("time"))
      return true;
    const mediaLink = element.closest('a[data-engagement-action="media"]');
    const mediaId = parseStatusLink(mediaLink?.getAttribute("href"))?.tweetId;
    if (!mediaId || !container) return false;
    const tweetId = getPermalink(container)?.tweetId;
    return Boolean(tweetId && tweetId !== mediaId);
  }
  function belongsToTweet(element, container) {
    return findTweetContainer(element) === container && !element.closest(COMPOSER_SELECTOR) && !isInsideQuoteTweet(element, container);
  }
  function findTweetAuthor(container) {
    const author = Array.from(container.querySelectorAll(USER_NAME_SELECTOR)).find(
      (candidate) => belongsToTweet(candidate, container)
    );
    if (!author?.matches(DETAIL_AUTHOR_SELECTOR)) return author;
    const handle = Array.from(author.querySelectorAll('a[href^="/"]')).find(
      (link) => link.textContent?.trim().startsWith("@")
    );
    return handle?.parentElement ?? void 0;
  }
  function getTweetIdentity(container) {
    if (container.matches(DIALOG_SELECTOR)) {
      return parseStatusLink(window.location.pathname) ?? { tweetId: void 0, username: void 0 };
    }
    const permalink = getPermalink(container);
    if (permalink) return permalink;
    if (!container.matches(TWEET_SELECTOR)) return { tweetId: void 0, username: void 0 };
    const username = findTweetAuthor(container)?.querySelector('a[href^="/"]')?.getAttribute("href")?.match(/^\/(\w+)(?:[/?#]|$)/)?.[1];
    const links = container.querySelectorAll('a[href*="/status/"]');
    let fallback;
    for (const link of Array.from(links)) {
      const status = parseStatusLink(link.getAttribute("href"));
      if (!status || !belongsToTweet(link, container)) continue;
      if (username && status.username && username.toLowerCase() !== status.username.toLowerCase()) {
        continue;
      }
      const identity = { tweetId: status.tweetId, username: username ?? status.username };
      if (link.querySelector("time") || link.id.endsWith("-time")) return identity;
      fallback ?? (fallback = identity);
    }
    return fallback ?? { tweetId: void 0, username };
  }
  function isCurrentTweet(container, tweetId) {
    return container.isConnected && container.matches(CONTAINER_SELECTOR) && getTweetIdentity(container).tweetId === tweetId;
  }
  function findTweetLikeButtons(container) {
    return Array.from(container.querySelectorAll(LIKE_CONTROL_SELECTOR)).filter(
      (button) => belongsToTweet(button, container)
    );
  }
  function findTweetActionGroup(container) {
    const group = findTweetLikeButtons(container)[0]?.closest('[role="group"]');
    return group && container.contains(group) ? group : void 0;
  }
  function getLikeButtonState(button) {
    if (!button) return "unknown";
    const pressed = button.getAttribute("aria-pressed");
    if (pressed === "true" || button.dataset.testid === "unlike") return "liked";
    if (button.matches(':disabled, [aria-disabled="true"]')) return "unknown";
    if (pressed === "false" || pressed === null && button.dataset.testid === "like") {
      return "unliked";
    }
    return "unknown";
  }
  function getTweetLikeState(container) {
    const controls = findTweetLikeButtons(container);
    const button = controls.length === 1 ? controls[0] : void 0;
    return { button, state: getLikeButtonState(button), missing: controls.length === 0 };
  }
  function getLikeClick(target) {
    if (!(target instanceof Element)) return;
    const button = target.closest(LIKE_CONTROL_SELECTOR);
    if (!button || button.matches(':disabled, [aria-disabled="true"]')) return;
    const container = findTweetContainer(button);
    if (!container || !belongsToTweet(button, container)) return;
    const state = getLikeButtonState(button);
    if (state === "unknown") return;
    return { container, state };
  }
  function getTweetMedia(container) {
    const images = [];
    const videos = [];
    const media = container.querySelectorAll(`${IMAGE_SELECTOR}, ${VIDEO_SELECTOR}`);
    media.forEach((element) => {
      if (!belongsToTweet(element, container)) return;
      if (element instanceof HTMLImageElement) images.push(element);
      if (element instanceof HTMLVideoElement) videos.push(element);
    });
    return { images, videos };
  }
  const GRAPHQL_TWEET_DETAIL_ID = "_8aYOgEDz35BrBcBal1-_w";
  const GRAPHQL_ENDPOINT = `https://x.com/i/api/graphql/${GRAPHQL_TWEET_DETAIL_ID}/TweetDetail`;
  const GRAPHQL_AUTH_TOKEN = "Bearer AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA";
  const TWEET_FEATURE_FLAGS = {
    rweb_video_screen_enabled: false,
    profile_label_improvements_pcf_label_in_post_enabled: true,
    rweb_tipjar_consumption_enabled: true,
    verified_phone_label_enabled: false,
    creator_subscriptions_tweet_preview_api_enabled: true,
    responsive_web_graphql_timeline_navigation_enabled: true,
    responsive_web_graphql_skip_user_profile_image_extensions_enabled: false,
    premium_content_api_read_enabled: false,
    communities_web_enable_tweet_community_results_fetch: true,
    c9s_tweet_anatomy_moderator_badge_enabled: true,
    responsive_web_grok_analyze_button_fetch_trends_enabled: false,
    responsive_web_grok_analyze_post_followups_enabled: true,
    responsive_web_jetfuel_frame: false,
    responsive_web_grok_share_attachment_enabled: true,
    articles_preview_enabled: true,
    responsive_web_edit_tweet_api_enabled: true,
    graphql_is_translatable_rweb_tweet_is_translatable_enabled: true,
    view_counts_everywhere_api_enabled: true,
    longform_notetweets_consumption_enabled: true,
    responsive_web_twitter_article_tweet_consumption_enabled: true,
    tweet_awards_web_tipping_enabled: false,
    responsive_web_grok_show_grok_translated_post: false,
    responsive_web_grok_analysis_button_from_backend: false,
    creator_subscriptions_quote_tweet_preview_enabled: false,
    freedom_of_speech_not_reach_fetch_enabled: true,
    standardized_nudges_misinfo: true,
    tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled: true,
    longform_notetweets_rich_text_read_enabled: true,
    longform_notetweets_inline_media_enabled: true,
    responsive_web_grok_image_annotation_enabled: true,
    responsive_web_enhance_cards_enabled: false
  };
  const TWEET_FIELD_TOGGLES = {
    withArticlePlainText: false,
    withArticleRichContentState: true,
    withDisallowedReplyControls: false,
    withGrokAnalyze: false
  };
  const FEATURES_PARAM = encodeURIComponent(JSON.stringify(TWEET_FEATURE_FLAGS));
  const FIELD_TOGGLES_PARAM = encodeURIComponent(JSON.stringify(TWEET_FIELD_TOGGLES));
  const BASE_QUERY_SUFFIX = `features=${FEATURES_PARAM}&fieldToggles=${FIELD_TOGGLES_PARAM}`;
  const BASE_VARIABLES_SUFFIX = '","rankingMode":"Relevance","includePromotedContent":false,"withCommunity":false,"withQuickPromoteEligibilityTweetFields":false,"withBirdwatchNotes":false,"withVoice":false}';
  const GRAPHQL_BASE_HEADERS = [
    ["Authorization", GRAPHQL_AUTH_TOKEN],
    ["x-twitter-active-user", "yes"],
    ["Content-Type", "application/json"]
  ];
  let cachedCsrfToken;
  const buildTweetDetailUrl = (tweetId) => {
    const variables = encodeURIComponent(`{"focalTweetId":"${tweetId}${BASE_VARIABLES_SUFFIX}`);
    return `${GRAPHQL_ENDPOINT}?${BASE_QUERY_SUFFIX}&variables=${variables}`;
  };
  function getBestVideoUrl(medias) {
    if (!Array.isArray(medias) || medias.length === 0) {
      return void 0;
    }
    const videoMedia = medias.find(
      (media) => media.type === "video" || media.type === "animated_gif"
    );
    if (!videoMedia || !videoMedia.video_info || !Array.isArray(videoMedia.video_info.variants)) {
      return void 0;
    }
    const mp4Variants = videoMedia.video_info.variants.filter(
      (variant) => variant.content_type === "video/mp4" && variant.url
    );
    if (mp4Variants.length === 0) {
      return void 0;
    }
    const bestVariant = mp4Variants.reduce((prev, current) => {
      return (current.bitrate || 0) >= (prev.bitrate || 0) ? current : prev;
    });
    return bestVariant.url;
  }
  function extractMediaFromTweetData(tweetData, tweetId) {
    try {
      const instructions = tweetData.data.threaded_conversation_with_injections_v2.instructions;
      const timelineAddEntries = instructions.find((i2) => i2.type === "TimelineAddEntries");
      if (!timelineAddEntries || !Array.isArray(timelineAddEntries.entries)) {
        return [];
      }
      for (const entry of timelineAddEntries.entries) {
        const { content, entryId } = entry;
        const { entryType, itemContent } = content;
        if (entryId === `tweet-${tweetId}` && entryType === "TimelineTimelineItem" && itemContent?.itemType === "TimelineTweet" && itemContent.tweet_results?.result?.legacy?.extended_entities?.media) {
          return itemContent.tweet_results.result.legacy.extended_entities.media;
        }
      }
      return [];
    } catch (error2) {
      console.error("Error extracting media from tweet data:", error2);
      return [];
    }
  }
  function getCSRFToken() {
    if (cachedCsrfToken) {
      return cachedCsrfToken;
    }
    const metaTag = document.querySelector('meta[name="csrf-token"]');
    if (metaTag) {
      const token = metaTag.getAttribute("content") || void 0;
      if (token) {
        cachedCsrfToken = token;
        return token;
      }
    }
    const cookies = document.cookie.split(";");
    for (const cookie of cookies) {
      const [name, value] = cookie.trim().split("=");
      if (name === "ct0" && value) {
        cachedCsrfToken = decodeURIComponent(value);
        return cachedCsrfToken;
      }
    }
    return void 0;
  }
  async function fetchTweetData(tweetId, csrfToken) {
    const headers = new Headers(GRAPHQL_BASE_HEADERS);
    headers.set("x-csrf-token", csrfToken);
    headers.set("User-Agent", navigator.userAgent);
    const response = await fetch(buildTweetDetailUrl(tweetId), {
      method: "GET",
      headers,
      credentials: "include"
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch tweet data: ${response.status} ${response.statusText}`);
    }
    return await response.json();
  }
  async function extractVideoUrl(tweetId) {
    try {
      const csrfToken = getCSRFToken();
      if (!csrfToken) {
        throw new Error("Could not find CSRF token");
      }
      const tweetData = await fetchTweetData(tweetId, csrfToken);
      const mediaArray = extractMediaFromTweetData(tweetData, tweetId);
      const videoUrl = getBestVideoUrl(mediaArray);
      return videoUrl;
    } catch (error2) {
      cachedCsrfToken = void 0;
      console.error("Error extracting video URL:", error2);
      throw error2;
    }
  }
  function findVideoContainer(videoElement) {
    let current = videoElement.parentElement;
    while (current && current.tagName !== "BODY") {
      if (current.hasAttribute("data-testid") && current.getAttribute("data-testid") === "videoComponent") {
        return current;
      }
      current = current.parentElement;
    }
    return null;
  }
  function findVideoPlayerContainer(videoElement) {
    let current = videoElement.parentElement;
    while (current && current.tagName !== "BODY") {
      if (current.hasAttribute("data-testid") && current.getAttribute("data-testid") === "videoPlayer") {
        return current;
      }
      current = current.parentElement;
    }
    return null;
  }
  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop()?.split(";").shift() || null;
    }
    return null;
  }
  const FAVORITE_TWEET_OPERATION = "/FavoriteTweet";
  const listeners$1 = /* @__PURE__ */ new Set();
  const isRecord$1 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  const getPageWindow$1 = () => {
    if (typeof unsafeWindow !== "undefined") {
      return unsafeWindow;
    }
    return window;
  };
  const getFetchUrl$1 = (input) => {
    if (typeof input === "string") {
      return input;
    }
    const href = input.href;
    if (typeof href === "string") {
      return href;
    }
    const url = input.url;
    return typeof url === "string" ? url : "";
  };
  const isFavoriteTweetUrl = (url) => url.includes("/i/api/graphql/") && url.includes(FAVORITE_TWEET_OPERATION);
  const getString$1 = (value) => typeof value === "string" && value.length > 0 ? value : void 0;
  const readTweetIdFromPayload = (payload) => {
    if (!isRecord$1(payload)) {
      return void 0;
    }
    const variables = payload.variables;
    if (!isRecord$1(variables)) {
      return void 0;
    }
    return getString$1(variables.tweet_id);
  };
  const readTweetIdFromBodyText = (bodyText) => {
    if (!bodyText) {
      return void 0;
    }
    try {
      return readTweetIdFromPayload(JSON.parse(bodyText));
    } catch {
      return void 0;
    }
  };
  const bodyToText = (body) => {
    if (!body) {
      return void 0;
    }
    if (typeof body === "string") {
      return body;
    }
    if (body instanceof URLSearchParams) {
      return body.toString();
    }
    if (body instanceof Blob) {
      return void 0;
    }
    if (body instanceof ArrayBuffer) {
      return new TextDecoder().decode(body);
    }
    if (ArrayBuffer.isView(body)) {
      return new TextDecoder().decode(body);
    }
    return void 0;
  };
  const getFetchBodyText = async (input, init) => {
    const initBody = bodyToText(init?.body);
    if (initBody) {
      return initBody;
    }
    const request = input;
    if (typeof request.clone === "function") {
      try {
        const clonedRequest = request.clone();
        if (typeof clonedRequest.text === "function") {
          return await clonedRequest.text();
        }
      } catch {
        return void 0;
      }
    }
    return void 0;
  };
  const notifyFavoriteTweetResult = (result) => {
    listeners$1.forEach((listener) => {
      try {
        listener(result);
      } catch {
      }
    });
  };
  const parseFavoriteTweetResponse = (tweetId, payload, status) => {
    if (!isRecord$1(payload)) {
      return { tweetId, success: false, status };
    }
    const response = payload;
    if (response.data?.favorite_tweet === "Done") {
      return { tweetId, success: true, likedThisSession: true, status };
    }
    const [error2] = response.errors ?? [];
    if (error2?.code === 139 && error2.name === "AuthorizationError") {
      return { tweetId, success: true, status };
    }
    return {
      tweetId,
      success: false,
      status,
      errorMessage: error2?.message
    };
  };
  const readFavoriteTweetFromText = (tweetId, responseText, status) => {
    const trimmedResponseText = responseText.trim();
    if (!trimmedResponseText) {
      notifyFavoriteTweetResult({ tweetId, success: false, status });
      return;
    }
    try {
      notifyFavoriteTweetResult(
        parseFavoriteTweetResponse(tweetId, JSON.parse(trimmedResponseText), status)
      );
    } catch {
      notifyFavoriteTweetResult({ tweetId, success: false, status });
    }
  };
  const readFavoriteTweetFromResponseClone = (tweetId, responseClone) => {
    void responseClone.text().then((responseText) => readFavoriteTweetFromText(tweetId, responseText, responseClone.status)).catch((error2) => {
      console.warn("[x-downloader] FavoriteTweet response read failed:", error2);
      notifyFavoriteTweetResult({ tweetId, success: false, status: responseClone.status });
    });
  };
  const readFavoriteTweetFromXhr = (tweetId, xhr) => {
    if (xhr.responseType === "json") {
      notifyFavoriteTweetResult(parseFavoriteTweetResponse(tweetId, xhr.response, xhr.status));
      return;
    }
    if (xhr.responseType && xhr.responseType !== "text") {
      notifyFavoriteTweetResult({ tweetId, success: false, status: xhr.status });
      return;
    }
    readFavoriteTweetFromText(tweetId, xhr.responseText, xhr.status);
  };
  const installFavoriteTweetResponseInterceptor = () => {
    const pageWindow = getPageWindow$1();
    const xhrBodies = /* @__PURE__ */ new WeakMap();
    const xhrInstances = /* @__PURE__ */ new WeakSet();
    if (pageWindow.__xDownloaderFavoriteTweetInterceptorInstalled) {
      return;
    }
    pageWindow.__xDownloaderFavoriteTweetInterceptorInstalled = true;
    const originalFetch = pageWindow.fetch.bind(pageWindow);
    const originalXhrOpen = pageWindow.XMLHttpRequest.prototype.open;
    const originalXhrSend = pageWindow.XMLHttpRequest.prototype.send;
    const nativeAddEventListener = pageWindow.XMLHttpRequest.prototype.addEventListener;
    pageWindow.fetch = ((...args) => {
      const requestUrl = getFetchUrl$1(args[0]);
      const tweetIdPromise = isFavoriteTweetUrl(requestUrl) ? getFetchBodyText(args[0], args[1]).then(readTweetIdFromBodyText) : void 0;
      const responsePromise = originalFetch(...args);
      if (tweetIdPromise) {
        void responsePromise.then(
          (response) => {
            const responseClone = response.clone();
            return tweetIdPromise.then((tweetId) => {
              if (tweetId) {
                readFavoriteTweetFromResponseClone(tweetId, responseClone);
                return;
              }
              void responseClone.body?.cancel().catch(() => void 0);
            });
          },
          async (error2) => {
            const tweetId = await tweetIdPromise.catch(() => void 0);
            if (tweetId) {
              notifyFavoriteTweetResult({
                tweetId,
                success: false,
                errorMessage: error2 instanceof Error ? error2.message : void 0
              });
            }
          }
        ).catch((error2) => {
          console.warn("[x-downloader] FavoriteTweet interceptor failed:", error2);
        });
      }
      return responsePromise;
    });
    pageWindow.XMLHttpRequest.prototype.open = function openWithFavoriteTweetTracking(method, url, async, username, password) {
      if (isFavoriteTweetUrl(String(url))) {
        xhrInstances.add(this);
      }
      if (typeof async === "boolean") {
        originalXhrOpen.call(this, method, url, async, username, password);
        return;
      }
      originalXhrOpen.call(this, method, url, true);
    };
    pageWindow.XMLHttpRequest.prototype.send = function sendWithFavoriteTweetTracking(...args) {
      if (xhrInstances.has(this)) {
        const capturedThis = this;
        xhrBodies.set(this, args[0]);
        nativeAddEventListener.call(
          this,
          "loadend",
          function() {
            const body = xhrBodies.get(capturedThis);
            const tweetId = readTweetIdFromBodyText(bodyToText(body));
            if (tweetId) {
              readFavoriteTweetFromXhr(tweetId, capturedThis);
            }
          },
          { once: true }
        );
      }
      return originalXhrSend.apply(this, args);
    };
  };
  const subscribeFavoriteTweetResponse = (listener) => {
    listeners$1.add(listener);
    return () => {
      listeners$1.delete(listener);
    };
  };
  const followStateCache = /* @__PURE__ */ new Map();
  const listeners = /* @__PURE__ */ new Set();
  const MAX_FOLLOW_STATE_CACHE_SIZE = 1e3;
  const normalizeScreenName$1 = (screenName) => screenName.toLowerCase();
  const isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  const getRecord = (value) => {
    if (isRecord(value)) {
      return value;
    }
    return void 0;
  };
  const getString = (value) => {
    if (typeof value === "string" && value.length > 0) {
      return value;
    }
    return void 0;
  };
  const getBoolean = (value) => {
    if (typeof value === "boolean") {
      return value;
    }
    return void 0;
  };
  const getPageWindow = () => {
    if (typeof unsafeWindow !== "undefined") {
      return unsafeWindow;
    }
    return window;
  };
  const notifyFollowState = (screenName, following) => {
    const normalizedScreenName = normalizeScreenName$1(screenName);
    const previousState = followStateCache.get(normalizedScreenName);
    if (previousState === following) {
      return;
    }
    followStateCache.set(normalizedScreenName, following);
    while (followStateCache.size > MAX_FOLLOW_STATE_CACHE_SIZE) {
      const oldestScreenName = followStateCache.keys().next().value;
      if (!oldestScreenName) break;
      followStateCache.delete(oldestScreenName);
    }
    listeners.forEach((listener) => listener(screenName, following));
  };
  const readFollowingFromUserResult = (record) => {
    const legacy = getRecord(record.legacy);
    const relationshipPerspectives = getRecord(record.relationship_perspectives);
    const viewerRelationships = getRecord(record.viewer_relationships);
    return getBoolean(legacy?.following) ?? getBoolean(relationshipPerspectives?.following) ?? getBoolean(viewerRelationships?.following);
  };
  const readScreenNameFromUserResult = (record) => {
    const core = getRecord(record.core);
    const legacy = getRecord(record.legacy);
    return getString(core?.screen_name) ?? getString(core?.screenName) ?? getString(legacy?.screen_name) ?? getString(record.screen_name) ?? getString(record.screenName);
  };
  const collectFollowStates = (payload) => {
    const stack = [payload];
    const seen = /* @__PURE__ */ new WeakSet();
    while (stack.length > 0) {
      const current = stack.pop();
      if (Array.isArray(current)) {
        stack.push(...current);
        continue;
      }
      if (!isRecord(current)) {
        continue;
      }
      if (seen.has(current)) {
        continue;
      }
      seen.add(current);
      const screenName = readScreenNameFromUserResult(current);
      const following = readFollowingFromUserResult(current);
      if (screenName && typeof following === "boolean") {
        notifyFollowState(screenName, following);
      }
      stack.push(...Object.values(current));
    }
  };
  const getFetchUrl = (input) => typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
  const shouldReadGraphqlResponse = (url) => url.includes("/graphql/") || url.includes("/i/api/graphql/");
  const collectFollowStatesFromText = (responseText) => {
    const trimmedResponseText = responseText.trim();
    if (!trimmedResponseText) {
      return;
    }
    try {
      collectFollowStates(JSON.parse(trimmedResponseText));
    } catch {
    }
  };
  const readFollowStatesFromResponse = (response) => {
    if (!response.ok) {
      return;
    }
    void response.clone().text().then((responseText) => collectFollowStatesFromText(responseText)).catch(() => void 0);
  };
  const readFollowStatesFromXhr = (xhr) => {
    if (xhr.status < 200 || xhr.status >= 300) {
      return;
    }
    if (xhr.responseType === "json") {
      collectFollowStates(xhr.response);
      return;
    }
    if (xhr.responseType && xhr.responseType !== "text") {
      return;
    }
    collectFollowStatesFromText(xhr.responseText);
  };
  const installFollowStateInterceptor = () => {
    const pageWindow = getPageWindow();
    const xhrUrls = /* @__PURE__ */ new WeakMap();
    if (pageWindow.__xDownloaderFollowStateInterceptorInstalled) {
      return;
    }
    pageWindow.__xDownloaderFollowStateInterceptorInstalled = true;
    const originalFetch = pageWindow.fetch.bind(pageWindow);
    const originalXhrOpen = pageWindow.XMLHttpRequest.prototype.open;
    const originalXhrSend = pageWindow.XMLHttpRequest.prototype.send;
    pageWindow.fetch = ((...args) => {
      const responsePromise = originalFetch(...args);
      const requestUrl = getFetchUrl(args[0]);
      if (shouldReadGraphqlResponse(requestUrl)) {
        void responsePromise.then((response) => readFollowStatesFromResponse(response)).catch(() => void 0);
      }
      return responsePromise;
    });
    pageWindow.XMLHttpRequest.prototype.open = function openWithFollowStateTracking(method, url, async, username, password) {
      const requestUrl = String(url);
      if (requestUrl) {
        xhrUrls.set(this, requestUrl);
      }
      if (typeof async === "boolean") {
        originalXhrOpen.call(this, method, url, async, username, password);
        return;
      }
      originalXhrOpen.call(this, method, url, true);
    };
    pageWindow.XMLHttpRequest.prototype.send = function sendWithFollowStateTracking(...args) {
      const requestUrl = xhrUrls.get(this);
      if (requestUrl && shouldReadGraphqlResponse(requestUrl)) {
        this.addEventListener("loadend", () => readFollowStatesFromXhr(this), { once: true });
      }
      return originalXhrSend.apply(this, args);
    };
  };
  const getFollowState = (screenName) => followStateCache.get(normalizeScreenName$1(screenName));
  const subscribeFollowState = (listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  const BADGE_CLASS = "x-downloader-follow-badge";
  const STYLE_ID = "x-downloader-follow-badge-style";
  const RESERVED_ROUTE_NAMES = /* @__PURE__ */ new Set(["home", "i", "explore", "notifications", "messages"]);
  const badgesByUser = /* @__PURE__ */ new Map();
  const tweetBadges = /* @__PURE__ */ new WeakMap();
  const alertTimers = /* @__PURE__ */ new WeakMap();
  let unsubscribeFollowState;
  let initialized$1 = false;
  const normalizeScreenName = (screenName) => screenName.toLowerCase();
  const shouldShowFollowBadge = () => settingsHook.signal.value.showFollowBadge !== false;
  const getScreenNameFromUserNameElement = (userNameElement) => {
    const links = Array.from(userNameElement.querySelectorAll('a[href^="/"]'));
    for (const link of links) {
      const screenName = link.getAttribute("href")?.match(/^\/([^/?#]+)/)?.[1];
      if (screenName && !RESERVED_ROUTE_NAMES.has(normalizeScreenName(screenName))) {
        return screenName;
      }
    }
    return void 0;
  };
  const ensureFollowBadgeStyle = () => {
    if (document.getElementById(STYLE_ID)) {
      return;
    }
    const styleElement = document.createElement("style");
    styleElement.id = STYLE_ID;
    styleElement.textContent = `
    .${BADGE_CLASS} {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      height: 16px;
      margin-left: 6px;
      padding: 0 6px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 700;
      line-height: 16px;
      white-space: nowrap;
      pointer-events: none;
      user-select: none;
      transition:
        background-color 0.2s ease,
        border-color 0.2s ease,
        color 0.2s ease,
        box-shadow 0.2s ease;
    }

    .${BADGE_CLASS}[hidden] {
      display: none !important;
    }

    .${BADGE_CLASS}[data-follow-state="following"] {
      color: rgb(0, 186, 124);
      background-color: rgba(0, 186, 124, 0.16);
      border: 1px solid rgba(0, 186, 124, 0.45);
    }

    .${BADGE_CLASS}[data-follow-state="not-following"] {
      color: rgb(113, 118, 123);
      background-color: rgba(113, 118, 123, 0.14);
      border: 1px solid rgba(113, 118, 123, 0.35);
    }

    .${BADGE_CLASS}[data-follow-state="not-following"][data-like-alert="true"] {
      color: rgb(255, 212, 128);
      background-color: rgba(255, 149, 0, 0.22);
      border-color: rgba(255, 149, 0, 0.75);
      box-shadow: 0 0 0 2px rgba(255, 149, 0, 0.16);
      animation: x-downloader-follow-badge-pulse 1.1s ease-out 1;
    }

    @keyframes x-downloader-follow-badge-pulse {
      0% {
        box-shadow: 0 0 0 0 rgba(255, 149, 0, 0.42);
      }
      100% {
        box-shadow: 0 0 0 6px rgba(255, 149, 0, 0);
      }
    }
  `;
    document.head.appendChild(styleElement);
  };
  const registerBadge = (screenName, badge) => {
    const normalizedScreenName = normalizeScreenName(screenName);
    let badges = badgesByUser.get(normalizedScreenName);
    if (!badges) {
      badges = /* @__PURE__ */ new Set();
      badgesByUser.set(normalizedScreenName, badges);
    }
    badges.add(badge);
  };
  const unregisterBadge = (screenName, badge) => {
    if (!screenName) {
      return;
    }
    const badges = badgesByUser.get(screenName);
    badges?.delete(badge);
    if (badges?.size === 0) {
      badgesByUser.delete(screenName);
    }
  };
  const updateBadge = (badge, screenName) => {
    const following = getFollowState(screenName);
    if (typeof following !== "boolean") {
      badge.hidden = true;
      badge.textContent = "";
      badge.removeAttribute("aria-label");
      badge.removeAttribute("title");
      delete badge.dataset.followState;
      return;
    }
    const label = following ? i18n.t("badge.following") : i18n.t("badge.notFollowing");
    badge.hidden = false;
    badge.dataset.followState = following ? "following" : "not-following";
    if (following) {
      delete badge.dataset.likeAlert;
    }
    badge.textContent = label;
    badge.title = `@${screenName}: ${label}`;
    badge.setAttribute("aria-label", badge.title);
  };
  const setTweetFollowBadgeLikeAlert = (tweetElement, tweetId, liked) => {
    const badge = tweetBadges.get(tweetElement);
    if (!badge || badge.dataset.tweetId !== tweetId || !isCurrentTweet(tweetElement, tweetId)) return;
    if (liked) badge.dataset.likeAlert = "true";
    else delete badge.dataset.likeAlert;
  };
  const clearAlertTimers = (tweet) => {
    alertTimers.get(tweet)?.forEach((timer) => window.clearTimeout(timer));
    alertTimers.delete(tweet);
  };
  const updateBadgesForUser = (screenName) => {
    const normalizedScreenName = normalizeScreenName(screenName);
    const badges = badgesByUser.get(normalizedScreenName);
    if (!badges) {
      return;
    }
    badges.forEach((badge) => {
      if (!badge.isConnected) {
        badges.delete(badge);
        return;
      }
      updateBadge(badge, screenName);
    });
    if (badges.size === 0) {
      badgesByUser.delete(normalizedScreenName);
    }
  };
  const refreshAllBadgeLabels = () => {
    badgesByUser.forEach((_2, screenName) => updateBadgesForUser(screenName));
  };
  const removeTweetFollowBadge = (tweet) => {
    clearAlertTimers(tweet);
    const badge = tweetBadges.get(tweet);
    if (!badge) return;
    unregisterBadge(badge.dataset.screenName, badge);
    badge.remove();
    tweetBadges.delete(tweet);
  };
  const handleDocumentClick$1 = (event) => {
    const click = getLikeClick(event.target);
    if (!click || !tweetBadges.has(click.container)) return;
    const { container, state } = click;
    const { tweetId } = getTweetIdentity(container);
    if (!tweetId) return;
    clearAlertTimers(container);
    const timers = [100, 500, 1200].map(
      (delay) => window.setTimeout(() => {
        if (!isCurrentTweet(container, tweetId)) return;
        const current = getTweetLikeState(container).state;
        if (current !== "unknown" && current !== state) {
          setTweetFollowBadgeLikeAlert(container, tweetId, current === "liked");
          clearAlertTimers(container);
        }
      }, delay)
    );
    alertTimers.set(container, timers);
  };
  const initializeFollowBadgeSystem = () => {
    if (initialized$1) {
      return;
    }
    initialized$1 = true;
    ensureFollowBadgeStyle();
    if (!unsubscribeFollowState) {
      unsubscribeFollowState = subscribeFollowState((screenName) => {
        updateBadgesForUser(screenName);
      });
    }
    i18n.subscribe(refreshAllBadgeLabels);
    document.addEventListener("click", handleDocumentClick$1, true);
    window.addEventListener(SETTINGS_CHANGE_EVENT, () => {
      document.querySelectorAll(TWEET_SELECTOR).forEach(setupFollowBadgeForTweet);
    });
  };
  const setupFollowBadgeForTweet = (tweet) => {
    const author = shouldShowFollowBadge() && findTweetAuthor(tweet);
    const screenName = author && getScreenNameFromUserNameElement(author);
    if (!author || !screenName) {
      removeTweetFollowBadge(tweet);
      return;
    }
    const normalized = normalizeScreenName(screenName);
    const { tweetId } = getTweetIdentity(tweet);
    const current = tweetBadges.get(tweet);
    if (current?.parentElement === author && current.dataset.screenName === normalized && current.dataset.tweetId === tweetId && badgesByUser.get(normalized)?.has(current)) {
      return;
    }
    removeTweetFollowBadge(tweet);
    const badge = document.createElement("span");
    badge.className = BADGE_CLASS;
    badge.dataset.screenName = normalized;
    if (tweetId) badge.dataset.tweetId = tweetId;
    tweetBadges.set(tweet, badge);
    registerBadge(normalized, badge);
    updateBadge(badge, screenName);
    author.appendChild(badge);
  };
  const LIKE_RESPONSE_TIMEOUT_MS = 8e3;
  const TWITTER_API_ENDPOINT = "https://x.com/i/api/graphql/lI07N6Otwv1PhnEgXILM7A/FavoriteTweet";
  const TWITTER_BEARER_TOKEN = "Bearer AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA";
  async function likeTweet(tweetContainer, tweetId) {
    try {
      if (!/^\d+$/.test(tweetId) || tweetContainer && !isCurrentTweet(tweetContainer, tweetId)) {
        return { success: false };
      }
      if (!tweetContainer) {
        return await fallbackLikeViaApi(tweetId, {
          fallbackMessage: i18n.t("messages.likeButtonNotFound")
        });
      }
      const domResult = await tryLikeViaDom(tweetContainer, tweetId);
      if (!domResult.success && domResult.canUseApiFallback && isCurrentTweet(tweetContainer, tweetId)) {
        const fallbackResult = await fallbackLikeViaApi(tweetId, {
          fallbackMessage: domResult.message
        });
        if (fallbackResult.likedThisSession) {
          setTweetFollowBadgeLikeAlert(tweetContainer, tweetId, true);
        }
        return fallbackResult;
      }
      return domResult;
    } catch (error2) {
      const errorMsg = error2 instanceof Error ? error2.message : String(error2);
      return { success: false, message: i18n.t("messages.likeFailed", { error: errorMsg }) };
    }
  }
  async function tryLikeViaDom(tweetContainer, tweetId) {
    const { button: likeButton, state, missing } = getTweetLikeState(tweetContainer);
    if (state === "liked") return { success: true };
    if (!likeButton || state !== "unliked") {
      return {
        success: false,
        message: i18n.t("messages.likeButtonNotFound"),
        canUseApiFallback: missing
      };
    }
    const pendingFavoriteTweet = waitForFavoriteTweetResponse(tweetId);
    try {
      likeButton.click();
    } catch {
      pendingFavoriteTweet.cancel();
      return {
        success: false,
        message: i18n.t("messages.likeResponseError"),
        canUseApiFallback: true
      };
    }
    const likeResult = await pendingFavoriteTweet.promise;
    const confirmedResult = !likeResult.success && likeResult.canUseApiFallback && isCurrentTweet(tweetContainer, tweetId) && getTweetLikeState(tweetContainer).state === "liked" ? { success: true, likedThisSession: true } : likeResult;
    if (confirmedResult.success) {
      if (confirmedResult.likedThisSession) {
        setTweetFollowBadgeLikeAlert(tweetContainer, tweetId, true);
        message.info(i18n.t("messages.likeSuccess"));
      } else {
        message.info(i18n.t("messages.tweetAlreadyLiked"));
      }
    }
    return confirmedResult;
  }
  function waitForFavoriteTweetResponse(tweetId) {
    let timeoutId;
    let unsubscribe;
    const cleanup = () => {
      if (timeoutId !== void 0) {
        window.clearTimeout(timeoutId);
        timeoutId = void 0;
      }
      unsubscribe?.();
      unsubscribe = void 0;
    };
    const promise = new Promise((resolve) => {
      timeoutId = window.setTimeout(() => {
        cleanup();
        resolve({
          success: false,
          message: i18n.t("messages.likeResponseError"),
          canUseApiFallback: true
        });
      }, LIKE_RESPONSE_TIMEOUT_MS);
      unsubscribe = subscribeFavoriteTweetResponse((result) => {
        if (result.tweetId !== tweetId) {
          return;
        }
        cleanup();
        if (result.success) {
          resolve(
            result.likedThisSession ? { success: true, likedThisSession: true } : { success: true }
          );
          return;
        }
        const error2 = result.errorMessage || i18n.t("messages.likeResponseError");
        resolve({ success: false, message: error2 });
      });
    });
    return {
      promise,
      cancel: cleanup
    };
  }
  async function fallbackLikeViaApi(tweetId, { fallbackMessage }) {
    if (!settingsHook.signal.value.autoLikeApiFallback) {
      return { success: false, message: fallbackMessage || i18n.t("messages.likeResponseError") };
    }
    return await likeTweetViaApi(tweetId);
  }
  async function likeTweetViaApi(tweetId) {
    const csrfToken = getCookie("ct0");
    if (!csrfToken) {
      return { success: false, message: i18n.t("messages.cannotGetAuthInfo") };
    }
    const payload = {
      variables: {
        tweet_id: tweetId
      },
      queryId: "lI07N6Otwv1PhnEgXILM7A"
    };
    try {
      const response = await fetch(TWITTER_API_ENDPOINT, {
        method: "POST",
        headers: {
          accept: "*/*",
          "accept-language": "en-US,en;q=0.9",
          authorization: TWITTER_BEARER_TOKEN,
          "content-type": "application/json",
          "x-csrf-token": csrfToken,
          "x-twitter-active-user": "yes",
          "x-twitter-auth-type": "OAuth2Session",
          "x-twitter-client-language": "en"
        },
        body: JSON.stringify(payload),
        credentials: "include"
      });
      if (!response.ok) {
        return {
          success: false,
          message: i18n.t("messages.networkRequestFailed", { status: response.status })
        };
      }
      const { errors, data } = await response.json();
      if (errors && errors.length > 0) {
        const [error2] = errors;
        const { code, name, message: errorMessage } = error2 || {};
        if (code === 139 && name === "AuthorizationError") {
          message.info(i18n.t("messages.tweetAlreadyLiked"));
          return { success: true };
        }
        const errorMsg = errorMessage || i18n.t("messages.likeResponseError");
        return { success: false, message: i18n.t("messages.likeFailed", { error: errorMsg }) };
      }
      if (data?.favorite_tweet === "Done") {
        message.info(i18n.t("messages.likeSuccess"));
        return { success: true, likedThisSession: true };
      }
      return { success: false, message: i18n.t("messages.likeResponseError") };
    } catch (error2) {
      const errorMsg = error2 instanceof Error ? error2.message : String(error2);
      return { success: false, message: i18n.t("messages.likeFailed", { error: errorMsg }) };
    }
  }
  function formatPositionValue(value) {
    if (/^\d+$/.test(value.trim())) {
      return `${value.trim()}px`;
    }
    return value;
  }
  function getButtonPositionStyle(settings) {
    return {
      [settings.buttonPositionVertical]: formatPositionValue(
        settings.buttonPositionVerticalValue
      ),
      [settings.buttonPositionHorizontal]: formatPositionValue(
        settings.buttonPositionHorizontalValue
      )
    };
  }
  function checkMissingFields(fields, source) {
    const missing = [];
    for (const [name, value] of Object.entries(fields)) {
      if (!value || value === "unknown") {
        missing.push(name);
      }
    }
    if (missing.length > 0) {
      console.warn(`[x-downloader] Fields unresolved: ${missing.join(", ")} | source: ${source}`);
    }
    return missing;
  }
  async function downloadImageMedia({
    targetImage,
    tweetContainer,
    settings,
    imageIndex,
    isShiftPressed = false,
    showSuccessMessage = true,
    skipFieldWarning = false
  }) {
    try {
      const container = findTweetContainer(targetImage);
      if (tweetContainer && container !== tweetContainer || isInsideQuoteTweet(targetImage)) {
        return { success: false };
      }
      const { picname, ext } = extractFileInfo(targetImage.src);
      const identity = container && getTweetIdentity(container);
      let userid = identity?.username;
      let tid = identity?.tweetId;
      let picno = "1";
      const firstA = targetImage.closest("a");
      const parseSource = (!container || container.matches(DIALOG_SELECTOR)) && window.location.href.includes("/photo/") ? window.location.href : firstA?.href || "";
      if (parseSource) {
        const urlInfo = extractUrlInfo(parseSource);
        if (!userid || userid === "unknown") userid = urlInfo.userid;
        if (!tid || tid === "unknown") tid = urlInfo.tid;
        picno = urlInfo.picno;
      }
      userid = userid || "unknown";
      tid = tid || "unknown";
      let hasFieldWarning = false;
      if (!skipFieldWarning) {
        const missing = checkMissingFields(
          { Userid: userid, Tid: tid },
          parseSource || window.location.href
        );
        if (missing.length > 0) {
          message.warning(i18n.t("messages.fieldMissing", { fields: missing.join(", ") }));
          hasFieldWarning = true;
        }
      }
      const picNo = imageIndex ?? parseInt(picno) - 1;
      const filename = generateFileName(settings.fileName, {
        Userid: userid,
        Tid: tid,
        Time: `${Date.now()}`,
        PicName: picname,
        PicNo: `${picNo}`
      });
      const downloadUrl = `https://pbs.twimg.com/media/${picname}?format=${ext}&name=orig`;
      if (isShiftPressed) {
        await copyToClipboard(downloadUrl);
        return { success: true, tweetId: tid };
      }
      await downloadFile(downloadUrl, `${filename}.${ext}`);
      if (showSuccessMessage && !hasFieldWarning) {
        message.success(i18n.t("messages.downloadSuccess"));
      }
      return { success: true, tweetId: tid };
    } catch (error2) {
      handleDownloadError(error2, i18n.t("messages.imageDownloadFailed"));
      return { success: false };
    }
  }
  async function downloadVideoMedia({
    src,
    tweetContainer,
    settings,
    isShiftPressed = false,
    showSuccessMessage = true
  }) {
    try {
      const { username, tweetId } = getTweetIdentity(tweetContainer);
      const hasSrc = src && src.startsWith("https://video.twimg.com");
      if (!tweetId && !hasSrc) {
        message.error(i18n.t("messages.cannotRecognizeTweet"));
        return { success: false };
      }
      const missing = checkMissingFields({ Userid: username, Tid: tweetId }, window.location.href);
      const hasFieldWarning = missing.length > 0;
      if (hasFieldWarning) {
        message.warning(i18n.t("messages.fieldMissing", { fields: missing.join(", ") }));
      }
      const videoUrl = hasSrc ? src : await extractVideoUrl(tweetId);
      if (!videoUrl) {
        message.error(i18n.t("messages.videoLinkNotFound"));
        return { success: false, tweetId };
      }
      if (isShiftPressed) {
        await copyToClipboard(videoUrl);
        return { success: true, tweetId };
      }
      const filename = generateFileName(settings.videoFileName, {
        Userid: username || "unknown",
        Tid: tweetId || "unknown",
        Time: `${Date.now()}`
      });
      await downloadFile(videoUrl, `${filename}.mp4`);
      if (showSuccessMessage && !hasFieldWarning) {
        message.success(i18n.t("messages.videoDownloadSuccess"));
      }
      return { success: true, tweetId };
    } catch (error2) {
      handleDownloadError(error2, i18n.t("messages.videoDownloadFailed"));
      return { success: false };
    }
  }
  async function downloadTweetMedia({
    tweetContainer,
    settings,
    media = getTweetMedia(tweetContainer)
  }) {
    const { images, videos } = media;
    const url = window.location.href;
    if (tweetContainer.matches(DIALOG_SELECTOR)) {
      if (url.includes("/photo/")) {
        return await downloadLightboxImage(tweetContainer, settings, [...images, ...videos]);
      }
      if (url.includes("/video/")) {
        const result = await downloadVideoMedia({ src: videos[0]?.src, tweetContainer, settings });
        return result.success;
      }
    }
    if (images.length > 0) {
      return await downloadTweetImages(images, tweetContainer, settings);
    }
    if (videos.length > 0) {
      return await downloadTweetVideo(tweetContainer, videos, settings);
    }
    return false;
  }
  function findLightboxDisplayedImage(candidates) {
    let best;
    let bestArea = 0;
    for (const media of candidates) {
      const rect = media.getBoundingClientRect();
      const visibleWidth = Math.min(rect.right, window.innerWidth) - Math.max(rect.left, 0);
      const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
      const visibleArea = Math.max(0, visibleWidth) * Math.max(0, visibleHeight);
      if (visibleArea > bestArea) {
        bestArea = visibleArea;
        best = media;
      }
    }
    return best;
  }
  async function downloadLightboxImage(tweetContainer, settings, candidates) {
    const photoMatch = window.location.href.match(/\/photo\/(\d+)/);
    const photoIndex = photoMatch && photoMatch[1] ? parseInt(photoMatch[1]) - 1 : 0;
    const targetMedia = findLightboxDisplayedImage(candidates);
    if (!targetMedia) {
      message.error(i18n.t("messages.imageDownloadFailed"));
      return false;
    }
    if (targetMedia instanceof HTMLVideoElement) {
      const downloaded2 = await downloadVideoMedia({
        src: targetMedia.src,
        tweetContainer,
        settings,
        showSuccessMessage: true
      });
      return downloaded2.success;
    }
    const downloaded = await downloadImageMedia({
      targetImage: targetMedia,
      tweetContainer,
      settings,
      imageIndex: photoIndex,
      showSuccessMessage: true
    });
    return downloaded.success;
  }
  async function downloadTweetImages(images, tweetContainer, settings) {
    let hasFieldWarning = false;
    const { username: userid, tweetId: tid } = getTweetIdentity(tweetContainer);
    const missing = checkMissingFields({ Userid: userid, Tid: tid }, window.location.href);
    if (missing.length > 0) {
      message.warning(i18n.t("messages.fieldMissing", { fields: missing.join(", ") }));
      hasFieldWarning = true;
    }
    const downloadPromises = images.map(
      (img, index) => downloadImageMedia({
        targetImage: img,
        tweetContainer,
        settings,
        imageIndex: index,
        showSuccessMessage: false,
        skipFieldWarning: true
      })
    );
    const results = await Promise.allSettled(downloadPromises);
    const failed = results.filter((result) => result.status === "rejected" || !result.value.success);
    const successCount = results.length - failed.length;
    if (successCount === 0) {
      if (!hasFieldWarning) {
        message.error(i18n.t("messages.imageDownloadFailed"));
      }
      return false;
    }
    if (!hasFieldWarning) {
      if (failed.length > 0) {
        message.warning(
          i18n.t("messages.imagesDownloadSuccess", { count: `${successCount}/${results.length}` })
        );
      } else {
        message.success(i18n.t("messages.imagesDownloadSuccess", { count: results.length }));
      }
    }
    return true;
  }
  async function downloadTweetVideo(tweetContainer, videos, settings) {
    const video = videos[0];
    if (!video) return false;
    const downloaded = await downloadVideoMedia({
      src: video.src,
      tweetContainer,
      settings,
      showSuccessMessage: false
    });
    if (downloaded.success) {
      message.success(i18n.t("messages.videoDownloadSuccess"));
    }
    return downloaded.success;
  }
  const handleImageDownload = async ({
    setIsDownloading,
    targetImage,
    settings,
    isShiftPressed = false,
    tweetContainer
  }) => {
    setIsDownloading(true);
    try {
      const downloadResult = await downloadImageMedia({
        targetImage,
        tweetContainer: tweetContainer || void 0,
        settings,
        isShiftPressed
      });
      if (downloadResult.success && settings.autoLikeOnDownload && downloadResult.tweetId && !isShiftPressed) {
        const likeResult = await likeTweet(tweetContainer, downloadResult.tweetId);
        if (!likeResult.success && likeResult.message) {
          message.error(likeResult.message);
        }
      }
      return downloadResult.success;
    } finally {
      setIsDownloading(false);
    }
  };
  function ImageDownloadButton({ targetImage, tweetContainer }) {
    const { settings } = useDownloaderSettings();
    const [isDownloading, setIsDownloading] = d$2(false);
    if (!settings.showDownloadButton) return null;
    return /* @__PURE__ */ u$3(
      DownloadButton,
      {
        isDownloading,
        onClick: async (_2, isShiftPressed) => {
          await handleImageDownload({
            setIsDownloading,
            targetImage,
            settings,
            isShiftPressed,
            tweetContainer
          });
        },
        title: i18n.t("ui.downloadImage"),
        style: getButtonPositionStyle(settings)
      }
    );
  }
  const handleVideoDownload = async ({
    setIsDownloading,
    src,
    tweetContainer,
    settings,
    isShiftPressed = false
  }) => {
    setIsDownloading(true);
    try {
      const downloadResult = await downloadVideoMedia({
        src,
        tweetContainer,
        settings,
        isShiftPressed
      });
      if (downloadResult.success && settings.autoLikeOnDownload && downloadResult.tweetId && !isShiftPressed) {
        const likeResult = await likeTweet(tweetContainer, downloadResult.tweetId);
        if (!likeResult.success && likeResult.message) {
          message.error(likeResult.message);
        }
      }
      return downloadResult.success;
    } finally {
      setIsDownloading(false);
    }
  };
  function VideoDownloadButton({ video, tweetContainer }) {
    const { settings } = useDownloaderSettings();
    const [isDownloading, setIsDownloading] = d$2(false);
    if (!settings.showVideoDownloadButton) {
      return null;
    }
    return /* @__PURE__ */ u$3(
      DownloadButton,
      {
        isDownloading,
        onClick: async (_2, isShiftPressed) => {
          if (findTweetContainer(video) !== tweetContainer || isInsideQuoteTweet(video)) return;
          await handleVideoDownload({
            setIsDownloading,
            src: video.src,
            tweetContainer,
            settings,
            isShiftPressed
          });
        },
        title: isDownloading ? i18n.t("ui.downloading") : i18n.t("ui.downloadVideo"),
        style: getButtonPositionStyle(settings)
      }
    );
  }
  const InlineButton = b$1("button")`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34.75px;
  height: 34.75px;
  border-radius: 50%;
  background: transparent;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
  color: rgb(113, 118, 123);

  &:hover:not(:disabled) {
    background-color: rgba(29, 155, 240, 0.1);
    color: rgb(29, 155, 240);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;
  const DownloadIcon = b$1("svg")`
  width: 18.75px;
  height: 18.75px;
  fill: currentColor;
`;
  function UniversalDownloadButton({
    tweetContainer,
    mediaType,
    count
  }) {
    const { settings } = useDownloaderSettings();
    const [isDownloading, setIsDownloading] = d$2(false);
    if (!settings.showUniversalDownloadButton) return null;
    const getTitle = () => {
      if (isDownloading) return i18n.t("ui.downloading");
      if (mediaType === "image") {
        return count > 1 ? i18n.t("ui.downloadImages", { count }) : i18n.t("ui.downloadImage");
      }
      return count > 1 ? i18n.t("ui.downloadVideos", { count }) : i18n.t("ui.downloadVideo");
    };
    const handleDownload = async (e2) => {
      if (isDownloading) return;
      e2.stopPropagation();
      setIsDownloading(true);
      try {
        const { tweetId } = getTweetIdentity(tweetContainer);
        const downloaded = await downloadTweetMedia({ tweetContainer, settings });
        if (downloaded && settings.autoLikeOnDownload && tweetId) {
          const likeResult = await likeTweet(tweetContainer, tweetId);
          if (!likeResult.success && likeResult.message) {
            message.error(likeResult.message);
          }
        }
      } finally {
        setIsDownloading(false);
      }
    };
    return /* @__PURE__ */ u$3(InlineButton, { onClick: handleDownload, disabled: isDownloading, title: getTitle(), children: /* @__PURE__ */ u$3(DownloadIcon, { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", children: /* @__PURE__ */ u$3("path", { d: "M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" }) }) });
  }
  const ROOT_SELECTOR = "[data-x-downloader-root]";
  const CONTENT_SELECTOR = [
    CONTAINER_SELECTOR,
    IMAGE_SELECTOR,
    VIDEO_SELECTOR,
    LIKE_CONTROL_SELECTOR,
    '[data-engagement-action="like"]',
    USER_NAME_SELECTOR,
    'a[href*="/status/"]'
  ].join(", ");
  const mounts = /* @__PURE__ */ new WeakMap();
  function unmount(root) {
    R(null, root);
    root.remove();
  }
  function renderButtons(scope, mount) {
    if (!scope.isConnected) return;
    const container = scope.matches(CONTAINER_SELECTOR) ? scope : null;
    const standalone = scope instanceof HTMLImageElement && scope.matches(IMAGE_SELECTOR) && !findTweetContainer(scope) && !scope.closest(COMPOSER_SELECTOR) && !isInsideQuoteTweet(scope);
    const { images, videos } = container ? getTweetMedia(container) : { images: standalone ? [scope] : [], videos: [] };
    if (!images.length && !videos.length) return;
    const tweetId = container && getTweetIdentity(container).tweetId;
    for (const image of images) {
      const host = image.parentElement?.parentElement;
      if (!host) continue;
      mount(
        host,
        /* @__PURE__ */ u$3(ImageDownloadButton, { targetImage: image, tweetContainer: container }, tweetId),
        "hover"
      );
    }
    if (!container) return;
    for (const video of videos) {
      const host = findVideoContainer(video) || findVideoPlayerContainer(video) || video.closest(VIDEO_GROUP_SELECTOR) || // GIF 的控制层与 video 同级，按钮挂在共同的画面容器上。
      (video.matches(GIF_VIDEO_SELECTOR) ? video.parentElement : null) || video.closest(
        'div[data-engagement-action="media"], div[data-slot="xds-context-menu-trigger"]'
      );
      if (!host || host === container || !container.contains(host)) continue;
      mount(
        host,
        /* @__PURE__ */ u$3(VideoDownloadButton, { video, tweetContainer: container }, tweetId),
        "hover"
      );
    }
    const group = findTweetActionGroup(container);
    if (!group) return;
    const lightbox = container.matches(DIALOG_SELECTOR) && /\/(photo|video)\//.test(window.location.pathname);
    const count = lightbox ? 1 : images.length || videos.length;
    mount(
      group,
      /* @__PURE__ */ u$3(
        UniversalDownloadButton,
        {
          tweetContainer: container,
          mediaType: images.length ? "image" : "video",
          count
        },
        tweetId
      ),
      "toolbar"
    );
  }
  function syncButtons(scope) {
    const previous = mounts.get(scope);
    const next = /* @__PURE__ */ new Map();
    renderButtons(scope, (host, component, kind) => {
      if (next.has(host)) return;
      let root = previous?.get(host);
      if (root?.parentElement === host) {
        previous?.delete(host);
      } else {
        root = document.createElement("div");
        root.dataset.xDownloaderRoot = kind;
        if (kind === "hover") {
          if (getComputedStyle(host).position === "static") host.style.position = "relative";
        } else {
          root.style.cssText = "display: inline-flex; align-items: center; margin-left: auto;";
        }
        host.appendChild(root);
      }
      next.set(host, root);
      R(component, root);
    });
    previous?.forEach(unmount);
    if (next.size) mounts.set(scope, next);
    else mounts.delete(scope);
  }
  function watchForTimelineContent() {
    const style = document.createElement("style");
    style.textContent = ':not(:hover) > [data-x-downloader-root="hover"] { display: none; }';
    document.head.appendChild(style);
    const pendingButtons = /* @__PURE__ */ new Set();
    const pendingAuthors = /* @__PURE__ */ new Set();
    let frame;
    const schedule = () => {
      if (frame !== void 0 || !pendingButtons.size && !pendingAuthors.size) return;
      frame = requestAnimationFrame(() => {
        frame = void 0;
        pendingAuthors.forEach((scope) => {
          if (scope.isConnected && scope.matches(TWEET_SELECTOR)) setupFollowBadgeForTweet(scope);
          else removeTweetFollowBadge(scope);
        });
        pendingAuthors.clear();
        pendingButtons.forEach(syncButtons);
        pendingButtons.clear();
      });
    };
    const queueScope = (scope) => {
      pendingAuthors.add(scope);
      pendingButtons.add(scope);
    };
    const collect = (element, parent) => {
      const owner = findTweetContainer(element);
      if (parent && owner !== parent) queueScope(parent);
      if (owner) {
        if (owner === element || element.matches('a[href*="/status/"]')) queueScope(owner);
        else if (element.closest(USER_NAME_SELECTOR)) pendingAuthors.add(owner);
        else pendingButtons.add(owner);
      }
      if (element instanceof HTMLImageElement && (!owner && !parent || mounts.has(element))) {
        pendingButtons.add(element);
      }
    };
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        const target = mutation.target;
        if (!(target instanceof HTMLElement) || target.closest(`${ROOT_SELECTOR}, ${COMPOSER_SELECTOR}`))
          continue;
        const owner = findTweetContainer(target);
        if (mutation.type === "attributes") {
          if (mutation.attributeName === "data-href" || target.tagName === "ARTICLE") {
            queueScope(target);
            if (owner === target) {
              target.querySelectorAll(IMAGE_SELECTOR).forEach((image) => {
                if (mounts.has(image)) pendingButtons.add(image);
              });
            }
          }
          if (owner && target instanceof HTMLAnchorElement) queueScope(owner);
          else if (owner && (target instanceof HTMLImageElement || mutation.attributeName === "data-press-control")) {
            pendingButtons.add(owner);
          } else if (target.matches(CONTENT_SELECTOR) || mounts.has(target)) collect(target, null);
          continue;
        }
        const inspect = (node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches(ROOT_SELECTOR)) {
            if (owner && !node.isConnected) pendingButtons.add(owner);
            return;
          }
          if (node.tagName === "ARTICLE" && !node.isConnected) queueScope(node);
          if (node.matches(CONTENT_SELECTOR)) collect(node, owner);
          if (node.firstElementChild) {
            node.querySelectorAll(CONTENT_SELECTOR).forEach((child) => collect(child, owner));
          }
          if (owner && target.closest(USER_NAME_SELECTOR) && (!node.isConnected || !node.matches(".x-downloader-follow-badge"))) {
            pendingAuthors.add(owner);
          }
        };
        mutation.addedNodes.forEach(inspect);
        mutation.removedNodes.forEach(inspect);
      }
      schedule();
    });
    document.querySelectorAll(`${CONTAINER_SELECTOR}, ${IMAGE_SELECTOR}`).forEach((element) => collect(element, null));
    schedule();
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributeFilter: [
        "src",
        "poster",
        "data-href",
        "href",
        "data-testid",
        "data-engagement-action",
        "data-press-control"
      ]
    });
  }
  const MANUAL_LIKE_RESPONSE_TIMEOUT_MS = 15e3;
  const MANUAL_LIKE_DOWNLOAD_COOLDOWN_MS = 1e4;
  const activeManualLikeTweetIds = /* @__PURE__ */ new Set();
  let initialized = false;
  const buildTweetUrl = (tweetId, username) => username ? `https://x.com/${username}/status/${tweetId}` : `https://x.com/i/web/status/${tweetId}`;
  const watchLikeResult = (tweetId, username, tweetContainer) => {
    let settled = false;
    let timeoutId;
    let unsubscribe;
    const cleanup = () => {
      if (timeoutId !== void 0) {
        window.clearTimeout(timeoutId);
        timeoutId = void 0;
      }
      unsubscribe?.();
      unsubscribe = void 0;
    };
    const warnWithTweetLink = (content) => {
      message.warning(
        content,
        void 0,
        void 0,
        () => window.open(buildTweetUrl(tweetId, username), "_blank")
      );
    };
    const settle = (reason) => {
      if (settled) {
        return;
      }
      settled = true;
      cleanup();
      if (!reason) {
        return;
      }
      if (reason.kind === "error") {
        warnWithTweetLink(
          i18n.t("messages.manualLikeResponseUncertain", {
            user: username || tweetId,
            error: reason.message
          })
        );
        return;
      }
      if (!isCurrentTweet(tweetContainer, tweetId) || getTweetLikeState(tweetContainer).state !== "unliked") {
        return;
      }
      warnWithTweetLink(i18n.t("messages.manualLikeResponseMissing", { user: username || tweetId }));
    };
    timeoutId = window.setTimeout(() => settle({ kind: "timeout" }), MANUAL_LIKE_RESPONSE_TIMEOUT_MS);
    unsubscribe = subscribeFavoriteTweetResponse((result) => {
      if (result.tweetId !== tweetId) {
        return;
      }
      settle(
        result.success ? void 0 : { kind: "error", message: result.errorMessage || i18n.t("messages.likeResponseError") }
      );
    });
  };
  const maybeDownloadAfterManualLike = (tweetContainer) => {
    const media = getTweetMedia(tweetContainer);
    if (!media.images.length && !media.videos.length) return;
    const { tweetId, username } = getTweetIdentity(tweetContainer);
    if (tweetId) {
      if (activeManualLikeTweetIds.has(tweetId)) {
        return;
      }
      activeManualLikeTweetIds.add(tweetId);
      watchLikeResult(tweetId, username, tweetContainer);
    } else {
      /* @__PURE__ */ console.debug(
        "[x-downloader] manual like: tweet id unavailable, dedupe and like check skipped"
      );
    }
    void (async () => {
      try {
        await downloadTweetMedia({
          tweetContainer,
          media,
          settings: settingsHook.signal.value
        });
      } catch (error2) {
        console.error("Download on manual like failed:", error2);
      } finally {
        if (tweetId) {
          window.setTimeout(
            () => activeManualLikeTweetIds.delete(tweetId),
            MANUAL_LIKE_DOWNLOAD_COOLDOWN_MS
          );
        }
      }
    })();
  };
  const handleDocumentClick = (event) => {
    if (!event.isTrusted || !settingsHook.signal.value.downloadOnManualLike) {
      return;
    }
    if (event.shiftKey) {
      return;
    }
    const click = getLikeClick(event.target);
    if (click?.state === "unliked") maybeDownloadAfterManualLike(click.container);
  };
  const initializeManualLikeDownload = () => {
    if (initialized) {
      return;
    }
    initialized = true;
    document.addEventListener("click", handleDocumentClick, true);
  };
  installFavoriteTweetResponseInterceptor();
  installFollowStateInterceptor();
  GM_registerMenuCommand("⚙️ Settings / 设置", () => {
    window.dispatchEvent(new CustomEvent(OPEN_SETTINGS_EVENT));
  });
  const getSettings = () => JSON.parse(localStorage.getItem(STORAGE_KEY$1) || "{}");
  function initializeEditImageButtonStyle() {
    const styleId = "x-downloader-hide-edit-image";
    let styleElement = document.getElementById(styleId);
    if (!styleElement) {
      styleElement = document.createElement("style");
      styleElement.id = styleId;
      document.head.appendChild(styleElement);
    }
    const updateStyle = () => {
      const settings = getSettings();
      if (settings.hideEditImageButton) {
        styleElement.textContent = 'a[aria-label="Edit image"] { display: none !important; }';
      } else {
        styleElement.textContent = "";
      }
    };
    updateStyle();
    window.addEventListener(SETTINGS_CHANGE_EVENT, updateStyle);
  }
  function initializeApp() {
    const appContainer = document.createElement("div");
    appContainer.id = "x-downloader-app";
    document.body.appendChild(appContainer);
    R(/* @__PURE__ */ u$3(App, {}), appContainer);
    initializeEditImageButtonStyle();
    initializeFollowBadgeSystem();
    initializeManualLikeDownload();
    watchForTimelineContent();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeApp);
  } else {
    initializeApp();
  }
})();
