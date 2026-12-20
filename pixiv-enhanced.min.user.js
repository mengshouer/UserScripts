// ==UserScript==
// @name         Pixiv Enhanced
// @name:zh-CN   Pixiv 增强
// @author       mengshouer
// @version      0.2.0
// @description  Enhance Pixiv with download and more features. Settings available by hovering mouse to the bottom left corner or via Tampermonkey menu.
// @description:zh-CN  增强 Pixiv，提供下载等功能。鼠标移入浏览器左下角或油猴菜单可打开设置。
// @include      *://www.pixiv.net/artworks/*
// @include      *://pixiv.net/artworks/*
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @license      GPL-3.0 License
// @namespace    https://github.com/mengshouer/UserScripts
// ==/UserScript==

(function(){"use strict";var ot,m,Yt,N,qt,Kt,Jt,It,rt,Y,Xt,$t,Et,Tt,it={},st=[],Ye=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,lt=Array.isArray;function P(e,t){for(var n in t)e[n]=t[n];return e}function Pt(e){e&&e.parentNode&&e.parentNode.removeChild(e)}function At(e,t,n){var o,i,r,s={};for(r in t)r=="key"?o=t[r]:r=="ref"?i=t[r]:s[r]=t[r];if(arguments.length>2&&(s.children=arguments.length>3?ot.call(arguments,2):n),typeof e=="function"&&e.defaultProps!=null)for(r in e.defaultProps)s[r]===void 0&&(s[r]=e.defaultProps[r]);return at(e,s,o,i,null)}function at(e,t,n,o,i){var r={type:e,props:t,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:i??++Yt,__i:-1,__u:0};return i==null&&m.vnode!=null&&m.vnode(r),r}function q(e){return e.children}function ct(e,t){this.props=e,this.context=t}function D(e,t){if(t==null)return e.__?D(e.__,e.__i+1):null;for(var n;t<e.__k.length;t++)if((n=e.__k[t])!=null&&n.__e!=null)return n.__e;return typeof e.type=="function"?D(e):null}function qe(e){if(e.__P&&e.__d){var t=e.__v,n=t.__e,o=[],i=[],r=P({},t);r.__v=t.__v+1,m.vnode&&m.vnode(r),Lt(e.__P,r,t,e.__n,e.__P.namespaceURI,32&t.__u?[n]:null,o,n??D(t),!!(32&t.__u),i),r.__v=t.__v,r.__.__k[r.__i]=r,ie(o,r,i),t.__e=t.__=null,r.__e!=n&&Zt(r)}}function Zt(e){if((e=e.__)!=null&&e.__c!=null)return e.__e=e.__c.base=null,e.__k.some(function(t){if(t!=null&&t.__e!=null)return e.__e=e.__c.base=t.__e}),Zt(e)}function Qt(e){(!e.__d&&(e.__d=!0)&&N.push(e)&&!dt.__r++||qt!=m.debounceRendering)&&((qt=m.debounceRendering)||Kt)(dt)}function dt(){try{for(var e,t=1;N.length;)N.length>t&&N.sort(Jt),e=N.shift(),t=N.length,qe(e)}finally{N.length=dt.__r=0}}function te(e,t,n,o,i,r,s,a,d,c,f){var _,l,p,h,w,x,k=o&&o.__k||st,g=t.length;for(d=Ke(n,t,k,d,g),_=0;_<g;_++)(p=n.__k[_])!=null&&(l=p.__i!=-1&&k[p.__i]||it,p.__i=_,x=Lt(e,p,l,i,r,s,a,d,c,f),h=p.__e,p.ref&&l.ref!=p.ref&&(l.ref&&Nt(l.ref,null,p),f.push(p.ref,p.__c||h,p)),w==null&&h!=null&&(w=h),4&p.__u?(d=ee(p,d,e),l.__e&&(l.__e=null)):typeof p.type=="function"&&x!==void 0?d=x:h&&(d=h.nextSibling),p.__u&=-7);return n.__e=w,d}function Ke(e,t,n,o,i){var r,s,a,d,c,f=n.length,_=f,l=0;for(e.__k=new Array(i),r=0;r<i;r++)(s=t[r])!=null&&typeof s!="boolean"&&typeof s!="function"?(typeof s=="string"||typeof s=="number"||typeof s=="bigint"||s.constructor==String?s=e.__k[r]=at(null,s,null,null,null):lt(s)?s=e.__k[r]=at(q,{children:s},null,null,null):s.constructor===void 0&&s.__b>0?s=e.__k[r]=at(s.type,s.props,s.key,s.ref?s.ref:null,s.__v):e.__k[r]=s,d=r+l,s.__=e,s.__b=e.__b+1,a=null,(c=s.__i=Je(s,n,d,_))!=-1&&(_--,(a=n[c])&&(a.__u|=2)),a==null||a.__v==null?(c==-1&&(i>f?l--:i<f&&l++),typeof s.type!="function"&&(s.__u|=4)):c!=d&&(c==d-1?l--:c==d+1?l++:(c>d?l--:l++,s.__u|=4))):e.__k[r]=null;if(_)for(r=0;r<f;r++)(a=n[r])!=null&&(2&a.__u)==0&&(a.__e==o&&(o=D(a)),le(a,a));return o}function ee(e,t,n){var o,i;if(typeof e.type=="function"){for(o=e.__k,i=0;o&&i<o.length;i++)o[i]&&(o[i].__=e,t=ee(o[i],t,n));return t}e.__e!=t&&(t&&e.type&&!t.parentNode&&(t=D(e)),t=n.insertBefore(e.__e,t||null));do t=t&&t.nextSibling;while(t!=null&&t.nodeType==8);return t}function Je(e,t,n,o){var i,r,s,a=e.key,d=e.type,c=t[n],f=c!=null&&(2&c.__u)==0;if(c===null&&a==null||f&&a==c.key&&d==c.type)return n;if(o>(f?1:0)){for(i=n-1,r=n+1;i>=0||r<t.length;)if((c=t[s=i>=0?i--:r++])!=null&&(2&c.__u)==0&&a==c.key&&d==c.type)return s}return-1}function ne(e,t,n){t[0]=="-"?e.setProperty(t,n??""):e[t]=n==null?"":typeof n!="number"||Ye.test(t)?n:n+"px"}function ut(e,t,n,o,i){var r,s;t:if(t=="style")if(typeof n=="string")e.style.cssText=n;else{if(typeof o=="string"&&(e.style.cssText=o=""),o)for(t in o)n&&t in n||ne(e.style,t,"");if(n)for(t in n)o&&n[t]==o[t]||ne(e.style,t,n[t])}else if(t[0]=="o"&&t[1]=="n")r=t!=(t=t.replace(Xt,"$1")),s=t.toLowerCase(),t=s in e||t=="onFocusOut"||t=="onFocusIn"?s.slice(2):t.slice(2),e.l||(e.l={}),e.l[t+r]=n,n?o?n[Y]=o[Y]:(n[Y]=$t,e.addEventListener(t,r?Tt:Et,r)):e.removeEventListener(t,r?Tt:Et,r);else{if(i=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in e)try{e[t]=n??"";break t}catch{}typeof n=="function"||(n==null||n===!1&&t[4]!="-"?e.removeAttribute(t):e.setAttribute(t,t=="popover"&&n==1?"":n))}}function oe(e){return function(t){if(this.l){var n=this.l[t.type+e];if(t[rt]==null)t[rt]=$t++;else if(t[rt]<n[Y])return;return n(m.event?m.event(t):t)}}}function Lt(e,t,n,o,i,r,s,a,d,c){var f,_,l,p,h,w,x,k,g,E,et,V,nt,Ge,Ct,Gt,T=t.type;if(t.constructor!==void 0)return null;128&n.__u&&(d=!!(32&n.__u),r=[a=t.__e=n.__e]),(f=m.__b)&&f(t);t:if(typeof T=="function"){_=s.length;try{if(g=t.props,E=T.prototype&&T.prototype.render,et=(f=T.contextType)&&o[f.__c],V=f?et?et.props.value:f.__:o,n.__c?k=(l=t.__c=n.__c).__=l.__E:(E?t.__c=l=new T(g,V):(t.__c=l=new ct(g,V),l.constructor=T,l.render=Ze),et&&et.sub(l),l.state||(l.state={}),l.__n=o,p=l.__d=!0,l.__h=[],l._sb=[]),E&&l.__s==null&&(l.__s=l.state),E&&T.getDerivedStateFromProps!=null&&(l.__s==l.state&&(l.__s=P({},l.__s)),P(l.__s,T.getDerivedStateFromProps(g,l.__s))),h=l.props,w=l.state,l.__v=t,p)E&&T.getDerivedStateFromProps==null&&l.componentWillMount!=null&&l.componentWillMount(),E&&l.componentDidMount!=null&&l.__h.push(l.componentDidMount);else{if(E&&T.getDerivedStateFromProps==null&&g!==h&&l.componentWillReceiveProps!=null&&l.componentWillReceiveProps(g,V),t.__v==n.__v||!l.__e&&l.shouldComponentUpdate!=null&&l.shouldComponentUpdate(g,l.__s,V)===!1){t.__v!=n.__v&&(l.props=g,l.state=l.__s,l.__d=!1),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(G){G&&(G.__=t)}),st.push.apply(l.__h,l._sb),l._sb=[],l.__h.length&&s.push(l),a=D(n);break t}l.componentWillUpdate!=null&&l.componentWillUpdate(g,l.__s,V),E&&l.componentDidUpdate!=null&&l.__h.push(function(){l.componentDidUpdate(h,w,x)})}if(l.context=V,l.props=g,l.__P=e,l.__e=!1,nt=m.__r,Ge=0,E)l.state=l.__s,l.__d=!1,nt&&nt(t),f=l.render(l.props,l.state,l.context),st.push.apply(l.__h,l._sb),l._sb=[];else do l.__d=!1,nt&&nt(t),f=l.render(l.props,l.state,l.context),l.state=l.__s;while(l.__d&&++Ge<25);l.state=l.__s,l.getChildContext!=null&&(o=P(P({},o),l.getChildContext())),E&&!p&&l.getSnapshotBeforeUpdate!=null&&(x=l.getSnapshotBeforeUpdate(h,w)),Ct=f!=null&&f.type===q&&f.key==null?se(f.props.children):f,a=te(e,lt(Ct)?Ct:[Ct],t,n,o,i,r,s,a,d,c),l.base=t.__e,t.__u&=-161,l.__h.length&&s.push(l),k&&(l.__E=l.__=null)}catch(G){if(s.length=_,t.__v=null,d||r!=null){if(G.then){for(t.__u|=d?160:128;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;r!=null&&(r[r.indexOf(a)]=null),t.__e=a}else if(r!=null)for(Gt=r.length;Gt--;)Pt(r[Gt])}else t.__e=n.__e;t.__k==null&&(t.__k=n.__k||[]),G.then||re(t),m.__e(G,t,n)}}else r==null&&t.__v==n.__v?(t.__k=n.__k,t.__e=n.__e):a=t.__e=Xe(n.__e,t,n,o,i,r,s,d,c);return(f=m.diffed)&&f(t),128&t.__u?void 0:a}function re(e){e&&(e.__c&&(e.__c.__e=!0),e.__k&&e.__k.some(re))}function ie(e,t,n){for(var o=0;o<n.length;o++)Nt(n[o],n[++o],n[++o]);m.__c&&m.__c(t,e),e.some(function(i){try{e=i.__h,i.__h=[],e.some(function(r){r.call(i)})}catch(r){m.__e(r,i.__v)}})}function se(e){return typeof e!="object"||e==null||e.__b>0?e:lt(e)?e.map(se):e.constructor!==void 0?null:P({},e)}function Xe(e,t,n,o,i,r,s,a,d){var c,f,_,l,p,h,w,x=n.props||it,k=t.props,g=t.type;if(g=="svg"?i="http://www.w3.org/2000/svg":g=="math"?i="http://www.w3.org/1998/Math/MathML":i||(i="http://www.w3.org/1999/xhtml"),r!=null){for(c=0;c<r.length;c++)if((p=r[c])&&"setAttribute"in p==!!g&&(g?p.localName==g:p.nodeType==3)){e=p,r[c]=null;break}}if(e==null){if(g==null)return document.createTextNode(k);e=document.createElementNS(i,g,k.is&&k),a&&(m.__m&&m.__m(t,r),a=!1),r=null}if(g==null)x===k||a&&e.data==k||(e.data=k);else{if(r=g=="textarea"&&k.defaultValue!=null?null:r&&ot.call(e.childNodes),!a&&r!=null)for(x={},c=0;c<e.attributes.length;c++)x[(p=e.attributes[c]).name]=p.value;for(c in x)p=x[c],c=="dangerouslySetInnerHTML"?_=p:c=="children"||c in k||c=="value"&&"defaultValue"in k||c=="checked"&&"defaultChecked"in k||ut(e,c,null,p,i);for(c in k)p=k[c],c=="children"?l=p:c=="dangerouslySetInnerHTML"?f=p:c=="value"?h=p:c=="checked"?w=p:a&&typeof p!="function"||x[c]===p||ut(e,c,p,x[c],i);if(f)a||_&&(f.__html==_.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[];else if(_&&(e.innerHTML=""),te(t.type=="template"?e.content:e,lt(l)?l:[l],t,n,o,g=="foreignObject"?"http://www.w3.org/1999/xhtml":i,r,s,r?r[0]:n.__k&&D(n,0),a,d),r!=null)for(c=r.length;c--;)Pt(r[c]);a&&g!="textarea"||(c="value",g=="progress"&&h==null?e.removeAttribute("value"):h!=null&&(h!==e[c]||g=="progress"&&!h||g=="option"&&h!=x[c])&&ut(e,c,h,x[c],i),c="checked",w!=null&&w!=e[c]&&ut(e,c,w,x[c],i))}return e}function Nt(e,t,n){try{if(typeof e=="function"){var o=typeof e.__u=="function";o&&e.__u(),o&&t==null||(e.__u=e(t))}else e.current=t}catch(i){m.__e(i,n)}}function le(e,t,n){var o,i;if(m.unmount&&m.unmount(e),(o=e.ref)&&(o.current&&o.current!=e.__e||Nt(o,null,t)),(o=e.__c)!=null){if(o.componentWillUnmount)try{o.componentWillUnmount()}catch(r){m.__e(r,t)}o.base=o.__P=o.__n=null}if(o=e.__k)for(i=0;i<o.length;i++)o[i]&&le(o[i],t,n||typeof e.type!="function");n||Pt(e.__e),e.__c=e.__=e.__e=void 0}function Ze(e,t,n){return this.constructor(e,n)}function zt(e,t,n){var o,i,r,s;t==document&&(t=document.documentElement),m.__&&m.__(e,t),i=(o=!1)?null:t.__k,r=[],s=[],Lt(t,e=t.__k=At(q,null,[e]),i||it,it,t.namespaceURI,i?null:t.firstChild?ot.call(t.childNodes):null,r,i?i.__e:t.firstChild,o,s),ie(r,e,s),e.props.children=null}ot=st.slice,m={__e:function(e,t,n,o){for(var i,r,s;t=t.__;)if((i=t.__c)&&!i.__)try{if((r=i.constructor)&&r.getDerivedStateFromError!=null&&(i.setState(r.getDerivedStateFromError(e)),s=i.__d),i.componentDidCatch!=null&&(i.componentDidCatch(e,o||{}),s=i.__d),s)return i.__E=i}catch(a){e=a}throw e}},Yt=0,ct.prototype.setState=function(e,t){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=P({},this.state),typeof e=="function"&&(e=e(P({},n),this.props)),e&&P(n,e),e!=null&&this.__v&&(t&&this._sb.push(t),Qt(this))},ct.prototype.forceUpdate=function(e){this.__v&&(this.__e=!0,e&&this.__h.push(e),Qt(this))},ct.prototype.render=q,N=[],Kt=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Jt=function(e,t){return e.__v.__b-t.__v.__b},dt.__r=0,It=Math.random().toString(8),rt="__d"+It,Y="__a"+It,Xt=/(PointerCapture)$|Capture$/i,$t=0,Et=oe(!1),Tt=oe(!0);var Qe=0;function u(e,t,n,o,i,r){t||(t={});var s,a,d=t;if("ref"in d)for(a in d={},t)a=="ref"?s=t[a]:d[a]=t[a];var c={type:e,props:d,key:n,ref:s,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--Qe,__i:-1,__u:0,__source:i,__self:r};if(typeof e=="function"&&(s=e.defaultProps))for(a in s)d[a]===void 0&&(d[a]=s[a]);return m.vnode&&m.vnode(c),c}const ft="m-userscript-settings",Ht="m-open-settings-panel",ae=`${ft}-changed`,tn={...{messagePlacement:"top",messageAlertDuration:"3000"},fileName:"<%ArtworkId>_p<%PageIndex>_<%AuthorId>",showHoverButton:!0,buttonPositionVertical:"bottom",buttonPositionHorizontal:"right",buttonPositionVerticalValue:"8",buttonPositionHorizontalValue:"8"};var K,y,Dt,ce,pt=0,de=[],b=m,ue=b.__b,fe=b.__r,pe=b.diffed,_e=b.__c,he=b.unmount,ge=b.__;function Mt(e,t){b.__h&&b.__h(y,e,pt||t),pt=0;var n=y.__H||(y.__H={__:[],__h:[]});return e>=n.__.length&&n.__.push({}),n.__[e]}function $(e){return pt=1,en(ye,e)}function en(e,t,n){var o=Mt(K++,2);if(o.t=e,!o.__c&&(o.__=[ye(void 0,t),function(a){var d=o.__N?o.__N[0]:o.__[0],c=o.t(d,a);d!==c&&(o.__N=[c,o.__[1]],o.__c.setState({}))}],o.__c=y,!y.__f)){var i=function(a,d,c){if(!o.__c.__H)return!0;var f=!1,_=o.__c.props!==a;if(o.__c.__H.__.some(function(p){if(p.__N){f=!0;var h=p.__[0];p.__=p.__N,p.__N=void 0,h!==p.__[0]&&(_=!0)}}),r){var l=r.call(this,a,d,c);return f?l||_:l}return!f||_};y.__f=!0;var r=y.shouldComponentUpdate,s=y.componentWillUpdate;y.componentWillUpdate=function(a,d,c){if(this.__e){var f=r;r=void 0,i(a,d,c),r=f}s&&s.call(this,a,d,c)},y.shouldComponentUpdate=i}return o.__N||o.__}function z(e,t){var n=Mt(K++,3);!b.__s&&ve(n.__H,t)&&(n.__=e,n.u=t,y.__H.__h.push(n))}function _t(e){return pt=5,nn(function(){return{current:e}},[])}function nn(e,t){var n=Mt(K++,7);return ve(n.__H,t)&&(n.__=e(),n.__H=t,n.__h=e),n.__}function on(){for(var e;e=de.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(ht),t.__h.some(Bt),t.__h=[]}catch(n){t.__h=[],b.__e(n,e.__v)}}}b.__b=function(e){y=null,ue&&ue(e)},b.__=function(e,t){e&&t.__k&&t.__k.__m&&(e.__m=t.__k.__m),ge&&ge(e,t)},b.__r=function(e){fe&&fe(e),K=0;var t=(y=e.__c).__H;t&&(Dt===y?(t.__h=[],y.__h=[],t.__.some(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(t.__h.some(ht),t.__h.some(Bt),t.__h=[],K=0)),Dt=y},b.diffed=function(e){pe&&pe(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&(de.push(t)!==1&&ce===b.requestAnimationFrame||((ce=b.requestAnimationFrame)||rn)(on)),t.__H.__.some(function(n){n.u&&(n.__H=n.u,n.u=void 0)})),Dt=y=null},b.__c=function(e,t){t.some(function(n){try{n.__h.some(ht),n.__h=n.__h.filter(function(o){return!o.__||Bt(o)})}catch(o){t.some(function(i){i.__h&&(i.__h=[])}),t=[],b.__e(o,n.__v)}}),_e&&_e(e,t)},b.unmount=function(e){he&&he(e);var t,n=e.__c;n&&n.__H&&(n.__H.__.some(function(o){try{ht(o)}catch(i){t=i}}),n.__H=void 0,t&&b.__e(t,n.__v))};var me=typeof requestAnimationFrame=="function";function rn(e){var t,n=function(){clearTimeout(o),me&&cancelAnimationFrame(t),setTimeout(e)},o=setTimeout(n,35);me&&(t=requestAnimationFrame(n))}function ht(e){var t=y,n=e.__c;typeof n=="function"&&(e.__c=void 0,n()),y=t}function Bt(e){var t=y;e.__c=e.__(),y=t}function ve(e,t){return!e||e.length!==t.length||t.some(function(n,o){return n!==e[o]})}function ye(e,t){return typeof t=="function"?t(e):t}class sn{constructor(t,n){this.storageKey=t,this.defaultSettings=n}loadSettings(){try{const t=localStorage.getItem(this.storageKey);if(t){const n=JSON.parse(t);return{...this.defaultSettings,...n}}}catch{}return{...this.defaultSettings}}saveSettings(t){const o={...this.loadSettings(),...t};try{localStorage.setItem(this.storageKey,JSON.stringify(o))}catch{}return o}resetSettings(){try{localStorage.removeItem(this.storageKey)}catch{}return{...this.defaultSettings}}}function gt(e){const t=e.trim();return/^\d+$/.test(t)?`${t}px`:t}let J=0;const be=e=>{e.preventDefault(),e.returnValue=""},X={add:()=>{J===0&&window.addEventListener("beforeunload",be),J++},remove:()=>{J--,J<=0&&(J=0,window.removeEventListener("beforeunload",be))}};async function ln(e,t,n){return X.add(),new Promise((o,i)=>{GM_xmlhttpRequest({method:"GET",url:e,responseType:"blob",...n?.headers&&{headers:n.headers},onload:r=>{try{const s=r.response,a=URL.createObjectURL(s),d=document.createElement("a");d.href=a,d.download=t,d.style.display="none",document.body.appendChild(d),d.click(),setTimeout(()=>{d.remove(),URL.revokeObjectURL(a)},100),o()}catch(s){i(s)}finally{X.remove()}},onerror:r=>{X.remove(),i(r)}})})}let we,Ut,Vt,an={data:""},cn=e=>{let t;return typeof window=="object"&&typeof document=="object"?(t=(e?e.querySelector("#_goober"):window._goober)||(t=document.createElement("style"),t.id="_goober",t),t.firstChild||(t.textContent=" "),t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild):e||an},dn=/([^\s:;{}]+) ?:?([^;{]+);|([^;{}]*){|}/g,xe=e=>{let t,n,o=[{}];for(;t=dn.exec(e.replace(/\/\*[^]*?\*\/|  +/g,""));)t[3]?(n=t[3].replace(/\n+/g," ").trim(),o.unshift(o[0][n]=o[0][n]||{})):t[1]?o[0][t[1]]=t[2].replace(/\n+/g," ").trim():o.shift();return o[0]},H=(e,t)=>{let n="",o="",i="";for(let r in e){let s=e[r];r[0]=="@"?r[1]=="i"?n=r+" "+s+";":o+=r[1]=="f"?H(s,r):r+"{"+H(s,r[1]=="k"?"":t)+"}":typeof s=="object"?o+=H(s,t?t.replace(/(?:[^,(]|\([^)]*\))+/g,a=>r.replace(/(?:[^,(]|\([^)]*\))+/g,d=>/&/.test(d)?d.replace(/&/g,a):a?a+" "+d:d)):r):s!=null&&(r=r[1]=="-"?r:r.replace(/[A-Z]/g,"-$&").toLowerCase(),i+=H.p?H.p(r,s):r+":"+s+";")}return n+(t&&i?t+"{"+i+"}":i)+o},j={},Se=e=>{if(typeof e=="object"){let t="";for(let n in e)t+=n+Se(e[n]);return t}return e},jt=function(e,...t){let n=this&&!this.Object?this:{},o=e.call?e(n.p):e;return((i,r,s,a,d)=>{let c=Se(i),f=j[c]||(j[c]=(function(l){let p=0,h=11;for(;p<l.length;)h=101*h+l.charCodeAt(p++)>>>0;return"go"+h})(c)),_=j[f]||(j[f]=H(d?{["@keyframes "+f]:c!=i?i:xe(i)}:c!=i?i:xe(i),s?"":"."+f));return((l,p,h,w)=>{w&&p.data.includes(w)?p.data=p.data.replace(w,l):p.data.includes(l)||(p.data=h?l+p.data:p.data+l)})(_,r,a,s&&j.g),s&&(j.g=_),f})(o.unshift?o.raw?((i,r,s)=>i.reduce((a,d,c)=>{let f=r[c];if(f&&f.call){let _=f(s),l=_&&_.props&&_.props.className||/^go/.test(_)&&_;f=l?"."+l:_&&typeof _=="object"?_.props?"":H(_,""):_===!1?"":_}return a+d+(f??"")},""))(o,t,n.p):Object.assign({},...o.map(i=>i&&i.call?i(n.p):i)):o,cn(n.target),n.g,n.o,n.k)};jt.bind({g:1});let un=jt.bind({k:1}),fn=(e,t,n,o)=>{H.p=t,we=e,Ut=n,Vt=o},S=function(e,t){let n=Object.create(this&&!this.Object?this:null);return(...o)=>{function i(r,s){let a=Object.assign({},r),d=a.className||i.className;n.p=Object.assign({theme:Ut&&Ut()},a),n.o=/go\d/.test(d),a.className=jt.apply(n,o)+(d?" "+d:"");let c=e[0]&&a.as||e;return e[0]&&delete a.as,c[0]&&Vt&&Vt(a),we(c,a)}return i}};fn(At);const pn=S("div")`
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
`,_n=S("span")`
  float: right;
  margin-left: 8px;
  font-weight: bold;
  opacity: 0.7;
  font-size: 16px;
  line-height: 1;

  &:hover {
    opacity: 1;
  }
`;function hn({type:e="info",content:t,duration:n=3e3,onClose:o,onClick:i,className:r,style:s}){const a=_t(null),d=_t(0),c=_t(n),f=()=>{a.current&&(clearTimeout(a.current),a.current=null)},_=h=>{f(),h>0&&(d.current=Date.now(),a.current=window.setTimeout(()=>{o?.()},h))},l=()=>{if(a.current){const h=Date.now()-d.current;c.current=Math.max(0,c.current-h),f()}},p=()=>{c.current>0&&_(c.current)};return z(()=>(n>0&&(c.current=n,_(n)),f),[n,o]),u(pn,{className:`message-${e} ${r||""}`,style:s,onClick:()=>{i?.(),o?.()},onMouseEnter:l,onMouseLeave:p,children:[t,u(_n,{children:"×"})]})}const ke=3e3,Ce=()=>{try{return JSON.parse(localStorage.getItem(ft)||"{}")}catch{return{}}},gn=()=>Ce().messagePlacement||"top",mn=()=>{const e=Ce().messageAlertDuration;if(e==null||e==="")return ke;const t=parseInt(String(e),10);return t>0?t:0},vn=e=>e==="warning"||e==="error"?mn():ke,Z=new Map;let yn=0;const bn=e=>{const[t,n]=e.split("-");let r=`${t}: 20px; display: flex; flex-direction: ${t==="bottom"?"column-reverse":"column"};`;return n?r+=` ${n}: 20px;`:r+=" left: 50%; transform: translateX(-50%);",r},wn=(e="top")=>{if(!Z.has(e)){const t=document.createElement("div");t.id=`userscript-message-container-${e}`,t.style.cssText=`
      position: fixed;
      z-index: 9999;
      pointer-events: none;
      ${bn(e)}
    `,document.body.appendChild(t),Z.set(e,t)}return Z.get(e)},xn=e=>{const t=e.placement||"top",n=wn(t),o=`userscript-message-${++yn}`,i=document.createElement("div");i.id=o;const r=t.startsWith("bottom");i.style.cssText=`
    position: relative;
    margin-bottom: 8px;
    pointer-events: auto;
    animation: ${r?"messageSlideInBottom":"messageSlideIn"} 0.3s ease-out;
  `,n.appendChild(i);const s=()=>{if(i.parentNode){const a=t.startsWith("bottom");i.style.animation=`${a?"messageSlideOutBottom":"messageSlideOut"} 0.3s ease-in forwards`,setTimeout(()=>{i.parentNode&&i.parentNode.removeChild(i)},300)}};return zt(At(hn,{...e,onClose:s}),i),s},mt=e=>(t,n,o,i)=>xn({type:e,content:t,placement:o||gn(),duration:n??vn(e),...i&&{onClick:i}}),Sn=mt("success"),kn=mt("error"),Cn=mt("warning"),In=mt("info"),A={success:Sn,error:kn,warning:Cn,info:In,destroy:()=>{Z.forEach(e=>{e.parentNode&&e.parentNode.removeChild(e)}),Z.clear()}},Ie="userscript-message-styles";if(!document.getElementById(Ie)){const e=document.createElement("style");e.id=Ie,e.textContent=`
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
`,document.head.appendChild(e)}const $e="en",Ee="userscript-locale";let R=$e;const vt={},yt=[],Te=()=>navigator?.language?.toLowerCase().startsWith("zh")?"zh":"en";try{R=localStorage.getItem(Ee)||Te()}catch{R=Te()}const Pe=(e,t)=>{const n={...e};for(const o of Object.keys(t))t[o]!==null&&typeof t[o]=="object"&&!Array.isArray(t[o])&&e[o]!==null&&typeof e[o]=="object"&&!Array.isArray(e[o])?n[o]=Pe(e[o],t[o]):n[o]=t[o];return n},Ae=(e,t)=>{let n=e;for(const o of t.split("."))if(n=n?.[o],!n)return;return typeof n=="string"?n:void 0},$n=(e,t)=>t?e.replace(/\{(\w+)\}/g,(n,o)=>t[o]??"{"+o+"}"):e;function En(e,t){const n=typeof e=="string"?e:e.key,o=typeof e=="string"?t:e.params,i=Ae(vt[R],n)||Ae(vt[$e],n)||n;return $n(i,o)}const I={addTranslations(e,t){vt[e]=Pe(vt[e]||{},t)},setLocale(e){if(R!==e){R=e;try{localStorage.setItem(Ee,e)}catch{}yt.forEach(t=>t())}},getLocale(){return R},t:En,subscribe(e){return yt.push(e),()=>{const t=yt.indexOf(e);t>-1&&yt.splice(t,1)}}};function M(){const[e,t]=$(I.getLocale());z(()=>I.subscribe(()=>{t(I.getLocale())}),[]);const n=o=>I.setLocale(o);return{t:I.t,locale:e,setLocale:n}}function Tn(e){return{textColor:e?"#e1e8ed":"#333",backgroundColor:e?"#1e1e1e":"white",borderColor:e?"#38444d":"#ddd",secondaryTextColor:e?"#8b98a5":"#666",inputBackground:e?"#253341":"white",inputBorder:e?"#38444d":"#ddd",panelBackground:e?"#1e1e1e":"white"}}function L(){const[e,t]=$(()=>window.matchMedia?.("(prefers-color-scheme: dark)").matches||!1);return z(()=>{const n=window.matchMedia("(prefers-color-scheme: dark)"),o=i=>t(i.matches);if(n.addEventListener)return n.addEventListener("change",o),()=>n.removeEventListener("change",o);if(n.addListener)return n.addListener(o),()=>n.removeListener?.(o)},[]),{theme:Tn(e),isDark:e}}var Pn=Symbol.for("preact-signals");function Rt(){if(B>1)B--;else{var e,t=!1;for((function(){var i=xt;for(xt=void 0;i!==void 0;){var r=i.S;if(r.v===i.v)for(var s=r.t;s!==void 0;s=s.x)s.i===i.i&&(s.i=r.i);i=i.o}})();tt!==void 0;){var n=tt;for(tt=void 0,wt++;n!==void 0;){var o=n.u;if(n.u=void 0,n.f&=-3,!(8&n.f)&&ze(n))try{n.c()}catch(i){t||(e=i,t=!0)}n=o}}if(wt=0,B--,t)throw e}}var Q,v=void 0;function bt(e){var t=v,n=Q;v=void 0,Q=void 0;try{return e()}finally{v=t,Q=n}}var tt=void 0,B=0,wt=0,Le=0,xt=void 0,St=0;function Ne(e){if(v!==void 0){var t=e.n;if(t===void 0||t.t!==v)return t={i:0,S:e,p:v.s,n:void 0,t:v,e:void 0,x:void 0,r:t},v.s!==void 0&&(v.s.n=t),v.s=t,e.n=t,32&v.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=v.s,t.n=void 0,v.s.n=t,v.s=t),t}}function C(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}C.prototype.brand=Pn,C.prototype.h=function(){return!0},C.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n!==void 0?n.e=e:bt(function(){var o;(o=t.W)==null||o.call(t)}))},C.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,o=e.x;n!==void 0&&(n.x=o,e.e=void 0),o!==void 0&&(o.e=n,e.x=void 0),e===this.t&&(this.t=o,o===void 0&&bt(function(){var i;(i=t.Z)==null||i.call(t)}))}},C.prototype.subscribe=function(e){var t=this;return zn(function(){var n=t.value;bt(function(){return e(n)})},{name:"sub"})},C.prototype.valueOf=function(){return this.value},C.prototype.toString=function(){return this.value+""},C.prototype.toJSON=function(){return this.value},C.prototype.peek=function(){var e=this;return bt(function(){return e.value})},Object.defineProperty(C.prototype,"value",{get:function(){var e=Ne(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(wt>100)throw new Error("Cycle detected");(function(n){B!==0&&wt===0&&n.l!==Le&&(n.l=Le,xt={S:n,v:n.v,i:n.i,o:xt})})(this),this.v=e,this.i++,St++,B++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{Rt()}}}});function An(e,t){return new C(e,t)}function ze(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function He(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function De(e){for(var t=e.s,n=void 0;t!==void 0;){var o=t.p;t.i===-1?(t.S.U(t),o!==void 0&&(o.n=t.n),t.n!==void 0&&(t.n.p=o)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=o}e.s=n}function U(e,t){C.call(this,void 0,t),this.x=e,this.s=void 0,this.g=St-1,this.f=4}U.prototype=new C,U.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===St))return!0;if(this.g=St,this.f|=1,this.i>0&&!ze(this))return this.f&=-2,!0;var e=v;try{He(this),v=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(n){this.v=n,this.f|=16,this.i++}return v=e,De(this),this.f&=-2,!0},U.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}C.prototype.S.call(this,e)},U.prototype.U=function(e){if(this.t!==void 0&&(C.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}},U.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}},Object.defineProperty(U.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var e=Ne(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function Ln(e,t){return new U(e,t)}function Me(e){var t=e.j;if(e.j=void 0,typeof t=="function"){B++;var n=v;v=void 0;try{t()}catch(o){throw e.x=void 0,e.f&=-2,e.f|=8,Ot(e),o}finally{v=n,Rt()}}}function Ot(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.s=void 0,Me(e)}function Nn(e){if(v!==this)throw new Error("Out-of-order effect");De(this),v=e,this.f&=-2;try{8&this.f&&Ot(this)}finally{Rt()}}function O(e,t){this.x=e,this.j=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=t?.name,Q&&Q.push(this)}O.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t=="function"&&(this.j=t)}finally{e()}},O.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,Me(this),He(this),B++;var e=v;return v=this,Nn.bind(this,e)},O.prototype.N=function(){2&this.f||(this.f|=2,this.u=tt,tt=this)},O.prototype.d=function(){this.x=void 0,this.f|=8,1&this.f||Ot(this)},O.prototype.dispose=function(){this.d()};function zn(e,t){var n=new O(e,t);try{n.c()}catch(i){throw n.d(),i}var o=n.d.bind(n);return o[Symbol.dispose]=o,o}const Hn=S("button")`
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
`,Dn={primary:{"--bg":"#1da1f2","--color":"white","--border":"none"},secondary:e=>({"--bg":e.inputBackground,"--color":e.textColor,"--border":`1px solid ${e.borderColor}`}),danger:{"--bg":"#dc3545","--color":"white","--border":"none"}},Mn={small:{"--padding":"6px 12px","--font-size":"12px"},medium:{"--padding":"8px 16px","--font-size":"14px"},large:{"--padding":"12px 24px","--font-size":"16px"}};function F({children:e,onClick:t,disabled:n=!1,variant:o="primary",size:i="medium",className:r="",style:s={},type:a="button"}){const{theme:d}=L(),f={...(()=>{const _=Dn[o];return typeof _=="function"?_(d):_})(),...Mn[i],"--cursor":n?"not-allowed":"pointer","--opacity":n?"0.6":"1",...s};return u(Hn,{className:r,style:f,onClick:t,disabled:n,type:a,children:e})}const Bn=S("label")`
  display: flex;
  align-items: center;
  cursor: var(--cursor);
  color: var(--text-color);
  opacity: var(--opacity);
`,Un=S("input")`
  margin-right: 8px;
  accent-color: #1da1f2;
  cursor: var(--cursor);
`;function Vn({checked:e,defaultChecked:t,disabled:n=!1,onChange:o,children:i,className:r="",style:s={}}){const{theme:a}=L(),d={"--cursor":n?"not-allowed":"pointer","--text-color":a.textColor,"--opacity":n?"0.6":"1",...s};return u(Bn,{className:r,style:d,children:[u(Un,{type:"checkbox",checked:e,defaultChecked:t,disabled:n,onChange:c=>o?.(c.currentTarget.checked),style:{"--cursor":n?"not-allowed":"pointer"}}),i]})}const jn=S("input")`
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
`;function kt({type:e="text",value:t,defaultValue:n,placeholder:o,disabled:i=!1,onChange:r,onBlur:s,onFocus:a,className:d="",style:c={}}){const{theme:f}=L(),_={"--input-border":f.inputBorder,"--input-bg":f.inputBackground,"--input-text":f.textColor,...c};return u(jn,{type:e,value:t,defaultValue:n,placeholder:o,disabled:i,className:d,style:_,onChange:l=>r?.(l.currentTarget.value),onBlur:s,onFocus:a})}function Rn({value:e,options:t,onChange:n,placeholder:o,className:i,style:r}){const{theme:s}=L(),a={padding:"6px 8px",borderRadius:"4px",border:`1px solid ${s.borderColor}`,backgroundColor:s.backgroundColor,color:s.textColor,fontSize:"14px",cursor:"pointer",outline:"none",...r};return u("select",{value:e,onChange:c=>{const f=c.target;n(f.value)},className:i,style:a,children:[o&&u("option",{value:"",disabled:!0,children:o}),t.map(c=>u("option",{value:c.value,children:c.label},c.value))]})}const On=S("div")`
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 12px;
  padding: 0;
  margin-bottom: 16px;
  transition: all 0.2s ease;

  &:last-child {
    margin-bottom: 0;
  }
`,Fn=S("div")`
  padding: 16px 20px;
  border-bottom: 1px solid var(--card-border);
  background: var(--card-header-bg);
  border-radius: 12px 12px 0 0;
`,Wn=S("h3")`
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--card-title-color);
  display: flex;
  align-items: center;
  gap: 8px;
`,Gn=S("div")`
  padding: 20px;
`;function Ft({title:e,children:t,className:n="",style:o={}}){const{theme:i,isDark:r}=L(),s={"--card-bg":i.panelBackground,"--card-border":i.borderColor,"--card-header-bg":r?"rgba(255, 255, 255, 0.02)":"rgba(0, 0, 0, 0.01)","--card-title-color":i.textColor,...o};return u(On,{className:n,style:s,children:[e&&u(Fn,{children:u(Wn,{children:e})}),u(Gn,{children:t})]})}function Yn({placement:e,alertDuration:t,onPlacementChange:n,onAlertDurationChange:o}){const{theme:i}=L(),{t:r}=M(),s=[{value:"top",label:r("common.messagePlacement.top")},{value:"bottom",label:r("common.messagePlacement.bottom")},{value:"top-left",label:r("common.messagePlacement.topLeft")},{value:"top-right",label:r("common.messagePlacement.topRight")},{value:"bottom-left",label:r("common.messagePlacement.bottomLeft")},{value:"bottom-right",label:r("common.messagePlacement.bottomRight")}],a={marginBottom:"20px"},d={display:"block",marginBottom:"8px",fontWeight:500,fontSize:"14px",color:i.textColor},c={marginTop:"6px",fontSize:"12px",color:i.secondaryTextColor},f={width:"100%",boxSizing:"border-box"};return u(Ft,{title:r("common.generalSettings.title"),children:[u("div",{style:a,children:[u("label",{style:d,children:r("common.messagePlacement.label")}),u(Rn,{value:e,options:s,onChange:_=>n(_),style:f})]}),u("div",{children:[u("label",{style:d,children:r("common.messageAlertDuration.label")}),u(kt,{value:t,onChange:o,placeholder:r("common.messageAlertDuration.placeholder")}),u("div",{style:c,children:r("common.messageAlertDuration.help")})]})]})}const qn={zh:"en",en:"zh"},Kn={zh:"中文",en:"English"};function Jn(){const{locale:e,setLocale:t}=M(),n=qn[e];return u(F,{variant:"secondary",size:"small",onClick:()=>t(n),children:`🌐 ${Kn[n]}`})}const Xn=S("div")`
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
`,Zn=S("div")`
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
`;function Qn({isOpen:e,onClose:t,title:n,headerActions:o,children:i,className:r="",style:s={}}){const{theme:a}=L();if(z(()=>{if(!e)return;const l=p=>{p.key==="Escape"&&t()};return document.addEventListener("keydown",l),()=>document.removeEventListener("keydown",l)},[e,t]),!e)return null;const d={"--modal-bg":a.panelBackground,"--modal-text":a.textColor,...s},c={display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:n||o?"20px":"0"},f={margin:0,color:a.textColor,fontSize:"20px",fontWeight:600},_={background:"none",border:"none",cursor:"pointer",color:a.secondaryTextColor,padding:0,width:"30px",height:"30px",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"4px",transition:"background-color 0.2s ease"};return u(Xn,{onClick:t,children:u(Zn,{className:r,style:d,onClick:l=>l.stopPropagation(),children:[u("div",{style:c,children:[n&&u("h2",{style:f,children:n}),u("div",{style:{display:"flex",alignItems:"center",gap:"12px",flexShrink:0},children:[o,u("button",{style:_,onClick:t,onMouseEnter:l=>{const p=l.currentTarget;p.style.backgroundColor=a.borderColor},onMouseLeave:l=>{const p=l.currentTarget;p.style.backgroundColor="transparent"},children:u("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:u("path",{d:"M6 6l12 12M18 6L6 18"})})})]})]}),u("div",{children:i})]})})}const to=4e3;function eo({onReset:e}){const{t}=M(),[n,o]=$(!1);return z(()=>{if(!n)return;const r=window.setTimeout(()=>o(!1),to);return()=>window.clearTimeout(r)},[n]),u(F,{variant:n?"danger":"secondary",onClick:()=>{if(!n){o(!0);return}o(!1),e()},children:t(n?"common.resetConfirm":"common.resetSettings")})}const no=S("button")`
  position: fixed;
  left: var(--left-position);
  bottom: 20px;
  width: 40px;
  height: 40px;
  background-color: ${e=>e.$bgColor};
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
`,oo=S("svg")`
  width: 20px;
  height: 20px;
  fill: currentColor;
`;function ro({onClick:e,isVisible:t,backgroundColor:n="#1da1f2"}){return u(no,{style:{"--left-position":t?"10px":"-40px"},onClick:e,$bgColor:n,children:u(oo,{viewBox:"0 0 24 24",children:u("path",{d:"M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61 l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41 h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87 C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.82,11.69,4.82,12s0.02,0.64,0.07,0.94l-2.03,1.58 c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54 c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96 c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6 s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"})})})}function io({values:e,onChange:t}){const{theme:n}=L(),{t:o}=M(),i={display:"block",marginBottom:"8px",fontWeight:500,fontSize:"14px",color:n.textColor};return u(Ft,{title:o("settings.position.title"),children:u("div",{style:{display:"flex",flexDirection:"column",gap:"16px"},children:[u("div",{style:{display:"flex",gap:"24px",flexWrap:"wrap"},children:[u("div",{style:{flex:"1",minWidth:"120px"},children:[u("label",{style:i,children:o("settings.position.vertical")}),u("div",{style:{display:"flex",gap:"8px"},children:[u(F,{variant:e.buttonPositionVertical==="top"?"primary":"secondary",size:"small",onClick:()=>t("buttonPositionVertical","top"),children:o("settings.position.top")}),u(F,{variant:e.buttonPositionVertical==="bottom"?"primary":"secondary",size:"small",onClick:()=>t("buttonPositionVertical","bottom"),children:o("settings.position.bottom")})]})]}),u("div",{style:{flex:"1",minWidth:"120px"},children:[u("label",{style:i,children:o("settings.position.verticalValue")}),u(kt,{value:e.buttonPositionVerticalValue,onChange:r=>t("buttonPositionVerticalValue",r),placeholder:"8"})]})]}),u("div",{style:{display:"flex",gap:"24px",flexWrap:"wrap"},children:[u("div",{style:{flex:"1",minWidth:"120px"},children:[u("label",{style:i,children:o("settings.position.horizontal")}),u("div",{style:{display:"flex",gap:"8px"},children:[u(F,{variant:e.buttonPositionHorizontal==="left"?"primary":"secondary",size:"small",onClick:()=>t("buttonPositionHorizontal","left"),children:o("settings.position.left")}),u(F,{variant:e.buttonPositionHorizontal==="right"?"primary":"secondary",size:"small",onClick:()=>t("buttonPositionHorizontal","right"),children:o("settings.position.right")})]})]}),u("div",{style:{flex:"1",minWidth:"120px"},children:[u("label",{style:i,children:o("settings.position.horizontalValue")}),u(kt,{value:e.buttonPositionHorizontalValue,onChange:r=>t("buttonPositionHorizontalValue",r),placeholder:"8"})]})]}),u("div",{style:{fontSize:"12px",color:n.secondaryTextColor},children:o("settings.position.valueHelp")})]})})}function so(e,t){const n=new sn(e,t),o=An(n.loadSettings()),i=Ln(()=>o.value),r=c=>{const f=n.saveSettings(c);o.value=f,window.dispatchEvent(new CustomEvent(ae))};return{get settings(){return i.value},updateSettings:r,resetSettings:()=>{const c=n.resetSettings();return o.value=c,window.dispatchEvent(new CustomEvent(ae)),c},getSetting:c=>o.value[c],setSetting:(c,f)=>{r({[c]:f})},signal:o}}const W=so(ft,tn);function Wt(){const[e,t]=$(W.signal.value);return z(()=>{const n=W.signal.subscribe(o=>{t(o)});return()=>n()},[]),{settings:e,setSetting:W.setSetting,updateSettings:W.updateSettings,resetSettings:W.resetSettings,getSetting:W.getSetting}}const lo={common:{ok:"确定",cancel:"取消",close:"关闭",reset:"重置",resetSettings:"重置为默认设置",resetConfirm:"确认重置？",save:"保存",loading:"加载中...",error:"错误",success:"成功",warning:"警告",info:"信息",generalSettings:{title:"通用设置"},messagePlacement:{label:"消息弹窗位置",top:"顶部居中",bottom:"底部居中",topLeft:"左上角",topRight:"右上角",bottomLeft:"左下角",bottomRight:"右下角"},messageAlertDuration:{label:"警告提示时长(ms)",placeholder:"3000",help:"警告/错误提示的停留时长（毫秒）。填 0 或负数则常驻不消失，需手动关闭。成功提示固定 3 秒。"}},button:{download:"下载",settings:"设置"},settings:{position:{title:"按钮位置设置",vertical:"垂直方向",horizontal:"水平方向",top:"上",bottom:"下",left:"左",right:"右",verticalValue:"垂直距离",horizontalValue:"水平距离",valueHelp:"纯数字默认 px，也可输入带单位的值如 1rem、10%"}}},ao={common:{ok:"OK",cancel:"Cancel",close:"Close",reset:"Reset",resetSettings:"Reset to default settings",resetConfirm:"Confirm reset?",save:"Save",loading:"Loading...",error:"Error",success:"Success",warning:"Warning",info:"Info",generalSettings:{title:"General Settings"},messagePlacement:{label:"Message Placement",top:"Top Center",bottom:"Bottom Center",topLeft:"Top Left",topRight:"Top Right",bottomLeft:"Bottom Left",bottomRight:"Bottom Right"},messageAlertDuration:{label:"Alert Duration (ms)",placeholder:"3000",help:"How long warning/error messages stay, in milliseconds. 0 or negative keeps them until dismissed. Success messages always stay 3s."}},button:{download:"Download",settings:"Settings"},settings:{position:{title:"Button Position",vertical:"Vertical",horizontal:"Horizontal",top:"Top",bottom:"Bottom",left:"Left",right:"Right",verticalValue:"Vertical Offset",horizontalValue:"Horizontal Offset",valueHelp:"Pure numbers default to px, also supports values like 1rem, 10%"}}},co={title:"Pixiv Downloader 设置",settings:{image:{title:"图片下载设置",fileName:"图片文件名格式",fileNamePlaceholder:"<%ArtworkId>_p<%PageIndex>_<%AuthorId>",fileNameHelp:"可用变量：<%ArtworkId>、<%PageIndex>、<%AuthorId>、<%AuthorName>、<%ArtworkTitle>、<%Time>",showHoverButton:"显示悬停下载按钮",showHoverButtonHelp:"鼠标悬停在图片上时显示下载按钮"}},ui:{downloadImage:"下载图片",downloadAll:"下载全部",downloading:"下载中",downloadAllTitle:"下载作品的所有图片",downloadComplete:"下载完成 ({count} 张)",downloadFailed:"下载失败 ({count} 张)，点击定位",downloadSuccess:"下载成功",downloadError:"下载失败",fieldMissing:"无法获取 {fields}，文件名可能不完整"}},uo={title:"Pixiv Downloader Settings",settings:{image:{title:"Image Download Settings",fileName:"Image filename format",fileNamePlaceholder:"<%ArtworkId>_p<%PageIndex>_<%AuthorId>",fileNameHelp:"Available variables: <%ArtworkId>, <%PageIndex>, <%AuthorId>, <%AuthorName>, <%ArtworkTitle>, <%Time>",showHoverButton:"Show hover download button",showHoverButtonHelp:"Show download button when hovering over images"}},ui:{downloadImage:"Download Image",downloadAll:"Download All",downloading:"Downloading",downloadAllTitle:"Download all images of this artwork",downloadComplete:"Download complete ({count} images)",downloadFailed:"Download failed ({count} images), click to locate",downloadSuccess:"Download successful",downloadError:"Download failed",fieldMissing:"Cannot resolve {fields}, filename may be incomplete"}};I.addTranslations("zh",lo),I.addTranslations("zh",co),I.addTranslations("en",ao),I.addTranslations("en",uo);function fo({isOpen:e,onClose:t}){const{settings:n,setSetting:o,resetSettings:i}=Wt(),{t:r}=M(),{theme:s}=L(),[a,d]=$(0),c={marginBottom:"20px"},f={display:"block",marginBottom:"8px",fontWeight:500,fontSize:"14px",color:s.textColor},_={marginTop:"6px",fontSize:"12px",color:s.secondaryTextColor,paddingLeft:"24px"};return u(Qn,{isOpen:e,onClose:t,title:r("title"),headerActions:u(Jn,{}),children:u("div",{children:[u(Yn,{placement:n.messagePlacement,alertDuration:n.messageAlertDuration,onPlacementChange:l=>o("messagePlacement",l),onAlertDurationChange:l=>o("messageAlertDuration",l)}),u(Ft,{title:r("settings.image.title"),children:[u("div",{style:c,children:[u("label",{style:f,children:r("settings.image.fileName")}),u(kt,{value:n.fileName,onChange:l=>o("fileName",l),placeholder:r("settings.image.fileNamePlaceholder")}),u("div",{style:{marginTop:"6px",fontSize:"12px",color:s.secondaryTextColor},children:r("settings.image.fileNameHelp")})]}),u("div",{children:[u(Vn,{checked:n.showHoverButton,onChange:l=>o("showHoverButton",l),children:r("settings.image.showHoverButton")}),u("div",{style:_,children:r("settings.image.showHoverButtonHelp")})]})]}),u(io,{values:{buttonPositionVertical:n.buttonPositionVertical,buttonPositionHorizontal:n.buttonPositionHorizontal,buttonPositionVerticalValue:n.buttonPositionVerticalValue,buttonPositionHorizontalValue:n.buttonPositionHorizontalValue},onChange:(l,p)=>{o(l,p)}}),u("div",{style:{display:"flex",justifyContent:"flex-end"},children:u(eo,{onReset:()=>{i(),d(l=>l+1)}})})]},a)})}async function Be(){try{const e=window.location.pathname.match(/\/artworks\/(\d+)/)?.[1];if(!e)return null;const n=await(await fetch(`https://www.pixiv.net/ajax/illust/${e}`)).json();if(n.error)throw new Error("Failed to fetch artwork info");const o=n.body;return{artworkId:o.illustId,authorId:o.userId,authorName:o.userName,artworkTitle:o.illustTitle,pageCount:o.pageCount||1,currentPage:1}}catch{return null}}async function Ue(e){const n=await(await fetch(`https://www.pixiv.net/ajax/illust/${e}/pages`)).json();if(n.error)throw new Error("Failed to fetch artwork pages");return n.body.map(o=>o.urls.original)}async function po(e,t){try{const n=e.closest('a[href*="i.pximg.net/img-original"]');if(n?.href){const s=n.href,a=s.split(".").pop()||"png",d=s.match(/_p(\d+)\./),c=d?parseInt(d[1]||"0",10):0;return{originalUrl:s,previewUrl:e.src,extension:a,pageIndex:c}}const o=await Ue(t),i=e.src.match(/_p(\d+)_/),r=i?parseInt(i[1]||"0",10):0;if(o[r]){const s=o[r],a=s.split(".").pop()||"png";return{originalUrl:s,previewUrl:e.src,extension:a,pageIndex:r}}return null}catch{return null}}async function _o(e){try{return(await Ue(e.artworkId)).map((n,o)=>({originalUrl:n,previewUrl:n.replace("img-original","img-master").replace(/\.(png|jpg|gif)$/,"_master1200.jpg"),extension:n.split(".").pop()||"png",pageIndex:o}))}catch{return[]}}function ho(e,t,n){const o={ArtworkId:t.artworkId,PageIndex:String(n),AuthorId:t.authorId,AuthorName:t.authorName,ArtworkTitle:t.artworkTitle,Time:String(Date.now())};let i=e;for(const[r,s]of Object.entries(o))i=i.replace(new RegExp(`<%${r}>`,"g"),s||"");return i=i.replace(/[<>:"/\\|?*]/g,"_"),i}function Ve(e){const n=[["ArtworkId",e.artworkId],["AuthorId",e.authorId]].filter(([,o])=>!o).map(([o])=>o);return n.length>0,n}async function je(e,t,n,o=!0,i=!1){try{if(!i){const s=Ve(t);s.length>0&&A.warning(I.t("ui.fieldMissing",{fields:s.join(", ")}))}const r=ho(n.fileName,t,e.pageIndex);await ln(e.originalUrl,`${r}.${e.extension}`,{headers:{Referer:"https://www.pixiv.net/"}}),o&&A.success(I.t("ui.downloadSuccess"))}catch(r){throw A.error(I.t("ui.downloadError")),r}}async function go(e,t,n,o){const i=e.length,r={success:0,failed:[]},s=Ve(t);s.length>0&&A.warning(I.t("ui.fieldMissing",{fields:s.join(", ")})),X.add();try{for(let a=0;a<i;a++){const d=e[a];if(d){o&&o(a+1,i);try{await je(d,t,n,!1,!0),r.success++}catch(c){r.failed.push({pageIndex:d.pageIndex,error:c})}a<i-1&&await new Promise(c=>setTimeout(c,500))}}}finally{X.remove()}return r}const mo=un`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`,vo=S("svg")`
  width: 20px;
  height: 20px;
  fill: white;
`,yo=S("svg")`
  width: 18px;
  height: 18px;
  animation: ${mo} 1s linear infinite;
  fill: none;
  stroke: white;
  stroke-width: 2;
`,Re=()=>u(vo,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",children:u("path",{d:"M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"})}),bo=()=>u(yo,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",children:[u("circle",{cx:"12",cy:"12",r:"10","stroke-opacity":"0.25"}),u("path",{d:"M12 2 A10 10 0 0 1 22 12","stroke-linecap":"round"})]}),wo=S("button")`
  position: fixed;
  left: var(--left-position);
  bottom: 68px;
  height: 40px;
  padding: 0 16px;
  background-color: #0096fa;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  cursor: pointer;
  z-index: 10000;
  color: white;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
  transition:
    left 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94),
    opacity 0.2s ease,
    transform 0.2s ease;
  opacity: 0.9;
  border: none;

  &:hover:not(:disabled) {
    opacity: 1;
    transform: scale(1.02);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  svg {
    width: 16px;
    height: 16px;
    fill: currentColor;
  }
`;function xo({artworkInfo:e,isVisible:t,onDownloadingChange:n}){const[o,i]=$(!1),[r,s]=$({current:0,total:0}),{settings:a}=Wt(),{t:d}=M(),c=async l=>{if(l.preventDefault(),l.stopPropagation(),!o){i(!0),n?.(!0),s({current:0,total:0});try{const p=await _o(e);if(p.length===0)return;const h=await go(p,e,a,(w,x)=>{s({current:w,total:x})});if(h.failed.length>0){const w=h.failed[0];A.error(d("ui.downloadFailed",{count:h.failed.length}),void 0,void 0,()=>{document.querySelector(`img[src*="i.pximg.net/img-master"][src*="_p${w?.pageIndex}"]`)?.scrollIntoView({behavior:"smooth",block:"center"})})}else A.success(d("ui.downloadComplete",{count:p.length}))}finally{i(!1),n?.(!1),s({current:0,total:0})}}},f=o?`${d("ui.downloading")} ${r.current}/${r.total}`:`${d("ui.downloadAll")} (${e.pageCount})`;return u(wo,{style:{"--left-position":t?"10px":"-200px"},onClick:c,disabled:o,title:d("ui.downloadAllTitle"),children:[u(Re,{}),u("span",{children:f})]})}function So(){const[e,t]=$(!1),[n,o]=$(!1),[i,r]=$(!1),[s,a]=$(null),d=_t(null);z(()=>{const f=l=>{d.current===null&&(d.current=requestAnimationFrame(()=>{d.current=null;const p=l.clientX<100&&l.clientY>window.innerHeight*(2/3);o(p)}))},_=()=>t(!0);return document.addEventListener("mousemove",f),window.addEventListener(Ht,_),()=>{document.removeEventListener("mousemove",f),window.removeEventListener(Ht,_),d.current!==null&&cancelAnimationFrame(d.current)}},[]),z(()=>{Be().then(a)},[]);const c=n||e||i;return u(q,{children:[s&&u(xo,{artworkInfo:s,isVisible:c,onDownloadingChange:r}),u(ro,{onClick:()=>t(!0),isVisible:c,backgroundColor:"#0096fa"}),u(fo,{isOpen:e,onClose:()=>t(!1)})]})}const ko=S("button")`
  position: absolute;
  z-index: 10000;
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

  &:hover:not(:disabled) {
    opacity: 1;
    transform: scale(1.05);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;function Co({targetImage:e}){const{settings:t}=Wt(),[n,o]=$(!1),{t:i}=M();if(!t.showHoverButton)return null;const r=async a=>{if(a.preventDefault(),a.stopPropagation(),!n){o(!0);try{const d=await Be();if(!d){A.error(i("ui.downloadError"));return}const c=await po(e,d.artworkId);if(!c){A.error(i("ui.downloadError"));return}await je(c,d,t)}catch{A.error(i("ui.downloadError"))}finally{o(!1)}}},s={};return t.buttonPositionVertical==="top"?s.top=gt(t.buttonPositionVerticalValue):s.bottom=gt(t.buttonPositionVerticalValue),t.buttonPositionHorizontal==="left"?s.left=gt(t.buttonPositionHorizontalValue):s.right=gt(t.buttonPositionHorizontalValue),u(ko,{onClick:r,disabled:n,title:"下载图片",style:s,children:n?u(bo,{}):u(Re,{})})}function Io(e){const t=e.closest('a[href*="i.pximg.net/img-original"]');if(t?.parentElement)return t.parentElement;let n=e.parentElement,o=0;for(;n&&o<5;){if(n.tagName==="DIV"&&n.style.position!=="static")return n;n=n.parentElement,o++}return e.parentElement}function $o(e){window.getComputedStyle(e).position==="static"&&(e.style.position="relative")}GM_registerMenuCommand("⚙️ Settings / 设置",()=>{window.dispatchEvent(new CustomEvent(Ht))});const Eo='img[src*="i.pximg.net/img-master"]',Oe=new WeakSet,To=()=>JSON.parse(localStorage.getItem(ft)||"{}"),Po=(e,t)=>{const n=document.createElement("div");n.style.display="none",e.appendChild(n),zt(u(Co,{targetImage:t}),n);let o=!1,i=null;document.addEventListener("mousemove",r=>{i===null&&(i=requestAnimationFrame(()=>{i=null;const s=e.getBoundingClientRect(),a=r.clientX>=s.left&&r.clientX<=s.right&&r.clientY>=s.top&&r.clientY<=s.bottom;if(a&&!o){const d=To().showHoverButton!==!1;n.style.display=d?"block":"none"}else!a&&o&&(n.style.display="none");o=a}))})};function Fe(e){if(Oe.has(e))return;const t=Io(e);t&&($o(t),Po(t,e),Oe.add(e))}const Ao=e=>{e instanceof HTMLImageElement&&e.src.includes("i.pximg.net/img-master")?Fe(e):(e instanceof Element||e instanceof Document||e instanceof DocumentFragment)&&e.querySelectorAll(Eo).forEach(t=>Fe(t))};function Lo(){const e=new Set;let t=null;const n=r=>{e.add(r),t===null&&(t=requestAnimationFrame(()=>{t=null,e.forEach(s=>{Ao(s)}),e.clear()}))};n(document);const o=new MutationObserver(r=>{r.forEach(s=>{s.addedNodes.forEach(a=>{n(a)})})});o.observe(document.body,{childList:!0,subtree:!0,attributes:!1,characterData:!1});const i=()=>{o.disconnect(),t!==null&&(cancelAnimationFrame(t),t=null),e.clear()};window.addEventListener("beforeunload",i)}function We(){const e=document.createElement("div");e.id="pixiv-enhanced-app",document.body.appendChild(e),zt(u(So,{}),e),Lo()}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",We):We()})();
