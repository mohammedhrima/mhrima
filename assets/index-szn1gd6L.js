import{r as et,a as Zx,g as Kx,R as ba,L as $t,u as Qx,N as qr,b as ql,c as Zc,B as Jx,d as $x,e as rn}from"./vendor-O_MQqs-M.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();var n0={exports:{}},Kc={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var eS=Symbol.for("react.transitional.element"),tS=Symbol.for("react.fragment");function i0(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var a in e)a!=="key"&&(n[a]=e[a])}else n=e;return e=n.ref,{$$typeof:eS,type:t,key:i,ref:e!==void 0?e:null,props:n}}Kc.Fragment=tS;Kc.jsx=i0;Kc.jsxs=i0;n0.exports=Kc;var v=n0.exports,a0={exports:{}},Qc={},s0={exports:{}},r0={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(L,I){var j=L.length;L.push(I);e:for(;0<j;){var G=j-1>>>1,K=L[G];if(0<a(K,I))L[G]=I,L[j]=K,j=G;else break e}}function n(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var I=L[0],j=L.pop();if(j!==I){L[0]=j;e:for(var G=0,K=L.length,ne=K>>>1;G<ne;){var xe=2*(G+1)-1,De=L[xe],Z=xe+1,he=L[Z];if(0>a(De,j))Z<K&&0>a(he,De)?(L[G]=he,L[Z]=j,G=Z):(L[G]=De,L[xe]=j,G=xe);else if(Z<K&&0>a(he,j))L[G]=he,L[Z]=j,G=Z;else break e}}return I}function a(L,I){var j=L.sortIndex-I.sortIndex;return j!==0?j:L.id-I.id}if(t.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var r=Date,o=r.now();t.unstable_now=function(){return r.now()-o}}var l=[],c=[],d=1,p=null,f=3,h=!1,x=!1,T=!1,_=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;function S(L){for(var I=n(c);I!==null;){if(I.callback===null)i(c);else if(I.startTime<=L)i(c),I.sortIndex=I.expirationTime,e(l,I);else break;I=n(c)}}function y(L){if(T=!1,S(L),!x)if(n(l)!==null)x=!0,N();else{var I=n(c);I!==null&&k(y,I.startTime-L)}}var A=!1,R=-1,g=5,E=-1;function F(){return!(t.unstable_now()-E<g)}function C(){if(A){var L=t.unstable_now();E=L;var I=!0;try{e:{x=!1,T&&(T=!1,u(R),R=-1),h=!0;var j=f;try{t:{for(S(L),p=n(l);p!==null&&!(p.expirationTime>L&&F());){var G=p.callback;if(typeof G=="function"){p.callback=null,f=p.priorityLevel;var K=G(p.expirationTime<=L);if(L=t.unstable_now(),typeof K=="function"){p.callback=K,S(L),I=!0;break t}p===n(l)&&i(l),S(L)}else i(l);p=n(l)}if(p!==null)I=!0;else{var ne=n(c);ne!==null&&k(y,ne.startTime-L),I=!1}}break e}finally{p=null,f=j,h=!1}I=void 0}}finally{I?P():A=!1}}}var P;if(typeof m=="function")P=function(){m(C)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,Y=V.port2;V.port1.onmessage=C,P=function(){Y.postMessage(null)}}else P=function(){_(C,0)};function N(){A||(A=!0,P())}function k(L,I){R=_(function(){L(t.unstable_now())},I)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(L){L.callback=null},t.unstable_continueExecution=function(){x||h||(x=!0,N())},t.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):g=0<L?Math.floor(1e3/L):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(L){switch(f){case 1:case 2:case 3:var I=3;break;default:I=f}var j=f;f=I;try{return L()}finally{f=j}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(L,I){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var j=f;f=L;try{return I()}finally{f=j}},t.unstable_scheduleCallback=function(L,I,j){var G=t.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?G+j:G):j=G,L){case 1:var K=-1;break;case 2:K=250;break;case 5:K=1073741823;break;case 4:K=1e4;break;default:K=5e3}return K=j+K,L={id:d++,callback:I,priorityLevel:L,startTime:j,expirationTime:K,sortIndex:-1},j>G?(L.sortIndex=j,e(c,L),n(l)===null&&L===n(c)&&(T?(u(R),R=-1):T=!0,k(y,j-G))):(L.sortIndex=K,e(l,L),x||h||(x=!0,N())),L},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(L){var I=f;return function(){var j=f;f=I;try{return L.apply(this,arguments)}finally{f=j}}}})(r0);s0.exports=r0;var nS=s0.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bt=nS,o0=et,iS=Zx;function te(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}var aS=Symbol.for("react.element"),ol=Symbol.for("react.transitional.element"),jr=Symbol.for("react.portal"),ks=Symbol.for("react.fragment"),c0=Symbol.for("react.strict_mode"),Df=Symbol.for("react.profiler"),sS=Symbol.for("react.provider"),u0=Symbol.for("react.consumer"),Bi=Symbol.for("react.context"),dh=Symbol.for("react.forward_ref"),Nf=Symbol.for("react.suspense"),Uf=Symbol.for("react.suspense_list"),hh=Symbol.for("react.memo"),ua=Symbol.for("react.lazy"),f0=Symbol.for("react.offscreen"),rS=Symbol.for("react.memo_cache_sentinel"),Pp=Symbol.iterator;function Ur(t){return t===null||typeof t!="object"?null:(t=Pp&&t[Pp]||t["@@iterator"],typeof t=="function"?t:null)}var oS=Symbol.for("react.client.reference");function Lf(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===oS?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ks:return"Fragment";case jr:return"Portal";case Df:return"Profiler";case c0:return"StrictMode";case Nf:return"Suspense";case Uf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Bi:return(t.displayName||"Context")+".Provider";case u0:return(t._context.displayName||"Context")+".Consumer";case dh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case hh:return e=t.displayName||null,e!==null?e:Lf(t.type)||"Memo";case ua:e=t._payload,t=t._init;try{return Lf(t(e))}catch{}}return null}var Ie=o0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,mt=Object.assign,vu,Op;function Yr(t){if(vu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);vu=e&&e[1]||"",Op=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+vu+t+Op}var xu=!1;function Su(t,e){if(!t||xu)return"";xu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(e){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(h){var f=h}Reflect.construct(t,[],p)}else{try{p.call()}catch(h){f=h}t.call(p.prototype)}}else{try{throw Error()}catch(h){f=h}(p=t())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(h){if(h&&f&&typeof h.stack=="string")return[h.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===c.length)for(i=l.length-1,a=c.length-1;1<=i&&0<=a&&l[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==c[a]){var d=`
`+l[i].replace(" at new "," at ");return t.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",t.displayName)),d}while(1<=i&&0<=a);break}}}finally{xu=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Yr(n):""}function lS(t){switch(t.tag){case 26:case 27:case 5:return Yr(t.type);case 16:return Yr("Lazy");case 13:return Yr("Suspense");case 19:return Yr("SuspenseList");case 0:case 15:return t=Su(t.type,!1),t;case 11:return t=Su(t.type.render,!1),t;case 1:return t=Su(t.type,!0),t;default:return""}}function Ip(t){try{var e="";do e+=lS(t),t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function br(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function d0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Fp(t){if(br(t)!==t)throw Error(te(188))}function cS(t){var e=t.alternate;if(!e){if(e=br(t),e===null)throw Error(te(188));return e!==t?null:t}for(var n=t,i=e;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return Fp(a),t;if(s===i)return Fp(a),e;s=s.sibling}throw Error(te(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r)throw Error(te(189))}}if(n.alternate!==i)throw Error(te(190))}if(n.tag!==3)throw Error(te(188));return n.stateNode.current===n?t:e}function h0(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=h0(t),e!==null)return e;t=t.sibling}return null}var Zr=Array.isArray,pt=iS.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ts={pending:!1,data:null,method:null,action:null},Pf=[],Vs=-1;function bi(t){return{current:t}}function Yt(t){0>Vs||(t.current=Pf[Vs],Pf[Vs]=null,Vs--)}function vt(t,e){Vs++,Pf[Vs]=t.current,t.current=e}var gi=bi(null),xo=bi(null),Ea=bi(null),dc=bi(null);function hc(t,e){switch(vt(Ea,e),vt(xo,t),vt(gi,null),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)&&(e=e.namespaceURI)?Bm(e):0;break;default:if(t=t===8?e.parentNode:e,e=t.tagName,t=t.namespaceURI)t=Bm(t),e=Tv(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Yt(gi),vt(gi,e)}function ur(){Yt(gi),Yt(xo),Yt(Ea)}function Of(t){t.memoizedState!==null&&vt(dc,t);var e=gi.current,n=Tv(e,t.type);e!==n&&(vt(xo,t),vt(gi,n))}function pc(t){xo.current===t&&(Yt(gi),Yt(xo)),dc.current===t&&(Yt(dc),Do._currentValue=ts)}var If=Object.prototype.hasOwnProperty,ph=Bt.unstable_scheduleCallback,yu=Bt.unstable_cancelCallback,uS=Bt.unstable_shouldYield,fS=Bt.unstable_requestPaint,_i=Bt.unstable_now,dS=Bt.unstable_getCurrentPriorityLevel,p0=Bt.unstable_ImmediatePriority,m0=Bt.unstable_UserBlockingPriority,mc=Bt.unstable_NormalPriority,hS=Bt.unstable_LowPriority,g0=Bt.unstable_IdlePriority,pS=Bt.log,mS=Bt.unstable_setDisableYieldValue,Go=null,Cn=null;function gS(t){if(Cn&&typeof Cn.onCommitFiberRoot=="function")try{Cn.onCommitFiberRoot(Go,t,void 0,(t.current.flags&128)===128)}catch{}}function xa(t){if(typeof pS=="function"&&mS(t),Cn&&typeof Cn.setStrictMode=="function")try{Cn.setStrictMode(Go,t)}catch{}}var Dn=Math.clz32?Math.clz32:xS,_S=Math.log,vS=Math.LN2;function xS(t){return t>>>=0,t===0?32:31-(_S(t)/vS|0)|0}var ll=128,cl=4194304;function Ka(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194176;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Jc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,a=t.suspendedLanes,s=t.pingedLanes,r=t.warmLanes;t=t.finishedLanes!==0;var o=n&134217727;return o!==0?(n=o&~a,n!==0?i=Ka(n):(s&=o,s!==0?i=Ka(s):t||(r=o&~r,r!==0&&(i=Ka(r))))):(o=n&~a,o!==0?i=Ka(o):s!==0?i=Ka(s):t||(r=n&~r,r!==0&&(i=Ka(r)))),i===0?0:e!==0&&e!==i&&!(e&a)&&(a=i&-i,r=e&-e,a>=r||a===32&&(r&4194176)!==0)?e:i}function ko(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function SS(t,e){switch(t){case 1:case 2:case 4:case 8:return e+250;case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _0(){var t=ll;return ll<<=1,!(ll&4194176)&&(ll=128),t}function v0(){var t=cl;return cl<<=1,!(cl&62914560)&&(cl=4194304),t}function Mu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Vo(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function yS(t,e,n,i,a,s){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,c=t.hiddenUpdates;for(n=r&~n;0<n;){var d=31-Dn(n),p=1<<d;o[d]=0,l[d]=-1;var f=c[d];if(f!==null)for(c[d]=null,d=0;d<f.length;d++){var h=f[d];h!==null&&(h.lane&=-536870913)}n&=~p}i!==0&&x0(t,i,0),s!==0&&a===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function x0(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var i=31-Dn(e);t.entangledLanes|=e,t.entanglements[i]=t.entanglements[i]|1073741824|n&4194218}function S0(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Dn(n),a=1<<i;a&e|t[i]&e&&(t[i]|=e),n&=~a}}function y0(t){return t&=-t,2<t?8<t?t&134217727?32:268435456:8:2}function M0(){var t=pt.p;return t!==0?t:(t=window.event,t===void 0?32:Ov(t.type))}function MS(t,e){var n=pt.p;try{return pt.p=t,e()}finally{pt.p=n}}var za=Math.random().toString(36).slice(2),cn="__reactFiber$"+za,Sn="__reactProps$"+za,Er="__reactContainer$"+za,Ff="__reactEvents$"+za,bS="__reactListeners$"+za,ES="__reactHandles$"+za,Bp="__reactResources$"+za,So="__reactMarker$"+za;function mh(t){delete t[cn],delete t[Sn],delete t[Ff],delete t[bS],delete t[ES]}function $a(t){var e=t[cn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Er]||n[cn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Hm(t);t!==null;){if(n=t[cn])return n;t=Hm(t)}return e}t=n,n=t.parentNode}return null}function Tr(t){if(t=t[cn]||t[Er]){var e=t.tag;if(e===5||e===6||e===13||e===26||e===27||e===3)return t}return null}function Kr(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(te(33))}function er(t){var e=t[Bp];return e||(e=t[Bp]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function qt(t){t[So]=!0}var b0=new Set,E0={};function gs(t,e){fr(t,e),fr(t+"Capture",e)}function fr(t,e){for(E0[t]=e,t=0;t<e.length;t++)b0.add(e[t])}var Yi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),TS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),zp={},Hp={};function AS(t){return If.call(Hp,t)?!0:If.call(zp,t)?!1:TS.test(t)?Hp[t]=!0:(zp[t]=!0,!1)}function jl(t,e,n){if(AS(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var i=e.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function ul(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Ai(t,e,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+i)}}function Gn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function T0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function RS(t){var e=T0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var a=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return a.call(this)},set:function(r){i=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(r){i=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function gc(t){t._valueTracker||(t._valueTracker=RS(t))}function A0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=T0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function _c(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var wS=/[\n"\\]/g;function Xn(t){return t.replace(wS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Bf(t,e,n,i,a,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Gn(e)):t.value!==""+Gn(e)&&(t.value=""+Gn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?zf(t,r,Gn(e)):n!=null?zf(t,r,Gn(n)):i!=null&&t.removeAttribute("value"),a==null&&s!=null&&(t.defaultChecked=!!s),a!=null&&(t.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+Gn(o):t.removeAttribute("name")}function R0(t,e,n,i,a,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||e!=null))return;n=n!=null?""+Gn(n):"",e=e!=null?""+Gn(e):n,o||e===t.value||(t.value=e),t.defaultValue=e}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,t.checked=o?t.checked:!!i,t.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r)}function zf(t,e,n){e==="number"&&_c(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function tr(t,e,n,i){if(t=t.options,e){e={};for(var a=0;a<n.length;a++)e["$"+n[a]]=!0;for(n=0;n<t.length;n++)a=e.hasOwnProperty("$"+t[n].value),t[n].selected!==a&&(t[n].selected=a),a&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Gn(n),e=null,a=0;a<t.length;a++){if(t[a].value===n){t[a].selected=!0,i&&(t[a].defaultSelected=!0);return}e!==null||t[a].disabled||(e=t[a])}e!==null&&(e.selected=!0)}}function w0(t,e,n){if(e!=null&&(e=""+Gn(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Gn(n):""}function C0(t,e,n,i){if(e==null){if(i!=null){if(n!=null)throw Error(te(92));if(Zr(i)){if(1<i.length)throw Error(te(93));i=i[0]}n=i}n==null&&(n=""),e=n}n=Gn(e),t.defaultValue=n,i=t.textContent,i===n&&i!==""&&i!==null&&(t.value=i)}function dr(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var CS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gp(t,e,n){var i=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":i?t.setProperty(e,n):typeof n!="number"||n===0||CS.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function D0(t,e,n){if(e!=null&&typeof e!="object")throw Error(te(62));if(t=t.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||e!=null&&e.hasOwnProperty(i)||(i.indexOf("--")===0?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="");for(var a in e)i=e[a],e.hasOwnProperty(a)&&n[a]!==i&&Gp(t,a,i)}else for(var s in e)e.hasOwnProperty(s)&&Gp(t,s,e[s])}function gh(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var DS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),NS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Yl(t){return NS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}var Hf=null;function _h(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ws=null,nr=null;function kp(t){var e=Tr(t);if(e&&(t=e.stateNode)){var n=t[Sn]||null;e:switch(t=e.stateNode,e.type){case"input":if(Bf(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Xn(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var a=i[Sn]||null;if(!a)throw Error(te(90));Bf(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(e=0;e<n.length;e++)i=n[e],i.form===t.form&&A0(i)}break e;case"textarea":w0(t,n.value,n.defaultValue);break e;case"select":e=n.value,e!=null&&tr(t,!!n.multiple,e,!1)}}}var bu=!1;function N0(t,e,n){if(bu)return t(e,n);bu=!0;try{var i=t(e);return i}finally{if(bu=!1,(Ws!==null||nr!==null)&&(lu(),Ws&&(e=Ws,t=nr,nr=Ws=null,kp(e),t)))for(e=0;e<t.length;e++)kp(t[e])}}function yo(t,e){var n=t.stateNode;if(n===null)return null;var i=n[Sn]||null;if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(te(231,e,typeof n));return n}var Gf=!1;if(Yi)try{var Lr={};Object.defineProperty(Lr,"passive",{get:function(){Gf=!0}}),window.addEventListener("test",Lr,Lr),window.removeEventListener("test",Lr,Lr)}catch{Gf=!1}var Sa=null,vh=null,Zl=null;function U0(){if(Zl)return Zl;var t,e=vh,n=e.length,i,a="value"in Sa?Sa.value:Sa.textContent,s=a.length;for(t=0;t<n&&e[t]===a[t];t++);var r=n-t;for(i=1;i<=r&&e[n-i]===a[s-i];i++);return Zl=a.slice(t,1<i?1-i:void 0)}function Kl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function fl(){return!0}function Vp(){return!1}function yn(t){function e(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?fl:Vp,this.isPropagationStopped=Vp,this}return mt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=fl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=fl)},persist:function(){},isPersistent:fl}),e}var _s={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$c=yn(_s),Wo=mt({},_s,{view:0,detail:0}),US=yn(Wo),Eu,Tu,Pr,eu=mt({},Wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Pr&&(Pr&&t.type==="mousemove"?(Eu=t.screenX-Pr.screenX,Tu=t.screenY-Pr.screenY):Tu=Eu=0,Pr=t),Eu)},movementY:function(t){return"movementY"in t?t.movementY:Tu}}),Wp=yn(eu),LS=mt({},eu,{dataTransfer:0}),PS=yn(LS),OS=mt({},Wo,{relatedTarget:0}),Au=yn(OS),IS=mt({},_s,{animationName:0,elapsedTime:0,pseudoElement:0}),FS=yn(IS),BS=mt({},_s,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),zS=yn(BS),HS=mt({},_s,{data:0}),Xp=yn(HS),GS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},VS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function WS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=VS[t])?!!e[t]:!1}function xh(){return WS}var XS=mt({},Wo,{key:function(t){if(t.key){var e=GS[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Kl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?kS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xh,charCode:function(t){return t.type==="keypress"?Kl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Kl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),qS=yn(XS),jS=mt({},eu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qp=yn(jS),YS=mt({},Wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xh}),ZS=yn(YS),KS=mt({},_s,{propertyName:0,elapsedTime:0,pseudoElement:0}),QS=yn(KS),JS=mt({},eu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),$S=yn(JS),ey=mt({},_s,{newState:0,oldState:0}),ty=yn(ey),ny=[9,13,27,32],Sh=Yi&&"CompositionEvent"in window,no=null;Yi&&"documentMode"in document&&(no=document.documentMode);var iy=Yi&&"TextEvent"in window&&!no,L0=Yi&&(!Sh||no&&8<no&&11>=no),jp=" ",Yp=!1;function P0(t,e){switch(t){case"keyup":return ny.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function O0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Xs=!1;function ay(t,e){switch(t){case"compositionend":return O0(e);case"keypress":return e.which!==32?null:(Yp=!0,jp);case"textInput":return t=e.data,t===jp&&Yp?null:t;default:return null}}function sy(t,e){if(Xs)return t==="compositionend"||!Sh&&P0(t,e)?(t=U0(),Zl=vh=Sa=null,Xs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return L0&&e.locale!=="ko"?null:e.data;default:return null}}var ry={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ry[t.type]:e==="textarea"}function I0(t,e,n,i){Ws?nr?nr.push(i):nr=[i]:Ws=i,e=Lc(e,"onChange"),0<e.length&&(n=new $c("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var io=null,Mo=null;function oy(t){Mv(t,0)}function tu(t){var e=Kr(t);if(A0(e))return t}function Kp(t,e){if(t==="change")return e}var F0=!1;if(Yi){var Ru;if(Yi){var wu="oninput"in document;if(!wu){var Qp=document.createElement("div");Qp.setAttribute("oninput","return;"),wu=typeof Qp.oninput=="function"}Ru=wu}else Ru=!1;F0=Ru&&(!document.documentMode||9<document.documentMode)}function Jp(){io&&(io.detachEvent("onpropertychange",B0),Mo=io=null)}function B0(t){if(t.propertyName==="value"&&tu(Mo)){var e=[];I0(e,Mo,t,_h(t)),N0(oy,e)}}function ly(t,e,n){t==="focusin"?(Jp(),io=e,Mo=n,io.attachEvent("onpropertychange",B0)):t==="focusout"&&Jp()}function cy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return tu(Mo)}function uy(t,e){if(t==="click")return tu(e)}function fy(t,e){if(t==="input"||t==="change")return tu(e)}function dy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Un=typeof Object.is=="function"?Object.is:dy;function bo(t,e){if(Un(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!If.call(e,a)||!Un(t[a],e[a]))return!1}return!0}function $p(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function em(t,e){var n=$p(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$p(n)}}function z0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?z0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function H0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=_c(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=_c(t.document)}return e}function yh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function hy(t,e){var n=H0(e);e=t.focusedElem;var i=t.selectionRange;if(n!==e&&e&&e.ownerDocument&&z0(e.ownerDocument.documentElement,e)){if(i!==null&&yh(e)){if(t=i.start,n=i.end,n===void 0&&(n=t),"selectionStart"in e)e.selectionStart=t,e.selectionEnd=Math.min(n,e.value.length);else if(n=(t=e.ownerDocument||document)&&t.defaultView||window,n.getSelection){n=n.getSelection();var a=e.textContent.length,s=Math.min(i.start,a);i=i.end===void 0?s:Math.min(i.end,a),!n.extend&&s>i&&(a=i,i=s,s=a),a=em(e,s);var r=em(e,i);a&&r&&(n.rangeCount!==1||n.anchorNode!==a.node||n.anchorOffset!==a.offset||n.focusNode!==r.node||n.focusOffset!==r.offset)&&(t=t.createRange(),t.setStart(a.node,a.offset),n.removeAllRanges(),s>i?(n.addRange(t),n.extend(r.node,r.offset)):(t.setEnd(r.node,r.offset),n.addRange(t)))}}for(t=[],n=e;n=n.parentNode;)n.nodeType===1&&t.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof e.focus=="function"&&e.focus(),e=0;e<t.length;e++)n=t[e],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var py=Yi&&"documentMode"in document&&11>=document.documentMode,qs=null,kf=null,ao=null,Vf=!1;function tm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Vf||qs==null||qs!==_c(i)||(i=qs,"selectionStart"in i&&yh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ao&&bo(ao,i)||(ao=i,i=Lc(kf,"onSelect"),0<i.length&&(e=new $c("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=qs)))}function Xa(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var js={animationend:Xa("Animation","AnimationEnd"),animationiteration:Xa("Animation","AnimationIteration"),animationstart:Xa("Animation","AnimationStart"),transitionrun:Xa("Transition","TransitionRun"),transitionstart:Xa("Transition","TransitionStart"),transitioncancel:Xa("Transition","TransitionCancel"),transitionend:Xa("Transition","TransitionEnd")},Cu={},G0={};Yi&&(G0=document.createElement("div").style,"AnimationEvent"in window||(delete js.animationend.animation,delete js.animationiteration.animation,delete js.animationstart.animation),"TransitionEvent"in window||delete js.transitionend.transition);function vs(t){if(Cu[t])return Cu[t];if(!js[t])return t;var e=js[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in G0)return Cu[t]=e[n];return t}var k0=vs("animationend"),V0=vs("animationiteration"),W0=vs("animationstart"),my=vs("transitionrun"),gy=vs("transitionstart"),_y=vs("transitioncancel"),X0=vs("transitionend"),q0=new Map,nm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll scrollEnd toggle touchMove waiting wheel".split(" ");function ri(t,e){q0.set(t,e),gs(e,[t])}var Hn=[],Ys=0,Mh=0;function nu(){for(var t=Ys,e=Mh=Ys=0;e<t;){var n=Hn[e];Hn[e++]=null;var i=Hn[e];Hn[e++]=null;var a=Hn[e];Hn[e++]=null;var s=Hn[e];if(Hn[e++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&j0(n,a,s)}}function iu(t,e,n,i){Hn[Ys++]=t,Hn[Ys++]=e,Hn[Ys++]=n,Hn[Ys++]=i,Mh|=i,t.lanes|=i,t=t.alternate,t!==null&&(t.lanes|=i)}function bh(t,e,n,i){return iu(t,e,n,i),vc(t)}function La(t,e){return iu(t,null,null,e),vc(t)}function j0(t,e,n){t.lanes|=n;var i=t.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=t.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(a=!0)),t=s,s=s.return;a&&e!==null&&t.tag===3&&(s=t.stateNode,a=31-Dn(n),s=s.hiddenUpdates,t=s[a],t===null?s[a]=[e]:t.push(e),e.lane=n|536870912)}function vc(t){if(50<_o)throw _o=0,fd=null,Error(te(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Zs={},im=new WeakMap;function qn(t,e){if(typeof t=="object"&&t!==null){var n=im.get(t);return n!==void 0?n:(e={value:t,source:e,stack:Ip(e)},im.set(t,e),e)}return{value:t,source:e,stack:Ip(e)}}var Ks=[],Qs=0,xc=null,Sc=0,kn=[],Vn=0,ns=null,zi=1,Hi="";function Qa(t,e){Ks[Qs++]=Sc,Ks[Qs++]=xc,xc=t,Sc=e}function Y0(t,e,n){kn[Vn++]=zi,kn[Vn++]=Hi,kn[Vn++]=ns,ns=t;var i=zi;t=Hi;var a=32-Dn(i)-1;i&=~(1<<a),n+=1;var s=32-Dn(e)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,zi=1<<32-Dn(e)+a|n<<a|i,Hi=s+t}else zi=1<<s|n<<a|i,Hi=t}function Eh(t){t.return!==null&&(Qa(t,1),Y0(t,1,0))}function Th(t){for(;t===xc;)xc=Ks[--Qs],Ks[Qs]=null,Sc=Ks[--Qs],Ks[Qs]=null;for(;t===ns;)ns=kn[--Vn],kn[Vn]=null,Hi=kn[--Vn],kn[Vn]=null,zi=kn[--Vn],kn[Vn]=null}var hn=null,Jt=null,$e=!1,ni=null,fi=!1,Wf=Error(te(519));function os(t){var e=Error(te(418,""));throw Eo(qn(e,t)),Wf}function am(t){var e=t.stateNode,n=t.type,i=t.memoizedProps;switch(e[cn]=t,e[Sn]=i,n){case"dialog":Xe("cancel",e),Xe("close",e);break;case"iframe":case"object":case"embed":Xe("load",e);break;case"video":case"audio":for(n=0;n<Ro.length;n++)Xe(Ro[n],e);break;case"source":Xe("error",e);break;case"img":case"image":case"link":Xe("error",e),Xe("load",e);break;case"details":Xe("toggle",e);break;case"input":Xe("invalid",e),R0(e,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0),gc(e);break;case"select":Xe("invalid",e);break;case"textarea":Xe("invalid",e),C0(e,i.value,i.defaultValue,i.children),gc(e)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||i.suppressHydrationWarning===!0||Ev(e.textContent,n)?(i.popover!=null&&(Xe("beforetoggle",e),Xe("toggle",e)),i.onScroll!=null&&Xe("scroll",e),i.onScrollEnd!=null&&Xe("scrollend",e),i.onClick!=null&&(e.onclick=uu),e=!0):e=!1,e||os(t)}function sm(t){for(hn=t.return;hn;)switch(hn.tag){case 3:case 27:fi=!0;return;case 5:case 13:fi=!1;return;default:hn=hn.return}}function Or(t){if(t!==hn)return!1;if(!$e)return sm(t),$e=!0,!1;var e=!1,n;if((n=t.tag!==3&&t.tag!==27)&&((n=t.tag===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||vd(t.type,t.memoizedProps)),n=!n),n&&(e=!0),e&&Jt&&os(t),sm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(te(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8)if(n=t.data,n==="/$"){if(e===0){Jt=si(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++;t=t.nextSibling}Jt=null}}else Jt=hn?si(t.stateNode.nextSibling):null;return!0}function Xo(){Jt=hn=null,$e=!1}function Eo(t){ni===null?ni=[t]:ni.push(t)}var so=Error(te(460)),Z0=Error(te(474)),Xf={then:function(){}};function rm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function dl(){}function K0(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(dl,dl),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,t===so?Error(te(483)):t;default:if(typeof e.status=="string")e.then(dl,dl);else{if(t=ht,t!==null&&100<t.shellSuspendCounter)throw Error(te(482));t=e,t.status="pending",t.then(function(i){if(e.status==="pending"){var a=e;a.status="fulfilled",a.value=i}},function(i){if(e.status==="pending"){var a=e;a.status="rejected",a.reason=i}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,t===so?Error(te(483)):t}throw ro=e,so}}var ro=null;function om(){if(ro===null)throw Error(te(459));var t=ro;return ro=null,t}var ir=null,To=0;function hl(t){var e=To;return To+=1,ir===null&&(ir=[]),K0(ir,t,e)}function Ir(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function pl(t,e){throw e.$$typeof===aS?Error(te(525)):(t=Object.prototype.toString.call(e),Error(te(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function lm(t){var e=t._init;return e(t._payload)}function Q0(t){function e(u,m){if(t){var S=u.deletions;S===null?(u.deletions=[m],u.flags|=16):S.push(m)}}function n(u,m){if(!t)return null;for(;m!==null;)e(u,m),m=m.sibling;return null}function i(u){for(var m=new Map;u!==null;)u.key!==null?m.set(u.key,u):m.set(u.index,u),u=u.sibling;return m}function a(u,m){return u=Ra(u,m),u.index=0,u.sibling=null,u}function s(u,m,S){return u.index=S,t?(S=u.alternate,S!==null?(S=S.index,S<m?(u.flags|=33554434,m):S):(u.flags|=33554434,m)):(u.flags|=1048576,m)}function r(u){return t&&u.alternate===null&&(u.flags|=33554434),u}function o(u,m,S,y){return m===null||m.tag!==6?(m=Gu(S,u.mode,y),m.return=u,m):(m=a(m,S),m.return=u,m)}function l(u,m,S,y){var A=S.type;return A===ks?d(u,m,S.props.children,y,S.key):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===ua&&lm(A)===m.type)?(m=a(m,S.props),Ir(m,S),m.return=u,m):(m=tc(S.type,S.key,S.props,null,u.mode,y),Ir(m,S),m.return=u,m)}function c(u,m,S,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==S.containerInfo||m.stateNode.implementation!==S.implementation?(m=ku(S,u.mode,y),m.return=u,m):(m=a(m,S.children||[]),m.return=u,m)}function d(u,m,S,y,A){return m===null||m.tag!==7?(m=as(S,u.mode,y,A),m.return=u,m):(m=a(m,S),m.return=u,m)}function p(u,m,S){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Gu(""+m,u.mode,S),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ol:return S=tc(m.type,m.key,m.props,null,u.mode,S),Ir(S,m),S.return=u,S;case jr:return m=ku(m,u.mode,S),m.return=u,m;case ua:var y=m._init;return m=y(m._payload),p(u,m,S)}if(Zr(m)||Ur(m))return m=as(m,u.mode,S,null),m.return=u,m;if(typeof m.then=="function")return p(u,hl(m),S);if(m.$$typeof===Bi)return p(u,ml(u,m),S);pl(u,m)}return null}function f(u,m,S,y){var A=m!==null?m.key:null;if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return A!==null?null:o(u,m,""+S,y);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case ol:return S.key===A?l(u,m,S,y):null;case jr:return S.key===A?c(u,m,S,y):null;case ua:return A=S._init,S=A(S._payload),f(u,m,S,y)}if(Zr(S)||Ur(S))return A!==null?null:d(u,m,S,y,null);if(typeof S.then=="function")return f(u,m,hl(S),y);if(S.$$typeof===Bi)return f(u,m,ml(u,S),y);pl(u,S)}return null}function h(u,m,S,y,A){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return u=u.get(S)||null,o(m,u,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ol:return u=u.get(y.key===null?S:y.key)||null,l(m,u,y,A);case jr:return u=u.get(y.key===null?S:y.key)||null,c(m,u,y,A);case ua:var R=y._init;return y=R(y._payload),h(u,m,S,y,A)}if(Zr(y)||Ur(y))return u=u.get(S)||null,d(m,u,y,A,null);if(typeof y.then=="function")return h(u,m,S,hl(y),A);if(y.$$typeof===Bi)return h(u,m,S,ml(m,y),A);pl(m,y)}return null}function x(u,m,S,y){for(var A=null,R=null,g=m,E=m=0,F=null;g!==null&&E<S.length;E++){g.index>E?(F=g,g=null):F=g.sibling;var C=f(u,g,S[E],y);if(C===null){g===null&&(g=F);break}t&&g&&C.alternate===null&&e(u,g),m=s(C,m,E),R===null?A=C:R.sibling=C,R=C,g=F}if(E===S.length)return n(u,g),$e&&Qa(u,E),A;if(g===null){for(;E<S.length;E++)g=p(u,S[E],y),g!==null&&(m=s(g,m,E),R===null?A=g:R.sibling=g,R=g);return $e&&Qa(u,E),A}for(g=i(g);E<S.length;E++)F=h(g,u,E,S[E],y),F!==null&&(t&&F.alternate!==null&&g.delete(F.key===null?E:F.key),m=s(F,m,E),R===null?A=F:R.sibling=F,R=F);return t&&g.forEach(function(P){return e(u,P)}),$e&&Qa(u,E),A}function T(u,m,S,y){if(S==null)throw Error(te(151));for(var A=null,R=null,g=m,E=m=0,F=null,C=S.next();g!==null&&!C.done;E++,C=S.next()){g.index>E?(F=g,g=null):F=g.sibling;var P=f(u,g,C.value,y);if(P===null){g===null&&(g=F);break}t&&g&&P.alternate===null&&e(u,g),m=s(P,m,E),R===null?A=P:R.sibling=P,R=P,g=F}if(C.done)return n(u,g),$e&&Qa(u,E),A;if(g===null){for(;!C.done;E++,C=S.next())C=p(u,C.value,y),C!==null&&(m=s(C,m,E),R===null?A=C:R.sibling=C,R=C);return $e&&Qa(u,E),A}for(g=i(g);!C.done;E++,C=S.next())C=h(g,u,E,C.value,y),C!==null&&(t&&C.alternate!==null&&g.delete(C.key===null?E:C.key),m=s(C,m,E),R===null?A=C:R.sibling=C,R=C);return t&&g.forEach(function(V){return e(u,V)}),$e&&Qa(u,E),A}function _(u,m,S,y){if(typeof S=="object"&&S!==null&&S.type===ks&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case ol:e:{for(var A=S.key;m!==null;){if(m.key===A){if(A=S.type,A===ks){if(m.tag===7){n(u,m.sibling),y=a(m,S.props.children),y.return=u,u=y;break e}}else if(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===ua&&lm(A)===m.type){n(u,m.sibling),y=a(m,S.props),Ir(y,S),y.return=u,u=y;break e}n(u,m);break}else e(u,m);m=m.sibling}S.type===ks?(y=as(S.props.children,u.mode,y,S.key),y.return=u,u=y):(y=tc(S.type,S.key,S.props,null,u.mode,y),Ir(y,S),y.return=u,u=y)}return r(u);case jr:e:{for(A=S.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===S.containerInfo&&m.stateNode.implementation===S.implementation){n(u,m.sibling),y=a(m,S.children||[]),y.return=u,u=y;break e}else{n(u,m);break}else e(u,m);m=m.sibling}y=ku(S,u.mode,y),y.return=u,u=y}return r(u);case ua:return A=S._init,S=A(S._payload),_(u,m,S,y)}if(Zr(S))return x(u,m,S,y);if(Ur(S)){if(A=Ur(S),typeof A!="function")throw Error(te(150));return S=A.call(S),T(u,m,S,y)}if(typeof S.then=="function")return _(u,m,hl(S),y);if(S.$$typeof===Bi)return _(u,m,ml(u,S),y);pl(u,S)}return typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint"?(S=""+S,m!==null&&m.tag===6?(n(u,m.sibling),y=a(m,S),y.return=u,u=y):(n(u,m),y=Gu(S,u.mode,y),y.return=u,u=y),r(u)):n(u,m)}return function(u,m,S,y){try{To=0;var A=_(u,m,S,y);return ir=null,A}catch(g){if(g===so)throw g;var R=jn(29,g,null,u.mode);return R.lanes=y,R.return=u,R}finally{}}}var ls=Q0(!0),J0=Q0(!1),hr=bi(null),yc=bi(0);function cm(t,e){t=Qi,vt(yc,t),vt(hr,e),Qi=t|e.baseLanes}function qf(){vt(yc,Qi),vt(hr,hr.current)}function Ah(){Qi=yc.current,Yt(hr),Yt(yc)}var Zn=bi(null),vi=null;function pa(t){var e=t.alternate;vt(Ft,Ft.current&1),vt(Zn,t),vi===null&&(e===null||hr.current!==null||e.memoizedState!==null)&&(vi=t)}function $0(t){if(t.tag===22){if(vt(Ft,Ft.current),vt(Zn,t),vi===null){var e=t.alternate;e!==null&&e.memoizedState!==null&&(vi=t)}}else ma()}function ma(){vt(Ft,Ft.current),vt(Zn,Zn.current)}function Gi(t){Yt(Zn),vi===t&&(vi=null),Yt(Ft)}var Ft=bi(0);function Mc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var vy=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,i){t.push(i)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},xy=Bt.unstable_scheduleCallback,Sy=Bt.unstable_NormalPriority,It={$$typeof:Bi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Rh(){return{controller:new vy,data:new Map,refCount:0}}function qo(t){t.refCount--,t.refCount===0&&xy(Sy,function(){t.controller.abort()})}var oo=null,jf=0,pr=0,ar=null;function yy(t,e){if(oo===null){var n=oo=[];jf=0,pr=Kh(),ar={status:"pending",value:void 0,then:function(i){n.push(i)}}}return jf++,e.then(um,um),e}function um(){if(--jf===0&&oo!==null){ar!==null&&(ar.status="fulfilled");var t=oo;oo=null,pr=0,ar=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function My(t,e){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return t.then(function(){i.status="fulfilled",i.value=e;for(var a=0;a<n.length;a++)(0,n[a])(e)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var fm=Ie.S;Ie.S=function(t,e){typeof e=="object"&&e!==null&&typeof e.then=="function"&&yy(t,e),fm!==null&&fm(t,e)};var is=bi(null);function wh(){var t=is.current;return t!==null?t:ht.pooledCache}function Ql(t,e){e===null?vt(is,is.current):vt(is,e.pool)}function e_(){var t=wh();return t===null?null:{parent:It._currentValue,pool:t}}var Pa=0,He=null,ot=null,Ut=null,bc=!1,sr=!1,cs=!1,Ec=0,Ao=0,rr=null,by=0;function Rt(){throw Error(te(321))}function Ch(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Un(t[n],e[n]))return!1;return!0}function Dh(t,e,n,i,a,s){return Pa=s,He=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ie.H=t===null||t.memoizedState===null?xs:Ha,cs=!1,s=n(i,a),cs=!1,sr&&(s=n_(e,n,i,a)),t_(t),s}function t_(t){Ie.H=Si;var e=ot!==null&&ot.next!==null;if(Pa=0,Ut=ot=He=null,bc=!1,Ao=0,rr=null,e)throw Error(te(300));t===null||jt||(t=t.dependencies,t!==null&&Rc(t)&&(jt=!0))}function n_(t,e,n,i){He=t;var a=0;do{if(sr&&(rr=null),Ao=0,sr=!1,25<=a)throw Error(te(301));if(a+=1,Ut=ot=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Ie.H=Ss,s=e(n,i)}while(sr);return s}function Ey(){var t=Ie.H,e=t.useState()[0];return e=typeof e.then=="function"?jo(e):e,t=t.useState()[0],(ot!==null?ot.memoizedState:null)!==t&&(He.flags|=1024),e}function Nh(){var t=Ec!==0;return Ec=0,t}function Uh(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function Lh(t){if(bc){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}bc=!1}Pa=0,Ut=ot=He=null,sr=!1,Ao=Ec=0,rr=null}function _n(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ut===null?He.memoizedState=Ut=t:Ut=Ut.next=t,Ut}function Lt(){if(ot===null){var t=He.alternate;t=t!==null?t.memoizedState:null}else t=ot.next;var e=Ut===null?He.memoizedState:Ut.next;if(e!==null)Ut=e,ot=t;else{if(t===null)throw He.alternate===null?Error(te(467)):Error(te(310));ot=t,t={memoizedState:ot.memoizedState,baseState:ot.baseState,baseQueue:ot.baseQueue,queue:ot.queue,next:null},Ut===null?He.memoizedState=Ut=t:Ut=Ut.next=t}return Ut}var au;au=function(){return{lastEffect:null,events:null,stores:null,memoCache:null}};function jo(t){var e=Ao;return Ao+=1,rr===null&&(rr=[]),t=K0(rr,t,e),e=He,(Ut===null?e.memoizedState:Ut.next)===null&&(e=e.alternate,Ie.H=e===null||e.memoizedState===null?xs:Ha),t}function su(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jo(t);if(t.$$typeof===Bi)return un(t)}throw Error(te(438,String(t)))}function Ph(t){var e=null,n=He.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var i=He.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(e={data:i.data.map(function(a){return a.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=au(),He.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),i=0;i<t;i++)n[i]=rS;return e.index++,n}function Zi(t,e){return typeof e=="function"?e(t):e}function Jl(t){var e=Lt();return Oh(e,ot,t)}function Oh(t,e,n){var i=t.queue;if(i===null)throw Error(te(311));i.lastRenderedReducer=n;var a=t.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}e.baseQueue=a=s,i.pending=null}if(s=t.baseState,a===null)t.memoizedState=s;else{e=a.next;var o=r=null,l=null,c=e,d=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(Ze&p)===p:(Pa&p)===p){var f=c.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===pr&&(d=!0);else if((Pa&f)===f){c=c.next,f===pr&&(d=!0);continue}else p={lane:0,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=s):l=l.next=p,He.lanes|=f,Ia|=f;p=c.action,cs&&n(s,p),s=c.hasEagerState?c.eagerState:n(s,p)}else f={lane:p,revertLane:c.revertLane,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=f,r=s):l=l.next=f,He.lanes|=p,Ia|=p;c=c.next}while(c!==null&&c!==e);if(l===null?r=s:l.next=o,!Un(s,t.memoizedState)&&(jt=!0,d&&(n=ar,n!==null)))throw n;t.memoizedState=s,t.baseState=r,t.baseQueue=l,i.lastRenderedState=s}return a===null&&(i.lanes=0),[t.memoizedState,i.dispatch]}function Du(t){var e=Lt(),n=e.queue;if(n===null)throw Error(te(311));n.lastRenderedReducer=t;var i=n.dispatch,a=n.pending,s=e.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=t(s,r.action),r=r.next;while(r!==a);Un(s,e.memoizedState)||(jt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function i_(t,e,n){var i=He,a=Lt(),s=$e;if(s){if(n===void 0)throw Error(te(407));n=n()}else n=e();var r=!Un((ot||a).memoizedState,n);if(r&&(a.memoizedState=n,jt=!0),a=a.queue,Ih(r_.bind(null,i,a,t),[t]),a.getSnapshot!==e||r||Ut!==null&&Ut.memoizedState.tag&1){if(i.flags|=2048,mr(9,s_.bind(null,i,a,n,e),{destroy:void 0},null),ht===null)throw Error(te(349));s||Pa&60||a_(i,e,n)}return n}function a_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=He.updateQueue,e===null?(e=au(),He.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function s_(t,e,n,i){e.value=n,e.getSnapshot=i,o_(e)&&l_(t)}function r_(t,e,n){return n(function(){o_(e)&&l_(t)})}function o_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Un(t,n)}catch{return!0}}function l_(t){var e=La(t,2);e!==null&&pn(e,t,2)}function Yf(t){var e=_n();if(typeof t=="function"){var n=t;if(t=n(),cs){xa(!0);try{n()}finally{xa(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zi,lastRenderedState:t},e}function c_(t,e,n,i){return t.baseState=n,Oh(t,ot,typeof i=="function"?i:Zi)}function Ty(t,e,n,i,a){if(ou(t))throw Error(te(485));if(t=e.action,t!==null){var s={payload:a,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Ie.T!==null?n(!0):s.isTransition=!1,i(s),n=e.pending,n===null?(s.next=e.pending=s,u_(e,s)):(s.next=n.next,e.pending=n.next=s)}}function u_(t,e){var n=e.action,i=e.payload,a=t.state;if(e.isTransition){var s=Ie.T,r={};Ie.T=r;try{var o=n(a,i),l=Ie.S;l!==null&&l(r,o),dm(t,e,o)}catch(c){Zf(t,e,c)}finally{Ie.T=s}}else try{s=n(a,i),dm(t,e,s)}catch(c){Zf(t,e,c)}}function dm(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){hm(t,e,i)},function(i){return Zf(t,e,i)}):hm(t,e,n)}function hm(t,e,n){e.status="fulfilled",e.value=n,f_(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,u_(t,n)))}function Zf(t,e,n){var i=t.pending;if(t.pending=null,i!==null){i=i.next;do e.status="rejected",e.reason=n,f_(e),e=e.next;while(e!==i)}t.action=null}function f_(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function d_(t,e){return e}function h_(t,e){if($e){var n=ht.formState;if(n!==null){e:{var i=He;if($e){if(Jt){t:{for(var a=Jt,s=fi;a.nodeType!==8;){if(!s){a=null;break t}if(a=si(a.nextSibling),a===null){a=null;break t}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){Jt=si(a.nextSibling),i=a.data==="F!";break e}}os(i)}i=!1}i&&(e=n[0])}}return n=_n(),n.memoizedState=n.baseState=e,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:d_,lastRenderedState:e},n.queue=i,n=D_.bind(null,He,i),i.dispatch=n,i=Yf(!1),s=Hh.bind(null,He,!1,i.queue),i=_n(),a={state:e,dispatch:null,action:t,pending:null},i.queue=a,n=Ty.bind(null,He,a,s,n),a.dispatch=n,i.memoizedState=t,[e,n,!1]}function p_(t){var e=Lt();return m_(e,ot,t)}function m_(t,e,n){e=Oh(t,e,d_)[0],t=Jl(Zi)[0],e=typeof e=="object"&&e!==null&&typeof e.then=="function"?jo(e):e;var i=Lt(),a=i.queue,s=a.dispatch;return n!==i.memoizedState&&(He.flags|=2048,mr(9,Ay.bind(null,a,n),{destroy:void 0},null)),[e,s,t]}function Ay(t,e){t.action=e}function g_(t){var e=Lt(),n=ot;if(n!==null)return m_(e,n,t);Lt(),e=e.memoizedState,n=Lt();var i=n.queue.dispatch;return n.memoizedState=t,[e,i,!1]}function mr(t,e,n,i){return t={tag:t,create:e,inst:n,deps:i,next:null},e=He.updateQueue,e===null&&(e=au(),He.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t),t}function __(){return Lt().memoizedState}function $l(t,e,n,i){var a=_n();He.flags|=t,a.memoizedState=mr(1|e,n,{destroy:void 0},i===void 0?null:i)}function ru(t,e,n,i){var a=Lt();i=i===void 0?null:i;var s=a.memoizedState.inst;ot!==null&&i!==null&&Ch(i,ot.memoizedState.deps)?a.memoizedState=mr(e,n,s,i):(He.flags|=t,a.memoizedState=mr(1|e,n,s,i))}function pm(t,e){$l(8390656,8,t,e)}function Ih(t,e){ru(2048,8,t,e)}function v_(t,e){return ru(4,2,t,e)}function x_(t,e){return ru(4,4,t,e)}function S_(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function y_(t,e,n){n=n!=null?n.concat([t]):null,ru(4,4,S_.bind(null,e,t),n)}function Fh(){}function M_(t,e){var n=Lt();e=e===void 0?null:e;var i=n.memoizedState;return e!==null&&Ch(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function b_(t,e){var n=Lt();e=e===void 0?null:e;var i=n.memoizedState;if(e!==null&&Ch(e,i[1]))return i[0];if(i=t(),cs){xa(!0);try{t()}finally{xa(!1)}}return n.memoizedState=[i,e],i}function Bh(t,e,n){return n===void 0||Pa&1073741824?t.memoizedState=e:(t.memoizedState=n,t=fv(),He.lanes|=t,Ia|=t,n)}function E_(t,e,n,i){return Un(n,e)?n:hr.current!==null?(t=Bh(t,n,i),Un(t,e)||(jt=!0),t):Pa&42?(t=fv(),He.lanes|=t,Ia|=t,e):(jt=!0,t.memoizedState=n)}function T_(t,e,n,i,a){var s=pt.p;pt.p=s!==0&&8>s?s:8;var r=Ie.T,o={};Ie.T=o,Hh(t,!1,e,n);try{var l=a(),c=Ie.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=My(l,i);lo(t,e,d,Nn(t))}else lo(t,e,i,Nn(t))}catch(p){lo(t,e,{then:function(){},status:"rejected",reason:p},Nn())}finally{pt.p=s,Ie.T=r}}function Ry(){}function Kf(t,e,n,i){if(t.tag!==5)throw Error(te(476));var a=A_(t).queue;T_(t,a,e,ts,n===null?Ry:function(){return R_(t),n(i)})}function A_(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:ts,baseState:ts,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zi,lastRenderedState:ts},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Zi,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function R_(t){var e=A_(t).next.queue;lo(t,e,{},Nn())}function zh(){return un(Do)}function w_(){return Lt().memoizedState}function C_(){return Lt().memoizedState}function wy(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=Nn();t=Ta(n);var i=Aa(e,t,n);i!==null&&(pn(i,e,n),uo(i,e,n)),e={cache:Rh()},t.payload=e;return}e=e.return}}function Cy(t,e,n){var i=Nn();n={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},ou(t)?N_(e,n):(n=bh(t,e,n,i),n!==null&&(pn(n,t,i),U_(n,e,i)))}function D_(t,e,n){var i=Nn();lo(t,e,n,i)}function lo(t,e,n,i){var a={lane:i,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(ou(t))N_(e,a);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,n);if(a.hasEagerState=!0,a.eagerState=o,Un(o,r))return iu(t,e,a,0),ht===null&&nu(),!1}catch{}finally{}if(n=bh(t,e,a,i),n!==null)return pn(n,t,i),U_(n,e,i),!0}return!1}function Hh(t,e,n,i){if(i={lane:2,revertLane:Kh(),action:i,hasEagerState:!1,eagerState:null,next:null},ou(t)){if(e)throw Error(te(479))}else e=bh(t,n,i,2),e!==null&&pn(e,t,2)}function ou(t){var e=t.alternate;return t===He||e!==null&&e===He}function N_(t,e){sr=bc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function U_(t,e,n){if(n&4194176){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,S0(t,n)}}var Si={readContext:un,use:su,useCallback:Rt,useContext:Rt,useEffect:Rt,useImperativeHandle:Rt,useLayoutEffect:Rt,useInsertionEffect:Rt,useMemo:Rt,useReducer:Rt,useRef:Rt,useState:Rt,useDebugValue:Rt,useDeferredValue:Rt,useTransition:Rt,useSyncExternalStore:Rt,useId:Rt};Si.useCacheRefresh=Rt;Si.useMemoCache=Rt;Si.useHostTransitionStatus=Rt;Si.useFormState=Rt;Si.useActionState=Rt;Si.useOptimistic=Rt;var xs={readContext:un,use:su,useCallback:function(t,e){return _n().memoizedState=[t,e===void 0?null:e],t},useContext:un,useEffect:pm,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,$l(4194308,4,S_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return $l(4194308,4,t,e)},useInsertionEffect:function(t,e){$l(4,2,t,e)},useMemo:function(t,e){var n=_n();e=e===void 0?null:e;var i=t();if(cs){xa(!0);try{t()}finally{xa(!1)}}return n.memoizedState=[i,e],i},useReducer:function(t,e,n){var i=_n();if(n!==void 0){var a=n(e);if(cs){xa(!0);try{n(e)}finally{xa(!1)}}}else a=e;return i.memoizedState=i.baseState=a,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:a},i.queue=t,t=t.dispatch=Cy.bind(null,He,t),[i.memoizedState,t]},useRef:function(t){var e=_n();return t={current:t},e.memoizedState=t},useState:function(t){t=Yf(t);var e=t.queue,n=D_.bind(null,He,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:Fh,useDeferredValue:function(t,e){var n=_n();return Bh(n,t,e)},useTransition:function(){var t=Yf(!1);return t=T_.bind(null,He,t.queue,!0,!1),_n().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var i=He,a=_n();if($e){if(n===void 0)throw Error(te(407));n=n()}else{if(n=e(),ht===null)throw Error(te(349));Ze&60||a_(i,e,n)}a.memoizedState=n;var s={value:n,getSnapshot:e};return a.queue=s,pm(r_.bind(null,i,s,t),[t]),i.flags|=2048,mr(9,s_.bind(null,i,s,n,e),{destroy:void 0},null),n},useId:function(){var t=_n(),e=ht.identifierPrefix;if($e){var n=Hi,i=zi;n=(i&~(1<<32-Dn(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ec++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=by++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},useCacheRefresh:function(){return _n().memoizedState=wy.bind(null,He)}};xs.useMemoCache=Ph;xs.useHostTransitionStatus=zh;xs.useFormState=h_;xs.useActionState=h_;xs.useOptimistic=function(t){var e=_n();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=Hh.bind(null,He,!0,n),n.dispatch=e,[t,e]};var Ha={readContext:un,use:su,useCallback:M_,useContext:un,useEffect:Ih,useImperativeHandle:y_,useInsertionEffect:v_,useLayoutEffect:x_,useMemo:b_,useReducer:Jl,useRef:__,useState:function(){return Jl(Zi)},useDebugValue:Fh,useDeferredValue:function(t,e){var n=Lt();return E_(n,ot.memoizedState,t,e)},useTransition:function(){var t=Jl(Zi)[0],e=Lt().memoizedState;return[typeof t=="boolean"?t:jo(t),e]},useSyncExternalStore:i_,useId:w_};Ha.useCacheRefresh=C_;Ha.useMemoCache=Ph;Ha.useHostTransitionStatus=zh;Ha.useFormState=p_;Ha.useActionState=p_;Ha.useOptimistic=function(t,e){var n=Lt();return c_(n,ot,t,e)};var Ss={readContext:un,use:su,useCallback:M_,useContext:un,useEffect:Ih,useImperativeHandle:y_,useInsertionEffect:v_,useLayoutEffect:x_,useMemo:b_,useReducer:Du,useRef:__,useState:function(){return Du(Zi)},useDebugValue:Fh,useDeferredValue:function(t,e){var n=Lt();return ot===null?Bh(n,t,e):E_(n,ot.memoizedState,t,e)},useTransition:function(){var t=Du(Zi)[0],e=Lt().memoizedState;return[typeof t=="boolean"?t:jo(t),e]},useSyncExternalStore:i_,useId:w_};Ss.useCacheRefresh=C_;Ss.useMemoCache=Ph;Ss.useHostTransitionStatus=zh;Ss.useFormState=g_;Ss.useActionState=g_;Ss.useOptimistic=function(t,e){var n=Lt();return ot!==null?c_(n,ot,t,e):(n.baseState=t,[t,n.queue.dispatch])};function Nu(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:mt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Qf={isMounted:function(t){return(t=t._reactInternals)?br(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Nn(),a=Ta(i);a.payload=e,n!=null&&(a.callback=n),e=Aa(t,a,i),e!==null&&(pn(e,t,i),uo(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Nn(),a=Ta(i);a.tag=1,a.payload=e,n!=null&&(a.callback=n),e=Aa(t,a,i),e!==null&&(pn(e,t,i),uo(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Nn(),i=Ta(n);i.tag=2,e!=null&&(i.callback=e),e=Aa(t,i,n),e!==null&&(pn(e,t,n),uo(e,t,n))}};function mm(t,e,n,i,a,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,r):e.prototype&&e.prototype.isPureReactComponent?!bo(n,i)||!bo(a,s):!0}function gm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Qf.enqueueReplaceState(e,e.state,null)}function us(t,e){var n=e;if("ref"in e){n={};for(var i in e)i!=="ref"&&(n[i]=e[i])}if(t=t.defaultProps){n===e&&(n=mt({},n));for(var a in t)n[a]===void 0&&(n[a]=t[a])}return n}var Tc=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function L_(t){Tc(t)}function P_(t){console.error(t)}function O_(t){Tc(t)}function Ac(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(i){setTimeout(function(){throw i})}}function _m(t,e,n){try{var i=t.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Jf(t,e,n){return n=Ta(n),n.tag=3,n.payload={element:null},n.callback=function(){Ac(t,e)},n}function I_(t){return t=Ta(t),t.tag=3,t}function F_(t,e,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;t.payload=function(){return a(s)},t.callback=function(){_m(e,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){_m(e,n,i),typeof a!="function"&&(wa===null?wa=new Set([this]):wa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Dy(t,e,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(e=n.alternate,e!==null&&Yo(e,n,a,!0),n=Zn.current,n!==null){switch(n.tag){case 13:return vi===null?hd():n.alternate===null&&At===0&&(At=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Xf?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([i]):e.add(i),Wu(t,i,a)),!1;case 22:return n.flags|=65536,i===Xf?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([i]):n.add(i)),Wu(t,i,a)),!1}throw Error(te(435,n.tag))}return Wu(t,i,a),hd(),!1}if($e)return e=Zn.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=a,i!==Wf&&(t=Error(te(422),{cause:i}),Eo(qn(t,n)))):(i!==Wf&&(e=Error(te(423),{cause:i}),Eo(qn(e,n))),t=t.current.alternate,t.flags|=65536,a&=-a,t.lanes|=a,i=qn(i,n),a=Jf(t.stateNode,i,a),Fu(t,a),At!==4&&(At=2)),!1;var s=Error(te(520),{cause:i});if(s=qn(s,n),mo===null?mo=[s]:mo.push(s),At!==4&&(At=2),e===null)return!0;i=qn(i,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=a&-a,n.lanes|=t,t=Jf(n.stateNode,i,t),Fu(n,t),!1;case 1:if(e=n.type,s=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(wa===null||!wa.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=I_(a),F_(a,t,n,i),Fu(n,a),!1}n=n.return}while(n!==null);return!1}var B_=Error(te(461)),jt=!1;function Qt(t,e,n,i){e.child=t===null?J0(e,null,n,i):ls(e,t.child,n,i)}function vm(t,e,n,i,a){n=n.render;var s=e.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return fs(e),i=Dh(t,e,n,r,s,a),o=Nh(),t!==null&&!jt?(Uh(t,e,a),Ki(t,e,a)):($e&&o&&Eh(e),e.flags|=1,Qt(t,e,i,a),e.child)}function xm(t,e,n,i,a){if(t===null){var s=n.type;return typeof s=="function"&&!Xh(s)&&s.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=s,z_(t,e,s,i,a)):(t=tc(n.type,null,i,e,e.mode,a),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!Gh(t,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:bo,n(r,i)&&t.ref===e.ref)return Ki(t,e,a)}return e.flags|=1,t=Ra(s,i),t.ref=e.ref,t.return=e,e.child=t}function z_(t,e,n,i,a){if(t!==null){var s=t.memoizedProps;if(bo(s,i)&&t.ref===e.ref)if(jt=!1,e.pendingProps=i=s,Gh(t,a))t.flags&131072&&(jt=!0);else return e.lanes=t.lanes,Ki(t,e,a)}return $f(t,e,n,i,a)}function H_(t,e,n){var i=e.pendingProps,a=i.children,s=(e.stateNode._pendingVisibility&2)!==0,r=t!==null?t.memoizedState:null;if(co(t,e),i.mode==="hidden"||s){if(e.flags&128){if(i=r!==null?r.baseLanes|n:n,t!==null){for(a=e.child=t.child,s=0;a!==null;)s=s|a.lanes|a.childLanes,a=a.sibling;e.childLanes=s&~i}else e.childLanes=0,e.child=null;return Sm(t,e,i,n)}if(n&536870912)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ql(e,r!==null?r.cachePool:null),r!==null?cm(e,r):qf(),$0(e);else return e.lanes=e.childLanes=536870912,Sm(t,e,r!==null?r.baseLanes|n:n,n)}else r!==null?(Ql(e,r.cachePool),cm(e,r),ma(),e.memoizedState=null):(t!==null&&Ql(e,null),qf(),ma());return Qt(t,e,a,n),e.child}function Sm(t,e,n,i){var a=wh();return a=a===null?null:{parent:It._currentValue,pool:a},e.memoizedState={baseLanes:n,cachePool:a},t!==null&&Ql(e,null),qf(),$0(e),t!==null&&Yo(t,e,i,!0),null}function co(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=2097664);else{if(typeof n!="function"&&typeof n!="object")throw Error(te(284));(t===null||t.ref!==n)&&(e.flags|=2097664)}}function $f(t,e,n,i,a){return fs(e),n=Dh(t,e,n,i,void 0,a),i=Nh(),t!==null&&!jt?(Uh(t,e,a),Ki(t,e,a)):($e&&i&&Eh(e),e.flags|=1,Qt(t,e,n,a),e.child)}function ym(t,e,n,i,a,s){return fs(e),e.updateQueue=null,n=n_(e,i,n,a),t_(t),i=Nh(),t!==null&&!jt?(Uh(t,e,s),Ki(t,e,s)):($e&&i&&Eh(e),e.flags|=1,Qt(t,e,n,s),e.child)}function Mm(t,e,n,i,a){if(fs(e),e.stateNode===null){var s=Zs,r=n.contextType;typeof r=="object"&&r!==null&&(s=un(r)),s=new n(i,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Qf,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=i,s.state=e.memoizedState,s.refs={},kh(e),r=n.contextType,s.context=typeof r=="object"&&r!==null?un(r):Zs,s.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Nu(e,n,r,i),s.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Qf.enqueueReplaceState(s,s.state,null),ho(e,i,s,a),fo(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=us(n,o);s.props=l;var c=s.context,d=n.contextType;r=Zs,typeof d=="object"&&d!==null&&(r=un(d));var p=n.getDerivedStateFromProps;d=typeof p=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||c!==r)&&gm(e,s,i,r),fa=!1;var f=e.memoizedState;s.state=f,ho(e,i,s,a),fo(),c=e.memoizedState,o||f!==c||fa?(typeof p=="function"&&(Nu(e,n,p,i),c=e.memoizedState),(l=fa||mm(e,n,l,i,f,c,r))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),s.props=i,s.state=c,s.context=r,i=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,sd(t,e),r=e.memoizedProps,d=us(n,r),s.props=d,p=e.pendingProps,f=s.context,c=n.contextType,l=Zs,typeof c=="object"&&c!==null&&(l=un(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==p||f!==l)&&gm(e,s,i,l),fa=!1,f=e.memoizedState,s.state=f,ho(e,i,s,a),fo();var h=e.memoizedState;r!==p||f!==h||fa||t!==null&&t.dependencies!==null&&Rc(t.dependencies)?(typeof o=="function"&&(Nu(e,n,o,i),h=e.memoizedState),(d=fa||mm(e,n,d,i,f,h,l)||t!==null&&t.dependencies!==null&&Rc(t.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,h,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,h,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=h),s.props=i,s.state=h,s.context=l,i=d):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return s=i,co(t,e),i=(e.flags&128)!==0,s||i?(s=e.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&i?(e.child=ls(e,t.child,null,a),e.child=ls(e,null,n,a)):Qt(t,e,n,a),e.memoizedState=s.state,t=e.child):t=Ki(t,e,a),t}function bm(t,e,n,i){return Xo(),e.flags|=256,Qt(t,e,n,i),e.child}var Uu={dehydrated:null,treeContext:null,retryLane:0};function Lu(t){return{baseLanes:t,cachePool:e_()}}function Pu(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=Yn),t}function G_(t,e,n){var i=e.pendingProps,a=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(Ft.current&2)!==0),r&&(a=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if($e){if(a?pa(e):ma(),$e){var o=Jt,l;if(l=o){e:{for(l=o,o=fi;l.nodeType!==8;){if(!o){o=null;break e}if(l=si(l.nextSibling),l===null){o=null;break e}}o=l}o!==null?(e.memoizedState={dehydrated:o,treeContext:ns!==null?{id:zi,overflow:Hi}:null,retryLane:536870912},l=jn(18,null,null,0),l.stateNode=o,l.return=e,e.child=l,hn=e,Jt=null,l=!0):l=!1}l||os(e)}if(o=e.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return o.data==="$!"?e.lanes=16:e.lanes=536870912,null;Gi(e)}return o=i.children,i=i.fallback,a?(ma(),a=e.mode,o=td({mode:"hidden",children:o},a),i=as(i,a,n,null),o.return=e,i.return=e,o.sibling=i,e.child=o,a=e.child,a.memoizedState=Lu(n),a.childLanes=Pu(t,r,n),e.memoizedState=Uu,i):(pa(e),ed(e,o))}if(l=t.memoizedState,l!==null&&(o=l.dehydrated,o!==null)){if(s)e.flags&256?(pa(e),e.flags&=-257,e=Ou(t,e,n)):e.memoizedState!==null?(ma(),e.child=t.child,e.flags|=128,e=null):(ma(),a=i.fallback,o=e.mode,i=td({mode:"visible",children:i.children},o),a=as(a,o,n,null),a.flags|=2,i.return=e,a.return=e,i.sibling=a,e.child=i,ls(e,t.child,null,n),i=e.child,i.memoizedState=Lu(n),i.childLanes=Pu(t,r,n),e.memoizedState=Uu,e=a);else if(pa(e),o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;r=c,i=Error(te(419)),i.stack="",i.digest=r,Eo({value:i,source:null,stack:null}),e=Ou(t,e,n)}else if(jt||Yo(t,e,n,!1),r=(n&t.childLanes)!==0,jt||r){if(r=ht,r!==null){if(i=n&-n,i&42)i=1;else switch(i){case 2:i=1;break;case 8:i=4;break;case 32:i=16;break;case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:i=64;break;case 268435456:i=134217728;break;default:i=0}if(i=i&(r.suspendedLanes|n)?0:i,i!==0&&i!==l.retryLane)throw l.retryLane=i,La(t,i),pn(r,t,i),B_}o.data==="$?"||hd(),e=Ou(t,e,n)}else o.data==="$?"?(e.flags|=128,e.child=t.child,e=Xy.bind(null,t),o._reactRetry=e,e=null):(t=l.treeContext,Jt=si(o.nextSibling),hn=e,$e=!0,ni=null,fi=!1,t!==null&&(kn[Vn++]=zi,kn[Vn++]=Hi,kn[Vn++]=ns,zi=t.id,Hi=t.overflow,ns=e),e=ed(e,i.children),e.flags|=4096);return e}return a?(ma(),a=i.fallback,o=e.mode,l=t.child,c=l.sibling,i=Ra(l,{mode:"hidden",children:i.children}),i.subtreeFlags=l.subtreeFlags&31457280,c!==null?a=Ra(c,a):(a=as(a,o,n,null),a.flags|=2),a.return=e,i.return=e,i.sibling=a,e.child=i,i=a,a=e.child,o=t.child.memoizedState,o===null?o=Lu(n):(l=o.cachePool,l!==null?(c=It._currentValue,l=l.parent!==c?{parent:c,pool:c}:l):l=e_(),o={baseLanes:o.baseLanes|n,cachePool:l}),a.memoizedState=o,a.childLanes=Pu(t,r,n),e.memoizedState=Uu,i):(pa(e),n=t.child,t=n.sibling,n=Ra(n,{mode:"visible",children:i.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function ed(t,e){return e=td({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function td(t,e){return cv(t,e,0,null)}function Ou(t,e,n){return ls(e,t.child,null,n),t=ed(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Em(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),id(t.return,e,n)}function Iu(t,e,n,i,a){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=a)}function k_(t,e,n){var i=e.pendingProps,a=i.revealOrder,s=i.tail;if(Qt(t,e,i.children,n),i=Ft.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Em(t,n,e);else if(t.tag===19)Em(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}switch(vt(Ft,i),a){case"forwards":for(n=e.child,a=null;n!==null;)t=n.alternate,t!==null&&Mc(t)===null&&(a=n),n=n.sibling;n=a,n===null?(a=e.child,e.child=null):(a=n.sibling,n.sibling=null),Iu(e,!1,a,n,s);break;case"backwards":for(n=null,a=e.child,e.child=null;a!==null;){if(t=a.alternate,t!==null&&Mc(t)===null){e.child=a;break}t=a.sibling,a.sibling=n,n=a,a=t}Iu(e,!0,n,null,s);break;case"together":Iu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ki(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ia|=e.lanes,!(n&e.childLanes))if(t!==null){if(Yo(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(te(153));if(e.child!==null){for(t=e.child,n=Ra(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ra(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Gh(t,e){return t.lanes&e?!0:(t=t.dependencies,!!(t!==null&&Rc(t)))}function Ny(t,e,n){switch(e.tag){case 3:hc(e,e.stateNode.containerInfo),ga(e,It,t.memoizedState.cache),Xo();break;case 27:case 5:Of(e);break;case 4:hc(e,e.stateNode.containerInfo);break;case 10:ga(e,e.type,e.memoizedProps.value);break;case 13:var i=e.memoizedState;if(i!==null)return i.dehydrated!==null?(pa(e),e.flags|=128,null):n&e.child.childLanes?G_(t,e,n):(pa(e),t=Ki(t,e,n),t!==null?t.sibling:null);pa(e);break;case 19:var a=(t.flags&128)!==0;if(i=(n&e.childLanes)!==0,i||(Yo(t,e,n,!1),i=(n&e.childLanes)!==0),a){if(i)return k_(t,e,n);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),vt(Ft,Ft.current),i)break;return null;case 22:case 23:return e.lanes=0,H_(t,e,n);case 24:ga(e,It,t.memoizedState.cache)}return Ki(t,e,n)}function V_(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)jt=!0;else{if(!Gh(t,n)&&!(e.flags&128))return jt=!1,Ny(t,e,n);jt=!!(t.flags&131072)}else jt=!1,$e&&e.flags&1048576&&Y0(e,Sc,e.index);switch(e.lanes=0,e.tag){case 16:e:{t=e.pendingProps;var i=e.elementType,a=i._init;if(i=a(i._payload),e.type=i,typeof i=="function")Xh(i)?(t=us(i,t),e.tag=1,e=Mm(null,e,i,t,n)):(e.tag=0,e=$f(null,e,i,t,n));else{if(i!=null){if(a=i.$$typeof,a===dh){e.tag=11,e=vm(null,e,i,t,n);break e}else if(a===hh){e.tag=14,e=xm(null,e,i,t,n);break e}}throw e=Lf(i)||i,Error(te(306,e,""))}}return e;case 0:return $f(t,e,e.type,e.pendingProps,n);case 1:return i=e.type,a=us(i,e.pendingProps),Mm(t,e,i,a,n);case 3:e:{if(hc(e,e.stateNode.containerInfo),t===null)throw Error(te(387));var s=e.pendingProps;a=e.memoizedState,i=a.element,sd(t,e),ho(e,s,null,n);var r=e.memoizedState;if(s=r.cache,ga(e,It,s),s!==a.cache&&ad(e,[It],n,!0),fo(),s=r.element,a.isDehydrated)if(a={element:s,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=a,e.memoizedState=a,e.flags&256){e=bm(t,e,s,n);break e}else if(s!==i){i=qn(Error(te(424)),e),Eo(i),e=bm(t,e,s,n);break e}else for(Jt=si(e.stateNode.containerInfo.firstChild),hn=e,$e=!0,ni=null,fi=!0,n=J0(e,null,s,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Xo(),s===i){e=Ki(t,e,n);break e}Qt(t,e,s,n)}e=e.child}return e;case 26:return co(t,e),t===null?(n=km(e.type,null,e.pendingProps,null))?e.memoizedState=n:$e||(n=e.type,t=e.pendingProps,i=Pc(Ea.current).createElement(n),i[cn]=e,i[Sn]=t,en(i,n,t),qt(i),e.stateNode=i):e.memoizedState=km(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Of(e),t===null&&$e&&(i=e.stateNode=Rv(e.type,e.pendingProps,Ea.current),hn=e,fi=!0,Jt=si(i.firstChild)),i=e.pendingProps.children,t!==null||$e?Qt(t,e,i,n):e.child=ls(e,null,i,n),co(t,e),e.child;case 5:return t===null&&$e&&((a=i=Jt)&&(i=oM(i,e.type,e.pendingProps,fi),i!==null?(e.stateNode=i,hn=e,Jt=si(i.firstChild),fi=!1,a=!0):a=!1),a||os(e)),Of(e),a=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,i=s.children,vd(a,s)?i=null:r!==null&&vd(a,r)&&(e.flags|=32),e.memoizedState!==null&&(a=Dh(t,e,Ey,null,null,n),Do._currentValue=a),co(t,e),Qt(t,e,i,n),e.child;case 6:return t===null&&$e&&((t=n=Jt)&&(n=lM(n,e.pendingProps,fi),n!==null?(e.stateNode=n,hn=e,Jt=null,t=!0):t=!1),t||os(e)),null;case 13:return G_(t,e,n);case 4:return hc(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=ls(e,null,i,n):Qt(t,e,i,n),e.child;case 11:return vm(t,e,e.type,e.pendingProps,n);case 7:return Qt(t,e,e.pendingProps,n),e.child;case 8:return Qt(t,e,e.pendingProps.children,n),e.child;case 12:return Qt(t,e,e.pendingProps.children,n),e.child;case 10:return i=e.pendingProps,ga(e,e.type,i.value),Qt(t,e,i.children,n),e.child;case 9:return a=e.type._context,i=e.pendingProps.children,fs(e),a=un(a),i=i(a),e.flags|=1,Qt(t,e,i,n),e.child;case 14:return xm(t,e,e.type,e.pendingProps,n);case 15:return z_(t,e,e.type,e.pendingProps,n);case 19:return k_(t,e,n);case 22:return H_(t,e,n);case 24:return fs(e),i=un(It),t===null?(a=wh(),a===null&&(a=ht,s=Rh(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),e.memoizedState={parent:i,cache:a},kh(e),ga(e,It,a)):(t.lanes&n&&(sd(t,e),ho(e,null,null,n),fo()),a=t.memoizedState,s=e.memoizedState,a.parent!==i?(a={parent:i,cache:i},e.memoizedState=a,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=a),ga(e,It,i)):(i=s.cache,ga(e,It,i),i!==a.cache&&ad(e,[It],n,!0))),Qt(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(te(156,e.tag))}var nd=bi(null),ys=null,ki=null;function ga(t,e,n){vt(nd,e._currentValue),e._currentValue=n}function Wi(t){t._currentValue=nd.current,Yt(nd)}function id(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ad(t,e,n,i){var a=t.child;for(a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=a;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),id(s.return,n,t),i||(r=null);break e}s=o.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(te(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),id(r,n,t),r=null}else r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===t){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Yo(t,e,n,i){t=null;for(var a=e,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(te(387));if(r=r.memoizedProps,r!==null){var o=a.type;Un(a.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(a===dc.current){if(r=a.alternate,r===null)throw Error(te(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(t!==null?t.push(Do):t=[Do])}a=a.return}t!==null&&ad(e,t,n,i),e.flags|=262144}function Rc(t){for(t=t.firstContext;t!==null;){if(!Un(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function fs(t){ys=t,ki=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function un(t){return W_(ys,t)}function ml(t,e){return ys===null&&fs(t),W_(t,e)}function W_(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},ki===null){if(t===null)throw Error(te(308));ki=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else ki=ki.next=e;return n}var fa=!1;function kh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sd(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ta(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Aa(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Et&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,e=vc(t),j0(t,null,n),e}return iu(t,i,e,n),vc(t)}function uo(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194176)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,S0(t,n)}}function Fu(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=e:s=s.next=e}else a=s=e;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var rd=!1;function fo(){if(rd){var t=ar;if(t!==null)throw t}}function ho(t,e,n,i){rd=!1;var a=t.updateQueue;fa=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?s=c:r.next=c,r=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==r&&(o===null?d.firstBaseUpdate=c:o.next=c,d.lastBaseUpdate=l))}if(s!==null){var p=a.baseState;r=0,d=c=l=null,o=s;do{var f=o.lane&-536870913,h=f!==o.lane;if(h?(Ze&f)===f:(i&f)===f){f!==0&&f===pr&&(rd=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,T=o;f=e;var _=n;switch(T.tag){case 1:if(x=T.payload,typeof x=="function"){p=x.call(_,p,f);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=T.payload,f=typeof x=="function"?x.call(_,p,f):x,f==null)break e;p=mt({},p,f);break e;case 2:fa=!0}}f=o.callback,f!==null&&(t.flags|=64,h&&(t.flags|=8192),h=a.callbacks,h===null?a.callbacks=[f]:h.push(f))}else h={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(c=d=h,l=p):d=d.next=h,r|=f;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;h=o,o=h.next,h.next=null,a.lastBaseUpdate=h,a.shared.pending=null}}while(!0);d===null&&(l=p),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=d,s===null&&(a.shared.lanes=0),Ia|=r,t.lanes=r,t.memoizedState=p}}function X_(t,e){if(typeof t!="function")throw Error(te(191,t));t.call(e)}function q_(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)X_(n[t],e)}function Zo(t,e){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&t)===t){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(o){ut(e,e.return,o)}}function Oa(t,e,n){try{var i=e.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&t)===t){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,a=e;var l=n;try{o()}catch(c){ut(a,l,c)}}}i=i.next}while(i!==s)}}catch(c){ut(e,e.return,c)}}function j_(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{q_(e,n)}catch(i){ut(t,t.return,i)}}}function Y_(t,e,n){n.props=us(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(i){ut(t,e,i)}}function es(t,e){try{var n=t.ref;if(n!==null){var i=t.stateNode;switch(t.tag){case 26:case 27:case 5:var a=i;break;default:a=i}typeof n=="function"?t.refCleanup=n(a):n.current=a}}catch(s){ut(t,e,s)}}function Rn(t,e){var n=t.ref,i=t.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){ut(t,e,a)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){ut(t,e,a)}else n.current=null}function Z_(t){var e=t.type,n=t.memoizedProps,i=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){ut(t,t.return,a)}}function Tm(t,e,n){try{var i=t.stateNode;nM(i,t.type,n,e),i[Sn]=e}catch(a){ut(t,t.return,a)}}function K_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27||t.tag===4}function Bu(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||K_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==27&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function od(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=uu));else if(i!==4&&i!==27&&(t=t.child,t!==null))for(od(t,e,n),t=t.sibling;t!==null;)od(t,e,n),t=t.sibling}function wc(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&i!==27&&(t=t.child,t!==null))for(wc(t,e,n),t=t.sibling;t!==null;)wc(t,e,n),t=t.sibling}var Oi=!1,Tt=!1,zu=!1,Am=typeof WeakSet=="function"?WeakSet:Set,Xt=null,Rm=!1;function Uy(t,e){if(t=t.containerInfo,gd=Bc,t=H0(t),yh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var r=0,o=-1,l=-1,c=0,d=0,p=t,f=null;t:for(;;){for(var h;p!==n||a!==0&&p.nodeType!==3||(o=r+a),p!==s||i!==0&&p.nodeType!==3||(l=r+i),p.nodeType===3&&(r+=p.nodeValue.length),(h=p.firstChild)!==null;)f=p,p=h;for(;;){if(p===t)break t;if(f===n&&++c===a&&(o=r),f===s&&++d===i&&(l=r),(h=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=h}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(_d={focusedElem:t,selectionRange:n},Bc=!1,Xt=e;Xt!==null;)if(e=Xt,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Xt=t;else for(;Xt!==null;){switch(e=Xt,s=e.alternate,t=e.flags,e.tag){case 0:break;case 11:case 15:break;case 1:if(t&1024&&s!==null){t=void 0,n=e,a=s.memoizedProps,s=s.memoizedState,i=n.stateNode;try{var x=us(n.type,a,n.elementType===n.type);t=i.getSnapshotBeforeUpdate(x,s),i.__reactInternalSnapshotBeforeUpdate=t}catch(T){ut(n,n.return,T)}}break;case 3:if(t&1024){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)xd(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":xd(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(t&1024)throw Error(te(163))}if(t=e.sibling,t!==null){t.return=e.return,Xt=t;break}Xt=e.return}return x=Rm,Rm=!1,x}function Q_(t,e,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:wi(t,n),i&4&&Zo(5,n);break;case 1:if(wi(t,n),i&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(o){ut(n,n.return,o)}else{var a=us(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(a,e,t.__reactInternalSnapshotBeforeUpdate)}catch(o){ut(n,n.return,o)}}i&64&&j_(n),i&512&&es(n,n.return);break;case 3:if(wi(t,n),i&64&&(i=n.updateQueue,i!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{q_(i,t)}catch(o){ut(n,n.return,o)}}break;case 26:wi(t,n),i&512&&es(n,n.return);break;case 27:case 5:wi(t,n),e===null&&i&4&&Z_(n),i&512&&es(n,n.return);break;case 12:wi(t,n);break;case 13:wi(t,n),i&4&&ev(t,n);break;case 22:if(a=n.memoizedState!==null||Oi,!a){e=e!==null&&e.memoizedState!==null||Tt;var s=Oi,r=Tt;Oi=a,(Tt=e)&&!r?ca(t,n,(n.subtreeFlags&8772)!==0):wi(t,n),Oi=s,Tt=r}i&512&&(n.memoizedProps.mode==="manual"?es(n,n.return):Rn(n,n.return));break;default:wi(t,n)}}function J_(t){var e=t.alternate;e!==null&&(t.alternate=null,J_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&mh(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Nt=null,En=!1;function Ri(t,e,n){for(n=n.child;n!==null;)$_(t,e,n),n=n.sibling}function $_(t,e,n){if(Cn&&typeof Cn.onCommitFiberUnmount=="function")try{Cn.onCommitFiberUnmount(Go,n)}catch{}switch(n.tag){case 26:Tt||Rn(n,e),Ri(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Tt||Rn(n,e);var i=Nt,a=En;for(Nt=n.stateNode,Ri(t,e,n),n=n.stateNode,e=n.attributes;e.length;)n.removeAttributeNode(e[0]);mh(n),Nt=i,En=a;break;case 5:Tt||Rn(n,e);case 6:a=Nt;var s=En;if(Nt=null,Ri(t,e,n),Nt=a,En=s,Nt!==null)if(En)try{t=Nt,i=n.stateNode,t.nodeType===8?t.parentNode.removeChild(i):t.removeChild(i)}catch(r){ut(n,e,r)}else try{Nt.removeChild(n.stateNode)}catch(r){ut(n,e,r)}break;case 18:Nt!==null&&(En?(e=Nt,n=n.stateNode,e.nodeType===8?Qu(e.parentNode,n):e.nodeType===1&&Qu(e,n),Lo(e)):Qu(Nt,n.stateNode));break;case 4:i=Nt,a=En,Nt=n.stateNode.containerInfo,En=!0,Ri(t,e,n),Nt=i,En=a;break;case 0:case 11:case 14:case 15:Tt||Oa(2,n,e),Tt||Oa(4,n,e),Ri(t,e,n);break;case 1:Tt||(Rn(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Y_(n,e,i)),Ri(t,e,n);break;case 21:Ri(t,e,n);break;case 22:Tt||Rn(n,e),Tt=(i=Tt)||n.memoizedState!==null,Ri(t,e,n),Tt=i;break;default:Ri(t,e,n)}}function ev(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Lo(t)}catch(n){ut(e,e.return,n)}}function Ly(t){switch(t.tag){case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Am),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Am),e;default:throw Error(te(435,t.tag))}}function Hu(t,e){var n=Ly(t);e.forEach(function(i){var a=qy.bind(null,t,i);n.has(i)||(n.add(i),i.then(a,a))})}function Fn(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],s=t,r=e,o=r;e:for(;o!==null;){switch(o.tag){case 27:case 5:Nt=o.stateNode,En=!1;break e;case 3:Nt=o.stateNode.containerInfo,En=!0;break e;case 4:Nt=o.stateNode.containerInfo,En=!0;break e}o=o.return}if(Nt===null)throw Error(te(160));$_(s,r,a),Nt=null,En=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(e.subtreeFlags&13878)for(e=e.child;e!==null;)tv(e,t),e=e.sibling}var ti=null;function tv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Fn(e,t),Bn(t),i&4&&(Oa(3,t,t.return),Zo(3,t),Oa(5,t,t.return));break;case 1:Fn(e,t),Bn(t),i&512&&(Tt||n===null||Rn(n,n.return)),i&64&&Oi&&(t=t.updateQueue,t!==null&&(i=t.callbacks,i!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=ti;if(Fn(e,t),Bn(t),i&512&&(Tt||n===null||Rn(n,n.return)),i&4){var s=n!==null?n.memoizedState:null;if(i=t.memoizedState,n===null)if(i===null)if(t.stateNode===null){e:{i=t.type,n=t.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":s=a.getElementsByTagName("title")[0],(!s||s[So]||s[cn]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=a.createElement(i),a.head.insertBefore(s,a.querySelector("head > title"))),en(s,i,n),s[cn]=t,qt(s),i=s;break e;case"link":var r=Wm("link","href",a).get(i+(n.href||""));if(r){for(var o=0;o<r.length;o++)if(s=r[o],s.getAttribute("href")===(n.href==null?null:n.href)&&s.getAttribute("rel")===(n.rel==null?null:n.rel)&&s.getAttribute("title")===(n.title==null?null:n.title)&&s.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(o,1);break t}}s=a.createElement(i),en(s,i,n),a.head.appendChild(s);break;case"meta":if(r=Wm("meta","content",a).get(i+(n.content||""))){for(o=0;o<r.length;o++)if(s=r[o],s.getAttribute("content")===(n.content==null?null:""+n.content)&&s.getAttribute("name")===(n.name==null?null:n.name)&&s.getAttribute("property")===(n.property==null?null:n.property)&&s.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&s.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(o,1);break t}}s=a.createElement(i),en(s,i,n),a.head.appendChild(s);break;default:throw Error(te(468,i))}s[cn]=t,qt(s),i=s}t.stateNode=i}else Xm(a,t.type,t.stateNode);else t.stateNode=Vm(a,i,t.memoizedProps);else s!==i?(s===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):s.count--,i===null?Xm(a,t.type,t.stateNode):Vm(a,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Tm(t,t.memoizedProps,n.memoizedProps)}break;case 27:if(i&4&&t.alternate===null){a=t.stateNode,s=t.memoizedProps;try{for(var l=a.firstChild;l;){var c=l.nextSibling,d=l.nodeName;l[So]||d==="HEAD"||d==="BODY"||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&l.rel.toLowerCase()==="stylesheet"||a.removeChild(l),l=c}for(var p=t.type,f=a.attributes;f.length;)a.removeAttributeNode(f[0]);en(a,p,s),a[cn]=t,a[Sn]=s}catch(x){ut(t,t.return,x)}}case 5:if(Fn(e,t),Bn(t),i&512&&(Tt||n===null||Rn(n,n.return)),t.flags&32){a=t.stateNode;try{dr(a,"")}catch(x){ut(t,t.return,x)}}i&4&&t.stateNode!=null&&(a=t.memoizedProps,Tm(t,a,n!==null?n.memoizedProps:a)),i&1024&&(zu=!0);break;case 6:if(Fn(e,t),Bn(t),i&4){if(t.stateNode===null)throw Error(te(162));i=t.memoizedProps,n=t.stateNode;try{n.nodeValue=i}catch(x){ut(t,t.return,x)}}break;case 3:if(ic=null,a=ti,ti=Oc(e.containerInfo),Fn(e,t),ti=a,Bn(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Lo(e.containerInfo)}catch(x){ut(t,t.return,x)}zu&&(zu=!1,nv(t));break;case 4:i=ti,ti=Oc(t.stateNode.containerInfo),Fn(e,t),Bn(t),ti=i;break;case 12:Fn(e,t),Bn(t);break;case 13:Fn(e,t),Bn(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Yh=_i()),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Hu(t,i)));break;case 22:if(i&512&&(Tt||n===null||Rn(n,n.return)),l=t.memoizedState!==null,c=n!==null&&n.memoizedState!==null,d=Oi,p=Tt,Oi=d||l,Tt=p||c,Fn(e,t),Tt=p,Oi=d,Bn(t),e=t.stateNode,e._current=t,e._visibility&=-3,e._visibility|=e._pendingVisibility&2,i&8192&&(e._visibility=l?e._visibility&-2:e._visibility|1,l&&(e=Oi||Tt,n===null||c||e||Bs(t)),t.memoizedProps===null||t.memoizedProps.mode!=="manual"))e:for(n=null,e=t;;){if(e.tag===5||e.tag===26||e.tag===27){if(n===null){c=n=e;try{if(a=c.stateNode,l)s=a.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none";else{r=c.stateNode,o=c.memoizedProps.style;var h=o!=null&&o.hasOwnProperty("display")?o.display:null;r.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(x){ut(c,c.return,x)}}}else if(e.tag===6){if(n===null){c=e;try{c.stateNode.nodeValue=l?"":c.memoizedProps}catch(x){ut(c,c.return,x)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}i&4&&(i=t.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,Hu(t,n))));break;case 19:Fn(e,t),Bn(t),i&4&&(i=t.updateQueue,i!==null&&(t.updateQueue=null,Hu(t,i)));break;case 21:break;default:Fn(e,t),Bn(t)}}function Bn(t){var e=t.flags;if(e&2){try{if(t.tag!==27){e:{for(var n=t.return;n!==null;){if(K_(n)){var i=n;break e}n=n.return}throw Error(te(160))}switch(i.tag){case 27:var a=i.stateNode,s=Bu(t);wc(t,s,a);break;case 5:var r=i.stateNode;i.flags&32&&(dr(r,""),i.flags&=-33);var o=Bu(t);wc(t,o,r);break;case 3:case 4:var l=i.stateNode.containerInfo,c=Bu(t);od(t,c,l);break;default:throw Error(te(161))}}}catch(d){ut(t,t.return,d)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function nv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;nv(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function wi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Q_(t,e.alternate,e),e=e.sibling}function Bs(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:Oa(4,e,e.return),Bs(e);break;case 1:Rn(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&Y_(e,e.return,n),Bs(e);break;case 26:case 27:case 5:Rn(e,e.return),Bs(e);break;case 22:Rn(e,e.return),e.memoizedState===null&&Bs(e);break;default:Bs(e)}t=t.sibling}}function ca(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var i=e.alternate,a=t,s=e,r=s.flags;switch(s.tag){case 0:case 11:case 15:ca(a,s,n),Zo(4,s);break;case 1:if(ca(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(c){ut(i,i.return,c)}if(i=s,a=i.updateQueue,a!==null){var o=i.stateNode;try{var l=a.shared.hiddenCallbacks;if(l!==null)for(a.shared.hiddenCallbacks=null,a=0;a<l.length;a++)X_(l[a],o)}catch(c){ut(i,i.return,c)}}n&&r&64&&j_(s),es(s,s.return);break;case 26:case 27:case 5:ca(a,s,n),n&&i===null&&r&4&&Z_(s),es(s,s.return);break;case 12:ca(a,s,n);break;case 13:ca(a,s,n),n&&r&4&&ev(a,s);break;case 22:s.memoizedState===null&&ca(a,s,n),es(s,s.return);break;default:ca(a,s,n)}e=e.sibling}}function Vh(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&qo(n))}function Wh(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&qo(t))}function na(t,e,n,i){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)iv(t,e,n,i),e=e.sibling}function iv(t,e,n,i){var a=e.flags;switch(e.tag){case 0:case 11:case 15:na(t,e,n,i),a&2048&&Zo(9,e);break;case 3:na(t,e,n,i),a&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&qo(t)));break;case 12:if(a&2048){na(t,e,n,i),t=e.stateNode;try{var s=e.memoizedProps,r=s.id,o=s.onPostCommit;typeof o=="function"&&o(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(l){ut(e,e.return,l)}}else na(t,e,n,i);break;case 23:break;case 22:s=e.stateNode,e.memoizedState!==null?s._visibility&4?na(t,e,n,i):po(t,e):s._visibility&4?na(t,e,n,i):(s._visibility|=4,zs(t,e,n,i,(e.subtreeFlags&10256)!==0)),a&2048&&Vh(e.alternate,e);break;case 24:na(t,e,n,i),a&2048&&Wh(e.alternate,e);break;default:na(t,e,n,i)}}function zs(t,e,n,i,a){for(a=a&&(e.subtreeFlags&10256)!==0,e=e.child;e!==null;){var s=t,r=e,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:zs(s,r,o,l,a),Zo(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&4?zs(s,r,o,l,a):po(s,r):(d._visibility|=4,zs(s,r,o,l,a)),a&&c&2048&&Vh(r.alternate,r);break;case 24:zs(s,r,o,l,a),a&&c&2048&&Wh(r.alternate,r);break;default:zs(s,r,o,l,a)}e=e.sibling}}function po(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,i=e,a=i.flags;switch(i.tag){case 22:po(n,i),a&2048&&Vh(i.alternate,i);break;case 24:po(n,i),a&2048&&Wh(i.alternate,i);break;default:po(n,i)}e=e.sibling}}var Qr=8192;function bs(t){if(t.subtreeFlags&Qr)for(t=t.child;t!==null;)av(t),t=t.sibling}function av(t){switch(t.tag){case 26:bs(t),t.flags&Qr&&t.memoizedState!==null&&yM(ti,t.memoizedState,t.memoizedProps);break;case 5:bs(t);break;case 3:case 4:var e=ti;ti=Oc(t.stateNode.containerInfo),bs(t),ti=e;break;case 22:t.memoizedState===null&&(e=t.alternate,e!==null&&e.memoizedState!==null?(e=Qr,Qr=16777216,bs(t),Qr=e):bs(t));break;default:bs(t)}}function sv(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Fr(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Xt=i,ov(i,t)}sv(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)rv(t),t=t.sibling}function rv(t){switch(t.tag){case 0:case 11:case 15:Fr(t),t.flags&2048&&Oa(9,t,t.return);break;case 3:Fr(t);break;case 12:Fr(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&4&&(t.return===null||t.return.tag!==13)?(e._visibility&=-5,ec(t)):Fr(t);break;default:Fr(t)}}function ec(t){var e=t.deletions;if(t.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var i=e[n];Xt=i,ov(i,t)}sv(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Oa(8,e,e.return),ec(e);break;case 22:n=e.stateNode,n._visibility&4&&(n._visibility&=-5,ec(e));break;default:ec(e)}t=t.sibling}}function ov(t,e){for(;Xt!==null;){var n=Xt;switch(n.tag){case 0:case 11:case 15:Oa(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:qo(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,Xt=i;else e:for(n=t;Xt!==null;){i=Xt;var a=i.sibling,s=i.return;if(J_(i),i===n){Xt=null;break e}if(a!==null){a.return=s,Xt=a;break e}Xt=s}}}function Py(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,e,n,i){return new Py(t,e,n,i)}function Xh(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ra(t,e){var n=t.alternate;return n===null?(n=jn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&31457280,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function lv(t,e){t.flags&=31457282;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function tc(t,e,n,i,a,s){var r=0;if(i=t,typeof t=="function")Xh(t)&&(r=1);else if(typeof t=="string")r=xM(t,n,gi.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case ks:return as(n.children,a,s,e);case c0:r=8,a|=24;break;case Df:return t=jn(12,n,e,a|2),t.elementType=Df,t.lanes=s,t;case Nf:return t=jn(13,n,e,a),t.elementType=Nf,t.lanes=s,t;case Uf:return t=jn(19,n,e,a),t.elementType=Uf,t.lanes=s,t;case f0:return cv(n,a,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case sS:case Bi:r=10;break e;case u0:r=9;break e;case dh:r=11;break e;case hh:r=14;break e;case ua:r=16,i=null;break e}r=29,n=Error(te(130,t===null?"null":typeof t,"")),i=null}return e=jn(r,n,e,a),e.elementType=t,e.type=i,e.lanes=s,e}function as(t,e,n,i){return t=jn(7,t,i,e),t.lanes=n,t}function cv(t,e,n,i){t=jn(22,t,i,e),t.elementType=f0,t.lanes=n;var a={_visibility:1,_pendingVisibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null,_current:null,detach:function(){var s=a._current;if(s===null)throw Error(te(456));if(!(a._pendingVisibility&2)){var r=La(s,2);r!==null&&(a._pendingVisibility|=2,pn(r,s,2))}},attach:function(){var s=a._current;if(s===null)throw Error(te(456));if(a._pendingVisibility&2){var r=La(s,2);r!==null&&(a._pendingVisibility&=-3,pn(r,s,2))}}};return t.stateNode=a,t}function Gu(t,e,n){return t=jn(6,t,null,e),t.lanes=n,t}function ku(t,e,n){return e=jn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Ci(t){t.flags|=4}function wm(t,e){if(e.type!=="stylesheet"||e.state.loading&4)t.flags&=-16777217;else if(t.flags|=16777216,!Dv(e)){if(e=Zn.current,e!==null&&((Ze&4194176)===Ze?vi!==null:(Ze&62914560)!==Ze&&!(Ze&536870912)||e!==vi))throw ro=Xf,Z0;t.flags|=8192}}function gl(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?v0():536870912,t.lanes|=e,gr|=e)}function Br(t,e){if(!$e)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Mt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&31457280,i|=a.flags&31457280,a.return=t,a=a.sibling;else for(a=t.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=t,a=a.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function Oy(t,e,n){var i=e.pendingProps;switch(Th(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mt(e),null;case 1:return Mt(e),null;case 3:return n=e.stateNode,i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),Wi(It),ur(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(Or(e)?Ci(e):t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ni!==null&&(dd(ni),ni=null))),Mt(e),null;case 26:return n=e.memoizedState,t===null?(Ci(e),n!==null?(Mt(e),wm(e,n)):(Mt(e),e.flags&=-16777217)):n?n!==t.memoizedState?(Ci(e),Mt(e),wm(e,n)):(Mt(e),e.flags&=-16777217):(t.memoizedProps!==i&&Ci(e),Mt(e),e.flags&=-16777217),null;case 27:pc(e),n=Ea.current;var a=e.type;if(t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ci(e);else{if(!i){if(e.stateNode===null)throw Error(te(166));return Mt(e),null}t=gi.current,Or(e)?am(e):(t=Rv(a,i,n),e.stateNode=t,Ci(e))}return Mt(e),null;case 5:if(pc(e),n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==i&&Ci(e);else{if(!i){if(e.stateNode===null)throw Error(te(166));return Mt(e),null}if(t=gi.current,Or(e))am(e);else{switch(a=Pc(Ea.current),t){case 1:t=a.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:t=a.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":t=a.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":t=a.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild);break;case"select":t=typeof i.is=="string"?a.createElement("select",{is:i.is}):a.createElement("select"),i.multiple?t.multiple=!0:i.size&&(t.size=i.size);break;default:t=typeof i.is=="string"?a.createElement(n,{is:i.is}):a.createElement(n)}}t[cn]=e,t[Sn]=i;e:for(a=e.child;a!==null;){if(a.tag===5||a.tag===6)t.appendChild(a.stateNode);else if(a.tag!==4&&a.tag!==27&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break e;for(;a.sibling===null;){if(a.return===null||a.return===e)break e;a=a.return}a.sibling.return=a.return,a=a.sibling}e.stateNode=t;e:switch(en(t,n,i),n){case"button":case"input":case"select":case"textarea":t=!!i.autoFocus;break e;case"img":t=!0;break e;default:t=!1}t&&Ci(e)}}return Mt(e),e.flags&=-16777217,null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==i&&Ci(e);else{if(typeof i!="string"&&e.stateNode===null)throw Error(te(166));if(t=Ea.current,Or(e)){if(t=e.stateNode,n=e.memoizedProps,i=null,a=hn,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}t[cn]=e,t=!!(t.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Ev(t.nodeValue,n)),t||os(e)}else t=Pc(t).createTextNode(i),t[cn]=e,e.stateNode=t}return Mt(e),null;case 13:if(i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(a=Or(e),i!==null&&i.dehydrated!==null){if(t===null){if(!a)throw Error(te(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(te(317));a[cn]=e}else Xo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Mt(e),a=!1}else ni!==null&&(dd(ni),ni=null),a=!0;if(!a)return e.flags&256?(Gi(e),e):(Gi(e),null)}if(Gi(e),e.flags&128)return e.lanes=n,e;if(n=i!==null,t=t!==null&&t.memoizedState!==null,n){i=e.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool);var s=null;i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)}return n!==t&&n&&(e.child.flags|=8192),gl(e,e.updateQueue),Mt(e),null;case 4:return ur(),t===null&&Qh(e.stateNode.containerInfo),Mt(e),null;case 10:return Wi(e.type),Mt(e),null;case 19:if(Yt(Ft),a=e.memoizedState,a===null)return Mt(e),null;if(i=(e.flags&128)!==0,s=a.rendering,s===null)if(i)Br(a,!1);else{if(At!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(s=Mc(t),s!==null){for(e.flags|=128,Br(a,!1),t=s.updateQueue,e.updateQueue=t,gl(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)lv(n,t),n=n.sibling;return vt(Ft,Ft.current&1|2),e.child}t=t.sibling}a.tail!==null&&_i()>Cc&&(e.flags|=128,i=!0,Br(a,!1),e.lanes=4194304)}else{if(!i)if(t=Mc(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,gl(e,t),Br(a,!0),a.tail===null&&a.tailMode==="hidden"&&!s.alternate&&!$e)return Mt(e),null}else 2*_i()-a.renderingStartTime>Cc&&n!==536870912&&(e.flags|=128,i=!0,Br(a,!1),e.lanes=4194304);a.isBackwards?(s.sibling=e.child,e.child=s):(t=a.last,t!==null?t.sibling=s:e.child=s,a.last=s)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=_i(),e.sibling=null,t=Ft.current,vt(Ft,i?t&1|2:t&1),e):(Mt(e),null);case 22:case 23:return Gi(e),Ah(),i=e.memoizedState!==null,t!==null?t.memoizedState!==null!==i&&(e.flags|=8192):i&&(e.flags|=8192),i?n&536870912&&!(e.flags&128)&&(Mt(e),e.subtreeFlags&6&&(e.flags|=8192)):Mt(e),n=e.updateQueue,n!==null&&gl(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),i=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(i=e.memoizedState.cachePool.pool),i!==n&&(e.flags|=2048),t!==null&&Yt(is),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Wi(It),Mt(e),null;case 25:return null}throw Error(te(156,e.tag))}function Iy(t,e){switch(Th(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Wi(It),ur(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return pc(e),null;case 13:if(Gi(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(te(340));Xo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Yt(Ft),null;case 4:return ur(),null;case 10:return Wi(e.type),null;case 22:case 23:return Gi(e),Ah(),t!==null&&Yt(is),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Wi(It),null;case 25:return null;default:return null}}function uv(t,e){switch(Th(e),e.tag){case 3:Wi(It),ur();break;case 26:case 27:case 5:pc(e);break;case 4:ur();break;case 13:Gi(e);break;case 19:Yt(Ft);break;case 10:Wi(e.type);break;case 22:case 23:Gi(e),Ah(),t!==null&&Yt(is);break;case 24:Wi(It)}}var Fy={getCacheForType:function(t){var e=un(It),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n}},By=typeof WeakMap=="function"?WeakMap:Map,Et=0,ht=null,Ge=null,Ze=0,dt=0,Tn=null,Ii=!1,Ar=!1,qh=!1,Qi=0,At=0,Ia=0,ss=0,jh=0,Yn=0,gr=0,mo=null,di=null,ld=!1,Yh=0,Cc=1/0,Dc=null,wa=null,_l=!1,Ja=null,go=0,cd=0,ud=null,_o=0,fd=null;function Nn(){if(Et&2&&Ze!==0)return Ze&-Ze;if(Ie.T!==null){var t=pr;return t!==0?t:Kh()}return M0()}function fv(){Yn===0&&(Yn=!(Ze&536870912)||$e?_0():536870912);var t=Zn.current;return t!==null&&(t.flags|=32),Yn}function pn(t,e,n){(t===ht&&dt===2||t.cancelPendingCommit!==null)&&(_r(t,0),Fi(t,Ze,Yn,!1)),Vo(t,n),(!(Et&2)||t!==ht)&&(t===ht&&(!(Et&2)&&(ss|=n),At===4&&Fi(t,Ze,Yn,!1)),Ei(t))}function dv(t,e,n){if(Et&6)throw Error(te(327));var i=!n&&(e&60)===0&&(e&t.expiredLanes)===0||ko(t,e),a=i?Gy(t,e):Vu(t,e,!0),s=i;do{if(a===0){Ar&&!i&&Fi(t,e,0,!1);break}else if(a===6)Fi(t,e,0,!Ii);else{if(n=t.current.alternate,s&&!zy(n)){a=Vu(t,e,!1),s=!1;continue}if(a===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;a=mo;var l=o.current.memoizedState.isDehydrated;if(l&&(_r(o,r).flags|=256),r=Vu(o,r,!1),r!==2){if(qh&&!l){o.errorRecoveryDisabledLanes|=s,ss|=s,a=4;break e}s=di,di=a,s!==null&&dd(s)}a=r}if(s=!1,a!==2)continue}}if(a===1){_r(t,0),Fi(t,e,0,!0);break}e:{switch(i=t,a){case 0:case 1:throw Error(te(345));case 4:if((e&4194176)===e){Fi(i,e,Yn,!Ii);break e}break;case 2:di=null;break;case 3:case 5:break;default:throw Error(te(329))}if(i.finishedWork=n,i.finishedLanes=e,(e&62914560)===e&&(s=Yh+300-_i(),10<s)){if(Fi(i,e,Yn,!Ii),Jc(i,0)!==0)break e;i.timeoutHandle=Av(Cm.bind(null,i,n,di,Dc,ld,e,Yn,ss,gr,Ii,2,-0,0),s);break e}Cm(i,n,di,Dc,ld,e,Yn,ss,gr,Ii,0,-0,0)}}break}while(!0);Ei(t)}function dd(t){di===null?di=t:di.push.apply(di,t)}function Cm(t,e,n,i,a,s,r,o,l,c,d,p,f){var h=e.subtreeFlags;if((h&8192||(h&16785408)===16785408)&&(Co={stylesheets:null,count:0,unsuspend:SM},av(e),e=MM(),e!==null)){t.cancelPendingCommit=e(Nm.bind(null,t,n,i,a,r,o,l,1,p,f)),Fi(t,s,r,!c);return}Nm(t,n,i,a,r,o,l,d,p,f)}function zy(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!Un(s(),a))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Fi(t,e,n,i){e&=~jh,e&=~ss,t.suspendedLanes|=e,t.pingedLanes&=~e,i&&(t.warmLanes|=e),i=t.expirationTimes;for(var a=e;0<a;){var s=31-Dn(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&x0(t,n,e)}function lu(){return Et&6?!0:(Ko(0),!1)}function Zh(){if(Ge!==null){if(dt===0)var t=Ge.return;else t=Ge,ki=ys=null,Lh(t),ir=null,To=0,t=Ge;for(;t!==null;)uv(t.alternate,t),t=t.return;Ge=null}}function _r(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,aM(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Zh(),ht=t,Ge=n=Ra(t.current,null),Ze=e,dt=0,Tn=null,Ii=!1,Ar=ko(t,e),qh=!1,gr=Yn=jh=ss=Ia=At=0,di=mo=null,ld=!1,e&8&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var a=31-Dn(i),s=1<<a;e|=t[a],i&=~s}return Qi=e,nu(),n}function hv(t,e){He=null,Ie.H=Si,e===so?(e=om(),dt=3):e===Z0?(e=om(),dt=4):dt=e===B_?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Tn=e,Ge===null&&(At=1,Ac(t,qn(e,t.current)))}function pv(){var t=Ie.H;return Ie.H=Si,t===null?Si:t}function mv(){var t=Ie.A;return Ie.A=Fy,t}function hd(){At=4,Ii||(Ze&4194176)!==Ze&&Zn.current!==null||(Ar=!0),!(Ia&134217727)&&!(ss&134217727)||ht===null||Fi(ht,Ze,Yn,!1)}function Vu(t,e,n){var i=Et;Et|=2;var a=pv(),s=mv();(ht!==t||Ze!==e)&&(Dc=null,_r(t,e)),e=!1;var r=At;e:do try{if(dt!==0&&Ge!==null){var o=Ge,l=Tn;switch(dt){case 8:Zh(),r=6;break e;case 3:case 2:case 6:Zn.current===null&&(e=!0);var c=dt;if(dt=0,Tn=null,Js(t,o,l,c),n&&Ar){r=0;break e}break;default:c=dt,dt=0,Tn=null,Js(t,o,l,c)}}Hy(),r=At;break}catch(d){hv(t,d)}while(!0);return e&&t.shellSuspendCounter++,ki=ys=null,Et=i,Ie.H=a,Ie.A=s,Ge===null&&(ht=null,Ze=0,nu()),r}function Hy(){for(;Ge!==null;)gv(Ge)}function Gy(t,e){var n=Et;Et|=2;var i=pv(),a=mv();ht!==t||Ze!==e?(Dc=null,Cc=_i()+500,_r(t,e)):Ar=ko(t,e);e:do try{if(dt!==0&&Ge!==null){e=Ge;var s=Tn;t:switch(dt){case 1:dt=0,Tn=null,Js(t,e,s,1);break;case 2:if(rm(s)){dt=0,Tn=null,Dm(e);break}e=function(){dt===2&&ht===t&&(dt=7),Ei(t)},s.then(e,e);break e;case 3:dt=7;break e;case 4:dt=5;break e;case 7:rm(s)?(dt=0,Tn=null,Dm(e)):(dt=0,Tn=null,Js(t,e,s,7));break;case 5:var r=null;switch(Ge.tag){case 26:r=Ge.memoizedState;case 5:case 27:var o=Ge;if(!r||Dv(r)){dt=0,Tn=null;var l=o.sibling;if(l!==null)Ge=l;else{var c=o.return;c!==null?(Ge=c,cu(c)):Ge=null}break t}}dt=0,Tn=null,Js(t,e,s,5);break;case 6:dt=0,Tn=null,Js(t,e,s,6);break;case 8:Zh(),At=6;break e;default:throw Error(te(462))}}ky();break}catch(d){hv(t,d)}while(!0);return ki=ys=null,Ie.H=i,Ie.A=a,Et=n,Ge!==null?0:(ht=null,Ze=0,nu(),At)}function ky(){for(;Ge!==null&&!uS();)gv(Ge)}function gv(t){var e=V_(t.alternate,t,Qi);t.memoizedProps=t.pendingProps,e===null?cu(t):Ge=e}function Dm(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=ym(n,e,e.pendingProps,e.type,void 0,Ze);break;case 11:e=ym(n,e,e.pendingProps,e.type.render,e.ref,Ze);break;case 5:Lh(e);default:uv(n,e),e=Ge=lv(e,Qi),e=V_(n,e,Qi)}t.memoizedProps=t.pendingProps,e===null?cu(t):Ge=e}function Js(t,e,n,i){ki=ys=null,Lh(e),ir=null,To=0;var a=e.return;try{if(Dy(t,a,e,n,Ze)){At=1,Ac(t,qn(n,t.current)),Ge=null;return}}catch(s){if(a!==null)throw Ge=a,s;At=1,Ac(t,qn(n,t.current)),Ge=null;return}e.flags&32768?($e||i===1?t=!0:Ar||Ze&536870912?t=!1:(Ii=t=!0,(i===2||i===3||i===6)&&(i=Zn.current,i!==null&&i.tag===13&&(i.flags|=16384))),_v(e,t)):cu(e)}function cu(t){var e=t;do{if(e.flags&32768){_v(e,Ii);return}t=e.return;var n=Oy(e.alternate,e,Qi);if(n!==null){Ge=n;return}if(e=e.sibling,e!==null){Ge=e;return}Ge=e=t}while(e!==null);At===0&&(At=5)}function _v(t,e){do{var n=Iy(t.alternate,t);if(n!==null){n.flags&=32767,Ge=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){Ge=t;return}Ge=t=n}while(t!==null);At=6,Ge=null}function Nm(t,e,n,i,a,s,r,o,l,c){var d=Ie.T,p=pt.p;try{pt.p=2,Ie.T=null,Vy(t,e,n,i,p,a,s,r,o,l,c)}finally{Ie.T=d,pt.p=p}}function Vy(t,e,n,i,a,s,r,o){do or();while(Ja!==null);if(Et&6)throw Error(te(327));var l=t.finishedWork;if(i=t.finishedLanes,l===null)return null;if(t.finishedWork=null,t.finishedLanes=0,l===t.current)throw Error(te(177));t.callbackNode=null,t.callbackPriority=0,t.cancelPendingCommit=null;var c=l.lanes|l.childLanes;if(c|=Mh,yS(t,i,c,s,r,o),t===ht&&(Ge=ht=null,Ze=0),!(l.subtreeFlags&10256)&&!(l.flags&10256)||_l||(_l=!0,cd=c,ud=n,jy(mc,function(){return or(),null})),n=(l.flags&15990)!==0,l.subtreeFlags&15990||n?(n=Ie.T,Ie.T=null,s=pt.p,pt.p=2,r=Et,Et|=4,Uy(t,l),tv(l,t),hy(_d,t.containerInfo),Bc=!!gd,_d=gd=null,t.current=l,Q_(t,l.alternate,l),fS(),Et=r,pt.p=s,Ie.T=n):t.current=l,_l?(_l=!1,Ja=t,go=i):vv(t,c),c=t.pendingLanes,c===0&&(wa=null),gS(l.stateNode),Ei(t),e!==null)for(a=t.onRecoverableError,l=0;l<e.length;l++)c=e[l],a(c.value,{componentStack:c.stack});return go&3&&or(),c=t.pendingLanes,i&4194218&&c&42?t===fd?_o++:(_o=0,fd=t):_o=0,Ko(0),null}function vv(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,qo(e)))}function or(){if(Ja!==null){var t=Ja,e=cd;cd=0;var n=y0(go),i=Ie.T,a=pt.p;try{if(pt.p=32>n?32:n,Ie.T=null,Ja===null)var s=!1;else{n=ud,ud=null;var r=Ja,o=go;if(Ja=null,go=0,Et&6)throw Error(te(331));var l=Et;if(Et|=4,rv(r.current),iv(r,r.current,o,n),Et=l,Ko(0,!1),Cn&&typeof Cn.onPostCommitFiberRoot=="function")try{Cn.onPostCommitFiberRoot(Go,r)}catch{}s=!0}return s}finally{pt.p=a,Ie.T=i,vv(t,e)}}return!1}function Um(t,e,n){e=qn(n,e),e=Jf(t.stateNode,e,2),t=Aa(t,e,2),t!==null&&(Vo(t,2),Ei(t))}function ut(t,e,n){if(t.tag===3)Um(t,t,n);else for(;e!==null;){if(e.tag===3){Um(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(wa===null||!wa.has(i))){t=qn(n,t),n=I_(2),i=Aa(e,n,2),i!==null&&(F_(n,i,e,t),Vo(i,2),Ei(i));break}}e=e.return}}function Wu(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new By;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(n)||(qh=!0,a.add(n),t=Wy.bind(null,t,e,n),e.then(t,t))}function Wy(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,ht===t&&(Ze&n)===n&&(At===4||At===3&&(Ze&62914560)===Ze&&300>_i()-Yh?!(Et&2)&&_r(t,0):jh|=n,gr===Ze&&(gr=0)),Ei(t)}function xv(t,e){e===0&&(e=v0()),t=La(t,e),t!==null&&(Vo(t,e),Ei(t))}function Xy(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),xv(t,n)}function qy(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,a=t.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=t.stateNode;break;case 22:i=t.stateNode._retryCache;break;default:throw Error(te(314))}i!==null&&i.delete(e),xv(t,n)}function jy(t,e){return ph(t,e)}var Nc=null,Hs=null,pd=!1,Uc=!1,Xu=!1,rs=0;function Ei(t){t!==Hs&&t.next===null&&(Hs===null?Nc=Hs=t:Hs=Hs.next=t),Uc=!0,pd||(pd=!0,Zy(Yy))}function Ko(t,e){if(!Xu&&Uc){Xu=!0;do for(var n=!1,i=Nc;i!==null;){if(t!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-Dn(42|t)+1)-1,s&=a&~(r&~o),s=s&201326677?s&201326677|1:s?s|2:0}s!==0&&(n=!0,Lm(i,s))}else s=Ze,s=Jc(i,i===ht?s:0),!(s&3)||ko(i,s)||(n=!0,Lm(i,s));i=i.next}while(n);Xu=!1}}function Yy(){Uc=pd=!1;var t=0;rs!==0&&(iM()&&(t=rs),rs=0);for(var e=_i(),n=null,i=Nc;i!==null;){var a=i.next,s=Sv(i,e);s===0?(i.next=null,n===null?Nc=a:n.next=a,a===null&&(Hs=n)):(n=i,(t!==0||s&3)&&(Uc=!0)),i=a}Ko(t)}function Sv(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,a=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-Dn(s),o=1<<r,l=a[r];l===-1?(!(o&n)||o&i)&&(a[r]=SS(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=ht,n=Ze,n=Jc(t,t===e?n:0),i=t.callbackNode,n===0||t===e&&dt===2||t.cancelPendingCommit!==null)return i!==null&&i!==null&&yu(i),t.callbackNode=null,t.callbackPriority=0;if(!(n&3)||ko(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(i!==null&&yu(i),y0(n)){case 2:case 8:n=m0;break;case 32:n=mc;break;case 268435456:n=g0;break;default:n=mc}return i=yv.bind(null,t),n=ph(n,i),t.callbackPriority=e,t.callbackNode=n,e}return i!==null&&i!==null&&yu(i),t.callbackPriority=2,t.callbackNode=null,2}function yv(t,e){var n=t.callbackNode;if(or()&&t.callbackNode!==n)return null;var i=Ze;return i=Jc(t,t===ht?i:0),i===0?null:(dv(t,i,e),Sv(t,_i()),t.callbackNode!=null&&t.callbackNode===n?yv.bind(null,t):null)}function Lm(t,e){if(or())return null;dv(t,e,!0)}function Zy(t){sM(function(){Et&6?ph(p0,t):t()})}function Kh(){return rs===0&&(rs=_0()),rs}function Pm(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Yl(""+t)}function Om(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function Ky(t,e,n,i,a){if(e==="submit"&&n&&n.stateNode===a){var s=Pm((a[Sn]||null).action),r=i.submitter;r&&(e=(e=r[Sn]||null)?Pm(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new $c("action","action",null,i,a);t.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(rs!==0){var l=r?Om(a,r):new FormData(a);Kf(n,{pending:!0,data:l,method:a.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=r?Om(a,r):new FormData(a),Kf(n,{pending:!0,data:l,method:a.method,action:s},s,l))},currentTarget:a}]})}}for(var qu=0;qu<nm.length;qu++){var ju=nm[qu],Qy=ju.toLowerCase(),Jy=ju[0].toUpperCase()+ju.slice(1);ri(Qy,"on"+Jy)}ri(k0,"onAnimationEnd");ri(V0,"onAnimationIteration");ri(W0,"onAnimationStart");ri("dblclick","onDoubleClick");ri("focusin","onFocus");ri("focusout","onBlur");ri(my,"onTransitionRun");ri(gy,"onTransitionStart");ri(_y,"onTransitionCancel");ri(X0,"onTransitionEnd");fr("onMouseEnter",["mouseout","mouseover"]);fr("onMouseLeave",["mouseout","mouseover"]);fr("onPointerEnter",["pointerout","pointerover"]);fr("onPointerLeave",["pointerout","pointerover"]);gs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));gs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));gs("onBeforeInput",["compositionend","keypress","textInput","paste"]);gs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));gs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ro="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),$y=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ro));function Mv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],a=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&a.isPropagationStopped())break e;s=o,a.currentTarget=c;try{s(a)}catch(d){Tc(d)}a.currentTarget=null,s=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&a.isPropagationStopped())break e;s=o,a.currentTarget=c;try{s(a)}catch(d){Tc(d)}a.currentTarget=null,s=l}}}}function Xe(t,e){var n=e[Ff];n===void 0&&(n=e[Ff]=new Set);var i=t+"__bubble";n.has(i)||(bv(e,t,2,!1),n.add(i))}function Yu(t,e,n){var i=0;e&&(i|=4),bv(n,t,i,e)}var vl="_reactListening"+Math.random().toString(36).slice(2);function Qh(t){if(!t[vl]){t[vl]=!0,b0.forEach(function(n){n!=="selectionchange"&&($y.has(n)||Yu(n,!1,t),Yu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[vl]||(e[vl]=!0,Yu("selectionchange",!1,e))}}function bv(t,e,n,i){switch(Ov(e)){case 2:var a=TM;break;case 8:a=AM;break;default:a=tp}n=a.bind(null,e,n,t),a=void 0,!Gf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?t.addEventListener(e,n,{capture:!0,passive:a}):t.addEventListener(e,n,!0):a!==void 0?t.addEventListener(e,n,{passive:a}):t.addEventListener(e,n,!1)}function Zu(t,e,n,i,a){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===a||o.nodeType===8&&o.parentNode===a)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&(l=r.stateNode.containerInfo,l===a||l.nodeType===8&&l.parentNode===a))return;r=r.return}for(;o!==null;){if(r=$a(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=s=r;continue e}o=o.parentNode}}i=i.return}N0(function(){var c=s,d=_h(n),p=[];e:{var f=q0.get(t);if(f!==void 0){var h=$c,x=t;switch(t){case"keypress":if(Kl(n)===0)break e;case"keydown":case"keyup":h=qS;break;case"focusin":x="focus",h=Au;break;case"focusout":x="blur",h=Au;break;case"beforeblur":case"afterblur":h=Au;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Wp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=PS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=ZS;break;case k0:case V0:case W0:h=FS;break;case X0:h=QS;break;case"scroll":case"scrollend":h=US;break;case"wheel":h=$S;break;case"copy":case"cut":case"paste":h=zS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=qp;break;case"toggle":case"beforetoggle":h=ty}var T=(e&4)!==0,_=!T&&(t==="scroll"||t==="scrollend"),u=T?f!==null?f+"Capture":null:f;T=[];for(var m=c,S;m!==null;){var y=m;if(S=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||S===null||u===null||(y=yo(m,u),y!=null&&T.push(wo(m,y,S))),_)break;m=m.return}0<T.length&&(f=new h(f,x,null,n,d),p.push({event:f,listeners:T}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",h=t==="mouseout"||t==="pointerout",f&&n!==Hf&&(x=n.relatedTarget||n.fromElement)&&($a(x)||x[Er]))break e;if((h||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,h?(x=n.relatedTarget||n.toElement,h=c,x=x?$a(x):null,x!==null&&(_=br(x),T=x.tag,x!==_||T!==5&&T!==27&&T!==6)&&(x=null)):(h=null,x=c),h!==x)){if(T=Wp,y="onMouseLeave",u="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(T=qp,y="onPointerLeave",u="onPointerEnter",m="pointer"),_=h==null?f:Kr(h),S=x==null?f:Kr(x),f=new T(y,m+"leave",h,n,d),f.target=_,f.relatedTarget=S,y=null,$a(d)===c&&(T=new T(u,m+"enter",x,n,d),T.target=S,T.relatedTarget=_,y=T),_=y,h&&x)t:{for(T=h,u=x,m=0,S=T;S;S=Es(S))m++;for(S=0,y=u;y;y=Es(y))S++;for(;0<m-S;)T=Es(T),m--;for(;0<S-m;)u=Es(u),S--;for(;m--;){if(T===u||u!==null&&T===u.alternate)break t;T=Es(T),u=Es(u)}T=null}else T=null;h!==null&&Im(p,f,h,T,!1),x!==null&&_!==null&&Im(p,_,x,T,!0)}}e:{if(f=c?Kr(c):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var A=Kp;else if(Zp(f))if(F0)A=fy;else{A=cy;var R=ly}else h=f.nodeName,!h||h.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&gh(c.elementType)&&(A=Kp):A=uy;if(A&&(A=A(t,c))){I0(p,A,n,d);break e}R&&R(t,f,c),t==="focusout"&&c&&f.type==="number"&&c.memoizedProps.value!=null&&zf(f,"number",f.value)}switch(R=c?Kr(c):window,t){case"focusin":(Zp(R)||R.contentEditable==="true")&&(qs=R,kf=c,ao=null);break;case"focusout":ao=kf=qs=null;break;case"mousedown":Vf=!0;break;case"contextmenu":case"mouseup":case"dragend":Vf=!1,tm(p,n,d);break;case"selectionchange":if(py)break;case"keydown":case"keyup":tm(p,n,d)}var g;if(Sh)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Xs?P0(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(L0&&n.locale!=="ko"&&(Xs||E!=="onCompositionStart"?E==="onCompositionEnd"&&Xs&&(g=U0()):(Sa=d,vh="value"in Sa?Sa.value:Sa.textContent,Xs=!0)),R=Lc(c,E),0<R.length&&(E=new Xp(E,t,null,n,d),p.push({event:E,listeners:R}),g?E.data=g:(g=O0(n),g!==null&&(E.data=g)))),(g=iy?ay(t,n):sy(t,n))&&(E=Lc(c,"onBeforeInput"),0<E.length&&(R=new Xp("onBeforeInput","beforeinput",null,n,d),p.push({event:R,listeners:E}),R.data=g)),Ky(p,t,c,n,d)}Mv(p,e)})}function wo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Lc(t,e){for(var n=e+"Capture",i=[];t!==null;){var a=t,s=a.stateNode;a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=yo(t,n),a!=null&&i.unshift(wo(t,a,s)),a=yo(t,e),a!=null&&i.push(wo(t,a,s))),t=t.return}return i}function Es(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Im(t,e,n,i,a){for(var s=e._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,a?(c=yo(n,s),c!=null&&r.unshift(wo(n,c,l))):a||(c=yo(n,s),c!=null&&r.push(wo(n,c,l)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var eM=/\r\n?/g,tM=/\u0000|\uFFFD/g;function Fm(t){return(typeof t=="string"?t:""+t).replace(eM,`
`).replace(tM,"")}function Ev(t,e){return e=Fm(e),Fm(t)===e}function uu(){}function rt(t,e,n,i,a,s){switch(n){case"children":typeof i=="string"?e==="body"||e==="textarea"&&i===""||dr(t,i):(typeof i=="number"||typeof i=="bigint")&&e!=="body"&&dr(t,""+i);break;case"className":ul(t,"class",i);break;case"tabIndex":ul(t,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":ul(t,n,i);break;case"style":D0(t,i,s);break;case"data":if(e!=="object"){ul(t,"data",i);break}case"src":case"href":if(i===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=Yl(""+i),t.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(e!=="input"&&rt(t,e,"name",a.name,a,null),rt(t,e,"formEncType",a.formEncType,a,null),rt(t,e,"formMethod",a.formMethod,a,null),rt(t,e,"formTarget",a.formTarget,a,null)):(rt(t,e,"encType",a.encType,a,null),rt(t,e,"method",a.method,a,null),rt(t,e,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){t.removeAttribute(n);break}i=Yl(""+i),t.setAttribute(n,i);break;case"onClick":i!=null&&(t.onclick=uu);break;case"onScroll":i!=null&&Xe("scroll",t);break;case"onScrollEnd":i!=null&&Xe("scrollend",t);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(te(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(te(60));t.innerHTML=n}}break;case"multiple":t.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":t.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){t.removeAttribute("xlink:href");break}n=Yl(""+i),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""+i):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":i===!0?t.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?t.setAttribute(n,i):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?t.setAttribute(n,i):t.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?t.removeAttribute(n):t.setAttribute(n,i);break;case"popover":Xe("beforetoggle",t),Xe("toggle",t),jl(t,"popover",i);break;case"xlinkActuate":Ai(t,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ai(t,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ai(t,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ai(t,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ai(t,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ai(t,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ai(t,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ai(t,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ai(t,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":jl(t,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=DS.get(n)||n,jl(t,n,i))}}function md(t,e,n,i,a,s){switch(n){case"style":D0(t,i,s);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(te(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(te(60));t.innerHTML=n}}break;case"children":typeof i=="string"?dr(t,i):(typeof i=="number"||typeof i=="bigint")&&dr(t,""+i);break;case"onScroll":i!=null&&Xe("scroll",t);break;case"onScrollEnd":i!=null&&Xe("scrollend",t);break;case"onClick":i!=null&&(t.onclick=uu);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!E0.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),e=n.slice(2,a?n.length-7:void 0),s=t[Sn]||null,s=s!=null?s[n]:null,typeof s=="function"&&t.removeEventListener(e,s,a),typeof i=="function")){typeof s!="function"&&s!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,i,a);break e}n in t?t[n]=i:i===!0?t.setAttribute(n,""):jl(t,n,i)}}}function en(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Xe("error",t),Xe("load",t);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(te(137,e));default:rt(t,e,s,r,n,null)}}a&&rt(t,e,"srcSet",n.srcSet,n,null),i&&rt(t,e,"src",n.src,n,null);return;case"input":Xe("invalid",t);var o=s=r=a=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var d=n[i];if(d!=null)switch(i){case"name":a=d;break;case"type":r=d;break;case"checked":l=d;break;case"defaultChecked":c=d;break;case"value":s=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(te(137,e));break;default:rt(t,e,i,d,n,null)}}R0(t,s,o,l,c,r,a,!1),gc(t);return;case"select":Xe("invalid",t),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:rt(t,e,a,o,n,null)}e=s,n=r,t.multiple=!!i,e!=null?tr(t,!!i,e,!1):n!=null&&tr(t,!!i,n,!0);return;case"textarea":Xe("invalid",t),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":a=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(te(91));break;default:rt(t,e,r,o,n,null)}C0(t,i,a,s),gc(t);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":t.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:rt(t,e,l,i,n,null)}return;case"dialog":Xe("cancel",t),Xe("close",t);break;case"iframe":case"object":Xe("load",t);break;case"video":case"audio":for(i=0;i<Ro.length;i++)Xe(Ro[i],t);break;case"image":Xe("error",t),Xe("load",t);break;case"details":Xe("toggle",t);break;case"embed":case"source":case"link":Xe("error",t),Xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(te(137,e));default:rt(t,e,c,i,n,null)}return;default:if(gh(e)){for(d in n)n.hasOwnProperty(d)&&(i=n[d],i!==void 0&&md(t,e,d,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&rt(t,e,o,i,n,null))}function nM(t,e,n,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,o=null,l=null,c=null,d=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(h)||rt(t,e,h,null,i,p)}}for(var f in i){var h=i[f];if(p=n[f],i.hasOwnProperty(f)&&(h!=null||p!=null))switch(f){case"type":s=h;break;case"name":a=h;break;case"checked":c=h;break;case"defaultChecked":d=h;break;case"value":r=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(te(137,e));break;default:h!==p&&rt(t,e,f,h,i,p)}}Bf(t,r,o,l,c,d,s,a);return;case"select":h=r=o=f=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":h=l;default:i.hasOwnProperty(s)||rt(t,e,s,null,i,l)}for(a in i)if(s=i[a],l=n[a],i.hasOwnProperty(a)&&(s!=null||l!=null))switch(a){case"value":f=s;break;case"defaultValue":o=s;break;case"multiple":r=s;default:s!==l&&rt(t,e,a,s,i,l)}e=o,n=r,i=h,f!=null?tr(t,!!n,f,!1):!!i!=!!n&&(e!=null?tr(t,!!n,e,!0):tr(t,!!n,n?[]:"",!1));return;case"textarea":h=f=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:rt(t,e,o,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":f=a;break;case"defaultValue":h=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(te(91));break;default:a!==s&&rt(t,e,r,a,i,s)}w0(t,f,h);return;case"option":for(var x in n)if(f=n[x],n.hasOwnProperty(x)&&f!=null&&!i.hasOwnProperty(x))switch(x){case"selected":t.selected=!1;break;default:rt(t,e,x,null,i,f)}for(l in i)if(f=i[l],h=n[l],i.hasOwnProperty(l)&&f!==h&&(f!=null||h!=null))switch(l){case"selected":t.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:rt(t,e,l,f,i,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var T in n)f=n[T],n.hasOwnProperty(T)&&f!=null&&!i.hasOwnProperty(T)&&rt(t,e,T,null,i,f);for(c in i)if(f=i[c],h=n[c],i.hasOwnProperty(c)&&f!==h&&(f!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(te(137,e));break;default:rt(t,e,c,f,i,h)}return;default:if(gh(e)){for(var _ in n)f=n[_],n.hasOwnProperty(_)&&f!==void 0&&!i.hasOwnProperty(_)&&md(t,e,_,void 0,i,f);for(d in i)f=i[d],h=n[d],!i.hasOwnProperty(d)||f===h||f===void 0&&h===void 0||md(t,e,d,f,i,h);return}}for(var u in n)f=n[u],n.hasOwnProperty(u)&&f!=null&&!i.hasOwnProperty(u)&&rt(t,e,u,null,i,f);for(p in i)f=i[p],h=n[p],!i.hasOwnProperty(p)||f===h||f==null&&h==null||rt(t,e,p,f,i,h)}var gd=null,_d=null;function Pc(t){return t.nodeType===9?t:t.ownerDocument}function Bm(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Tv(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function vd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ku=null;function iM(){var t=window.event;return t&&t.type==="popstate"?t===Ku?!1:(Ku=t,!0):(Ku=null,!1)}var Av=typeof setTimeout=="function"?setTimeout:void 0,aM=typeof clearTimeout=="function"?clearTimeout:void 0,zm=typeof Promise=="function"?Promise:void 0,sM=typeof queueMicrotask=="function"?queueMicrotask:typeof zm<"u"?function(t){return zm.resolve(null).then(t).catch(rM)}:Av;function rM(t){setTimeout(function(){throw t})}function Qu(t,e){var n=e,i=0;do{var a=n.nextSibling;if(t.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(i===0){t.removeChild(a),Lo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=a}while(n);Lo(e)}function xd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":xd(n),mh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function oM(t,e,n,i){for(;t.nodeType===1;){var a=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!i&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(i){if(!t[So])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==a.rel||t.getAttribute("href")!==(a.href==null?null:a.href)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||t.getAttribute("title")!==(a.title==null?null:a.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(a.src==null?null:a.src)||t.getAttribute("type")!==(a.type==null?null:a.type)||t.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=si(t.nextSibling),t===null)break}return null}function lM(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=si(t.nextSibling),t===null))return null;return t}function si(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="F!"||e==="F")break;if(e==="/$")return null}}return t}function Hm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}function Rv(t,e,n){switch(e=Pc(n),t){case"html":if(t=e.documentElement,!t)throw Error(te(452));return t;case"head":if(t=e.head,!t)throw Error(te(453));return t;case"body":if(t=e.body,!t)throw Error(te(454));return t;default:throw Error(te(451))}}var Kn=new Map,Gm=new Set;function Oc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.ownerDocument}var Ji=pt.d;pt.d={f:cM,r:uM,D:fM,C:dM,L:hM,m:pM,X:gM,S:mM,M:_M};function cM(){var t=Ji.f(),e=lu();return t||e}function uM(t){var e=Tr(t);e!==null&&e.tag===5&&e.type==="form"?R_(e):Ji.r(t)}var Rr=typeof document>"u"?null:document;function wv(t,e,n){var i=Rr;if(i&&typeof e=="string"&&e){var a=Xn(e);a='link[rel="'+t+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),Gm.has(a)||(Gm.add(a),t={rel:t,crossOrigin:n,href:e},i.querySelector(a)===null&&(e=i.createElement("link"),en(e,"link",t),qt(e),i.head.appendChild(e)))}}function fM(t){Ji.D(t),wv("dns-prefetch",t,null)}function dM(t,e){Ji.C(t,e),wv("preconnect",t,e)}function hM(t,e,n){Ji.L(t,e,n);var i=Rr;if(i&&t&&e){var a='link[rel="preload"][as="'+Xn(e)+'"]';e==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Xn(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+Xn(n.imageSizes)+'"]')):a+='[href="'+Xn(t)+'"]';var s=a;switch(e){case"style":s=vr(t);break;case"script":s=wr(t)}Kn.has(s)||(t=mt({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),Kn.set(s,t),i.querySelector(a)!==null||e==="style"&&i.querySelector(Qo(s))||e==="script"&&i.querySelector(Jo(s))||(e=i.createElement("link"),en(e,"link",t),qt(e),i.head.appendChild(e)))}}function pM(t,e){Ji.m(t,e);var n=Rr;if(n&&t){var i=e&&typeof e.as=="string"?e.as:"script",a='link[rel="modulepreload"][as="'+Xn(i)+'"][href="'+Xn(t)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=wr(t)}if(!Kn.has(s)&&(t=mt({rel:"modulepreload",href:t},e),Kn.set(s,t),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Jo(s)))return}i=n.createElement("link"),en(i,"link",t),qt(i),n.head.appendChild(i)}}}function mM(t,e,n){Ji.S(t,e,n);var i=Rr;if(i&&t){var a=er(i).hoistableStyles,s=vr(t);e=e||"default";var r=a.get(s);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Qo(s)))o.loading=5;else{t=mt({rel:"stylesheet",href:t,"data-precedence":e},n),(n=Kn.get(s))&&Jh(t,n);var l=r=i.createElement("link");qt(l),en(l,"link",t),l._p=new Promise(function(c,d){l.onload=c,l.onerror=d}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,nc(r,e,i)}r={type:"stylesheet",instance:r,count:1,state:o},a.set(s,r)}}}function gM(t,e){Ji.X(t,e);var n=Rr;if(n&&t){var i=er(n).hoistableScripts,a=wr(t),s=i.get(a);s||(s=n.querySelector(Jo(a)),s||(t=mt({src:t,async:!0},e),(e=Kn.get(a))&&$h(t,e),s=n.createElement("script"),qt(s),en(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function _M(t,e){Ji.M(t,e);var n=Rr;if(n&&t){var i=er(n).hoistableScripts,a=wr(t),s=i.get(a);s||(s=n.querySelector(Jo(a)),s||(t=mt({src:t,async:!0,type:"module"},e),(e=Kn.get(a))&&$h(t,e),s=n.createElement("script"),qt(s),en(s,"link",t),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function km(t,e,n,i){var a=(a=Ea.current)?Oc(a):null;if(!a)throw Error(te(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=vr(n.href),n=er(a).hoistableStyles,i=n.get(e),i||(i={type:"style",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=vr(n.href);var s=er(a).hoistableStyles,r=s.get(t);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=a.querySelector(Qo(t)))&&!s._p&&(r.instance=s,r.state.loading=5),Kn.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Kn.set(t,n),s||vM(a,t,n,r.state))),e&&i===null)throw Error(te(528,""));return r}if(e&&i!==null)throw Error(te(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=wr(n),n=er(a).hoistableScripts,i=n.get(e),i||(i={type:"script",instance:null,count:0,state:null},n.set(e,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(te(444,t))}}function vr(t){return'href="'+Xn(t)+'"'}function Qo(t){return'link[rel="stylesheet"]['+t+"]"}function Cv(t){return mt({},t,{"data-precedence":t.precedence,precedence:null})}function vM(t,e,n,i){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?i.loading=1:(e=t.createElement("link"),i.preload=e,e.addEventListener("load",function(){return i.loading|=1}),e.addEventListener("error",function(){return i.loading|=2}),en(e,"link",n),qt(e),t.head.appendChild(e))}function wr(t){return'[src="'+Xn(t)+'"]'}function Jo(t){return"script[async]"+t}function Vm(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var i=t.querySelector('style[data-href~="'+Xn(n.href)+'"]');if(i)return e.instance=i,qt(i),i;var a=mt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(t.ownerDocument||t).createElement("style"),qt(i),en(i,"style",a),nc(i,n.precedence,t),e.instance=i;case"stylesheet":a=vr(n.href);var s=t.querySelector(Qo(a));if(s)return e.state.loading|=4,e.instance=s,qt(s),s;i=Cv(n),(a=Kn.get(a))&&Jh(i,a),s=(t.ownerDocument||t).createElement("link"),qt(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),en(s,"link",i),e.state.loading|=4,nc(s,n.precedence,t),e.instance=s;case"script":return s=wr(n.src),(a=t.querySelector(Jo(s)))?(e.instance=a,qt(a),a):(i=n,(a=Kn.get(s))&&(i=mt({},n),$h(i,a)),t=t.ownerDocument||t,a=t.createElement("script"),qt(a),en(a,"link",i),t.head.appendChild(a),e.instance=a);case"void":return null;default:throw Error(te(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(i=e.instance,e.state.loading|=4,nc(i,n.precedence,t));return e.instance}function nc(t,e,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===e)s=o;else if(s!==a)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function Jh(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function $h(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var ic=null;function Wm(t,e,n){if(ic===null){var i=new Map,a=ic=new Map;a.set(n,i)}else a=ic,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(t))return i;for(i.set(t,null),n=n.getElementsByTagName(t),a=0;a<n.length;a++){var s=n[a];if(!(s[So]||s[cn]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=i.get(r);o?o.push(s):i.set(r,[s])}}return i}function Xm(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function xM(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Dv(t){return!(t.type==="stylesheet"&&!(t.state.loading&3))}var Co=null;function SM(){}function yM(t,e,n){if(Co===null)throw Error(te(475));var i=Co;if(e.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&!(e.state.loading&4)){if(e.instance===null){var a=vr(n.href),s=t.querySelector(Qo(a));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(i.count++,i=Ic.bind(i),t.then(i,i)),e.state.loading|=4,e.instance=s,qt(s);return}s=t.ownerDocument||t,n=Cv(n),(a=Kn.get(a))&&Jh(n,a),s=s.createElement("link"),qt(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),en(s,"link",n),e.instance=s}i.stylesheets===null&&(i.stylesheets=new Map),i.stylesheets.set(e,t),(t=e.state.preload)&&!(e.state.loading&3)&&(i.count++,e=Ic.bind(i),t.addEventListener("load",e),t.addEventListener("error",e))}}function MM(){if(Co===null)throw Error(te(475));var t=Co;return t.stylesheets&&t.count===0&&Sd(t,t.stylesheets),0<t.count?function(e){var n=setTimeout(function(){if(t.stylesheets&&Sd(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4);return t.unsuspend=e,function(){t.unsuspend=null,clearTimeout(n)}}:null}function Ic(){if(this.count--,this.count===0){if(this.stylesheets)Sd(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Fc=null;function Sd(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Fc=new Map,e.forEach(bM,t),Fc=null,Ic.call(t))}function bM(t,e){if(!(e.state.loading&4)){var n=Fc.get(t);if(n)var i=n.get(null);else{n=new Map,Fc.set(t,n);for(var a=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=e.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Ic.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(a,t.firstChild)),e.state.loading|=4}}var Do={$$typeof:Bi,Provider:null,Consumer:null,_currentValue:ts,_currentValue2:ts,_threadCount:0};function EM(t,e,n,i,a,s,r,o){this.tag=1,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.finishedLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mu(0),this.hiddenUpdates=Mu(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function Nv(t,e,n,i,a,s,r,o,l,c,d,p){return t=new EM(t,e,n,r,o,l,c,p),e=1,s===!0&&(e|=24),s=jn(3,null,null,e),t.current=s,s.stateNode=t,e=Rh(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:e},kh(s),t}function Uv(t){return t?(t=Zs,t):Zs}function Lv(t,e,n,i,a,s){a=Uv(a),i.context===null?i.context=a:i.pendingContext=a,i=Ta(e),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=Aa(t,i,e),n!==null&&(pn(n,t,e),uo(n,t,e))}function qm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function ep(t,e){qm(t,e),(t=t.alternate)&&qm(t,e)}function Pv(t){if(t.tag===13){var e=La(t,67108864);e!==null&&pn(e,t,67108864),ep(t,67108864)}}var Bc=!0;function TM(t,e,n,i){var a=Ie.T;Ie.T=null;var s=pt.p;try{pt.p=2,tp(t,e,n,i)}finally{pt.p=s,Ie.T=a}}function AM(t,e,n,i){var a=Ie.T;Ie.T=null;var s=pt.p;try{pt.p=8,tp(t,e,n,i)}finally{pt.p=s,Ie.T=a}}function tp(t,e,n,i){if(Bc){var a=yd(i);if(a===null)Zu(t,e,i,zc,n),jm(t,i);else if(wM(a,t,e,n,i))i.stopPropagation();else if(jm(t,i),e&4&&-1<RM.indexOf(t)){for(;a!==null;){var s=Tr(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Ka(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Dn(r);o.entanglements[1]|=l,r&=~l}Ei(s),!(Et&6)&&(Cc=_i()+500,Ko(0))}}break;case 13:o=La(s,2),o!==null&&pn(o,s,2),lu(),ep(s,2)}if(s=yd(i),s===null&&Zu(t,e,i,zc,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else Zu(t,e,i,null,n)}}function yd(t){return t=_h(t),np(t)}var zc=null;function np(t){if(zc=null,t=$a(t),t!==null){var e=br(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=d0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return zc=t,null}function Ov(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(dS()){case p0:return 2;case m0:return 8;case mc:case hS:return 32;case g0:return 268435456;default:return 32}default:return 32}}var Md=!1,Ca=null,Da=null,Na=null,No=new Map,Uo=new Map,_a=[],RM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function jm(t,e){switch(t){case"focusin":case"focusout":Ca=null;break;case"dragenter":case"dragleave":Da=null;break;case"mouseover":case"mouseout":Na=null;break;case"pointerover":case"pointerout":No.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Uo.delete(e.pointerId)}}function zr(t,e,n,i,a,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},e!==null&&(e=Tr(e),e!==null&&Pv(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),t)}function wM(t,e,n,i,a){switch(e){case"focusin":return Ca=zr(Ca,t,e,n,i,a),!0;case"dragenter":return Da=zr(Da,t,e,n,i,a),!0;case"mouseover":return Na=zr(Na,t,e,n,i,a),!0;case"pointerover":var s=a.pointerId;return No.set(s,zr(No.get(s)||null,t,e,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,Uo.set(s,zr(Uo.get(s)||null,t,e,n,i,a)),!0}return!1}function Iv(t){var e=$a(t.target);if(e!==null){var n=br(e);if(n!==null){if(e=n.tag,e===13){if(e=d0(n),e!==null){t.blockedOn=e,MS(t.priority,function(){if(n.tag===13){var i=Nn(),a=La(n,i);a!==null&&pn(a,n,i),ep(n,i)}});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ac(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=yd(t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Hf=i,n.target.dispatchEvent(i),Hf=null}else return e=Tr(n),e!==null&&Pv(e),t.blockedOn=n,!1;e.shift()}return!0}function Ym(t,e,n){ac(t)&&n.delete(e)}function CM(){Md=!1,Ca!==null&&ac(Ca)&&(Ca=null),Da!==null&&ac(Da)&&(Da=null),Na!==null&&ac(Na)&&(Na=null),No.forEach(Ym),Uo.forEach(Ym)}function xl(t,e){t.blockedOn===e&&(t.blockedOn=null,Md||(Md=!0,Bt.unstable_scheduleCallback(Bt.unstable_NormalPriority,CM)))}var Sl=null;function Zm(t){Sl!==t&&(Sl=t,Bt.unstable_scheduleCallback(Bt.unstable_NormalPriority,function(){Sl===t&&(Sl=null);for(var e=0;e<t.length;e+=3){var n=t[e],i=t[e+1],a=t[e+2];if(typeof i!="function"){if(np(i||n)===null)continue;break}var s=Tr(n);s!==null&&(t.splice(e,3),e-=3,Kf(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function Lo(t){function e(l){return xl(l,t)}Ca!==null&&xl(Ca,t),Da!==null&&xl(Da,t),Na!==null&&xl(Na,t),No.forEach(e),Uo.forEach(e);for(var n=0;n<_a.length;n++){var i=_a[n];i.blockedOn===t&&(i.blockedOn=null)}for(;0<_a.length&&(n=_a[0],n.blockedOn===null);)Iv(n),n.blockedOn===null&&_a.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[Sn]||null;if(typeof s=="function")r||Zm(n);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[Sn]||null)o=r.formAction;else if(np(a)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Zm(n)}}}function ip(t){this._internalRoot=t}fu.prototype.render=ip.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(te(409));var n=e.current,i=Nn();Lv(n,i,t,e,null,null)};fu.prototype.unmount=ip.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;t.tag===0&&or(),Lv(t.current,2,null,t,null,null),lu(),e[Er]=null}};function fu(t){this._internalRoot=t}fu.prototype.unstable_scheduleHydration=function(t){if(t){var e=M0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<_a.length&&e!==0&&e<_a[n].priority;n++);_a.splice(n,0,t),n===0&&Iv(t)}};var Km=o0.version;if(Km!=="19.0.0")throw Error(te(527,Km,"19.0.0"));pt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(te(188)):(t=Object.keys(t).join(","),Error(te(268,t)));return t=cS(e),t=t!==null?h0(t):null,t=t===null?null:t.stateNode,t};var DM={bundleType:0,version:"19.0.0",rendererPackageName:"react-dom",currentDispatcherRef:Ie,findFiberByHostInstance:$a,reconcilerVersion:"19.0.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yl.isDisabled&&yl.supportsFiber)try{Go=yl.inject(DM),Cn=yl}catch{}}Qc.createRoot=function(t,e){if(!l0(t))throw Error(te(299));var n=!1,i="",a=L_,s=P_,r=O_,o=null;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onUncaughtError!==void 0&&(a=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError),e.unstable_transitionCallbacks!==void 0&&(o=e.unstable_transitionCallbacks)),e=Nv(t,1,!1,null,null,n,i,a,s,r,o,null),t[Er]=e.current,Qh(t.nodeType===8?t.parentNode:t),new ip(e)};Qc.hydrateRoot=function(t,e,n){if(!l0(t))throw Error(te(299));var i=!1,a="",s=L_,r=P_,o=O_,l=null,c=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(l=n.unstable_transitionCallbacks),n.formState!==void 0&&(c=n.formState)),e=Nv(t,1,!0,e,n??null,i,a,s,r,o,l,c),e.context=Uv(null),n=e.current,i=Nn(),a=Ta(i),a.callback=null,Aa(n,a,i),e.current.lanes=i,Vo(e,i),Ei(e),t[Er]=e.current,Qh(t),new fu(e)};Qc.version="19.0.0";function Fv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fv)}catch(t){console.error(t)}}Fv(),a0.exports=Qc;var NM=a0.exports;const UM=Kx(NM);/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LM=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Bv=(...t)=>t.filter((e,n,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var PM={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OM=et.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:i,className:a="",children:s,iconNode:r,...o},l)=>et.createElement("svg",{ref:l,...PM,width:e,height:e,stroke:t,strokeWidth:i?Number(n)*24/Number(e):n,className:Bv("lucide",a),...o},[...r.map(([c,d])=>et.createElement(c,d)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ga=(t,e)=>{const n=et.forwardRef(({className:i,...a},s)=>et.createElement(OM,{ref:s,iconNode:e,className:Bv(`lucide-${LM(t)}`,i),...a}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IM=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],FM=Ga("Check",IM);/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BM=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],zM=Ga("Copy",BM);/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HM=[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]],ap=Ga("Download",HM);/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GM=[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]],kM=Ga("Menu",GM);/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VM=[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]],WM=Ga("Moon",VM);/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XM=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],qM=Ga("Printer",XM);/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jM=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],YM=Ga("Sun",jM);/**
 * @license lucide-react v0.483.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZM=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],KM=Ga("X",ZM);var zv={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Qm=ba.createContext&&ba.createContext(zv),QM=["attr","size","title"];function JM(t,e){if(t==null)return{};var n=$M(t,e),i,a;if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(t);for(a=0;a<s.length;a++)i=s[a],!(e.indexOf(i)>=0)&&Object.prototype.propertyIsEnumerable.call(t,i)&&(n[i]=t[i])}return n}function $M(t,e){if(t==null)return{};var n={};for(var i in t)if(Object.prototype.hasOwnProperty.call(t,i)){if(e.indexOf(i)>=0)continue;n[i]=t[i]}return n}function Hc(){return Hc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},Hc.apply(this,arguments)}function Jm(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter(function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable})),n.push.apply(n,i)}return n}function Gc(t){for(var e=1;e<arguments.length;e++){var n=arguments[e]!=null?arguments[e]:{};e%2?Jm(Object(n),!0).forEach(function(i){eb(t,i,n[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):Jm(Object(n)).forEach(function(i){Object.defineProperty(t,i,Object.getOwnPropertyDescriptor(n,i))})}return t}function eb(t,e,n){return e=tb(e),e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function tb(t){var e=nb(t,"string");return typeof e=="symbol"?e:e+""}function nb(t,e){if(typeof t!="object"||!t)return t;var n=t[Symbol.toPrimitive];if(n!==void 0){var i=n.call(t,e);if(typeof i!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(t)}function Hv(t){return t&&t.map((e,n)=>ba.createElement(e.tag,Gc({key:n},e.attr),Hv(e.child)))}function du(t){return e=>ba.createElement(ib,Hc({attr:Gc({},t.attr)},e),Hv(t.child))}function ib(t){var e=n=>{var{attr:i,size:a,title:s}=t,r=JM(t,QM),o=a||n.size||"1em",l;return n.className&&(l=n.className),t.className&&(l=(l?l+" ":"")+t.className),ba.createElement("svg",Hc({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},n.attr,i,r,{className:l,style:Gc(Gc({color:t.color||n.color},n.style),t.style),height:o,width:o,xmlns:"http://www.w3.org/2000/svg"}),s&&ba.createElement("title",null,s),t.children)};return Qm!==void 0?ba.createElement(Qm.Consumer,null,n=>e(n)):e(zv)}function kc(t){return du({attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"},child:[]}]})(t)}function Gv(t){return du({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"},child:[]}]})(t)}function ab(t){return du({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"},child:[]}]})(t)}function kv(t){return du({attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"},child:[]}]})(t)}const sb={name:"Mohammed Hrima",title:"Software Engineer"},rb=[{value:"970",label:"Ura compiler commits",detail:"first commit December 2023, three years of work"},{value:"45",label:"GitHub stars on UraJS",detail:"zero dependency TypeScript frontend framework"},{value:"30%",label:"Lower order latency",detail:"multithreaded C++ trading work at GoQuant"},{value:"Level 17",label:"1337, 42 Network",detail:"computer science at Mohammed VI Polytechnic University"}],ob=[{name:"Arabic",level:"Native"},{name:"French",level:"Full Professional"},{name:"English",level:"Full Professional"}],lb=["APQP","CAD Design","Microsoft Project"],Po={personal:sb,stats:rb,languages:ob,certifications:lb},cb={ALL:"All",FEATURED:"Featured",SYSTEMS:"Systems",WEB:"Web",URA:"Ura"},ub=[{id:"ura",title:"Ura Programming Language and Compiler",tagline:"Statically typed compiled language with an LLVM backend",description:"Ura is a statically typed compiled language. It supports generics, tagged unions with spec and match, explicit &T references, deterministic operator clean, static inheritance without vtables, and C FFI. The compiler is written in C and targets LLVM 12 to 23. It uses a custom IR called ucg, with dead function elimination, optimization from O0 to Oz, and ASan or UBSan builds. The ecosystem includes ura lsp, a tree sitter grammar for 12 editors, 20 library packages including cuda, opencl, vulkan, and llvm, and 976 automated tests across 16 suites verified under Valgrind on GitHub Actions CI. First commit December 13, 2023. About 970 commits over three years.",technologies:["C","LLVM","ucg","Clang"],github:"https://github.com/uranest/ura",live:"https://uranest.github.io/website",docs:"/ura",category:"Systems",featured:!0,highlights:["Compiler written in C targeting LLVM 12 to 23","Custom ucg IR, dead function elimination, and O0 to Oz optimization","976 automated tests across 16 suites, verified under Valgrind in CI","ura lsp, tree sitter grammar, and 20 library packages"]},{id:"urajs",title:"UraJS",tagline:"Zero dependency TypeScript frontend framework",description:"UraJS is a frontend framework written in TypeScript with no runtime dependencies. It has a custom JSX runtime, state preserving list reconciliation, file system routing, and a live reloading dev server. It is used in production for PharmaGest and a real time WebSocket browser game. 45 GitHub stars.",technologies:["TypeScript","JSX","SSR","CLI"],github:"https://github.com/uranest/ura-js",docs:"/urajs",category:"Web",featured:!0,highlights:["Custom JSX runtime and state preserving list reconciliation","File system routing and a live reloading dev server","Used in production for PharmaGest and a WebSocket browser game"]},{id:"pharmagest",title:"PharmaGest",tagline:"Pharmacy analytics for French and Spanish teams",description:"Pharmacy analytics application with a Ura backend, UraJS frontend, and PostgreSQL. Four user roles and granular per feature permissions. 131 Playwright end to end tests check every displayed figure against independent calculations on 100,000 generated sales. Released with zero downtime Docker deploys on DigitalOcean.",technologies:["Ura","UraJS","PostgreSQL","Playwright","Docker"],github:"https://github.com/mohammedhrima/apcm-pharma-ura",category:"Web",featured:!0,isProfessional:!0,highlights:["4 user roles and granular per feature permissions","131 Playwright tests against independent calculations","Zero downtime Docker releases on DigitalOcean"]},{id:"mini-llvm",title:"mini llvm",tagline:"Compact C compiler that lowers to LLVM IR",description:"A compact C compiler that lowers structured control flow, nested functions, references, exceptions, and C externals directly to LLVM IR primitives.",technologies:["C","LLVM IR"],github:"https://github.com/mohammedhrima/mini-llvm",category:"Systems",featured:!0,highlights:["Structured control flow, nested functions, and references","Exceptions and C externals lowered to LLVM IR primitives"]},{id:"arena-allocator",title:"arena allocator",tagline:"Single header C arena used inside the Ura compiler",description:"A single header C arena allocator that frees compiler phase allocations in bulk. Used inside Ura's compiler. 9 GitHub stars.",technologies:["C","Memory"],github:"https://github.com/mohammedhrima/arena_allocator",category:"Systems",featured:!0,highlights:["Bulk free of compiler phase allocations","Used inside the Ura compiler"]},{id:"webserv",title:"Webserv",tagline:"Nonblocking HTTP/1.1 server in C++98",description:"A nonblocking HTTP/1.1 server in C++98 on POSIX. Event multiplexed I/O, virtual hosting, file uploads, Python and PHP CGI execution, and a custom test suite.",technologies:["C++98","POSIX","HTTP/1.1","CGI"],github:"https://github.com/mohammedhrima/webserver",category:"Systems",featured:!0,highlights:["Event multiplexed I/O and virtual hosting","File uploads and Python or PHP CGI","Custom test suite"]},{id:"pharmaflow",title:"Pharmaflow",tagline:"Online parapharmacy with 12,000+ products",description:"Online parapharmacy catalog with more than 12,000 products and automated photo enrichment.",technologies:["Full Stack","Catalog","Automation"],category:"Web",featured:!1,isProfessional:!0},{id:"myseolocal",title:"myseolocal",tagline:"Google Maps local ranking tracker",description:"Tracks local Google Maps ranking with weekly scans so businesses can see where they appear across an area.",technologies:["Full Stack","Maps","Automation"],category:"Web",featured:!1,isProfessional:!0},{id:"room-designer",title:"3D Room Designer",tagline:"three.js prototype for trying materials in a room",description:"A three.js 3D room designer that lets customers try wood panels and flooring in a kitchen or living room before they buy.",technologies:["three.js","React","TypeScript"],category:"Web",featured:!1,isProfessional:!0},{id:"mizuva",title:"Mizuva",tagline:"Live water quality dashboard",description:"React 19, TypeScript, Tailwind CSS, and Framer Motion interface for Mizuva. Displays live pH, turbidity, and flow, plus maintenance status.",technologies:["React 19","TypeScript","Tailwind CSS","Framer Motion"],github:"https://github.com/mohammedhrima/mizuva-water-treatment",category:"Web",featured:!1,isProfessional:!0},{id:"ura-booking",title:"Atelier booking",tagline:"Studio booking app on Ura and UraJS",description:"Sample booking web app built with Ura HTTP and database packages. UraJS on the page, Ura on the server, SQLite underneath.",technologies:["Ura","UraJS","SQLite","HTTP"],github:"https://github.com/mohammedhrima/ura-booking",category:"Ura",featured:!1},{id:"ura-raytracer",title:"Ura raytracer",tagline:"Software raytracer written in Ura",description:"Software raytracer written in Ura with glass, mirrors, and soft shadows.",technologies:["Ura","Graphics","SDL2"],github:"https://github.com/mohammedhrima/ura-raytracer",category:"Ura",featured:!1},{id:"ura-lantern",title:"Lantern",tagline:"Private local AI chat",description:"Private local AI chat with a Ura backend, UraJS frontend, Ollama, and MongoDB.",technologies:["Ura","UraJS","Ollama","MongoDB"],github:"https://github.com/mohammedhrima/ura-lantern",category:"Ura",featured:!1},{id:"ura-study",title:"Study assistant",tagline:"Local study assistant on llama.cpp and Ollama",description:"Local study assistant with a Ura backend, UraJS frontend, llama.cpp, and Ollama.",technologies:["Ura","UraJS","llama.cpp","Ollama"],github:"https://github.com/mohammedhrima/ura-study",category:"Ura",featured:!1},{id:"ura-raycaster",title:"Ura raycaster",tagline:"First person shooter in the classic raycaster style",description:"Iron Keep, a first person shooter written in Ura. Doors, a gold key, secret walls, guards, two floors, and textures drawn in code.",technologies:["Ura","SDL2"],github:"https://github.com/mohammedhrima/ura-raycaster",category:"Ura",featured:!1},{id:"ura-games",title:"Ura games and demos",tagline:"Snake, Tetris, Pacman, donut, chatroom, and calc",description:"Small complete programs that prove the language: grid snake, falling blocks Tetris, maze chase Pacman, spinning ASCII donut, TCP chat, and a calculator.",technologies:["Ura","SDL2","TCP"],github:"https://github.com/mohammedhrima/ura-snake",category:"Ura",featured:!1,links:[{label:"snake",href:"https://github.com/mohammedhrima/ura-snake"},{label:"tetris",href:"https://github.com/mohammedhrima/ura-tetris"},{label:"pacman",href:"https://github.com/mohammedhrima/ura-pacman"},{label:"donut",href:"https://github.com/mohammedhrima/ura-donut"},{label:"chatroom",href:"https://github.com/mohammedhrima/ura-chatroom"},{label:"calc",href:"https://github.com/mohammedhrima/ura-calc"}]},{id:"raytracer-cpp",title:"C++ raytracer",tagline:"3D rendering engine in C++",description:"A C++ raytracer built during 1337. Ray sphere and ray plane intersection, lighting, shadows, and an interactive camera.",technologies:["C++","SDL2"],github:"https://github.com/mohammedhrima/raytracer-cpp",category:"Systems",featured:!1},{id:"inception",title:"Inception",tagline:"Docker infrastructure from custom images",description:"NGINX with TLS, WordPress, and MariaDB, each from a custom Dockerfile, on a private Docker network.",technologies:["Docker","Nginx","WordPress","MariaDB"],github:"https://github.com/mohammedhrima/inception",category:"Systems",featured:!1},{id:"medisimplegpt",title:"MediSimpleGPT",tagline:"Local medical assistant with a browser agent",description:"Local first medical assistant with a React chat UI and a FastAPI backend. Runs on premises with a local model.",technologies:["Python","FastAPI","React","Ollama"],github:"https://github.com/mohammedhrima/MediSimpleGPT",category:"Web",featured:!1}],Vv={categories:cb,projects:ub},fb=Vv.categories,da=Vv.projects,db=da.filter(t=>t.featured),hb=[{id:"freelance-2026",title:"Full Stack Software Engineer",company:"Freelance",type:"Freelance",date:"Jan 2026 to Present",location:"Morocco",link:null,tags:["Ura","UraJS","React","TypeScript","FastAPI","PostgreSQL","Playwright","Docker"],description:"Sole engineer from spec to production across client products. Alongside Yakeey from January 2026, then full time since August 2026.",bullets:["Built PharmaGest with a Ura backend, UraJS frontend, and PostgreSQL. The app serves French and Spanish pharmacy analytics with 4 user roles and granular per feature permissions.","Wrote 131 Playwright end to end tests that check every displayed figure against independent calculations on 100,000 generated sales.","Shipped zero downtime Docker releases on DigitalOcean.","Built Pharmaflow, an online parapharmacy with 12,000+ products and automated photo enrichment.","Built myseolocal, a Google Maps local ranking tracker with weekly scans.","Built a three.js 3D room designer so customers can preview materials before they buy."]},{id:"yakeey",title:"Software Developer",company:"Yakeey",type:"Full-time",date:"Jun 2025 to Aug 2026",location:"Casablanca, Morocco",link:"https://www.yakeey.com/",tags:["React","Next.js","TypeScript","Tailwind CSS","Flutter","Spring Boot"],description:"Built web and mobile home financing apps for Yakeey and its partner CIH Bank.",bullets:["Shipped the Financer mon projet flow on yakeey.com.","Contributed to the shared Yakeey UI component library used across products.","Built CIH Bank agent dashboards for reviewing home loan requests.","Built Cockpit Front, the document review portal used by credit experts.","Built the Flutter loan module for simulation, document upload, and request tracking."]},{id:"forge",title:"Frontend Developer",company:"The FORGE",type:"Contract",date:"Mar 2025 to Jun 2025",location:"Ben Guerir, Morocco",link:null,tags:["React 19","TypeScript","Tailwind CSS","Framer Motion"],description:"Built the React interface for Mizuva, a water treatment system pitched in an entrepreneurship contest.",bullets:["Displayed live water quality metrics for pH, turbidity, and flow.","Showed maintenance status in a clear operations dashboard.","Implemented the interface with React 19, TypeScript, Tailwind CSS, and Framer Motion."]},{id:"goquant",title:"Backend Developer",company:"GoQuant",type:"Bootcamp",date:"Jan 2025 to Mar 2025",location:"Remote",link:"https://goquant.io/",tags:["C++","Multithreading","Bash","Low Latency"],description:"Worked on the backend of a trading platform where latency and stability under load both matter.",bullets:["Implemented multithreaded C++ trading algorithms that reduced order execution latency by 30%.","Improved core concurrency and stability under load.","Wrote Bash stress scripts that flooded the trading engine with simulated client orders to validate peak throughput behavior."]},{id:"freelance-2022",title:"Software Developer",company:"Freelance",type:"Freelance",date:"Feb 2022 to Oct 2022",location:"Morocco",link:null,tags:["Python","Eel","JavaScript","HTML/CSS"],description:"First freelance software work after leaving aerospace manufacturing.",bullets:["Built a Python (Eel) and JavaScript desktop communication tool for shift teams.","Built a web learning platform for scheduling individual and group tutoring sessions."]},{id:"lpf",title:"Manufacturing & CNC Process Coordinator",company:"Groupe Le Piston Français",type:"Full-time",date:"Jan 2021 to Jan 2022",location:"Morocco",link:"https://www.groupe-lpf.com/",tags:["MS Project","TopSolid","CAD","Aerospace"],description:"Coordinated CNC machining projects for aerospace parts.",bullets:["Planned production schedules in MS Project.","Created 2D and 3D CAD models in TopSolid.","Served as primary technical contact for aerospace clients including Rolls Royce and SAFRAN."]},{id:"mds",title:"3D Modeling Coordinator (Part time)",company:"Management Digital School",type:"Part-time",date:"Mar 2021 to May 2021",location:"Morocco",link:"https://mdssup.ma/",tags:["CATIA","SolidWorks","Teaching"],description:"Coordinated and taught 3D modeling for beginners.",bullets:["Taught CATIA and SolidWorks modeling, assemblies, and technical drawing.","Ran practical design projects adapted to the level of each group."]},{id:"sermp",title:"Lathe Operator",company:"SERMP",type:"Full-time",date:"Nov 2019 to Apr 2020",location:"Morocco",link:null,tags:["Lathe","Precision Machining","Quality Inspection"],description:"Machined parts and checked tolerances against strict quality standards.",bullets:["Performed precision lathe machining.","Inspected tolerances against strict quality standards."]}],sp=hb,pb="https://mohammedhrima.github.io/mhrima";function mb(t){return`/mhrima/${String(t).replace(/^\//,"")}`}const Ye={name:"Mohammed Hrima",email:"mohammed.hrima1998@gmail.com",phone:"+212 783 52 58 80",location:"Morocco",github:"https://github.com/mohammedhrima",uranest:"https://github.com/uranest",linkedin:"https://www.linkedin.com/in/mohammedhrima/",x:"https://x.com/MohammedHrima",resumePath:mb("resume.pdf"),ogImagePath:"/og.png",defaultTitle:"Mohammed Hrima | Software Engineer and Compiler Author",defaultDescription:"Mohammed Hrima is a software engineer in Morocco. He builds full stack products and created Ura, a statically typed compiled language with an LLVM compiler."},$m=[{path:"/",title:Ye.defaultTitle,description:Ye.defaultDescription},{path:"/projects",title:"Projects | Mohammed Hrima",description:"Flagship work by Mohammed Hrima: the Ura language and compiler, UraJS, mini llvm, arena allocator, Webserv, and production client applications."},{path:"/experience",title:"Experience | Mohammed Hrima",description:"Work history for Mohammed Hrima, from freelance full stack engineering and Yakeey to GoQuant, aerospace manufacturing, and earlier software roles."},{path:"/education",title:"Education | Mohammed Hrima",description:"Education for Mohammed Hrima, including 1337 at Mohammed VI Polytechnic University in the 42 Network, mechanical engineering, and earlier diplomas."},{path:"/skills",title:"Skills | Mohammed Hrima",description:"Technical skills for Mohammed Hrima across compilers, C and C++, full stack web development, testing, databases, and DevOps."},{path:"/resume",title:"Resume | Mohammed Hrima",description:"Download the resume of Mohammed Hrima, software engineer and author of the Ura programming language."},{path:"/contact",title:"Contact | Mohammed Hrima",description:"Contact Mohammed Hrima by email, GitHub, Uranest, LinkedIn, or X."},{path:"/ura",title:"Ura Language | Mohammed Hrima",description:"Ura is a statically typed compiled language created by Mohammed Hrima. Indentation instead of braces, native code through LLVM."},{path:"/ura/learn",title:"Ura Book | Mohammed Hrima",description:"Twenty complete Ura programs. Each lesson adds one language idea."},{path:"/ura/packages",title:"Ura Packages | Mohammed Hrima",description:"Official Ura libraries published in the Uranest GitHub organization."},{path:"/urajs",title:"UraJS | Mohammed Hrima",description:"UraJS is a zero dependency TypeScript frontend framework with a custom JSX runtime, routing, and a live reloading dev server."}];function gb(t){const e=$m.find(n=>n.path===t);return e||(t.startsWith("/ura/learn/")?{path:t,title:"Ura Lesson | Mohammed Hrima",description:"A complete Ura program from the language book."}:$m[0])}function eg(t="/"){const e=pb.replace(/\/$/,"");return!t||t==="/"?`${e}/`:`${e}${t.startsWith("/")?t:`/${t}`}`}function _b(){const{personal:t,stats:e}=Po,n=sp.slice(0,4);return v.jsxs("div",{className:"page",children:[v.jsxs("section",{className:"hero",children:[v.jsx("p",{className:"kicker",children:t.title}),v.jsx("h1",{className:"display",children:t.name}),v.jsx("p",{className:"lede",children:"Full stack software engineer and compiler author. I ship production web products and I created Ura, a statically typed compiled language with an LLVM backend."}),v.jsxs("div",{className:"hero-actions",children:[v.jsxs("a",{className:"btn btn-primary",href:Ye.resumePath,download:"Mohammed-Hrima-Resume.pdf",children:[v.jsx(ap,{size:16,"aria-hidden":"true"}),"Download CV"]}),v.jsx($t,{className:"btn",to:"/projects",children:"View projects"}),v.jsx($t,{className:"btn",to:"/contact",children:"Contact"})]}),v.jsxs("div",{className:"hero-social",children:[v.jsx("a",{href:Ye.github,"aria-label":"GitHub",target:"_blank",rel:"noopener noreferrer",children:v.jsx(kc,{})}),v.jsx("a",{href:Ye.uranest,"aria-label":"Uranest on GitHub",target:"_blank",rel:"noopener noreferrer",children:"Uranest"}),v.jsx("a",{href:Ye.linkedin,"aria-label":"LinkedIn",target:"_blank",rel:"noopener noreferrer",children:v.jsx(Gv,{})}),v.jsx("a",{href:Ye.x,"aria-label":"X",target:"_blank",rel:"noopener noreferrer",children:v.jsx(kv,{})})]})]}),v.jsxs("section",{className:"pane section-block",children:[v.jsx("p",{className:"kicker",children:"Selected work"}),v.jsx("h2",{className:"section-title",children:"Projects"}),v.jsx("div",{className:"card-grid",children:db.map(i=>v.jsxs("article",{className:"pane project-tile",children:[v.jsx("h3",{children:i.title}),v.jsx("p",{children:i.tagline}),v.jsxs("div",{className:"tile-links",children:[i.github&&v.jsx("a",{className:"ds-link",href:i.github,target:"_blank",rel:"noopener noreferrer",children:"Source"}),i.docs&&v.jsx($t,{className:"ds-link",to:i.docs,children:"Docs"})]})]},i.id))}),v.jsx("p",{className:"section-more",children:v.jsx($t,{className:"ds-link",to:"/projects",children:"See every project"})})]}),v.jsxs("section",{className:"section-block",children:[v.jsx("p",{className:"kicker",children:"Career"}),v.jsx("h2",{className:"section-title",children:"Experience"}),v.jsx("div",{className:"stack",children:n.map(i=>v.jsxs("article",{className:"pane role-row",children:[v.jsxs("div",{children:[v.jsx("h3",{children:i.title}),v.jsx("p",{className:"muted",children:i.company})]}),v.jsx("p",{className:"muted mono",children:i.date})]},i.id))}),v.jsx("p",{className:"section-more",children:v.jsx($t,{className:"ds-link",to:"/experience",children:"Full experience"})})]}),v.jsxs("section",{className:"section-block",children:[v.jsx("p",{className:"kicker",children:"Highlights"}),v.jsx("dl",{className:"card-grid",children:e.map(i=>v.jsxs("div",{className:"pane stat-tile",children:[v.jsx("dt",{children:i.value}),v.jsx("dd",{children:i.label}),v.jsx("dd",{className:"muted",children:i.detail})]},i.label))})]}),v.jsxs("section",{className:"pane section-block contact-strip",children:[v.jsxs("div",{children:[v.jsx("p",{className:"kicker",children:"Contact"}),v.jsx("h2",{className:"section-title",children:"Open to software engineering roles"}),v.jsx("p",{className:"muted",children:"Email is the fastest way to reach me."})]}),v.jsxs("div",{className:"hero-actions",children:[v.jsx("a",{className:"btn btn-primary",href:`mailto:${Ye.email}`,children:Ye.email}),v.jsx("a",{className:"btn",href:Ye.resumePath,download:"Mohammed-Hrima-Resume.pdf",children:"Download CV"})]})]})]})}function vb(){const[t,e]=et.useState("ALL"),n=et.useMemo(()=>t==="ALL"?da:t==="FEATURED"?da.filter(i=>i.featured):t==="URA"?da.filter(i=>i.category==="Ura"):t==="SYSTEMS"?da.filter(i=>i.category==="Systems"):t==="WEB"?da.filter(i=>i.category==="Web"):da,[t]);return v.jsxs("div",{className:"page",children:[v.jsx("p",{className:"kicker",children:"Work"}),v.jsx("h1",{className:"display page-title",children:"Projects"}),v.jsx("p",{className:"lede",children:"Compiler work, language tooling, systems programs, and client products."}),v.jsx("div",{className:"filter-row",role:"tablist","aria-label":"Project filters",children:Object.entries(fb).map(([i,a])=>v.jsx("button",{type:"button",className:`btn${t===i?" btn-primary":""}`,"aria-pressed":t===i,onClick:()=>e(i),children:a},i))}),v.jsx("div",{className:"stack",children:n.map(i=>{var a;return v.jsxs("article",{className:"pane project-card",children:[v.jsxs("p",{className:"kicker",children:[i.category,i.featured?" · Featured":""]}),v.jsx("h2",{children:i.title}),v.jsx("p",{className:"muted",children:i.tagline}),v.jsx("p",{children:i.description}),i.highlights&&v.jsx("ul",{children:i.highlights.map(s=>v.jsx("li",{children:s},s))}),v.jsx("div",{className:"tag-row",children:i.technologies.map(s=>v.jsx("span",{className:"badge",children:s},s))}),v.jsxs("div",{className:"tile-links",children:[i.github&&v.jsx("a",{className:"ds-link",href:i.github,target:"_blank",rel:"noopener noreferrer",children:"GitHub"}),i.live&&v.jsx("a",{className:"ds-link",href:i.live,target:"_blank",rel:"noopener noreferrer",children:"Live"}),i.docs&&v.jsx($t,{className:"ds-link",to:i.docs,children:"Docs"}),(a=i.links)==null?void 0:a.map(s=>v.jsx("a",{className:"ds-link",href:s.href,target:"_blank",rel:"noopener noreferrer",children:s.label},s.href))]})]},i.id)})})]})}function xb(){return v.jsxs("div",{className:"page",children:[v.jsx("p",{className:"kicker",children:"Career"}),v.jsx("h1",{className:"display page-title",children:"Experience"}),v.jsx("p",{className:"lede",children:"Eight roles, listed from the most recent to the earliest."}),v.jsx("div",{className:"stack",children:sp.map(t=>v.jsxs("article",{className:"pane project-card",children:[v.jsxs("div",{className:"resume-item-head",children:[v.jsx("h2",{children:t.title}),v.jsx("span",{className:"muted mono",children:t.date})]}),v.jsxs("p",{className:"resume-org",children:[t.link?v.jsx("a",{className:"ds-link",href:t.link,target:"_blank",rel:"noopener noreferrer",children:t.company}):t.company,t.location?` · ${t.location}`:""]}),v.jsx("p",{children:t.description}),v.jsx("ul",{children:t.bullets.map(e=>v.jsx("li",{children:e},e))}),v.jsx("div",{className:"tag-row",children:t.tags.map(e=>v.jsx("span",{className:"badge",children:e},e))})]},t.id))})]})}const Sb=[{id:"languages",title:"Languages",skills:["C","C++","LLVM IR","Python","TypeScript","JavaScript","Java","Dart","Bash"]},{id:"compilers",title:"Compilers and Toolchains",skills:["LLVM 12 to 23","LLVM IR","Clang","Compiler Internals","IR Design (ucg)","LSP","tree-sitter","C FFI","ASan","UBSan"]},{id:"testing",title:"Testing",skills:["Valgrind","Google Test","Playwright","pytest","Cypress","GitHub Actions CI"]},{id:"backend",title:"Backend",skills:["FastAPI","SQLAlchemy","Alembic","Spring Boot","Django","Express.js","REST APIs","JWT"]},{id:"frontend",title:"Frontend",skills:["React","Next.js","TanStack Query","Tailwind CSS","Flutter","three.js","HTML/CSS"]},{id:"databases",title:"Databases",skills:["PostgreSQL","SQLite","MySQL","MongoDB"]},{id:"devops",title:"DevOps",skills:["Linux","Git","Docker","Docker Compose","Kubernetes","DigitalOcean","Nginx"]},{id:"pm",title:"Project Management",skills:["MS Project","Trello"]}],Wv=Sb;function yb(){return v.jsxs("div",{className:"page",children:[v.jsx("p",{className:"kicker",children:"Toolkit"}),v.jsx("h1",{className:"display page-title",children:"Skills"}),v.jsx("p",{className:"lede",children:"Languages, compilers, testing, and the stack I use to ship products."}),v.jsx("div",{className:"card-grid",children:Wv.map(t=>v.jsxs("section",{className:"pane project-card",children:[v.jsx("h2",{children:t.title}),v.jsx("div",{className:"tag-row",children:t.skills.map(e=>v.jsx("span",{className:"badge",children:e},e))})]},t.id))})]})}const Mb=[{id:"1337",degree:"Computer Science, Level 17",institution:"Mohammed VI Polytechnic University, 1337 (42 Network)",date:"Oct 2022 to Jan 2025",location:"Ben Guerir, Morocco",link:"https://1337.ma/en/",description:"Project based computer science in the 42 Network. Systems programming, networking, graphics, and compilers, with peer review instead of lectures.",topics:["C","C++","Unix","Networking","Algorithms","Graphics"]},{id:"fst",degree:"Bachelor's in Mechanical and Production Engineering",institution:"Faculty of Science and Technology, Settat",date:"2019 to 2020",location:"Settat, Morocco",link:"https://www.fsts.ac.ma/",description:"Mechanical and production engineering, including thermodynamics, materials, and CAD based design.",topics:["Mechanical Engineering","Production","CAD","Mathematics"]},{id:"cnc",degree:"CNC Machining",institution:"Institute of Aeronautical Trades",date:"2019",location:"Morocco",link:null,description:"CNC machining training for aerospace parts, with precision manufacturing and quality control.",topics:["CNC","Precision Manufacturing","Quality Control"]},{id:"technician",degree:"Specialized Technician, Mechanical Manufacturing",institution:"Specialized Institute of Applied Technology",date:"2016 to 2018",location:"Morocco",link:null,description:"Mechanical manufacturing diploma covering CAD tools, technical drawing, and production planning.",topics:["CATIA","SolidWorks","Manufacturing","Technical Drawing"]},{id:"bac",degree:"Baccalaureate, Mathematical Science (B)",institution:"Cherif Idrissi High School",date:"2016",location:"Morocco",link:null,description:"Mathematics and physics track.",topics:["Mathematics","Physics"]}],Xv=Mb;function bb(){return v.jsxs("div",{className:"page",children:[v.jsx("p",{className:"kicker",children:"Background"}),v.jsx("h1",{className:"display page-title",children:"Education"}),v.jsx("p",{className:"lede",children:"Computer science at 1337, after mechanical engineering and manufacturing diplomas."}),v.jsx("div",{className:"stack",children:Xv.map(t=>v.jsxs("article",{className:"pane project-card",children:[v.jsxs("div",{className:"resume-item-head",children:[v.jsx("h2",{children:t.degree}),v.jsx("span",{className:"muted mono",children:t.date})]}),t.institution&&(t.link?v.jsx("a",{className:"ds-link",href:t.link,target:"_blank",rel:"noopener noreferrer",children:t.institution}):v.jsx("p",{className:"resume-org",children:t.institution})),v.jsx("p",{className:"muted",children:t.location}),v.jsx("p",{children:t.description}),v.jsx("div",{className:"tag-row",children:t.topics.map(e=>v.jsx("span",{className:"badge",children:e},e))})]},t.id))}),v.jsxs("section",{className:"pane section-block",children:[v.jsx("h2",{children:"Certifications"}),v.jsx("p",{children:Po.certifications.join(", ")}),v.jsx("h2",{children:"Languages"}),v.jsx("p",{children:Po.languages.map(t=>`${t.name} (${t.level})`).join(", ")})]})]})}const Eb=da.filter(t=>["ura","urajs","mini-llvm","arena-allocator","webserv","pharmagest"].includes(t.id));function Tb(){return v.jsxs("div",{className:"page",children:[v.jsxs("div",{className:"resume-toolbar print-hide",children:[v.jsxs("div",{children:[v.jsx("p",{className:"kicker",children:"Resume"}),v.jsx("h1",{className:"display page-title",children:"Curriculum vitae"}),v.jsx("p",{className:"lede",children:"One click download. The PDF matches this page."})]}),v.jsxs("div",{className:"hero-actions",children:[v.jsxs("a",{className:"btn btn-primary",href:Ye.resumePath,download:"Mohammed-Hrima-Resume.pdf",children:[v.jsx(ap,{size:16,"aria-hidden":"true"}),"Download CV"]}),v.jsxs("button",{className:"btn",type:"button",onClick:()=>window.print(),children:[v.jsx(qM,{size:16,"aria-hidden":"true"}),"Print"]})]})]}),v.jsxs("article",{className:"resume-sheet pane",children:[v.jsxs("header",{className:"resume-header",children:[v.jsx("h2",{children:Ye.name}),v.jsx("p",{className:"resume-role",children:"Software Engineer"}),v.jsxs("p",{className:"resume-contact",children:[v.jsx("a",{href:`mailto:${Ye.email}`,children:Ye.email}),v.jsx("span",{children:Ye.phone}),v.jsx("a",{href:Ye.github,target:"_blank",rel:"noopener noreferrer",children:"github.com/mohammedhrima"}),v.jsx("a",{href:Ye.uranest,target:"_blank",rel:"noopener noreferrer",children:"github.com/uranest"})]})]}),v.jsxs("section",{children:[v.jsx("h3",{children:"Summary"}),v.jsx("p",{children:"Full stack software engineer and compiler author. I build production web products from spec to release, and I created Ura, a statically typed compiled language with an LLVM backend, plus the UraJS frontend framework."})]}),v.jsxs("section",{children:[v.jsx("h3",{children:"Experience"}),sp.map(t=>v.jsxs("div",{className:"resume-item",children:[v.jsxs("div",{className:"resume-item-head",children:[v.jsx("strong",{children:t.title}),v.jsx("span",{children:t.date})]}),v.jsx("p",{className:"resume-org",children:t.company}),v.jsx("ul",{children:t.bullets.map(e=>v.jsx("li",{children:e},e))})]},t.id))]}),v.jsxs("section",{children:[v.jsx("h3",{children:"Selected projects"}),Eb.map(t=>v.jsxs("div",{className:"resume-item",children:[v.jsxs("div",{className:"resume-item-head",children:[v.jsx("strong",{children:t.title}),t.github&&v.jsx("a",{href:t.github,target:"_blank",rel:"noopener noreferrer",children:t.github.replace("https://","")})]}),v.jsx("p",{children:t.description})]},t.id))]}),v.jsxs("section",{children:[v.jsx("h3",{children:"Education"}),Xv.map(t=>v.jsxs("div",{className:"resume-item-head",children:[v.jsxs("span",{children:[v.jsx("strong",{children:t.degree}),t.institution?`, ${t.institution}`:""]}),v.jsx("span",{children:t.date})]},t.id))]}),v.jsxs("section",{children:[v.jsx("h3",{children:"Skills"}),Wv.map(t=>v.jsxs("p",{className:"resume-skill",children:[v.jsxs("strong",{children:[t.title,":"]})," ",t.skills.join(", ")]},t.id))]}),v.jsxs("section",{children:[v.jsx("h3",{children:"Certifications and languages"}),v.jsxs("p",{children:[v.jsx("strong",{children:"Certifications:"})," ",Po.certifications.join(", ")]}),v.jsxs("p",{children:[v.jsx("strong",{children:"Languages:"})," ",Po.languages.map(t=>`${t.name} (${t.level})`).join(", ")]})]})]})]})}const Ab=[{label:"Email",value:Ye.email,href:`mailto:${Ye.email}`,icon:ab},{label:"GitHub",value:"github.com/mohammedhrima",href:Ye.github,icon:kc},{label:"Uranest",value:"github.com/uranest",href:Ye.uranest,icon:kc},{label:"LinkedIn",value:"linkedin.com/in/mohammedhrima",href:Ye.linkedin,icon:Gv},{label:"X",value:"@MohammedHrima",href:Ye.x,icon:kv}];function Rb(){return v.jsxs("div",{className:"page",children:[v.jsx("p",{className:"kicker",children:"Contact"}),v.jsx("h1",{className:"display page-title",children:"Get in touch"}),v.jsx("p",{className:"lede",children:"Email is the simplest way to reach me. The other links go to the profiles I keep current."}),v.jsxs("section",{className:"pane contact-primary",children:[v.jsx("h2",{children:"Email"}),v.jsx("a",{className:"contact-email",href:`mailto:${Ye.email}`,children:Ye.email}),v.jsx("p",{className:"muted",children:Ye.location}),v.jsxs("div",{className:"hero-actions",children:[v.jsx("a",{className:"btn btn-primary",href:`mailto:${Ye.email}`,children:"Send email"}),v.jsx("a",{className:"btn",href:Ye.resumePath,download:"Mohammed-Hrima-Resume.pdf",children:"Download CV"})]})]}),v.jsx("section",{className:"card-grid contact-grid",children:Ab.map(t=>{const e=t.icon,n=t.href.startsWith("http");return v.jsxs("a",{className:"pane contact-card",href:t.href,...n?{target:"_blank",rel:"noopener noreferrer"}:{},children:[v.jsx(e,{"aria-hidden":"true"}),v.jsxs("span",{children:[v.jsx("strong",{children:t.label}),v.jsx("span",{className:"muted",children:t.value})]})]},t.label)})})]})}const wb=new Set(["fn","return","if","else","while","for","in","struct","spec","match","case","use","from","operator","True","False","pub","mod"]),Cb=new Set(["i8","i16","i32","i64","u8","u16","u32","u64","f32","f64","bool","void","String","Array","Map","Set","Maybe","Range","Http","Request","Response"]);function Db(t){const e=[];let n=0;const i=(a,s)=>{e.push({cls:a,text:s})};for(;n<t.length;){const a=t[n];if(a==="/"&&t[n+1]==="/"){let s=n;for(;s<t.length&&t[s]!==`
`;)s++;i("tok-cm",t.slice(n,s)),n=s;continue}if(a==='"'||a==="$"&&t[n+1]==='"'){const s=n;for(a==="$"&&n++,n++;n<t.length&&t[n]!=='"';)t[n]==="\\"&&n++,n++;n++,i("tok-str",t.slice(s,n));continue}if(/[0-9]/.test(a)){let s=n;for(;s<t.length&&/[0-9.]/.test(t[s]);)s++;i("tok-num",t.slice(n,s)),n=s;continue}if(/[A-Za-z_@]/.test(a)){let s=n;for(;s<t.length&&/[A-Za-z0-9_]/.test(t[s]);)s++;const r=t.slice(n,s);wb.has(r)?i("tok-kw",r):Cb.has(r)||/^[A-Z]/.test(r)?i("tok-ty",r):t[s]==="("||t.slice(s,s+2)==="::"?i("tok-fn",r):i("tok-id",r),n=s;continue}if("=+-*/<>!&|:.".includes(a)){i("tok-op",a),n++;continue}i("tok-id",a),n++}return e}function Nb(t){return t.split(/(\s+)/).map(e=>/^(curl|irm|ura|git|cd|sh|iex)$/.test(e)?{cls:"tok-fn",text:e}:e.startsWith("-")?{cls:"tok-kw",text:e}:e.startsWith("http")||e.includes("github")?{cls:"tok-str",text:e}:{cls:"tok-id",text:e})}function Jr({code:t,label:e,lang:n="ura"}){const[i,a]=et.useState(!1),s=et.useMemo(()=>n==="bash"?Nb(t):Db(t),[t,n]),r=async()=>{try{await navigator.clipboard.writeText(t),a(!0),setTimeout(()=>a(!1),1400)}catch{}};return v.jsxs("div",{className:"code-block",children:[v.jsxs("header",{children:[v.jsx("span",{children:e}),v.jsx("button",{type:"button",className:"ds-link",onClick:r,children:i?"Copied":"Copy"})]}),v.jsx("pre",{children:v.jsx("code",{children:s.map((o,l)=>v.jsx("span",{className:o.cls,children:o.text},l))})})]})}const Ub="curl -fsSL https://raw.githubusercontent.com/uranest/ura/main/install.sh | sh",Lb="irm https://raw.githubusercontent.com/uranest/ura/main/install.ps1 | iex",Pb=`use "@/core"

fn main() i32:
    io::out("hello, ura\\n")
    return 0
`;function Ob(){return v.jsxs("div",{className:"page",children:[v.jsxs("section",{style:{minHeight:"62vh",display:"grid",alignContent:"center",gap:"0.8rem"},children:[v.jsx("p",{className:"kicker",children:"−1 ura"}),v.jsx("h1",{className:"display",children:"Ura"}),v.jsx("p",{style:{maxWidth:"36rem",color:"var(--muted)",fontSize:"1.08rem"},children:"A compiled, statically typed language. Indentation instead of braces. Native code through LLVM."})]}),v.jsxs("section",{className:"pane",style:{padding:"1.3rem"},children:[v.jsx("p",{className:"kicker",children:"Install"}),v.jsx("p",{style:{color:"var(--muted)"},children:"Linux and macOS. Windows uses the PowerShell line."}),v.jsx(Jr,{lang:"bash",label:"linux / macos",code:Ub}),v.jsx(Jr,{lang:"bash",label:"windows",code:Lb}),v.jsxs("p",{style:{color:"var(--muted)",fontSize:"0.9rem"},children:["The installer prefers a GitHub Release binary, then falls back to a source build. Scripts land in the compiler repo; until they are published, clone and ",v.jsx("code",{children:"make install"}),"."]}),v.jsx(Jr,{lang:"bash",label:"first program",code:`ura init hello && cd hello
ura install
ura run`})]}),v.jsxs("section",{style:{marginTop:"1.5rem"},children:[v.jsx("p",{className:"kicker",children:"A complete program"}),v.jsx(Jr,{label:"hello.ura",code:Pb}),v.jsx("div",{className:"out-block",children:"hello, ura"})]}),v.jsxs("section",{style:{marginTop:"1.8rem",display:"grid",gap:"1rem",gridTemplateColumns:"repeat(auto-fit, minmax(260px, 1fr))"},children:[v.jsxs("figure",{className:"pane",style:{margin:0,padding:"0.8rem"},children:[v.jsx("img",{src:"https://raw.githubusercontent.com/mohammedhrima/ura-donut/main/assets/ura-donut.gif",alt:"Spinning ASCII donut rendered by a Ura program",style:{width:"100%",borderRadius:10}}),v.jsx("figcaption",{style:{color:"var(--muted)",marginTop:"0.5rem"},children:"donut"})]}),v.jsxs("figure",{className:"pane",style:{margin:0,padding:"0.8rem"},children:[v.jsx("img",{src:"https://raw.githubusercontent.com/mohammedhrima/ura-raytracer/main/assets/demo.gif",alt:"Path traced room rendered by a Ura raytracer",style:{width:"100%",borderRadius:10}}),v.jsx("figcaption",{style:{color:"var(--muted)",marginTop:"0.5rem"},children:"raytracer"})]})]}),v.jsxs("div",{style:{display:"flex",gap:"0.7rem",marginTop:"1.6rem",flexWrap:"wrap"},children:[v.jsx($t,{className:"btn btn-primary",to:"/ura/learn/hello",children:"Open the book"}),v.jsx($t,{className:"btn",to:"/ura/packages",children:"Packages"}),v.jsx("a",{className:"btn",href:"https://github.com/uranest/ura",children:"GitHub"})]})]})}const $s=[{n:1,slug:"hello",title:"Hello",idea:"A program is a file with fn main() i32. io::out writes text. return 0 means success.",file:"hello.ura",code:`use "@/core"

fn main() i32:
    io::out("hello, ura\\n")
    return 0
`,output:"hello, ura"},{n:2,slug:"integers",title:"Integers",idea:'Values have types. i32 is a 32-bit integer. $"..." interpolates a value into a string.',file:"integers.ura",code:`use "@/core"

fn main() i32:
    workers i32 = 10
    wage i32 = 100
    total i32 = workers * wage
    total += 50
    io::out($"payroll: {total}\\n")
    return 0
`,output:"payroll: 1050"},{n:3,slug:"branches",title:"Branches",idea:"if / else choose a path. The condition is a bool: True or False.",file:"branches.ura",code:`use "@/core"

fn main() i32:
    ready bool = True
    if ready:
        io::out("open\\n")
    else:
        io::out("closed\\n")
    return 0
`,output:"open"},{n:4,slug:"strings",title:"Strings",idea:"String is text with a size field. + concatenates. String::create builds one from a literal.",file:"strings.ura",code:`use "@/core"

fn main() i32:
    city String = "Osaka"
    line String = String::create("next: ") + city
    io::out($"{line}\\n")
    io::out($"chars: {line.size}\\n")
    return 0
`,output:`next: Osaka
chars: 11`},{n:5,slug:"loops",title:"Loops",idea:"while repeats a block while the condition stays true.",file:"loops.ura",code:`use "@/core"

fn main() i32:
    day i32 = 0
    while day < 3:
        io::out($"day {day}\\n")
        day += 1
    io::out("done\\n")
    return 0
`,output:`day 0
day 1
day 2
done`},{n:6,slug:"ranges",title:"Ranges",idea:"for i in Range::create(a, b) walks a inclusive to b exclusive.",file:"ranges.ura",code:`use "@/core"

fn main() i32:
    for i in Range::create(1, 5):
        io::out($"slot {i}\\n")
    return 0
`,output:`slot 1
slot 2
slot 3
slot 4`},{n:7,slug:"arrays",title:"Arrays",idea:"Array<T> is a growable list. Index from 0. size() is the length.",file:"arrays.ura",code:`use "@/core"

fn main() i32:
    scores Array<i32> = [10, 20, 30]
    io::out($"first: {scores[0]}\\n")
    io::out($"last:  {scores[2]}\\n")
    io::out($"count: {scores.size()}\\n")
    return 0
`,output:`first: 10
last:  30
count: 3`},{n:8,slug:"iteration",title:"Iteration",idea:"for name in names visits each element. Methods like upper() belong to the value.",file:"iteration.ura",code:`use "@/core"

fn main() i32:
    names Array<String>
    names.push(String::create("ada"))
    names.push(String::create("grace"))
    names.push(String::create("linus"))
    for name in names:
        io::out($"{name.upper()}\\n")
    return 0
`,output:`ADA
GRACE
LINUS`},{n:9,slug:"structs",title:"Structs",idea:"A struct groups fields. Declare a value, then assign each field.",file:"structs.ura",code:`use "@/core"

struct User:
    name  String
    score i32

fn main() i32:
    u User
    u.name = "ada"
    u.score = 42
    io::out($"{u.name}: {u.score}\\n")
    return 0
`,output:"ada: 42"},{n:10,slug:"methods",title:"Methods",idea:"A function inside a struct is a method. self is the receiver.",file:"methods.ura",code:`use "@/core"

struct User:
    name  String
    score i32

    fn line():
        io::out($"{self.name}: {self.score}\\n")

fn main() i32:
    u User
    u.name = "grace"
    u.score = 99
    u.line()
    return 0
`,output:"grace: 99"},{n:11,slug:"copy",title:"Copy",idea:"operator = runs when one struct is copied into another.",file:"copy.ura",code:`use "@/core"

struct Point:
    x i32
    y i32
    tag i32

operator =(dst &Point, src &Point):
    dst.x = src.x
    dst.y = src.y
    dst.tag = 99

fn main() i32:
    a Point
    a.x = 3
    a.y = 4
    a.tag = 1

    b Point = a
    io::out($"{b.x} {b.y} {b.tag}\\n")
    return 0
`,output:"3 4 99"},{n:12,slug:"nesting",title:"Nesting",idea:"A struct field can be another struct. Reach it with a second dot.",file:"nesting.ura",code:`use "@/core"

struct Pulse:
    bpm i32

struct Patient:
    name String
    hand Pulse

fn main() i32:
    p Patient
    p.name = "ken"
    p.hand.bpm = 72
    io::out($"{p.name}: {p.hand.bpm} bpm\\n")
    return 0
`,output:"ken: 72 bpm"},{n:13,slug:"results",title:"Results",idea:"spec is a tagged result. match handles every case.",file:"results.ura",code:`use "@/core"

spec Age:
    ok(years i32)
    too_old()
    none()

fn report(a Age):
    match a:
        case ok(years):
            io::out($"age {years}\\n")
        case too_old():
            io::out("rejected\\n")
        case none():
            io::out("missing\\n")

fn main() i32:
    report(Age::ok(21))
    report(Age::too_old())
    report(Age::none())
    return 0
`,output:`age 21
rejected
missing`},{n:14,slug:"maps",title:"Maps",idea:"Map<K, V> stores keys. get returns a Maybe: some or none.",file:"maps.ura",code:`use "@/core"

fn main() i32:
    ports Map<String, i32> = Map::create()
    ports.put("http", 80)
    ports.put("https", 443)

    match ports.get("https"):
        case some(n):
            io::out($"https {n}\\n")
        case none():
            io::out("unknown\\n")

    io::out($"entries: {ports.size()}\\n")
    return 0
`,output:`https 443
entries: 2`},{n:15,slug:"sets",title:"Sets",idea:"Set<T> keeps unique values. add of a duplicate does nothing.",file:"sets.ura",code:`use "@/core"

fn main() i32:
    seen Set<String> = Set::create()
    seen.add("core")
    seen.add("http")
    seen.add("core")

    io::out($"unique: {seen.size()}\\n")
    has_http bool = seen.contains("http")
    io::out($"http? {has_http}\\n")
    return 0
`,output:`unique: 2
http? True`},{n:16,slug:"inheritance",title:"From",idea:"struct Child from Parent reuses fields and methods.",file:"inheritance.ura",code:`use "@/core"

struct Box:
    w i32
    h i32

    fn area() i32:
        return self.w * self.h

struct Label from Box:
    title String

    fn show():
        io::out($"{self.title}: {self.area()}\\n")

fn main() i32:
    b Label
    b.w = 4
    b.h = 5
    b.title = "panel"
    b.show()
    return 0
`,output:"panel: 20"},{n:17,slug:"references",title:"References",idea:"&T is a reference. Pass &u so the function can change the original.",file:"references.ura",code:`use "@/core"

struct User:
    name  String
    score i32

fn bump(u &User, add i32):
    u.score += add

fn main() i32:
    u User
    u.name = "ada"
    u.score = 40
    bump(&u, 2)
    io::out($"{u.name}: {u.score}\\n")
    return 0
`,output:"ada: 42"},{n:18,slug:"platforms",title:"Platforms",idea:'@if os == "linux" keeps only the matching branch at compile time.',file:"platforms.ura",code:`use "@/core"

fn main() i32:
    @if os == "linux":
        io::out("linux\\n")
    @elif os == "macos":
        io::out("macos\\n")
    @elif os == "windows":
        io::out("windows\\n")
    @else:
        io::out("other\\n")
    @end
    return 0
`,output:"linux"},{n:19,slug:"http",title:"HTTP",idea:"Http routes a path to a handler. listen starts the server.",file:"http.ura",code:`use "@/core"
use "@/http"

fn main() i32:
    app Http
    app.get("/", req &Request) Response:
        return Response::status(200).html("<h1>ura</h1>")
    app.get("/health", req &Request) Response:
        return Response::status(200).text("ok")
    match app.listen(8080):
        case fail(e):
            io::err(e.chars())
            return 1
        case ok(_):
    return 0
`,output:`GET /        -> <h1>ura</h1>
GET /health  -> ok`},{n:20,slug:"board",title:"Board",idea:"Structs, arrays, spec, and match in one program.",file:"board.ura",code:`use "@/core"

spec Grade:
    low()
    mid(n i32)
    high()

struct Item:
    name  String
    score i32

    fn line():
        io::out($"  {self.name}  {self.score}\\n")

operator =(dst &Item, src &Item):
    dst.name = src.name
    dst.score = src.score

fn grade(item &Item) Grade:
    if item.score >= 90:
        return Grade::high()
    if item.score >= 60:
        return Grade::mid(item.score)
    return Grade::low()

fn stamp(g Grade):
    match g:
        case high():
            io::out("    -> high\\n")
        case mid(n):
            io::out($"    -> mid {n}\\n")
        case low():
            io::out("    -> low\\n")

fn main() i32:
    board Array<Item>

    a Item
    a.name = "ada"
    a.score = 94
    board.push(a)

    b Item
    b.name = "ken"
    b.score = 71
    board.push(b)

    c Item
    c.name = "linus"
    c.score = 40
    board.push(c)

    io::out("board\\n")
    for item in board:
        item.line()
        stamp(grade(&item))
    return 0
`,output:`board
  ada  94
    -> high
  ken  71
    -> mid 71
  linus  40
    -> low`}];function Ib(t){return $s.find(e=>e.slug===t)}function Fb(t){const e=$s.findIndex(n=>n.slug===t);return{prev:e>0?$s[e-1]:null,next:e>=0&&e<$s.length-1?$s[e+1]:null}}function Bb(){return v.jsxs("div",{className:"page",children:[v.jsx("p",{className:"kicker",children:"−2 compiler"}),v.jsx("h1",{className:"display",style:{fontSize:"clamp(2rem, 4vw, 3.2rem)"},children:"The book"}),v.jsx("p",{style:{color:"var(--muted)",maxWidth:"36rem"},children:"Twenty programs. Each one compiles. Each one adds a single idea."}),v.jsx("ol",{style:{listStyle:"none",padding:0,display:"grid",gap:"0.7rem",marginTop:"1.4rem"},children:$s.map(t=>v.jsx("li",{children:v.jsxs($t,{to:`/ura/learn/${t.slug}`,className:"pane",style:{display:"flex",gap:"1rem",padding:"0.9rem 1rem",textDecoration:"none",color:"inherit"},children:[v.jsx("span",{style:{fontFamily:"IBM Plex Mono, monospace",color:"var(--blue-hi)"},children:String(t.n).padStart(2,"0")}),v.jsxs("span",{children:[v.jsx("strong",{children:t.title}),v.jsx("span",{style:{display:"block",color:"var(--muted)",fontSize:"0.9rem"},children:t.idea})]})]})},t.slug))})]})}const zb=[{id:"tokens",label:"Tokens"},{id:"ast",label:"AST"},{id:"ucg",label:"UCG"}];function Hb({slug:t}){const[e,n]=et.useState("tokens"),[i,a]=et.useState("Loading compiler dump…");return et.useEffect(()=>{let s=!1;return a("Loading compiler dump…"),fetch(`/mhrima/inspect/${t}.${e}.txt`).then(r=>r.ok?r.text():Promise.reject()).then(r=>{s||a(r)}).catch(()=>{s||a("Dump missing for this lesson.")}),()=>{s=!0}},[t,e]),v.jsxs("section",{className:"pane",style:{padding:"1rem"},children:[v.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:"1rem",flexWrap:"wrap"},children:[v.jsxs("div",{children:[v.jsx("p",{className:"kicker",children:"Inspect"}),v.jsxs("p",{style:{margin:"0.35rem 0 0",color:"var(--muted)",fontSize:"0.9rem"},children:["Real output from ",v.jsx("code",{children:"ura -tokens"}),", ",v.jsx("code",{children:"-ast"}),", ",v.jsx("code",{children:"-ucg"}),". The program is not run in the browser."]})]}),v.jsx("div",{style:{display:"flex",gap:"0.4rem"},children:zb.map(s=>v.jsx("button",{type:"button",className:e===s.id?"btn btn-primary":"btn",onClick:()=>n(s.id),children:s.label},s.id))})]}),v.jsx("pre",{className:"code-block",style:{marginTop:"0.9rem",maxHeight:"22rem",overflow:"auto",padding:"0.9rem 1rem",fontFamily:"IBM Plex Mono, monospace",fontSize:"0.78rem",whiteSpace:"pre"},children:i})]})}function Gb(){const{slug:t}=Qx(),e=Ib(t);if(!e)return v.jsx(qr,{to:"/ura/learn",replace:!0});const{prev:n,next:i}=Fb(t);return v.jsxs("div",{className:"page",children:[v.jsxs("p",{className:"kicker",children:[String(e.n).padStart(2,"0")," / 20"]}),v.jsx("h1",{className:"display",style:{fontSize:"clamp(2rem, 4vw, 3.2rem)"},children:e.title}),v.jsx("p",{style:{color:"var(--muted)",maxWidth:"40rem"},children:e.idea}),v.jsxs("div",{style:{marginTop:"1.2rem"},children:[v.jsx(Jr,{label:e.file,code:e.code}),v.jsx("div",{className:"out-block",children:e.output})]}),v.jsx("div",{style:{marginTop:"1.2rem"},children:v.jsx(Hb,{slug:e.slug})}),v.jsxs("nav",{style:{display:"flex",justifyContent:"space-between",marginTop:"1.6rem",gap:"1rem"},children:[n?v.jsxs($t,{className:"btn",to:`/ura/learn/${n.slug}`,children:["← ",n.title]}):v.jsx($t,{className:"btn",to:"/ura/learn",children:"← Book"}),i?v.jsxs($t,{className:"btn btn-primary",to:`/ura/learn/${i.slug}`,children:[i.title," →"]}):v.jsx($t,{className:"btn btn-primary",to:"/ura/packages",children:"Packages →"})]})]})}const kb=[["core","Arrays, strings, maps, files, and the command line"],["cstd","C standard library bindings"],["graphics","SDL2, raylib, and OpenGL"],["http","HTTP/1.1 client and server"],["json","JSON values"],["db","Database facade"],["sqlite","SQLite driver"],["postgres","PostgreSQL driver"],["orm","Table models, migrations, and rows"],["llvm","LLVM 12 bindings"],["cuda","CUDA driver bindings"],["opencl","OpenCL bindings"],["vulkan","Vulkan bindings"],["test","Unit and end to end tests"],["ai","Chat over Ollama and llama.cpp"]];function Vb(){return v.jsxs("div",{className:"page",children:[v.jsx("p",{className:"kicker",children:"packages"}),v.jsx("h1",{className:"display page-title",children:"Uranest"}),v.jsxs("p",{className:"lede",children:["Libraries live in their own repos. ",v.jsx("code",{children:"ura install http"})," fetches one."]}),v.jsx("div",{className:"stack",children:kb.map(([t,e])=>v.jsxs("a",{className:"pane",href:`https://github.com/uranest/${t}`,target:"_blank",rel:"noopener noreferrer",style:{padding:"1rem",textDecoration:"none",color:"inherit"},children:[v.jsx("strong",{children:t}),v.jsx("span",{style:{display:"block",color:"var(--muted)"},children:e})]},t))})]})}const Wb=[{to:"/ura",label:"Ura",end:!0},{to:"/ura/learn",label:"The book"},{to:"/urajs",label:"UraJS"}];function Xb({groups:t=[],activeId:e}){const n=et.useRef(null),i=et.useRef(null);return et.useEffect(()=>{const a=n.current,s=i.current;if(!a||!s)return;const r=a.offsetTop,o=r+a.offsetHeight,l=s.scrollTop,c=l+s.clientHeight;r<l+8?s.scrollTo({top:r-8,behavior:"smooth"}):o>c-8&&s.scrollTo({top:o-s.clientHeight+8,behavior:"smooth"})},[e]),v.jsx("div",{ref:i,className:"sticky ds-below-nav py-6 pr-4",children:v.jsxs("nav",{"aria-label":"Documentation",children:[v.jsx("ul",{className:"m-0 mb-6 list-none space-y-0.5 p-0",children:Wb.map(a=>v.jsx("li",{children:v.jsx(ql,{to:a.to,end:a.end,className:({isActive:s})=>["block rounded px-3 py-1.5 text-sm transition-colors",s?"bg-[var(--ds-primary)] font-medium text-[var(--ds-primary-contrast)]":"text-[var(--ds-fg)] hover:bg-[var(--ds-code-bg)]"].join(" "),children:a.label})},a.to))}),t.map(a=>v.jsxs("div",{className:"mb-5",children:[v.jsx("p",{className:"mb-1.5 px-3 text-[0.68rem] font-semibold uppercase tracking-widest text-[var(--ds-muted)]",children:a.label}),v.jsx("ul",{className:"m-0 list-none space-y-px p-0",children:a.sections.map(s=>{var l,c;const r=(l=s.children)==null?void 0:l.some(d=>d.id===e),o=e===s.id||r;return v.jsxs("li",{ref:o?n:null,children:[v.jsx("a",{href:`#${s.id}`,"aria-current":o?"location":void 0,className:["block border-l-2 py-1 pl-3 pr-2 text-[0.82rem] transition-colors",o?"border-[var(--ds-secondary)] bg-[var(--ds-code-bg)] font-semibold text-[var(--ds-secondary)]":"border-transparent text-[var(--ds-muted)] hover:border-[var(--ds-border)] hover:text-[var(--ds-primary)]"].join(" "),children:s.title}),o&&((c=s.children)==null?void 0:c.length)>0&&v.jsx("ul",{className:"m-0 list-none space-y-px p-0",children:s.children.map(d=>v.jsx("li",{children:v.jsx("a",{href:`#${d.id}`,"aria-current":e===d.id?"location":void 0,className:["block border-l-2 py-0.5 pl-6 pr-2 text-[0.76rem] transition-colors",e===d.id?"border-[var(--ds-secondary)] font-medium text-[var(--ds-secondary)]":"border-transparent text-[var(--ds-muted)] hover:text-[var(--ds-primary)]"].join(" "),children:d.title})},d.id))})]},s.id)})})]},a.label))]})})}function qb(t,e=80){const[n,i]=et.useState(t[0]);return et.useEffect(()=>{if(!t.length)return;let a=null;const s=()=>{a=null;let o=t[0];for(const c of t){const d=document.getElementById(c);if(d)if(d.getBoundingClientRect().top-e<=0)o=c;else break}window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2&&(o=t[t.length-1]),i(o)},r=()=>{a===null&&(a=requestAnimationFrame(s))};return s(),window.addEventListener("scroll",r,{passive:!0}),window.addEventListener("resize",r),()=>{a!==null&&cancelAnimationFrame(a),window.removeEventListener("scroll",r),window.removeEventListener("resize",r)}},[t,e]),n}function jb({trail:t}){return v.jsx("nav",{"aria-label":"Breadcrumb",className:"mb-3",children:v.jsx("ol",{className:"m-0 flex list-none flex-wrap items-center gap-1.5 p-0 text-[0.78rem] text-[var(--ds-muted)]",children:t.map((e,n)=>v.jsxs("li",{className:"flex items-center gap-1.5",children:[n>0&&v.jsx("span",{"aria-hidden":"true",children:"/"}),e.to?v.jsx($t,{to:e.to,className:"ds-link",children:e.label}):v.jsx("span",{"aria-current":"page",children:e.label})]},e.to??e.label))})})}function Yb({groups:t,spyIds:e=[],breadcrumb:n,title:i,tagline:a,actions:s,autonumber:r=!1,children:o}){const l=qb(e);return v.jsx("div",{className:"mx-auto w-full max-w-[1400px] px-4",children:v.jsxs("div",{className:"flex",children:[v.jsx("aside",{className:"ds-sidebar-border hidden w-[16rem] shrink-0 lg:block",children:v.jsx(Xb,{groups:t,activeId:l})}),v.jsxs("article",{className:"min-w-0 flex-1 py-6 lg:px-10",children:[v.jsxs("header",{children:[n&&v.jsx(jb,{trail:n}),v.jsxs("div",{className:"flex flex-wrap items-start justify-between gap-4",children:[v.jsxs("div",{className:"min-w-0",children:[v.jsx("h1",{className:"text-3xl font-bold tracking-tight",children:i}),a&&v.jsx("p",{className:"mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-[var(--ds-muted)]",children:a})]}),s]})]}),v.jsx("div",{className:"ds-article mt-8 max-w-4xl",...r?{"data-autonumber":""}:{},children:o})]})]})})}function qv(t){return String(t).toLowerCase().trim().replace(/[^\w\s-]/g,"").replace(/\s+/g,"-").replace(/-+/g,"-")}function Zb({code:t,label:e}){const[n,i]=et.useState(!1),a=et.useCallback(()=>{navigator.clipboard.writeText(t).catch(()=>{}),i(!0),setTimeout(()=>i(!1),2e3)},[t]);return v.jsxs("div",{className:"ds-code",children:[e&&v.jsxs("div",{className:"flex items-center justify-between border-b border-[var(--ds-border)] px-3 py-1.5",children:[v.jsx("span",{className:"font-mono text-[0.72rem] text-[var(--ds-muted)]",children:e}),v.jsxs("button",{type:"button",onClick:a,className:"flex items-center gap-1 rounded px-1.5 py-0.5 text-[0.72rem] text-[var(--ds-muted)] transition-colors hover:text-[var(--ds-fg)]",children:[n?v.jsx(FM,{className:"h-3 w-3","aria-hidden":"true"}):v.jsx(zM,{className:"h-3 w-3","aria-hidden":"true"}),n?"Copied":"Copy"]})]}),v.jsx("pre",{children:v.jsx("code",{children:t})})]})}function Hr({text:t}){return t.split(/`([^`]+)`/).map((e,n)=>n%2?v.jsx("code",{children:e},n):e)}function jv({level:t,id:e,children:n}){const i=`h${t}`;return v.jsxs(i,{id:e,children:[n,v.jsx("a",{className:"ds-anchor",href:`#${e}`,"aria-label":"Link to this section",children:"#"})]})}function Kb({blocks:t,sectionId:e}){return t.map((n,i)=>{switch(n.type){case"text":return v.jsx("p",{children:v.jsx(Hr,{text:n.content})},i);case"heading":return v.jsx(jv,{level:3,id:`${e}-${qv(n.content)}`,children:n.content},i);case"code":case"bash":case"output":return v.jsx(Zb,{code:n.code,label:n.label},i);case"info":return v.jsxs("div",{className:"ds-callout",children:[v.jsx("strong",{children:"Note — "}),v.jsx(Hr,{text:n.content})]},i);case"warning":return v.jsxs("div",{className:"ds-callout ds-callout-warn",children:[v.jsx("strong",{children:"Warning — "}),v.jsx(Hr,{text:n.content})]},i);case"table":return v.jsxs("table",{children:[v.jsx("thead",{children:v.jsx("tr",{children:n.headers.map(a=>v.jsx("th",{children:a},a))})}),v.jsx("tbody",{children:n.rows.map((a,s)=>v.jsx("tr",{children:a.map((r,o)=>v.jsx("td",{children:v.jsx(Hr,{text:r})},o))},s))})]},i);case"list":return v.jsx("ul",{children:n.items.map((a,s)=>v.jsx("li",{children:v.jsx(Hr,{text:a})},s))},i);default:return null}})}function Qb({tutorial:t}){const e=et.useMemo(()=>t.groups.flatMap(a=>a.sections),[t]),n=et.useMemo(()=>t.groups.map(a=>({...a,sections:a.sections.map(s=>({...s,children:s.blocks.filter(r=>r.type==="heading").map(r=>({id:`${s.id}-${qv(r.content)}`,title:r.content}))}))})),[t]),i=et.useMemo(()=>n.flatMap(a=>a.sections.flatMap(s=>[s.id,...s.children.map(r=>r.id)])),[n]);return v.jsx(Yb,{groups:n,spyIds:i,title:t.title,tagline:t.tagline,breadcrumb:[{label:"Home",to:"/"},{label:"Ura",to:"/ura"},{label:t.title}],actions:v.jsxs("a",{href:t.github,target:"_blank",rel:"noopener noreferrer",className:"flex shrink-0 items-center gap-2 rounded border border-[var(--ds-border)] px-3 py-1.5 text-sm text-[var(--ds-fg)] transition-colors hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]",children:[v.jsx(kc,{className:"h-4 w-4","aria-hidden":"true"}),"GitHub"]}),children:e.map(a=>v.jsxs("section",{children:[v.jsx(jv,{level:2,id:a.id,children:a.title}),v.jsx(Kb,{blocks:a.blocks,sectionId:a.id})]},a.id))})}const Jb={id:"urajs",label:"Framework Docs",title:"UraJS",tagline:"A small reactive UI framework built from scratch — its own JSX runtime, a keyed reconciler, directory-based routing, and zero runtime dependencies.",github:"https://github.com/uranest/ura-js",groups:[{label:"Getting Started",sections:[{id:"introduction",title:"Introduction",blocks:[{type:"text",content:"UraJS is a single-page application framework written from the ground up. It has its own JSX runtime (no React), a reactive State hook, a keyed reconciler, file-system routing, live reload in development, and a static build that deploys behind any web server."},{type:"text",content:"Pages and components can be written in .tsx, .ts, .jsx or .js — the default starter pages are TypeScript."},{type:"heading",content:"Features"},{type:"list",items:["Own JSX runtime with the Ura.e / Ura.fr pragma — no virtual-DOM library","Reactive State hook with fine-grained, per-instance re-renders","Keyed reconciliation that preserves DOM and component state across reorders","Directory-based routing, including dynamic :param segments","Directives as tags or attributes: ura-if / ura-elif / ura-else, ura-loop, exec, plus the <get> portal tag","Opt-in keep-alive so a route keeps its state when you navigate away and back","A small data layer: useQuery / useMutation and an api fetch helper","Live-reloading dev server and a dependency-free static build"]},{type:"heading",content:"The starter demo"},{type:"text",content:"The starter ships four small pages. Each tells one story, and together they exercise every feature."},{type:"table",headers:["Page","Story","Shows"],rows:[["/home","Meet UraJS","State, conditions, keyed loops, navigation, reveal-on-scroll via exec"],["/notes","A real little app","keyed ura-loop, empty-state conditions, URL-synced search, cookie persistence, keep-alive"],["/reads","Routing + data","directory and dynamic :slug routing, useQuery + api over HTTP, per-slug keep-alive, dynamic title"],["/play","Reactive visuals","native SVG driven by State, an exec animation loop"]]}]},{id:"quickstart",title:"Quick Start",blocks:[{type:"code",label:"bash",code:`git clone https://github.com/uranest/ura-js.git
cd UraJS
npm install
npm start`},{type:"text",content:"The dev server runs on http://localhost:17000 with live reload. Edit anything in src/ and the browser updates."},{type:"code",label:"bash",code:`npm run build                 # static site in out/ (plus a docker/ setup)
npm run build -- --optimize   # bundle and minify into out/app.js`}]},{id:"project-structure",title:"Project Structure",blocks:[{type:"code",label:"tree",code:`src/
  pages/        directory routes (each folder with a page file is a route)
    home/page.tsx
    reads/:slug/page.tsx
  components/   reusable components
  services/     app code: api helper, data hooks, plain data
  ura/          the framework runtime (code.tsx, types.ts, utils.ts)
  assets/       static files copied as-is
  index.html    HTML shell (mounts into <div id="root">)
  layout.css    global styles
scripts/        the CLI (dev, build, route, comp, config, reset)
.ura/           config.json + the generated entry (main.js) — kept out of src/`},{type:"text",content:"You normally only touch src/pages, src/components, and src/services."},{type:"info",content:"The .ura/ folder holds your config.json and an auto-generated main.js (the entry that imports every page). You never edit main.js, and it is git-ignored."}]}]},{label:"Routing",sections:[{id:"routing",title:"Directory Routing",blocks:[{type:"text",content:"Routing is directory based. A folder under src/pages that contains a page.{tsx,ts,jsx,js} file becomes a route."},{type:"code",label:"routes",code:`src/pages/home/page.tsx         ->  /home
src/pages/reads/page.tsx        ->  /reads
src/pages/reads/:slug/page.tsx  ->  /reads/:slug`},{type:"text",content:"Scaffolded pages export their own route, pre-filled with the directory path. The directory is the default; edit route to override it — that is on you."},{type:"text",content:"The defaultRoute in .ura/config.json is served at /."},{type:"heading",content:"Generating a route"},{type:"text",content:"Create routes from the CLI instead of making files by hand:"},{type:"bash",label:"bash",code:"npm run route reads/:slug"}]},{id:"dynamic-routes",title:"Dynamic Routes",blocks:[{type:"text",content:"A :param folder becomes a dynamic segment. Its value arrives as a prop on the page component."},{type:"code",label:"src/pages/reads/:slug/page.tsx",code:`function Post(props) {
  return <h1>Reading: {props.slug}</h1>;
}

export default { page: Post, route: "/reads/:slug" };`},{type:"text",content:"getRouteParams() returns the matched :params anywhere in your app, and getCurrentRoute() returns the current path."}]},{id:"not-found",title:"404 Handling",blocks:[{type:"text",content:"Any unmatched URL renders the built-in 404 page. Override it by creating src/pages/404/page.tsx — that page then handles every unmatched URL."}]}]},{label:"Pages & Components",sections:[{id:"components",title:"Components",blocks:[{type:"text",content:"A component is a function that returns JSX. Children are passed as the second argument."},{type:"code",label:"src/components/Card.tsx",code:`import Ura from "ura";

function Card(props, children) {
  return (
    <section className="card">
      <h3>{props.title}</h3>
      <div>{children}</div>
    </section>
  );
}

export default Card;`},{type:"info",content:'The JSX pragma is Ura.e, so a file that uses JSX needs Ura in scope. In .tsx/.ts files import it explicitly (import Ura from "ura"); in .jsx/.js files the build injects it automatically.'}]},{id:"page-modules",title:"Page Modules",blocks:[{type:"text",content:"A page exports a page module as its default — an object that carries the component plus optional metadata."},{type:"code",label:"src/pages/home/page.tsx",code:`function Home() {
  return <h1>Home</h1>;
}

export default {
  page: Home,             // the component to render
  route: "/home",         // optional: overrides the directory-derived path
  title: "UraJS — Home",  // document.title; string or (props) => string
  keepAlive: true,        // optional: keep this page's state across navigation
};`},{type:"text",content:'title may be a function for dynamic routes, e.g. title: (props) => "Post: " + props.slug. A bare export default Home also works when you do not need metadata.'}]},{id:"element-props",title:"Element Props",blocks:[{type:"text",content:"Element props mirror the DOM. Event handlers are on<event>, style takes an object, and classes use className."},{type:"code",label:"props.tsx",code:`<button
  onclick={() => console.log("clicked")}
  oninput={(e) => setValue(e.target.value)}
  onhover={() => setHovered(true)}
  style={{ color: "red", fontWeight: "bold" }}
  className="btn primary"
>
  Click me
</button>`},{type:"info",content:"onhover is a convenience that wires both mouseover and mouseout."}]}]},{label:"Reactivity",sections:[{id:"state",title:"State",blocks:[{type:"text",content:"State(initial) returns a getter and a setter. Read with the getter, update with the setter — the component re-renders."},{type:"code",label:"Counter.tsx",code:`import Ura, { State } from "ura";

function Counter() {
  const [count, setCount] = State(0);

  return (
    <button onclick={() => setCount(count() + 1)}>
      Clicked {count()} times
    </button>
  );
}

export default Counter;`},{type:"info",content:"Each component instance has its own state, and nested component state survives parent re-renders."}]},{id:"conditions",title:"Conditionals",blocks:[{type:"text",content:"ura-if, with optional ura-elif and ura-else. Use them as tags:"},{type:"code",label:"as tags",code:`<ura-if cond={score() >= 90}>Excellent</ura-if>
<ura-elif cond={score() >= 50}>Passing</ura-elif>
<ura-else>Needs work</ura-else>`},{type:"text",content:"…or as attributes on any element — the element itself is mounted and unmounted with the condition:"},{type:"code",label:"as attributes",code:`<p ura-if={isRaining()}>Bring an umbrella</p>
<p ura-else>Skies are clear</p>`}]},{id:"loops",title:"Loops",blocks:[{type:"text",content:"ura-loop takes an array on `on` and a render function as its child."},{type:"code",label:"loop.tsx",code:`<ura-loop on={items()}>
  {(item, index) => <li key={item.id}>{item.label}</li>}
</ura-loop>`},{type:"info",content:"Use a stable key so the keyed reconciler moves DOM and component state by identity instead of rebuilding rows when the list reorders."}]},{id:"exec-fragments",title:"Side Effects & Fragments",blocks:[{type:"text",content:"exec runs a function after the surrounding markup is in the DOM — the escape hatch for imperative work such as animations or measuring nodes."},{type:"code",label:"exec",code:'<exec call={() => (document.title = "UraJS")} />'},{type:"heading",content:"Fragments"},{type:"text",content:"Fragments group siblings without a wrapper element."},{type:"code",label:"fragment",code:`<>
  <span>one</span>
  <span>two</span>
</>`}]},{id:"get-portal",title:"The <get> Portal",blocks:[{type:"text",content:"<get> is a lightweight portal: it renders its children into an element that already exists in the document, selected by `by` (a CSS selector)."},{type:"code",label:"portal.tsx",code:`<get by="#sidebar">
  <nav>…</nav>
</get>`},{type:"text",content:"Handy for mounting into the document body, a node from index.html, or anything mounted earlier."}]}]},{label:"Navigation & Data",sections:[{id:"navigation",title:"Navigation",blocks:[{type:"code",label:"Menu.tsx",code:`import { useNavigate } from "ura";

function Menu() {
  const navigate = useNavigate();
  return <button onclick={() => navigate("/reads")}>Reads</button>;
}`},{type:"table",headers:["API","Purpose"],rows:[["useNavigate()","Returns navigate(path, params?) — params are appended as a query string"],["navigate",'The same function, importable directly from "ura"'],["In(path)","Whether a path is the current route — useful for active nav links"],["onNavigate(cb)","Registers a callback that runs on every navigation"],["getCurrentRoute()","Returns the current path"],["getRouteParams()","Returns the matched :params"]]}]},{id:"query-cookies",title:"Query Params & Cookies",blocks:[{type:"code",label:"query.tsx",code:`import { getParams, setQuery } from "ura";

const q = getParams().q || "";       // read ?q=...
setQuery("q", "hello");              // set ?q=hello (null to remove)`},{type:"heading",content:"Cookies"},{type:"code",label:"cookies.tsx",code:`import Ura from "ura";

Ura.setCookie("token", "abc", 7);    // value, days (default 365)
Ura.getCookie("token");              // "abc" | null
Ura.rmCookie("token");`}]},{id:"keep-alive",title:"Keep-Alive",blocks:[{type:"text",content:"By default a route is rebuilt each time you navigate to it, so its state resets. Set keepAlive: true in the page module to cache the instance — state, DOM, and scroll — and resume it when you return."},{type:"code",label:"Editor.tsx",code:`function Editor() {
  /* ... */
}

export default {
  page: Editor,
  keepAlive: true,
};`},{type:"info",content:"Keep-alive is opt-in per page and the cache is LRU-bounded. Dynamic routes are cached per full path, so /reads/a and /reads/b keep their own state independently."}]},{id:"data-fetching",title:"Data Fetching",blocks:[{type:"text",content:"A minimal data layer lives in src/services."},{type:"code",label:"Users.tsx",code:`import Ura, { State } from "ura";
import { useQuery, useMutation } from "../../services/query.js";
import api from "../../services/api.js";

function Users() {
  const { data, loading, error, refetch } = useQuery("users", () =>
    api.get("/api/users"),
  );

  const create = useMutation((user) => api.post("/api/users", user));

  return (
    <div>
      <ura-if cond={loading()}>Loading...</ura-if>
      <button onclick={() => create.mutate({ name: "Sam" })}>Add</button>
      <button onclick={refetch}>Reload</button>
    </div>
  );
}`},{type:"table",headers:["API","Returns","Notes"],rows:[["useQuery(key, fetcher)","{ data, error, loading, refetch }","Caches by key and revalidates in the background"],["useMutation(fn)","{ data, error, loading, mutate }","For writes"],["api","get, post, put, patch, del","A small fetch wrapper"]]}]}]},{label:"Tooling & Deploy",sections:[{id:"cli",title:"CLI",blocks:[{type:"table",headers:["Command","Description"],rows:[["npm start","Dev server with live reload on the configured port"],["npm run build","Static build into out/ plus a docker/ setup"],["npm run build -- --optimize","Bundle and minify the client into out/app.js"],["npm run route <path>","Scaffold a page route (supports nesting and :param)"],["npm run comp <Name>","Scaffold a component (route/Name for a page-local one)"],["npm run config","Interactive project configuration"],["npm run reset","Reset generated state"],["npm run clear","Remove the out/ directory"],["npm run typecheck","Type-check the CLI scripts"]]}]},{id:"dev-orb",title:"Dev Orb",blocks:[{type:"text",content:"In development, UraJS shows a small draggable dev orb in the bottom-left corner. Click it to open the panel; drag it anywhere — its position is remembered."},{type:"info",content:'The orb loads only when window.mode === "dev" and is stripped from production builds, so it never ships.'},{type:"heading",content:"Panel tabs"},{type:"table",headers:["Tab","What it does"],rows:[["Setup","On first run (empty .ura/config.json) the app waits here — fill the project config in the browser instead of the terminal. Saving writes config.json and boots the app; other tabs stay disabled until setup completes"],["Routes","List routes, open or delete them (with a confirm), or create one (supports :param, e.g. blog/:id)"],["Components","Scaffold a global component (src/components/) or one scoped to a route"],["Build","Run npm run build (optionally --optimize) and watch the log stream live"]]},{type:"text",content:"Everything the orb does maps to a CLI command (config / route / comp / build) — use whichever you prefer."}]},{id:"configuration",title:"Configuration",blocks:[{type:"text",content:"Project configuration lives in .ura/config.json. Run npm run config to set these through prompts."},{type:"table",headers:["Key","Values","Meaning"],rows:[["typescript","enable / disable","Scaffold new files as .tsx/.ts or .jsx/.js"],["dirRouting","enable / disable","Generate routes from the src/pages tree"],["defaultRoute","route name","The page served at /"],["styling","CSS / SCSS / Tailwind CSS","Styling pipeline"],["port","number","Dev server port"]]}]},{id:"styling",title:"Styling",blocks:[{type:"text",content:"Plain CSS works out of the box — src/layout.css plus any .css colocated with a page or component. SCSS is compiled when styling is SCSS, and Tailwind is wired up when styling is Tailwind CSS."}]},{id:"deploy",title:"Build & Deploy",blocks:[{type:"text",content:"npm run build writes a static site to out/: transpiled ES modules, an import map that resolves ura, your assets, and the HTML shell. With --optimize, the client is bundled and minified into out/app.js and the import map is dropped."},{type:"text",content:"The build also generates a docker/ folder with a Dockerfile, nginx.conf, docker-compose.yml, and Makefile that serve out/ as static files:"},{type:"bash",label:"bash",code:`cd docker
make        # docker compose up --build -d`},{type:"info",content:"Because the output is static, you can also host out/ on any static host or CDN."}]}]}]};function $b(){return v.jsx("div",{className:"page",children:v.jsx(Qb,{tutorial:Jb})})}const Yv=et.createContext(void 0),Zv="theme-mode";function eE(){try{const t=localStorage.getItem(Zv);if(t==="light"||t==="dark")return t}catch{}return"dark"}function tg(t){document.documentElement.setAttribute("data-mode",t)}function tE({children:t}){const[e,n]=et.useState(()=>{const s=typeof document<"u"?eE():"dark";return typeof document<"u"&&tg(s),s});et.useEffect(()=>{tg(e);try{localStorage.setItem(Zv,e)}catch{}},[e]);const i=s=>{(s==="dark"||s==="light")&&n(s)},a=()=>n(s=>s==="dark"?"light":"dark");return v.jsx(Yv.Provider,{value:{mode:e,setMode:i,toggleMode:a},children:t})}function Kv(){const t=et.useContext(Yv);if(!t)throw new Error("useTheme needs ThemeProvider");return t}const ng=[{to:"/",label:"Home",end:!0},{to:"/projects",label:"Projects"},{to:"/experience",label:"Experience"},{to:"/education",label:"Education"},{to:"/skills",label:"Skills"},{to:"/ura",label:"Ura"},{to:"/resume",label:"Resume"},{to:"/contact",label:"Contact"}];function nE(){const[t,e]=et.useState(!1),{mode:n,toggleMode:i}=Kv(),a=n==="dark";return v.jsxs("header",{style:{position:"sticky",top:0,zIndex:40,backdropFilter:"blur(14px)",background:"color-mix(in srgb, var(--bg) 72%, transparent)",borderBottom:"1px solid var(--line)"},children:[v.jsxs("nav",{"aria-label":"Main",style:{width:"min(1120px, calc(100% - 2rem))",margin:"0 auto",minHeight:"var(--nav-h)",display:"flex",alignItems:"center",gap:"0.75rem"},children:[v.jsx(ql,{to:"/",style:{color:"var(--fg)",textDecoration:"none",fontWeight:650},children:Ye.name}),v.jsx("ul",{className:"nav-desktop",style:{listStyle:"none",margin:"0 0 0 auto",padding:0,gap:"0.15rem"},children:ng.map(s=>v.jsx("li",{children:v.jsx(ql,{to:s.to,end:s.end,style:({isActive:r})=>({display:"block",padding:"0.4rem 0.55rem",color:r?"var(--blue-hi)":"var(--muted)",textDecoration:"none",fontSize:"0.88rem"}),children:s.label})},s.to))}),v.jsxs("a",{className:"btn btn-primary nav-cv",href:Ye.resumePath,download:"Mohammed-Hrima-Resume.pdf",children:[v.jsx(ap,{size:15,"aria-hidden":"true"}),"Download CV"]}),v.jsx("button",{type:"button",onClick:i,className:"btn",style:{padding:"0.4rem"},"aria-label":a?"Switch to light mode":"Switch to dark mode",children:a?v.jsx(YM,{size:16}):v.jsx(WM,{size:16})}),v.jsx("button",{type:"button",className:"btn nav-burger",style:{padding:"0.4rem"},onClick:()=>e(s=>!s),"aria-expanded":t,"aria-controls":"mobile-nav","aria-label":t?"Close menu":"Open menu",children:t?v.jsx(KM,{size:16}):v.jsx(kM,{size:16})})]}),t&&v.jsxs("ul",{id:"mobile-nav",style:{listStyle:"none",margin:0,padding:"0.5rem 1rem 1rem"},children:[ng.map(s=>v.jsx("li",{children:v.jsx(ql,{to:s.to,end:s.end,onClick:()=>e(!1),style:{display:"block",padding:"0.55rem 0",color:"var(--fg)",textDecoration:"none"},children:s.label})},s.to)),v.jsx("li",{children:v.jsx("a",{href:Ye.resumePath,download:"Mohammed-Hrima-Resume.pdf",onClick:()=>e(!1),style:{display:"block",padding:"0.55rem 0",color:"var(--blue-hi)",textDecoration:"none"},children:"Download CV"})})]})]})}function iE(){return v.jsx("footer",{style:{marginTop:"auto",borderTop:"1px solid var(--line)",background:"color-mix(in srgb, var(--bg) 78%, transparent)"},children:v.jsxs("div",{className:"page",style:{display:"flex",justifyContent:"space-between",gap:"1rem",flexWrap:"wrap",paddingBottom:"2rem"},children:[v.jsxs("p",{style:{margin:0,color:"var(--muted)",fontSize:"0.9rem"},children:["© ",new Date().getFullYear()," ",Ye.name]}),v.jsxs("nav",{"aria-label":"Footer",style:{display:"flex",gap:"1rem",fontSize:"0.9rem",flexWrap:"wrap"},children:[v.jsx($t,{className:"ds-link",to:"/resume",children:"Resume"}),v.jsx("a",{className:"ds-link",href:Ye.github,rel:"noopener noreferrer",target:"_blank",children:"GitHub"}),v.jsx("a",{className:"ds-link",href:Ye.uranest,rel:"noopener noreferrer",target:"_blank",children:"Uranest"}),v.jsx($t,{className:"ds-link",to:"/contact",children:"Contact"})]})]})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rp="187",aE=0,ig=1,sE=2,sc=1,rE=2,$r=3,ds=0,xn=1,hi=2,lr=0,vo=1,ag=2,sg=3,rg=4,oE=5,Gs=100,lE=101,cE=102,uE=103,fE=104,dE=200,hE=201,pE=202,mE=203,Qv=204,Jv=205,gE=206,_E=207,vE=208,xE=209,SE=210,yE=211,ME=212,bE=213,EE=214,bd=0,Ed=1,Td=2,Oo=3,Ad=4,Rd=5,wd=6,Cd=7,$v=0,TE=1,AE=2,Xi=0,ex=1,tx=2,nx=3,ix=4,ax=5,sx=6,rx=7,ox=300,xr=301,Io=302,Ju=303,$u=304,Dd=1e3,Vi=1001,Nd=1002,tn=1003,RE=1004,Ml=1005,vn=1006,ef=1007,ya=1008,wn=1009,lx=1010,cx=1011,Fo=1012,op=1013,yi=1014,pi=1015,Mi=1016,lp=1017,cp=1018,Sr=1020,ux=35902,fx=35899,dx=1021,hx=1022,mi=1023,Fa=1026,Ma=1027,px=1028,up=1029,hs=1030,fp=1031,dp=1033,rc=33776,oc=33777,lc=33778,cc=33779,Ud=35840,Ld=35841,Pd=35842,Od=35843,Id=36196,Fd=37492,Bd=37496,zd=37488,Hd=37489,Vc=37490,Gd=37491,kd=37808,Vd=37809,Wd=37810,Xd=37811,qd=37812,jd=37813,Yd=37814,Zd=37815,Kd=37816,Qd=37817,Jd=37818,$d=37819,eh=37820,th=37821,nh=36492,ih=36494,ah=36495,sh=36283,rh=36284,Wc=36285,oh=36286,wE=3200,og=0,CE=1,va="",An="srgb",Xc="srgb-linear",qc="linear",st="srgb",tf=7680,DE=519,NE=512,UE=513,LE=514,mx=515,PE=516,OE=517,gx=518,_x=519,IE=35044,lg="300 es",ai=2e3,Bo=2001;function FE(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function zo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function BE(){const t=zo("canvas");return t.style.display="block",t}const cg={};function ug(...t){const e="THREE."+t.shift();console.log(e,...t)}function vx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ne(...t){t=vx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function nt(...t){t=vx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function uc(...t){const e=t.join(" ");e in cg||(cg[e]=!0,Ne(...t))}function zE(t,e,n){return new Promise(function(i,a){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const HE={[bd]:bd,[Td]:wd,[Ad]:Ad,[Oo]:Rd,[Ed]:Ed,[wd]:Td,[Cd]:Cd,[Rd]:Oo};class Ms{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const a=i[e];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,e);e.target=null}}}const on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nf=Math.PI/180,lh=180/Math.PI;function $o(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[t&255]+on[t>>8&255]+on[t>>16&255]+on[t>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[n&63|128]+on[n>>8&255]+"-"+on[n>>16&255]+on[n>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function je(t,e,n){return Math.max(e,Math.min(n,t))}function GE(t,e){return(t%e+e)%e}function af(t,e,n){return(1-n)*t+n*e}function kE(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function hp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function VE(t,e){if(e.constructor===Float32Array)return t;const n=hp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function WE(t,e){if(e.constructor===Float32Array)return t;const n=hp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const xp=class xp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,a=e.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-e.x,r=this.y-e.y;return this.x=s*i-r*a+e.x,this.y=s*a+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xp.prototype.isVector2=!0;let Je=xp;class Cr{constructor(e=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=a}static slerpFlat(e,n,i,a,s,r,o){let l=i[a+0],c=i[a+1],d=i[a+2],p=i[a+3],f=s[r+0],h=s[r+1],x=s[r+2],T=s[r+3];if(p!==T||l!==f||c!==h||d!==x){let _=l*f+c*h+d*x+p*T;_<0&&(f=-f,h=-h,x=-x,T=-T,_=-_);let u=1-o;if(_<.9995){const m=Math.acos(_),S=Math.sin(m);u=Math.sin(u*m)/S,o=Math.sin(o*m)/S,l=l*u+f*o,c=c*u+h*o,d=d*u+x*o,p=p*u+T*o}else{l=l*u+f*o,c=c*u+h*o,d=d*u+x*o,p=p*u+T*o;const m=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=m,c*=m,d*=m,p*=m}}e[n]=l,e[n+1]=c,e[n+2]=d,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],d=i[a+3],p=s[r],f=s[r+1],h=s[r+2],x=s[r+3];return e[n]=o*x+d*p+l*h-c*f,e[n+1]=l*x+d*f+c*p-o*h,e[n+2]=c*x+d*h+o*f-l*p,e[n+3]=d*x-o*p-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,a){return this._x=e,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,a=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(a/2),p=o(s/2),f=l(i/2),h=l(a/2),x=l(s/2);switch(r){case"XYZ":this._x=f*d*p+c*h*x,this._y=c*h*p-f*d*x,this._z=c*d*x+f*h*p,this._w=c*d*p-f*h*x;break;case"YXZ":this._x=f*d*p+c*h*x,this._y=c*h*p-f*d*x,this._z=c*d*x-f*h*p,this._w=c*d*p+f*h*x;break;case"ZXY":this._x=f*d*p-c*h*x,this._y=c*h*p+f*d*x,this._z=c*d*x+f*h*p,this._w=c*d*p-f*h*x;break;case"ZYX":this._x=f*d*p-c*h*x,this._y=c*h*p+f*d*x,this._z=c*d*x-f*h*p,this._w=c*d*p+f*h*x;break;case"YZX":this._x=f*d*p+c*h*x,this._y=c*h*p+f*d*x,this._z=c*d*x-f*h*p,this._w=c*d*p-f*h*x;break;case"XZY":this._x=f*d*p-c*h*x,this._y=c*h*p-f*d*x,this._z=c*d*x+f*h*p,this._w=c*d*p+f*h*x;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,a=Math.sin(i);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],a=n[4],s=n[8],r=n[1],o=n[5],l=n[9],c=n[2],d=n[6],p=n[10],f=i+o+p;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(d-l)*h,this._y=(s-c)*h,this._z=(r-a)*h}else if(i>o&&i>p){const h=2*Math.sqrt(1+i-o-p);this._w=(d-l)/h,this._x=.25*h,this._y=(a+r)/h,this._z=(s+c)/h}else if(o>p){const h=2*Math.sqrt(1+o-i-p);this._w=(s-c)/h,this._x=(a+r)/h,this._y=.25*h,this._z=(l+d)/h}else{const h=2*Math.sqrt(1+p-i-o);this._w=(r-a)/h,this._x=(s+c)/h,this._y=(l+d)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,a=e._y,s=e._z,r=e._w,o=n._x,l=n._y,c=n._z,d=n._w;return this._x=i*d+r*o+a*c-s*l,this._y=a*d+r*l+s*o-i*c,this._z=s*d+r*c+i*l-a*o,this._w=r*d-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,a=e._y,s=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,n=Math.sin(n*c)/d,this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(e),a*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sp=class Sp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(fg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(fg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=e.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(e){const n=this.x,i=this.y,a=this.z,s=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*a-o*i),d=2*(o*n-s*a),p=2*(s*i-r*n);return this.x=n+l*c+r*p-o*d,this.y=i+l*d+o*c-s*p,this.z=a+l*p+s*d-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,a=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,a=e.y,s=e.z,r=n.x,o=n.y,l=n.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sf.copy(this).projectOnVector(e),this.sub(sf)}reflect(e){return this.sub(sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,a=this.z-e.z;return n*n+i*i+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const a=Math.sin(n)*e;return this.x=a*Math.sin(i),this.y=Math.cos(n)*e,this.z=a*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sp.prototype.isVector3=!0;let X=Sp;const sf=new X,fg=new Cr,yp=class yp{constructor(e,n,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,o,l,c)}set(e,n,i,a,s,r,o,l,c){const d=this.elements;return d[0]=e,d[1]=a,d[2]=o,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],p=i[7],f=i[2],h=i[5],x=i[8],T=a[0],_=a[3],u=a[6],m=a[1],S=a[4],y=a[7],A=a[2],R=a[5],g=a[8];return s[0]=r*T+o*m+l*A,s[3]=r*_+o*S+l*R,s[6]=r*u+o*y+l*g,s[1]=c*T+d*m+p*A,s[4]=c*_+d*S+p*R,s[7]=c*u+d*y+p*g,s[2]=f*T+h*m+x*A,s[5]=f*_+h*S+x*R,s[8]=f*u+h*y+x*g,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return n*r*d-n*o*c-i*s*d+i*o*l+a*s*c-a*r*l}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=d*r-o*c,f=o*l-d*s,h=c*s-r*l,x=n*p+i*f+a*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/x;return e[0]=p*T,e[1]=(a*c-d*i)*T,e[2]=(o*i-a*r)*T,e[3]=f*T,e[4]=(d*n-a*l)*T,e[5]=(a*s-o*n)*T,e[6]=h*T,e[7]=(i*l-c*n)*T,e[8]=(r*n-i*s)*T,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+e,-a*c,a*l,-a*(-c*r+l*o)+o+n,0,0,1),this}scale(e,n){return uc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(rf.makeScale(e,n)),this}rotate(e){return uc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(rf.makeRotation(-e)),this}translate(e,n){return uc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(rf.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};yp.prototype.isMatrix3=!0;let Le=yp;const rf=new Le,dg=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hg=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function XE(){const t={enabled:!0,workingColorSpace:Xc,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===st&&(a.r=qi(a.r),a.g=qi(a.g),a.b=qi(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===st&&(a.r=cr(a.r),a.g=cr(a.g),a.b=cr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===va?qc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[r].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Xc]:{primaries:e,whitePoint:i,transfer:qc,toXYZ:dg,fromXYZ:hg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:e,whitePoint:i,transfer:st,toXYZ:dg,fromXYZ:hg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),t}const qe=XE();function qi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function cr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ts;class qE{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ts===void 0&&(Ts=zo("canvas")),Ts.width=e.width,Ts.height=e.height;const a=Ts.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),i=Ts}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=zo("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const a=i.getImageData(0,0,e.width,e.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=qi(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qi(n[i]/255)*255):n[i]=qi(n[i]);return{data:n,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jE=0;class pp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jE++}),this.uuid=$o(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(of(a[r].image)):s.push(of(a[r]))}else s=of(a);i.url=s}return n||(e.images[this.uuid]=i),i}}function of(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?qE.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let YE=0;const lf=new X;class nn extends Ms{constructor(e=nn.DEFAULT_IMAGE,n=nn.DEFAULT_MAPPING,i=Vi,a=Vi,s=vn,r=ya,o=mi,l=wn,c=nn.DEFAULT_ANISOTROPY,d=va){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:YE++}),this.uuid=$o(),this.name="",this.source=new pp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lf).x}get height(){return this.source.getSize(lf).y}get depth(){return this.source.getSize(lf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ne(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Ne(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ox)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Dd:e.x=e.x-Math.floor(e.x);break;case Vi:e.x=e.x<0?0:1;break;case Nd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Dd:e.y=e.y-Math.floor(e.y);break;case Vi:e.y=e.y<0?0:1;break;case Nd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=ox;nn.DEFAULT_ANISOTROPY=1;const Mp=class Mp{constructor(e=0,n=0,i=0,a=1){this.x=e,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,a){return this.x=e,this.y=n,this.z=i,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,a=this.z,s=this.w,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,a,s;const l=e.elements,c=l[0],d=l[4],p=l[8],f=l[1],h=l[5],x=l[9],T=l[2],_=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(p-T)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+f)<.1&&Math.abs(p+T)<.1&&Math.abs(x+_)<.1&&Math.abs(c+h+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,y=(h+1)/2,A=(u+1)/2,R=(d+f)/4,g=(p+T)/4,E=(x+_)/4;return S>y&&S>A?S<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(S),a=R/i,s=g/i):y>A?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=R/a,s=E/a):A<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(A),i=g/s,a=E/s),this.set(i,a,s,n),this}let m=Math.sqrt((_-x)*(_-x)+(p-T)*(p-T)+(f-d)*(f-d));return Math.abs(m)<.001&&(m=1),this.x=(_-x)/m,this.y=(p-T)/m,this.z=(f-d)/m,this.w=Math.acos((c+h+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this.w=je(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this.w=je(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mp.prototype.isVector4=!0;let bt=Mp;class ZE extends Ms{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new bt(0,0,e,n),this.scissorTest=!1,this.viewport=new bt(0,0,e,n),this.textures=[];const a=i.count;for(let s=0;s<a;s++)this.textures[s]=new nn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=e,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},e.textures[n].image);this.textures[n].source=new pp(a)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xi extends ZE{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class xx extends nn{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=tn,this.minFilter=tn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class KE extends nn{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=tn,this.minFilter=tn,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Yc=class Yc{constructor(e,n,i,a,s,r,o,l,c,d,p,f,h,x,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,a,s,r,o,l,c,d,p,f,h,x,T,_)}set(e,n,i,a,s,r,o,l,c,d,p,f,h,x,T,_){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=a,u[1]=s,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=p,u[14]=f,u[3]=h,u[7]=x,u[11]=T,u[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,a=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),r=1/As.setFromMatrixColumn(e,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,a=e.y,s=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),d=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const f=r*d,h=r*p,x=o*d,T=o*p;n[0]=l*d,n[4]=-l*p,n[8]=c,n[1]=h+x*c,n[5]=f-T*c,n[9]=-o*l,n[2]=T-f*c,n[6]=x+h*c,n[10]=r*l}else if(e.order==="YXZ"){const f=l*d,h=l*p,x=c*d,T=c*p;n[0]=f+T*o,n[4]=x*o-h,n[8]=r*c,n[1]=r*p,n[5]=r*d,n[9]=-o,n[2]=h*o-x,n[6]=T+f*o,n[10]=r*l}else if(e.order==="ZXY"){const f=l*d,h=l*p,x=c*d,T=c*p;n[0]=f-T*o,n[4]=-r*p,n[8]=x+h*o,n[1]=h+x*o,n[5]=r*d,n[9]=T-f*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(e.order==="ZYX"){const f=r*d,h=r*p,x=o*d,T=o*p;n[0]=l*d,n[4]=x*c-h,n[8]=f*c+T,n[1]=l*p,n[5]=T*c+f,n[9]=h*c-x,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(e.order==="YZX"){const f=r*l,h=r*c,x=o*l,T=o*c;n[0]=l*d,n[4]=T-f*p,n[8]=x*p+h,n[1]=p,n[5]=r*d,n[9]=-o*d,n[2]=-c*d,n[6]=h*p+x,n[10]=f-T*p}else if(e.order==="XZY"){const f=r*l,h=r*c,x=o*l,T=o*c;n[0]=l*d,n[4]=-p,n[8]=c*d,n[1]=f*p+T,n[5]=r*d,n[9]=h*p-x,n[2]=x*p-h,n[6]=o*d,n[10]=T*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(QE,e,JE)}lookAt(e,n,i){const a=this.elements;return Mn.subVectors(e,n),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),ia.crossVectors(i,Mn),ia.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),ia.crossVectors(i,Mn)),ia.normalize(),bl.crossVectors(Mn,ia),a[0]=ia.x,a[4]=bl.x,a[8]=Mn.x,a[1]=ia.y,a[5]=bl.y,a[9]=Mn.y,a[2]=ia.z,a[6]=bl.z,a[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,a=n.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],p=i[5],f=i[9],h=i[13],x=i[2],T=i[6],_=i[10],u=i[14],m=i[3],S=i[7],y=i[11],A=i[15],R=a[0],g=a[4],E=a[8],F=a[12],C=a[1],P=a[5],V=a[9],Y=a[13],N=a[2],k=a[6],L=a[10],I=a[14],j=a[3],G=a[7],K=a[11],ne=a[15];return s[0]=r*R+o*C+l*N+c*j,s[4]=r*g+o*P+l*k+c*G,s[8]=r*E+o*V+l*L+c*K,s[12]=r*F+o*Y+l*I+c*ne,s[1]=d*R+p*C+f*N+h*j,s[5]=d*g+p*P+f*k+h*G,s[9]=d*E+p*V+f*L+h*K,s[13]=d*F+p*Y+f*I+h*ne,s[2]=x*R+T*C+_*N+u*j,s[6]=x*g+T*P+_*k+u*G,s[10]=x*E+T*V+_*L+u*K,s[14]=x*F+T*Y+_*I+u*ne,s[3]=m*R+S*C+y*N+A*j,s[7]=m*g+S*P+y*k+A*G,s[11]=m*E+S*V+y*L+A*K,s[15]=m*F+S*Y+y*I+A*ne,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[12],r=e[1],o=e[5],l=e[9],c=e[13],d=e[2],p=e[6],f=e[10],h=e[14],x=e[3],T=e[7],_=e[11],u=e[15],m=l*h-c*f,S=o*h-c*p,y=o*f-l*p,A=r*h-c*d,R=r*f-l*d,g=r*p-o*d;return n*(T*m-_*S+u*y)-i*(x*m-_*A+u*R)+a*(x*S-T*A+u*g)-s*(x*y-T*R+_*g)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],a=e[8],s=e[1],r=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return n*(r*d-o*c)-i*(s*d-o*l)+a*(s*c-r*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=n,a[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],a=e[2],s=e[3],r=e[4],o=e[5],l=e[6],c=e[7],d=e[8],p=e[9],f=e[10],h=e[11],x=e[12],T=e[13],_=e[14],u=e[15],m=n*o-i*r,S=n*l-a*r,y=n*c-s*r,A=i*l-a*o,R=i*c-s*o,g=a*c-s*l,E=d*T-p*x,F=d*_-f*x,C=d*u-h*x,P=p*_-f*T,V=p*u-h*T,Y=f*u-h*_,N=m*Y-S*V+y*P+A*C-R*F+g*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/N;return e[0]=(o*Y-l*V+c*P)*k,e[1]=(a*V-i*Y-s*P)*k,e[2]=(T*g-_*R+u*A)*k,e[3]=(f*R-p*g-h*A)*k,e[4]=(l*C-r*Y-c*F)*k,e[5]=(n*Y-a*C+s*F)*k,e[6]=(_*y-x*g-u*S)*k,e[7]=(d*g-f*y+h*S)*k,e[8]=(r*V-o*C+c*E)*k,e[9]=(i*C-n*V-s*E)*k,e[10]=(x*R-T*y+u*m)*k,e[11]=(p*y-d*R-h*m)*k,e[12]=(o*F-r*P-l*E)*k,e[13]=(n*P-i*F+a*E)*k,e[14]=(T*S-x*A-_*m)*k,e[15]=(d*A-p*S+f*m)*k,this}scale(e){const n=this.elements,i=e.x,a=e.y,s=e.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=e.x,o=e.y,l=e.z,c=s*r,d=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,d*o+i,d*l-a*r,0,c*l-a*o,d*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,a,s,r){return this.set(1,i,s,0,e,1,r,0,n,a,1,0,0,0,0,1),this}compose(e,n,i){const a=this.elements,s=n._x,r=n._y,o=n._z,l=n._w,c=s+s,d=r+r,p=o+o,f=s*c,h=s*d,x=s*p,T=r*d,_=r*p,u=o*p,m=l*c,S=l*d,y=l*p,A=i.x,R=i.y,g=i.z;return a[0]=(1-(T+u))*A,a[1]=(h+y)*A,a[2]=(x-S)*A,a[3]=0,a[4]=(h-y)*R,a[5]=(1-(f+u))*R,a[6]=(_+m)*R,a[7]=0,a[8]=(x+S)*g,a[9]=(_-m)*g,a[10]=(1-(f+T))*g,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,n,i){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let r=As.set(a[0],a[1],a[2]).length();const o=As.set(a[4],a[5],a[6]).length(),l=As.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Jn.copy(this);const c=1/r,d=1/o,p=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=d,Jn.elements[5]*=d,Jn.elements[6]*=d,Jn.elements[8]*=p,Jn.elements[9]*=p,Jn.elements[10]*=p,n.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,n,i,a,s,r,o=ai,l=!1){const c=this.elements,d=2*s/(n-e),p=2*s/(i-a),f=(n+e)/(n-e),h=(i+a)/(i-a);let x,T;if(l)x=s/(r-s),T=r*s/(r-s);else if(o===ai)x=-(r+s)/(r-s),T=-2*r*s/(r-s);else if(o===Bo)x=-r/(r-s),T=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,a,s,r,o=ai,l=!1){const c=this.elements,d=2/(n-e),p=2/(i-a),f=-(n+e)/(n-e),h=-(i+a)/(i-a);let x,T;if(l)x=1/(r-s),T=r/(r-s);else if(o===ai)x=-2/(r-s),T=-(r+s)/(r-s);else if(o===Bo)x=-1/(r-s),T=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Yc.prototype.isMatrix4=!0;let xt=Yc;const As=new X,Jn=new xt,QE=new X(0,0,0),JE=new X(1,1,1),ia=new X,bl=new X,Mn=new X,pg=new xt,mg=new Cr;class ps{constructor(e=0,n=0,i=0,a=ps.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,a=this._order){return this._x=e,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const a=e.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],d=a[9],p=a[2],f=a[6],h=a[10];switch(n){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-je(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,h),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return pg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return mg.setFromEuler(this),this.setFromQuaternion(mg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ps.DEFAULT_ORDER="XYZ";class Sx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $E=0;const gg=new X,Rs=new Cr,Di=new xt,El=new X,Gr=new X,eT=new X,tT=new Cr,_g=new X(1,0,0),vg=new X(0,1,0),xg=new X(0,0,1),Sg={type:"added"},nT={type:"removed"},ws={type:"childadded",child:null},cf={type:"childremoved",child:null};class mn extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$E++}),this.uuid=$o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new X,n=new ps,i=new Cr,a=new X(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new xt},normalMatrix:{value:new Le}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,n){return Rs.setFromAxisAngle(e,n),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(_g,e)}rotateY(e){return this.rotateOnAxis(vg,e)}rotateZ(e){return this.rotateOnAxis(xg,e)}translateOnAxis(e,n){return gg.copy(e).applyQuaternion(this.quaternion),this.position.add(gg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(_g,e)}translateY(e){return this.translateOnAxis(vg,e)}translateZ(e){return this.translateOnAxis(xg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?El.copy(e):El.set(e,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Gr,El,this.up):Di.lookAt(El,Gr,this.up),this.quaternion.setFromRotationMatrix(Di),a&&(Di.extractRotation(a.matrixWorld),Rs.setFromRotationMatrix(Di),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sg),ws.child=e,this.dispatchEvent(ws),ws.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(nT),cf.child=e,this.dispatchEvent(cf),cf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sg),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(e,n);if(r!==void 0)return r}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,eT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,tT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,a=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));a.material=o}else a.material=s(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(e.animations,l))}}if(n){const o=r(e.geometries),l=r(e.materials),c=r(e.textures),d=r(e.images),p=r(e.shapes),f=r(e.skeletons),h=r(e.animations),x=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=a,i;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const a=e.children[i];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}mn.DEFAULT_UP=new X(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class eo extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iT={type:"move"};class uf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new eo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new eo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new eo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(const T of e.hand.values()){const _=n.getJointPose(T,i),u=this._getHandJoint(c,T);_!==null&&(u.matrix.fromArray(_.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=_.radius),u.visible=_!==null}const d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=d.position.distanceTo(p.position),h=.02,x=.005;c.inputState.pinching&&f>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(a=n.getPose(e.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iT)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new eo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const yx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},aa={h:0,s:0,l:0},Tl={h:0,s:0,l:0};function ff(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Qe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=An){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,n),this}setRGB(e,n,i,a=qe.workingColorSpace){return this.r=e,this.g=n,this.b=i,qe.colorSpaceToWorking(this,a),this}setHSL(e,n,i,a=qe.workingColorSpace){if(e=GE(e,1),n=je(n,0,1),i=je(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=ff(r,s,e+1/3),this.g=ff(r,s,e),this.b=ff(r,s,e-1/3)}return qe.colorSpaceToWorking(this,a),this}setStyle(e,n=An){function i(s){s!==void 0&&parseFloat(s)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ne("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=An){const i=yx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=An){return qe.workingToColorSpace(ln.copy(this),e),Math.round(je(ln.r*255,0,255))*65536+Math.round(je(ln.g*255,0,255))*256+Math.round(je(ln.b*255,0,255))}getHexString(e=An){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=qe.workingColorSpace){qe.workingToColorSpace(ln.copy(this),n);const i=ln.r,a=ln.g,s=ln.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const p=r-o;switch(c=d<=.5?p/(r+o):p/(2-r-o),r){case i:l=(a-s)/p+(a<s?6:0);break;case a:l=(s-i)/p+2;break;case s:l=(i-a)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,n=qe.workingColorSpace){return qe.workingToColorSpace(ln.copy(this),n),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=An){qe.workingToColorSpace(ln.copy(this),e);const n=ln.r,i=ln.g,a=ln.b;return e!==An?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(e,n,i){return this.getHSL(aa),this.setHSL(aa.h+e,aa.s+n,aa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(aa),e.getHSL(Tl);const i=af(aa.h,Tl.h,n),a=af(aa.s,Tl.s,n),s=af(aa.l,Tl.l,n);return this.setHSL(i,a,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,a=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new Qe;Qe.NAMES=yx;class mp{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=n}clone(){return new mp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class aT extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ps,this.environmentIntensity=1,this.environmentRotation=new ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const $n=new X,Ni=new X,df=new X,Ui=new X,Cs=new X,Ds=new X,yg=new X,hf=new X,pf=new X,mf=new X,gf=new bt,_f=new bt,vf=new bt;class ii{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,a){a.subVectors(i,n),$n.subVectors(e,n),a.cross($n);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(e,n,i,a,s){$n.subVectors(a,n),Ni.subVectors(i,n),df.subVectors(e,n);const r=$n.dot($n),o=$n.dot(Ni),l=$n.dot(df),c=Ni.dot(Ni),d=Ni.dot(df),p=r*c-o*o;if(p===0)return s.set(0,0,0),null;const f=1/p,h=(c*l-o*d)*f,x=(r*d-o*l)*f;return s.set(1-h-x,x,h)}static containsPoint(e,n,i,a){return this.getBarycoord(e,n,i,a,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,n,i,a,s,r,o,l){return this.getBarycoord(e,n,i,a,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(r,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,n,i,a,s,r){return gf.setScalar(0),_f.setScalar(0),vf.setScalar(0),gf.fromBufferAttribute(e,n),_f.fromBufferAttribute(e,i),vf.fromBufferAttribute(e,a),r.setScalar(0),r.addScaledVector(gf,s.x),r.addScaledVector(_f,s.y),r.addScaledVector(vf,s.z),r}static isFrontFacing(e,n,i,a){return $n.subVectors(i,n),Ni.subVectors(e,n),$n.cross(Ni).dot(a)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,a){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,n,i,a){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),$n.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ii.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,a,s){return ii.getInterpolation(e,this.a,this.b,this.c,n,i,a,s)}containsPoint(e){return ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,a=this.b,s=this.c;let r,o;Cs.subVectors(a,i),Ds.subVectors(s,i),hf.subVectors(e,i);const l=Cs.dot(hf),c=Ds.dot(hf);if(l<=0&&c<=0)return n.copy(i);pf.subVectors(e,a);const d=Cs.dot(pf),p=Ds.dot(pf);if(d>=0&&p<=d)return n.copy(a);const f=l*p-d*c;if(f<=0&&l>=0&&d<=0&&l-d>0)return r=l/(l-d),n.copy(i).addScaledVector(Cs,r);mf.subVectors(e,s);const h=Cs.dot(mf),x=Ds.dot(mf);if(x>=0&&h<=x)return n.copy(s);const T=h*c-l*x;if(T<=0&&c>=0&&x<=0)return o=c/(c-x),n.copy(i).addScaledVector(Ds,o);const _=d*x-h*p;if(_<=0&&p-d>=0&&h-x>=0)return yg.subVectors(s,a),o=(p-d)/(p-d+(h-x)),n.copy(a).addScaledVector(yg,o);const u=1/(_+T+f);return r=T*u,o=f*u,n.copy(i).addScaledVector(Cs,r).addScaledVector(Ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class el{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ei.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ei.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ei.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ei):ei.fromBufferAttribute(s,r),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Al.copy(i.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}const a=e.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(kr),Rl.subVectors(this.max,kr),Ns.subVectors(e.a,kr),Us.subVectors(e.b,kr),Ls.subVectors(e.c,kr),sa.subVectors(Us,Ns),ra.subVectors(Ls,Us),qa.subVectors(Ns,Ls);let n=[0,-sa.z,sa.y,0,-ra.z,ra.y,0,-qa.z,qa.y,sa.z,0,-sa.x,ra.z,0,-ra.x,qa.z,0,-qa.x,-sa.y,sa.x,0,-ra.y,ra.x,0,-qa.y,qa.x,0];return!xf(n,Ns,Us,Ls,Rl)||(n=[1,0,0,0,1,0,0,0,1],!xf(n,Ns,Us,Ls,Rl))?!1:(wl.crossVectors(sa,ra),n=[wl.x,wl.y,wl.z],xf(n,Ns,Us,Ls,Rl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Li=[new X,new X,new X,new X,new X,new X,new X,new X],ei=new X,Al=new el,Ns=new X,Us=new X,Ls=new X,sa=new X,ra=new X,qa=new X,kr=new X,Rl=new X,wl=new X,ja=new X;function xf(t,e,n,i,a){for(let s=0,r=t.length-3;s<=r;s+=3){ja.fromArray(t,s);const o=a.x*Math.abs(ja.x)+a.y*Math.abs(ja.y)+a.z*Math.abs(ja.z),l=e.dot(ja),c=n.dot(ja),d=i.dot(ja);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Dt=new X,Cl=new Je;let sT=0;class Ua extends Ms{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sT++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=IE,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?hp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[e+a]=n.array[i+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Cl.fromBufferAttribute(this,n),Cl.applyMatrix3(e),this.setXY(n,Cl.x,Cl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix3(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyMatrix4(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.applyNormalMatrix(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Dt.fromBufferAttribute(this,n),Dt.transformDirection(e),this.setXYZ(n,Dt.x,Dt.y,Dt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,a){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this}setXYZW(e,n,i,a,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=a,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):VE(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):WE(e,this.array)}}class Mx extends Ua{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class bx extends Ua{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ji extends Ua{constructor(e,n,i){super(new Float32Array(e),n,i)}}const rT=new el,Vr=new X,Sf=new X;class hu{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):rT.setFromPoints(e).getCenter(i);let a=0;for(let s=0,r=e.length;s<r;s++)a=Math.max(a,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vr.subVectors(e,this.center);const n=Vr.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(Vr,a/i),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vr.copy(e.center).add(Sf)),this.expandByPoint(Vr.copy(e.center).sub(Sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let oT=0;const zn=new xt,yf=new mn,Ps=new X,bn=new el,Wr=new el,Wt=new X;class $i extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oT++}),this.uuid=$o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(FE(e)?bx:Mx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Le().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,n,i){return zn.makeTranslation(e,n,i),this.applyMatrix4(zn),this}scale(e,n,i){return zn.makeScale(e,n,i),this.applyMatrix4(zn),this}lookAt(e){return yf.lookAt(e),yf.updateMatrix(),this.applyMatrix4(yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=e.length;a<s;a++){const r=e[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ji(i,3))}else{const i=Math.min(e.length,n.count);for(let a=0;a<i;a++){const s=e[a];n.setXYZ(a,s.x,s.y,s.z||0)}e.length>n.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new el);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hu);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),n)for(let s=0,r=n.length;s<r;s++){const o=n[s];Wr.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(bn.min,Wr.min),bn.expandByPoint(Wt),Wt.addVectors(bn.max,Wr.max),bn.expandByPoint(Wt)):(bn.expandByPoint(Wr.min),bn.expandByPoint(Wr.max))}bn.getCenter(i);let a=0;for(let s=0,r=e.count;s<r;s++)Wt.fromBufferAttribute(e,s),a=Math.max(a,i.distanceToSquared(Wt));if(n)for(let s=0,r=n.length;s<r;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Wt.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(e,c),Wt.add(Ps)),a=Math.max(a,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;let r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ua(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));const o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new X,l[F]=new X;const d=new X,p=new X,f=new X,h=new Je,x=new Je,T=new Je,_=new X,u=new X;function m(F,C,P){c[F]=c[C]=c[P]=1,d.fromBufferAttribute(i,F),p.fromBufferAttribute(i,C),f.fromBufferAttribute(i,P),h.fromBufferAttribute(s,F),x.fromBufferAttribute(s,C),T.fromBufferAttribute(s,P),p.sub(d),f.sub(d),x.sub(h),T.sub(h);const V=1/(x.x*T.y-T.x*x.y);isFinite(V)&&(_.copy(p).multiplyScalar(T.y).addScaledVector(f,-x.y).multiplyScalar(V),u.copy(f).multiplyScalar(x.x).addScaledVector(p,-T.x).multiplyScalar(V),o[F].add(_),o[C].add(_),o[P].add(_),l[F].add(u),l[C].add(u),l[P].add(u))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let F=0,C=S.length;F<C;++F){const P=S[F],V=P.start,Y=P.count;for(let N=V,k=V+Y;N<k;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new X,A=new X,R=new X,g=new X;function E(F){R.fromBufferAttribute(a,F),g.copy(R);const C=o[F];y.copy(C),y.sub(R.multiplyScalar(R.dot(C))).normalize(),A.crossVectors(g,C);const V=A.dot(l[F])<0?-1:1;r.setXYZW(F,y.x,y.y,y.z,V)}for(let F=0,C=i.count;F<C;++F)c[F]&&E(F);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ua(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const a=new X,s=new X,r=new X,o=new X,l=new X,c=new X,d=new X,p=new X;if(e)for(let f=0,h=e.count;f<h;f+=3){const x=e.getX(f+0),T=e.getX(f+1),_=e.getX(f+2);a.fromBufferAttribute(n,x),s.fromBufferAttribute(n,T),r.fromBufferAttribute(n,_),d.subVectors(r,s),p.subVectors(a,s),d.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,_),o.add(d),l.add(d),c.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(T,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let f=0,h=n.count;f<h;f+=3)a.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),r.fromBufferAttribute(n,f+2),d.subVectors(r,s),p.subVectors(a,s),d.cross(p),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Wt.fromBufferAttribute(e,n),Wt.normalize(),e.setXYZ(n,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,p=o.normalized,f=new c.constructor(l.length*d);let h=0,x=0;for(let T=0,_=l.length;T<_;T++){o.isInterleavedBufferAttribute?h=l[T]*o.data.stride+o.offset:h=l[T]*d;for(let u=0;u<d;u++)f[x++]=c[h++]}return new Ua(f,d,p)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new $i,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,p=c.length;d<p;d++){const f=c[d],h=e(f,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let p=0,f=c.length;p<f;p++){const h=c[p];d.push(h.toJSON(e.data))}d.length>0&&(a[l]=d,s=!0)}s&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const a=e.attributes;for(const c in a){const d=a[c];this.setAttribute(c,d.clone(n))}const s=e.morphAttributes;for(const c in s){const d=[],p=s[c];for(let f=0,h=p.length;f<h;f++)d.push(p[f].clone(n));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let c=0,d=r.length;c<d;c++){const p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Mf=new X,lT=new X,cT=new Le;class ha{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,a){return this.normal.set(e,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const a=Mf.subVectors(i,n).cross(lT.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const a=e.delta(Mf),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(e.start).addScaledVector(a,r)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||cT.getNormalMatrix(e),a=this.coplanarPoint(Mf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uT=0;class tl extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uT++}),this.uuid=$o(),this.name="",this.type="Material",this.blending=vo,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qv,this.blendDst=Jv,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=DE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tf,this.stencilZFail=tf,this.stencilZPass=tf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ne(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Ne(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector2&&i&&i.isVector2||a&&a.isEuler&&i&&i.isEuler||a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(n){const s=a(e.textures),r=a(e.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ha().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Pi=new X,bf=new X,Dl=new X,Nl=new X;class Ex{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Pi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,n),Pi.distanceToSquared(e))}distanceSqToSegment(e,n,i,a){bf.copy(e).add(n).multiplyScalar(.5),Dl.copy(n).sub(e).normalize(),Nl.copy(this.origin).sub(bf);const s=e.distanceTo(n)*.5,r=-this.direction.dot(Dl),o=Nl.dot(this.direction),l=-Nl.dot(Dl),c=Nl.lengthSq(),d=Math.abs(1-r*r);let p,f,h,x;if(d>0)if(p=r*l-o,f=r*o-l,x=s*d,p>=0)if(f>=-x)if(f<=x){const T=1/d;p*=T,f*=T,h=p*(p+r*f+2*o)+f*(r*p+f+2*l)+c}else f=s,p=Math.max(0,-(r*f+o)),h=-p*p+f*(f+2*l)+c;else f=-s,p=Math.max(0,-(r*f+o)),h=-p*p+f*(f+2*l)+c;else f<=-x?(p=Math.max(0,-(-r*s+o)),f=p>0?-s:Math.min(Math.max(-s,-l),s),h=-p*p+f*(f+2*l)+c):f<=x?(p=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(p=Math.max(0,-(r*s+o)),f=p>0?s:Math.min(Math.max(-s,-l),s),h=-p*p+f*(f+2*l)+c);else f=r>0?-s:s,p=Math.max(0,-(r*f+o)),h=-p*p+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),a&&a.copy(bf).addScaledVector(Dl,f),h}intersectSphere(e,n){if(e.radius<0)return null;Pi.subVectors(e.center,this.origin);const i=Pi.dot(this.direction),a=Pi.dot(Pi)-i*i,s=e.radius*e.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,a,s,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,a=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,a=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),p>=0?(o=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(o=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,n,i,a,s){const r=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=e.x-r.x,f=e.y-r.y,h=e.z-r.z,x=n.x-r.x,T=n.y-r.y,_=n.z-r.z,u=i.x-r.x,m=i.y-r.y,S=i.z-r.z,y=Math.abs(l),A=Math.abs(c),R=Math.abs(d);let g,E,F,C,P,V,Y,N,k,L,I,j;if(y>=A&&y>=R?(F=l,V=p,k=x,j=u,l>=0?(g=c,E=d,C=f,P=h,Y=T,N=_,L=m,I=S):(g=d,E=c,C=h,P=f,Y=_,N=T,L=S,I=m)):A>=R?(F=c,V=f,k=T,j=m,c>=0?(g=d,E=l,C=h,P=p,Y=_,N=x,L=S,I=u):(g=l,E=d,C=p,P=h,Y=x,N=_,L=u,I=S)):(F=d,V=h,k=_,j=S,d>=0?(g=l,E=c,C=p,P=f,Y=x,N=T,L=u,I=m):(g=c,E=l,C=f,P=p,Y=T,N=x,L=m,I=u)),F===0)return null;const G=g/F,K=E/F,ne=1/F,xe=C-G*V,De=P-K*V,Z=Y-G*k,he=N-K*k,ye=L-G*j,Re=I-K*j,_e=ye*he-Re*Z,Oe=xe*Re-De*ye,wt=Z*De-he*xe;if(a){if(_e<0||Oe<0||wt<0)return null}else if((_e<0||Oe<0||wt<0)&&(_e>0||Oe>0||wt>0))return null;const Ce=_e+Oe+wt;if(Ce===0)return null;const it=ne*(_e*V+Oe*k+wt*j);return(Ce>0?it<0:it>0)?null:this.at(it/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Tx extends tl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ps,this.combine=$v,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mg=new xt,Ya=new Ex,Ul=new hu,bg=new X,Ll=new X,Pl=new X,Ol=new X,Ef=new X,Il=new X,Eg=new X,Fl=new X;class Ba extends mn{constructor(e=new $i,n=new Tx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,e);const o=this.morphTargetInfluences;if(s&&o){Il.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],p=s[l];d!==0&&(Ef.fromBufferAttribute(p,e),r?Il.addScaledVector(Ef,d):Il.addScaledVector(Ef.sub(n),d))}n.add(Il)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(s),Ya.copy(e.ray).recast(e.near),!(Ul.containsPoint(Ya.origin)===!1&&(Ya.intersectSphere(Ul,bg)===null||Ya.origin.distanceToSquared(bg)>(e.far-e.near)**2))&&(Mg.copy(s).invert(),Ya.copy(e.ray).applyMatrix4(Mg),!(i.boundingBox!==null&&Ya.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Ya)))}_computeIntersections(e,n,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,p=s.attributes.normal,f=s.groups,h=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,T=f.length;x<T;x++){const _=f[x],u=r[_.materialIndex],m=Math.max(_.start,h.start),S=Math.min(o.count,Math.min(_.start+_.count,h.start+h.count));for(let y=m,A=S;y<A;y+=3){const R=o.getX(y),g=o.getX(y+1),E=o.getX(y+2);a=Bl(this,u,e,i,c,d,p,R,g,E),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=_.materialIndex,n.push(a))}}else{const x=Math.max(0,h.start),T=Math.min(o.count,h.start+h.count);for(let _=x,u=T;_<u;_+=3){const m=o.getX(_),S=o.getX(_+1),y=o.getX(_+2);a=Bl(this,r,e,i,c,d,p,m,S,y),a&&(a.faceIndex=Math.floor(_/3),n.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,T=f.length;x<T;x++){const _=f[x],u=r[_.materialIndex],m=Math.max(_.start,h.start),S=Math.min(l.count,Math.min(_.start+_.count,h.start+h.count));for(let y=m,A=S;y<A;y+=3){const R=y,g=y+1,E=y+2;a=Bl(this,u,e,i,c,d,p,R,g,E),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=_.materialIndex,n.push(a))}}else{const x=Math.max(0,h.start),T=Math.min(l.count,h.start+h.count);for(let _=x,u=T;_<u;_+=3){const m=_,S=_+1,y=_+2;a=Bl(this,r,e,i,c,d,p,m,S,y),a&&(a.faceIndex=Math.floor(_/3),n.push(a))}}}}function fT(t,e,n,i,a,s,r,o){let l;if(e.side===xn?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,e.side===ds,o),l===null)return null;Fl.copy(o),Fl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Fl);return c<n.near||c>n.far?null:{distance:c,point:Fl.clone(),object:t}}function Bl(t,e,n,i,a,s,r,o,l,c){t.getVertexPosition(o,Ll),t.getVertexPosition(l,Pl),t.getVertexPosition(c,Ol);const d=fT(t,e,n,i,Ll,Pl,Ol,Eg);if(d){const p=new X;ii.getBarycoord(Eg,Ll,Pl,Ol,p),a&&(d.uv=ii.getInterpolatedAttribute(a,o,l,c,p,new Je)),s&&(d.uv1=ii.getInterpolatedAttribute(s,o,l,c,p,new Je)),r&&(d.normal=ii.getInterpolatedAttribute(r,o,l,c,p,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new X,materialIndex:0};ii.getNormal(Ll,Pl,Ol,f.normal),d.face=f,d.barycoord=p}return d}class dT extends nn{constructor(e=null,n=1,i=1,a,s,r,o,l,c=tn,d=tn,p,f){super(null,r,o,l,c,d,a,s,p,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Za=new hu,hT=new Je(.5,.5),zl=new X;class Ho{constructor(e=new ha,n=new ha,i=new ha,a=new ha,s=new ha,r=new ha){this.planes=[e,n,i,a,s,r]}set(e,n,i,a,s,r){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ai,i=!1){const a=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],c=s[3],d=s[4],p=s[5],f=s[6],h=s[7],x=s[8],T=s[9],_=s[10],u=s[11],m=s[12],S=s[13],y=s[14],A=s[15];if(a[0].setComponents(c-r,h-d,u-x,A-m).normalize(),a[1].setComponents(c+r,h+d,u+x,A+m).normalize(),a[2].setComponents(c+o,h+p,u+T,A+S).normalize(),a[3].setComponents(c-o,h-p,u-T,A-S).normalize(),i)a[4].setComponents(l,f,_,y).normalize(),a[5].setComponents(c-l,h-f,u-_,A-y).normalize();else if(a[4].setComponents(c-l,h-f,u-_,A-y).normalize(),n===ai)a[5].setComponents(c+l,h+f,u+_,A+y).normalize();else if(n===Bo)a[5].setComponents(l,f,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Za.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Za)}intersectsSprite(e){Za.center.set(0,0,0);const n=hT.distanceTo(e.center);return Za.radius=.7071067811865476+n,Za.applyMatrix4(e.matrixWorld),this.intersectsSphere(Za)}intersectsSphere(e){const n=this.planes,i=e.center,a=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(zl.x=a.normal.x>0?e.max.x:e.min.x,zl.y=a.normal.y>0?e.max.y:e.min.y,zl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tg=new xt;class gp{constructor(){this.coordinateSystem=ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let a=0;a<n.length;a++){const s=n[a];Tg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[a]===void 0&&(i[a]=new Ho),i[a].setFromProjectionMatrix(Tg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let a=0;a<e._count;a++)n[a]===void 0&&(n[a]=new Ho),n[a].copy(i[a]);return this._count=e._count,this}clone(){return new gp().copy(this)}}class Ax extends tl{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ag=new xt,ch=new Ex,Hl=new hu,Gl=new X;class pT extends mn{constructor(e=new $i,n=new Ax){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,a=this.matrixWorld,s=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(a),Hl.radius+=s,e.ray.intersectsSphere(Hl)===!1)return;Ag.copy(a).invert(),ch.copy(e.ray).applyMatrix4(Ag);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){const f=Math.max(0,r.start),h=Math.min(c.count,r.start+r.count);for(let x=f,T=h;x<T;x++){const _=c.getX(x);Gl.fromBufferAttribute(p,_),Rg(Gl,_,l,a,e,n,this)}}else{const f=Math.max(0,r.start),h=Math.min(p.count,r.start+r.count);for(let x=f,T=h;x<T;x++)Gl.fromBufferAttribute(p,x),Rg(Gl,x,l,a,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Rg(t,e,n,i,a,s,r){const o=ch.distanceSqToPoint(t);if(o<n){const l=new X;ch.closestPointToPoint(t,l),l.applyMatrix4(i);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}class Rx extends nn{constructor(e=[],n=xr,i,a,s,r,o,l,c,d){super(e,n,i,a,s,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mT extends nn{constructor(e,n,i,a,s,r,o,l,c){super(e,n,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yr extends nn{constructor(e,n,i=yi,a,s,r,o=tn,l=tn,c,d=Fa,p=1){if(d!==Fa&&d!==Ma)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:p};super(f,a,s,r,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class wx extends yr{constructor(e,n=yi,i=xr,a,s,r=tn,o=tn,l,c=Fa){const d={width:e,height:e,depth:1},p=[d,d,d,d,d,d];super(e,e,n,i,a,s,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Cx extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class nl extends $i{constructor(e=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],p=[];let f=0,h=0;x("z","y","x",-1,-1,i,n,e,r,s,0),x("z","y","x",1,-1,i,n,-e,r,s,1),x("x","z","y",1,1,e,i,n,a,r,2),x("x","z","y",1,-1,e,i,-n,a,r,3),x("x","y","z",1,-1,e,n,i,a,s,4),x("x","y","z",-1,-1,e,n,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new ji(c,3)),this.setAttribute("normal",new ji(d,3)),this.setAttribute("uv",new ji(p,2));function x(T,_,u,m,S,y,A,R,g,E,F){const C=y/g,P=A/E,V=y/2,Y=A/2,N=R/2,k=g+1,L=E+1;let I=0,j=0;const G=new X;for(let K=0;K<L;K++){const ne=K*P-Y;for(let xe=0;xe<k;xe++){const De=xe*C-V;G[T]=De*m,G[_]=ne*S,G[u]=N,c.push(G.x,G.y,G.z),G[T]=0,G[_]=0,G[u]=R>0?1:-1,d.push(G.x,G.y,G.z),p.push(xe/g),p.push(1-K/E),I+=1}}for(let K=0;K<E;K++)for(let ne=0;ne<g;ne++){const xe=f+ne+k*K,De=f+ne+k*(K+1),Z=f+(ne+1)+k*(K+1),he=f+(ne+1)+k*K;l.push(xe,De,he),l.push(De,Z,he),j+=6}o.addGroup(h,j,F),h+=j,f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class il extends $i{constructor(e=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:a};const s=e/2,r=n/2,o=Math.floor(i),l=Math.floor(a),c=o+1,d=l+1,p=e/o,f=n/l,h=[],x=[],T=[],_=[];for(let u=0;u<d;u++){const m=u*f-r;for(let S=0;S<c;S++){const y=S*p-s;x.push(y,-m,0),T.push(0,0,1),_.push(S/o),_.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<o;m++){const S=m+c*u,y=m+c*(u+1),A=m+1+c*(u+1),R=m+1+c*u;h.push(S,y,R),h.push(y,A,R)}this.setIndex(h),this.setAttribute("position",new ji(x,3)),this.setAttribute("normal",new ji(T,3)),this.setAttribute("uv",new ji(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new il(e.width,e.height,e.widthSegments,e.heightSegments)}}function Mr(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const a=t[n][i];if(wg(a))a.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=a.clone();else if(Array.isArray(a))if(wg(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();e[n][i]=s}else e[n][i]=a.slice();else e[n][i]=a}}return e}function dn(t){const e={};for(let n=0;n<t.length;n++){const i=Mr(t[n]);for(const a in i)e[a]=i[a]}return e}function wg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function gT(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Dx(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}const _T={clone:Mr,merge:dn};var vT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends tl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vT,this.fragmentShader=xT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=gT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const a=e.uniforms[i];switch(this.uniforms[i]={},a.type){case"t":this.uniforms[i].value=n[a.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(a.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(a.value);break;case"v3":this.uniforms[i].value=new X().fromArray(a.value);break;case"v4":this.uniforms[i].value=new bt().fromArray(a.value);break;case"m3":this.uniforms[i].value=new Le().fromArray(a.value);break;case"m4":this.uniforms[i].value=new xt().fromArray(a.value);break;default:this.uniforms[i].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ST extends ms{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class yT extends tl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class MT extends tl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Tf={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(Cg(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!Cg(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function Cg(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class bT{constructor(e,n,i){const a=this;let s=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,s===!1&&a.onStart!==void 0&&a.onStart(d,r,o),s=!0},this.itemEnd=function(d){r++,a.onProgress!==void 0&&a.onProgress(d,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(d){a.onError!==void 0&&a.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){const p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,f=c.length;p<f;p+=2){const h=c[p],x=c[p+1];if(h.global&&(h.lastIndex=0),h.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const ET=new bT;class _p{constructor(e){this.manager=e!==void 0?e:ET,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(a,s){i.load(e,a,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}_p.DEFAULT_MATERIAL_NAME="__DEFAULT";const Os=new WeakMap;class TT extends _p{constructor(e){super(e)}load(e,n,i,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,r=Tf.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(r),s.manager.itemEnd(e)},0);else{let p=Os.get(r);p===void 0&&(p=[],Os.set(r,p)),p.push({onLoad:n,onError:a})}return r}const o=zo("img");function l(){d(),n&&n(this);const p=Os.get(this)||[];for(let f=0;f<p.length;f++){const h=p[f];h.onLoad&&h.onLoad(this)}Os.delete(this),s.manager.itemEnd(e)}function c(p){d(),a&&a(p),Tf.remove(`image:${e}`);const f=Os.get(this)||[];for(let h=0;h<f.length;h++){const x=f[h];x.onError&&x.onError(p)}Os.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tf.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class AT extends _p{constructor(e){super(e)}load(e,n,i,a){const s=new nn,r=new TT(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(o){s.image=o,s.needsUpdate=!0,n!==void 0&&n(s)},i,a),s}}class Nx extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}const Af=new xt,Dg=new X,Ng=new X;class RT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=wn,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ho,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Dg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Dg),Ng.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Ng),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,a){Af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Af,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,r=a?a.z/s.x:1,o=a?a.w/s.y:1,l=a?a.x/s.x:0,c=a?a.y/s.y:0;e.coordinateSystem===Bo||e.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(Af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const kl=new X,Vl=new Cr,li=new X;class Ux extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(kl,Vl,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Vl,li.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(kl,Vl,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Vl,li.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const oa=new X,Ug=new Je,Lg=new Je;class Wn extends Ux{constructor(e=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=lh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(nf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lh*2*Math.atan(Math.tan(nf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){oa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oa.x,oa.y).multiplyScalar(-e/oa.z),oa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(oa.x,oa.y).multiplyScalar(-e/oa.z)}getViewSize(e,n){return this.getViewBounds(e,Ug,Lg),n.subVectors(Lg,Ug)}setViewOffset(e,n,i,a,s,r){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(nf*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,n-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class wT extends RT{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0}}class CT extends Nx{constructor(e,n,i=0,a=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new wT}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class DT extends Ux{constructor(e=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-e,r=i+e,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class NT extends Nx{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Is=-90,Fs=1;class uh extends mn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Wn(Is,Fs,e,n);a.layers=this.layers,this.add(a);const s=new Wn(Is,Fs,e,n);s.layers=this.layers,this.add(s);const r=new Wn(Is,Fs,e,n);r.layers=this.layers,this.add(r);const o=new Wn(Is,Fs,e,n);o.layers=this.layers,this.add(o);const l=new Wn(Is,Fs,e,n);l.layers=this.layers,this.add(l);const c=new Wn(Is,Fs,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,o,l]=n;for(const c of n)this.remove(c);if(e===ai)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,d]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const T=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,2,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=T,e.setRenderTarget(i,5,a),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(p,f,h),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class UT extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function Pg(t,e,n,i){const a=LT(i);switch(n){case dx:return t*e;case px:return t*e/a.components*a.byteLength;case up:return t*e/a.components*a.byteLength;case hs:return t*e*2/a.components*a.byteLength;case fp:return t*e*2/a.components*a.byteLength;case hx:return t*e*3/a.components*a.byteLength;case mi:return t*e*4/a.components*a.byteLength;case dp:return t*e*4/a.components*a.byteLength;case rc:case oc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ld:case Od:return Math.max(t,16)*Math.max(e,8)/4;case Ud:case Pd:return Math.max(t,8)*Math.max(e,8)/2;case Id:case Fd:case zd:case Hd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Bd:case Vc:case Gd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case kd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Wd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case qd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case jd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Zd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Qd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case $d:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case nh:case ih:case ah:return Math.ceil(t/4)*Math.ceil(e/4)*16;case sh:case rh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Wc:case oh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function LT(t){switch(t){case wn:case lx:return{byteLength:1,components:1};case Fo:case cx:case Mi:return{byteLength:2,components:1};case lp:case cp:return{byteLength:2,components:4};case yi:case op:case pi:return{byteLength:4,components:1};case ux:case fx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rp}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lx(){let t=null,e=!1,n=null,i=null;function a(s,r){i=t.requestAnimationFrame(a),n(s,r)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(a),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function PT(t){const e=new WeakMap;function n(o,l){const c=o.array,d=o.usage,p=c.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,c,d),o.onUploadCallback();let h;if(c instanceof Float32Array)h=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=t.HALF_FLOAT:h=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=t.SHORT;else if(c instanceof Uint32Array)h=t.UNSIGNED_INT;else if(c instanceof Int32Array)h=t.INT;else if(c instanceof Int8Array)h=t.BYTE;else if(c instanceof Uint8Array)h=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){const d=l.array,p=l.updateRanges;if(t.bindBuffer(c,o),p.length===0)t.bufferSubData(c,0,d);else{p.sort((h,x)=>h.start-x.start);let f=0;for(let h=1;h<p.length;h++){const x=p[f],T=p[h];T.start<=x.start+x.count+1?x.count=Math.max(x.count,T.start+T.count-x.start):(++f,p[f]=T)}p.length=f+1;for(let h=0,x=p.length;h<x;h++){const T=p[h];t.bufferSubData(c,T.start*d.BYTES_PER_ELEMENT,d,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var OT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,IT=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,FT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,BT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GT=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,kT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VT=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,WT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,YT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ZT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,KT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,QT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$T=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,a1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,s1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u1="gl_FragColor = linearToOutputTexel( gl_FragColor );",f1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,A1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,R1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,U1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,L1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,O1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,W1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Z1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,$1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,eA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iA=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,aA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cA=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,uA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gA=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_A=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,SA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yA=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,MA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bA=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,EA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,TA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RA=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,wA=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,CA=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,DA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,NA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,UA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,LA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const PA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,OA=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FA=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,GA=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,kA=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,VA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,WA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,XA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qA=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,YA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ZA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,KA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,$A=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eR=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tR=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nR=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iR=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aR=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sR=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rR=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oR=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lR=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uR=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fR=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dR=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hR=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:OT,alphahash_pars_fragment:IT,alphamap_fragment:FT,alphamap_pars_fragment:BT,alphatest_fragment:zT,alphatest_pars_fragment:HT,aomap_fragment:GT,aomap_pars_fragment:kT,batching_pars_vertex:VT,batching_vertex:WT,begin_vertex:XT,beginnormal_vertex:qT,bsdfs:jT,iridescence_fragment:YT,bumpmap_pars_fragment:ZT,clipping_planes_fragment:KT,clipping_planes_pars_fragment:QT,clipping_planes_pars_vertex:JT,clipping_planes_vertex:$T,color_fragment:e1,color_pars_fragment:t1,color_pars_vertex:n1,color_vertex:i1,common:a1,defaultnormal_vertex:s1,displacementmap_pars_vertex:r1,displacementmap_vertex:o1,emissivemap_fragment:l1,emissivemap_pars_fragment:c1,colorspace_fragment:u1,colorspace_pars_fragment:f1,envmap_fragment:d1,envmap_common_pars_fragment:h1,envmap_pars_fragment:p1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:A1,envmap_vertex:g1,fog_vertex:_1,fog_pars_vertex:v1,fog_fragment:x1,fog_pars_fragment:S1,gradientmap_pars_fragment:y1,lightmap_pars_fragment:M1,lights_lambert_fragment:b1,lights_lambert_pars_fragment:E1,lights_pars_begin:T1,lights_toon_fragment:R1,lights_toon_pars_fragment:w1,lights_phong_fragment:C1,lights_phong_pars_fragment:D1,lights_physical_fragment:N1,lights_physical_pars_fragment:U1,lights_fragment_begin:L1,lights_fragment_maps:P1,lights_fragment_end:O1,lightprobes_pars_fragment:I1,logdepthbuf_fragment:F1,logdepthbuf_pars_fragment:B1,logdepthbuf_pars_vertex:z1,logdepthbuf_vertex:H1,map_fragment:G1,map_pars_fragment:k1,map_particle_fragment:V1,map_particle_pars_fragment:W1,metalnessmap_fragment:X1,metalnessmap_pars_fragment:q1,morphinstance_vertex:j1,morphcolor_vertex:Y1,morphnormal_vertex:Z1,morphtarget_pars_vertex:K1,morphtarget_vertex:Q1,normal_fragment_begin:J1,normal_fragment_maps:$1,normal_pars_fragment:eA,normal_pars_vertex:tA,normal_vertex:nA,normalmap_pars_fragment:iA,clearcoat_normal_fragment_begin:aA,clearcoat_normal_fragment_maps:sA,clearcoat_pars_fragment:rA,iridescence_pars_fragment:oA,opaque_fragment:lA,packing:cA,premultiplied_alpha_fragment:uA,project_vertex:fA,dithering_fragment:dA,dithering_pars_fragment:hA,roughnessmap_fragment:pA,roughnessmap_pars_fragment:mA,shadowmap_pars_fragment:gA,shadowmap_pars_vertex:_A,shadowmap_vertex:vA,shadowmask_pars_fragment:xA,skinbase_vertex:SA,skinning_pars_vertex:yA,skinning_vertex:MA,skinnormal_vertex:bA,specularmap_fragment:EA,specularmap_pars_fragment:TA,tonemapping_fragment:AA,tonemapping_pars_fragment:RA,transmission_fragment:wA,transmission_pars_fragment:CA,uv_pars_fragment:DA,uv_pars_vertex:NA,uv_vertex:UA,worldpos_vertex:LA,background_vert:PA,background_frag:OA,backgroundCube_vert:IA,backgroundCube_frag:FA,cube_vert:BA,cube_frag:zA,depth_vert:HA,depth_frag:GA,distance_vert:kA,distance_frag:VA,equirect_vert:WA,equirect_frag:XA,linedashed_vert:qA,linedashed_frag:jA,meshbasic_vert:YA,meshbasic_frag:ZA,meshlambert_vert:KA,meshlambert_frag:QA,meshmatcap_vert:JA,meshmatcap_frag:$A,meshnormal_vert:eR,meshnormal_frag:tR,meshphong_vert:nR,meshphong_frag:iR,meshphysical_vert:aR,meshphysical_frag:sR,meshtoon_vert:rR,meshtoon_frag:oR,points_vert:lR,points_frag:cR,shadow_vert:uR,shadow_frag:fR,sprite_vert:dR,sprite_frag:hR},ge={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},ui={basic:{uniforms:dn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:dn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:dn([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:dn([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:dn([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Qe(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:dn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:dn([ge.points,ge.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:dn([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:dn([ge.common,ge.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:dn([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:dn([ge.sprite,ge.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:dn([ge.common,ge.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:dn([ge.lights,ge.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};ui.physical={uniforms:dn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const Wl={r:0,b:0,g:0},pR=new xt,Px=new Le;Px.set(-1,0,0,0,1,0,0,0,1);function mR(t,e,n,i,a,s){const r=new Qe(0);let o=a===!0?0:1,l,c,d=null,p=0,f=null;function h(m){let S=m.isScene===!0?m.background:null;if(S&&S.isTexture){const y=m.backgroundBlurriness>0;S=e.get(S,y)}return S}function x(m){let S=!1;const y=h(m);y===null?_(r,o):y&&y.isColor&&(_(y,1),S=!0);const A=t.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function T(m,S){const y=h(S);y&&y.isCubeTexture?(c===void 0&&(c=new Ba(new nl(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:Mr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,R,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pR.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Px),c.material.toneMapped=qe.getTransfer(y.colorSpace)!==st,(d!==y||p!==y.version||f!==t.toneMapping)&&(c.material.needsUpdate=!0,d=y,p=y.version,f=t.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ba(new il(2,2),new ms({name:"BackgroundMaterial",uniforms:Mr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=qe.getTransfer(y.colorSpace)!==st,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||p!==y.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,d=y,p=y.version,f=t.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,S){m.getRGB(Wl,Dx(t)),n.buffers.color.setClear(Wl.r,Wl.g,Wl.b,S,s)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,S=1){r.set(m),o=S,_(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,_(r,o)},render:x,addToRenderList:T,dispose:u}}function gR(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},a=f(null);let s=a,r=!1;function o(P,V,Y,N,k){let L=!1;const I=p(P,N,Y,V);s!==I&&(s=I,c(s.object)),L=h(P,N,Y,k),L&&x(P,N,Y,k),k!==null&&e.update(k,t.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,y(P,V,Y,N),k!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return t.createVertexArray()}function c(P){return t.bindVertexArray(P)}function d(P){return t.deleteVertexArray(P)}function p(P,V,Y,N){const k=N.wireframe===!0;let L=i[V.id];L===void 0&&(L={},i[V.id]=L);const I=P.isInstancedMesh===!0?P.id:0;let j=L[I];j===void 0&&(j={},L[I]=j);let G=j[Y.id];G===void 0&&(G={},j[Y.id]=G);let K=G[k];return K===void 0&&(K=f(l()),G[k]=K),K}function f(P){const V=[],Y=[],N=[];for(let k=0;k<n;k++)V[k]=0,Y[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Y,attributeDivisors:N,object:P,attributes:{},index:null}}function h(P,V,Y,N){const k=s.attributes,L=V.attributes;let I=0;const j=Y.getAttributes();for(const G in j)if(j[G].location>=0){const ne=k[G];let xe=L[G];if(xe===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(xe=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(xe=P.instanceColor)),ne===void 0||ne.attribute!==xe||xe&&ne.data!==xe.data)return!0;I++}return s.attributesNum!==I||s.index!==N}function x(P,V,Y,N){const k={},L=V.attributes;let I=0;const j=Y.getAttributes();for(const G in j)if(j[G].location>=0){let ne=L[G];ne===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(ne=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(ne=P.instanceColor));const xe={};xe.attribute=ne,ne&&ne.data&&(xe.data=ne.data),k[G]=xe,I++}s.attributes=k,s.attributesNum=I,s.index=N}function T(){const P=s.newAttributes;for(let V=0,Y=P.length;V<Y;V++)P[V]=0}function _(P){u(P,0)}function u(P,V){const Y=s.newAttributes,N=s.enabledAttributes,k=s.attributeDivisors;Y[P]=1,N[P]===0&&(t.enableVertexAttribArray(P),N[P]=1),k[P]!==V&&(t.vertexAttribDivisor(P,V),k[P]=V)}function m(){const P=s.newAttributes,V=s.enabledAttributes;for(let Y=0,N=V.length;Y<N;Y++)V[Y]!==P[Y]&&(t.disableVertexAttribArray(Y),V[Y]=0)}function S(P,V,Y,N,k,L,I){I===!0?t.vertexAttribIPointer(P,V,Y,k,L):t.vertexAttribPointer(P,V,Y,N,k,L)}function y(P,V,Y,N){T();const k=N.attributes,L=Y.getAttributes(),I=V.defaultAttributeValues;for(const j in L){const G=L[j];if(G.location>=0){let K=k[j];if(K===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){const ne=K.normalized,xe=K.itemSize,De=e.get(K);if(De===void 0)continue;const Z=De.buffer,he=De.type,ye=De.bytesPerElement,Re=he===t.INT||he===t.UNSIGNED_INT||K.gpuType===op;if(K.isInterleavedBufferAttribute){const _e=K.data,Oe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,wt=K.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ce=0;Ce<G.locationSize;Ce++)u(G.location+Ce,_e.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ce=0;Ce<G.locationSize;Ce++)_(G.location+Ce);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let Ce=0;Ce<G.locationSize;Ce++)S(G.location+Ce,xe/G.locationSize,he,ne,Oe*ye,(wt+xe/G.locationSize*Ce)*ye,Re)}else{if(K.isInstancedBufferAttribute){for(let _e=0;_e<G.locationSize;_e++)u(G.location+_e,K.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _e=0;_e<G.locationSize;_e++)_(G.location+_e);t.bindBuffer(t.ARRAY_BUFFER,Z);for(let _e=0;_e<G.locationSize;_e++)S(G.location+_e,xe/G.locationSize,he,ne,xe*ye,xe/G.locationSize*_e*ye,Re)}}else if(I!==void 0){const ne=I[j];if(ne!==void 0)switch(ne.length){case 2:t.vertexAttrib2fv(G.location,ne);break;case 3:t.vertexAttrib3fv(G.location,ne);break;case 4:t.vertexAttrib4fv(G.location,ne);break;default:t.vertexAttrib1fv(G.location,ne)}}}}m()}function A(){F();for(const P in i){const V=i[P];for(const Y in V){const N=V[Y];for(const k in N){const L=N[k];for(const I in L)d(L[I].object),delete L[I];delete N[k]}}delete i[P]}}function R(P){if(i[P.id]===void 0)return;const V=i[P.id];for(const Y in V){const N=V[Y];for(const k in N){const L=N[k];for(const I in L)d(L[I].object),delete L[I];delete N[k]}}delete i[P.id]}function g(P){for(const V in i){const Y=i[V];for(const N in Y){const k=Y[N];if(k[P.id]===void 0)continue;const L=k[P.id];for(const I in L)d(L[I].object),delete L[I];delete k[P.id]}}}function E(P){for(const V in i){const Y=i[V],N=P.isInstancedMesh===!0?P.id:0,k=Y[N];if(k!==void 0){for(const L in k){const I=k[L];for(const j in I)d(I[j].object),delete I[j];delete k[L]}delete Y[N],Object.keys(Y).length===0&&delete i[V]}}}function F(){C(),r=!0,s!==a&&(s=a,c(s.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:F,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:T,enableAttribute:_,disableUnusedAttributes:m}}function _R(t,e,n){let i;function a(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,d){d!==0&&(t.drawArraysInstanced(i,l,c,d),n.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let f=0;for(let h=0;h<d;h++)f+=c[h];n.update(f,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function vR(t,e,n,i){let a;function s(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(g){return!(g!==mi&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){const E=g===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==wn&&g!==pi&&!E&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const d=l(c);d!==c&&(Ne("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const h=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),R=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:_,maxAttributes:u,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:y,maxSamples:A,samples:R}}function xR(t){const e=this;let n=null,i=0,a=!1,s=!1;const r=new ha,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const h=p.length!==0||f||i!==0||a;return a=f,i=p.length,h},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){n=d(p,f,0)},this.setState=function(p,f,h){const x=p.clippingPlanes,T=p.clipIntersection,_=p.clipShadows,u=t.get(p);if(!a||x===null||x.length===0||s&&!_)s?d(null):c();else{const m=s?0:i,S=m*4;let y=u.clippingState||null;l.value=y,y=d(x,f,S,h);for(let A=0;A!==S;++A)y[A]=n[A];u.clippingState=y,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(p,f,h,x){const T=p!==null?p.length:0;let _=null;if(T!==0){if(_=l.value,x!==!0||_===null){const u=h+T*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<u)&&(_=new Float32Array(u));for(let S=0,y=h;S!==T;++S,y+=4)r.copy(p[S]).applyMatrix4(m,o),r.normal.toArray(_,y),_[y+3]=r.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,_}}class vp extends xi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},a=[i,i,i,i,i,i];this.texture=new Rx(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new nl(5,5,5),s=new ms({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:lr});s.uniforms.tEquirect.value=n;const r=new Ba(a,s),o=n.minFilter;return n.minFilter===ya&&(n.minFilter=vn),new uh(1,10,this).update(e,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,n=!0,i=!0,a=!0){const s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(n,i,a);e.setRenderTarget(s)}}const Og=256,SR=3,yR=20,Ox=256,Ix=16,MR=3,bR=new X,ER=new Qe;class jc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uh(1,10,null),this._boxMesh=new Ba(new nl(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,a=100,s={}){const{size:r=256,position:o=bR}=s,l=this._renderer;this._setSize(r);const c=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,x=l.autoClearStencil,T=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(e.background=l.getClearColor(ER));const _=new uh(i,a,d);return _.position.copy(o),_.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=x,e.background=T,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Og,kE(e))}_fromTexture(e,n){e.mapping===xr||e.mapping===Io?this._setSize(e.image.length===0?Og:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Ig(e,!1,!1),i=Math.log2(e)-SR;for(let a=0;a<=i;a++)n.texture.mipmaps.push({width:e>>a,height:e>>a});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ig(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const a=this._boxMesh,s=this._cubeCamera;a.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const r=e.width>>n;e.viewport.set(0,0,r,r),s.update(this._renderer,a),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===xr||e.mapping===Io?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=TR(),this._integrationMaterial=AR());const n=this._cubeSize,i=e.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Ix);for(let r=0;r<=i;r++){const o=jc.lodToRoughness(r,i);if(r>i-MR)s.roughness.value=o,this._renderCube(e,r,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(Ox*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=RR());const i=this._blurMaterial,a=i.uniforms,s=this._sourceTarget;a.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,a.envMap.value=s.texture,this._renderCube(e,0,i),a.envMap.value=e.texture,this._renderCube(s,0,i)}}function Ig(t,e,n){return new vp(t,{minFilter:ya,generateMipmaps:e,type:Mi,colorSpace:Xc,depthBuffer:n})}function al(t,e,n){return new ms({name:t,uniforms:e,vertexShader:ze.cube_vert,fragmentShader:n,side:xn,blending:lr,depthTest:!1,depthWrite:!1})}function TR(){return al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ox}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function AR(){return al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ix}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function RR(){return al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yR}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fg(){return al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bg(){return al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wR(t){let e=new WeakMap,n=new WeakMap,i=null;function a(f,h=!1){return f==null?null:h?r(f):s(f)}function s(f){if(f&&f.isTexture){const h=f.mapping;if(h===Ju||h===$u)if(e.has(f)){const x=e.get(f).texture;return o(x,f.mapping)}else{const x=f.image;if(x&&x.height>0){const T=new vp(x.height);return T.fromEquirectangularTexture(t,f),e.set(f,T),f.addEventListener("dispose",c),o(T.texture,f.mapping)}else return null}}return f}function r(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const h=f.mapping,x=h===Ju||h===$u,T=h===xr||h===Io;if(x||T){let _=n.get(f);const u=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return i===null&&(i=new jc(t)),_=x?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,n.set(f,_),_.texture;if(_!==void 0)return _.texture;{const m=f.image;return x&&m&&m.height>0||T&&m&&l(m)?(i===null&&(i=new jc(t)),_=x?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,n.set(f,_),f.addEventListener("dispose",d),_.texture):null}}}return f}function o(f,h){return h===Ju?f.mapping=xr:h===$u&&(f.mapping=Io),f}function l(f){let h=0;const x=6;for(let T=0;T<x;T++)f[T]!==void 0&&h++;return h===x}function c(f){const h=f.target;h.removeEventListener("dispose",c);const x=e.get(h);x!==void 0&&(e.delete(h),x.dispose())}function d(f){const h=f.target;h.removeEventListener("dispose",d);const x=n.get(h);x!==void 0&&(n.delete(h),x.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:p}}function CR(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const a=t.getExtension(i);return e[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&uc("WebGLRenderer: "+i+" extension not supported."),a}}}function DR(t,e,n,i){const a={},s=new WeakMap,r=new FinalizationRegistry(x=>delete a[x]);function o(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(const _ in x.attributes)e.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete a[x.id],r.unregister(x);const T=s.get(x);T&&(e.remove(T),s.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function c(x,T){return a[T.id]!==void 0||(T.addEventListener("dispose",o),a[T.id]=new WeakRef(T),r.register(T,T.id,T),n.memory.geometries++),T}function d(x){const T=x.attributes;for(const _ in T)e.update(T[_],t.ARRAY_BUFFER)}function p(x){const T=x.index,_=x.attributes.position;let u=0;if(_===void 0)return;const m=T!==null?T.array.length:_.array.length/3-1,S=_.count>=65535?bx:Mx,y=new S(Math.ceil(m/3)*6,1),A=y.array;if(T!==null){const g=T.array;u=T.version;for(let E=0,F=0;E<m;E+=3){const C=g[E+0],P=g[E+1],V=g[E+2];A[F++]=C,A[F++]=P,A[F++]=P,A[F++]=V,A[F++]=V,A[F++]=C}}else{u=_.version;for(let g=0,E=0;g<m;g+=3){const F=g+0,C=g+1,P=g+2;A[E++]=F,A[E++]=C,A[E++]=C,A[E++]=P,A[E++]=P,A[E++]=F}}y.version=u;const R=s.get(x);R&&e.remove(R),s.set(x,y)}function f(x){const T=s.get(x);if(T){const _=x.index;_!==null&&T.version<_.version&&p(x)}else p(x);return s.get(x)}function h(){for(const x in a){const T=a[x].deref();T!==void 0&&l(T)}}return{get:c,update:d,getWireframeAttribute:f,dispose:h}}function NR(t,e,n){let i;function a(p){i=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,f){t.drawElements(i,f,s,p*r),n.update(f,i,1)}function c(p,f,h){h!==0&&(t.drawElementsInstanced(i,f,s,p*r,h),n.update(f,i,h))}function d(p,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,h);let T=0;for(let _=0;_<h;_++)T+=f[_];n.update(T,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function UR(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(n.calls++,r){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:nt("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:a,update:i}}function LR(t,e,n){const i=new WeakMap,a=new bt;function s(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==p){let F=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();const h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],m=o.morphAttributes.color||[];let S=0;h===!0&&(S=1),x===!0&&(S=2),T===!0&&(S=3);let y=o.attributes.position.count*S,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const R=new Float32Array(y*A*4*p),g=new xx(R,y,A,p);g.type=pi,g.needsUpdate=!0;const E=S*4;for(let C=0;C<p;C++){const P=_[C],V=u[C],Y=m[C],N=y*A*4*C;for(let k=0;k<P.count;k++){const L=k*E;h===!0&&(a.fromBufferAttribute(P,k),R[N+L+0]=a.x,R[N+L+1]=a.y,R[N+L+2]=a.z,R[N+L+3]=0),x===!0&&(a.fromBufferAttribute(V,k),R[N+L+4]=a.x,R[N+L+5]=a.y,R[N+L+6]=a.z,R[N+L+7]=0),T===!0&&(a.fromBufferAttribute(Y,k),R[N+L+8]=a.x,R[N+L+9]=a.y,R[N+L+10]=a.z,R[N+L+11]=Y.itemSize===4?a.w:1)}}f={count:p,texture:g,size:new Je(y,A)},i.set(o,f),o.addEventListener("dispose",F)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,n);else{let h=0;for(let T=0;T<c.length;T++)h+=c[T];const x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function PR(t,e,n,i,a){let s=new WeakMap;function r(c){const d=a.render.frame,p=c.geometry,f=e.get(c,p);if(s.get(f)!==d&&(e.update(f),s.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==d&&(h.update(),s.set(h,d))}return f}function o(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:r,dispose:o}}const OR={[ex]:"LINEAR_TONE_MAPPING",[tx]:"REINHARD_TONE_MAPPING",[nx]:"CINEON_TONE_MAPPING",[ix]:"ACES_FILMIC_TONE_MAPPING",[sx]:"AGX_TONE_MAPPING",[rx]:"NEUTRAL_TONE_MAPPING",[ax]:"CUSTOM_TONE_MAPPING"};function IR(t,e,n,i,a,s){const r=new xi(e,n,{type:t,depthBuffer:a,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new $i;d.setAttribute("position",new ji([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new ji([0,2,0,0,2,0],2));const p=new ST({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ba(d,p),h=new DT(-1,1,1,-1,0,1);let x=null,T=null,_=!1,u,m=null,S=[],y=!1;this.setSize=function(A,R){r.setSize(A,R),o!==null&&o.setSize(A,R),l!==null&&l.setSize(A,R);for(let g=0;g<S.length;g++){const E=S[g];E.setSize&&E.setSize(A,R)}},this.setEffects=function(A){S=A,y=S.length>0&&S[0].isRenderPass===!0;const R=r.width,g=r.height;S.length>0&&o===null&&(o=new xi(R,g,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new xi(R,g,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));const E=a===!0&&S.some(F=>F.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new yr(R,g),s===!0&&(c.format=Ma,c.type=Sr)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let F=0;F<S.length;F++){const C=S[F];C.setSize&&C.setSize(R,g),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,R){if(_||A.toneMapping===Xi&&S.length===0)return!1;if(m=R,R!==null){const g=R.width,E=R.height;(r.width!==g||r.height!==E)&&this.setSize(g,E)}return y===!1&&A.setRenderTarget(r),u=A.toneMapping,A.toneMapping=Xi,!0},this.hasRenderPass=function(){return y},this.end=function(A,R){A.toneMapping=u,_=!0;let g=r,E=o;for(let F=0;F<S.length;F++){const C=S[F];C.enabled!==!1&&(C.render(A,E,g,R),C.needsSwap!==!1&&(g=E,E=E===o?l:o))}if(x!==A.outputColorSpace||T!==A.toneMapping){x=A.outputColorSpace,T=A.toneMapping,p.defines={},qe.getTransfer(x)===st&&(p.defines.SRGB_TRANSFER="");const F=OR[T];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(m),A.render(f,h),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}const Fx=new nn,Bx=new yr(1,1),zx=new wx(1),Hx=new xx,Gx=new KE,kx=new Rx,zg=[],Hg=[],Gg=new Float32Array(16),kg=new Float32Array(9),Vg=new Float32Array(4);function Dr(t,e,n){const i=t[0];if(i<=0||i>0)return t;const a=e*n;let s=zg[a];if(s===void 0&&(s=new Float32Array(a),zg[a]=s),e!==0){i.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=n,t[r].toArray(s,o)}return s}function zt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ht(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function pu(t,e){let n=Hg[e];n===void 0&&(n=new Int32Array(e),Hg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function FR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function BR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2fv(this.addr,e),Ht(n,e)}}function zR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(zt(n,e))return;t.uniform3fv(this.addr,e),Ht(n,e)}}function HR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4fv(this.addr,e),Ht(n,e)}}function GR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ht(n,e)}else{if(zt(n,i))return;Vg.set(i),t.uniformMatrix2fv(this.addr,!1,Vg),Ht(n,i)}}function kR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ht(n,e)}else{if(zt(n,i))return;kg.set(i),t.uniformMatrix3fv(this.addr,!1,kg),Ht(n,i)}}function VR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(zt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ht(n,e)}else{if(zt(n,i))return;Gg.set(i),t.uniformMatrix4fv(this.addr,!1,Gg),Ht(n,i)}}function WR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function XR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2iv(this.addr,e),Ht(n,e)}}function qR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;t.uniform3iv(this.addr,e),Ht(n,e)}}function jR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4iv(this.addr,e),Ht(n,e)}}function YR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function ZR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(zt(n,e))return;t.uniform2uiv(this.addr,e),Ht(n,e)}}function KR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(zt(n,e))return;t.uniform3uiv(this.addr,e),Ht(n,e)}}function QR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(zt(n,e))return;t.uniform4uiv(this.addr,e),Ht(n,e)}}function mu(t){return t.version===0&&(t.compareFunction=_x,t.needsUpdate=!0),t}function JR(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_2D_SHADOW?s=mu(Bx):s=Fx,n.setTexture2D(e||s,a)}function $R(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(e||Gx,a)}function e2(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=mu(zx):s=kx,n.setTextureCube(e||s,a)}function t2(t,e,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(t.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(e||Hx,a)}function n2(t){switch(t){case 5126:return FR;case 35664:return BR;case 35665:return zR;case 35666:return HR;case 35674:return GR;case 35675:return kR;case 35676:return VR;case 5124:case 35670:return WR;case 35667:case 35671:return XR;case 35668:case 35672:return qR;case 35669:case 35673:return jR;case 5125:return YR;case 36294:return ZR;case 36295:return KR;case 36296:return QR;case 35678:case 36198:case 36298:case 36306:case 35682:return JR;case 35679:case 36299:case 36307:return $R;case 35680:case 36300:case 36308:case 36293:return e2;case 36289:case 36303:case 36311:case 36292:return t2}}function i2(t,e){t.uniform1fv(this.addr,e)}function a2(t,e){const n=Dr(e,this.size,2);t.uniform2fv(this.addr,n)}function s2(t,e){const n=Dr(e,this.size,3);t.uniform3fv(this.addr,n)}function r2(t,e){const n=Dr(e,this.size,4);t.uniform4fv(this.addr,n)}function o2(t,e){const n=Dr(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function l2(t,e){const n=Dr(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function c2(t,e){const n=Dr(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function u2(t,e){t.uniform1iv(this.addr,e)}function f2(t,e){t.uniform2iv(this.addr,e)}function d2(t,e){t.uniform3iv(this.addr,e)}function h2(t,e){t.uniform4iv(this.addr,e)}function p2(t,e){t.uniform1uiv(this.addr,e)}function m2(t,e){t.uniform2uiv(this.addr,e)}function g2(t,e){t.uniform3uiv(this.addr,e)}function _2(t,e){t.uniform4uiv(this.addr,e)}function v2(t,e,n){const i=this.cache,a=e.length,s=pu(n,a);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));let r;this.type===t.SAMPLER_2D_SHADOW?r=mu(Bx):r=Fx;for(let o=0;o!==a;++o)n.setTexture2D(e[o]||r,s[o])}function x2(t,e,n){const i=this.cache,a=e.length,s=pu(n,a);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==a;++r)n.setTexture3D(e[r]||Gx,s[r])}function S2(t,e,n){const i=this.cache,a=e.length,s=pu(n,a);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));let r;this.type===t.SAMPLER_CUBE_SHADOW?r=mu(zx):r=kx;for(let o=0;o!==a;++o)n.setTextureCube(e[o]||r,s[o])}function y2(t,e,n){const i=this.cache,a=e.length,s=pu(n,a);zt(i,s)||(t.uniform1iv(this.addr,s),Ht(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(e[r]||Hx,s[r])}function M2(t){switch(t){case 5126:return i2;case 35664:return a2;case 35665:return s2;case 35666:return r2;case 35674:return o2;case 35675:return l2;case 35676:return c2;case 5124:case 35670:return u2;case 35667:case 35671:return f2;case 35668:case 35672:return d2;case 35669:case 35673:return h2;case 5125:return p2;case 36294:return m2;case 36295:return g2;case 36296:return _2;case 35678:case 36198:case 36298:case 36306:case 35682:return v2;case 35679:case 36299:case 36307:return x2;case 35680:case 36300:case 36308:case 36293:return S2;case 36289:case 36303:case 36311:case 36292:return y2}}class b2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=n2(n.type)}}class E2{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=M2(n.type)}}class T2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(e,n[o.id],i)}}}const Rf=/(\w+)(\])?(\[|\.)?/g;function Wg(t,e){t.seq.push(e),t.map[e.id]=e}function A2(t,e,n){const i=t.name,a=i.length;for(Rf.lastIndex=0;;){const s=Rf.exec(i),r=Rf.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){Wg(n,c===void 0?new b2(o,t,e):new E2(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new T2(o),Wg(n,p)),n=p}}}class fc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(n,r),l=e.getUniformLocation(n,o.name);A2(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(e,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(e,i,a)}setOptional(e,n,i){const a=n[i];a!==void 0&&this.setValue(e,i,a)}static upload(e,n,i,a){for(let s=0,r=n.length;s!==r;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,a)}}static seqWithValue(e,n){const i=[];for(let a=0,s=e.length;a!==s;++a){const r=e[a];r.id in n&&i.push(r)}return i}}function Xg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const R2=37297;let w2=0;function C2(t,e){const n=t.split(`
`),i=[],a=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===e?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}const qg=new Le;function D2(t){qe._getMatrix(qg,qe.workingColorSpace,t);const e=`mat3( ${qg.elements.map(n=>n.toFixed(4))} )`;switch(qe.getTransfer(t)){case qc:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function jg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+C2(t.getShaderSource(e),o)}else return s}function N2(t,e){const n=D2(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const U2={[ex]:"Linear",[tx]:"Reinhard",[nx]:"Cineon",[ix]:"ACESFilmic",[sx]:"AgX",[rx]:"Neutral",[ax]:"Custom"};function L2(t,e){const n=U2[e];return n===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Xl=new X;function P2(){qe.getLuminanceCoefficients(Xl);const t=Xl.x.toFixed(4),e=Xl.y.toFixed(4),n=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O2(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function I2(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function F2(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=t.getActiveAttrib(e,a),r=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return n}function to(t){return t!==""}function Yg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const B2=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(t){return t.replace(B2,z2)}function z2(t,e){const n=ze[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fh(n)}const H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kg(t){return t.replace(H2,G2)}function G2(t,e,n,i){let a="";for(let s=parseInt(e);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Qg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const k2={[sc]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function V2(t){return k2[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const W2={[Io]:"ENVMAP_MODE_REFRACTION"};function X2(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":W2[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const q2={[$v]:"ENVMAP_BLENDING_MULTIPLY",[TE]:"ENVMAP_BLENDING_MIX",[AE]:"ENVMAP_BLENDING_ADD"};function j2(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":q2[t.combine]||"ENVMAP_BLENDING_NONE"}function Y2(t,e,n,i){const a=t.getContext(),s=n.defines;let r=n.vertexShader,o=n.fragmentShader;const l=V2(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=X2(n),p=j2(n),f=O2(n),h=I2(s),x=a.createProgram();let T,_,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(T=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(to).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(to).join(`
`),_.length>0&&(_+=`
`)):(T=[Qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),_=[Qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Xi?"#define TONE_MAPPING":"",n.toneMapping!==Xi?ze.tonemapping_pars_fragment:"",n.toneMapping!==Xi?L2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,N2("linearToOutputTexel",n.outputColorSpace),P2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(to).join(`
`)),r=fh(r),r=Yg(r,n),r=Zg(r,n),o=fh(o),o=Yg(o,n),o=Zg(o,n),r=Kg(r),o=Kg(o),n.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",n.glslVersion===lg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===lg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=u+T+r,S=u+_+o,y=Xg(a,a.VERTEX_SHADER,m),A=Xg(a,a.FRAGMENT_SHADER,S);a.attachShader(x,y),a.attachShader(x,A),n.index0AttributeName!==void 0?a.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&a.bindAttribLocation(x,0,"position"),a.linkProgram(x);function R(C){if(t.debug.checkShaderErrors){const P=a.getProgramInfoLog(x)||"",V=a.getShaderInfoLog(y)||"",Y=a.getShaderInfoLog(A)||"",N=P.trim(),k=V.trim(),L=Y.trim();let I=!0,j=!0;if(a.getProgramParameter(x,a.LINK_STATUS)===!1)if(I=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,x,y,A);else{const G=jg(a,y,"vertex"),K=jg(a,A,"fragment");nt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(x,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+G+`
`+K)}else N!==""?Ne("WebGLProgram: Program Info Log:",N):(k===""||L==="")&&(j=!1);j&&(C.diagnostics={runnable:I,programLog:N,vertexShader:{log:k,prefix:T},fragmentShader:{log:L,prefix:_}})}a.deleteShader(y),a.deleteShader(A),g=new fc(a,x),E=F2(a,x)}let g;this.getUniforms=function(){return g===void 0&&R(this),g};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let F=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=a.getProgramParameter(x,R2)),F},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=w2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=A,this}let Z2=0;class K2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Q2(e),n.set(e,i)),i}}class Q2{constructor(e){this.id=Z2++,this.code=e,this.usedTimes=0}}function J2(t){return t===hs||t===Vc||t===Wc}function $2(t,e,n,i,a,s){const r=new Sx,o=new K2,l=new Set,c=[],d=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,E,F,C,P,V){const Y=C.fog,N=P.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,I=e.get(g.envMap||k,L),j=f[g.type];let G=i.precision;g.precision!==null&&(G=i.getMaxPrecision(g.precision),G!==g.precision&&Ne("WebGLProgram.getParameters:",g.precision,"not supported, using",G,"instead."));const K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ne=K!==void 0?K.length:0;let xe=0;N.morphAttributes.position!==void 0&&(xe=1),N.morphAttributes.normal!==void 0&&(xe=2),N.morphAttributes.color!==void 0&&(xe=3);let De,Z,he,ye;if(j){const me=ui[j];De=me.vertexShader,Z=me.fragmentShader}else{De=g.vertexShader,Z=g.fragmentShader;const me=o.getVertexShaderStage(g),at=o.getFragmentShaderStage(g);o.update(g,me,at),he=me.id,ye=at.id}const Re=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),Oe=P.isInstancedMesh===!0,wt=P.isBatchedMesh===!0,Ce=!!g.map,it=!!g.matcap,lt=!!I,ke=lt&&I.isPMREMTexture===!0,Zt=!!g.aoMap,Pt=!!g.lightMap,gn=!!g.bumpMap&&g.wireframe===!1,St=!!g.normalMap,oi=!!g.displacementMap,Gt=!!g.emissiveMap,Ln=!!g.metalnessMap,Pn=!!g.roughnessMap,On=g.anisotropy>0,O=g.clearcoat>0,In=g.diffuseRoughness>0,gt=g.dispersion>0,_t=g.retroreflectivity>0,pe=g.iridescence>0,Ot=g.sheen>0,we=g.transmission>0,Ue=On&&!!g.anisotropyMap,w=O&&!!g.clearcoatMap,M=O&&!!g.clearcoatNormalMap,z=O&&!!g.clearcoatRoughnessMap,ie=In&&!!g.diffuseRoughnessMap,ee=pe&&!!g.iridescenceMap,re=pe&&!!g.iridescenceThicknessMap,fe=Ot&&!!g.sheenColorMap,Q=Ot&&!!g.sheenRoughnessMap,J=!!g.specularMap,le=!!g.specularColorMap,D=!!g.specularIntensityMap,$=we&&!!g.transmissionMap,q=we&&!!g.thicknessMap,ce=!!g.gradientMap,se=!!g.alphaMap,oe=g.alphaTest>0,Te=!!g.alphaHash,Be=!!g.extensions;let ae=Xi;g.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ae=t.toneMapping);const Ae=ke?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,Fe={shaderID:j,shaderType:g.type,shaderName:g.name,vertexShader:De,fragmentShader:Z,defines:g.defines,customVertexShaderID:he,customFragmentShaderID:ye,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:G,batching:wt,batchingColor:wt&&P._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&P.instanceColor!==null,instancingMorph:Oe&&P.morphTexture!==null,outputColorSpace:Re===null?t.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ce,matcap:it,envMap:lt,envMapMode:lt&&I.mapping,envMapPMREM:ke,envMapMaxLod:ke?Ae.length-1:null,envMapSize:ke?Ae[0].width:null,aoMap:Zt,lightMap:Pt,bumpMap:gn,normalMap:St,displacementMap:oi,emissiveMap:Gt,normalMapObjectSpace:St&&g.normalMapType===CE,normalMapTangentSpace:St&&g.normalMapType===og,packedNormalMap:St&&g.normalMapType===og&&J2(g.normalMap.format),metalnessMap:Ln,roughnessMap:Pn,anisotropy:On,anisotropyMap:Ue,clearcoat:O,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:z,diffuseRoughness:In,diffuseRoughnessMap:ie,dispersion:gt,retroreflection:_t,iridescence:pe,iridescenceMap:ee,iridescenceThicknessMap:re,sheen:Ot,sheenColorMap:fe,sheenRoughnessMap:Q,specularMap:J,specularColorMap:le,specularIntensityMap:D,transmission:we,transmissionMap:$,thicknessMap:q,gradientMap:ce,opaque:g.transparent===!1&&g.blending===vo&&g.alphaToCoverage===!1,alphaMap:se,alphaTest:oe,alphaHash:Te,combine:g.combine,mapUv:Ce&&h(g.map.channel),aoMapUv:Zt&&h(g.aoMap.channel),lightMapUv:Pt&&h(g.lightMap.channel),bumpMapUv:gn&&h(g.bumpMap.channel),normalMapUv:St&&h(g.normalMap.channel),displacementMapUv:oi&&h(g.displacementMap.channel),emissiveMapUv:Gt&&h(g.emissiveMap.channel),metalnessMapUv:Ln&&h(g.metalnessMap.channel),roughnessMapUv:Pn&&h(g.roughnessMap.channel),anisotropyMapUv:Ue&&h(g.anisotropyMap.channel),clearcoatMapUv:w&&h(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&h(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&h(g.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&h(g.iridescenceMap.channel),iridescenceThicknessMapUv:re&&h(g.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&h(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&h(g.sheenRoughnessMap.channel),specularMapUv:J&&h(g.specularMap.channel),specularColorMapUv:le&&h(g.specularColorMap.channel),specularIntensityMapUv:D&&h(g.specularIntensityMap.channel),transmissionMapUv:$&&h(g.transmissionMap.channel),thicknessMapUv:q&&h(g.thicknessMap.channel),alphaMapUv:se&&h(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||On),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Ce||se),fog:!!Y,useFog:g.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&St===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_e,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:xe,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:V.filter(me=>me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&F.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ce&&g.map.isVideoTexture===!0&&qe.getTransfer(g.map.colorSpace)===st,decodeVideoTextureEmissive:Gt&&g.emissiveMap.isVideoTexture===!0&&qe.getTransfer(g.emissiveMap.colorSpace)===st,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===hi,flipSided:g.side===xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Be&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&g.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function T(g){const E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(const F in g.defines)E.push(F),E.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(_(E,g),u(E,g),E.push(t.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function _(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function u(g,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),g.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),g.push(r.mask)}function m(g){const E=f[g.type];let F;if(E){const C=ui[E];F=_T.clone(C.uniforms)}else F=g.uniforms;return F}function S(g,E){let F=d.get(E);return F!==void 0?++F.usedTimes:(F=new Y2(t,E,g,a),c.push(F),d.set(E,F)),F}function y(g){if(--g.usedTimes===0){const E=c.indexOf(g);c[E]=c[c.length-1],c.pop(),d.delete(g.cacheKey),g.destroy()}}function A(g){o.remove(g)}function R(){o.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:m,acquireProgram:S,releaseProgram:y,releaseShaderCache:A,programs:c,dispose:R}}function ew(){let t=new WeakMap;function e(r){return t.has(r)}function n(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function i(r){t.delete(r)}function a(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:a,dispose:s}}function tw(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Jg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function $g(){const t=[];let e=0;const n=[],i=[],a=[];function s(){e=0,n.length=0,i.length=0,a.length=0}function r(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,x,T,_,u){let m=t[e];return m===void 0?(m={id:f.id,object:f,geometry:h,material:x,materialVariant:r(f),groupOrder:T,renderOrder:f.renderOrder,z:_,group:u},t[e]=m):(m.id=f.id,m.object=f,m.geometry=h,m.material=x,m.materialVariant=r(f),m.groupOrder=T,m.renderOrder=f.renderOrder,m.z=_,m.group=u),e++,m}function l(f,h,x,T,_,u,m){m.reversedDepth===!0&&(_=-_);const S=o(f,h,x,T,_,u);x.transmission>0?i.push(S):x.transparent===!0?a.push(S):n.push(S)}function c(f,h,x,T,_,u){const m=o(f,h,x,T,_,u);x.transmission>0?i.unshift(m):x.transparent===!0?a.unshift(m):n.unshift(m)}function d(f,h){n.length>1&&n.sort(f||tw),i.length>1&&i.sort(h||Jg),a.length>1&&a.sort(h||Jg)}function p(){for(let f=e,h=t.length;f<h;f++){const x=t[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:p,sort:d}}function nw(){let t=new WeakMap;function e(i,a){const s=t.get(i);let r;return s===void 0?(r=new $g,t.set(i,[r])):a>=s.length?(r=new $g,s.push(r)):r=s[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}function iw(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new X,color:new Qe};break;case"SpotLight":n={position:new X,direction:new X,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":n={color:new Qe,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function aw(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let sw=0;function rw(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ow(t){const e=new iw,n=aw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);const a=new X,s=new xt,r=new xt;function o(c){let d=0,p=0,f=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let h=0,x=0,T=0,_=0,u=0,m=0,S=0,y=0,A=0,R=0,g=0,E=0,F=0,C=0;c.sort(rw);for(let V=0,Y=c.length;V<Y;V++){const N=c[V],k=N.color,L=N.intensity,I=N.distance;let j=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===hs?j=N.shadow.map.texture:j=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=k.r*L,p+=k.g*L,f+=k.b*L;else if(N.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(N.sh.coefficients[G],L);C++}else if(N.isSunLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,ne=n.get(N);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[x]=ne,i.sunShadowMap[x]=j;const xe=K.getViewportCount();for(let De=0;De<xe;De++)i.sunShadowMatrix[T+De]=K.getMatrix(De),i.sunShadowCascade[T+De]=K._cascadeData[De];T+=xe,x++}i.sun[h]=G,h++}else if(N.isDirectionalLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const K=N.shadow,ne=n.get(N);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,i.directionalShadow[_]=ne,i.directionalShadowMap[_]=j,i.directionalShadowMatrix[_]=N.shadow.matrix,A++}i.directional[_]=G,_++}else if(N.isSpotLight){const G=e.get(N);G.position.setFromMatrixPosition(N.matrixWorld),G.color.copy(k).multiplyScalar(L),G.distance=I,G.coneCos=Math.cos(N.angle),G.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),G.decay=N.decay,i.spot[m]=G;const K=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,K.updateMatrices(N),N.castShadow&&F++),i.spotLightMatrix[m]=K.matrix,N.castShadow){const ne=n.get(N);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,i.spotShadow[m]=ne,i.spotShadowMap[m]=j,g++}m++}else if(N.isRectAreaLight){const G=e.get(N);G.color.copy(k).multiplyScalar(L),G.halfWidth.set(N.width*.5,0,0),G.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=G,S++}else if(N.isPointLight){const G=e.get(N);if(G.color.copy(N.color).multiplyScalar(N.intensity),G.distance=N.distance,G.decay=N.decay,N.castShadow){const K=N.shadow,ne=n.get(N);ne.shadowIntensity=K.intensity,ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,ne.shadowCameraNear=K.camera.near,ne.shadowCameraFar=K.camera.far,i.pointShadow[u]=ne,i.pointShadowMap[u]=j,i.pointShadowMatrix[u]=N.shadow.matrix,R++}i.point[u]=G,u++}else if(N.isHemisphereLight){const G=e.get(N);G.skyColor.copy(N.color).multiplyScalar(L),G.groundColor.copy(N.groundColor).multiplyScalar(L),i.hemi[y]=G,y++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=p,i.ambient[2]=f;const P=i.hash;(P.sunLength!==h||P.directionalLength!==_||P.pointLength!==u||P.spotLength!==m||P.rectAreaLength!==S||P.hemiLength!==y||P.numSunShadows!==x||P.numDirectionalShadows!==A||P.numPointShadows!==R||P.numSpotShadows!==g||P.numSpotMaps!==E||P.numLightProbes!==C)&&(i.sun.length=h,i.directional.length=_,i.spot.length=m,i.rectArea.length=S,i.point.length=u,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=T,i.sunShadowCascade.length=T,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+E-F,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=C,P.sunLength=h,P.directionalLength=_,P.pointLength=u,P.spotLength=m,P.rectAreaLength=S,P.hemiLength=y,P.numSunShadows=x,P.numDirectionalShadows=A,P.numPointShadows=R,P.numSpotShadows=g,P.numSpotMaps=E,P.numLightProbes=C,i.version=sw++)}function l(c,d){let p=0,f=0,h=0,x=0,T=0,_=0;const u=d.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const y=c[m];if(y.isSunLight){const A=i.sun[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(u),p++}else if(y.isDirectionalLight){const A=i.directional[f];A.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(u),f++}else if(y.isSpotLight){const A=i.spot[x];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(u),A.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(u),x++}else if(y.isRectAreaLight){const A=i.rectArea[T];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(u),r.identity(),s.copy(y.matrixWorld),s.premultiply(u),r.extractRotation(s),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),T++}else if(y.isPointLight){const A=i.point[h];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(u),h++}else if(y.isHemisphereLight){const A=i.hemi[_];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(u),_++}}}return{setup:o,setupView:l,state:i}}function e0(t){const e=new ow(t),n=[],i=[],a=[];function s(p){d.camera=p,n.length=0,i.length=0,a.length=0}function r(p){p.isLightProbeGrid?a.push(p):n.push(p)}function o(p){i.push(p)}function l(){e.setup(n),a.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){e.setupView(n,p)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function lw(t){let e=new WeakMap;function n(a,s=0){const r=e.get(a);let o;return r===void 0?(o=new e0(t),e.set(a,[o])):s>=r.length?(o=new e0(t),r.push(o)):o=r[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const cw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,fw=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],dw=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],t0=new xt,Xr=new X,wf=new X;function hw(t,e,n){let i=new Ho;const a=new Je,s=new Je,r=new bt,o=new yT,l=new MT,c={},d=n.maxTextureSize,p={[ds]:xn,[xn]:ds,[hi]:hi},f=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:cw,fragmentShader:uw}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const x=new $i;x.setAttribute("position",new Ua(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Ba(x,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let u=this.type;this.render=function(R,g,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||R.length===0)return;this.type===rE&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sc);const F=t.getRenderTarget(),C=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),V=t.state;V.setBlending(lr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const Y=u!==this.type;Y&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=R.length;N<k;N++){const L=R[N],I=L.shadow;if(I===void 0){Ne("WebGLShadowMap:",L,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;a.copy(I.mapSize);const j=I.getFrameExtents();a.multiply(j),s.copy(I.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/j.x),a.x=s.x*j.x,I.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/j.y),a.y=s.y*j.y,I.mapSize.y=s.y));const G=t.state.buffers.depth.getReversed();if(I.camera._reversedDepth=G,I.map===null||Y===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===$r){if(L.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new xi(a.x,a.y,{format:hs,type:Mi,minFilter:vn,magFilter:vn,generateMipmaps:!1}),I.map.texture.name=L.name+".shadowMap",I.map.depthTexture=new yr(a.x,a.y,pi),I.map.depthTexture.name=L.name+".shadowMapDepth",I.map.depthTexture.format=Fa,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=tn,I.map.depthTexture.magFilter=tn}else L.isPointLight?(I.map=new vp(a.x),I.map.depthTexture=new wx(a.x,yi)):(I.map=new xi(a.x,a.y),I.map.depthTexture=new yr(a.x,a.y,yi)),I.map.depthTexture.name=L.name+".shadowMap",I.map.depthTexture.format=Fa,this.type===sc?(I.map.depthTexture.compareFunction=G?gx:mx,I.map.depthTexture.minFilter=vn,I.map.depthTexture.magFilter=vn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=tn,I.map.depthTexture.magFilter=tn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==a.x||I.map.height!==a.y)&&I.map.setSize(a.x,a.y);const K=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();L.isPointLight!==!0&&I.updateMatrices(L,E);const ne=I.camera.layers.mask&4294967294?I.camera.layers:E.layers;for(let xe=0;xe<K;xe++){const De=I.getCamera(xe);if(L.isPointLight){const Z=I.camera,he=I.matrix,ye=L.distance||Z.far;ye!==Z.far&&(Z.far=ye,Z.updateProjectionMatrix()),Xr.setFromMatrixPosition(L.matrixWorld),Z.position.copy(Xr),wf.copy(Z.position),wf.add(fw[xe]),Z.up.copy(dw[xe]),Z.lookAt(wf),Z.updateMatrixWorld(),he.makeTranslation(-Xr.x,-Xr.y,-Xr.z),t0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),I._frustum.setFromProjectionMatrix(t0,Z.coordinateSystem,Z.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)t.setRenderTarget(I.map,xe),t.clear();else{xe===0&&(t.setRenderTarget(I.map),t.clear());const Z=I.getViewport(xe);r.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),V.viewport(r)}i=I.getFrustum(xe),y(g,E,De,L,ne,this.type)}I.isPointLightShadow!==!0&&this.type===$r&&m(I,E),I.needsUpdate=!1}u=this.type,_.needsUpdate=!1,t.setRenderTarget(F,C,P)};function m(R,g){const E=e.update(T);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,h.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),R.mapPass===null?R.mapPass=new xi(a.x,a.y,{format:hs,type:Mi}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,t.setRenderTarget(R.mapPass),t.clear(),t.renderBufferDirect(g,null,E,f,T,null),h.uniforms.shadow_pass.value=R.mapPass.texture,h.uniforms.resolution.value.set(R.map.width,R.map.height),h.uniforms.radius.value=R.radius,t.setRenderTarget(R.map),t.clear(),t.renderBufferDirect(g,null,E,h,T,null)}function S(R,g,E,F){let C=null;const P=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(P!==void 0)C=P;else if(C=E.isPointLight===!0?l:o,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const V=C.uuid,Y=g.uuid;let N=c[V];N===void 0&&(N={},c[V]=N);let k=N[Y];k===void 0&&(k=C.clone(),N[Y]=k,g.addEventListener("dispose",A)),C=k}if(C.visible=g.visible,C.wireframe=g.wireframe,F===$r?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:p[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const V=t.properties.get(C);V.light=E}return C}function y(R,g,E,F,C,P){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&P===$r)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);const N=e.update(R),k=R.material;if(Array.isArray(k)){const L=N.groups;for(let I=0,j=L.length;I<j;I++){const G=L[I],K=k[G.materialIndex];if(K&&K.visible){const ne=S(R,K,F,P);R.onBeforeShadow(t,R,g,E,N,ne,G),t.renderBufferDirect(E,null,N,ne,R,G),R.onAfterShadow(t,R,g,E,N,ne,G)}}}else if(k.visible){const L=S(R,k,F,P);R.onBeforeShadow(t,R,g,E,N,L,null),t.renderBufferDirect(E,null,N,L,R,null),R.onAfterShadow(t,R,g,E,N,L,null)}}const Y=R.children;for(let N=0,k=Y.length;N<k;N++)y(Y[N],g,E,F,C,P)}function A(R){R.target.removeEventListener("dispose",A);for(const E in c){const F=c[E],C=R.target.uuid;C in F&&(F[C].dispose(),delete F[C])}}}function pw(t,e){function n(){let D=!1;const $=new bt;let q=null;const ce=new bt(0,0,0,0);return{setMask:function(se){q!==se&&!D&&(t.colorMask(se,se,se,se),q=se)},setLocked:function(se){D=se},setClear:function(se,oe,Te,Be,ae){ae===!0&&(se*=Be,oe*=Be,Te*=Be),$.set(se,oe,Te,Be),ce.equals($)===!1&&(t.clearColor(se,oe,Te,Be),ce.copy($))},reset:function(){D=!1,q=null,ce.set(-1,0,0,0)}}}function i(){let D=!1,$=!1,q=null,ce=null,se=null;return{setReversed:function(oe){if($!==oe){const Te=e.get("EXT_clip_control");oe?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),$=oe;const Be=se;se=null,this.setClear(Be)}},getReversed:function(){return $},setTest:function(oe){oe?_e(t.DEPTH_TEST):Oe(t.DEPTH_TEST)},setMask:function(oe){q!==oe&&!D&&(t.depthMask(oe),q=oe)},setFunc:function(oe){if($&&(oe=HE[oe]),ce!==oe){switch(oe){case bd:t.depthFunc(t.NEVER);break;case Ed:t.depthFunc(t.ALWAYS);break;case Td:t.depthFunc(t.LESS);break;case Oo:t.depthFunc(t.LEQUAL);break;case Ad:t.depthFunc(t.EQUAL);break;case Rd:t.depthFunc(t.GEQUAL);break;case wd:t.depthFunc(t.GREATER);break;case Cd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ce=oe}},setLocked:function(oe){D=oe},setClear:function(oe){se!==oe&&(se=oe,$&&(oe=1-oe),t.clearDepth(oe))},reset:function(){D=!1,q=null,ce=null,se=null,$=!1}}}function a(){let D=!1,$=null,q=null,ce=null,se=null,oe=null,Te=null,Be=null,ae=null;return{setTest:function(Ae){D||(Ae?_e(t.STENCIL_TEST):Oe(t.STENCIL_TEST))},setMask:function(Ae){$!==Ae&&!D&&(t.stencilMask(Ae),$=Ae)},setFunc:function(Ae,Fe,me){(q!==Ae||ce!==Fe||se!==me)&&(t.stencilFunc(Ae,Fe,me),q=Ae,ce=Fe,se=me)},setOp:function(Ae,Fe,me){(oe!==Ae||Te!==Fe||Be!==me)&&(t.stencilOp(Ae,Fe,me),oe=Ae,Te=Fe,Be=me)},setLocked:function(Ae){D=Ae},setClear:function(Ae){ae!==Ae&&(t.clearStencil(Ae),ae=Ae)},reset:function(){D=!1,$=null,q=null,ce=null,se=null,oe=null,Te=null,Be=null,ae=null}}}const s=new n,r=new i,o=new a;let l={};const c=new WeakMap;let d={},p={},f={},h=new WeakMap,x=[],T=null,_=!1,u=null,m=null,S=null,y=null,A=null,R=null,g=null,E=new Qe(0,0,0),F=0,C=!1,P=null,V=null,Y=null,N=null,k=null;const L=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,j=0;const G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),I=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),I=j>=2);let K=null,ne={};const xe=t.getParameter(t.SCISSOR_BOX),De=t.getParameter(t.VIEWPORT),Z=new bt().fromArray(xe),he=new bt().fromArray(De);function ye(D,$,q,ce){const se=new Uint8Array(4),oe=t.createTexture();t.bindTexture(D,oe),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Te=0;Te<q;Te++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D($,0,t.RGBA,1,1,ce,0,t.RGBA,t.UNSIGNED_BYTE,se):t.texImage2D($+Te,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,se);return oe}const Re={};Re[t.TEXTURE_2D]=ye(t.TEXTURE_2D,t.TEXTURE_2D,1),Re[t.TEXTURE_CUBE_MAP]=ye(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[t.TEXTURE_2D_ARRAY]=ye(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Re[t.TEXTURE_3D]=ye(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_e(t.DEPTH_TEST),r.setFunc(Oo),gn(!1),St(ig),_e(t.CULL_FACE),Zt(lr);function _e(D){d[D]!==!0&&(t.enable(D),d[D]=!0)}function Oe(D){d[D]!==!1&&(t.disable(D),d[D]=!1)}function wt(D,$){return f[D]!==$?(t.bindFramebuffer(D,$),f[D]=$,D===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=$),D===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=$),!0):!1}function Ce(D,$){let q=x,ce=!1;if(D){q=h.get($),q===void 0&&(q=[],h.set($,q));const se=D.textures;if(q.length!==se.length||q[0]!==t.COLOR_ATTACHMENT0){for(let oe=0,Te=se.length;oe<Te;oe++)q[oe]=t.COLOR_ATTACHMENT0+oe;q.length=se.length,ce=!0}}else q[0]!==t.BACK&&(q[0]=t.BACK,ce=!0);ce&&t.drawBuffers(q)}function it(D){return T!==D?(t.useProgram(D),T=D,!0):!1}const lt={[Gs]:t.FUNC_ADD,[lE]:t.FUNC_SUBTRACT,[cE]:t.FUNC_REVERSE_SUBTRACT};lt[uE]=t.MIN,lt[fE]=t.MAX;const ke={[dE]:t.ZERO,[hE]:t.ONE,[pE]:t.SRC_COLOR,[Qv]:t.SRC_ALPHA,[SE]:t.SRC_ALPHA_SATURATE,[vE]:t.DST_COLOR,[gE]:t.DST_ALPHA,[mE]:t.ONE_MINUS_SRC_COLOR,[Jv]:t.ONE_MINUS_SRC_ALPHA,[xE]:t.ONE_MINUS_DST_COLOR,[_E]:t.ONE_MINUS_DST_ALPHA,[yE]:t.CONSTANT_COLOR,[ME]:t.ONE_MINUS_CONSTANT_COLOR,[bE]:t.CONSTANT_ALPHA,[EE]:t.ONE_MINUS_CONSTANT_ALPHA};function Zt(D,$,q,ce,se,oe,Te,Be,ae,Ae){if(D===lr){_===!0&&(Oe(t.BLEND),_=!1);return}if(_===!1&&(_e(t.BLEND),_=!0),D!==oE){if(D!==u||Ae!==C){if((m!==Gs||A!==Gs)&&(t.blendEquation(t.FUNC_ADD),m=Gs,A=Gs),Ae)switch(D){case vo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ag:t.blendFunc(t.ONE,t.ONE);break;case sg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case rg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:nt("WebGLState: Invalid blending: ",D);break}else switch(D){case vo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ag:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case sg:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rg:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",D);break}S=null,y=null,R=null,g=null,E.set(0,0,0),F=0,u=D,C=Ae}return}se=se||$,oe=oe||q,Te=Te||ce,($!==m||se!==A)&&(t.blendEquationSeparate(lt[$],lt[se]),m=$,A=se),(q!==S||ce!==y||oe!==R||Te!==g)&&(t.blendFuncSeparate(ke[q],ke[ce],ke[oe],ke[Te]),S=q,y=ce,R=oe,g=Te),(Be.equals(E)===!1||ae!==F)&&(t.blendColor(Be.r,Be.g,Be.b,ae),E.copy(Be),F=ae),u=D,C=!1}function Pt(D,$){D.side===hi?Oe(t.CULL_FACE):_e(t.CULL_FACE);let q=D.side===xn;$&&(q=!q),gn(q),D.blending===vo&&D.transparent===!1?Zt(lr):Zt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),s.setMask(D.colorWrite);const ce=D.stencilWrite;o.setTest(ce),ce&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Gt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_e(t.SAMPLE_ALPHA_TO_COVERAGE):Oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function gn(D){P!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),P=D)}function St(D){D!==aE?(_e(t.CULL_FACE),D!==V&&(D===ig?t.cullFace(t.BACK):D===sE?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Oe(t.CULL_FACE),V=D}function oi(D){D!==Y&&(I&&t.lineWidth(D),Y=D)}function Gt(D,$,q){D?(_e(t.POLYGON_OFFSET_FILL),(N!==$||k!==q)&&(N=$,k=q,r.getReversed()&&($=-$,q=-q),t.polygonOffset($,q))):Oe(t.POLYGON_OFFSET_FILL)}function Ln(D){D?_e(t.SCISSOR_TEST):Oe(t.SCISSOR_TEST)}function Pn(D){D===void 0&&(D=t.TEXTURE0+L-1),K!==D&&(t.activeTexture(D),K=D)}function On(D,$,q){q===void 0&&(K===null?q=t.TEXTURE0+L-1:q=K);let ce=ne[q];ce===void 0&&(ce={type:void 0,texture:void 0},ne[q]=ce),(ce.type!==D||ce.texture!==$)&&(K!==q&&(t.activeTexture(q),K=q),t.bindTexture(D,$||Re[D]),ce.type=D,ce.texture=$)}function O(){const D=ne[K];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function In(){try{t.compressedTexImage2D(...arguments)}catch(D){nt("WebGLState:",D)}}function gt(){try{t.compressedTexImage3D(...arguments)}catch(D){nt("WebGLState:",D)}}function _t(){try{t.texSubImage2D(...arguments)}catch(D){nt("WebGLState:",D)}}function pe(){try{t.texSubImage3D(...arguments)}catch(D){nt("WebGLState:",D)}}function Ot(){try{t.compressedTexSubImage2D(...arguments)}catch(D){nt("WebGLState:",D)}}function we(){try{t.compressedTexSubImage3D(...arguments)}catch(D){nt("WebGLState:",D)}}function Ue(){try{t.texStorage2D(...arguments)}catch(D){nt("WebGLState:",D)}}function w(){try{t.texStorage3D(...arguments)}catch(D){nt("WebGLState:",D)}}function M(){try{t.texImage2D(...arguments)}catch(D){nt("WebGLState:",D)}}function z(){try{t.texImage3D(...arguments)}catch(D){nt("WebGLState:",D)}}function ie(D){return p[D]!==void 0?p[D]:t.getParameter(D)}function ee(D,$){p[D]!==$&&(t.pixelStorei(D,$),p[D]=$)}function re(D){Z.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function fe(D){he.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),he.copy(D))}function Q(D,$){let q=c.get($);q===void 0&&(q=new WeakMap,c.set($,q));let ce=q.get(D);ce===void 0&&(ce=t.getUniformBlockIndex($,D.name),t.uniformBlockBinding($,ce,ce),q.set(D,ce))}function J(D,$,q){const se=c.get($).get(D);l[se]!==q&&(t.bindBufferBase(t.UNIFORM_BUFFER,se,q),l[se]=q)}function le(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},p={},K=null,ne={},f={},l={},h=new WeakMap,x=[],T=null,_=!1,u=null,m=null,S=null,y=null,A=null,R=null,g=null,E=new Qe(0,0,0),F=0,C=!1,P=null,V=null,Y=null,N=null,k=null,Z.set(0,0,t.canvas.width,t.canvas.height),he.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:_e,disable:Oe,bindFramebuffer:wt,drawBuffers:Ce,useProgram:it,setBlending:Zt,setMaterial:Pt,setFlipSided:gn,setCullFace:St,setLineWidth:oi,setPolygonOffset:Gt,setScissorTest:Ln,activeTexture:Pn,bindTexture:On,unbindTexture:O,compressedTexImage2D:In,compressedTexImage3D:gt,texImage2D:M,texImage3D:z,pixelStorei:ee,getParameter:ie,updateUBOMapping:Q,uniformBlockBinding:J,texStorage2D:Ue,texStorage3D:w,texSubImage2D:_t,texSubImage3D:pe,compressedTexSubImage2D:Ot,compressedTexSubImage3D:we,scissor:re,viewport:fe,reset:le}}function mw(t,e,n,i,a,s,r){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,d=new WeakMap,p=new Set;let f;const h=new WeakMap,x=new Set,T=new FinalizationRegistry(w=>x.delete(w));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(w,M){return _?new OffscreenCanvas(w,M):zo("canvas")}function m(w,M,z){let ie=1;const ee=Ue(w);if((ee.width>z||ee.height>z)&&(ie=z/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const re=Math.floor(ie*ee.width),fe=Math.floor(ie*ee.height);f===void 0&&(f=u(re,fe));const Q=M?u(re,fe):f;return Q.width=re,Q.height=fe,Q.getContext("2d").drawImage(w,0,0,re,fe),Ne("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+re+"x"+fe+")."),Q}else return"data"in w&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function S(w){return w.generateMipmaps}function y(w){t.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function R(w,M,z,ie,ee,re=!1){if(w!==null){if(t[w]!==void 0)return t[w];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let fe;ie&&(fe=e.get("EXT_texture_norm16"),fe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===t.RED&&(z===t.FLOAT&&(Q=t.R32F),z===t.HALF_FLOAT&&(Q=t.R16F),z===t.UNSIGNED_BYTE&&(Q=t.R8),z===t.UNSIGNED_SHORT&&fe&&(Q=fe.R16_EXT),z===t.SHORT&&fe&&(Q=fe.R16_SNORM_EXT)),M===t.RED_INTEGER&&(z===t.UNSIGNED_BYTE&&(Q=t.R8UI),z===t.UNSIGNED_SHORT&&(Q=t.R16UI),z===t.UNSIGNED_INT&&(Q=t.R32UI),z===t.BYTE&&(Q=t.R8I),z===t.SHORT&&(Q=t.R16I),z===t.INT&&(Q=t.R32I)),M===t.RG&&(z===t.FLOAT&&(Q=t.RG32F),z===t.HALF_FLOAT&&(Q=t.RG16F),z===t.UNSIGNED_BYTE&&(Q=t.RG8),z===t.UNSIGNED_SHORT&&fe&&(Q=fe.RG16_EXT),z===t.SHORT&&fe&&(Q=fe.RG16_SNORM_EXT)),M===t.RG_INTEGER&&(z===t.UNSIGNED_BYTE&&(Q=t.RG8UI),z===t.UNSIGNED_SHORT&&(Q=t.RG16UI),z===t.UNSIGNED_INT&&(Q=t.RG32UI),z===t.BYTE&&(Q=t.RG8I),z===t.SHORT&&(Q=t.RG16I),z===t.INT&&(Q=t.RG32I)),M===t.RGB_INTEGER&&(z===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),z===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),z===t.UNSIGNED_INT&&(Q=t.RGB32UI),z===t.BYTE&&(Q=t.RGB8I),z===t.SHORT&&(Q=t.RGB16I),z===t.INT&&(Q=t.RGB32I)),M===t.RGBA_INTEGER&&(z===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),z===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),z===t.UNSIGNED_INT&&(Q=t.RGBA32UI),z===t.BYTE&&(Q=t.RGBA8I),z===t.SHORT&&(Q=t.RGBA16I),z===t.INT&&(Q=t.RGBA32I)),M===t.RGB&&(z===t.UNSIGNED_SHORT&&fe&&(Q=fe.RGB16_EXT),z===t.SHORT&&fe&&(Q=fe.RGB16_SNORM_EXT),z===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),z===t.UNSIGNED_INT_10F_11F_11F_REV&&(Q=t.R11F_G11F_B10F)),M===t.RGBA){const J=re?qc:qe.getTransfer(ee);z===t.FLOAT&&(Q=t.RGBA32F),z===t.HALF_FLOAT&&(Q=t.RGBA16F),z===t.UNSIGNED_BYTE&&(Q=J===st?t.SRGB8_ALPHA8:t.RGBA8),z===t.UNSIGNED_SHORT&&fe&&(Q=fe.RGBA16_EXT),z===t.SHORT&&fe&&(Q=fe.RGBA16_SNORM_EXT),z===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),z===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function g(w,M){let z;return w?M===null||M===yi||M===Sr?z=t.DEPTH24_STENCIL8:M===pi?z=t.DEPTH32F_STENCIL8:M===Fo&&(z=t.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===yi||M===Sr?z=t.DEPTH_COMPONENT24:M===pi?z=t.DEPTH_COMPONENT32F:M===Fo&&(z=t.DEPTH_COMPONENT16),z}function E(w,M){return S(w)===!0||w.isFramebufferTexture&&w.minFilter!==tn&&w.minFilter!==vn?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function F(w){const M=new WeakRef(w);i.get(w).__ref=M,x.add(M),T.register(w,M,M)}function C(w){const M=i.get(w).__ref;M!==void 0&&(x.delete(M),T.unregister(M))}function P(w){Y(w.target)}function V(w){N(w.target)}function Y(w){w.removeEventListener("dispose",P),C(w),L(w),w.isVideoTexture&&d.delete(w),w.isHTMLTexture&&p.delete(w)}function N(w){w.removeEventListener("dispose",V),C(w),j(w)}function k(){for(const w of x){const M=w.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):Y(M))}x.clear(),p.clear()}function L(w){const M=i.get(w);if(M.__webglInit===void 0)return;const z=w.source,ie=h.get(z);if(ie){const ee=ie[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&I(w),Object.keys(ie).length===0&&h.delete(z)}i.remove(w)}function I(w){const M=i.get(w);t.deleteTexture(M.__webglTexture);const z=w.source,ie=h.get(z);delete ie[M.__cacheKey],r.memory.textures--}function j(w){const M=i.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();const z=w.depthTexture;if(z&&z.renderTarget===w&&Y(z),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let re=0;re<M.__webglFramebuffer[ee].length;re++)t.deleteFramebuffer(M.__webglFramebuffer[ee][re]);else t.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)t.deleteFramebuffer(M.__webglFramebuffer[ee]);else t.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&t.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&t.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&t.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const ie=w.textures;for(let ee=0,re=ie.length;ee<re;ee++){const fe=i.get(ie[ee]);fe.__webglTexture&&(t.deleteTexture(fe.__webglTexture),r.memory.textures--),i.remove(ie[ee])}i.remove(w)}let G=0;function K(){G=0}function ne(){return G}function xe(w){G=w}function De(){const w=G;return w>=a.maxTextures&&Ne("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+a.maxTextures),G+=1,w}function Z(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function he(w,M){const z=i.get(w);if(w.isVideoTexture&&Ot(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){const ie=w.image;if(ie===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(z,w,M);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,z.__webglTexture,t.TEXTURE0+M)}function ye(w,M){const z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Pt(z,w,M);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,z.__webglTexture,t.TEXTURE0+M)}function Re(w,M){const z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Pt(z,w,M);return}n.bindTexture(t.TEXTURE_3D,z.__webglTexture,t.TEXTURE0+M)}function _e(w,M){const z=i.get(w);if(w.version>0&&z.__version!==w.version){gn(z,w,M);return}n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+M)}const Oe={[Dd]:t.REPEAT,[Vi]:t.CLAMP_TO_EDGE,[Nd]:t.MIRRORED_REPEAT},wt={[tn]:t.NEAREST,[RE]:t.NEAREST_MIPMAP_NEAREST,[Ml]:t.NEAREST_MIPMAP_LINEAR,[vn]:t.LINEAR,[ef]:t.LINEAR_MIPMAP_NEAREST,[ya]:t.LINEAR_MIPMAP_LINEAR},Ce={[NE]:t.NEVER,[_x]:t.ALWAYS,[UE]:t.LESS,[mx]:t.LEQUAL,[LE]:t.EQUAL,[gx]:t.GEQUAL,[PE]:t.GREATER,[OE]:t.NOTEQUAL};function it(w,M){if(M.type===pi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===vn||M.magFilter===ef||M.magFilter===Ml||M.magFilter===ya||M.minFilter===vn||M.minFilter===ef||M.minFilter===Ml||M.minFilter===ya)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(w,t.TEXTURE_WRAP_S,Oe[M.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,Oe[M.wrapT]),(w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)&&t.texParameteri(w,t.TEXTURE_WRAP_R,Oe[M.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,wt[M.magFilter]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,wt[M.minFilter]),M.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===tn||M.minFilter!==Ml&&M.minFilter!==ya||M.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function lt(w,M){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",P),F(M));const ie=M.source;let ee=h.get(ie);ee===void 0&&(ee={},h.set(ie,ee));const re=Z(M);if(re!==w.__cacheKey){ee[re]===void 0&&(ee[re]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,z=!0),ee[re].usedTimes++;const fe=ee[w.__cacheKey];fe!==void 0&&(ee[w.__cacheKey].usedTimes--,fe.usedTimes===0&&I(M)),w.__cacheKey=re,w.__webglTexture=ee[re].texture}return z}function ke(w,M,z){return Math.floor(Math.floor(w/z)/M)}function Zt(w,M,z,ie){const re=w.updateRanges;if(re.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,M.width,M.height,z,ie,M.data);else{re.sort((D,$)=>D.start-$.start);let fe=0;for(let D=1;D<re.length;D++){const $=re[fe],q=re[D],ce=$.start+$.count,se=ke(q.start,M.width,4),oe=ke($.start,M.width,4);q.start<=ce+1&&se===oe&&ke(q.start+q.count-1,M.width,4)===se?$.count=Math.max($.count,q.start+q.count-$.start):(++fe,re[fe]=q)}re.length=fe+1;const Q=n.getParameter(t.UNPACK_ROW_LENGTH),J=n.getParameter(t.UNPACK_SKIP_PIXELS),le=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,M.width);for(let D=0,$=re.length;D<$;D++){const q=re[D],ce=Math.floor(q.start/4),se=Math.ceil(q.count/4),oe=ce%M.width,Te=Math.floor(ce/M.width),Be=se,ae=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,oe),n.pixelStorei(t.UNPACK_SKIP_ROWS,Te),n.texSubImage2D(t.TEXTURE_2D,0,oe,Te,Be,ae,z,ie,M.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,J),n.pixelStorei(t.UNPACK_SKIP_ROWS,le)}}function Pt(w,M,z){let ie=t.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ie=t.TEXTURE_3D);const ee=lt(w,M),re=M.source;n.bindTexture(ie,w.__webglTexture,t.TEXTURE0+z);const fe=i.get(re);if(re.version!==fe.__version||ee===!0){if(n.activeTexture(t.TEXTURE0+z),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const ae=qe.getPrimaries(qe.workingColorSpace),Ae=M.colorSpace===va?null:qe.getPrimaries(M.colorSpace),Fe=M.colorSpace===va||ae===Ae?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment);let J=m(M.image,!1,a.maxTextureSize);J=we(M,J);const le=s.convert(M.format,M.colorSpace),D=s.convert(M.type);let $=R(M.internalFormat,le,D,M.normalized,M.colorSpace,M.isVideoTexture);it(ie,M);let q;const ce=M.mipmaps,se=M.isVideoTexture!==!0,oe=fe.__version===void 0||ee===!0,Te=re.dataReady,Be=E(M,J);if(M.isDepthTexture)$=g(M.format===Ma,M.type),oe&&(se?n.texStorage2D(t.TEXTURE_2D,1,$,J.width,J.height):n.texImage2D(t.TEXTURE_2D,0,$,J.width,J.height,0,le,D,null));else if(M.isDataTexture)if(ce.length>0){se&&oe&&n.texStorage2D(t.TEXTURE_2D,Be,$,ce[0].width,ce[0].height);for(let ae=0,Ae=ce.length;ae<Ae;ae++)q=ce[ae],se?Te&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,q.width,q.height,le,D,q.data):n.texImage2D(t.TEXTURE_2D,ae,$,q.width,q.height,0,le,D,q.data);M.generateMipmaps=!1}else se?(oe&&n.texStorage2D(t.TEXTURE_2D,Be,$,J.width,J.height),Te&&Zt(M,J,le,D)):n.texImage2D(t.TEXTURE_2D,0,$,J.width,J.height,0,le,D,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){se&&oe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Be,$,ce[0].width,ce[0].height,J.depth);for(let ae=0,Ae=ce.length;ae<Ae;ae++)if(q=ce[ae],M.format!==mi)if(le!==null)if(se){if(Te)if(M.layerUpdates.size>0){const Fe=Pg(q.width,q.height,M.format,M.type);for(const me of M.layerUpdates){const at=q.data.subarray(me*Fe/q.data.BYTES_PER_ELEMENT,(me+1)*Fe/q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,me,q.width,q.height,1,le,at)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,q.width,q.height,J.depth,le,q.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,$,q.width,q.height,J.depth,0,q.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?Te&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,q.width,q.height,J.depth,le,D,q.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,$,q.width,q.height,J.depth,0,le,D,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{se&&oe&&n.texStorage2D(t.TEXTURE_2D,Be,$,ce[0].width,ce[0].height);for(let ae=0,Ae=ce.length;ae<Ae;ae++)q=ce[ae],M.format!==mi?le!==null?se?Te&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,q.width,q.height,le,q.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,$,q.width,q.height,0,q.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?Te&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,q.width,q.height,le,D,q.data):n.texImage2D(t.TEXTURE_2D,ae,$,q.width,q.height,0,le,D,q.data)}else if(M.isDataArrayTexture)if(se){if(oe&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Be,$,J.width,J.height,J.depth),Te)if(M.layerUpdates.size>0){const ae=Pg(J.width,J.height,M.format,M.type);for(const Ae of M.layerUpdates){const Fe=J.data.subarray(Ae*ae/J.data.BYTES_PER_ELEMENT,(Ae+1)*ae/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ae,J.width,J.height,1,le,D,Fe)}M.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,le,D,J.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,le,D,J.data);else if(M.isData3DTexture)se?(oe&&n.texStorage3D(t.TEXTURE_3D,Be,$,J.width,J.height,J.depth),Te&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,le,D,J.data)):n.texImage3D(t.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,le,D,J.data);else if(M.isFramebufferTexture){if(oe)if(se)n.texStorage2D(t.TEXTURE_2D,Be,$,J.width,J.height);else{let ae=J.width,Ae=J.height;for(let Fe=0;Fe<Be;Fe++)n.texImage2D(t.TEXTURE_2D,Fe,$,ae,Ae,0,le,D,null),ae>>=1,Ae>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in t){const ae=t.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),J.parentNode!==ae){ae.appendChild(J),p.add(M),ae.onpaint=Ae=>{const Fe=Ae.changedElements;for(const me of p)Fe.includes(me.image)&&(me.needsUpdate=!0)},ae.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,J);else{const Fe=t.RGBA,me=t.RGBA,at=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Fe,me,at,J)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ce.length>0){if(se&&oe){const ae=Ue(ce[0]);n.texStorage2D(t.TEXTURE_2D,Be,$,ae.width,ae.height)}for(let ae=0,Ae=ce.length;ae<Ae;ae++)q=ce[ae],se?Te&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,le,D,q):n.texImage2D(t.TEXTURE_2D,ae,$,le,D,q);M.generateMipmaps=!1}else if(se){if(oe){const ae=Ue(J);n.texStorage2D(t.TEXTURE_2D,Be,$,ae.width,ae.height)}Te&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,le,D,J)}else n.texImage2D(t.TEXTURE_2D,0,$,le,D,J);S(M)&&M.mipmapsAutoUpdate===!0&&y(ie),fe.__version=re.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function gn(w,M,z){if(M.image.length!==6)return;const ie=lt(w,M),ee=M.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+z);const re=i.get(ee);if(ee.version!==re.__version||ie===!0){n.activeTexture(t.TEXTURE0+z);const fe=qe.getPrimaries(qe.workingColorSpace),Q=M.colorSpace===va?null:qe.getPrimaries(M.colorSpace),J=M.colorSpace===va||fe===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const le=M.isCompressedTexture||M.image[0].isCompressedTexture,D=M.image[0]&&M.image[0].isDataTexture,$=[];for(let me=0;me<6;me++)!le&&!D?$[me]=m(M.image[me],!0,a.maxCubemapSize):$[me]=D?M.image[me].image:M.image[me],$[me]=we(M,$[me]);const q=$[0],ce=s.convert(M.format,M.colorSpace),se=s.convert(M.type);let oe=R(M.internalFormat,ce,se,M.normalized,M.colorSpace);const Te=M.isVideoTexture!==!0,Be=re.__version===void 0||ie===!0,ae=ee.dataReady;let Ae=E(M,q);it(t.TEXTURE_CUBE_MAP,M);let Fe;if(M.isDepthTexture){if(oe=g(M.format===Ma,M.type),Be)if(Te)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,oe,q.width,q.height);else for(let me=0;me<6;me++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,q.width,q.height,0,ce,se,null)}else if(le){Te&&Be&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,oe,q.width,q.height);for(let me=0;me<6;me++){Fe=$[me].mipmaps;for(let at=0;at<Fe.length;at++){const kt=Fe[at];M.format!==mi?ce!==null?Te?ae&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,at,0,0,kt.width,kt.height,ce,kt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,at,oe,kt.width,kt.height,0,kt.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,at,0,0,kt.width,kt.height,ce,se,kt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,at,oe,kt.width,kt.height,0,ce,se,kt.data)}}}else{if(Fe=M.mipmaps,Te&&Be){Fe.length>0&&Ae++;const me=Ue($[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ae,oe,me.width,me.height)}for(let me=0;me<6;me++)if(D){Te?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,$[me].width,$[me].height,ce,se,$[me].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,$[me].width,$[me].height,0,ce,se,$[me].data);for(let at=0;at<Fe.length;at++){const ea=Fe[at].image[me].image;Te?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,at+1,0,0,ea.width,ea.height,ce,se,ea.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,at+1,oe,ea.width,ea.height,0,ce,se,ea.data)}}else{Te?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ce,se,$[me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,oe,ce,se,$[me]);for(let at=0;at<Fe.length;at++){const kt=Fe[at];Te?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,at+1,0,0,ce,se,kt.image[me]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+me,at+1,oe,ce,se,kt.image[me])}}}S(M)&&M.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),re.__version=ee.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function St(w,M,z,ie,ee,re){const fe=s.convert(z.format,z.colorSpace),Q=s.convert(z.type),J=R(z.internalFormat,fe,Q,z.normalized,z.colorSpace),le=i.get(M),D=i.get(z);if(D.__renderTarget=M,!le.__hasExternalTextures){const $=Math.max(1,M.width>>re),q=Math.max(1,M.height>>re);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?n.texImage3D(ee,re,J,$,q,M.depth,0,fe,Q,null):n.texImage2D(ee,re,J,$,q,0,fe,Q,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),pe(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,ee,D.__webglTexture,0,_t(M)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,ee,D.__webglTexture,re),n.bindFramebuffer(t.FRAMEBUFFER,null)}function oi(w,M,z){if(t.bindRenderbuffer(t.RENDERBUFFER,w),M.depthBuffer){const ie=M.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,re=g(M.stencilBuffer,ee),fe=M.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;pe(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(M),re,M.width,M.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(M),re,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,re,M.width,M.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,fe,t.RENDERBUFFER,w)}else{const ie=M.textures;for(let ee=0;ee<ie.length;ee++){const re=ie[ee],fe=s.convert(re.format,re.colorSpace),Q=s.convert(re.type),J=R(re.internalFormat,fe,Q,re.normalized,re.colorSpace);pe(M)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(M),J,M.width,M.height):z?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(M),J,M.width,M.height):t.renderbufferStorage(t.RENDERBUFFER,J,M.width,M.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Gt(w,M,z){const ie=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(M.depthTexture);ee.__renderTarget=M;const re=ie?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||re.width!==M.width||re.height!==M.height)&&(re.width=M.width,re.height=M.height,M.depthTexture.needsUpdate=!0),ie?_e(M.depthTexture,0):he(M.depthTexture,0);const fe=ee.__webglTexture,Q=_t(M),J=ie?t.TEXTURE_CUBE_MAP_POSITIVE_X+z:t.TEXTURE_2D,le=M.depthTexture.format===Ma?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(M.depthTexture.format===Fa)pe(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,J,fe,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,le,J,fe,0);else if(M.depthTexture.format===Ma)pe(M)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,le,J,fe,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,le,J,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(w){const M=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const ie=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ie){const ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=ie}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(z)for(let ie=0;ie<6;ie++)Gt(M.__webglFramebuffer[ie],w,ie);else w.texture.mipmaps.length>0?Gt(M.__webglFramebuffer[0],w,0):Gt(M.__webglFramebuffer,w,0);else if(z){M.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[ie]),M.__webglDepthbuffer[ie]===void 0)M.__webglDepthbuffer[ie]=t.createRenderbuffer(),oi(M.__webglDepthbuffer[ie],w,!1);else{const ee=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,re),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,re)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=t.createRenderbuffer(),oi(M.__webglDepthbuffer,w,!1);else{const ee=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,re),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,re)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Pn(w,M,z){const ie=i.get(w);M!==void 0&&St(ie.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),z!==void 0&&Ln(w)}function On(w){const M=w.texture,z=i.get(w),ie=i.get(M);w.addEventListener("dispose",V),F(w);const ee=w.textures,re=w.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=M.version,r.memory.textures++),re){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let J=0;J<M.mipmaps.length;J++)z.__webglFramebuffer[Q][J]=t.createFramebuffer()}else z.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(M.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)z.__webglFramebuffer[Q]=t.createFramebuffer()}else z.__webglFramebuffer=t.createFramebuffer();if(fe)for(let Q=0,J=ee.length;Q<J;Q++){const le=i.get(ee[Q]);le.__webglTexture===void 0&&(le.__webglTexture=t.createTexture(),r.memory.textures++)}if(w.samples>0&&pe(w)===!1){z.__webglMultisampledFramebuffer=t.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<ee.length;Q++){const J=ee[Q];z.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);const le=s.convert(J.format,J.colorSpace),D=s.convert(J.type),$=R(J.internalFormat,le,D,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),q=_t(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,$,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=t.createRenderbuffer(),oi(z.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(re){n.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),it(t.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)St(z.__webglFramebuffer[Q][J],w,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,J);else St(z.__webglFramebuffer[Q],w,M,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(M)?y(t.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(fe){for(let Q=0,J=ee.length;Q<J;Q++){const le=ee[Q],D=i.get(le);let $=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture($,D.__webglTexture),it($,le),St(z.__webglFramebuffer,w,le,t.COLOR_ATTACHMENT0+Q,$,0),S(le)&&y($)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Q,ie.__webglTexture),it(Q,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)St(z.__webglFramebuffer[J],w,M,t.COLOR_ATTACHMENT0,Q,J);else St(z.__webglFramebuffer,w,M,t.COLOR_ATTACHMENT0,Q,0);S(M)?y(Q):M.mipmaps.length>0&&t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&Ln(w)}function O(w){const M=w.textures;for(let z=0,ie=M.length;z<ie;z++){const ee=M[z];if(S(ee)&&ee.mipmapsAutoUpdate===!0){const re=A(w),fe=i.get(ee).__webglTexture;n.bindTexture(re,fe),y(re),n.unbindTexture()}}}const In=[];function gt(w){if(w.samples>0){if(pe(w)===!1){const M=w.textures,z=w.width,ie=w.height;let ee=t.COLOR_BUFFER_BIT;const re=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=i.get(w),Q=M.length>1;if(Q)for(let le=0;le<M.length;le++)n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let le=0;le<M.length;le++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);const D=i.get(M[le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,z,ie,0,0,z,ie,ee,t.NEAREST),l===!0&&(In.length=0,In.push(t.COLOR_ATTACHMENT0+le),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&In.push(re),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,In))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let le=0;le<M.length;le++){n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);const D=i.get(M[le]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,fe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+le,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){const M=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[M])}}}function _t(w){return Math.min(a.maxSamples,w.samples)}function pe(w){const M=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ot(w){const M=r.render.frame;d.get(w)!==M&&(d.set(w,M),w.update())}function we(w,M){const z=w.colorSpace,ie=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Xc&&z!==va&&(qe.getTransfer(z)===st?(ie!==mi||ee!==wn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",z)),M}function Ue(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=K,this.getTextureUnits=ne,this.setTextureUnits=xe,this.setTexture2D=he,this.setTexture2DArray=ye,this.setTexture3D=Re,this.setTextureCube=_e,this.rebindTextures=Pn,this.setupRenderTarget=On,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=St,this.useMultisampledRTT=pe,this.dispose=k}function gw(t,e){function n(i,a=va){let s;const r=qe.getTransfer(a);if(i===wn)return t.UNSIGNED_BYTE;if(i===lp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===cp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ux)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===fx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===lx)return t.BYTE;if(i===cx)return t.SHORT;if(i===Fo)return t.UNSIGNED_SHORT;if(i===op)return t.INT;if(i===yi)return t.UNSIGNED_INT;if(i===pi)return t.FLOAT;if(i===Mi)return t.HALF_FLOAT;if(i===dx)return t.ALPHA;if(i===hx)return t.RGB;if(i===mi)return t.RGBA;if(i===Fa)return t.DEPTH_COMPONENT;if(i===Ma)return t.DEPTH_STENCIL;if(i===px)return t.RED;if(i===up)return t.RED_INTEGER;if(i===hs)return t.RG;if(i===fp)return t.RG_INTEGER;if(i===dp)return t.RGBA_INTEGER;if(i===rc||i===oc||i===lc||i===cc)if(r===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===rc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===rc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ud||i===Ld||i===Pd||i===Od)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ud)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ld)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Od)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Id||i===Fd||i===Bd||i===zd||i===Hd||i===Vc||i===Gd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Id||i===Fd)return r===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Bd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===zd)return s.COMPRESSED_R11_EAC;if(i===Hd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Vc)return s.COMPRESSED_RG11_EAC;if(i===Gd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kd||i===Vd||i===Wd||i===Xd||i===qd||i===jd||i===Yd||i===Zd||i===Kd||i===Qd||i===Jd||i===$d||i===eh||i===th)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jd)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$d)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return r===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===ih||i===ah)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===nh)return r===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===rh||i===Wc||i===oh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===sh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Sr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const _w=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class xw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Cx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ms({vertexShader:_w,fragmentShader:vw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ba(new il(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Sw extends Ms{constructor(e,n){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,d=null,p=null,f=null,h=null,x=null;const T=typeof XRWebGLBinding<"u",_=new xw,u={},m=n.getContextAttributes();let S=null,y=null;const A=[],R=[],g=new Je;let E=null,F=null;const C=new Wn;C.viewport=new bt;const P=new Wn;P.viewport=new bt;const V=[C,P],Y=new UT;let N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=A[Z];return he===void 0&&(he=new uf,A[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=A[Z];return he===void 0&&(he=new uf,A[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=A[Z];return he===void 0&&(he=new uf,A[Z]=he),he.getHandSpace()};function L(Z){const he=R.indexOf(Z.inputSource);if(he===-1)return;const ye=A[he];ye!==void 0&&(ye.update(Z.inputSource,Z.frame,c||r),ye.dispatchEvent({type:Z.type,data:Z.inputSource}))}function I(){a.removeEventListener("select",L),a.removeEventListener("selectstart",L),a.removeEventListener("selectend",L),a.removeEventListener("squeeze",L),a.removeEventListener("squeezestart",L),a.removeEventListener("squeezeend",L),a.removeEventListener("end",I),a.removeEventListener("inputsourceschange",j);for(let Z=0;Z<A.length;Z++){const he=R[Z];he!==null&&(R[Z]=null,A[Z].disconnect(he))}N=null,k=null,_.reset();for(const Z in u)delete u[Z];if(e.setRenderTarget(S),h=null,f=null,p=null,a=null,y=null,De.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(g.width,g.height,!1),F!==null){const Z=F.camera;Z.fov=F.fov,Z.zoom=F.zoom,Z.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(a,n)),p},this.getFrame=function(){return x},this.getSession=function(){return a},this.setSession=async function(Z){if(a=Z,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",L),a.addEventListener("selectstart",L),a.addEventListener("selectend",L),a.addEventListener("squeeze",L),a.addEventListener("squeezestart",L),a.addEventListener("squeezeend",L),a.addEventListener("end",I),a.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(g),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Re=null,_e=null;m.depth&&(_e=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ye=m.stencil?Ma:Fa,Re=m.stencil?Sr:yi);const Oe={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(Oe),a.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new xi(f.textureWidth,f.textureHeight,{format:mi,type:wn,depthTexture:new yr(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(a,n,ye),a.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new xi(h.framebufferWidth,h.framebufferHeight,{format:mi,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),De.setContext(a),De.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Z){for(let he=0;he<Z.removed.length;he++){const ye=Z.removed[he],Re=R.indexOf(ye);Re>=0&&(R[Re]=null,A[Re].disconnect(ye))}for(let he=0;he<Z.added.length;he++){const ye=Z.added[he];let Re=R.indexOf(ye);if(Re===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=R.length){R.push(ye),Re=Oe;break}else if(R[Oe]===null){R[Oe]=ye,Re=Oe;break}if(Re===-1)break}const _e=A[Re];_e&&_e.connect(ye)}}function G(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(a===null)return;let he=Z.near,ye=Z.far;_.texture!==null&&(_.depthNear>0&&(he=_.depthNear),_.depthFar>0&&(ye=_.depthFar)),Y.near=P.near=C.near=he,Y.far=P.far=C.far=ye,(N!==Y.near||k!==Y.far)&&(a.updateRenderState({depthNear:Y.near,depthFar:Y.far}),N=Y.near,k=Y.far),Y.layers.mask=Z.layers.mask|6,C.layers.mask=Y.layers.mask&-5,P.layers.mask=Y.layers.mask&-3;const Re=Z.parent,_e=Y.cameras;G(Y,Re);for(let Oe=0;Oe<_e.length;Oe++)G(_e[Oe],Re);Y.projectionMatrix.copy(C.projectionMatrix),Y.projectionMatrixInverse.copy(C.projectionMatrixInverse),F===null&&Z.isPerspectiveCamera&&(F={camera:Z,fov:Z.fov,zoom:Z.zoom}),K(Z,Y,Re)};function K(Z,he,ye){ye===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(ye.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=lh*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(Y)},this.getCameraTexture=function(Z){return u[Z]};let ne=null;function xe(Z,he){if(d=he.getViewerPose(c||r),x=he,d!==null){const ye=d.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let Re=!1;ye.length!==Y.cameras.length&&(Y.cameras.length=0,Re=!0);for(let Ce=0;Ce<ye.length;Ce++){const it=ye[Ce];let lt=null;if(h!==null)lt=h.getViewport(it);else{const Zt=p.getViewSubImage(f,it);lt=Zt.viewport,Ce===0&&(e.setRenderTargetTextures(y,Zt.colorTexture,Zt.depthStencilTexture),e.setRenderTarget(y))}let ke=V[Ce];ke===void 0&&(ke=new Wn,ke.layers.enable(Ce),ke.viewport=new bt,V[Ce]=ke),ke.matrix.fromArray(it.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(it.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(lt.x,lt.y,lt.width,lt.height),Ce===0&&(Y.matrix.copy(ke.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Re===!0&&Y.cameras.push(ke)}const _e=a.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&T){p=i.getBinding();const Ce=p.getDepthInformation(ye[0]);Ce&&Ce.isValid&&Ce.texture&&_.init(Ce,a.renderState)}if(_e&&_e.includes("camera-access")&&T){e.state.unbindTexture(),p=i.getBinding();for(let Ce=0;Ce<ye.length;Ce++){const it=ye[Ce].camera;if(it){let lt=u[it];lt||(lt=new Cx,u[it]=lt);const ke=p.getCameraImage(it);lt.sourceTexture=ke}}}}for(let ye=0;ye<A.length;ye++){const Re=R[ye],_e=A[ye];Re!==null&&_e!==void 0&&_e.update(Re,he,c||r)}ne&&ne(Z,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),x=null}const De=new Lx;De.setAnimationLoop(xe),this.setAnimationLoop=function(Z){ne=Z},this.dispose=function(){}}}const yw=new xt,Vx=new Le;Vx.set(-1,0,0,0,1,0,0,0,1);function Mw(t,e){function n(_,u){_.matrixAutoUpdate===!0&&_.updateMatrix(),u.value.copy(_.matrix)}function i(_,u){u.color.getRGB(_.fogColor.value,Dx(t)),u.isFog?(_.fogNear.value=u.near,_.fogFar.value=u.far):u.isFogExp2&&(_.fogDensity.value=u.density)}function a(_,u,m,S,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?s(_,u):u.isMeshLambertMaterial?(s(_,u),u.envMap&&(_.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(s(_,u),p(_,u)):u.isMeshPhongMaterial?(s(_,u),d(_,u),u.envMap&&(_.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(s(_,u),f(_,u),u.isMeshPhysicalMaterial&&h(_,u,y)):u.isMeshMatcapMaterial?(s(_,u),x(_,u)):u.isMeshDepthMaterial?s(_,u):u.isMeshDistanceMaterial?(s(_,u),T(_,u)):u.isMeshNormalMaterial?s(_,u):u.isLineBasicMaterial?(r(_,u),u.isLineDashedMaterial&&o(_,u)):u.isPointsMaterial?l(_,u,m,S):u.isSpriteMaterial?c(_,u):u.isShadowMaterial?(_.color.value.copy(u.color),_.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(_,u){_.opacity.value=u.opacity,u.color&&_.diffuse.value.copy(u.color),u.emissive&&_.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(_.map.value=u.map,n(u.map,_.mapTransform)),u.alphaMap&&(_.alphaMap.value=u.alphaMap,n(u.alphaMap,_.alphaMapTransform)),u.bumpMap&&(_.bumpMap.value=u.bumpMap,n(u.bumpMap,_.bumpMapTransform),_.bumpScale.value=u.bumpScale,u.side===xn&&(_.bumpScale.value*=-1)),u.normalMap&&(_.normalMap.value=u.normalMap,n(u.normalMap,_.normalMapTransform),_.normalScale.value.copy(u.normalScale),u.side===xn&&_.normalScale.value.negate()),u.displacementMap&&(_.displacementMap.value=u.displacementMap,n(u.displacementMap,_.displacementMapTransform),_.displacementScale.value=u.displacementScale,_.displacementBias.value=u.displacementBias),u.emissiveMap&&(_.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,_.emissiveMapTransform)),u.specularMap&&(_.specularMap.value=u.specularMap,n(u.specularMap,_.specularMapTransform)),u.alphaTest>0&&(_.alphaTest.value=u.alphaTest);const m=e.get(u),S=m.envMap,y=m.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(yw.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Vx),_.reflectivity.value=u.reflectivity,_.ior.value=u.ior,_.refractionRatio.value=u.refractionRatio),u.lightMap&&(_.lightMap.value=u.lightMap,_.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,_.lightMapTransform)),u.aoMap&&(_.aoMap.value=u.aoMap,_.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,_.aoMapTransform))}function r(_,u){_.diffuse.value.copy(u.color),_.opacity.value=u.opacity,u.map&&(_.map.value=u.map,n(u.map,_.mapTransform))}function o(_,u){_.dashSize.value=u.dashSize,_.totalSize.value=u.dashSize+u.gapSize,_.scale.value=u.scale}function l(_,u,m,S){_.diffuse.value.copy(u.color),_.opacity.value=u.opacity,_.size.value=u.size*m,_.scale.value=S*.5,u.map&&(_.map.value=u.map,n(u.map,_.uvTransform)),u.alphaMap&&(_.alphaMap.value=u.alphaMap,n(u.alphaMap,_.alphaMapTransform)),u.alphaTest>0&&(_.alphaTest.value=u.alphaTest)}function c(_,u){_.diffuse.value.copy(u.color),_.opacity.value=u.opacity,_.rotation.value=u.rotation,u.map&&(_.map.value=u.map,n(u.map,_.mapTransform)),u.alphaMap&&(_.alphaMap.value=u.alphaMap,n(u.alphaMap,_.alphaMapTransform)),u.alphaTest>0&&(_.alphaTest.value=u.alphaTest)}function d(_,u){_.specular.value.copy(u.specular),_.shininess.value=Math.max(u.shininess,1e-4)}function p(_,u){u.gradientMap&&(_.gradientMap.value=u.gradientMap)}function f(_,u){_.metalness.value=u.metalness,u.metalnessMap&&(_.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,_.metalnessMapTransform)),_.roughness.value=u.roughness,u.roughnessMap&&(_.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,_.roughnessMapTransform)),u.envMap&&(_.envMapIntensity.value=u.envMapIntensity)}function h(_,u,m){_.ior.value=u.ior,u.diffuseRoughness>0&&(_.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),u.sheen>0&&(_.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),_.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(_.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,_.sheenColorMapTransform)),u.sheenRoughnessMap&&(_.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,_.sheenRoughnessMapTransform))),u.clearcoat>0&&(_.clearcoat.value=u.clearcoat,_.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(_.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,_.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(_.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===xn&&_.clearcoatNormalScale.value.negate())),u.dispersion>0&&(_.dispersion.value=u.dispersion),u.retroreflectivity>0&&(_.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(_.iridescence.value=u.iridescence,_.iridescenceIOR.value=u.iridescenceIOR,_.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(_.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,_.iridescenceMapTransform)),u.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),u.transmission>0&&(_.transmission.value=u.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(_.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,_.transmissionMapTransform)),_.thickness.value=u.thickness,u.thicknessMap&&(_.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=u.attenuationDistance,_.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(_.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(_.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=u.specularIntensity,_.specularColor.value.copy(u.specularColor),u.specularColorMap&&(_.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,_.specularColorMapTransform)),u.specularIntensityMap&&(_.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,u){u.matcap&&(_.matcap.value=u.matcap)}function T(_,u){const m=e.get(u).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function bw(t,e,n,i){let a={},s={};function r(m,S){const y=S.program;i.uniformBlockBinding(m,y,a[m.id])}function o(m,S){let y=a[m.id];y===void 0&&(x(m),y=l(m),a[m.id]=y,m.addEventListener("dispose",_));const A=S.program;i.updateUBOMapping(m,A);const R=e.render.frame;s[m.id]!==R&&(c(m),s[m.id]=R)}function l(m){const S=t.createBuffer(),y=m.__size,A=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,y,A),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function c(m){const S=a[m.id],y=m.uniforms,A=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let R=0,g=y.length;R<g;R++){const E=y[R];if(Array.isArray(E))for(let F=0,C=E.length;F<C;F++)d(E[F],R,F,A);else d(E,R,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(m,S,y,A){if(f(m,S,y,A)===!0){const R=m.__offset,g=m.value;if(Array.isArray(g)){let E=0;for(let F=0;F<g.length;F++){const C=g[F],P=T(C,!0);p(C,m.__data,E),E+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,m.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,R,m.__data)}}function p(m,S,y){typeof m=="number"||typeof m=="boolean"?S[y]=m:m.isMatrix3?(S[y]=m.elements[0],S[y+1]=m.elements[1],S[y+2]=m.elements[2],S[y+3]=0,S[y+4]=m.elements[3],S[y+5]=m.elements[4],S[y+6]=m.elements[5],S[y+7]=0,S[y+8]=m.elements[6],S[y+9]=m.elements[7],S[y+10]=m.elements[8],S[y+11]=0):ArrayBuffer.isView(m)?S.set(m.subarray(0,S.length-y),y):m.toArray(S,y)}function f(m,S,y,A){const R=m.value,g=S+"_"+y;if(Array.isArray(R)){A[g]===void 0&&(A[g]=[]);const E=A[g];let F=!1;for(let C=0;C<R.length;C++)h(R[C],E,C)===!0&&(F=!0);return F}return h(R,A,g)}function h(m,S,y){if(S[y]===void 0)return typeof m=="number"||typeof m=="boolean"?S[y]=m:ArrayBuffer.isView(m)?S[y]=m.slice():S[y]=m.clone(),!0;{const A=S[y];if(typeof m=="number"||typeof m=="boolean"){if(A!==m)return S[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(A.equals(m)===!1)return A.copy(m),!0}}return!1}function x(m){const S=m.uniforms;let y=0;const A=16;for(let g=0,E=S.length;g<E;g++){const F=Array.isArray(S[g])?S[g]:[S[g]];for(let C=0,P=F.length;C<P;C++){const V=F[C],Y=Array.isArray(V.value)?V.value:[V.value],N=Array.isArray(S[g])||Array.isArray(V.value);let k=y;for(let I=0,j=Y.length;I<j;I++){const G=Y[I],K=T(G,N),ne=y%A,xe=ne%K.boundary,De=ne+xe;y+=xe,De!==0&&A-De<K.storage&&(y+=A-De),I===0&&(k=y),y+=K.storage}const L=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new L((y-k)/Float32Array.BYTES_PER_ELEMENT),V.__offset=k}}const R=y%A;return R>0&&(y+=A-R),m.__size=y,m.__cache={},this}function T(m,S){const y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",m),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(m){const S=m.target;S.removeEventListener("dispose",_),t.deleteBuffer(a[S.id]),delete a[S.id],delete s[S.id]}function u(){for(const m in a)t.deleteBuffer(a[m]);a={},s={}}return{bind:r,update:o,dispose:u}}const Ew=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ci=null;function Tw(){return ci===null&&(ci=new dT(Ew,16,16,hs,Mi),ci.name="DFG_LUT",ci.minFilter=vn,ci.magFilter=vn,ci.wrapS=Vi,ci.wrapT=Vi,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}class Aw{constructor(e={}){const{canvas:n=BE(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:h=wn}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;const T=h,_=new Set([dp,fp,up]),u=new Set([wn,yi,Fo,Sr,lp,cp]),m=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let A=null,R=null;const g=[],E=[];let F=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,V=null,Y=null,N=null,k=null;this._outputColorSpace=An;let L=0,I=0,j=null,G=-1,K=null;const ne=new bt,xe=new bt;let De=null;const Z=new Qe(0);let he=0,ye=n.width,Re=n.height,_e=1,Oe=null,wt=null;const Ce=new bt(0,0,ye,Re),it=new bt(0,0,ye,Re);let lt=!1;const ke=new Ho,Zt=new gp;let Pt=!1,gn=!1;const St=new xt,oi=new X,Gt=new bt,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pn=!1;function On(){return j===null?_e:1}let O=i;function In(b,U){return n.getContext(b,U)}let gt,_t,pe,Ot,we,Ue,w,M,z,ie,ee,re,fe,Q,J,le,D,$,q,ce,se,oe,Te;try{const b={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${rp}`),n.addEventListener("webglcontextlost",Ae,!1),n.addEventListener("webglcontextrestored",Fe,!1),n.addEventListener("webglcontextcreationerror",me,!1),O===null){const U="webgl2";if(O=In(U,b),O===null)throw In(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(b){throw n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",me,!1),nt("WebGLRenderer: "+b.message),b}function Be(){gt=new CR(O),gt.init(),se=new gw(O,gt),_t=new vR(O,gt,e,se),pe=new pw(O,gt),_t.reversedDepthBuffer&&f&&pe.buffers.depth.setReversed(!0),Y=O.createFramebuffer(),N=O.createFramebuffer(),k=O.createFramebuffer(),Ot=new UR(O),we=new ew,Ue=new mw(O,gt,pe,we,_t,se,Ot),w=new wR(C),M=new PT(O),oe=new gR(O,M),z=new DR(O,M,Ot,oe),ie=new PR(O,z,M,oe,Ot),$=new LR(O,_t,Ue),J=new xR(we),ee=new $2(C,w,gt,_t,oe,J),re=new Mw(C,we),fe=new nw,Q=new lw(gt),D=new mR(C,w,pe,ie,x,l),le=new hw(C,ie,_t),Te=new bw(O,Ot,_t,pe),q=new _R(O,gt,Ot),ce=new NR(O,gt,Ot),Ot.programs=ee.programs,C.capabilities=_t,C.extensions=gt,C.properties=we,C.renderLists=fe,C.shadowMap=le,C.state=pe,C.info=Ot}T!==wn&&(F=new IR(T,n.width,n.height,o,a,s));const ae=new Sw(C,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b!==void 0&&(_e=b,this.setSize(ye,Re,!1))},this.getSize=function(b){return b.set(ye,Re)},this.setSize=function(b,U,W=!0){if(ae.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=b,Re=U,n.width=Math.floor(b*_e),n.height=Math.floor(U*_e),W===!0&&(n.style.width=b+"px",n.style.height=U+"px"),F!==null&&F.setSize(n.width,n.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(ye*_e,Re*_e).floor()},this.setDrawingBufferSize=function(b,U,W){ye=b,Re=U,_e=W,n.width=Math.floor(b*W),n.height=Math.floor(U*W),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(T===wn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ne)},this.getViewport=function(b){return b.copy(Ce)},this.setViewport=function(b,U,W,B){b.isVector4?Ce.set(b.x,b.y,b.z,b.w):Ce.set(b,U,W,B),pe.viewport(ne.copy(Ce).multiplyScalar(On()).round())},this.getScissor=function(b){return b.copy(it)},this.setScissor=function(b,U,W,B){b.isVector4?it.set(b.x,b.y,b.z,b.w):it.set(b,U,W,B),pe.scissor(xe.copy(it).multiplyScalar(On()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(b){pe.setScissorTest(lt=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){wt=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,W=!0){let B=0;if(b){let H=!1;if(j!==null){const de=j.texture.format;H=_.has(de)}if(H){const de=j.texture.type,Se=u.has(de),ue=D.getClearColor(),ve=D.getClearAlpha(),Ee=ue.r,Pe=ue.g,Ve=ue.b;Se?(m[0]=Ee,m[1]=Pe,m[2]=Ve,m[3]=ve,O.clearBufferuiv(O.COLOR,0,m)):(S[0]=Ee,S[1]=Pe,S[2]=Ve,S[3]=ve,O.clearBufferiv(O.COLOR,0,S))}else B|=O.COLOR_BUFFER_BIT}U&&(B|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&O.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Ae,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",me,!1),D.dispose(),fe.dispose(),Q.dispose(),Ue.dispose(),we.dispose(),w.dispose(),ie.dispose(),z.dispose(),oe.dispose(),Te.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ep),ae.removeEventListener("sessionend",Tp),ka.stop()};function Ae(b){b.preventDefault(),ug("WebGLRenderer: Context Lost."),P=!0}function Fe(){ug("WebGLRenderer: Context Restored."),P=!1;const b=Ot.autoReset,U=le.enabled,W=le.autoUpdate,B=le.needsUpdate,H=le.type;Be(),Ot.autoReset=b,le.enabled=U,le.autoUpdate=W,le.needsUpdate=B,le.type=H}function me(b){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){const U=b.target;U.removeEventListener("dispose",at),kt(U)}function kt(b){ea(b),we.remove(b)}function ea(b){const U=we.get(b).programs;U!==void 0&&(U.forEach(function(W){ee.releaseProgram(W)}),b.isShaderMaterial&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,W,B,H,de){U===null&&(U=Ln);const Se=H.isMesh&&H.matrixWorld.determinantAffine()<0,ue=qx(b,U,W,B,H);pe.setMaterial(B,Se);let ve=W.index,Ee=1;if(B.wireframe===!0){if(ve=z.getWireframeAttribute(W),ve===void 0)return;Ee=2}const Pe=W.drawRange,Ve=W.attributes.position;let Me=Pe.start*Ee,We=(Pe.start+Pe.count)*Ee;de!==null&&(Me=Math.max(Me,de.start*Ee),We=Math.min(We,(de.start+de.count)*Ee)),ve!==null?(Me=Math.max(Me,0),We=Math.min(We,ve.count)):Ve!=null&&(Me=Math.max(Me,0),We=Math.min(We,Ve.count));const Ct=We-Me;if(Ct<0||Ct===1/0)return;oe.setup(H,B,ue,W,ve);let ft,ct=q;if(ve!==null&&(ft=M.get(ve),ct=ce,ct.setIndex(ft)),H.isMesh)B.wireframe===!0?(pe.setLineWidth(B.wireframeLinewidth*On()),ct.setMode(O.LINES)):ct.setMode(O.TRIANGLES);else if(H.isLine){let an=B.linewidth;an===void 0&&(an=1),pe.setLineWidth(an*On()),H.isLineSegments?ct.setMode(O.LINES):H.isLineLoop?ct.setMode(O.LINE_LOOP):ct.setMode(O.LINE_STRIP)}else H.isPoints?ct.setMode(O.POINTS):H.isSprite&&ct.setMode(O.TRIANGLES);if(H.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))ct.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const an=H._multiDrawStarts,be=H._multiDrawCounts,fn=H._multiDrawCount,tt=ve?M.get(ve).bytesPerElement:1,Va=we.get(B).currentProgram.getUniforms();for(let sn=0;sn<fn;sn++)Va.setValue(O,"_gl_DrawID",sn),ct.render(an[sn]/tt,be[sn])}else if(H.isInstancedMesh)ct.renderInstances(Me,Ct,H.count);else if(W.isInstancedBufferGeometry){const an=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,be=Math.min(W.instanceCount,an);ct.renderInstances(Me,Ct,be)}else ct.render(Me,Ct)};function bp(b,U,W,B){V!==null&&b.isNodeMaterial&&V.setObject(B,b),Pt===!0&&J.setState(b,W,!1),b.transparent===!0&&b.side===hi&&b.forceSinglePass===!1?(b.side=xn,b.needsUpdate=!0,Nr(b,U,B),b.side=ds,b.needsUpdate=!0,Nr(b,U,B),b.side=hi):Nr(b,U,B)}this.compile=function(b,U,W=null){W===null&&(W=b),V!==null&&V.renderStart(b,U,W),R=Q.get(W),R.init(U),E.push(R),W.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(R.pushLight(H),H.castShadow&&R.pushShadow(H))}),b!==W&&b.traverseVisible(function(H){H.isLight&&H.layers.test(U.layers)&&(R.pushLight(H),H.castShadow&&R.pushShadow(H))}),R.setupLights(),V!==null&&V.updateLights(R.state.lightsArray),gn=this.localClippingEnabled,Pt=J.init(this.clippingPlanes,gn),Pt===!0&&J.setGlobalState(this.clippingPlanes,U),V!==null&&le.render(R.state.shadowsArray,W,U);const B=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const de=H.material;if(de)if(Array.isArray(de))for(let Se=0;Se<de.length;Se++){const ue=de[Se];bp(ue,W,U,H),B.add(ue)}else bp(de,W,U,H),B.add(de)}),R=E.pop(),V!==null&&V.renderEnd(),B},this.compileAsync=function(b,U,W=null){const B=this.compile(b,U,W);return new Promise(H=>{function de(){if(B.forEach(function(Se){const ve=we.get(Se).currentProgram;(ve===void 0||ve.isReady())&&B.delete(Se)}),B.size===0){H(b);return}setTimeout(de,10)}gt.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let gu=null;function Wx(b){gu&&gu(b)}function Ep(){ka.stop()}function Tp(){ka.start()}const ka=new Lx;ka.setAnimationLoop(Wx),typeof self<"u"&&ka.setContext(self),this.setAnimationLoop=function(b){gu=b,ae.setAnimationLoop(b),b===null?ka.stop():ka.start()},ae.addEventListener("sessionstart",Ep),ae.addEventListener("sessionend",Tp),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;V!==null&&V.renderStart(b,U);const W=ae.enabled===!0&&ae.isPresenting===!0,B=F!==null&&(j===null||W)&&F.begin(C,j);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(U),U=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,U,j),R=Q.get(b,E.length),R.init(U),R.state.textureUnits=Ue.getTextureUnits(),E.push(R),St.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Zt.setFromArrayCamera(U):ke.setFromProjectionMatrix(St,ai,U.reversedDepth),gn=this.localClippingEnabled,Pt=J.init(this.clippingPlanes,gn),A=fe.get(b,g.length),A.init(),g.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Se=C.xr.getDepthSensingMesh();Se!==null&&_u(Se,U,-1/0,C.sortObjects)}_u(b,U,0,C.sortObjects),A.finish(),V!==null&&V.updateLights(R.state.lightsArray),C.sortObjects===!0&&A.sort(Oe,wt),Pn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Pn&&D.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&J.beginShadows();const H=R.state.shadowsArray;if(le.render(H,b,U),Pt===!0&&J.endShadows(),(B&&F.hasRenderPass())===!1){const Se=A.opaque,ue=A.transmissive;if(R.setupLights(),U.isArrayCamera){const ve=U.cameras;if(ue.length>0)for(let Ee=0,Pe=ve.length;Ee<Pe;Ee++){const Ve=ve[Ee];Rp(Se,ue,b,Ve)}Pn&&D.render(b);for(let Ee=0,Pe=ve.length;Ee<Pe;Ee++){const Ve=ve[Ee];Ap(A,b,Ve,Ve.viewport)}}else ue.length>0&&Rp(Se,ue,b,U),Pn&&D.render(b),Ap(A,b,U)}j!==null&&I===0&&(Ue.updateMultisampleRenderTarget(j),Ue.updateRenderTargetMipmap(j)),B&&F.end(C),b.isScene===!0&&b.onAfterRender(C,b,U),oe.resetDefaultState(),G=-1,K=null,E.pop(),E.length>0?(R=E[E.length-1],Ue.setTextureUnits(R.state.textureUnits),Pt===!0&&J.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,V!==null&&V.renderEnd()};function _u(b,U,W,B){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)R.pushLight(b),b.castShadow&&R.pushShadow(b);else if(b.isSprite){const Se=U.isArrayCamera?Zt:ke;if(!b.frustumCulled||b.intersectsFrustum(Se)){B&&Gt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(St);const ue=ie.update(b),ve=b.material;ve.visible&&A.push(b,ue,ve,W,Gt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){const Se=U.isArrayCamera?Zt:ke;if(!b.frustumCulled||b.intersectsFrustum(Se)){const ue=ie.update(b),ve=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Gt.copy(b.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Gt.copy(ue.boundingSphere.center)),Gt.applyMatrix4(b.matrixWorld).applyMatrix4(St)),Array.isArray(ve)){const Ee=ue.groups;for(let Pe=0,Ve=Ee.length;Pe<Ve;Pe++){const Me=Ee[Pe],We=ve[Me.materialIndex];We&&We.visible&&A.push(b,ue,We,W,Gt.z,Me,U)}}else ve.visible&&A.push(b,ue,ve,W,Gt.z,null,U)}}}const de=b.children;for(let Se=0,ue=de.length;Se<ue;Se++)_u(de[Se],U,W,B)}function Ap(b,U,W,B){const{opaque:H,transmissive:de,transparent:Se}=b;R.setupLightsView(W),Pt===!0&&J.setGlobalState(C.clippingPlanes,W),B&&pe.viewport(ne.copy(B)),H.length>0&&sl(H,U,W),de.length>0&&sl(de,U,W),Se.length>0&&sl(Se,U,W),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Rp(b,U,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[B.id]===void 0){const Me=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[B.id]=new xi(1,1,{generateMipmaps:!0,type:Me?Mi:wn,minFilter:ya,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}const de=R.state.transmissionRenderTarget[B.id],Se=B.viewport||ne;de.setSize(Se.z*C.transmissionResolutionScale,Se.w*C.transmissionResolutionScale);const ue=C.getRenderTarget(),ve=C.getActiveCubeFace(),Ee=C.getActiveMipmapLevel();C.setRenderTarget(de),C.getClearColor(Z),he=C.getClearAlpha(),he<1&&C.setClearColor(16777215,.5),C.clear(),Pn&&D.render(W);const Pe=C.toneMapping;C.toneMapping=Xi;const Ve=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),R.setupLightsView(B),Pt===!0&&J.setGlobalState(C.clippingPlanes,B),sl(b,W,B),Ue.updateMultisampleRenderTarget(de),Ue.updateRenderTargetMipmap(de),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let We=0,Ct=U.length;We<Ct;We++){const ft=U[We],{object:ct,geometry:an,material:be,group:fn}=ft;if(be.side===hi&&ct.layers.test(B.layers)){const tt=be.side;be.side=xn,be.needsUpdate=!0,wp(ct,W,B,an,be,fn),be.side=tt,be.needsUpdate=!0,Me=!0}}Me===!0&&(Ue.updateMultisampleRenderTarget(de),Ue.updateRenderTargetMipmap(de))}C.setRenderTarget(ue,ve,Ee),C.setClearColor(Z,he),Ve!==void 0&&(B.viewport=Ve),C.toneMapping=Pe}function sl(b,U,W){const B=U.isScene===!0?U.overrideMaterial:null;for(let H=0,de=b.length;H<de;H++){const Se=b[H],{object:ue,geometry:ve,group:Ee}=Se;let Pe=Se.material;Pe.allowOverride===!0&&B!==null&&(Pe=B),ue.layers.test(W.layers)&&wp(ue,U,W,ve,Pe,Ee)}}function wp(b,U,W,B,H,de){V!==null&&H.isNodeMaterial&&V.setObject(b,H),b.onBeforeRender(C,U,W,B,H,de),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(C,U,W,B,b,de),H.transparent===!0&&H.side===hi&&H.forceSinglePass===!1?(H.side=xn,H.needsUpdate=!0,C.renderBufferDirect(W,U,B,H,b,de),H.side=ds,H.needsUpdate=!0,C.renderBufferDirect(W,U,B,H,b,de),H.side=hi):C.renderBufferDirect(W,U,B,H,b,de),b.onAfterRender(C,U,W,B,H,de)}function Cp(b){let U=0;for(const W of b)W.texture!==null&&U++;return U}function Nr(b,U,W){U.isScene!==!0&&(U=Ln);const B=we.get(b),H=R.state.lights,de=R.state.shadowsArray,Se=H.state.version,ue=ee.getParameters(b,H.state,de,U,W,R.state.lightProbeGridArray),ve=ee.getProgramCacheKey(ue);let Ee=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,B.fog=U.fog;const Pe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=w.get(b.envMap||B.environment,Pe),B.envMapRotation=B.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ee===void 0&&(b.addEventListener("dispose",at),Ee=new Map,B.programs=Ee,B.programVariants=new Map);let Ve=Ee.get(ve);if(Ve!==void 0){if(B.currentProgram===Ve&&B.lightsStateVersion===Se)return Np(b,ue),Ve}else ue.uniforms=ee.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,W,ue),b.onBeforeCompile(ue,C),Ve=ee.acquireProgram(ue,ve),Ee.set(ve,Ve),B.uniforms=ue.uniforms;const Me=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Me.clippingPlanes=J.uniform),Np(b,ue),B.needsLights=Yx(b),B.lightsStateVersion=Se,B.needsLights&&(Me.ambientLightColor.value=H.state.ambient,Me.lightProbe.value=H.state.probe,Me.sunLights.value=H.state.sun,Me.sunLightShadows.value=H.state.sunShadow,Me.directionalLights.value=H.state.directional,Me.directionalLightShadows.value=H.state.directionalShadow,Me.spotLights.value=H.state.spot,Me.spotLightShadows.value=H.state.spotShadow,Me.rectAreaLights.value=H.state.rectArea,Me.ltc_1.value=H.state.rectAreaLTC1,Me.ltc_2.value=H.state.rectAreaLTC2,Me.pointLights.value=H.state.point,Me.pointLightShadows.value=H.state.pointShadow,Me.hemisphereLights.value=H.state.hemi,Me.sunShadowMatrix.value=H.state.sunShadowMatrix,Me.sunShadowCascade.value=H.state.sunShadowCascade,Me.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Me.spotLightMatrix.value=H.state.spotLightMatrix,Me.spotLightMap.value=H.state.spotLightMap,Me.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=Cp(R.state.lightProbeGridArray),B.currentProgram=Ve,B.uniformsList=null,Ve}function Xx(b,U,W,B,H){const de=we.get(b),Se=de.currentProgram.id+","+B+","+H;let ue=de.programVariants.get(Se);return ue===void 0?(ue=Nr(b,U,W),de.programVariants.set(Se,ue)):(de.currentProgram=ue,de.uniformsList=null,de.outputColorSpace=B,de.toneMapping=H),ue}function Dp(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=fc.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Np(b,U){const W=we.get(b);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function qx(b,U,W,B,H){U.isScene!==!0&&(U=Ln),Ue.resetTextureUnits();const de=U.fog,Se=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?U.environment:null,ue=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:qe.workingColorSpace,ve=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ee=w.get(B.envMap||Se,ve),Pe=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ve=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Me=!!W.morphAttributes.position,We=!!W.morphAttributes.normal,Ct=!!W.morphAttributes.color;let ft=Xi;B.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=C.toneMapping);const ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,an=ct!==void 0?ct.length:0,be=we.get(B),fn=R.state.lights;if(Pt===!0&&(gn===!0||b!==K)){const yt=b===K&&B.id===G;J.setState(B,b,yt)}let tt=!1,Va=!1;B.version===be.__version?be.needsLights&&be.lightsStateVersion!==fn.state.version||H.isBatchedMesh&&be.batching===!1||!H.isBatchedMesh&&be.batching===!0||H.isBatchedMesh&&be.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&be.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&be.instancing===!1||!H.isInstancedMesh&&be.instancing===!0||H.isSkinnedMesh&&be.skinning===!1||!H.isSkinnedMesh&&be.skinning===!0||H.isInstancedMesh&&be.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&be.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&be.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&be.instancingMorph===!1&&H.morphTexture!==null||be.envMap!==Ee||B.fog===!0&&be.fog!==de||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==J.numPlanes||be.numIntersection!==J.numIntersection)||be.vertexAlphas!==Pe||be.vertexTangents!==Ve||be.morphTargets!==Me||be.morphNormals!==We||be.morphColors!==Ct||be.morphTargetsCount!==an||be.numLightProbeGrids!==Cp(R.state.lightProbeGridArray)?tt=!0:(be.outputColorSpace!==ue||be.toneMapping!==ft)&&(Va=!0):(tt=!0,be.__version=B.version);let sn=be.currentProgram;(tt===!0||Va===!0)&&(sn=Va===!0?Xx(B,U,H,ue,ft):Nr(B,U,H),V&&B.isNodeMaterial&&V.onUpdateProgram(B,sn,be));let rl=!1,ta=!1,Wa=!1;const Ke=sn.getUniforms(),Kt=be.uniforms;if(pe.useProgram(sn.program)&&(rl=!0,ta=!0,Wa=!0),B.id!==G&&(G=B.id,ta=!0),rl||K!==b){pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ke.setValue(O,"projectionMatrix",b.projectionMatrix),Ke.setValue(O,"viewMatrix",b.matrixWorldInverse);const Vt=Ke.map.cameraPosition;Vt!==void 0&&Vt.setValue(O,oi.setFromMatrixPosition(b.matrixWorld)),_t.logarithmicDepthBuffer&&Ke.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ke.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,ta=!0,Wa=!0)}if(be.needsLights&&(fn.state.sunShadowMap.length>0&&Ke.setValue(O,"sunShadowMap",fn.state.sunShadowMap,Ue),fn.state.directionalShadowMap.length>0&&Ke.setValue(O,"directionalShadowMap",fn.state.directionalShadowMap,Ue),fn.state.spotShadowMap.length>0&&Ke.setValue(O,"spotShadowMap",fn.state.spotShadowMap,Ue),fn.state.pointShadowMap.length>0&&Ke.setValue(O,"pointShadowMap",fn.state.pointShadowMap,Ue)),H.isSkinnedMesh){Ke.setOptional(O,H,"bindMatrix"),Ke.setOptional(O,H,"bindMatrixInverse");const yt=H.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),Ke.setValue(O,"boneTexture",yt.boneTexture,Ue))}H.isBatchedMesh&&(Ke.setOptional(O,H,"batchingTexture"),Ke.setValue(O,"batchingTexture",H._matricesTexture,Ue),Ke.setOptional(O,H,"batchingIdTexture"),Ke.setValue(O,"batchingIdTexture",H._indirectTexture,Ue),Ke.setOptional(O,H,"batchingColorTexture"),H._colorsTexture!==null&&Ke.setValue(O,"batchingColorTexture",H._colorsTexture,Ue));const Qn=W.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&$.update(H,W,sn),(ta||be.receiveShadow!==H.receiveShadow)&&(be.receiveShadow=H.receiveShadow,Ke.setValue(O,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&U.environment!==null&&(Kt.envMapIntensity.value=U.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=Tw()),ta){if(Ke.setValue(O,"toneMappingExposure",C.toneMappingExposure),be.needsLights&&jx(Kt,Wa),de&&B.fog===!0&&re.refreshFogUniforms(Kt,de),re.refreshMaterialUniforms(Kt,B,_e,Re,R.state.transmissionRenderTarget[b.id]),be.needsLights&&be.numLightProbeGrids>0){const yt=y;let Vt=0;for(const Ti of R.state.lightProbeGridArray)Ti.texture!==null&&(yt.textures[Vt]=Ti.texture,yt.min[Vt]=Ti.boundingBox.min,yt.max[Vt]=Ti.boundingBox.max,yt.resolution[Vt]=Ti.resolution,Vt++);for(const Ti in yt)yt[Ti].length=Vt;Kt.probesSH.value=yt.textures,Kt.probesMin.value=yt.min,Kt.probesMax.value=yt.max,Kt.probesResolution.value=yt.resolution}fc.upload(O,Dp(be),Kt,Ue)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(fc.upload(O,Dp(be),Kt,Ue),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ke.setValue(O,"center",H.center),Ke.setValue(O,"modelViewMatrix",H.modelViewMatrix),Ke.setValue(O,"normalMatrix",H.normalMatrix),Ke.setValue(O,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){const yt=B.uniformsGroups;for(let Vt=0,Ti=yt.length;Vt<Ti;Vt++){const Lp=yt[Vt];Te.update(Lp,sn),Te.bind(Lp,sn)}}return sn}function jx(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Yx(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(b,U,W){const B=we.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),we.get(b.texture).__webglTexture=U,we.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){const W=we.get(b);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,W=0){j=b,L=U,I=W;let B=null,H=!1,de=!1;if(b){const ue=we.get(b);if(ue.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(O.FRAMEBUFFER,ue.__webglFramebuffer),ne.copy(b.viewport),xe.copy(b.scissor),De=b.scissorTest,pe.viewport(ne),pe.scissor(xe),pe.setScissorTest(De),G=-1;return}else if(ue.__webglFramebuffer===void 0)Ue.setupRenderTarget(b);else if(ue.__hasExternalTextures)Ue.rebindTextures(b,we.get(b.texture).__webglTexture,we.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Pe=b.depthTexture;if(ue.__boundDepthTexture!==Pe){if(Pe!==null&&we.has(Pe)&&(b.width!==Pe.image.width||b.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(b)}}const ve=b.texture;(ve.isData3DTexture||ve.isDataArrayTexture||ve.isCompressedArrayTexture)&&(de=!0);const Ee=we.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ee[U])?B=Ee[U][W]:B=Ee[U],H=!0):b.samples>0&&Ue.useMultisampledRTT(b)===!1?B=we.get(b).__webglMultisampledFramebuffer:Array.isArray(Ee)?B=Ee[W]:B=Ee,ne.copy(b.viewport),xe.copy(b.scissor),De=b.scissorTest}else ne.copy(Ce).multiplyScalar(_e).floor(),xe.copy(it).multiplyScalar(_e).floor(),De=lt;if(W!==0&&(B=Y),pe.bindFramebuffer(O.FRAMEBUFFER,B)&&pe.drawBuffers(b,B),pe.viewport(ne),pe.scissor(xe),pe.setScissorTest(De),H){const ue=we.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,W)}else if(de){const ue=U;for(let ve=0;ve<b.textures.length;ve++){const Ee=we.get(b.textures[ve]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ve,Ee.__webglTexture,W,ue)}}else if(b!==null&&W!==0){const ue=we.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,W)}G=-1};function Up(b){const U=we.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=_t.textureFormatReadable(b.format),U.__typeReadable=_t.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,W,B,H,de,Se,ue=0){if(!(b&&b.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=we.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve){pe.bindFramebuffer(O.FRAMEBUFFER,ve);try{const Ee=b.textures[ue],Pe=Ee.format,Ve=Ee.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);const Me=Up(Ee);if(Me.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Me.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-B&&W>=0&&W<=b.height-H&&O.readPixels(U,W,B,H,se.convert(Pe),se.convert(Ve),de)}finally{const Ee=j!==null?we.get(j).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(b,U,W,B,H,de,Se,ue=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=we.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(ve=ve[Se],Array.isArray(ve)&&(ve=ve[0])),ve)if(U>=0&&U<=b.width-B&&W>=0&&W<=b.height-H){pe.bindFramebuffer(O.FRAMEBUFFER,ve);const Ee=b.textures[ue],Pe=Ee.format,Ve=Ee.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);const Me=Up(Ee);if(Me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const We=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.bufferData(O.PIXEL_PACK_BUFFER,de.byteLength,O.STREAM_READ),O.readPixels(U,W,B,H,se.convert(Pe),se.convert(Ve),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const Ct=j!==null?we.get(j).__webglFramebuffer:null;pe.bindFramebuffer(O.FRAMEBUFFER,Ct);const ft=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await zE(O,ft,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,We),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,de),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(We),O.deleteSync(ft),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,W=0){const B=Math.pow(2,-W),H=Math.floor(b.image.width*B),de=Math.floor(b.image.height*B),Se=U!==null?U.x:0,ue=U!==null?U.y:0;Ue.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,Se,ue,H,de),pe.unbindTexture()},this.copyTextureToTexture=function(b,U,W=null,B=null,H=0,de=0){let Se,ue,ve,Ee,Pe,Ve,Me,We,Ct;const ft=b.isCompressedTexture?b.mipmaps[de]:b.image;if(W!==null)Se=W.max.x-W.min.x,ue=W.max.y-W.min.y,ve=W.isBox3?W.max.z-W.min.z:1,Ee=W.min.x,Pe=W.min.y,Ve=W.isBox3?W.min.z:0;else{const Ke=Math.pow(2,-H);Se=Math.floor(ft.width*Ke),ue=Math.floor(ft.height*Ke),b.isDataArrayTexture?ve=ft.depth:b.isData3DTexture?ve=Math.floor(ft.depth*Ke):ve=1,Ee=0,Pe=0,Ve=0}B!==null?(Me=B.x,We=B.y,Ct=B.z):(Me=0,We=0,Ct=0);const ct=se.convert(U.format),an=se.convert(U.type);let be;U.isData3DTexture?(Ue.setTexture3D(U,0),be=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ue.setTexture2DArray(U,0),be=O.TEXTURE_2D_ARRAY):(Ue.setTexture2D(U,0),be=O.TEXTURE_2D),pe.activeTexture(O.TEXTURE0),pe.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),pe.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),pe.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);const fn=pe.getParameter(O.UNPACK_ROW_LENGTH),tt=pe.getParameter(O.UNPACK_IMAGE_HEIGHT),Va=pe.getParameter(O.UNPACK_SKIP_PIXELS),sn=pe.getParameter(O.UNPACK_SKIP_ROWS),rl=pe.getParameter(O.UNPACK_SKIP_IMAGES);pe.pixelStorei(O.UNPACK_ROW_LENGTH,ft.width),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft.height),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Ee),pe.pixelStorei(O.UNPACK_SKIP_ROWS,Pe),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,Ve);const ta=b.isDataArrayTexture||b.isData3DTexture,Wa=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){const Ke=we.get(b),Kt=we.get(U),Qn=we.get(Ke.__renderTarget),yt=we.get(Kt.__renderTarget);pe.bindFramebuffer(O.READ_FRAMEBUFFER,Qn.__webglFramebuffer),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Vt=0;Vt<ve;Vt++)ta&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.get(b).__webglTexture,H,Ve+Vt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.get(U).__webglTexture,de,Ct+Vt)),O.blitFramebuffer(Ee,Pe,Ee+Se,Pe+ue,Me,We,Me+Se,We+ue,O.DEPTH_BUFFER_BIT,O.NEAREST);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||we.has(b)){const Ke=we.get(b),Kt=we.get(U);pe.bindFramebuffer(O.READ_FRAMEBUFFER,N),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,k);for(let Qn=0;Qn<ve;Qn++)ta?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.__webglTexture,H,Ve+Qn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ke.__webglTexture,H),Wa?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Kt.__webglTexture,de,Ct+Qn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Kt.__webglTexture,de),H!==0?O.blitFramebuffer(Ee,Pe,Ee+Se,Pe+ue,Me,We,Me+Se,We+ue,O.COLOR_BUFFER_BIT,O.NEAREST):Wa?O.copyTexSubImage3D(be,de,Me,We,Ct+Qn,Ee,Pe,Se,ue):O.copyTexSubImage2D(be,de,Me,We,Ee,Pe,Se,ue);pe.bindFramebuffer(O.READ_FRAMEBUFFER,null),pe.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Wa?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(be,de,Me,We,Ct,Se,ue,ve,ct,an,ft.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(be,de,Me,We,Ct,Se,ue,ve,ct,ft.data):O.texSubImage3D(be,de,Me,We,Ct,Se,ue,ve,ct,an,ft):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,de,Me,We,Se,ue,ct,an,ft.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,de,Me,We,ft.width,ft.height,ct,ft.data):O.texSubImage2D(O.TEXTURE_2D,de,Me,We,Se,ue,ct,an,ft);pe.pixelStorei(O.UNPACK_ROW_LENGTH,fn),pe.pixelStorei(O.UNPACK_IMAGE_HEIGHT,tt),pe.pixelStorei(O.UNPACK_SKIP_PIXELS,Va),pe.pixelStorei(O.UNPACK_SKIP_ROWS,sn),pe.pixelStorei(O.UNPACK_SKIP_IMAGES,rl),de===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(be),pe.unbindTexture()},this.initRenderTarget=function(b){we.get(b).__webglFramebuffer===void 0&&Ue.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ue.setTextureCube(b,0):b.isData3DTexture?Ue.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ue.setTexture2DArray(b,0):Ue.setTexture2D(b,0),pe.unbindTexture()},this.resetState=function(){L=0,I=0,j=null,pe.reset(),oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),n.unpackColorSpace=qe._getUnpackColorSpace()}}function Rw(){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,30);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.55)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64);const i=new mT(t);return i.needsUpdate=!0,i}function Cf(t,e,n,i,a){const s=new Float32Array(t*3);for(let l=0;l<t;l++)s[l*3]=(Math.random()-.5)*e,s[l*3+1]=(Math.random()-.5)*e,s[l*3+2]=(Math.random()-.5)*e;const r=new $i;r.setAttribute("position",new Ua(s,3));const o=new Ax({color:i,size:n,map:a,transparent:!0,opacity:.95,depthWrite:!1,alphaTest:.02,sizeAttenuation:!0});return new pT(r,o)}function ww({hero:t=!1,dim:e=!1}){const n=et.useRef(null),{mode:i}=Kv();return et.useEffect(()=>{const a=n.current;if(!a)return;const s=matchMedia("(prefers-reduced-motion: reduce)").matches,r=i!=="light",o=new aT;o.fog=new mp(r?461588:15265528,r?.035:.028);const l=new Wn(60,1,.1,80);l.position.set(0,0,8);const c=new Aw({antialias:!0,alpha:!0});c.setPixelRatio(Math.min(devicePixelRatio||1,2)),c.setClearColor(r?461588:15265528,1),c.domElement.style.width="100%",c.domElement.style.height="100%",c.domElement.style.display="block",a.appendChild(c.domElement);const d=r?14149375:8361912,p=Rw(),f=Cf(900,50,.09,d,p),h=Cf(400,32,.13,3110120,p),x=Cf(120,18,.18,r?6988528:3110120,p);o.add(f,h,x);const T=new CT(3110120,r?2.4:1.4,24);T.position.set(2,1.5,6),o.add(T),o.add(new NT(16777215,r?.25:.7));const _=new AT,u=new eo;o.add(u);let m,S=0;const y=()=>{const L=(a.clientWidth||innerWidth)<900;S=t?L?-1.6:.15:0,u.position.set(t?L?1.6:3.15:0,S,0),m&&m.scale.setScalar(t?L?.34:.78:1),m&&(m.visible=!(t&&L))};t&&_.load("/mhrima/ura-logo.png?v=3",k=>{k.colorSpace=An,k.premultiplyAlpha=!1,k.needsUpdate=!0;const L=new Tx({map:k,transparent:!0,alphaTest:.35,depthWrite:!1,depthTest:!1,fog:!1,side:hi}),I=new il(3.4,3.4);m=new Ba(I,L),u.add(m),y()});const A={x:0,y:0,tx:0,ty:0};let R=0,g=0,E=0,F=performance.now();const C=()=>{const k=a.clientWidth||innerWidth,L=a.clientHeight||innerHeight;l.aspect=k/L,l.updateProjectionMatrix(),c.setSize(k,L),y()};C();const P=k=>{A.tx=(k.clientX/innerWidth-.5)*2,A.ty=(k.clientY/innerHeight-.5)*2},V=()=>{R=Math.min(2.2,R+1)},Y=()=>{R=Math.min(1.6,R+.15)};addEventListener("pointermove",P,{passive:!0}),addEventListener("pointerdown",V),addEventListener("scroll",Y,{passive:!0}),addEventListener("resize",C);const N=k=>{const L=Math.min(.05,(k-F)/1e3);F=k,A.x+=(A.tx-A.x)*Math.min(1,L*4),A.y+=(A.ty-A.y)*Math.min(1,L*4),R*=Math.pow(.08,L),s||(g+=(.35+R*2.4)*L),l.position.x=A.x*.55,l.position.y=-A.y*.35,l.lookAt(A.x*.2,-A.y*.1,0),f.rotation.z=g*.01,h.position.z=g*.8%8-4,x.position.z=g*1.4%6-3,u.rotation.y=A.x*.35,u.rotation.x=A.y*.2,s||(u.position.y=S+Math.sin(k/900)*.08),c.render(o,l),E=requestAnimationFrame(N)};return s?c.render(o,l):E=requestAnimationFrame(N),()=>{cancelAnimationFrame(E),removeEventListener("pointermove",P),removeEventListener("pointerdown",V),removeEventListener("scroll",Y),removeEventListener("resize",C),c.dispose(),a.removeChild(c.domElement)}},[i,t]),v.jsx("div",{ref:n,className:"space-canvas",style:{opacity:e?.28:1},"aria-hidden":"true"})}const Cw=[{to:"/",n:"0",label:"you",match:t=>t==="/"},{to:"/ura",n:"−1",label:"ura",match:t=>t==="/ura"||t==="/ura/packages"},{to:"/ura/learn/hello",n:"−2",label:"compiler",match:t=>t.startsWith("/ura/learn")},{to:"/projects",n:"−3",label:"programs",match:t=>t.startsWith("/projects")},{to:"/contact",n:"∞",label:"contact",match:t=>t.startsWith("/contact")}];function Dw(){const{pathname:t}=Zc();return v.jsx("nav",{className:"depth-rail","aria-label":"Depth",children:Cw.map(e=>v.jsxs($t,{to:e.to,"aria-current":e.match(t)?"true":void 0,children:[v.jsx("span",{className:"n",children:e.n}),v.jsx("span",{children:e.label})]},e.n))})}function la(t,e){let n=document.head.querySelector(t);n||(n=document.createElement("meta"),document.head.appendChild(n)),Object.entries(e).forEach(([i,a])=>{n.setAttribute(i,a)})}function Nw(t,e){let n=document.head.querySelector(`link[rel="${t}"]`);n||(n=document.createElement("link"),n.setAttribute("rel",t),document.head.appendChild(n)),n.setAttribute("href",e)}function Uw(){const{pathname:t}=Zc();return et.useEffect(()=>{const e=gb(t),n=eg(t),i=eg(Ye.ogImagePath);document.title=e.title,la('meta[name="description"]',{name:"description",content:e.description}),la('meta[property="og:title"]',{property:"og:title",content:e.title}),la('meta[property="og:description"]',{property:"og:description",content:e.description}),la('meta[property="og:url"]',{property:"og:url",content:n}),la('meta[property="og:image"]',{property:"og:image",content:i}),la('meta[name="twitter:title"]',{name:"twitter:title",content:e.title}),la('meta[name="twitter:description"]',{name:"twitter:description",content:e.description}),la('meta[name="twitter:image"]',{name:"twitter:image",content:i}),Nw("canonical",n)},[t]),null}function Lw(){const{pathname:t,hash:e}=Zc();return et.useEffect(()=>{if(e){const n=decodeURIComponent(e.slice(1));requestAnimationFrame(()=>{var i;(i=document.getElementById(n))==null||i.scrollIntoView({behavior:"smooth"})});return}window.scrollTo(0,0)},[t,e]),null}function Pw(){const{pathname:t}=Zc(),e=t.startsWith("/ura/learn")||t.startsWith("/urajs"),n=t==="/"||t==="/ura";return v.jsxs("div",{className:`ds-root${e?" docs-dim":""}`,children:[v.jsx("a",{className:"skip-link",href:"#main",children:"Skip to content"}),v.jsx(Uw,{}),v.jsx(ww,{hero:n,dim:e}),v.jsx(Dw,{}),v.jsxs("div",{className:"space-shell",children:[v.jsx(nE,{}),v.jsx("main",{id:"main",style:{flex:1},children:v.jsxs($x,{children:[v.jsx(rn,{path:"/",element:v.jsx(_b,{})}),v.jsx(rn,{path:"/projects",element:v.jsx(vb,{})}),v.jsx(rn,{path:"/experience",element:v.jsx(xb,{})}),v.jsx(rn,{path:"/skills",element:v.jsx(yb,{})}),v.jsx(rn,{path:"/education",element:v.jsx(bb,{})}),v.jsx(rn,{path:"/resume",element:v.jsx(Tb,{})}),v.jsx(rn,{path:"/contact",element:v.jsx(Rb,{})}),v.jsx(rn,{path:"/ura",element:v.jsx(Ob,{})}),v.jsx(rn,{path:"/ura/learn",element:v.jsx(Bb,{})}),v.jsx(rn,{path:"/ura/learn/:slug",element:v.jsx(Gb,{})}),v.jsx(rn,{path:"/ura/packages",element:v.jsx(Vb,{})}),v.jsx(rn,{path:"/urajs",element:v.jsx($b,{})}),v.jsx(rn,{path:"/tutorials",element:v.jsx(qr,{to:"/ura",replace:!0})}),v.jsx(rn,{path:"/tutorials/ura-lang",element:v.jsx(qr,{to:"/ura/learn",replace:!0})}),v.jsx(rn,{path:"/tutorials/urajs",element:v.jsx(qr,{to:"/urajs",replace:!0})}),v.jsx(rn,{path:"*",element:v.jsx(qr,{to:"/",replace:!0})})]})}),v.jsx(iE,{})]})]})}function Ow(){return v.jsxs(Jx,{basename:"/mhrima/",children:[v.jsx(Lw,{}),v.jsx(Pw,{})]})}UM.createRoot(document.getElementById("root")).render(v.jsx(ba.StrictMode,{children:v.jsx(tE,{children:v.jsx(Ow,{})})}));
