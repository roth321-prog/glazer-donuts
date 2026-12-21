var YM=Object.defineProperty;var jM=(o,e,i)=>e in o?YM(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var F=(o,e,i)=>jM(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Qd={exports:{}},Ll={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q_;function ZM(){if(Q_)return Ll;Q_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return Ll.Fragment=e,Ll.jsx=i,Ll.jsxs=i,Ll}var J_;function KM(){return J_||(J_=1,Qd.exports=ZM()),Qd.exports}var q=KM(),Jd={exports:{}},de={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_;function QM(){if($_)return de;$_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),x=Symbol.iterator;function b(V){return V===null||typeof V!="object"?null:(V=x&&V[x]||V["@@iterator"],typeof V=="function"?V:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,S={};function N(V,dt,it){this.props=V,this.context=dt,this.refs=S,this.updater=it||E}N.prototype.isReactComponent={},N.prototype.setState=function(V,dt){if(typeof V!="object"&&typeof V!="function"&&V!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,V,dt,"setState")},N.prototype.forceUpdate=function(V){this.updater.enqueueForceUpdate(this,V,"forceUpdate")};function U(){}U.prototype=N.prototype;function T(V,dt,it){this.props=V,this.context=dt,this.refs=S,this.updater=it||E}var z=T.prototype=new U;z.constructor=T,M(z,N.prototype),z.isPureReactComponent=!0;var O=Array.isArray;function L(){}var P={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function w(V,dt,it){var ut=it.ref;return{$$typeof:o,type:V,key:dt,ref:ut!==void 0?ut:null,props:it}}function I(V,dt){return w(V.type,dt,V.props)}function j(V){return typeof V=="object"&&V!==null&&V.$$typeof===o}function st(V){var dt={"=":"=0",":":"=2"};return"$"+V.replace(/[=:]/g,function(it){return dt[it]})}var ft=/\/+/g;function Y(V,dt){return typeof V=="object"&&V!==null&&V.key!=null?st(""+V.key):dt.toString(36)}function W(V){switch(V.status){case"fulfilled":return V.value;case"rejected":throw V.reason;default:switch(typeof V.status=="string"?V.then(L,L):(V.status="pending",V.then(function(dt){V.status==="pending"&&(V.status="fulfilled",V.value=dt)},function(dt){V.status==="pending"&&(V.status="rejected",V.reason=dt)})),V.status){case"fulfilled":return V.value;case"rejected":throw V.reason}}throw V}function rt(V,dt,it,ut,bt){var zt=typeof V;(zt==="undefined"||zt==="boolean")&&(V=null);var Ct=!1;if(V===null)Ct=!0;else switch(zt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(V.$$typeof){case o:case e:Ct=!0;break;case g:return Ct=V._init,rt(Ct(V._payload),dt,it,ut,bt)}}if(Ct)return bt=bt(V),Ct=ut===""?"."+Y(V,0):ut,O(bt)?(it="",Ct!=null&&(it=Ct.replace(ft,"$&/")+"/"),rt(bt,dt,it,"",function(G){return G})):bt!=null&&(j(bt)&&(bt=I(bt,it+(bt.key==null||V&&V.key===bt.key?"":(""+bt.key).replace(ft,"$&/")+"/")+Ct)),dt.push(bt)),1;Ct=0;var Tt=ut===""?".":ut+":";if(O(V))for(var Zt=0;Zt<V.length;Zt++)ut=V[Zt],zt=Tt+Y(ut,Zt),Ct+=rt(ut,dt,it,zt,bt);else if(Zt=b(V),typeof Zt=="function")for(V=Zt.call(V),Zt=0;!(ut=V.next()).done;)ut=ut.value,zt=Tt+Y(ut,Zt++),Ct+=rt(ut,dt,it,zt,bt);else if(zt==="object"){if(typeof V.then=="function")return rt(W(V),dt,it,ut,bt);throw dt=String(V),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(V).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function K(V,dt,it){if(V==null)return V;var ut=[],bt=0;return rt(V,ut,"","",function(zt){return dt.call(it,zt,bt++)}),ut}function xt(V){if(V._status===-1){var dt=V._result,it=dt();it.then(function(ut){(V._status===0||V._status===-1)&&(V._status=1,V._result=ut,it.status===void 0&&(it.status="fulfilled",it.value=ut))},function(ut){(V._status===0||V._status===-1)&&(V._status=2,V._result=ut,it.status===void 0&&(it.status="rejected",it.reason=ut))}),V._status===-1&&(V._status=0,V._result=it)}if(V._status===1)return V._result.default;throw V._result}var St=typeof reportError=="function"?reportError:function(V){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof V=="object"&&V!==null&&typeof V.message=="string"?String(V.message):String(V),error:V});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",V);return}console.error(V)};function Nt(V){var dt=P.T,it={};it.types=dt!==null?dt.types:null,P.T=it;try{var ut=V(),bt=P.S;bt!==null&&bt(it,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(L,St)}catch(zt){St(zt)}finally{dt!==null&&it.types!==null&&(dt.types=it.types),P.T=dt}}function se(V){var dt=P.T;if(dt!==null){var it=dt.types;it===null?dt.types=[V]:it.indexOf(V)===-1&&it.push(V)}else Nt(se.bind(null,V))}var Me={map:K,forEach:function(V,dt,it){K(V,function(){dt.apply(this,arguments)},it)},count:function(V){var dt=0;return K(V,function(){dt++}),dt},toArray:function(V){return K(V,function(dt){return dt})||[]},only:function(V){if(!j(V))throw Error("React.Children.only expected to receive a single React element child.");return V}};return de.Activity=v,de.Children=Me,de.Component=N,de.Fragment=i,de.Profiler=l,de.PureComponent=T,de.StrictMode=s,de.Suspense=m,de.ViewTransition=_,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,de.__COMPILER_RUNTIME={__proto__:null,c:function(V){return P.H.useMemoCache(V)}},de.addTransitionType=se,de.cache=function(V){return function(){return V.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(V,dt,it){if(V==null)throw Error("The argument must be a React element, but you passed "+V+".");var ut=M({},V.props),bt=V.key;if(dt!=null)for(zt in dt.key!==void 0&&(bt=""+dt.key),dt)!C.call(dt,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&dt.ref===void 0||(ut[zt]=dt[zt]);var zt=arguments.length-2;if(zt===1)ut.children=it;else if(1<zt){for(var Ct=Array(zt),Tt=0;Tt<zt;Tt++)Ct[Tt]=arguments[Tt+2];ut.children=Ct}return w(V.type,bt,ut)},de.createContext=function(V){return V={$$typeof:h,_currentValue:V,_currentValue2:V,_threadCount:0,Provider:null,Consumer:null},V.Provider=V,V.Consumer={$$typeof:u,_context:V},V},de.createElement=function(V,dt,it){var ut,bt={},zt=null;if(dt!=null)for(ut in dt.key!==void 0&&(zt=""+dt.key),dt)C.call(dt,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(bt[ut]=dt[ut]);var Ct=arguments.length-2;if(Ct===1)bt.children=it;else if(1<Ct){for(var Tt=Array(Ct),Zt=0;Zt<Ct;Zt++)Tt[Zt]=arguments[Zt+2];bt.children=Tt}if(V&&V.defaultProps)for(ut in Ct=V.defaultProps,Ct)bt[ut]===void 0&&(bt[ut]=Ct[ut]);return w(V,zt,bt)},de.createRef=function(){return{current:null}},de.forwardRef=function(V){return{$$typeof:d,render:V}},de.isValidElement=j,de.lazy=function(V){return{$$typeof:g,_payload:{_status:-1,_result:V},_init:xt}},de.memo=function(V,dt){return{$$typeof:p,type:V,compare:dt===void 0?null:dt}},de.startTransition=Nt,de.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},de.use=function(V){return P.H.use(V)},de.useActionState=function(V,dt,it){return P.H.useActionState(V,dt,it)},de.useCallback=function(V,dt){return P.H.useCallback(V,dt)},de.useContext=function(V){return P.H.useContext(V)},de.useDebugValue=function(){},de.useDeferredValue=function(V,dt){return P.H.useDeferredValue(V,dt)},de.useEffect=function(V,dt){return P.H.useEffect(V,dt)},de.useEffectEvent=function(V){return P.H.useEffectEvent(V)},de.useId=function(){return P.H.useId()},de.useImperativeHandle=function(V,dt,it){return P.H.useImperativeHandle(V,dt,it)},de.useInsertionEffect=function(V,dt){return P.H.useInsertionEffect(V,dt)},de.useLayoutEffect=function(V,dt){return P.H.useLayoutEffect(V,dt)},de.useMemo=function(V,dt){return P.H.useMemo(V,dt)},de.useOptimistic=function(V,dt){return P.H.useOptimistic(V,dt)},de.useReducer=function(V,dt,it){return P.H.useReducer(V,dt,it)},de.useRef=function(V){return P.H.useRef(V)},de.useState=function(V){return P.H.useState(V)},de.useSyncExternalStore=function(V,dt,it){return P.H.useSyncExternalStore(V,dt,it)},de.useTransition=function(){return P.H.useTransition()},de.version="19.3.1",de}var tx;function Tm(){return tx||(tx=1,Jd.exports=QM()),Jd.exports}var Ce=Tm(),$d={exports:{}},Ol={},tp={exports:{}},ep={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ex;function JM(){return ex||(ex=1,(function(o){function e(W,rt){var K=W.length;W.push(rt);t:for(;0<K;){var xt=K-1>>>1,St=W[xt];if(0<l(St,rt))W[xt]=rt,W[K]=St,K=xt;else break t}}function i(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var rt=W[0],K=W.pop();if(K!==rt){W[0]=K;t:for(var xt=0,St=W.length,Nt=St>>>1;xt<Nt;){var se=2*(xt+1)-1,Me=W[se],V=se+1,dt=W[V];if(0>l(Me,K))V<St&&0>l(dt,Me)?(W[xt]=dt,W[V]=K,xt=V):(W[xt]=Me,W[se]=K,xt=se);else if(V<St&&0>l(dt,K))W[xt]=dt,W[V]=K,xt=V;else break t}}return rt}function l(W,rt){var K=W.sortIndex-rt.sortIndex;return K!==0?K:W.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],g=1,v=null,_=3,x=!1,b=!1,E=!1,M=!1,S=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function T(W){for(var rt=i(p);rt!==null;){if(rt.callback===null)s(p);else if(rt.startTime<=W)s(p),rt.sortIndex=rt.expirationTime,e(m,rt);else break;rt=i(p)}}function z(W){if(E=!1,T(W),!b)if(i(m)!==null)b=!0,O||(O=!0,j());else{var rt=i(p);rt!==null&&Y(z,rt.startTime-W)}}var O=!1,L=-1,P=5,C=-1;function w(){return M?!0:!(o.unstable_now()-C<P)}function I(){if(M=!1,O){var W=o.unstable_now();C=W;var rt=!0;try{t:{b=!1,E&&(E=!1,N(L),L=-1),x=!0;var K=_;try{e:{for(T(W),v=i(m);v!==null&&!(v.expirationTime>W&&w());){var xt=v.callback;if(typeof xt=="function"){v.callback=null,_=v.priorityLevel;var St=xt(v.expirationTime<=W);if(W=o.unstable_now(),typeof St=="function"){v.callback=St,T(W),rt=!0;break e}v===i(m)&&s(m),T(W)}else s(m);v=i(m)}if(v!==null)rt=!0;else{var Nt=i(p);Nt!==null&&Y(z,Nt.startTime-W),rt=!1}}break t}finally{v=null,_=K,x=!1}rt=void 0}}finally{rt?j():O=!1}}}var j;if(typeof U=="function")j=function(){U(I)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,ft=st.port2;st.port1.onmessage=I,j=function(){ft.postMessage(null)}}else j=function(){S(I,0)};function Y(W,rt){L=S(function(){W(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(W){switch(_){case 1:case 2:case 3:var rt=3;break;default:rt=_}var K=_;_=rt;try{return W()}finally{_=K}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(W,rt){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var K=_;_=W;try{return rt()}finally{_=K}},o.unstable_scheduleCallback=function(W,rt,K){var xt=o.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?xt+K:xt):K=xt,W){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=K+St,W={id:g++,callback:rt,priorityLevel:W,startTime:K,expirationTime:St,sortIndex:-1},K>xt?(W.sortIndex=K,e(p,W),i(m)===null&&W===i(p)&&(E?(N(L),L=-1):E=!0,Y(z,K-xt))):(W.sortIndex=St,e(m,W),b||x||(b=!0,O||(O=!0,j()))),W},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(W){var rt=_;return function(){var K=_;_=rt;try{return W.apply(this,arguments)}finally{_=K}}}})(ep)),ep}var nx;function $M(){return nx||(nx=1,tp.exports=JM()),tp.exports}var np={exports:{}},Vn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ix;function tE(){if(ix)return Vn;ix=1;var o=Tm();function e(g){var v="https://react.dev/errors/"+g;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)v+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+g+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(g,v,_){var x=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:x==null?null:x===h?h:""+x,children:g,containerInfo:v,implementation:_}}var m=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(g,v){if(g==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Vn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Vn.browser=function(g){return{$$typeof:u,_reason:g}},Vn.createPortal=function(g,v){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(e(299));return d(g,v,null,_)},Vn.flushSync=function(g){var v=m.T,_=s.p;try{if(m.T=null,s.p=2,g)return g()}finally{m.T=v,s.p=_,s.d.f()}},Vn.preconnect=function(g,v){typeof g=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(g,v))},Vn.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},Vn.preinit=function(g,v){if(typeof g=="string"&&v&&typeof v.as=="string"){var _=v.as,x=p(_,v.crossOrigin),b=typeof v.integrity=="string"?v.integrity:void 0,E=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;_==="style"?s.d.S(g,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:x,integrity:b,fetchPriority:E}):_==="script"&&s.d.X(g,{crossOrigin:x,integrity:b,fetchPriority:E,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Vn.preinitModule=function(g,v){if(typeof g=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var _=p(v.as,v.crossOrigin);s.d.M(g,{crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(g)},Vn.preload=function(g,v){if(typeof g=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var _=v.as,x=p(_,v.crossOrigin);s.d.L(g,_,{crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Vn.preloadModule=function(g,v){if(typeof g=="string")if(v){var _=p(v.as,v.crossOrigin);s.d.m(g,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:_,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(g)},Vn.requestFormReset=function(g){s.d.r(g)},Vn.unstable_batchedUpdates=function(g,v){return g(v)},Vn.useFormState=function(g,v,_){return m.H.useFormState(g,v,_)},Vn.useFormStatus=function(){return m.H.useHostTransitionStatus()},Vn.version="19.3.1",Vn}var ax;function eE(){if(ax)return np.exports;ax=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),np.exports=tE(),np.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sx;function nE(){if(sx)return Ol;sx=1;var o=$M(),e=Tm(),i=eE();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function m(t){if(u(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),t;if(f===r)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var y=!1,A=c.child;A;){if(A===a){y=!0,a=c,r=f;break}if(A===r){y=!0,r=c,a=f;break}A=A.sibling}if(!y){for(A=f.child;A;){if(A===a){y=!0,a=f,r=c;break}if(A===r){y=!0,r=f,a=c;break}A=A.sibling}if(!y)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}function v(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&v(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function x(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=_(t);return a===null||E(n,t,a.child,{foundSelf:!1}),n}function E(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&E(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,N=null;function U(t,n,a){return t===a?!0:t===n?(S=t,!0):!1}function T(t,n,a){return t===a?(N=t,!1):t===n?(N!==null&&(S=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var L=Object.assign,P=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),j=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),K=Symbol.for("react.suspense_list"),xt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Nt=Symbol.for("react.activity"),se=Symbol.for("react.legacy_hidden"),Me=Symbol.for("react.memo_cache_sentinel"),V=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),it=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=it&&t[it]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case st:return"Profiler";case j:return"StrictMode";case rt:return"Suspense";case K:return"SuspenseList";case Nt:return"Activity";case V:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case Y:return t.displayName||"Context";case ft:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case xt:return n=t.displayName||null,n!==null?n:zt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return zt(t(n))}catch{}}return null}var Ct=Array.isArray,Tt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Zt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G={pending:!1,data:null,method:null,action:null},je=[],ce=-1;function te(t){return{current:t}}function Pt(t){0>ce||(t.current=je[ce],je[ce]=null,ce--)}function oe(t,n){ce++,je[ce]=t.current,t.current=n}var Vt=te(null),he=te(null),tn=te(null),nn=te(null);function B(t,n){switch(oe(tn,n),oe(he,t),oe(Vt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?r_(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=r_(n),t=o_(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Pt(Vt),oe(Vt,t)}function R(){Pt(Vt),Pt(he),Pt(tn)}function ot(t){var n=t.memoizedState;n!==null&&(so._currentValue=n.memoizedState,oe(nn,t)),n=Vt.current;var a=o_(n,t.type);n!==a&&(oe(he,t),oe(Vt,a))}function vt(t){he.current===t&&(Pt(Vt),Pt(he)),nn.current===t&&(Pt(nn),so._currentValue=G)}var Mt,pt;function qt(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+pt}var Dt=!1;function Qt(t,n){if(!t||Dt)return"";Dt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ot){var Z=Ot}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ot){Z=Ot}gt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){Z=Ot}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ot){if(Ot&&Z&&typeof Ot.stack=="string")return[Ot.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),y=f[0],A=f[1];if(y&&A){var H=y.split(`
`),J=A.split(`
`);for(c=r=0;r<H.length&&!H[r].includes("DetermineComponentFrameRoot");)r++;for(;c<J.length&&!J[c].includes("DetermineComponentFrameRoot");)c++;if(r===H.length||c===J.length)for(r=H.length-1,c=J.length-1;1<=r&&0<=c&&H[r]!==J[c];)c--;for(;1<=r&&0<=c;r--,c--)if(H[r]!==J[c]){if(r!==1||c!==1)do if(r--,c--,0>c||H[r]!==J[c]){var lt=`
`+H[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=c);break}}}finally{Dt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?qt(a):""}function $t(t,n){switch(t.tag){case 26:case 27:case 5:return qt(t.type);case 16:return qt("Lazy");case 13:return t.child!==n&&n!==null?qt("Suspense Fallback"):qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return Qt(t.type,!1);case 11:return Qt(t.type.render,!1);case 1:return Qt(t.type,!0);case 31:return qt("Activity");case 30:return qt("ViewTransition");default:return""}}function wt(t){try{var n="",a=null;do n+=$t(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var It=Object.prototype.hasOwnProperty,re=o.unstable_scheduleCallback,Jt=o.unstable_cancelCallback,Bt=o.unstable_shouldYield,me=o.unstable_requestPaint,X=o.unstable_now,Rt=o.unstable_getCurrentPriorityLevel,Lt=o.unstable_ImmediatePriority,Xt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Kt=o.unstable_IdlePriority,pe=o.log,Ze=o.unstable_setDisableYieldValue,Ae=null,hn=null;function wn(t){if(typeof pe=="function"&&Ze(t),hn&&typeof hn.setStrictMode=="function")try{hn.setStrictMode(Ae,t)}catch{}}var jn=Math.clz32?Math.clz32:cu,Ea=Math.log,ko=Math.LN2;function cu(t){return t>>>=0,t===0?32:31-(Ea(t)/ko|0)|0}var Is=256,ba=262144,Bs=4194304;function Ri(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Fs(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,y=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~f,r!==0?c=Ri(r):(y&=A,y!==0?c=Ri(y):a||(a=A&~t,a!==0&&(c=Ri(a))))):(A=r&~f,A!==0?c=Ri(A):y!==0?c=Ri(y):a||(a=r&~t,a!==0&&(c=Ri(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function $a(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function fu(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-jn(a),c=1<<r;n|=t[r],a&=~c}return n}function Tf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hu(){var t=Bs;return Bs<<=1,(Bs&62914560)===0&&(Bs=4194304),t}function Xo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Hs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Af(t,n,a,r,c,f){var y=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,H=t.expirationTimes,J=t.hiddenUpdates;for(a=y&~a;0<a;){var lt=31-jn(a),gt=1<<lt;A[lt]=0,H[lt]=-1;var Z=J[lt];if(Z!==null)for(J[lt]=null,lt=0;lt<Z.length;lt++){var at=Z[lt];at!==null&&(at.lane&=-536870913)}a&=~gt}r!==0&&D(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(y&~n))}function D(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-jn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function $(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-jn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function ct(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function At(){var t=Zt.p;return t!==0?t:(t=window.event,t===void 0?32:X_(t.type))}function Ft(t,n){var a=Zt.p;try{return Zt.p=t,n()}finally{Zt.p=a}}var Gt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Gt,Yt="__reactProps$"+Gt,ae="__reactContainer$"+Gt,ne="__reactEvents$"+Gt,Ee="__reactListeners$"+Gt,Ge="__reactHandles$"+Gt,on="__reactResources$"+Gt,Ie="__reactMarker$"+Gt,Le="__reactLoad$"+Gt;function ie(t){delete t[Ut],delete t[Yt],delete t[Ee],delete t[Ge]}function Be(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[ae]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=b_(t);t!==null;){if(a=t[Ut])return a;t=b_(t)}return n}t=a,a=t.parentNode}return null}function ye(t){if(t=t[Ut]||t[ae]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Rn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function vi(t){var n=t[on];return n||(n=t[on]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Oe(t){t[Ie]=!0}function ts(t){t[Le]=void 0}var an=new Set,ti={};function Sn(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(ti[t]=n,t=0;t<n.length;t++)an.add(n[t])}var Zn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Mr={},ia={};function hS(t){return It.call(ia,t)?!0:It.call(Mr,t)?!1:Zn.test(t)?ia[t]=!0:(Mr[t]=!0,!1)}var ze=!1;function Wm(){var t=ze;return ze=!1,t}function du(t,n,a){if(hS(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function pu(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function Ta(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function gi(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Ym(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function dS(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(y){a=""+y,f.call(this,y)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(y){a=""+y},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function wf(t){if(!t._valueTracker){var n=Ym(t)?"checked":"value";t._valueTracker=dS(t,n,""+t[n])}}function jm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Ym(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var pS=/[\n"\\]/g;function Ci(t){return t.replace(pS,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Rf(t,n,a,r,c,f,y,A){t.name="",y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"?t.type=y:t.removeAttribute("type"),n!=null?y==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+gi(n)):t.value!==""+gi(n)&&(t.value=""+gi(n)):y!=="submit"&&y!=="reset"||t.removeAttribute("value"),n!=null?y==="number"&&t.value==n?Cf(t,gi(t.value)):Cf(t,gi(n)):a!=null?Cf(t,gi(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+gi(A):t.removeAttribute("name")}function Zm(t,n,a,r,c,f,y,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){wf(t);return}a=a!=null?""+gi(a):"",n=n!=null?""+gi(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,y!=null&&typeof y!="function"&&typeof y!="symbol"&&typeof y!="boolean"&&(t.name=y),wf(t)}function Cf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function Er(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+gi(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Km(t,n,a){if(n!=null&&(n=""+gi(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+gi(a):""}function Qm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=gi(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),wf(t)}function br(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var mS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Jm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||mS.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function $m(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",ze=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Jm(t,c,r),ze=!0)}else for(var f in n)n.hasOwnProperty(f)&&Jm(t,f,n[f])}function Df(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),gS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function mu(t){return gS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function aa(){}var Nf=null;function Uf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Tr=null,Ar=null;function t0(t){var n=ye(t);if(n&&(t=n.stateNode)){var a=t[Yt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Rf(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ci(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Yt]||null;if(!c)throw Error(s(90));Rf(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&jm(r)}break t;case"textarea":Km(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Er(t,!!a.multiple,n,!1)}}}var Lf=!1;function e0(t,n,a){if(Lf)return t(n,a);Lf=!0;try{var r=t(n);return r}finally{if(Lf=!1,(Tr!==null||Ar!==null)&&(mc(),Tr&&(n=Tr,t=Ar,Ar=Tr=null,t0(n),t)))for(n=0;n<t.length;n++)t0(t[n])}}function qo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Yt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Of=!1;if(Aa)try{var Wo={};Object.defineProperty(Wo,"passive",{get:function(){Of=!0}}),window.addEventListener("test",Wo,Wo),window.removeEventListener("test",Wo,Wo)}catch{Of=!1}var es=null,zf=null,vu=null;function n0(){if(vu)return vu;var t,n=zf,a=n.length,r,c="value"in es?es.value:es.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var y=a-t;for(r=1;r<=y&&n[a-r]===c[f-r];r++);return vu=c.slice(t,1<r?1-r:void 0)}function gu(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function _u(){return!0}function i0(){return!1}function ei(t){function n(a,r,c,f,y){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=y,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?_u:i0,this.isPropagationStopped=i0,this}return L(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=_u)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=_u)},persist:function(){},isPersistent:_u}),n}var ns={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xu=ei(ns),Yo=L({},ns,{view:0,detail:0}),_S=ei(Yo),Pf,If,jo,yu=L({},Yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ff,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==jo&&(jo&&t.type==="mousemove"?(Pf=t.screenX-jo.screenX,If=t.screenY-jo.screenY):If=Pf=0,jo=t),Pf)},movementY:function(t){return"movementY"in t?t.movementY:If}}),a0=ei(yu),xS=L({},yu,{dataTransfer:0}),yS=ei(xS),SS=L({},Yo,{relatedTarget:0}),Bf=ei(SS),MS=L({},ns,{animationName:0,elapsedTime:0,pseudoElement:0}),ES=ei(MS),bS=L({},ns,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),TS=ei(bS),AS=L({},ns,{data:0}),s0=ei(AS),wS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},RS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},CS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function DS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=CS[t])?!!n[t]:!1}function Ff(){return DS}var NS=L({},Yo,{key:function(t){if(t.key){var n=wS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=gu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?RS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ff,charCode:function(t){return t.type==="keypress"?gu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?gu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),US=ei(NS),LS=L({},yu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),r0=ei(LS),OS=L({},ns,{submitter:0}),zS=ei(OS),PS=L({},Yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ff}),IS=ei(PS),BS=L({},ns,{propertyName:0,elapsedTime:0,pseudoElement:0}),FS=ei(BS),HS=L({},yu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),GS=ei(HS),VS=L({},ns,{newState:0,oldState:0,source:0}),kS=ei(VS),XS=[9,13,27,32],Hf=Aa&&"CompositionEvent"in window,Zo=null;Aa&&"documentMode"in document&&(Zo=document.documentMode);var qS=Aa&&"TextEvent"in window&&!Zo,o0=Aa&&(!Hf||Zo&&8<Zo&&11>=Zo),l0=" ",u0=!1;function c0(t,n){switch(t){case"keyup":return XS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function f0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var wr=!1;function WS(t,n){switch(t){case"compositionend":return f0(n);case"keypress":return n.which!==32?null:(u0=!0,l0);case"textInput":return t=n.data,t===l0&&u0?null:t;default:return null}}function YS(t,n){if(wr)return t==="compositionend"||!Hf&&c0(t,n)?(t=n0(),vu=zf=es=null,wr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return o0&&n.locale!=="ko"?null:n.data;default:return null}}var jS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function h0(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!jS[t.type]:n==="textarea"}function d0(t,n,a,r){Tr?Ar?Ar.push(r):Ar=[r]:Tr=r,n=Sc(n,"onChange"),0<n.length&&(a=new xu("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ko=null,Qo=null;function ZS(t){t_(t,0)}function Su(t){var n=Rn(t);if(jm(n))return t}function p0(t,n){if(t==="change")return n}var m0=!1;if(Aa){var Gf;if(Aa){var Vf="oninput"in document;if(!Vf){var v0=document.createElement("div");v0.setAttribute("oninput","return;"),Vf=typeof v0.oninput=="function"}Gf=Vf}else Gf=!1;m0=Gf&&(!document.documentMode||9<document.documentMode)}function g0(){Ko&&(Ko.detachEvent("onpropertychange",_0),Qo=Ko=null)}function _0(t){if(t.propertyName==="value"&&Su(Qo)){var n=[];d0(n,Qo,t,Uf(t)),e0(ZS,n)}}function KS(t,n,a){t==="focusin"?(g0(),Ko=n,Qo=a,Ko.attachEvent("onpropertychange",_0)):t==="focusout"&&g0()}function QS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Su(Qo)}function JS(t,n){if(t==="click")return Su(n)}function $S(t,n){if(t==="input"||t==="change")return Su(n)}function t1(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var _i=typeof Object.is=="function"?Object.is:t1;function Jo(t,n){if(_i(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!It.call(n,c)||!_i(t[c],n[c]))return!1}return!0}function kf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function x0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function y0(t,n){var a=x0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=x0(a)}}function S0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?S0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function M0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=kf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=kf(t.document)}return n}function Xf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var e1=Aa&&"documentMode"in document&&11>=document.documentMode,Rr=null,qf=null,$o=null,Wf=!1;function E0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Wf||Rr==null||Rr!==kf(r)||(r=Rr,"selectionStart"in r&&Xf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),$o&&Jo($o,r)||($o=r,r=Sc(qf,"onSelect"),0<r.length&&(n=new xu("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Rr)))}function Gs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Cr={animationend:Gs("Animation","AnimationEnd"),animationiteration:Gs("Animation","AnimationIteration"),animationstart:Gs("Animation","AnimationStart"),transitionrun:Gs("Transition","TransitionRun"),transitionstart:Gs("Transition","TransitionStart"),transitioncancel:Gs("Transition","TransitionCancel"),transitionend:Gs("Transition","TransitionEnd")},Yf={},b0={};Aa&&(b0=document.createElement("div").style,"AnimationEvent"in window||(delete Cr.animationend.animation,delete Cr.animationiteration.animation,delete Cr.animationstart.animation),"TransitionEvent"in window||delete Cr.transitionend.transition);function Vs(t){if(Yf[t])return Yf[t];if(!Cr[t])return t;var n=Cr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in b0)return Yf[t]=n[a];return t}var T0=Vs("animationend"),A0=Vs("animationiteration"),w0=Vs("animationstart"),n1=Vs("transitionrun"),i1=Vs("transitionstart"),a1=Vs("transitioncancel"),R0=Vs("transitionend"),C0=new Map,jf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");jf.push("scrollEnd");function qi(t,n){C0.set(t,n),Sn(n,[t])}var s1=0;function wa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Zi.identifierPrefix;var a=s1++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function D0(t){if(t==null||typeof t=="string")return t;var n=null,a=Zr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function Ra(t,n){return t=D0(t),n=D0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Mu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Di=[],Dr=0,Zf=0;function Eu(){for(var t=Dr,n=Zf=Dr=0;n<t;){var a=Di[n];Di[n++]=null;var r=Di[n];Di[n++]=null;var c=Di[n];Di[n++]=null;var f=Di[n];if(Di[n++]=null,r!==null&&c!==null){var y=r.pending;y===null?c.next=c:(c.next=y.next,y.next=c),r.pending=c}f!==0&&N0(a,c,f)}}function bu(t,n,a,r){Di[Dr++]=t,Di[Dr++]=n,Di[Dr++]=a,Di[Dr++]=r,Zf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Kf(t,n,a,r){return bu(t,n,a,r),Tu(t)}function ks(t,n){return bu(t,null,null,n),Tu(t)}function N0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-jn(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Tu(t){if(50<Sl)throw Sl=0,pc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Nr={};function r1(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(t,n,a,r){return new r1(t,n,a,r)}function Qf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ca(t,n){var a=t.alternate;return a===null?(a=li(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function U0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Au(t,n,a,r,c,f){var y=0;if(r=t,typeof r=="function")Qf(r)&&(y=1);else if(typeof r=="string")y=OM(t,a,Vt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Nt:return t=li(31,a,n,c),t.elementType=Nt,t.lanes=f,t;case I:return Xs(a.children,c,f,n);case j:y=8,c|=24;break;case st:return t=li(12,a,n,c|2),t.elementType=st,t.lanes=f,t;case rt:return t=li(13,a,n,c),t.elementType=rt,t.lanes=f,t;case K:return t=li(19,a,n,c),t.elementType=K,t.lanes=f,t;case se:case V:return t=c|32,t=li(30,a,n,t),t.elementType=V,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Y:y=10;break t;case ft:y=9;break t;case W:y=11;break t;case xt:y=14;break t;case St:y=16,r=null;break t}y=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=li(y,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Xs(t,n,a,r){return t=li(7,t,r,n),t.lanes=a,t}function Jf(t,n,a){return t=li(6,t,null,n),t.lanes=a,t}function L0(t){var n=li(18,null,null,0);return n.stateNode=t,n}function $f(t,n,a){return n=li(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var O0=new WeakMap;function Ni(t,n){if(typeof t=="object"&&t!==null){var a=O0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:wt(n)},O0.set(t,n),n)}return{value:t,source:n,stack:wt(n)}}var Ur=[],Lr=0,wu=null,tl=0,Ui=[],Li=0,is=null,sa=1,ra="";function Da(t,n){Ur[Lr++]=tl,Ur[Lr++]=wu,wu=t,tl=n}function z0(t,n,a){Ui[Li++]=sa,Ui[Li++]=ra,Ui[Li++]=is,is=t;var r=sa;t=ra;var c=32-jn(r)-1;r&=~(1<<c),a+=1;var f=32-jn(n)+c;if(30<f){var y=c-c%5;f=(r&(1<<y)-1).toString(32),r>>=y,c-=y,sa=1<<32-jn(n)+c|a<<c|r,ra=f+t}else sa=1<<f|a<<c|r,ra=t}function Ru(t){t.return!==null&&(Da(t,1),z0(t,1,0))}function th(t){for(;t===wu;)wu=Ur[--Lr],Ur[Lr]=null,tl=Ur[--Lr],Ur[Lr]=null;for(;t===is;)is=Ui[--Li],Ui[Li]=null,ra=Ui[--Li],Ui[Li]=null,sa=Ui[--Li],Ui[Li]=null}function P0(t,n){Ui[Li++]=sa,Ui[Li++]=ra,Ui[Li++]=is,sa=n.id,ra=n.overflow,is=t}var Ln=null,sn=null,Se=!1,as=null,Oi=!1,eh=Error(s(519));function ss(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw el(Ni(n,t)),eh}function I0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[Yt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<El.length;a++)Te(El[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),Zm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),Qm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||a_(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=aa),n=!0):n=!1,n||ss(t,!0)}function Cu(t){for(Ln=t.return;Ln;)switch(Ln.tag){case 5:case 31:case 13:Oi=!1;return;case 27:case 3:Oi=!0;return;default:Ln=Ln.return}}function Or(t){if(t!==Ln)return!1;if(!Se)return Cu(t),Se=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Nd(t.type,t.memoizedProps)),a=!a),a&&sn&&ss(t),Cu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));sn=E_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));sn=E_(t)}else n===27?(n=sn,Ss(t.type)?(t=Hd,Hd=null,sn=t):sn=n):sn=Ln?Pi(t.stateNode.nextSibling):null;return!0}function qs(){sn=Ln=null,Se=!1}function nh(){var t=as;return t!==null&&(fi===null?fi=t:fi.push.apply(fi,t),as=null),t}function el(t){as===null?as=[t]:as.push(t)}var ih=te(null),Ws=null,Na=null;function rs(t,n,a){oe(ih,n._currentValue),n._currentValue=a}function Ua(t){t._currentValue=ih.current,Pt(ih)}function Du(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function ah(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var y=c.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=c;for(var H=0;H<n.length;H++)if(A.context===n[H]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),Du(f.return,a,t),r||(y=null);break t}f=A.next}}else if(c.tag===18){if(y=c.return,y===null)throw Error(s(341));y.lanes|=a,f=y.alternate,f!==null&&(f.lanes|=a),Du(y,a,t),y=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,y=c.alternate,y!==null&&(y.lanes|=a),Du(c.return,a,t),y=c.child,y=y!==null?y.sibling:null):y=c.child;if(y!==null)y.return=c;else for(y=c;y!==null;){if(y===t){y=null;break}if(c=y.sibling,c!==null){c.return=y.return,y=c;break}y=y.return}c=y}}function Ys(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var y=c.alternate;if(y===null)throw Error(s(387));if(y=y.memoizedProps,y!==null){var A=c.type;_i(c.pendingProps.value,y.value)||(t!==null?t.push(A):t=[A])}}else if(c===nn.current){if(y=c.alternate,y===null)throw Error(s(387));y.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(so):t=[so])}c=c.return}return t!==null&&ah(n,t,a,r),n.flags|=262144,t!==null}function Nu(t){for(t=t.firstContext;t!==null;){if(!_i(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function js(t){Ws=t,Na=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function In(t){return B0(Ws,t)}function Uu(t,n){return Ws===null&&js(t),B0(t,n)}function B0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Na===null){if(t===null)throw Error(s(308));Na=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Na=Na.next=n;return a}var o1=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},l1=o.unstable_scheduleCallback,u1=o.unstable_NormalPriority,Mn={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sh(){return{controller:new o1,data:new Map,refCount:0}}function nl(t){t.refCount--,t.refCount===0&&l1(u1,function(){t.controller.abort()})}function F0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var il=null;function c1(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var al=null,rh=0,Zs=0,zr=null;function f1(t,n){if(al===null){var a=al=[];rh=0,Zs=Md(),zr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return rh++,n.then(H0,H0),n}function H0(){if(--rh===0&&(il=null,al!==null)){zr!==null&&(zr.status="fulfilled");var t=al;al=null,Zs=0,zr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function h1(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var G0=Tt.S;Tt.S=function(t,n){if(Lg=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&f1(t,n),il!==null)for(var a=$r;a!==null;)F0(a,il),a=a.next;if(a=t.types,a!==null){for(var r=$r;r!==null;)F0(r,a),r=r.next;if(Zs!==0){r=il,r===null&&(r=il=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}G0!==null&&G0(t,n)};var Ks=te(null);function oh(){var t=Ks.current;return t!==null?t:en.pooledCache}function Lu(t,n){n===null?oe(Ks,Ks.current):oe(Ks,n.pool)}function V0(){var t=oh();return t===null?null:{parent:Mn._currentValue,pool:t}}var Pr=Error(s(460)),lh=Error(s(474)),Ou=Error(s(542)),zu={then:function(){}};function k0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function X0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(aa,aa),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,W0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(aa,aa);else{if(t=en,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,W0(t),t}throw Js=n,Pr}}function Qs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Js=a,Pr):a}}var Js=null;function q0(){if(Js===null)throw Error(s(459));var t=Js;return Js=null,t}function W0(t){if(t===Pr||t===Ou)throw Error(s(483))}var Ir=null,sl=0;function Pu(t){var n=sl;return sl+=1,Ir===null&&(Ir=[]),X0(Ir,t,n)}function os(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Iu(t,n){throw n.$$typeof===P?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Y0(t){function n(Q,k){if(t){var nt=Q.deletions;nt===null?(Q.deletions=[k],Q.flags|=16):nt.push(k)}}function a(Q,k){if(!t)return null;for(;k!==null;)n(Q,k),k=k.sibling;return null}function r(Q){for(var k=new Map;Q!==null;)Q.key===null?k.set(Q.index,Q):k.set(Q.key,Q),Q=Q.sibling;return k}function c(Q,k){return Q=Ca(Q,k),Q.index=0,Q.sibling=null,Q}function f(Q,k,nt){return Q.index=nt,t?(nt=Q.alternate,nt!==null?(nt=nt.index,nt<k?(Q.flags|=2,k):nt):(Q.flags|=134217730,k)):(Q.flags|=1048576,k)}function y(Q){return t&&Q.alternate===null&&(Q.flags|=134217730),Q}function A(Q,k,nt,mt){return k===null||k.tag!==6?(k=Jf(nt,Q.mode,mt),k.return=Q,k):(k=c(k,nt),k.return=Q,k)}function H(Q,k,nt,mt){var kt=nt.type;return kt===I?(Q=lt(Q,k,nt.props.children,mt,nt.key),os(Q,nt),Q):k!==null&&(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===St&&Qs(kt)===k.type)?(k=c(k,nt.props),os(k,nt),k.return=Q,k):(k=Au(nt.type,nt.key,nt.props,null,Q.mode,mt),os(k,nt),k.return=Q,k)}function J(Q,k,nt,mt){return k===null||k.tag!==4||k.stateNode.containerInfo!==nt.containerInfo||k.stateNode.implementation!==nt.implementation?(k=$f(nt,Q.mode,mt),k.return=Q,k):(k=c(k,nt.children||[]),k.return=Q,k)}function lt(Q,k,nt,mt,kt){return k===null||k.tag!==7?(k=Xs(nt,Q.mode,mt,kt),k.return=Q,k):(k=c(k,nt),k.return=Q,k)}function gt(Q,k,nt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=Jf(""+k,Q.mode,nt),k.return=Q,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case C:return nt=Au(k.type,k.key,k.props,null,Q.mode,nt),os(nt,k),nt.return=Q,nt;case w:return k=$f(k,Q.mode,nt),k.return=Q,k;case St:return k=Qs(k),gt(Q,k,nt)}if(Ct(k)||ut(k))return k=Xs(k,Q.mode,nt,null),k.return=Q,k;if(typeof k.then=="function")return gt(Q,Pu(k),nt);if(k.$$typeof===Y)return gt(Q,Uu(Q,k),nt);Iu(Q,k)}return null}function Z(Q,k,nt,mt){var kt=k!==null?k.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return kt!==null?null:A(Q,k,""+nt,mt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:return nt.key===kt?H(Q,k,nt,mt):null;case w:return nt.key===kt?J(Q,k,nt,mt):null;case St:return nt=Qs(nt),Z(Q,k,nt,mt)}if(Ct(nt)||ut(nt))return kt!==null?null:lt(Q,k,nt,mt,null);if(typeof nt.then=="function")return Z(Q,k,Pu(nt),mt);if(nt.$$typeof===Y)return Z(Q,k,Uu(Q,nt),mt);Iu(Q,nt)}return null}function at(Q,k,nt,mt,kt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return Q=Q.get(nt)||null,A(k,Q,""+mt,kt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case C:return Q=Q.get(mt.key===null?nt:mt.key)||null,H(k,Q,mt,kt);case w:return Q=Q.get(mt.key===null?nt:mt.key)||null,J(k,Q,mt,kt);case St:return mt=Qs(mt),at(Q,k,nt,mt,kt)}if(Ct(mt)||ut(mt))return Q=Q.get(nt)||null,lt(k,Q,mt,kt,null);if(typeof mt.then=="function")return at(Q,k,nt,Pu(mt),kt);if(mt.$$typeof===Y)return at(Q,k,nt,Uu(k,mt),kt);Iu(k,mt)}return null}function Ot(Q,k,nt,mt){for(var kt=null,Re=null,ee=k,le=k=0,Tn=null;ee!==null&&le<nt.length;le++){ee.index>le?(Tn=ee,ee=null):Tn=ee.sibling;var Ue=Z(Q,ee,nt[le],mt);if(Ue===null){ee===null&&(ee=Tn);break}t&&ee&&Ue.alternate===null&&n(Q,ee),k=f(Ue,k,le),Re===null?kt=Ue:Re.sibling=Ue,Re=Ue,ee=Tn}if(le===nt.length)return a(Q,ee),Se&&Da(Q,le),kt;if(ee===null){for(;le<nt.length;le++)ee=gt(Q,nt[le],mt),ee!==null&&(k=f(ee,k,le),Re===null?kt=ee:Re.sibling=ee,Re=ee);return Se&&Da(Q,le),kt}for(ee=r(ee);le<nt.length;le++)Tn=at(ee,Q,le,nt[le],mt),Tn!==null&&(t&&(Ue=Tn.alternate,Ue!==null&&ee.delete(Ue.key===null?le:Ue.key)),k=f(Tn,k,le),Re===null?kt=Tn:Re.sibling=Tn,Re=Tn);return t&&ee.forEach(function(As){return n(Q,As)}),Se&&Da(Q,le),kt}function jt(Q,k,nt,mt){if(nt==null)throw Error(s(151));for(var kt=null,Re=null,ee=k,le=k=0,Tn=null,Ue=nt.next();ee!==null&&!Ue.done;le++,Ue=nt.next()){ee.index>le?(Tn=ee,ee=null):Tn=ee.sibling;var As=Z(Q,ee,Ue.value,mt);if(As===null){ee===null&&(ee=Tn);break}t&&ee&&As.alternate===null&&n(Q,ee),k=f(As,k,le),Re===null?kt=As:Re.sibling=As,Re=As,ee=Tn}if(Ue.done)return a(Q,ee),Se&&Da(Q,le),kt;if(ee===null){for(;!Ue.done;le++,Ue=nt.next())Ue=gt(Q,Ue.value,mt),Ue!==null&&(k=f(Ue,k,le),Re===null?kt=Ue:Re.sibling=Ue,Re=Ue);return Se&&Da(Q,le),kt}for(ee=r(ee);!Ue.done;le++,Ue=nt.next())Ue=at(ee,Q,le,Ue.value,mt),Ue!==null&&(t&&(Tn=Ue.alternate,Tn!==null&&ee.delete(Tn.key===null?le:Tn.key)),k=f(Ue,k,le),Re===null?kt=Ue:Re.sibling=Ue,Re=Ue);return t&&ee.forEach(function(WM){return n(Q,WM)}),Se&&Da(Q,le),kt}function ge(Q,k,nt,mt){if(typeof nt=="object"&&nt!==null&&nt.type===I&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case C:t:{for(var kt=nt.key;k!==null;){if(k.key===kt){if(kt=nt.type,kt===I){if(k.tag===7){a(Q,k.sibling),mt=c(k,nt.props.children),os(mt,nt),mt.return=Q,Q=mt;break t}}else if(k.elementType===kt||typeof kt=="object"&&kt!==null&&kt.$$typeof===St&&Qs(kt)===k.type){a(Q,k.sibling),mt=c(k,nt.props),os(mt,nt),mt.return=Q,Q=mt;break t}a(Q,k);break}else n(Q,k);k=k.sibling}nt.type===I?(mt=Xs(nt.props.children,Q.mode,mt,nt.key),os(mt,nt),mt.return=Q,Q=mt):(mt=Au(nt.type,nt.key,nt.props,null,Q.mode,mt),os(mt,nt),mt.return=Q,Q=mt)}return y(Q);case w:t:{for(kt=nt.key;k!==null;){if(k.key===kt)if(k.tag===4&&k.stateNode.containerInfo===nt.containerInfo&&k.stateNode.implementation===nt.implementation){a(Q,k.sibling),mt=c(k,nt.children||[]),mt.return=Q,Q=mt;break t}else{a(Q,k);break}else n(Q,k);k=k.sibling}mt=$f(nt,Q.mode,mt),mt.return=Q,Q=mt}return y(Q);case St:return nt=Qs(nt),ge(Q,k,nt,mt)}if(Ct(nt))return Ot(Q,k,nt,mt);if(ut(nt)){if(kt=ut(nt),typeof kt!="function")throw Error(s(150));return nt=kt.call(nt),jt(Q,k,nt,mt)}if(typeof nt.then=="function")return ge(Q,k,Pu(nt),mt);if(nt.$$typeof===Y)return ge(Q,k,Uu(Q,nt),mt);Iu(Q,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,k!==null&&k.tag===6?(a(Q,k.sibling),mt=c(k,nt),mt.return=Q,Q=mt):(a(Q,k),mt=Jf(nt,Q.mode,mt),mt.return=Q,Q=mt),y(Q)):a(Q,k)}return function(Q,k,nt,mt){try{sl=0;var kt=ge(Q,k,nt,mt);return Ir=null,kt}catch(ee){if(ee===Pr||ee===Ou)throw ee;var Re=li(29,ee,null,Q.mode);return Re.lanes=mt,Re.return=Q,Re}finally{}}}var $s=Y0(!0),j0=Y0(!1),ls=!1;function uh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ch(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function us(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function cs(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Fe&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Tu(t),N0(t,null,a),n}return bu(t,r,n,a),Tu(t)}function rl(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}function fh(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var y={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=y:f=f.next=y,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var hh=!1;function ol(){if(hh){var t=zr;if(t!==null)throw t}}function ll(t,n,a,r){hh=!1;var c=t.updateQueue;ls=!1;var f=c.firstBaseUpdate,y=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var H=A,J=H.next;H.next=null,y===null?f=J:y.next=J,y=H;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==y&&(A===null?lt.firstBaseUpdate=J:A.next=J,lt.lastBaseUpdate=H))}if(f!==null){var gt=c.baseState;y=0,lt=J=H=null,A=f;do{var Z=A.lane&-536870913,at=Z!==A.lane;if(at?(we&Z)===Z:(r&Z)===Z){Z!==0&&Z===Zs&&(hh=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Ot=t,jt=A;Z=n;var ge=a;switch(jt.tag){case 1:if(Ot=jt.payload,typeof Ot=="function"){gt=Ot.call(ge,gt,Z);break t}gt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=jt.payload,Z=typeof Ot=="function"?Ot.call(ge,gt,Z):Ot,Z==null)break t;gt=L({},gt,Z);break t;case 2:ls=!0}}Z=A.callback,Z!==null&&(t.flags|=64,at&&(t.flags|=8192),at=c.callbacks,at===null?c.callbacks=[Z]:at.push(Z))}else at={lane:Z,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?(J=lt=at,H=gt):lt=lt.next=at,y|=Z;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;at=A,A=at.next,at.next=null,c.lastBaseUpdate=at,c.shared.pending=null}}while(!0);lt===null&&(H=gt),c.baseState=H,c.firstBaseUpdate=J,c.lastBaseUpdate=lt,f===null&&(c.shared.lanes=0),gs|=y,t.lanes=y,t.memoizedState=gt}}function Z0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function K0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)Z0(a[t],n)}var fs=te(null),Bu=te(0);function Q0(t,n){t=Ia,oe(Bu,t),oe(fs,n),Ia=t|n.baseLanes}function dh(){oe(Bu,Ia),oe(fs,fs.current)}function ph(){Ia=Bu.current,Pt(fs),Pt(Bu)}var Bn=te(null),Kn=null;function hs(t){var n=t.alternate;oe(Fn,Fn.current&1),oe(Bn,t),Kn===null&&(n===null||fs.current!==null||n.memoizedState!==null)&&(Kn=t)}function mh(t){oe(Fn,Fn.current),oe(Bn,t),Kn===null&&(Kn=t)}function J0(t){t.tag===22?(oe(Fn,Fn.current),oe(Bn,t),Kn===null&&(Kn=t)):ds()}function ds(){oe(Fn,Fn.current),oe(Bn,Bn.current)}function xi(t){Pt(Bn),Kn===t&&(Kn=null),Pt(Fn)}var Fn=te(0);function ul(t,n){oe(Bn,Bn.current),oe(Fn,n)}function vh(t){Pt(Fn),Pt(Bn),Kn===t&&(Kn=null)}function Fu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Bd(a)||Fd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var La=0,ve=null,Ke=null,En=null,Hu=!1,Br=!1,tr=!1,Gu=0,cl=0,Fr=null,d1=0;function vn(){throw Error(s(321))}function gh(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!_i(t[a],n[a]))return!1;return!0}function _h(t,n,a,r,c,f){return La=f,ve=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Tt.H=t===null||t.memoizedState===null?zv:Pv,tr=!1,f=a(r,c),tr=!1,Br&&(f=tv(n,a,r,c)),$0(t),f}function $0(t){Tt.H=ju;var n=Ke!==null&&Ke.next!==null;if(La=0,En=Ke=ve=null,Hu=!1,cl=0,Fr=null,n)throw Error(s(300));t===null||bn||(t=t.dependencies,t!==null&&Nu(t)&&(bn=!0))}function tv(t,n,a,r){ve=t;var c=0;do{if(Br&&(Fr=null),cl=0,Br=!1,25<=c)throw Error(s(301));if(c+=1,En=Ke=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Tt.H=S1,f=n(a,r)}while(Br);return f}function p1(){var t=Tt.H,n=t.useState()[0];return n=typeof n.then=="function"?fl(n):n,t=t.useState()[0],(Ke!==null?Ke.memoizedState:null)!==t&&(ve.flags|=1024),n}function xh(){var t=Gu!==0;return Gu=0,t}function yh(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Sh(t){if(Hu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Hu=!1}La=0,En=Ke=ve=null,Br=!1,cl=Gu=0,Fr=null}function ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return En===null?ve.memoizedState=En=t:En=En.next=t,En}function _n(){if(Ke===null){var t=ve.alternate;t=t!==null?t.memoizedState:null}else t=Ke.next;var n=En===null?ve.memoizedState:En.next;if(n!==null)En=n,Ke=t;else{if(t===null)throw ve.alternate===null?Error(s(467)):Error(s(310));Ke=t,t={memoizedState:Ke.memoizedState,baseState:Ke.baseState,baseQueue:Ke.baseQueue,queue:Ke.queue,next:null},En===null?ve.memoizedState=En=t:En=En.next=t}return En}function Vu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fl(t){var n=cl;return cl+=1,Fr===null&&(Fr=[]),t=X0(Fr,t,n),n=ve,(En===null?n.memoizedState:En.next)===null&&(n=n.alternate,Tt.H=n===null||n.memoizedState===null?zv:Pv),t}function ku(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return fl(t);if(t.$$typeof===dt)return;if(t.$$typeof===Y)return In(t)}throw Error(s(438,String(t)))}function Mh(t){var n=null,a=ve.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ve.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Vu(),ve.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Me;return n.index++,a}function Oa(t,n){return typeof n=="function"?n(t):n}function Xu(t){var n=_n();return Eh(n,Ke,t)}function Eh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var y=c.next;c.next=f.next,f.next=y}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var A=y=null,H=null,J=n,lt=!1;do{var gt=J.lane&-536870913;if(gt!==J.lane?(we&gt)===gt:(La&gt)===gt){var Z=J.revertLane;if(Z===0)H!==null&&(H=H.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),gt===Zs&&(lt=!0);else if((La&Z)===Z){J=J.next,Z===Zs&&(lt=!0);continue}else gt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},H===null?(A=H=gt,y=f):H=H.next=gt,ve.lanes|=Z,gs|=Z;gt=J.action,tr&&a(f,gt),f=J.hasEagerState?J.eagerState:a(f,gt)}else Z={lane:gt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},H===null?(A=H=Z,y=f):H=H.next=Z,ve.lanes|=gt,gs|=gt;J=J.next}while(J!==null&&J!==n);if(H===null?y=f:H.next=A,!_i(f,t.memoizedState)&&(bn=!0,lt&&(a=zr,a!==null)))throw a;t.memoizedState=f,t.baseState=y,t.baseQueue=H,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function bh(t){var n=_n(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var y=c=c.next;do f=t(f,y.action),y=y.next;while(y!==c);_i(f,n.memoizedState)||(bn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function ev(t,n,a){var r=ve,c=_n(),f=Se;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var y=!_i((Ke||c).memoizedState,a);if(y&&(c.memoizedState=a,bn=!0),c=c.queue,wh(av.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||y||En!==null&&(En.memoizedState.tag&1)!==0,Hr(t?9:8,{destroy:void 0},iv.bind(null,r,c,a,n),null),t){if(r.flags|=2048,en===null)throw Error(s(349));f||(La&127)!==0||nv(r,n,a)}return a}function nv(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ve.updateQueue,n===null?(n=Vu(),ve.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function iv(t,n,a,r){n.value=a,n.getSnapshot=r,sv(n)&&rv(t)}function av(t,n,a){return a(function(){sv(n)&&rv(t)})}function sv(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!_i(t,a)}catch{return!0}}function rv(t){var n=ks(t,2);n!==null&&hi(n,t,2)}function Th(t){var n=ni();if(typeof t=="function"){var a=t;if(t=a(),tr){wn(!0);try{a()}finally{wn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:t},n}function ov(t,n,a,r){return t.baseState=a,Eh(t,Ke,typeof r=="function"?r:Oa)}function m1(t,n,a,r,c){if(Yu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(y){f.listeners.push(y)}};Tt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,lv(n,f)):(f.next=a.next,n.pending=a.next=f)}}function lv(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=Tt.T,y={};y.types=f!==null?f.types:null,Tt.T=y;try{var A=a(c,r),H=Tt.S;H!==null&&H(y,A),uv(t,n,A)}catch(J){Ah(t,n,J)}finally{f!==null&&y.types!==null&&(f.types=y.types),Tt.T=f}}else try{f=a(c,r),uv(t,n,f)}catch(J){Ah(t,n,J)}}function uv(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){cv(t,n,r)},function(r){return Ah(t,n,r)}):cv(t,n,a)}function cv(t,n,a){n.status="fulfilled",n.value=a,fv(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,lv(t,a)))}function Ah(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,fv(n),n=n.next;while(n!==r)}t.action=null}function fv(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function hv(t,n){return n}function dv(t,n){if(Se){var a=en.formState;if(a!==null){t:{var r=ve;if(Se){if(sn){e:{for(var c=sn,f=Oi;c.nodeType!==8;){if(!f){c=null;break e}if(c=Pi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){sn=Pi(c.nextSibling),r=c.data==="F!";break t}}ss(r)}r=!1}r&&(n=a[0])}}return a=ni(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:hv,lastRenderedState:n},a.queue=r,a=Uv.bind(null,ve,r),r.dispatch=a,r=Th(!1),f=Uh.bind(null,ve,!1,r.queue),r=ni(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=m1.bind(null,ve,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function pv(t){var n=_n();return mv(n,Ke,t)}function mv(t,n,a){if(n=Eh(t,n,hv)[0],t=Xu(Oa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=fl(n)}catch(y){throw y===Pr?Ou:y}else r=n;n=_n();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ve.flags|=2048,Hr(9,{destroy:void 0},v1.bind(null,c,a),null)),[r,f,t]}function v1(t,n){t.action=n}function vv(t){var n=_n(),a=Ke;if(a!==null)return mv(n,a,t);_n(),n=n.memoizedState,a=_n();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Hr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ve.updateQueue,n===null&&(n=Vu(),ve.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function gv(){return _n().memoizedState}function qu(t,n,a,r){var c=ni();ve.flags|=t,c.memoizedState=Hr(1|n,{destroy:void 0},a,r===void 0?null:r)}function Wu(t,n,a,r){var c=_n();r=r===void 0?null:r;var f=c.memoizedState.inst;Ke!==null&&r!==null&&gh(r,Ke.memoizedState.deps)?c.memoizedState=Hr(n,f,a,r):(ve.flags|=t,c.memoizedState=Hr(1|n,f,a,r))}function _v(t,n){qu(8390656,8,t,n)}function wh(t,n){Wu(2048,8,t,n)}function g1(t){ve.flags|=4;var n=ve.updateQueue;if(n===null)n=Vu(),ve.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function xv(t){var n=_n().memoizedState;return g1({ref:n,nextImpl:t}),function(){if((Fe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function yv(t,n){return Wu(4,2,t,n)}function Sv(t,n){return Wu(4,4,t,n)}function Mv(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Ev(t,n,a){a=a!=null?a.concat([t]):null,Wu(4,4,Mv.bind(null,n,t),a)}function Rh(){}function bv(t,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&gh(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Tv(t,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&gh(n,r[1]))return r[0];if(r=t(),tr){wn(!0);try{t()}finally{wn(!1)}}return a.memoizedState=[r,n],r}function Ch(t,n,a){return a===void 0||(La&1073741824)!==0&&(we&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=zg(),ve.lanes|=t,gs|=t,a)}function Av(t,n,a,r){return _i(a,n)?a:fs.current!==null?(t=Ch(t,a,r),_i(t,n)||(bn=!0),t):(La&106)===0||(La&1073741824)!==0&&(we&261930)===0?(bn=!0,t.memoizedState=a):(t=zg(),ve.lanes|=t,gs|=t,n)}function wv(t,n,a,r,c){var f=Zt.p;Zt.p=f!==0&&8>f?f:8;var y=Tt.T,A={};A.types=y!==null?y.types:null,Tt.T=A,Uh(t,!1,n,a);try{var H=c(),J=Tt.S;if(J!==null&&J(A,H),H!==null&&typeof H=="object"&&typeof H.then=="function"){var lt=h1(H,r);hl(t,n,lt,Ei(t))}else hl(t,n,r,Ei(t))}catch(gt){hl(t,n,{then:function(){},status:"rejected",reason:gt},Ei())}finally{Zt.p=f,y!==null&&A.types!==null&&(y.types=A.types),Tt.T=y}}function _1(){}function Dh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=Rv(t).queue;wv(t,c,n,G,a===null?_1:function(){return Cv(t),a(r)})}function Rv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:G,baseState:G,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:G},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Oa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Cv(t){var n=Rv(t);n.next===null&&(n=t.alternate.memoizedState),hl(t,n.next.queue,{},Ei())}function Nh(){return In(so)}function Dv(){return _n().memoizedState}function Nv(){return _n().memoizedState}function x1(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=Ei();t=us(a);var r=cs(n,t,a);r!==null&&(hi(r,n,a),rl(r,n,a)),n={cache:sh()},t.payload=n;return}n=n.return}}function y1(t,n,a){var r=Ei();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Yu(t)?Lv(n,a):(a=Kf(t,n,a,r),a!==null&&(hi(a,t,r),Ov(a,n,r)))}function Uv(t,n,a){var r=Ei();hl(t,n,a,r)}function hl(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Yu(t))Lv(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var y=n.lastRenderedState,A=f(y,a);if(c.hasEagerState=!0,c.eagerState=A,_i(A,y))return bu(t,n,c,0),en===null&&Eu(),!1}catch{}finally{}if(a=Kf(t,n,c,r),a!==null)return hi(a,t,r),Ov(a,n,r),!0}return!1}function Uh(t,n,a,r){if(r={lane:2,revertLane:Md(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Yu(t)){if(n)throw Error(s(479))}else n=Kf(t,a,r,2),n!==null&&hi(n,t,2)}function Yu(t){var n=t.alternate;return t===ve||n!==null&&n===ve}function Lv(t,n){Br=Hu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Ov(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}var ju={readContext:In,use:ku,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useLayoutEffect:vn,useInsertionEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useSyncExternalStore:vn,useId:vn,useHostTransitionStatus:vn,useFormState:vn,useActionState:vn,useOptimistic:vn,useMemoCache:vn,useCacheRefresh:vn,useEffectEvent:vn},zv={readContext:In,use:ku,useCallback:function(t,n){return ni().memoizedState=[t,n===void 0?null:n],t},useContext:In,useEffect:_v,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,qu(4194308,4,Mv.bind(null,n,t),a)},useLayoutEffect:function(t,n){return qu(4194308,4,t,n)},useInsertionEffect:function(t,n){qu(4,2,t,n)},useMemo:function(t,n){var a=ni();n=n===void 0?null:n;var r=t();if(tr){wn(!0);try{t()}finally{wn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=ni();if(a!==void 0){var c=a(n);if(tr){wn(!0);try{a(n)}finally{wn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=y1.bind(null,ve,t),[r.memoizedState,t]},useRef:function(t){var n=ni();return t={current:t},n.memoizedState=t},useState:function(t){t=Th(t);var n=t.queue,a=Uv.bind(null,ve,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Rh,useDeferredValue:function(t,n){var a=ni();return Ch(a,t,n)},useTransition:function(){var t=Th(!1);return t=wv.bind(null,ve,t.queue,!0,!1),ni().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ve,c=ni();if(Se){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),en===null)throw Error(s(349));(we&127)!==0||nv(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,_v(av.bind(null,r,f,t),[t]),r.flags|=2048,Hr(9,{destroy:void 0},iv.bind(null,r,f,a,n),null),a},useId:function(){var t=ni(),n=en.identifierPrefix;if(Se){var a=ra,r=sa;a=(r&~(1<<32-jn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=Gu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=d1++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Nh,useFormState:dv,useActionState:dv,useOptimistic:function(t){var n=ni();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Uh.bind(null,ve,!0,a),a.dispatch=n,[t,n]},useMemoCache:Mh,useCacheRefresh:function(){return ni().memoizedState=x1.bind(null,ve)},useEffectEvent:function(t){var n=ni(),a={impl:t};return n.memoizedState=a,function(){if((Fe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Pv={readContext:In,use:ku,useCallback:bv,useContext:In,useEffect:wh,useImperativeHandle:Ev,useInsertionEffect:yv,useLayoutEffect:Sv,useMemo:Tv,useReducer:Xu,useRef:gv,useState:function(){return Xu(Oa)},useDebugValue:Rh,useDeferredValue:function(t,n){var a=_n();return Av(a,Ke.memoizedState,t,n)},useTransition:function(){var t=Xu(Oa)[0],n=_n().memoizedState;return[typeof t=="boolean"?t:fl(t),n]},useSyncExternalStore:ev,useId:Dv,useHostTransitionStatus:Nh,useFormState:pv,useActionState:pv,useOptimistic:function(t,n){var a=_n();return ov(a,Ke,t,n)},useMemoCache:Mh,useCacheRefresh:Nv,useEffectEvent:xv},S1={readContext:In,use:ku,useCallback:bv,useContext:In,useEffect:wh,useImperativeHandle:Ev,useInsertionEffect:yv,useLayoutEffect:Sv,useMemo:Tv,useReducer:bh,useRef:gv,useState:function(){return bh(Oa)},useDebugValue:Rh,useDeferredValue:function(t,n){var a=_n();return Ke===null?Ch(a,t,n):Av(a,Ke.memoizedState,t,n)},useTransition:function(){var t=bh(Oa)[0],n=_n().memoizedState;return[typeof t=="boolean"?t:fl(t),n]},useSyncExternalStore:ev,useId:Dv,useHostTransitionStatus:Nh,useFormState:vv,useActionState:vv,useOptimistic:function(t,n){var a=_n();return Ke!==null?ov(a,Ke,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Mh,useCacheRefresh:Nv,useEffectEvent:xv};function Lh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:L({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Oh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=Ei(),c=us(r);c.payload=n,a!=null&&(c.callback=a),n=cs(t,c,r),n!==null&&(hi(n,t,r),rl(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=Ei(),c=us(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=cs(t,c,r),n!==null&&(hi(n,t,r),rl(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=Ei(),r=us(a);r.tag=2,n!=null&&(r.callback=n),n=cs(t,r,a),n!==null&&(hi(n,t,a),rl(n,t,a))}};function Iv(t,n,a,r,c,f,y){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,y):n.prototype&&n.prototype.isPureReactComponent?!Jo(a,r)||!Jo(c,f):!0}function Bv(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Oh.enqueueReplaceState(n,n.state,null)}function er(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=L({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Fv(t){Mu(t)}function Hv(t){console.error(t)}function Gv(t){Mu(t)}function Zu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Vv(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function zh(t,n,a){return a=us(a),a.tag=3,a.payload={element:null},a.callback=function(){Zu(t,n)},a}function kv(t){return t=us(t),t.tag=3,t}function Xv(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){Vv(n,a,r)}}var y=a.stateNode;y!==null&&typeof y.componentDidCatch=="function"&&(t.callback=function(){Vv(n,a,r),typeof c!="function"&&(_s===null?_s=new Set([this]):_s.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function M1(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ys(n,a,c,!0),a=Bn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Kn===null?vc():a.alternate===null&&gn===0&&(gn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===zu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),xd(t,r,c)),!1;case 22:return a.flags|=65536,r===zu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),xd(t,r,c)),!1}throw Error(s(435,a.tag))}return xd(t,r,c),vc(),!1}if(Se)return n=Bn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==eh&&(t=Error(s(422),{cause:r}),el(Ni(t,a)))):(r!==eh&&(n=Error(s(423),{cause:r}),el(Ni(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Ni(r,a),c=zh(t.stateNode,r,c),fh(t,c),gn!==4&&(gn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ni(f,a),yl===null?yl=[f]:yl.push(f),gn!==4&&(gn=2),n===null)return!0;r=Ni(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=zh(a.stateNode,r,t),fh(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(_s===null||!_s.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=kv(c),Xv(c,t,a,r),fh(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Ph=Error(s(461)),bn=!1;function Cn(t,n,a,r){n.child=t===null?j0(n,null,a,r):$s(n,t.child,a,r)}function qv(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var y={};for(var A in r)A!=="ref"&&(y[A]=r[A])}else y=r;return js(n),r=_h(t,n,a,y,f,c),A=xh(),t!==null&&!bn?(yh(t,n,c),za(t,n,c)):(Se&&A&&Ru(n),n.flags|=1,Cn(t,n,r,c),n.child)}function Wv(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!Qf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Yv(t,n,f,r,c)):(t=Au(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!Xh(t,c)){var y=f.memoizedProps;if(a=a.compare,a=a!==null?a:Jo,a(y,r)&&t.ref===n.ref)return za(t,n,c)}return n.flags|=1,t=Ca(f,r),t.ref=n.ref,t.return=n,n.child=t}function Yv(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(Jo(f,r)&&t.ref===n.ref)if(bn=!1,n.pendingProps=r=f,Xh(t,c))(t.flags&131072)!==0&&(bn=!0);else return n.lanes=t.lanes,za(t,n,c)}return Ih(t,n,a,r,c)}function jv(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Zv(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Lu(n,f!==null?f.cachePool:null),f!==null?Q0(n,f):dh(),J0(n);else return r=n.lanes=536870912,Zv(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Lu(n,f.cachePool),Q0(n,f),ds(),n.memoizedState=null):(t!==null&&Lu(n,null),dh(),ds());return Cn(t,n,c,a),n.child}function dl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Zv(t,n,a,r,c){var f=oh();return f=f===null?null:{parent:Mn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Lu(n,null),dh(),J0(n),t!==null&&Ys(t,n,r,!0),n.childLanes=c,null}function Ku(t,n){return n=Qu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Kv(t,n,a){return $s(n,t.child,null,a),t=Ku(n,n.pendingProps),t.flags|=2,xi(n),n.memoizedState=null,t}function E1(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Se){if(r.mode==="hidden")return t=Ku(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},dl(null,t);if(mh(n),(t=sn)?(t=M_(t,Oi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:is!==null?{id:sa,overflow:ra}:null,retryLane:536870912,hydrationErrors:null},a=L0(t),a.return=n,n.child=a,Ln=n,sn=null)):t=null,t===null)throw ss(n);return n.lanes=536870912,null}return Ku(n,r)}var f=t.memoizedState;if(f!==null){var y=f.dehydrated;if(mh(n),c)if(n.flags&256)n.flags&=-257,n=Kv(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(bn||Ys(t,n,a,!1),c=(a&t.childLanes)!==0,bn||c){if(fs.current===null){if(r=en,r!==null&&(y=ct(r,a),y!==0&&y!==f.retryLane))throw f.retryLane=y,ks(t,y),hi(r,t,y),Ph;vc()}n=Kv(t,n,a)}else t=f.treeContext,sn=Pi(y.nextSibling),Ln=n,Se=!0,as=null,Oi=!1,t!==null&&P0(n,t),n=Ku(n,r),n.flags|=134221824;return n}return t=Ca(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Gr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Ih(t,n,a,r,c){return js(n),a=_h(t,n,a,r,void 0,c),r=xh(),t!==null&&!bn?(yh(t,n,c),za(t,n,c)):(Se&&r&&Ru(n),n.flags|=1,Cn(t,n,a,c),n.child)}function Qv(t,n,a,r,c,f){return js(n),n.updateQueue=null,a=tv(n,r,a,c),$0(t),r=xh(),t!==null&&!bn?(yh(t,n,f),za(t,n,f)):(Se&&r&&Ru(n),n.flags|=1,Cn(t,n,a,f),n.child)}function Jv(t,n,a,r,c){if(js(n),n.stateNode===null){var f=Nr,y=a.contextType;typeof y=="object"&&y!==null&&(f=In(y)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Oh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},uh(n),y=a.contextType,f.context=typeof y=="object"&&y!==null?In(y):Nr,f.state=n.memoizedState,y=a.getDerivedStateFromProps,typeof y=="function"&&(Lh(n,a,y,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(y=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),y!==f.state&&Oh.enqueueReplaceState(f,f.state,null),ll(n,r,f,c),ol(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,H=er(a,A);f.props=H;var J=f.context,lt=a.contextType;y=Nr,typeof lt=="object"&&lt!==null&&(y=In(lt));var gt=a.getDerivedStateFromProps;lt=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||J!==y)&&Bv(n,f,r,y),ls=!1;var Z=n.memoizedState;f.state=Z,ll(n,r,f,c),ol(),J=n.memoizedState,A||Z!==J||ls?(typeof gt=="function"&&(Lh(n,a,gt,r),J=n.memoizedState),(H=ls||Iv(n,a,H,r,Z,J,y))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),f.props=r,f.state=J,f.context=y,r=H):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,ch(t,n),y=n.memoizedProps,lt=er(a,y),f.props=lt,gt=n.pendingProps,Z=f.context,J=a.contextType,H=Nr,typeof J=="object"&&J!==null&&(H=In(J)),A=a.getDerivedStateFromProps,(J=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(y!==gt||Z!==H)&&Bv(n,f,r,H),ls=!1,Z=n.memoizedState,f.state=Z,ll(n,r,f,c),ol();var at=n.memoizedState;y!==gt||Z!==at||ls||t!==null&&t.dependencies!==null&&Nu(t.dependencies)?(typeof A=="function"&&(Lh(n,a,A,r),at=n.memoizedState),(lt=ls||Iv(n,a,lt,r,Z,at,H)||t!==null&&t.dependencies!==null&&Nu(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,at,H),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,at,H)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||y===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),f.props=r,f.state=at,f.context=H,r=lt):(typeof f.componentDidUpdate!="function"||y===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||y===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Gr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=$s(n,t.child,null,c),n.child=$s(n,null,a,c)):Cn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=za(t,n,c),t}function $v(t,n,a,r){return qs(),n.flags|=256,Cn(t,n,a,r),n.child}var Bh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Fh(t){return{baseLanes:t,cachePool:V0()}}function Hh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=Mi),t}function tg(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,y;if((y=f)||(y=t!==null&&t.memoizedState===null?!1:(Fn.current&2)!==0),y&&(c=!0,n.flags&=-129),y=(n.flags&32)!==0,n.flags&=-33,t===null){if(Se){if(c?hs(n):ds(),(t=sn)?(t=M_(t,Oi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:is!==null?{id:sa,overflow:ra}:null,retryLane:536870912,hydrationErrors:null},a=L0(t),a.return=n,n.child=a,Ln=n,sn=null)):t=null,t===null)throw ss(n);return Fd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(ds(),c=n.mode,f=Qu({mode:"hidden",children:f},c),r=Xs(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Fh(a),r.childLanes=Hh(t,y,a),n.memoizedState=Bh,dl(null,r)):(hs(n),Gh(n,f))}var A=t.memoizedState;if(A!==null){var H=A.dehydrated;if(H!==null)return b1(t,n,f,y,r,H,A,a)}return c?(ds(),c=r.fallback,f=n.mode,A=t.child,H=A.sibling,r=Ca(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,H!==null?c=Ca(H,c):(c=Xs(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,dl(null,r),r=n.child,c=t.child.memoizedState,c===null?c=Fh(a):(f=c.cachePool,f!==null?(A=Mn._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=V0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=Hh(t,y,a),n.memoizedState=Bh,dl(t.child,r)):(hs(n),a=t.child,t=a.sibling,a=Ca(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(y=n.deletions,y===null?(n.deletions=[t],n.flags|=16):y.push(t)),n.child=a,n.memoizedState=null,a)}function Gh(t,n){return n=Qu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Qu(t,n){return t=li(22,t,null,n),t.lanes=0,t}function Ju(t,n,a){return $s(n,t.child,null,a),t=Gh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function b1(t,n,a,r,c,f,y,A){if(a)return n.flags&256?(hs(n),n.flags&=-257,Ju(t,n,A)):n.memoizedState!==null?(ds(),n.child=t.child,n.flags|=128,null):(ds(),f=c.fallback,y=n.mode,c=Qu({mode:"visible",children:c.children},y),f=Xs(f,y,A,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,$s(n,t.child,null,A),c=n.child,c.memoizedState=Fh(A),c.childLanes=Hh(t,r,A),n.memoizedState=Bh,dl(null,c));if(hs(n),Fd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var H=r.dgst;return r=H,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,el({value:c,source:null,stack:null})),Ju(t,n,A)}if(bn||Ys(t,n,A,!1),r=(A&t.childLanes)!==0,bn||r){if(fs.current!==null)return Ju(t,n,A);if(r=en,r!==null&&(c=ct(r,A),c!==0&&c!==y.retryLane))throw y.retryLane=c,ks(t,c),hi(r,t,c),Ph;return Bd(f)||vc(),Ju(t,n,A)}return Bd(f)?(n.flags|=192,n.child=t.child,null):(t=y.treeContext,sn=Pi(f.nextSibling),Ln=n,Se=!0,as=null,Oi=!1,t!==null&&P0(n,t),n=Gh(n,c.children),n.flags|=134221824,n)}function eg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Du(t.return,n,a)}function ng(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Fu(a)===null&&(n=t),t=t.sibling}return n}function $u(t,n,a,r,c,f){var y=t.memoizedState;y===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(y.isBackwards=n,y.rendering=null,y.renderingStartTime=0,y.last=r,y.tail=a,y.tailMode=c,y.treeForkCount=f)}function Vh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function kh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var y=Fn.current;if(n.flags&128)return ul(n,y),null;var A=(y&2)!==0;if(A?(y=y&1|2,n.flags|=128):y&=1,ul(n,y),c==="backwards"&&t!==null?(Vh(t),Cn(t,n,r,a),Vh(t)):Cn(t,n,r,a),r=Se?tl:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&eg(t,a,n);else if(t.tag===19)eg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=ng(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,Vh(n)),$u(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&Fu(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}$u(n,!0,a,null,f,r);break;case"together":$u(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=ng(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),$u(n,!1,c,a,f,r)}return n.child}function ig(t,n,a){var r=n.pendingProps;return rs(n,n.type,r.value),Cn(t,n,r.children,a),n.child}function za(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),gs|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ys(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=Ca(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=Ca(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function Xh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Nu(t)))}function T1(t,n,a){switch(n.tag){case 3:B(n,n.stateNode.containerInfo),rs(n,Mn,t.memoizedState.cache),qs();break;case 27:case 5:ot(n);break;case 4:B(n,n.stateNode.containerInfo);break;case 10:rs(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,mh(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return hs(n),n.flags|=128,null;r=Ys(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?tg(t,n,a):(hs(n),t=za(t,n,a),t!==null?t.sibling:null)}hs(n);break;case 19:if(n.flags&128)return kh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ys(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return kh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),ul(n,Fn.current),r)break;return null;case 22:return n.lanes=0,jv(t,n,a,n.pendingProps);case 24:rs(n,Mn,t.memoizedState.cache)}return za(t,n,a)}function ag(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)bn=!0;else{if(!Xh(t,a)&&(n.flags&128)===0)return bn=!1,T1(t,n,a);bn=(t.flags&131072)!==0}else bn=!1,Se&&(n.flags&1048576)!==0&&z0(n,tl,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Qs(n.elementType),n.type=t,typeof t=="function")Qf(t)?(r=er(t,r),n.tag=1,n=Jv(null,n,t,r,a)):(n.tag=0,n=Ih(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===W){n.tag=11,n=qv(null,n,t,r,a);break t}else if(c===xt){n.tag=14,n=Wv(null,n,t,r,a);break t}else if(c===Y){n.tag=10,n.type=t,n=ig(null,n,a);break t}}throw n=zt(t)||t,Error(s(306,n,""))}}return n;case 0:return Ih(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=er(r,n.pendingProps),Jv(t,n,r,c,a);case 3:t:{if(B(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,ch(t,n),ll(n,r,null,a);var y=n.memoizedState;if(r=y.cache,rs(n,Mn,r),r!==f.cache&&ah(n,[Mn],a,!0),ol(),r=y.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:y.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=$v(t,n,r,a);break t}else if(r!==c){c=Ni(Error(s(424)),n),el(c),n=$v(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(sn=Pi(t.firstChild),Ln=n,Se=!0,as=null,Oi=!0,a=j0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(qs(),r===c){n=za(t,n,a);break t}Cn(t,n,r,a)}n=n.child}return n;case 26:return Gr(t,n),t===null?(a=C_(n.type,null,n.pendingProps,null))?n.memoizedState=a:Se||(n.stateNode=l_(n.type,n.pendingProps,tn.current,n)):n.memoizedState=C_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ot(n),t===null&&Se&&(r=n.stateNode=T_(n.type,n.pendingProps,tn.current),Ln=n,Oi=!0,c=sn,Ss(n.type)?(Hd=c,sn=Pi(r.firstChild)):sn=c),Cn(t,n,n.pendingProps.children,a),Gr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Se&&((c=r=sn)&&(r=xM(r,n.type,n.pendingProps,Oi),r!==null?(n.stateNode=r,Ln=n,sn=Pi(r.firstChild),Oi=!1,c=!0):c=!1),c||ss(n)),ot(n),c=n.type,f=n.pendingProps,y=t!==null?t.memoizedProps:null,r=f.children,Nd(c,f)?r=null:y!==null&&Nd(c,y)&&(n.flags|=32),n.memoizedState!==null&&(c=_h(t,n,p1,null,null,a),so._currentValue=c),Gr(t,n),Cn(t,n,r,a),n.child;case 6:return t===null&&Se&&((t=a=sn)&&(a=yM(a,n.pendingProps,Oi),a!==null?(n.stateNode=a,Ln=n,sn=null,t=!0):t=!1),t||ss(n)),null;case 13:return tg(t,n,a);case 4:return B(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=$s(n,null,r,a):Cn(t,n,r,a),n.child;case 11:return qv(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Gr(t,n),Cn(t,n,r,a),n.child;case 8:return Cn(t,n,n.pendingProps.children,a),n.child;case 12:return Cn(t,n,n.pendingProps.children,a),n.child;case 10:return ig(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,js(n),c=In(c),r=r(c),n.flags|=1,Cn(t,n,r,a),n.child;case 14:return Wv(t,n,n.type,n.pendingProps,a);case 15:return Yv(t,n,n.type,n.pendingProps,a);case 19:return kh(t,n,a);case 31:return E1(t,n,a);case 22:return jv(t,n,a,n.pendingProps);case 24:return js(n),r=In(Mn),t===null?(c=oh(),c===null&&(c=en,f=sh(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},uh(n),rs(n,Mn,c)):((t.lanes&a)!==0&&(ch(t,n),ll(n,null,null,a),ol()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),rs(n,Mn,r)):(r=f.cache,rs(n,Mn,r),r!==c.cache&&ah(n,[Mn],a,!0))),Cn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:Se&&Ru(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Gr(t,n),Cn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Pa(t){t.flags|=4}function qh(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?L_(n,r):L_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Fg())t.flags|=8192;else throw Js=zu,lh}else t.flags&=-16777217}function sg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!O_(n))if(Fg())t.flags|=8192;else throw Js=zu,lh}function tc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?hu():536870912,t.lanes|=n,Wr|=n)}function pl(t,n){if(!Se)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function rn(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function A1(t,n,a){var r=n.pendingProps;switch(th(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(n),null;case 1:return rn(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ua(Mn),R(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Or(n)?Pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,nh())),rn(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(Pa(n),f!==null?(rn(n),sg(n,f)):(rn(n),qh(n,c,null,r,a))):f?f!==t.memoizedState?(Pa(n),rn(n),sg(n,f)):(rn(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Pa(n),rn(n),qh(n,c,t,r,a)),null;case 27:if(vt(n),a=tn.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return rn(n),n.subtreeFlags&=-33554433,null}t=Vt.current,Or(n)?I0(n):(t=T_(c,r,a),n.stateNode=t,Pa(n))}return rn(n),n.subtreeFlags&=-33554433,null;case 5:if(vt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return rn(n),n.subtreeFlags&=-33554433,null}if(f=Vt.current,Or(n))I0(n);else{var y=Tl(tn.current);switch(f){case 1:f=y.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=y.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=y.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=y.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?y.createElement("select",{is:r.is}):y.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?y.createElement(c,{is:r.is}):y.createElement(c)}}f[Ut]=n,f[Yt]=r;t:for(y=n.child;y!==null;){if(y.tag===5||y.tag===6)f.appendChild(y.stateNode);else if(y.tag!==4&&y.tag!==27&&y.child!==null){y.child.return=y,y=y.child;continue}if(y===n)break t;for(;y.sibling===null;){if(y.return===null||y.return===n)break t;y=y.return}y.sibling.return=y.return,y=y.sibling}n.stateNode=f;t:switch(Gn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Pa(n)}}return rn(n),n.subtreeFlags&=-33554433,qh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=tn.current,Or(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=Ln,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||a_(t.nodeValue,a)),t||ss(n,!0)}else t=Tl(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return rn(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Or(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else qs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;rn(n),t=!1}else a=nh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(xi(n),n):(xi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return rn(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Or(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Ut]=n}else qs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;rn(n),c=!1}else c=nh(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(xi(n),n):(xi(n),null)}return xi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),tc(n,n.updateQueue),rn(n),null);case 4:return R(),t===null&&Ad(n.stateNode.containerInfo),n.flags|=67108864,rn(n),null;case 10:return Ua(n.type),rn(n),null;case 19:if(vh(n),r=n.memoizedState,r===null)return rn(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)pl(r,!1);else{if(gn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=Fu(t),f!==null){for(n.flags|=128,pl(r,!1),t=f.updateQueue,n.updateQueue=t,tc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)U0(a,t),a=a.sibling;return ul(n,Fn.current&1|2),Se&&Da(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&X()>hc&&(n.flags|=128,c=!0,pl(r,!1),n.lanes=4194304)}else{if(!c)if(t=Fu(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,tc(n,t),pl(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!Se)return rn(n),null}else 2*X()-r.renderingStartTime>hc&&a!==536870912&&(n.flags|=128,c=!0,pl(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=X(),t.sibling=null,f=Fn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||Se?ul(n,f):(a=f,oe(Bn,n),oe(Fn,a),Kn===null&&(Kn=n)),Se&&Da(n,r.treeForkCount),t}return rn(n),null;case 22:case 23:return xi(n),ph(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(rn(n),n.subtreeFlags&6&&(n.flags|=8192)):rn(n),a=n.updateQueue,a!==null&&tc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Pt(Ks),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ua(Mn),rn(n),null;case 25:return null;case 30:return n.flags|=33554432,rn(n),null}throw Error(s(156,n.tag))}function w1(t,n){switch(th(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ua(Mn),R(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return vt(n),null;case 31:if(n.memoizedState!==null){if(xi(n),n.alternate===null)throw Error(s(340));qs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(xi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));qs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return vh(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return R(),null;case 10:return Ua(n.type),null;case 22:case 23:return xi(n),ph(),t!==null&&Pt(Ks),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ua(Mn),null;case 25:return null;default:return null}}function rg(t,n){switch(th(n),n.tag){case 3:Ua(Mn),R();break;case 26:case 27:case 5:vt(n);break;case 4:R();break;case 31:n.memoizedState!==null&&xi(n);break;case 13:xi(n);break;case 19:vh(n);break;case 10:Ua(n.type);break;case 22:case 23:xi(n),ph(),t!==null&&Pt(Ks);break;case 24:Ua(Mn)}}function ml(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,y=a.inst;r=f(),y.destroy=r}a=a.next}while(a!==c)}}catch(A){qe(n,n.return,A)}}function ps(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var y=r.inst,A=y.destroy;if(A!==void 0){y.destroy=void 0,c=n;var H=a,J=A;try{J()}catch(lt){qe(c,H,lt)}}}r=r.next}while(r!==f)}}catch(lt){qe(n,n.return,lt)}}function og(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{K0(n,a)}catch(r){qe(t,t.return,r)}}}function lg(t,n,a){a.props=er(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){qe(t,n,r)}}function oa(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=wa(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=m_(f)),r=c.ref;break;case 7:if(t.stateNode===null){var y=new bi(t);v(t.child,!1,gM,y,void 0,void 0),t.stateNode=y}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){qe(t,n,A)}}function Hn(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){qe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){qe(t,n,c)}else a.current=null}function ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)S_(t.stateNode,n[a])}function ug(t){for(var n=t.return;n!==null&&(Yh(n)&&S_(t.stateNode,n.stateNode),!Wh(n));)n=n.return}function vl(t){for(var n=t.return;n!==null&&(Yh(n)&&_M(t.stateNode,n.stateNode),!Wh(n));)n=n.return}function Wh(t){return t.tag===5||t.tag===3||t.tag===27}function Yh(t){return t&&t.tag===7&&t.stateNode!==null}function jh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){qe(t,t.return,c)}}function Zh(t,n,a){try{var r=t.stateNode;$1(r,t.type,a,n),r[Yt]=n}catch(c){qe(t,t.return,c)}}function cg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ss(t.type)||t.tag===4}function Kh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||cg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ss(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Qh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=aa)),ec(t,r),ze=!0;else if(c!==4&&(c===27&&(ec(t,r),r=null,Ss(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Qh(t,n,a,r),t=t.sibling;t!==null;)Qh(t,n,a,r),t=t.sibling}function nc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),ec(t,r),ze=!0;else if(c!==4&&(c===27&&(ec(t,r),r=null,Ss(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(nc(t,n,a,r),t=t.sibling;t!==null;)nc(t,n,a,r),t=t.sibling}function fg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Gn(n,r,a),n[Ut]=t,n[Yt]=a}catch(f){qe(t,t.return,f)}}var ic=!1,yi=null;function hg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(ic=!0)}var la=null;function dg(){var t=la;return la=null,t}var ui=0;function Vr(t,n,a,r,c){return ui=0,pg(t.child,n,a,r,c)}function pg(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var y=t.stateNode;if(r!==null){var A=Od(y);r.push(A),A.view&&(f=!0)}else f||Od(y).view&&(f=!0);ic=!0,d_(y,ui===0?n:n+"_"+ui,a),ui++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||pg(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function ua(t,n){for(;t!==null;)t.tag===5?p_(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ua(t.child,n)),t=t.sibling}function ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(ac(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=Ra(n.default,n.share),n!=="none"&&(Vr(t,a,n,null,!1)||ua(t.child,!1))}t=t.sibling}}function Jh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=wa(r,a),f=Ra(r.default,a.paired?r.share:r.enter);f!=="none"?Vr(t,c,f,null,!1)?(ac(t),a.paired||n||Kr(t,r.onEnter)):ua(t.child,!1):ac(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Jh(t,n),t=t.sibling;else ac(t)}function $h(t){if(yi!==null&&yi.size!==0){var n=yi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=Ra(a.default,a.share);if(f!=="none"&&(Vr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Kr(t,a.onShare)):ua(t.child,!1)),n.delete(r),n.size===0)break}}}$h(t)}t=t.sibling}}}function td(t){if(t.tag===30){var n=t.memoizedProps,a=wa(n,t.stateNode),r=yi!==null?yi.get(a):void 0,c=Ra(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Vr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,yi.delete(a),Kr(t,n.onShare)):Kr(t,n.onExit):ua(t.child,!1)),yi!==null&&$h(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)td(t),t=t.sibling;else yi!==null&&$h(t)}function mg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=wa(n,t.stateNode);n=Ra(n.default,n.update),t.flags&=-5,n!=="none"&&Vr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&mg(t);t=t.sibling}}function ed(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ua(t.child,!1))}ed(t)}t=t.sibling}}function sc(t){if(t.tag===30)t.stateNode.paired=null,ua(t.child,!1),ed(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)sc(t),t=t.sibling;else ed(t)}function vg(t){for(t=t.child;t!==null;)t.tag===30?ua(t.child,!1):(t.subtreeFlags&33554432)!==0&&vg(t),t=t.sibling}function nd(t,n,a,r,c,f,y){for(var A=!1;n!==null;){if(n.tag===5){var H=n.stateNode;if(f!==null&&ui<f.length){var J=f[ui],lt=Od(H);(J.view||lt.view)&&(A=!0);var gt;if(gt=(t.flags&4)===0)if(lt.clip)gt=!0;else{gt=J.rect;var Z=lt.rect;gt=gt.y!==Z.y||gt.x!==Z.x||gt.height!==Z.height||gt.width!==Z.width}gt&&(t.flags|=4),lt.abs?lt=!J.abs:(J=J.rect,lt=lt.rect,lt=J.height!==lt.height||J.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&d_(H,ui===0?a:a+"_"+ui,c),A&&(t.flags&4)!==0||(la===null&&(la=[]),la.push(H,ui===0?r:r+"_"+ui,n.memoizedProps)),ui++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&y?t.flags|=n.flags&32:nd(t,n.child,a,r,c,f,y)&&(A=!0));n=n.sibling}return A}function gg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=wa(a,r),f=Ra(a.default,a.update),y;y=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;ui=0,c=nd(r,A,c,c,f,y,!1),(t.flags&4)!==0&&c&&Kr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&gg(t);t=t.sibling}}var On=!1,Ve=!1,ca=!1,id=!1,_g=typeof WeakSet=="function"?WeakSet:Set,zn=null,fa=!1,gl=!1,rc=!1,ad=!1;function R1(t,n,a){if(t=t.containerInfo,Cd=ro,t=M0(t),Xf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,y=c.focusNode;c=c.focusOffset;try{r.nodeType,y.nodeType}catch{r=null;break t}var A=0,H=-1,J=-1,lt=0,gt=0,Z=t,at=null;e:for(;;){for(var Ot;Z!==r||f!==0&&Z.nodeType!==3||(H=A+f),Z!==y||c!==0&&Z.nodeType!==3||(J=A+c),Z.nodeType===3&&(A+=Z.nodeValue.length),(Ot=Z.firstChild)!==null;)at=Z,Z=Ot;for(;;){if(Z===t)break e;if(at===r&&++lt===f&&(H=A),at===y&&++gt===c&&(J=A),(Ot=Z.nextSibling)!==null)break;Z=at,at=Z.parentNode}Z=Ot}r=H===-1||J===-1?null:{start:H,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(Dd={focusedElem:t,selectionRange:r},ro=!1,a=(a&335544064)===a,zn=n,n=a?9270:1024;zn!==null;){if(t=zn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&td(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&hg(t),oc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&td(r),oc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&hg(t),oc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,zn=r):(a&&mg(t),oc(a))}}yi=null}function oc(t){for(;zn!==null;){var n=zn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var y=er(n.type,c);a=f.getSnapshotBeforeUpdate(y,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(A){qe(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Id(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Id(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=wa(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=Ra(c.default,c.update),c!=="none"&&Vr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,zn=r;break}zn=n.return}}function xg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ha(t,a),r&4&&ml(5,a);break;case 1:if(ha(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(y){qe(a,a.return,y)}else{var c=er(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(y){qe(a,a.return,y)}}r&64&&og(a),r&512&&oa(a,a.return);break;case 3:if(ha(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{K0(t,n)}catch(y){qe(a,a.return,y)}}break;case 27:n===null&&r&4&&fg(a);case 26:case 5:ha(t,a),n===null&&r&4&&jh(a),r&512&&oa(a,a.return);break;case 12:ha(t,a);break;case 31:ha(t,a),r&4&&Eg(t,a);break;case 13:ha(t,a),r&4&&bg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=H1.bind(null,a),SM(t,a))));break;case 22:if(r=a.memoizedState!==null||On,!r){var f=n!==null&&n.memoizedState!==null||Ve;n=On,c=Ve,On=r,(Ve=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),ji(t,a,r)):ha(t,a),On=n,Ve=c}break;case 30:ha(t,a),r&512&&oa(a,a.return);break;case 7:r&512&&oa(a,a.return);default:ha(t,a)}}function sd(t,n){for(t=t.child;t!==null;)yg(t,n),t=t.sibling}function yg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,y=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=y==null||typeof y=="boolean"?"":(""+y).trim()}}catch(H){qe(t,t.return,H)}rd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,ze=!0}catch(H){qe(t,t.return,H)}break;case 18:try{var A=t.stateNode;n?h_(A,!0):h_(t.stateNode,!1)}catch(H){qe(t,t.return,H)}break;case 22:case 23:t.memoizedState===null&&sd(t,n);break;default:sd(t,n)}}function rd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:yg(a,r);break t;case 22:a.memoizedState===null&&rd(a,r);break t;default:rd(a,r)}}t=t.sibling}}function Sg(t){var n=t.alternate;n!==null&&(t.alternate=null,Sg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ie(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var fn=null,ci=!1;function Wi(t,n,a){for(a=a.child;a!==null;)Mg(t,n,a),a=a.sibling}function Mg(t,n,a){if(hn&&typeof hn.onCommitFiberUnmount=="function")try{hn.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Ve||Hn(a,n),Wi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ve&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ve||Hn(a,n),vl(a);var r=fn,c=ci;Ss(a.type)&&(fn=a.stateNode,ci=!1),Wi(t,n,a),A_(a.stateNode,a.type,a.memoizedProps),fn=r,ci=c;break;case 5:Ve||Hn(a,n),vl(a);case 6:if(a.tag===6&&vl(a),r=fn,c=ci,fn=null,Wi(t,n,a),fn=r,ci=c,fn!==null)if(ci)try{(fn.nodeType===9?fn.body:fn.nodeName==="HTML"?fn.ownerDocument.body:fn).removeChild(a.stateNode),ze=!0}catch(f){qe(a,n,f)}else try{fn.removeChild(a.stateNode),ze=!0}catch(f){qe(a,n,f)}break;case 18:fn!==null&&(ci?(t=fn,f_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),oo(t)):f_(fn,a.stateNode));break;case 4:r=fn,c=ci,fn=a.stateNode.containerInfo,ci=!0,Wi(t,n,a),fn=r,ci=c;break;case 0:case 11:case 14:case 15:ps(2,a,n),Ve||ps(4,a,n),Wi(t,n,a);break;case 1:Ve||(Hn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&lg(a,n,r)),Wi(t,n,a);break;case 21:Wi(t,n,a);break;case 22:Ve=(r=Ve)||a.memoizedState!==null,Wi(t,n,a),Ve=r;break;case 30:Hn(a,n),Wi(t,n,a);break;case 7:Ve||Hn(a,n),Wi(t,n,a);break;default:Wi(t,n,a)}}function Eg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{oo(t)}catch(a){qe(n,n.return,a)}}}function bg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{oo(t)}catch(a){qe(n,n.return,a)}}function C1(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new _g),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new _g),n;default:throw Error(s(435,t.tag))}}function lc(t,n){var a=C1(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=G1.bind(null,t,r);r.then(c,c)}})}function ii(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],y=t,A=n,H=A;t:for(;H!==null;){switch(H.tag){case 27:if(Ss(H.type)){fn=H.stateNode,ci=!1;break t}break;case 5:fn=H.stateNode,ci=!1;break t;case 3:case 4:fn=H.stateNode.containerInfo,ci=!0;break t}H=H.return}if(fn===null)throw Error(s(160));Mg(y,A,f),fn=null,ci=!1,y=f.alternate,y!==null&&(y.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Tg(n,t,a),n=n.sibling}var Yi=null;function Tg(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var y=r[f];y.ref.impl=y.nextImpl}ii(n,t,a),ai(t),c&4&&(ps(3,t,t.return),ml(3,t),ps(5,t,t.return));break;case 1:ii(n,t,a),ai(t),c&512&&(Ve||r===null||Hn(r,r.return)),c&64&&On&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Yi,ii(n,t,a),ai(t),c&512&&(Ve||r===null||Hn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(On)t.stateNode=l_(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ie]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Gn(r,n,a),r[Ut]=t,Oe(r),n=r;break t;case"link":if(f=U_("link","href",c).get(n+(a.href||""))){for(y=0;y<f.length;y++)if(r=f[y],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(y,1);break e}}r=c.createElement(n),Gn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=U_("meta","content",c).get(n+(a.content||""))){for(y=0;y<f.length;y++)if(r=f[y],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(y,1);break e}}r=c.createElement(n),Gn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,Oe(r),n=r}t.stateNode=n}else On||Xd(f,t.type,t.stateNode);else t.stateNode=N_(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Ve||n.parentNode.removeChild(n)):c.count--,a===null?On||Xd(f,t.type,t.stateNode):N_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Zh(t,t.memoizedProps,r.memoizedProps);break;case 27:ii(n,t,a),ai(t),c&512&&(Ve||r===null||Hn(r,r.return)),r!==null&&c&4&&Zh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ca,ca=!1,ii(n,t,a),ca=f,ai(t),c&512&&(Ve||r===null||Hn(r,r.return)),t.flags&32){n=t.stateNode;try{br(n,""),ze=!0}catch(lt){qe(t,t.return,lt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Zh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(id=!0);break;case 6:if(ii(n,t,a),ai(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,ze=!0}catch(lt){qe(t,t.return,lt)}}break;case 3:if(ze=!1,Ec=null,f=Yi,Yi=Al(n.containerInfo),ii(n,t,a),Yi=f,ai(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{oo(n.containerInfo)}catch(lt){qe(t,t.return,lt)}id&&(id=!1,Ag(t)),ze=!1;break;case 4:c=ca,ca=On,r=Wm(),f=Yi,Yi=Al(t.stateNode.containerInfo),ii(n,t,a),ai(t),Yi=f,ze&&gl&&(rc=!0),ze=r,ca=c;break;case 12:ii(n,t,a),ai(t);break;case 31:ii(n,t,a),ai(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,lc(t,n)));break;case 13:ii(n,t,a),ai(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(fc=X()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,lc(t,n)));break;case 22:f=t.memoizedState!==null,y=r!==null&&r.memoizedState!==null;var A=On,H=Ve,J=ca;On=A||f,ca=J||f,Ve=H||y,ii(n,t,a),Ve=H,ca=J,On=A,ai(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||y||On||Ve||(n=y||Ve,a=On,r=Ve,On=f||On,Ve=n,ms(t,2),On=a,Ve=r),!f&&ca||sd(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,lc(t,a))));break;case 19:ii(n,t,a),ai(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,lc(t,n)));break;case 30:c&512&&(Ve||r===null||Hn(r,r.return)),c=Wm(),f=gl,y=(a&335544064)===a,A=t.memoizedProps,gl=y&&Ra(A.default,A.update)!=="none",ii(n,t,a),ai(t),y&&r!==null&&ze&&(t.flags|=4),gl=f,ze=c;break;case 21:break;case 7:c&512&&(Ve||r===null||Hn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:ii(n,t,a),ai(t)}}function ai(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(cg(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(Yh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Wh(c))break;c=c.return}var y=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,H=Kh(t);nc(t,H,A,y);break;case 5:var J=a.stateNode;a.flags&32&&(br(J,""),a.flags&=-33);var lt=Kh(t);nc(t,lt,J,y);break;case 3:case 4:var gt=a.stateNode.containerInfo,Z=Kh(t);Qh(t,Z,gt,y);break;default:throw Error(s(161))}}catch(at){qe(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Ag(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Ag(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,ro=!0,n.reset(),ro=!1),t=t.sibling}}function kr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)wg(n,t),n=n.sibling;else gg(n)}function wg(t,n){var a=t.alternate;if(a===null)Jh(t,!1);else switch(t.tag){case 3:if(ad=fa=!1,dg(),kr(n,t),!fa&&!rc){if(t=la,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];p_(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ad=!0}la=null;break;case 5:kr(n,t);break;case 4:r=fa,fa=!1,kr(n,t),fa&&(rc=!0),fa=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?Jh(t,!1):kr(n,t));break;case 30:r=fa,c=dg(),fa=!1,kr(n,t),fa&&(t.flags|=4);var f=t.memoizedProps,y=t.stateNode;n=wa(f,y),y=wa(a.memoizedProps,y);var A=Ra(f.default,f.update);A==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ui=0,n=nd(t,a,n,y,A,f,!0),ui!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Kr(t,t.memoizedProps.onUpdate),la=c):c!==null&&(c.push.apply(c,la),la=c),fa=(t.flags&32)!==0?!0:r;break;default:kr(n,t)}}function ha(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)xg(t,n.alternate,n),n=n.sibling}function ms(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ps(4,a,a.return),ms(a,r);break;case 1:Hn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&lg(a,a.return,c),ms(a,r);break;case 27:(r&2)!==0&&A_(a.stateNode,a.type,a.memoizedProps);case 5:Hn(a,a.return),a.tag!==5&&a.tag!==27||vl(a),ms(a,r);break;case 6:vl(a);break;case 26:Hn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Ve||c.parentNode.removeChild(c),ms(a,r);break;case 22:a.memoizedState===null&&ms(a,r);break;case 30:Hn(a,a.return),ms(a,r);break;case 7:Hn(a,a.return);default:ms(a,r)}t=t.sibling}}function ji(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,y=f.flags,A=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:ji(c,f,a),ml(4,f);break;case 1:if(ji(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(lt){qe(r,r.return,lt)}if(r=f,c=r.updateQueue,c!==null){var H=r.stateNode;try{var J=c.shared.hiddenCallbacks;if(J!==null)for(c.shared.hiddenCallbacks=null,c=0;c<J.length;c++)Z0(J[c],H)}catch(lt){qe(r,r.return,lt)}}A&&y&64&&og(f),oa(f,f.return);break;case 27:(a&2)!==0&&fg(f);case 5:f.tag!==5&&f.tag!==27||ug(f),ji(c,f,a),A&&r===null&&y&4&&jh(f),oa(f,f.return);break;case 6:ug(f);break;case 26:H=f.stateNode,f.memoizedState!==null||H===null||On||Xd(Al(H.ownerDocument),f.type,H),ji(c,f,a),A&&r===null&&y&4&&jh(f),oa(f,f.return);break;case 12:ji(c,f,a);break;case 31:ji(c,f,a),A&&y&4&&Eg(c,f);break;case 13:ji(c,f,a),A&&y&4&&bg(c,f);break;case 22:f.memoizedState===null&&ji(c,f,a),oa(f,f.return);break;case 30:ji(c,f,a),oa(f,f.return);break;case 7:oa(f,f.return);default:ji(c,f,a)}n=n.sibling}}function od(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&nl(a))}function ld(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&nl(t))}function zi(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Rg(t,n,a,r),n=n.sibling;else c&&vg(n)}function Rg(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&sc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:zi(t,n,a,r),f&2048&&ml(9,n);break;case 1:zi(t,n,a,r);break;case 3:zi(t,n,a,r),c&&ad&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&nl(f)));break;case 12:if(f&2048){zi(t,n,a,r),f=n.stateNode;try{var y=n.memoizedProps,A=y.id,H=y.onPostCommit;typeof H=="function"&&H(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){qe(n,n.return,J)}}else zi(t,n,a,r);break;case 31:zi(t,n,a,r);break;case 13:zi(t,n,a,r);break;case 23:break;case 22:y=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&sc(A),y._visibility&2?zi(t,n,a,r):_l(t,n)):(c&&A!==null&&A.memoizedState!==null&&sc(n),y._visibility&2?zi(t,n,a,r):(y._visibility|=2,Xr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&od(A,n);break;case 24:zi(t,n,a,r),f&2048&&ld(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ua(f.child,!0),ua(n.child,!0))),zi(t,n,a,r);break;default:zi(t,n,a,r)}}function Xr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,y=n,A=a,H=r,J=y.flags;switch(y.tag){case 0:case 11:case 15:Xr(f,y,A,H,c),ml(8,y);break;case 23:break;case 22:var lt=y.stateNode;y.memoizedState!==null?lt._visibility&2?Xr(f,y,A,H,c):_l(f,y):(lt._visibility|=2,Xr(f,y,A,H,c)),c&&J&2048&&od(y.alternate,y);break;case 24:Xr(f,y,A,H,c),c&&J&2048&&ld(y.alternate,y);break;default:Xr(f,y,A,H,c)}n=n.sibling}}function _l(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:_l(a,r),c&2048&&od(r.alternate,r);break;case 24:_l(a,r),c&2048&&ld(r.alternate,r);break;default:_l(a,r)}n=n.sibling}}var nr=8192;function ir(t,n,a){if(t.subtreeFlags&nr)for(t=t.child;t!==null;)Cg(t,n,a),t=t.sibling}function Cg(t,n,a){switch(t.tag){case 26:ir(t,n,a),t.flags&nr&&(t.memoizedState!==null?zM(a,Yi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&P_(a,t)));break;case 5:ir(t,n,a),t.flags&nr&&(t=t.stateNode,(n&335544128)===n&&P_(a,t));break;case 3:case 4:var r=Yi;Yi=Al(t.stateNode.containerInfo),ir(t,n,a),Yi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=nr,nr=16777216,ir(t,n,a),nr=r):ir(t,n,a));break;case 30:if((t.flags&nr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,yi===null&&(yi=new Map),yi.set(r,c)}ir(t,n,a);break;default:ir(t,n,a)}}function Dg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function xl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];zn=r,Ug(r,t)}Dg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ng(t),t=t.sibling}function Ng(t){switch(t.tag){case 0:case 11:case 15:xl(t),t.flags&2048&&ps(9,t,t.return);break;case 3:xl(t);break;case 12:xl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,uc(t)):xl(t);break;default:xl(t)}}function uc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];zn=r,Ug(r,t)}Dg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ps(8,n,n.return),uc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,uc(n));break;default:uc(n)}t=t.sibling}}function Ug(t,n){for(;zn!==null;){var a=zn;switch(a.tag){case 0:case 11:case 15:ps(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:nl(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,zn=r;else t:for(a=t;zn!==null;){r=zn;var c=r.sibling,f=r.return;if(Sg(r),r===a){zn=null;break t}if(c!==null){c.return=f,zn=c;break t}zn=f}}}var D1={getCacheForType:function(t){var n=In(Mn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return In(Mn).controller.signal}},N1=typeof WeakMap=="function"?WeakMap:Map,Fe=0,en=null,be=null,we=0,Xe=0,Si=null,vs=!1,qr=!1,ud=!1,Ia=0,gn=0,gs=0,ar=0,cc=0,Mi=0,Wr=0,yl=null,fi=null,cd=!1,fc=0,Lg=0,hc=1/0,dc=null,_s=null,dn=0,Zi=null,sr=null,da=0,fd=0,hd=null,Og=null,Yr=null,jr=null,Zr=null,Sl=0,pc=null;function Ei(){return(Fe&2)!==0&&we!==0?we&-we:Tt.T!==null?Md():At()}function zg(){if(Mi===0)if((we&536870912)===0||Se){var t=ba;ba<<=1,(ba&3932160)===0&&(ba=262144),Mi=t}else Mi=536870912;return t=Bn.current,t!==null&&(t.flags|=32),Mi}function Kr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=m_(wa(t.memoizedProps,a))),jr===null&&(jr=[]),jr.push(n.bind(null,r))}}function hi(t,n,a){(t===en&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)&&(Qr(t,0),xs(t,we,Mi,!1)),Hs(t,a),((Fe&2)===0||t!==en)&&(t===en&&((Fe&2)===0&&(ar|=a),gn===4&&xs(t,we,Mi,!1)),pa(t))}function Pg(t,n,a){if((Fe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||$a(t,n),c=r?O1(t,n):pd(t,n,!0),f=r;do{if(c===0){qr&&!r&&xs(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!U1(a)){c=pd(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var y=0;else y=t.pendingLanes&-536870913,y=y!==0?y:y&536870912?536870912:0;if(y!==0){n=y;t:{var A=t;c=yl;var H=A.current.memoizedState.isDehydrated;if(H&&(Qr(A,y).flags|=256),y=pd(A,y,!1),y!==2&&y!==6){if(ud&&!H){A.errorRecoveryDisabledLanes|=f,ar|=f,c=4;break t}f=fi,fi=c,f!==null&&(fi===null?fi=f:fi.push.apply(fi,f))}c=y}if(f=!1,c!==2)continue}}if(c===1){Qr(t,0),xs(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:xs(r,n,Mi,!vs);break t;case 2:fi=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=fc+300-X(),10<c)){if(xs(r,n,Mi,!vs),Fs(r,0,!0)!==0)break t;da=n,r.timeoutHandle=Ld(Ig.bind(null,r,a,fi,dc,cd,n,Mi,ar,Wr,vs,f,"Throttled",-0,0),c);break t}Ig(r,a,fi,dc,cd,n,Mi,ar,Wr,vs,f,null,-0,0)}}break}while(!0);pa(t)}function Ig(t,n,a,r,c,f,y,A,H,J,lt,gt,Z,at){t.timeoutHandle=-1;var Ot=n.subtreeFlags,jt=(f&335544064)===f;if(gt=null,(jt||Ot&8192||(Ot&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:aa},yi=null,Cg(n,f,gt),jt&&(Ot=gt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=Cl.bind(Ot),jt.finished.then(Ot,Ot))),Ot=(f&62914560)===f?fc-X():(f&4194048)===f?Lg-X():0,Ot=PM(gt,Ot),Ot!==null)){da=f,t.cancelPendingCommit=Ot(qg.bind(null,t,n,f,a,r,c,y,A,H,J,lt,gt,null,Z,at)),xs(t,f,y,!J);return}qg(t,n,f,a,r,c,y,A,H,J,lt,gt)}function U1(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!_i(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function xs(t,n,a,r){n=fu(t,n),n&=~cc,n&=~ar,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-jn(c),y=1<<f;r[f]=-1,c&=~y}a!==0&&D(t,a,n)}function mc(){return(Fe&6)===0?(Ml(0),!1):!0}function dd(){if(be!==null){if(Xe===0)var t=be.return;else t=be,Na=Ws=null,Sh(t),Ir=null,sl=0,t=be;for(;t!==null;)rg(t.alternate,t),t=t.return;be=null}}function Qr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,nM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),da=0,dd(),en=t,be=a=Ca(t.current,null),we=n,Xe=0,Si=null,vs=!1,qr=$a(t,n),ud=!1,Wr=Mi=cc=ar=gs=gn=0,fi=yl=null,cd=!1,Ia=fu(t,n),Eu(),a}function Bg(t,n){ve=null,Tt.H=ju,n===Pr||n===Ou?(n=q0(),Xe=3):n===lh?(n=q0(),Xe=4):Xe=n===Ph?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Si=n,be===null&&(gn=1,Zu(t,Ni(n,t.current)))}function Fg(){var t=Bn.current;return t===null?!0:(we&4194048)===we?Kn===null:(we&62914560)===we||(we&536870912)!==0?t===Kn:!1}function Hg(){var t=Tt.H;return Tt.H=ju,t===null?ju:t}function Gg(){var t=Tt.A;return Tt.A=D1,t}function vc(){gn=4,vs||(we&4194048)!==we&&Bn.current!==null||(qr=!0),(gs&134217727)===0&&(ar&134217727)===0||en===null||xs(en,we,Mi,!1)}function pd(t,n,a){var r=Fe;Fe|=2;var c=Hg(),f=Gg();(en!==t||we!==n)&&(dc=null,Qr(t,n)),n=!1;var y=gn;t:do try{if(Xe!==0&&be!==null){var A=be,H=Si;switch(Xe){case 8:dd(),y=6;break t;case 3:case 2:case 9:case 6:Bn.current===null&&(n=!0);var J=Xe;if(Xe=0,Si=null,Jr(t,A,H,J),a&&qr){y=0;break t}break;default:J=Xe,Xe=0,Si=null,Jr(t,A,H,J)}}L1(),y=gn;break}catch(lt){Bg(t,lt)}while(!0);return n&&t.shellSuspendCounter++,Na=Ws=null,Fe=r,Tt.H=c,Tt.A=f,be===null&&(en=null,we=0,Eu()),y}function L1(){for(;be!==null;)Vg(be)}function O1(t,n){var a=Fe;Fe|=2;var r=Hg(),c=Gg();en!==t||we!==n?(dc=null,hc=X()+500,Qr(t,n)):qr=$a(t,n);t:do try{if(Xe!==0&&be!==null){n=be;var f=Si;e:switch(Xe){case 1:Xe=0,Si=null,Jr(t,n,f,1);break;case 2:case 9:if(k0(f)){Xe=0,Si=null,kg(n);break}n=function(){Xe!==2&&Xe!==9||en!==t||(Xe=7),pa(t)},f.then(n,n);break t;case 3:Xe=7;break t;case 4:Xe=5;break t;case 7:k0(f)?(Xe=0,Si=null,kg(n)):(Xe=0,Si=null,Jr(t,n,f,7));break;case 5:var y=null;switch(be.tag){case 26:y=be.memoizedState;case 5:case 27:var A=be;if(y?O_(y):A.stateNode.complete){Xe=0,Si=null;var H=A.sibling;if(H!==null)be=H;else{var J=A.return;J!==null?(be=J,gc(J)):be=null}break e}}Xe=0,Si=null,Jr(t,n,f,5);break;case 6:Xe=0,Si=null,Jr(t,n,f,6);break;case 8:dd(),gn=6;break t;default:throw Error(s(462))}}z1();break}catch(lt){Bg(t,lt)}while(!0);return Na=Ws=null,Tt.H=r,Tt.A=c,Fe=a,be!==null?0:(en=null,we=0,Eu(),gn)}function z1(){for(;be!==null&&!Bt();)Vg(be)}function Vg(t){var n=ag(t.alternate,t,Ia);t.memoizedProps=t.pendingProps,n===null?gc(t):be=n}function kg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Qv(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=Qv(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:Sh(n);var r=n;r===Ln&&(Se?(Cu(r),r.tag===5&&r.stateNode!=null&&(sn=r.stateNode)):(Cu(r),Se=!0));default:rg(a,n),n=be=U0(n,Ia),n=ag(a,n,Ia)}t.memoizedProps=t.pendingProps,n===null?gc(t):be=n}function Jr(t,n,a,r){Na=Ws=null,Sh(n),Ir=null,sl=0;var c=n.return;try{if(M1(t,c,n,a,we)){gn=1,Zu(t,Ni(a,t.current)),be=null;return}}catch(f){if(c!==null)throw be=c,f;gn=1,Zu(t,Ni(a,t.current)),be=null;return}n.flags&32768?(Se||r===1?t=!0:qr||(we&536870912)!==0?t=!1:(vs=t=!0,(r===2||r===9||r===3||r===6)&&(r=Bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),Xg(n,t)):gc(n)}function gc(t){var n=t;do{if((n.flags&32768)!==0){Xg(n,vs);return}t=n.return;var a=A1(n.alternate,n,Ia);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);gn===0&&(gn=5)}function Xg(t,n){do{var a=w1(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);gn=6,be=null}function qg(t,n,a,r,c,f,y,A,H,J,lt,gt){t.cancelPendingCommit=null;do _c();while(dn!==0);if((Fe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===en&&(be=en=null,we=0),sr=n,Zi=t,da=a,hd=c,Og=r,P1(t,n,a,y,A,H,gt)}}function P1(t,n,a,r,c,f,y){var A=n.lanes|n.childLanes;if(fd=A,A|=Zf,Af(t,a,A,r,c,f),jr=null,(a&335544064)===a?(Zr=c1(t),r=10262):(Zr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,V1(Et,function(){return _d(),null})):(t.callbackNode=null,t.callbackPriority=0),ic=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null,c=Zt.p,Zt.p=2,f=Fe,Fe|=4;try{R1(t,n,a)}finally{Fe=f,Zt.p=c,Tt.T=r}}dn=1,ic?Yr=lM(y,t.containerInfo,Zr,md,vd,B1,gd,_d,I1):(md(),vd(),gd())}function I1(t){if(dn!==0){var n=Zi.onRecoverableError;n(t,{componentStack:null})}}function B1(){dn===3&&(dn=0,wg(sr,Zi),dn=4)}function md(){if(dn===1){dn=0;var t=Zi,n=sr,a=da,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Tt.T,Tt.T=null;var c=Zt.p;Zt.p=2;var f=Fe;Fe|=4;try{gl=rc=!1,Tg(n,t,a),a=Dd;var y=M0(t.containerInfo),A=a.focusedElem,H=a.selectionRange;if(y!==A&&A&&A.ownerDocument&&S0(A.ownerDocument.documentElement,A)){if(H!==null&&Xf(A)){var J=H.start,lt=H.end;if(lt===void 0&&(lt=J),"selectionStart"in A)A.selectionStart=J,A.selectionEnd=Math.min(lt,A.value.length);else{var gt=A.ownerDocument||document,Z=gt&&gt.defaultView||window;if(Z.getSelection){var at=Z.getSelection(),Ot=A.textContent.length,jt=Math.min(H.start,Ot),ge=H.end===void 0?jt:Math.min(H.end,Ot);!at.extend&&jt>ge&&(y=ge,ge=jt,jt=y);var Q=y0(A,jt),k=y0(A,ge);if(Q&&k&&(at.rangeCount!==1||at.anchorNode!==Q.node||at.anchorOffset!==Q.offset||at.focusNode!==k.node||at.focusOffset!==k.offset)){var nt=gt.createRange();nt.setStart(Q.node,Q.offset),at.removeAllRanges(),jt>ge?(at.addRange(nt),at.extend(k.node,k.offset)):(nt.setEnd(k.node,k.offset),at.addRange(nt))}}}}for(gt=[],at=A;at=at.parentNode;)at.nodeType===1&&gt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<gt.length;A++){var mt=gt[A];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}ro=!!Cd,Dd=Cd=null}finally{Fe=f,Zt.p=c,Tt.T=r}}t.current=n,dn=2}}function vd(){if(dn===2){dn=0;var t=Zi,n=sr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Tt.T,Tt.T=null;var r=Zt.p;Zt.p=2;var c=Fe;Fe|=4;try{xg(t,n.alternate,n)}finally{Fe=c,Zt.p=r,Tt.T=a}}dn=3}}function gd(){if(dn===4||dn===3){dn=0;var t=Yr;Yr=null,me();var n=Zi,a=sr,r=da,c=Og,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?dn=5:(dn=0,sr=Zi=null,Wg(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(_s=null),tt(r),a=a.stateNode,hn&&typeof hn.onCommitFiberRoot=="function")try{hn.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Tt.T,f=Zt.p,Zt.p=2,Tt.T=null;try{for(var y=n.onRecoverableError,A=0;A<c.length;A++){var H=c[A];y(H.value,{componentStack:H.stack})}}finally{Tt.T=a,Zt.p=f}}if(c=jr,y=Zr,Zr=null,c!==null&&(jr=null,y===null&&(y=[]),t!==null))for(H=0;H<c.length;H++)a=(0,c[H])(y),a!==void 0&&t.finished.finally(a);(da&3)!==0&&_c(),pa(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===pc?Sl++:(Sl=0,pc=n):(Sl=0,pc=null),Ml(0)}}function Wg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,nl(n)))}function _c(){return Yr!==null&&(Yr.skipTransition(),Yr=null),md(),vd(),gd(),_d()}function _d(){if(dn!==5)return!1;var t=Zi,n=fd;fd=0;var a=tt(da),r=Tt.T,c=Zt.p;try{Zt.p=32>a?32:a,Tt.T=null,a=hd,hd=null;var f=Zi,y=da;if(dn=0,sr=Zi=null,da=0,(Fe&6)!==0)throw Error(s(331));var A=Fe;if(Fe|=4,Ng(f.current),Rg(f,f.current,y,a),Fe=A,Ml(0,!1),hn&&typeof hn.onPostCommitFiberRoot=="function")try{hn.onPostCommitFiberRoot(Ae,f)}catch{}return!0}finally{Zt.p=c,Tt.T=r,Wg(t,n)}}function Yg(t,n,a){n=Ni(a,n),n=zh(t.stateNode,n,2),t=cs(t,n,2),t!==null&&(Hs(t,2),pa(t))}function qe(t,n,a){if(t.tag===3)Yg(t,t,a);else for(;n!==null;){if(n.tag===3){Yg(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(_s===null||!_s.has(r))){t=Ni(a,t),a=kv(2),r=cs(n,a,2),r!==null&&(Xv(a,r,n,t),Hs(r,2),pa(r));break}}n=n.return}}function xd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new N1;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(ud=!0,c.add(a),t=F1.bind(null,t,n,a),n.then(t,t))}function F1(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,en===t&&(we&a)===a&&((gn===4||gn===3&&(we&62914560)===we&&300>X()-fc)&&(Fe&2)===0?Qr(t,0):cc|=a,Wr===we&&(Wr=0)),pa(t)}function jg(t,n){n===0&&(n=hu()),t=ks(t,n),t!==null&&(Hs(t,n),pa(t))}function H1(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),jg(t,a)}function G1(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),jg(t,a)}function V1(t,n){return re(t,n)}var $r=null,to=null,yd=!1,xc=!1,Sd=!1,ys=0;function pa(t){t!==to&&t.next===null&&(to===null?$r=to=t:to=to.next=t),xc=!0,yd||(yd=!0,X1())}function Ml(t,n){if(!Sd&&xc){Sd=!0;do for(var a=!1,r=$r;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var y=r.suspendedLanes,A=r.pingedLanes;f=(1<<31-jn(42|t)+1)-1,f&=c&~(y&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Jg(r,f))}else f=we,f=Fs(r,r===en?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||$a(r,f)||(a=!0,Jg(r,f));r=r.next}while(a);Sd=!1}}function k1(){Zg()}function Zg(){xc=yd=!1;var t=0;ys!==0&&eM()&&(t=ys);for(var n=X(),a=null,r=$r;r!==null;){var c=r.next,f=Kg(r,n);f===0?(r.next=null,a===null?$r=c:a.next=c,c===null&&(to=a)):(a=r,(t!==0||(f&3)!==0)&&(xc=!0)),r=c}dn!==0&&dn!==5||Ml(t),ys!==0&&(ys=0)}function Kg(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var y=31-jn(f),A=1<<y,H=c[y];H===-1?((A&a)===0||(A&r)!==0)&&(c[y]=Tf(A,n)):H<=n&&(t.expiredLanes|=A),f&=~A}if(n=en,a=we,a=Fs(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Jt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||$a(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Jt(r),tt(a)){case 2:case 8:a=Xt;break;case 32:a=Et;break;case 268435456:a=Kt;break;default:a=Et}return r=Qg.bind(null,t),a=re(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Jt(r),t.callbackPriority=2,t.callbackNode=null,2}function Qg(t,n){if(dn!==0&&dn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(_c()&&t.callbackNode!==a)return null;var r=we;return r=Fs(t,t===en?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Pg(t,r,n),Kg(t,X()),t.callbackNode!=null&&t.callbackNode===a?Qg.bind(null,t):null)}function Jg(t,n){if(_c())return null;Pg(t,n,!0)}function X1(){iM(function(){(Fe&6)!==0?re(Lt,k1):Zg()})}function Md(){if(ys===0){var t=Zs;t===0&&(t=Is,Is<<=1,(Is&261888)===0&&(Is=256)),ys=t}return ys}function $g(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:mu(t)}function q1(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=$g((c[Yt]||null).action),y=r.submitter;y&&(n=(n=y[Yt]||null)?$g(n.formAction):y.getAttribute("formAction"),n!==null&&(f=n,y=null));var A=new xu("action","action",null,r,c);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ys!==0){var H=new FormData(c,y);Dh(a,{pending:!0,data:H,method:c.method,action:f},null,H)}}else typeof f=="function"&&(A.preventDefault(),H=new FormData(c,y),Dh(a,{pending:!0,data:H,method:c.method,action:f},f,H))},currentTarget:c}]})}}for(var Ed=0;Ed<jf.length;Ed++){var bd=jf[Ed],W1=bd.toLowerCase(),Y1=bd[0].toUpperCase()+bd.slice(1);qi(W1,"on"+Y1)}qi(T0,"onAnimationEnd"),qi(A0,"onAnimationIteration"),qi(w0,"onAnimationStart"),qi("dblclick","onDoubleClick"),qi("focusin","onFocus"),qi("focusout","onBlur"),qi(n1,"onTransitionRun"),qi(i1,"onTransitionStart"),qi(a1,"onTransitionCancel"),qi(R0,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),Sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),Sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var El="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),j1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(El));function t_(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var y=r.length-1;0<=y;y--){var A=r[y],H=A.instance,J=A.currentTarget;if(A=A.listener,H!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=J;try{f(c)}catch(lt){Mu(lt)}c.currentTarget=null,f=H}else for(y=0;y<r.length;y++){if(A=r[y],H=A.instance,J=A.currentTarget,A=A.listener,H!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=J;try{f(c)}catch(lt){Mu(lt)}c.currentTarget=null,f=H}}}}function Te(t,n){var a=n[ne];a===void 0&&(a=n[ne]=new Set);var r=t+"__bubble";a.has(r)||(e_(n,t,2,!1),a.add(r))}function Td(t,n,a){var r=0;n&&(r|=4),e_(a,t,r,n)}var yc="_reactListening"+Math.random().toString(36).slice(2);function Ad(t){if(!t[yc]){t[yc]=!0,an.forEach(function(a){a!=="selectionchange"&&(j1.has(a)||Td(a,!1,t),Td(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[yc]||(n[yc]=!0,Td("selectionchange",!1,n))}}function e_(t,n,a,r){switch(X_(n)){case 2:var c=HM;break;case 8:c=GM;break;default:c=Wd}a=c.bind(null,n,a,t),c=void 0,!Of||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function wd(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var y=r.tag;if(y===3||y===4){var A=r.stateNode.containerInfo;if(A===c)break;if(y===4)for(y=r.return;y!==null;){var H=y.tag;if((H===3||H===4)&&y.stateNode.containerInfo===c)return;y=y.return}for(;A!==null;){if(y=Be(A),y===null)return;if(H=y.tag,H===5||H===6||H===26||H===27){r=f=y;continue t}A=A.parentNode}}r=r.return}e0(function(){var J=f,lt=Uf(a),gt=[];t:{var Z=C0.get(t);if(Z!==void 0){var at=xu,Ot=t;switch(t){case"keypress":if(gu(a)===0)break t;case"keydown":case"keyup":at=US;break;case"focusin":Ot="focus",at=Bf;break;case"focusout":Ot="blur",at=Bf;break;case"beforeblur":case"afterblur":at=Bf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=a0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=yS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=IS;break;case T0:case A0:case w0:at=ES;break;case R0:at=FS;break;case"scroll":case"scrollend":at=_S;break;case"wheel":at=GS;break;case"copy":case"cut":case"paste":at=TS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=r0;break;case"submit":at=zS;break;case"toggle":case"beforetoggle":at=kS}var jt=(n&4)!==0,ge=!jt&&(t==="scroll"||t==="scrollend"),Q=jt?Z!==null?Z+"Capture":null:Z;jt=[];for(var k=J,nt;k!==null;){var mt=k;if(nt=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||nt===null||Q===null||(mt=qo(k,Q),mt!=null&&jt.push(bl(k,mt,nt))),ge)break;k=k.return}0<jt.length&&(Z=new at(Z,Ot,null,a,lt),gt.push({event:Z,listeners:jt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",at&&a!==Nf&&(Ot=a.relatedTarget||a.fromElement)&&(Be(Ot)||Ot[ae]))break t;(Z||at)&&(Ot=lt.window===lt?lt:(at=lt.ownerDocument)?at.defaultView||at.parentWindow:window,Z?(at=a.relatedTarget||a.toElement,Z=J,at=at?Be(at):null,at!==null&&(ge=u(at),jt=at.tag,at!==ge||jt!==5&&jt!==27&&jt!==6)&&(at=null)):(Z=null,at=J),Z!==at&&(jt=a0,mt="onMouseLeave",Q="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(jt=r0,mt="onPointerLeave",Q="onPointerEnter",k="pointer"),ge=Z==null?Ot:Rn(Z),nt=at==null?Ot:Rn(at),Ot=new jt(mt,k+"leave",Z,a,lt),Ot.target=ge,Ot.relatedTarget=nt,mt=null,Be(lt)===J&&(jt=new jt(Q,k+"enter",at,a,lt),jt.target=nt,jt.relatedTarget=ge,mt=jt),ge=mt,jt=Z&&at?O(Z,at,Z1):null,Z!==null&&n_(gt,Ot,Z,jt,!1),at!==null&&ge!==null&&n_(gt,ge,at,jt,!0)))}t:{if(Z=J?Rn(J):window,at=Z.nodeName&&Z.nodeName.toLowerCase(),at==="select"||at==="input"&&Z.type==="file")var kt=p0;else if(h0(Z))if(m0)kt=$S;else{kt=QS;var Re=KS}else at=Z.nodeName,!at||at.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?J&&Df(J.elementType)&&(kt=p0):kt=JS;if(kt&&(kt=kt(t,J))){d0(gt,kt,a,lt);break t}Re&&Re(t,Z,J)}switch(Re=J?Rn(J):window,t){case"focusin":(h0(Re)||Re.contentEditable==="true")&&(Rr=Re,qf=J,$o=null);break;case"focusout":$o=qf=Rr=null;break;case"mousedown":Wf=!0;break;case"contextmenu":case"mouseup":case"dragend":Wf=!1,E0(gt,a,lt);break;case"selectionchange":if(e1)break;case"keydown":case"keyup":E0(gt,a,lt)}var ee;if(Hf)t:{switch(t){case"compositionstart":var le="onCompositionStart";break t;case"compositionend":le="onCompositionEnd";break t;case"compositionupdate":le="onCompositionUpdate";break t}le=void 0}else wr?c0(t,a)&&(le="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(le="onCompositionStart");le&&(o0&&a.locale!=="ko"&&(wr||le!=="onCompositionStart"?le==="onCompositionEnd"&&wr&&(ee=n0()):(es=lt,zf="value"in es?es.value:es.textContent,wr=!0)),Re=Sc(J,le),0<Re.length&&(le=new s0(le,t,null,a,lt),gt.push({event:le,listeners:Re}),ee?le.data=ee:(ee=f0(a),ee!==null&&(le.data=ee)))),(ee=qS?WS(t,a):YS(t,a))&&(le=Sc(J,"onBeforeInput"),0<le.length&&(Re=new s0("onBeforeInput","beforeinput",null,a,lt),gt.push({event:Re,listeners:le}),Re.data=ee)),q1(gt,t,J,a,lt)}t_(gt,n)})}function bl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Sc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=qo(t,a),c!=null&&r.unshift(bl(t,c,f)),c=qo(t,n),c!=null&&r.push(bl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function Z1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function n_(t,n,a,r,c){for(var f=n._reactName,y=[];a!==null&&a!==r;){var A=a,H=A.alternate,J=A.stateNode;if(A=A.tag,H!==null&&H===r)break;A!==5&&A!==26&&A!==27||J===null||(H=J,c?(J=qo(a,f),J!=null&&y.unshift(bl(a,J,H))):c||(J=qo(a,f),J!=null&&y.push(bl(a,J,H)))),a=a.return}y.length!==0&&t.push({event:n,listeners:y})}var K1=/\r\n?/g,Q1=/\u0000|\uFFFD/g;function i_(t){return(typeof t=="string"?t:""+t).replace(K1,`
`).replace(Q1,"")}function a_(t,n){return n=i_(n),i_(t)===n}function We(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||br(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&br(t,""+r);else return;break;case"className":pu(t,"class",r);break;case"tabIndex":pu(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":pu(t,a,r);break;case"style":$m(t,r,f);return;case"data":if(n!=="object"){pu(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=mu(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&We(t,n,"name",c.name,c,null),We(t,n,"formEncType",c.formEncType,c,null),We(t,n,"formMethod",c.formMethod,c,null),We(t,n,"formTarget",c.formTarget,c,null)):(We(t,n,"encType",c.encType,c,null),We(t,n,"method",c.method,c,null),We(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=mu(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=aa);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=mu(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),du(t,"popover",r);break;case"xlinkActuate":Ta(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ta(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ta(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ta(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ta(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ta(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ta(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ta(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ta(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":du(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=vS.get(a)||a,du(t,a,r);else return}ze=!0}function Rd(t,n,a,r,c,f){switch(a){case"style":$m(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")br(t,r);else if(typeof r=="number"||typeof r=="bigint")br(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=aa);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!ti.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Yt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}ze=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):du(t,a,r)}return}ze=!0}function Gn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var y=a[f];if(y!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(t,n,f,y,a,null)}}c&&We(t,n,"srcSet",a.srcSet,a,null),r&&We(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var A=f=y=c=null,H=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":c=lt;break;case"type":y=lt;break;case"checked":H=lt;break;case"defaultChecked":J=lt;break;case"value":f=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:We(t,n,r,lt,a,null)}}Zm(t,f,A,H,J,y,c,!1);return;case"select":Te("invalid",t),r=y=f=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":f=A;break;case"defaultValue":y=A;break;case"multiple":r=A;default:We(t,n,c,A,a,null)}n=f,a=y,t.multiple=!!r,n!=null?Er(t,!!r,n,!1):a!=null&&Er(t,!!r,a,!0);return;case"textarea":Te("invalid",t),f=c=r=null;for(y in a)if(a.hasOwnProperty(y)&&(A=a[y],A!=null))switch(y){case"value":r=A;break;case"defaultValue":c=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:We(t,n,y,A,a,null)}Qm(t,r,c,f);return;case"option":for(H in a)if(a.hasOwnProperty(H)&&(r=a[H],r!=null))switch(H){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:We(t,n,H,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<El.length;r++)Te(El[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:We(t,n,J,r,a,null)}return;default:if(Df(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&Rd(t,n,lt,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&We(t,n,A,r,a,null))}var J1={};function $1(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,y=null,A=null,H=null,J=null,lt=null;for(at in a){var gt=a[at];if(a.hasOwnProperty(at)&&gt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":H=gt;default:r.hasOwnProperty(at)||We(t,n,at,null,r,gt)}}for(var Z in r){var at=r[Z];if(gt=a[Z],r.hasOwnProperty(Z)&&(at!=null||gt!=null))switch(Z){case"type":at!==gt&&(ze=!0),f=at;break;case"name":at!==gt&&(ze=!0),c=at;break;case"checked":at!==gt&&(ze=!0),J=at;break;case"defaultChecked":at!==gt&&(ze=!0),lt=at;break;case"value":at!==gt&&(ze=!0),y=at;break;case"defaultValue":at!==gt&&(ze=!0),A=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==gt&&We(t,n,Z,at,r,gt)}}Rf(t,y,A,H,J,lt,f,c);return;case"select":at=y=A=Z=null;for(f in a)if(H=a[f],a.hasOwnProperty(f)&&H!=null)switch(f){case"value":break;case"multiple":at=H;default:r.hasOwnProperty(f)||We(t,n,f,null,r,H)}for(c in r)if(f=r[c],H=a[c],r.hasOwnProperty(c)&&(f!=null||H!=null))switch(c){case"value":f!==H&&(ze=!0),Z=f;break;case"defaultValue":f!==H&&(ze=!0),A=f;break;case"multiple":f!==H&&(ze=!0),y=f;default:f!==H&&We(t,n,c,f,r,H)}n=A,a=y,r=at,Z!=null?Er(t,!!a,Z,!1):!!r!=!!a&&(n!=null?Er(t,!!a,n,!0):Er(t,!!a,a?[]:"",!1));return;case"textarea":at=Z=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:We(t,n,A,null,r,c)}for(y in r)if(c=r[y],f=a[y],r.hasOwnProperty(y)&&(c!=null||f!=null))switch(y){case"value":c!==f&&(ze=!0),Z=c;break;case"defaultValue":c!==f&&(ze=!0),at=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&We(t,n,y,c,r,f)}Km(t,Z,at);return;case"option":for(var Ot in a)if(Z=a[Ot],a.hasOwnProperty(Ot)&&Z!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:We(t,n,Ot,null,r,Z)}for(H in r)if(Z=r[H],at=a[H],r.hasOwnProperty(H)&&Z!==at&&(Z!=null||at!=null))switch(H){case"selected":Z!==at&&(ze=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol";break;default:We(t,n,H,Z,r,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)Z=a[jt],a.hasOwnProperty(jt)&&Z!=null&&!r.hasOwnProperty(jt)&&We(t,n,jt,null,r,Z);for(J in r)if(Z=r[J],at=a[J],r.hasOwnProperty(J)&&Z!==at&&(Z!=null||at!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:We(t,n,J,Z,r,at)}return;default:if(Df(n)){for(var ge in a)Z=a[ge],a.hasOwnProperty(ge)&&Z!==void 0&&!r.hasOwnProperty(ge)&&Rd(t,n,ge,void 0,r,Z);for(lt in r)Z=r[lt],at=a[lt],!r.hasOwnProperty(lt)||Z===at||Z===void 0&&at===void 0||Rd(t,n,lt,Z,r,at);return}}for(var Q in a)Z=a[Q],a.hasOwnProperty(Q)&&Z!=null&&!r.hasOwnProperty(Q)&&We(t,n,Q,null,r,Z);for(gt in r)Z=r[gt],at=a[gt],!r.hasOwnProperty(gt)||Z===at||Z==null&&at==null||We(t,n,gt,Z,r,at)}function s_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function tM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,y=c.initiatorType,A=c.duration;if(f&&A&&s_(y)){for(y=0,A=c.responseEnd,r+=1;r<a.length;r++){var H=a[r],J=H.startTime;if(J>A)break;var lt=H.transferSize,gt=H.initiatorType;lt&&s_(gt)&&(H=H.responseEnd,y+=lt*(H<A?1:(A-J)/(H-J)))}if(--r,n+=8*(f+y)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Cd=null,Dd=null;function Tl(t){return t.nodeType===9?t:t.ownerDocument}function r_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function o_(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function l_(t,n,a,r){return a=Tl(a).createElement(t),a[Ut]=r,a[Yt]=n,Gn(a,t,n),Oe(a),a}function Nd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Ud=null;function eM(){var t=window.event;return t&&t.type==="popstate"?t===Ud?!1:(Ud=t,!0):(Ud=null,!1)}var Ld=typeof setTimeout=="function"?setTimeout:void 0,nM=typeof clearTimeout=="function"?clearTimeout:void 0,u_=typeof Promise=="function"?Promise:void 0,c_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ld,iM=typeof queueMicrotask=="function"?queueMicrotask:typeof u_<"u"?function(t){return u_.resolve(null).then(t).catch(aM)}:Ld;function aM(t){setTimeout(function(){throw t})}function Ss(t){return t==="head"}function f_(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),oo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Gd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Gd(a);for(var f=a.firstChild;f;){var y=f.nextSibling,A=f.nodeName;f[Ie]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=y}}else a==="body"&&Gd(t.ownerDocument.body);a=c}while(a);oo(n)}function h_(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function d_(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function p_(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function sM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Od(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return sM(n,a,t)}function rM(t){return t.documentElement.clientHeight}function oM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function lM(t,n,a,r,c,f,y,A,H){var J=n.nodeType===9?n:n.ownerDocument;try{var lt=J.startViewTransition({update:function(){var Z=J.defaultView,at=Z.navigation&&Z.navigation.transition,Ot=J.fonts.status;r();var jt=[];if(Ot==="loaded"&&(rM(J),J.fonts.status==="loading"&&jt.push(J.fonts.ready)),Ot=jt.length,t!==null)for(var ge=t.suspenseyImages,Q=0,k=0;k<ge.length;k++){var nt=ge[k];if(!nt.complete){var mt=nt.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<Z.innerHeight&&mt.left<Z.innerWidth){if(Q+=z_(nt),Q>bc){jt.length=Ot;break}nt=new Promise(oM.bind(nt)),jt.push(nt)}}}if(0<jt.length)return Z=Promise.race([Promise.all(jt),new Promise(function(kt){return setTimeout(kt,500)})]).then(c,c),(at?Promise.allSettled([at.finished,Z]):Z).then(f,f);if(c(),at)return at.finished.then(f,f);f()},types:a});J.__reactViewTransition=lt;var gt=[];return lt.ready.then(function(){for(var Z=J.documentElement.getAnimations({subtree:!0}),at=0;at<Z.length;at++){var Ot=Z[at],jt=Ot.effect,ge=jt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){gt.push(Ot),Ot=jt.getKeyframes();for(var Q=ge=void 0,k=!0,nt=0;nt<Ot.length;nt++){var mt=Ot[nt],kt=mt.width;if(ge===void 0)ge=kt;else if(ge!==kt){k=!1;break}if(kt=mt.height,Q===void 0)Q=kt;else if(Q!==kt){k=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}k&&ge!==void 0&&Q!==void 0&&(jt.setKeyframes(Ot),k=getComputedStyle(jt.target,jt.pseudoElement),k.width!==ge||k.height!==Q)&&(k=Ot[0],k.width=ge,k.height=Q,k=Ot[Ot.length-1],k.width=ge,k.height=Q,jt.setKeyframes(Ot))}}y()},function(Z){J.__reactViewTransition===lt&&(J.__reactViewTransition=null);try{if(typeof Z=="object"&&Z!==null)switch(Z.name){case"InvalidStateError":(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null)}Z!==null&&H(Z)}finally{r(),c(),y()}}),lt.finished.finally(function(){for(var Z=0;Z<gt.length;Z++)gt[Z].cancel();J.__reactViewTransition===lt&&(J.__reactViewTransition=null),A()}),lt}catch{return r(),c(),y(),null}}function rr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}rr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:L({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},rr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},rr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function m_(t){return{name:t,group:new rr("group",t),imagePair:new rr("image-pair",t),old:new rr("old",t),new:new rr("new",t)}}function bi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}bi.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(g_(f,t,n,a)===-1){var y=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(H){y.removeEventListener(t,n,a),typeof n=="function"?n.call(this,H):n.handleEvent(H)}),r!==null&&(c=y.removeEventListener.bind(y,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=eo(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:c}),v(this._fragmentFiber.child,!1,uM,t,A,r)}this._eventListeners=f}};function uM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}bi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=g_(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=eo(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,cM,t,a,c),r.splice(n,1),f!==null&&f()}};function cM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function eo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function v_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function g_(t,n,a,r){if(t.length===0)return-1;r=v_(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&v_(f.optionsOrUseCapture)===r)return c}return-1}bi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,eo(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,eo(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},bi.prototype.focus=function(t){v(this._fragmentFiber.child,!0,__,t,void 0,void 0)};function __(t,n){return t.tag===6?!1:(t=M(t),MM(t,n))}bi.prototype.focusLast=function(t){var n=[];v(this._fragmentFiber.child,!0,zd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!__(n[a],t);a--);};function zd(t,n){return n.push(t),!1}bi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=Tl(t).activeElement,t!==null&&v(this._fragmentFiber.child,!1,fM,t,void 0,void 0))};function fM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}bi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),v(this._fragmentFiber.child,!1,hM,t,void 0,void 0)};function hM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}bi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),v(this._fragmentFiber.child,!1,dM,t,void 0,void 0);for(var a=n=0;a<Ki.length;a++){var r=Ki[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ki[n++]=r}Ki.length=n}};function dM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ki=[],Pd=!1;function pM(t,n,a){Ki.push({fragmentInstance:t,observer:n,instance:a}),Pd||(Pd=!0,EM(function(){Pd=!1;var r=Ki;Ki=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}bi.prototype.getClientRects=function(){var t=[];return v(this._fragmentFiber.child,!1,mM,t,void 0,void 0),t};function mM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}bi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},bi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,zd,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,x(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=x(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var y=n.compareDocumentPosition(t),A=c.compareDocumentPosition(t),H=y&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&f&&y&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||H||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:y,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||vM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function vM(t,n,a,r,c){var f=Be(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,z),n===null?n=!1:(v(n,!0,U,f,a),f=S,S=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=O(r,f,z),n===null?n=!1:(v(n,!0,T,f,r),f=S,N=S=null,n=f!==null)),n):!1}function x_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}bi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,zd,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),x_(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),x_(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function gM(t,n){return t=M(t),y_(t,n),!1}function y_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function S_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,eo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var y=0,A=0;A<Ki.length;A++){var H=Ki[A];(H.fragmentInstance!==n||H.observer!==f||H.instance!==t)&&(Ki[y++]=H)}Ki.length=y,f.observe(t)}),y_(t,n))}function _M(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,eo(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?pM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Id(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Id(a),ie(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function xM(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ie])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Pi(t.nextSibling),t===null)break}return null}function yM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Pi(t.nextSibling),t===null))return null;return t}function M_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Pi(t.nextSibling),t===null))return null;return t}function Bd(t){return t.data==="$?"||t.data==="$~"}function Fd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function SM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Pi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Hd=null;function E_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Pi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function b_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function MM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function EM(t){c_(function(){c_(function(n){return t(n)})})}function T_(t,n,a){switch(n=Tl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function A_(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&We(t,n,r,null,J1,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===aa&&(t.onclick=null),ie(t)}function Gd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ie(t)}var Ii=new Map,w_=new Set;function Al(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ba=Zt.d;Zt.d={f:bM,r:TM,D:AM,C:wM,L:RM,m:CM,X:NM,S:DM,M:UM};function bM(){var t=Ba.f(),n=mc();return t||n}function TM(t){var n=ye(t);n!==null&&n.tag===5&&n.type==="form"?Cv(n):Ba.r(t)}var no=typeof document>"u"?null:document;function R_(t,n,a){var r=no;if(r&&typeof n=="string"&&n){var c=Ci(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),w_.has(c)||(w_.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Gn(n,"link",t),Oe(n),r.head.appendChild(n)))}}function AM(t){Ba.D(t),R_("dns-prefetch",t,null)}function wM(t,n){Ba.C(t,n),R_("preconnect",t,n)}function RM(t,n,a){Ba.L(t,n,a);var r=no;if(r&&t&&n){var c='link[rel="preload"][as="'+Ci(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ci(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ci(a.imageSizes)+'"]')):c+='[href="'+Ci(t)+'"]';var f=c;switch(n){case"style":f=io(t);break;case"script":f=ao(t)}if(!(Ii.has(f)||(t=L({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ii.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(wl(f))||n==="script"&&r.querySelector(Rl(f))))){var y=r.createElement("link");Gn(y,"link",t),n==="style"&&(y[Le]=!0,y.onload=y.onerror=function(){ts(y)}),Oe(y),r.head.appendChild(y)}}}function CM(t,n){Ba.m(t,n);var a=no;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ci(r)+'"][href="'+Ci(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=ao(t)}if(!Ii.has(f)&&(t=L({rel:"modulepreload",href:t},n),Ii.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Rl(f)))return}r=a.createElement("link"),Gn(r,"link",t),Oe(r),a.head.appendChild(r)}}}function DM(t,n,a){Ba.S(t,n,a);var r=no;if(r&&t){var c=vi(r).hoistableStyles,f=io(t);n=n||"default";var y=c.get(f);if(!y){var A={loading:0,preload:null};if(y=r.querySelector(wl(f)))A.loading=5;else{t=L({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ii.get(f))&&Vd(t,a);var H=y=r.createElement("link");Oe(H),Gn(H,"link",t),H._p=new Promise(function(J,lt){H.onload=J,H.onerror=lt}),H.addEventListener("load",function(){A.loading|=1}),H.addEventListener("error",function(){A.loading|=2}),A.loading|=4,Mc(y,n,r)}y={type:"stylesheet",instance:y,count:1,state:A},c.set(f,y)}}}function NM(t,n){Ba.X(t,n);var a=no;if(a&&t){var r=vi(a).hoistableScripts,c=ao(t),f=r.get(c);f||(f=a.querySelector(Rl(c)),f||(t=L({src:t,async:!0},n),(n=Ii.get(c))&&kd(t,n),f=a.createElement("script"),Oe(f),Gn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function UM(t,n){Ba.M(t,n);var a=no;if(a&&t){var r=vi(a).hoistableScripts,c=ao(t),f=r.get(c);f||(f=a.querySelector(Rl(c)),f||(t=L({src:t,async:!0,type:"module"},n),(n=Ii.get(c))&&kd(t,n),f=a.createElement("script"),Oe(f),Gn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function C_(t,n,a,r){var c=(c=tn.current)?Al(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=io(a.href),n=vi(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=io(a.href);var f=vi(c).hoistableStyles,y=f.get(t);if(y||(c=c.ownerDocument||c,y={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,y),(f=c.querySelector(wl(t)))?f._p||(y.instance=f,y.state.loading=5):(f=Ii.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ii.set(t,f)),LM(c,t,f,y.state))),n&&r===null)throw Error(s(528,""));return y}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=ao(a),n=vi(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function io(t){return'href="'+Ci(t)+'"'}function wl(t){return'link[rel="stylesheet"]['+t+"]"}function D_(t){return L({},t,{"data-precedence":t.precedence,precedence:null})}function LM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Le]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Le]=!0,n.onload=n.onerror=ts.bind(null,n),Gn(n,"link",a),Oe(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function ao(t){return'[src="'+Ci(t)+'"]'}function Rl(t){return"script[async]"+t}function N_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Ci(a.href)+'"]');if(r)return n.instance=r,Oe(r),r;var c=L({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Oe(r),Gn(r,"style",c),Mc(r,a.precedence,t),n.instance=r;case"stylesheet":c=io(a.href);var f=t.querySelector(wl(c));if(f)return n.state.loading|=4,n.instance=f,Oe(f),f;r=D_(a),(c=Ii.get(c))&&Vd(r,c),f=(t.ownerDocument||t).createElement("link"),Oe(f);var y=f;return y._p=new Promise(function(A,H){y.onload=A,y.onerror=H}),Gn(f,"link",r),n.state.loading|=4,Mc(f,a.precedence,t),n.instance=f;case"script":return f=ao(a.src),(c=t.querySelector(Rl(f)))?(n.instance=c,Oe(c),c):(r=a,(c=Ii.get(f))&&(r=L({},a),kd(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Oe(c),Gn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Mc(r,a.precedence,t));return n.instance}function Mc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,y=0;y<r.length;y++){var A=r[y];if(A.dataset.precedence===n)f=A;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Vd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function kd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ec=null;function U_(t,n,a){if(Ec===null){var r=new Map,c=Ec=new Map;c.set(a,r)}else c=Ec,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Ie]||f[Ut]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var y=f.getAttribute(n)||"";y=t+y;var A=r.get(y);A?A.push(f):r.set(y,[f])}}return r}function Xd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function OM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function L_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function O_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function z_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function P_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=z_(n),t.suspenseyImages.push(n)),t=IM.bind(t),n.decode().then(t,t))}function zM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=io(r.href),f=n.querySelector(wl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=Cl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Oe(f);return}f=n.ownerDocument||n,r=D_(r),(c=Ii.get(c))&&Vd(r,c),f=f.createElement("link"),Oe(f);var y=f;y._p=new Promise(function(A,H){y.onload=A,y.onerror=H}),Gn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Cl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var bc=0;function PM(t,n){return t.stylesheets&&t.count===0&&Ac(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Ac(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&bc===0&&(bc=62500*tM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Ac(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>bc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function I_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Ac(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function Cl(){this.count--,I_(this)}function IM(){this.imgCount--,I_(this)}var Tc=null;function Ac(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Tc=new Map,n.forEach(BM,t),Tc=null,Cl.call(t))}function BM(t,n){if(!(n.state.loading&4)){var a=Tc.get(t);if(a)var r=a.get(null);else{a=new Map,Tc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var y=c[f];(y.nodeName==="LINK"||y.getAttribute("media")!=="not all")&&(a.set(y.dataset.precedence,y),r=y)}r&&a.set(null,r)}c=n.instance,y=c.getAttribute("data-precedence"),f=a.get(y)||r,f===r&&a.set(null,c),a.set(y,c),this.count++,r=Cl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var so={$$typeof:Y,Provider:null,Consumer:null,_currentValue:G,_currentValue2:G,_threadCount:0};function FM(t,n,a,r,c,f,y,A,H){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Xo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xo(0),this.hiddenUpdates=Xo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=y,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=H,this.transitionTypes=null,this.incompleteTransitions=new Map}function B_(t,n,a,r,c,f,y,A,H,J,lt,gt){return t=new FM(t,n,a,y,H,J,lt,gt,A),n=1,f===!0&&(n|=24),f=li(3,null,null,n),t.current=f,f.stateNode=t,n=sh(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},uh(f),t}function F_(t){return t?(t=Nr,t):Nr}function H_(t,n,a,r,c,f){c=F_(c),r.context===null?r.context=c:r.pendingContext=c,r=us(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=cs(t,r,n),a!==null&&(hi(a,t,n),rl(a,t,n))}function G_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function qd(t,n){G_(t,n),(t=t.alternate)&&G_(t,n)}function V_(t){if(t.tag===13||t.tag===31){var n=ks(t,67108864);n!==null&&hi(n,t,67108864),qd(t,67108864)}}function k_(t){if(t.tag===13||t.tag===31){var n=Ei();n=ht(n);var a=ks(t,n);a!==null&&hi(a,t,n),qd(t,n)}}var ro=!0;function HM(t,n,a,r){var c=Tt.T;Tt.T=null;var f=Zt.p;try{Zt.p=2,Wd(t,n,a,r)}finally{Zt.p=f,Tt.T=c}}function GM(t,n,a,r){var c=Tt.T;Tt.T=null;var f=Zt.p;try{Zt.p=8,Wd(t,n,a,r)}finally{Zt.p=f,Tt.T=c}}function Wd(t,n,a,r){if(ro){var c=Yd(r);if(c===null)wd(t,n,r,wc,a),q_(t,r);else if(kM(c,t,n,a,r))r.stopPropagation();else if(q_(t,r),n&4&&-1<VM.indexOf(t)){for(;c!==null;){var f=ye(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var y=Ri(f.pendingLanes);if(y!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;y;){var H=1<<31-jn(y);A.entanglements[1]|=H,y&=~H}pa(f),(Fe&6)===0&&(hc=X()+500,Ml(0))}}break;case 31:case 13:A=ks(f,2),A!==null&&hi(A,f,2),mc(),qd(f,2)}if(f=Yd(r),f===null&&wd(t,n,r,wc,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else wd(t,n,r,null,a)}}function Yd(t){return t=Uf(t),jd(t)}var wc=null;function jd(t){if(wc=null,t=Be(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return wc=t,null}function X_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rt()){case Lt:return 2;case Xt:return 8;case Et:case yt:return 32;case Kt:return 268435456;default:return 32}default:return 32}}var Zd=!1,Ms=null,Es=null,bs=null,Dl=new Map,Nl=new Map,Ts=[],VM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function q_(t,n){switch(t){case"focusin":case"focusout":Ms=null;break;case"dragenter":case"dragleave":Es=null;break;case"mouseover":case"mouseout":bs=null;break;case"pointerover":case"pointerout":Dl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Nl.delete(n.pointerId)}}function Ul(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=ye(n),n!==null&&V_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function kM(t,n,a,r,c){switch(n){case"focusin":return Ms=Ul(Ms,t,n,a,r,c),!0;case"dragenter":return Es=Ul(Es,t,n,a,r,c),!0;case"mouseover":return bs=Ul(bs,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return Dl.set(f,Ul(Dl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,Nl.set(f,Ul(Nl.get(f)||null,t,n,a,r,c)),!0}return!1}function W_(t){var n=Be(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){k_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){k_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Rc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Yd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Nf=r,a.target.dispatchEvent(r),Nf=null}else return n=ye(a),n!==null&&V_(n),t.blockedOn=a,!1;n.shift()}return!0}function Y_(t,n,a){Rc(t)&&a.delete(n)}function XM(){Zd=!1,Ms!==null&&Rc(Ms)&&(Ms=null),Es!==null&&Rc(Es)&&(Es=null),bs!==null&&Rc(bs)&&(bs=null),Dl.forEach(Y_),Nl.forEach(Y_)}function Cc(t,n){t.blockedOn===n&&(t.blockedOn=null,Zd||(Zd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,XM)))}var Dc=null;function j_(t){Dc!==t&&(Dc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Dc===t&&(Dc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(jd(r||a)===null)continue;break}var f=ye(a);f!==null&&(t.splice(n,3),n-=3,Dh(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function oo(t){function n(H){return Cc(H,t)}Ms!==null&&Cc(Ms,t),Es!==null&&Cc(Es,t),bs!==null&&Cc(bs,t),Dl.forEach(n),Nl.forEach(n);for(var a=0;a<Ts.length;a++){var r=Ts[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Ts.length&&(a=Ts[0],a.blockedOn===null);)W_(a),a.blockedOn===null&&Ts.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],y=c[Yt]||null;if(typeof f=="function")y||j_(a);else if(y){var A=null;if(f&&f.hasAttribute("formAction")){if(c=f,y=f[Yt]||null)A=y.formAction;else if(jd(c)!==null)continue}else A=y.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),j_(a)}}}function Z_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(y){return c=y})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Kd(t){this._internalRoot=t}Nc.prototype.render=Kd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Ei();H_(a,r,t,n,null,null)},Nc.prototype.unmount=Kd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;H_(t.current,2,null,t,null,null),mc(),n[ae]=null}};function Nc(t){this._internalRoot=t}Nc.prototype.unstable_scheduleHydration=function(t){if(t){var n=At();t={blockedOn:null,target:t,priority:n};for(var a=0;a<Ts.length&&n!==0&&n<Ts[a].priority;a++);Ts.splice(a,0,t),a===0&&W_(t)}};var K_=e.version;if(K_!=="19.3.1")throw Error(s(527,K_,"19.3.1"));Zt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var qM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Tt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Uc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Uc.isDisabled&&Uc.supportsFiber)try{Ae=Uc.inject(qM),hn=Uc}catch{}}return Ol.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=Fv,f=Hv,y=Gv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(y=n.onRecoverableError)),n=B_(t,1,!1,null,null,a,r,null,c,f,y,Z_),t[ae]=n.current,Ad(t),new Kd(n)},Ol.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=Fv,y=Hv,A=Gv,H=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(y=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(H=a.formState)),n=B_(t,1,!0,n,a??null,r,c,H,f,y,A,Z_),n.context=F_(null),a=n.current,r=Ei(),r=ht(r),c=us(r),c.callback=null,cs(a,c,r),a=r,n.current.lanes=a,Hs(n,a),pa(n),t[ae]=n.current,Ad(t),new Nc(n)},Ol.version="19.3.1",Ol}var rx;function iE(){if(rx)return $d.exports;rx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),$d.exports=nE(),$d.exports}var aE=iE();const Am="https://glazerdonuts.com/s/order",Ye={name:"GLAZER",full:"Glazer Donuts",line:"Freshly cut, freshly baked, freshly glazed.",paper:"#fbf1e6",ink:"#2b1205",nav:[{label:"Donuts",href:"#pastries"},{label:"The Box",href:"#box"},{label:"Menu",href:"#carte"},{label:"Visit",href:"#visit"}],address:"10340 Baltimore St NE, Ste 140, Blaine, MN 55449 · inside Treats",phone:"763-208-1745",tel:"+17632081745",email:"glazerdonutsmn@gmail.com"},$e=[{id:"maple",word:"MAPLE",name:"Maple Bacon",line:"sweet, salty, crunchy",body:"Maple glaze with crispy bacon on top. A favourite in Glazer’s Google reviews.",bg:"#eaa24c",bg2:"#b8641c",ink:"#2b1205",wordCol:"#f6c784",flood:"#b8661c",flood2:"#7a3a0c",floodInk:"#fff4e4",crumb:"#f2d9a8",rim:"#ffe6bf",dark:!1,motes:0,moteCol:"#fff0d6",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.14,.18,.15],round:[.5,.8,.5,.3,.5,.3,.5,.8,.5,.3,.5,.3],dust:0,menu:"Maple glaze, crispy bacon."},{id:"fritter",word:"FRITTER",name:"Apple Fritter",line:"craggy, crackly, glazed",body:"Apple and cinnamon folded through the dough, glazed into every nook. One reviewer called it the best apple fritter.",bg:"#f3c66c",bg2:"#cf8a32",ink:"#2e1806",wordCol:"#f9dea0",flood:"#d08c34",flood2:"#93561a",floodInk:"#2e1806",crumb:"#f3dcae",rim:"#fff1c8",dark:!1,motes:0,moteCol:"#fff6dc",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.3,.5,.3,.5,.3,.5,.3,.5,.3,.5,.8],dust:0,menu:"Apple, cinnamon, crackly glaze."},{id:"cinnamon",word:"CINNAMON",name:"Cinnamon Roll",line:"swirled and iced",body:"A soft swirl of cinnamon sugar under a thick blanket of icing, made for pulling apart one ring at a time.",bg:"#5c301a",bg2:"#2a130a",ink:"#fbefe0",wordCol:"#7c4628",flood:"#efe2cf",flood2:"#c9a988",floodInk:"#2a130a",crumb:"#f0dcb8",rim:"#ffe2c4",dark:!0,motes:2,moteCol:"#d8a070",bitSize:[.2,.16,.19,.16,.2,.15,.18,.15,.2,.14,.18,.16],round:[.5,.7,.5,.7,.5,.3,.5,.3,.5,.3,.5,.2],dust:0,menu:"Cinnamon swirl, thick icing."},{id:"glazed",word:"GLAZED",name:"Classic Glazed",line:"simple and shiny",body:"A light, puffy raised donut under a thin, shiny glaze. Simple, soft, freshly glazed.",bg:"#f6a9c0",bg2:"#d9638a",ink:"#3a0a1c",wordCol:"#fbd0dd",flood:"#f0b24e",flood2:"#c27a22",floodInk:"#2e1806",crumb:"#f3dcae",rim:"#fff0f4",dark:!1,motes:5,moteCol:"#ffffff",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.8,.5,.3,.5,.3,.5,.3,.5,.3,.5,.8],dust:0,menu:"Thin, shiny sugar glaze."}],Yl=$e.length,ox={lines:["Freshly cut.","Freshly","baked.","Freshly glazed."],note:"Thursday to Sunday, 7am to 1pm, inside Treats in Blaine."},sE={callouts:[{u:.3,v:.48,title:"Open honeycomb",note:"72 h cold ferment"},{u:.53,v:.82,title:"Shatter crust",note:"Baked to deep amber"},{u:.73,v:.38,title:"84% butter",note:"Normandy, cultured"}]},rE={hours:[["Thu – Sun","7am – 1pm"],["Mon – Wed","closed"]]},un=(o,e=0,i=1)=>Math.min(i,Math.max(e,o)),He=(o,e,i)=>o+(e-o)*i,Wt=(o,e,i)=>un((o-e)/(i-e)),oE=o=>{const e=un(o);return e*e*(3-2*e)},Uo=o=>1-Math.pow(1-un(o),3),lE=o=>1-Math.pow(1-un(o),5),va=o=>Math.pow(un(o),2.2),yn=o=>{const e=un(o);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},lx=(o,e=1.6)=>{const i=un(o)-1;return 1+(e+1)*i*i*i+e*i*i};function au(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function by(o){const e=o.getBoundingClientRect(),i=window.innerHeight,s=Math.max(1,e.height-i);return{p:un(-e.top/s),rect:e,vh:i}}function uE(o,e,i,s=.9){const l=e-o;if(Math.abs(l)<1e-4)return e;const u=s*(Math.abs(l)>1.2?2.4:1),h=Math.sign(l)*Math.min(Math.abs(l),u*i);return o+h}const cE=o=>{const e=parseInt(o.slice(1),16);return[e>>16&255,e>>8&255,e&255]},ux=o=>{const[e,i,s]=cE(o);return .2126*e+.7152*i+.0722*s>150},of=o=>String(o).padStart(2,"0");var cx="1.3.32";function Ty(o,e,i){return Math.max(o,Math.min(e,i))}function fE(o,e,i){return(1-i)*o+i*e}function hE(o,e,i,s){return fE(o,e,1-Math.exp(-i*s))}function fx(o,e){return(o%e+e)%e}const dE=.05;var pE=class{constructor(){F(this,"isRunning",!1);F(this,"value",0);F(this,"from",0);F(this,"to",0);F(this,"currentTime",0);F(this,"lerp");F(this,"duration");F(this,"easing");F(this,"onUpdate")}advance(o){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=o;const i=Ty(0,this.currentTime/this.duration,1);e=i>=1;const s=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=hE(this.value,this.to,this.lerp*60,o),Math.abs(this.to-this.value)<dE&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(o,e,{lerp:i,duration:s,easing:l,onStart:u,onUpdate:h}){this.from=this.value=o,this.to=e,this.lerp=i,this.duration=s,this.easing=l,this.currentTime=0,this.isRunning=!0,u?.(),this.onUpdate=h}};function mE(o,e){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,o.apply(this,s)},e)}}var vE=class{constructor(o,e,{autoResize:i=!0,debounce:s=250}={}){F(this,"wrapper");F(this,"content");F(this,"width",0);F(this,"height",0);F(this,"scrollHeight",0);F(this,"scrollWidth",0);F(this,"debouncedResize");F(this,"wrapperResizeObserver");F(this,"contentResizeObserver");F(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});F(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});F(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=o,this.content=e,i&&(this.debouncedResize=mE(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Ay=class{constructor(){F(this,"events",{})}emit(o,...e){const i=this.events[o]||[];for(let s=0,l=i.length;s<l;s++)i[s]?.(...e)}on(o,e){return this.events[o]?this.events[o].push(e):this.events[o]=[e],()=>{this.events[o]=this.events[o]?.filter(i=>e!==i)}}off(o,e){this.events[o]=this.events[o]?.filter(i=>e!==i)}destroy(){this.events={}}};const hx=40,gE=.875,_E=new Set(["button","checkbox","image","reset","submit"]);function xE(o,e){return o instanceof HTMLElement?o.matches("button, summary")||o instanceof HTMLInputElement&&_E.has(o.type)?e===" ":o.isContentEditable||o.matches("input, textarea, select, video, audio, embed, object")||o.localName.includes("-")&&!o.shadowRoot:!1}function yE({key:o,shiftKey:e},i,s,l){if(e&&o!==" ")return;const u=i*gE;if(o==="ArrowUp")return{deltaX:0,deltaY:-40};if(o==="ArrowDown")return{deltaX:0,deltaY:hx};if(o==="ArrowLeft")return{deltaX:-40,deltaY:0};if(o==="ArrowRight")return{deltaX:hx,deltaY:0};if(o==="PageUp")return{deltaX:0,deltaY:-u};if(o==="PageDown")return{deltaX:0,deltaY:u};if(o===" ")return{deltaX:0,deltaY:e?-u:u};if(o==="Home")return{deltaX:0,deltaY:-s};if(o==="End")return{deltaX:0,deltaY:l-s}}const SE=100/6,ws={passive:!1};function dx(o,e){return o===1?SE:o===2?e:1}var ME=class{constructor(o,e={wheelMultiplier:1,touchMultiplier:1}){F(this,"element");F(this,"options");F(this,"touchStart",{x:0,y:0});F(this,"lastDelta",{x:0,y:0});F(this,"window",{width:0,height:0});F(this,"emitter",new Ay);F(this,"onTouchStart",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:o})});F(this,"onTouchMove",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o,s=-(e-this.touchStart.x)*this.options.touchMultiplier,l=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:s,y:l},this.emitter.emit("scroll",{deltaX:s,deltaY:l,event:o})});F(this,"onTouchEnd",o=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:o})});F(this,"onWheel",o=>{const{deltaMode:e}=o;let{deltaX:i,deltaY:s}=o;const l=dx(e,this.window.width),u=dx(e,this.window.height);i*=l,s*=u,i*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:o})});F(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=o,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ws),this.element.addEventListener("touchstart",this.onTouchStart,ws),this.element.addEventListener("touchmove",this.onTouchMove,ws),this.element.addEventListener("touchend",this.onTouchEnd,ws)}on(o,e){return this.emitter.on(o,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ws),this.element.removeEventListener("touchstart",this.onTouchStart,ws),this.element.removeEventListener("touchmove",this.onTouchMove,ws),this.element.removeEventListener("touchend",this.onTouchEnd,ws)}};const px=o=>Math.min(1,1.001-2**(-10*o)),zl=new WeakMap;var EE=class wy{constructor({wrapper:e=window,content:i=document.documentElement,eventsTarget:s=e,smoothWheel:l=!0,syncTouch:u=!1,syncTouchLerp:h=.075,touchInertiaExponent:d=1.7,duration:m,easing:p,lerp:g=.1,infinite:v=!1,orientation:_="vertical",gestureOrientation:x=_==="horizontal"?"both":"vertical",touchMultiplier:b=1,wheelMultiplier:E=1,autoResize:M=!0,prevent:S,virtualScroll:N,overscroll:U=!0,autoRaf:T=!1,anchors:z=!1,autoToggle:O=!1,allowNestedScroll:L=!1,__experimental__naiveDimensions:P=!1,naiveDimensions:C=P,stopInertiaOnNavigate:w=!1,respectReducedMotion:I=!0,smoothKeyboard:j=!1}={}){F(this,"_isScrolling",!1);F(this,"_isStopped",!1);F(this,"_isLocked",!1);F(this,"_isManuallyLocked",!1);F(this,"_preventNextNativeScrollEvent",!1);F(this,"_resetVelocityTimeout",null);F(this,"_rafId",null);F(this,"_isDraggingSelection",!1);F(this,"_pressedNode",null);F(this,"nestedInstances",new Set);F(this,"_nestedSweepFrame",0);F(this,"_adopter",null);F(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));F(this,"isTouching");F(this,"isIos");F(this,"time",0);F(this,"userData",{});F(this,"lastVelocity",0);F(this,"velocity",0);F(this,"direction",0);F(this,"options");F(this,"targetScroll");F(this,"animatedScroll");F(this,"animate",new pE);F(this,"emitter",new Ay);F(this,"dimensions");F(this,"virtualScroll");F(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});F(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});F(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});F(this,"onClick",e=>{const i=e.composedPath().flatMap(l=>{if(!(l instanceof HTMLAnchorElement&&l.href))return[];try{return[new URL(l.href)]}catch{return[]}}),s=new URL(window.location.href);if(this.options.anchors){const l=i.find(u=>s.host===u.host&&s.pathname===u.pathname&&u.hash);if(l){const u=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:h}=l,d=document.getElementById(h.slice(1))?h:h.replace(/(?:%[\da-f]{2})+/gi,m=>{try{return decodeURIComponent(m)}catch{return m}});this.scrollTo(d,u);return}}if(this.options.stopInertiaOnNavigate&&i.some(l=>s.host===l.host&&s.pathname!==l.pathname)){this.internalReset();return}});F(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});F(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});F(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});F(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let i=e.composedPath();if(xE(i[0],e.key))return;const s=this._pressedNode?.deref();if(i[0]===document.body&&s?.isConnected){i=[];for(let u=s;u;u=u.parentNode??u.host??null)i.push(u)}if(!i.includes(this.rootElement)||this.prefersReducedMotion)return;const l=yE(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?fx(this.targetScroll,this.limit):this.targetScroll,this.limit);l&&this.onVirtualScroll({...l,event:e},i)});F(this,"onVirtualScroll",(e,i=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:s,deltaY:l,event:u}=e;if(this.emitter.emit("virtual-scroll",{deltaX:s,deltaY:l,event:u}),u.ctrlKey||u.lenisStopPropagation)return;const h=u.type.includes("touch"),d=u.type.includes("wheel"),m=u.type==="keydown";if(h&&this.isIos&&(u.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(u)),this._isDraggingSelection)){u.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=u.type==="touchstart"||u.type==="touchmove";const p=s===0&&l===0;if(this.options.syncTouch&&h&&u.type==="touchstart"&&p&&!this.isStopped&&!this.isLocked){this.internalReset();return}const g=this.options.gestureOrientation==="vertical"&&l===0||this.options.gestureOrientation==="horizontal"&&s===0,v=this.options.allowNestedScroll==="smooth";if(p||g&&!v)return;const _=Math.abs(s)>=Math.abs(l)?"horizontal":"vertical";if(this._adopter&&_!==(this.isHorizontal?"horizontal":"vertical"))return;const x=i.slice(0,i.indexOf(this.rootElement)),b=this.options.prevent,E=O=>typeof b=="function"&&b?.(O)||O.hasAttribute?.("data-lenis-prevent")||_==="vertical"&&O.hasAttribute?.("data-lenis-prevent-vertical")||_==="horizontal"&&O.hasAttribute?.("data-lenis-prevent-horizontal")||h&&O.hasAttribute?.("data-lenis-prevent-touch")||d&&O.hasAttribute?.("data-lenis-prevent-wheel")||m&&O.hasAttribute?.("data-lenis-prevent-keyboard"),M=x.find(O=>O instanceof HTMLElement&&(E(O)||(this.options.allowNestedScroll||m)&&this.hasNestedScroll(O,{deltaX:s,deltaY:l})));if(M){v&&(d&&this.options.smoothWheel||h&&this.options.syncTouch)&&!x.slice(x.indexOf(M)).some(O=>O instanceof HTMLElement&&E(O))&&this.isNestedAdoptable(M)&&this.adoptNestedScroller(M,e);return}if(g)return;const S=this.options.syncTouch&&h||this.options.smoothWheel&&d||m,N=!S&&u.type==="touchmove"&&!u.cancelable;if(this.isStopped||this.isLocked&&!N){u.cancelable&&u.preventDefault();return}if(!S){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),u.lenisStopPropagation=!0;return}let U=l;this.options.gestureOrientation==="both"?U=Math.abs(l)>Math.abs(s)?l:s:this.options.gestureOrientation==="horizontal"&&(U=s),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?U:l)>0||this.animatedScroll===this.limit&&(this._adopter?U:l)<0))&&(u.lenisStopPropagation=!0),u.cancelable&&u.preventDefault();const T=h&&this.options.syncTouch,z=h&&u.type==="touchend";z&&(U=Math.sign(U)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+U,{programmatic:!1,...T?{lerp:z?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});F(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});F(this,"raf",e=>{const i=this.time||e;if(this.time=e,this.animate.advance((e-i)*.001),this.nestedInstances.size>0){for(const s of this.nestedInstances)s.time=i,s.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=cx,window.lenis||(window.lenis={}),window.lenis.version=cx,_==="horizontal"&&(window.lenis.horizontal=!0),u===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof m=="number"&&typeof p!="function"?p=px:typeof p=="function"&&typeof m!="number"&&(m=1),this.options={wrapper:e,content:i,eventsTarget:s,smoothWheel:l,syncTouch:u,syncTouchLerp:h,touchInertiaExponent:d,duration:m,easing:p,lerp:g,infinite:v,gestureOrientation:x,orientation:_,touchMultiplier:b,wheelMultiplier:E,autoResize:M,prevent:S,virtualScroll:N,overscroll:U,autoRaf:T,anchors:z,autoToggle:O,allowNestedScroll:L,naiveDimensions:C,stopInertiaOnNavigate:w,respectReducedMotion:I,smoothKeyboard:j},this.dimensions=new vE(e,i,{autoResize:M}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new ME(s,{touchMultiplier:b,wheelMultiplier:E}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),zl.set(this.rootElement,this)}static get(e){return zl.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),zl.get(this.rootElement)===this&&zl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,i){return this.emitter.on(e,i)}off(e,i){return this.emitter.off(e,i)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const i=window.getSelection();if(!i||i.isCollapsed||i.rangeCount===0)return!1;const s=e.targetTouches[0]??e.changedTouches[0];if(!s)return!1;const l=i.getRangeAt(0).getClientRects();if(l.length===0)return!1;const u=l[0],h=l[l.length-1],d=40,m=Math.hypot(s.clientX-u.left,s.clientY-u.top)<=d,p=Math.hypot(s.clientX-h.right,s.clientY-h.bottom)<=d;return m||p}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:i=0,immediate:s=!1,lock:l=!1,programmatic:u=!0,lerp:h=u?this.options.lerp:void 0,duration:d=u?this.options.duration:void 0,easing:m=u?this.options.easing:void 0,onStart:p,onComplete:g,force:v=!1,userData:_}={}){if(this.prefersReducedMotion&&(u?s=!0:(h=1,d=void 0,m=void 0)),(this.isStopped||this._isLocked)&&!v)return;let x=e,b=i;if(typeof x=="string"&&["top","left","start","#"].includes(x))x=0;else if(typeof x=="string"&&["bottom","right","end"].includes(x))x=this.limit;else{let E=null;if(typeof x=="string"?(E=x.startsWith("#")?document.getElementById(x.slice(1)):document.querySelector(x),E||(x==="#top"?x=0:console.warn("Lenis: Target not found",x))):x instanceof Element&&(E=x),E){if(this.options.wrapper!==window){const z=this.rootElement.getBoundingClientRect();b-=this.isHorizontal?z.left:z.top}const M=E.getBoundingClientRect(),S=getComputedStyle(E),N=this.isHorizontal?Number.parseFloat(S.scrollMarginLeft):Number.parseFloat(S.scrollMarginTop),U=getComputedStyle(this.rootElement),T=this.isHorizontal?Number.parseFloat(U.scrollPaddingLeft):Number.parseFloat(U.scrollPaddingTop);x=(this.isHorizontal?M.left:M.top)+this.animatedScroll-(Number.isNaN(N)?0:N)-(Number.isNaN(T)?0:T)}}if(typeof x=="number"){if(x+=b,this.options.infinite){if(u){this.targetScroll=this.animatedScroll=this.scroll;const E=x-this.animatedScroll;E>this.limit/2?x-=this.limit:E<-this.limit/2&&(x+=this.limit)}}else x=Ty(0,x,this.limit);if(x===this.targetScroll){p?.(this),g?.(this);return}if(this.userData=_??{},s){this.animatedScroll=this.targetScroll=x,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=x),typeof d=="number"&&typeof m!="function"?m=px:typeof m=="function"&&typeof d!="number"&&(d=1),this.animate.fromTo(this.animatedScroll,x,{duration:d,easing:m,lerp:h,onStart:()=>{l&&(this.isLocked=!0),this.isScrolling="smooth",p?.(this)},onUpdate:(E,M)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=E-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=E,this.setScroll(this.scroll),u&&(this.targetScroll=E),M||this.emit(),M&&(this.internalReset(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(zl.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,i){const s=getComputedStyle(e),l=["auto","overlay","scroll"].includes(s.overflowX)&&e.scrollWidth>e.clientWidth,u=["auto","overlay","scroll"].includes(s.overflowY)&&e.scrollHeight>e.clientHeight,h=l&&!u?"horizontal":"vertical",d=window.lenis?.horizontal,m=new wy({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:h,gestureOrientation:h,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});m._adopter=this,window.lenis&&(window.lenis.horizontal=d),this.nestedInstances.add(m),i.event.type.includes("touch")&&(m.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,m.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,m.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,m.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),m.onVirtualScroll(i)}hasNestedScroll(e,{deltaX:i,deltaY:s}){const l=Date.now();e._lenis||(e._lenis={});const u=e._lenis;let h,d,m,p,g,v,_,x,b,E;if(l-(u.time??0)>2e3){u.time=Date.now();const L=window.getComputedStyle(e);if(u.computedStyle=L,h=["auto","overlay","scroll"].includes(L.overflowX),d=["auto","overlay","scroll"].includes(L.overflowY),g=["auto"].includes(L.overscrollBehaviorX),v=["auto"].includes(L.overscrollBehaviorY),u.hasOverflowX=h,u.hasOverflowY=d,!(h||d))return!1;_=e.scrollWidth,x=e.scrollHeight,b=e.clientWidth,E=e.clientHeight,m=_>b,p=x>E,u.isScrollableX=m,u.isScrollableY=p,u.scrollWidth=_,u.scrollHeight=x,u.clientWidth=b,u.clientHeight=E,u.hasOverscrollBehaviorX=g,u.hasOverscrollBehaviorY=v}else m=u.isScrollableX,p=u.isScrollableY,h=u.hasOverflowX,d=u.hasOverflowY,_=u.scrollWidth,x=u.scrollHeight,b=u.clientWidth,E=u.clientHeight,g=u.hasOverscrollBehaviorX,v=u.hasOverscrollBehaviorY;if(!(h&&m||d&&p))return!1;const M=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";let S,N,U,T,z,O;if(M==="horizontal")S=Math.round(e.scrollLeft),N=_-b,U=i,T=h,z=m,O=g;else if(M==="vertical")S=Math.round(e.scrollTop),N=x-E,U=s,T=d,z=p,O=v;else return!1;return!O&&(S>=N||S<=0)?!0:(U>0?S<N:S>0)&&T&&z}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?fx(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const Op=new Set;let ga=null;function bE(o){o||(ga=new EE({lerp:.09,smoothWheel:!0,wheelMultiplier:.9}));let e=0;const i=s=>{ga?.raf(s),Op.forEach(l=>l(s)),e=requestAnimationFrame(i)};return e=requestAnimationFrame(i),()=>{cancelAnimationFrame(e),ga?.destroy(),ga=null}}function Ps(o){return Op.add(o),()=>{Op.delete(o)}}function ip(o){o?ga?.stop():ga?.start(),document.documentElement.style.overflow=o?"hidden":""}function df(o){const e=o==="#top"?0:document.querySelector(o);e!==null&&(ga?ga.scrollTo(e,{duration:1.6}):typeof e=="number"?window.scrollTo({top:e}):e.scrollIntoView(),history.replaceState(null,"",o==="#top"?" ":o))}function TE(o,e=!0){ga?ga.scrollTo(o,{immediate:e,duration:e?0:1.6}):window.scrollTo({top:o,behavior:e?"instant":"smooth"})}const _t={hero:{target:0,pos:0,pull:0,dragging:!1,hover:0,crunch:[]},intro:0,turns:{p:0},cut:{p:0},box:{slots:[],placedAt:[],flights:[],removals:[],lid:0,lidTarget:0,seal:0},cards:Array.from({length:Yl},()=>({hover:0,target:0,px:0,py:0})),pointer:{x:0,y:0,tx:0,ty:0,cx:0,cy:0},labels:{turns:[],cut:[]},reduced:!1,ready:!1,glFailed:!1},Sf=6;_t.box.slots=new Array(Sf).fill(-1);_t.box.placedAt=new Array(Sf).fill(-10);const AE=new Set;function wE(){_t.ready=!0,AE.forEach(o=>o())}const zp=new Set;function Ry(o){return zp.add(o),()=>{zp.delete(o)}}function ql(){zp.forEach(o=>o())}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wm="180",RE=0,mx=1,CE=2,Cy=1,DE=2,qa=3,zs=0,pi=1,oi=2,Os=0,Co=1,vx=2,gx=3,_x=4,Dy=5,mr=100,NE=101,UE=102,LE=103,OE=104,zE=200,Ny=201,PE=202,IE=203,pf=204,Ql=205,BE=206,FE=207,HE=208,GE=209,VE=210,kE=211,XE=212,qE=213,WE=214,Pp=0,Ip=1,Bp=2,Lo=3,Fp=4,Hp=5,Gp=6,Vp=7,Uy=0,YE=1,jE=2,Ka=0,ZE=1,KE=2,QE=3,JE=4,$E=5,tb=6,eb=7,Ly=300,Oo=301,zo=302,kp=303,Xp=304,Mf=306,qp=1e3,Za=1001,mf=1002,wi=1003,nb=1004,Lc=1005,Fi=1006,ap=1007,_a=1008,Ma=1009,Oy=1010,zy=1011,Jl=1012,Rm=1013,xr=1014,xa=1015,su=1016,Cm=1017,Dm=1018,$l=1020,Py=35902,Iy=35899,By=1021,Fy=1022,Hi=1023,tu=1026,eu=1027,Nm=1028,Um=1029,Hy=1030,Lm=1031,Om=1033,lf=33776,uf=33777,cf=33778,ff=33779,Wp=35840,Yp=35841,jp=35842,Zp=35843,Kp=36196,Qp=37492,Jp=37496,$p=37808,tm=37809,em=37810,nm=37811,im=37812,am=37813,sm=37814,rm=37815,om=37816,lm=37817,um=37818,cm=37819,fm=37820,hm=37821,dm=36492,pm=36494,mm=36495,vm=36283,gm=36284,_m=36285,xm=36286,ib=3200,ab=3201,sb=0,rb=1,ja="",Xn="srgb",Po="srgb-linear",vf="linear",Je="srgb",Wa=7680,xx=7681,ob=514,ym=519,lb=512,ub=513,cb=514,Gy=515,fb=516,hb=517,db=518,pb=519,yx=35044,jl=35048,Sx="300 es",ya=2e3,gf=2001;class Fo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const Qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Mx=1234567;const Zl=Math.PI/180,nu=180/Math.PI;function Ho(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Qn[o&255]+Qn[o>>8&255]+Qn[o>>16&255]+Qn[o>>24&255]+"-"+Qn[e&255]+Qn[e>>8&255]+"-"+Qn[e>>16&15|64]+Qn[e>>24&255]+"-"+Qn[i&63|128]+Qn[i>>8&255]+"-"+Qn[i>>16&255]+Qn[i>>24&255]+Qn[s&255]+Qn[s>>8&255]+Qn[s>>16&255]+Qn[s>>24&255]).toLowerCase()}function Ne(o,e,i){return Math.max(e,Math.min(i,o))}function zm(o,e){return(o%e+e)%e}function mb(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function vb(o,e,i){return o!==e?(i-o)/(e-o):0}function Kl(o,e,i){return(1-i)*o+i*e}function gb(o,e,i,s){return Kl(o,e,1-Math.exp(-i*s))}function _b(o,e=1){return e-Math.abs(zm(o,e*2)-e)}function xb(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function yb(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function Sb(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Mb(o,e){return o+Math.random()*(e-o)}function Eb(o){return o*(.5-Math.random())}function bb(o){o!==void 0&&(Mx=o);let e=Mx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Tb(o){return o*Zl}function Ab(o){return o*nu}function wb(o){return(o&o-1)===0&&o!==0}function Rb(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Cb(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Db(o,e,i,s,l){const u=Math.cos,h=Math.sin,d=u(i/2),m=h(i/2),p=u((e+s)/2),g=h((e+s)/2),v=u((e-s)/2),_=h((e-s)/2),x=u((s-e)/2),b=h((s-e)/2);switch(l){case"XYX":o.set(d*g,m*v,m*_,d*p);break;case"YZY":o.set(m*_,d*g,m*v,d*p);break;case"ZXZ":o.set(m*v,m*_,d*g,d*p);break;case"XZX":o.set(d*g,m*b,m*x,d*p);break;case"YXY":o.set(m*x,d*g,m*b,d*p);break;case"ZYZ":o.set(m*b,m*x,d*g,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function bo(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function si(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Io={DEG2RAD:Zl,RAD2DEG:nu,generateUUID:Ho,clamp:Ne,euclideanModulo:zm,mapLinear:mb,inverseLerp:vb,lerp:Kl,damp:gb,pingpong:_b,smoothstep:xb,smootherstep:yb,randInt:Sb,randFloat:Mb,randFloatSpread:Eb,seededRandom:bb,degToRad:Tb,radToDeg:Ab,isPowerOfTwo:wb,ceilPowerOfTwo:Rb,floorPowerOfTwo:Cb,setQuaternionFromProperEuler:Db,normalize:si,denormalize:bo};class ue{constructor(e=0,i=0){ue.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ne(this.x,e.x,i.x),this.y=Ne(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ne(this.x,e,i),this.y=Ne(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ne(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ru{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let m=s[l+0],p=s[l+1],g=s[l+2],v=s[l+3];const _=u[h+0],x=u[h+1],b=u[h+2],E=u[h+3];if(d===0){e[i+0]=m,e[i+1]=p,e[i+2]=g,e[i+3]=v;return}if(d===1){e[i+0]=_,e[i+1]=x,e[i+2]=b,e[i+3]=E;return}if(v!==E||m!==_||p!==x||g!==b){let M=1-d;const S=m*_+p*x+g*b+v*E,N=S>=0?1:-1,U=1-S*S;if(U>Number.EPSILON){const z=Math.sqrt(U),O=Math.atan2(z,S*N);M=Math.sin(M*O)/z,d=Math.sin(d*O)/z}const T=d*N;if(m=m*M+_*T,p=p*M+x*T,g=g*M+b*T,v=v*M+E*T,M===1-d){const z=1/Math.sqrt(m*m+p*p+g*g+v*v);m*=z,p*=z,g*=z,v*=z}}e[i]=m,e[i+1]=p,e[i+2]=g,e[i+3]=v}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],m=s[l+1],p=s[l+2],g=s[l+3],v=u[h],_=u[h+1],x=u[h+2],b=u[h+3];return e[i]=d*b+g*v+m*x-p*_,e[i+1]=m*b+g*_+p*v-d*x,e[i+2]=p*b+g*x+d*_-m*v,e[i+3]=g*b-d*v-m*_-p*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,m=Math.sin,p=d(s/2),g=d(l/2),v=d(u/2),_=m(s/2),x=m(l/2),b=m(u/2);switch(h){case"XYZ":this._x=_*g*v+p*x*b,this._y=p*x*v-_*g*b,this._z=p*g*b+_*x*v,this._w=p*g*v-_*x*b;break;case"YXZ":this._x=_*g*v+p*x*b,this._y=p*x*v-_*g*b,this._z=p*g*b-_*x*v,this._w=p*g*v+_*x*b;break;case"ZXY":this._x=_*g*v-p*x*b,this._y=p*x*v+_*g*b,this._z=p*g*b+_*x*v,this._w=p*g*v-_*x*b;break;case"ZYX":this._x=_*g*v-p*x*b,this._y=p*x*v+_*g*b,this._z=p*g*b-_*x*v,this._w=p*g*v+_*x*b;break;case"YZX":this._x=_*g*v+p*x*b,this._y=p*x*v+_*g*b,this._z=p*g*b-_*x*v,this._w=p*g*v-_*x*b;break;case"XZY":this._x=_*g*v-p*x*b,this._y=p*x*v-_*g*b,this._z=p*g*b+_*x*v,this._w=p*g*v+_*x*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],m=i[9],p=i[2],g=i[6],v=i[10],_=s+d+v;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(g-m)*x,this._y=(u-p)*x,this._z=(h-l)*x}else if(s>d&&s>v){const x=2*Math.sqrt(1+s-d-v);this._w=(g-m)/x,this._x=.25*x,this._y=(l+h)/x,this._z=(u+p)/x}else if(d>v){const x=2*Math.sqrt(1+d-s-v);this._w=(u-p)/x,this._x=(l+h)/x,this._y=.25*x,this._z=(m+g)/x}else{const x=2*Math.sqrt(1+v-s-d);this._w=(h-l)/x,this._x=(u+p)/x,this._y=(m+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ne(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,m=i._y,p=i._z,g=i._w;return this._x=s*g+h*d+l*p-u*m,this._y=l*g+h*m+u*d-s*p,this._z=u*g+h*p+s*m-l*d,this._w=h*g-s*d-l*m-u*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const m=1-d*d;if(m<=Number.EPSILON){const x=1-i;return this._w=x*h+i*this._w,this._x=x*s+i*this._x,this._y=x*l+i*this._y,this._z=x*u+i*this._z,this.normalize(),this}const p=Math.sqrt(m),g=Math.atan2(p,d),v=Math.sin((1-i)*g)/p,_=Math.sin(i*g)/p;return this._w=h*v+this._w*_,this._x=s*v+this._x*_,this._y=l*v+this._y*_,this._z=u*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class et{constructor(e=0,i=0,s=0){et.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(Ex.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(Ex.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,m=e.w,p=2*(h*l-d*s),g=2*(d*i-u*l),v=2*(u*s-h*i);return this.x=i+m*p+h*v-d*g,this.y=s+m*g+d*p-u*v,this.z=l+m*v+u*g-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ne(this.x,e.x,i.x),this.y=Ne(this.y,e.y,i.y),this.z=Ne(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ne(this.x,e,i),this.y=Ne(this.y,e,i),this.z=Ne(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-u*d,this.y=u*h-s*m,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return sp.copy(this).projectOnVector(e),this.sub(sp)}reflect(e){return this.sub(sp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ne(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sp=new et,Ex=new ru;class _e{constructor(e,i,s,l,u,h,d,m,p){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,m,p)}set(e,i,s,l,u,h,d,m,p){const g=this.elements;return g[0]=e,g[1]=l,g[2]=d,g[3]=i,g[4]=u,g[5]=m,g[6]=s,g[7]=h,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],g=s[4],v=s[7],_=s[2],x=s[5],b=s[8],E=l[0],M=l[3],S=l[6],N=l[1],U=l[4],T=l[7],z=l[2],O=l[5],L=l[8];return u[0]=h*E+d*N+m*z,u[3]=h*M+d*U+m*O,u[6]=h*S+d*T+m*L,u[1]=p*E+g*N+v*z,u[4]=p*M+g*U+v*O,u[7]=p*S+g*T+v*L,u[2]=_*E+x*N+b*z,u[5]=_*M+x*U+b*O,u[8]=_*S+x*T+b*L,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],m=e[6],p=e[7],g=e[8];return i*h*g-i*d*p-s*u*g+s*d*m+l*u*p-l*h*m}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],m=e[6],p=e[7],g=e[8],v=g*h-d*p,_=d*m-g*u,x=p*u-h*m,b=i*v+s*_+l*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=v*E,e[1]=(l*p-g*s)*E,e[2]=(d*s-l*h)*E,e[3]=_*E,e[4]=(g*i-l*m)*E,e[5]=(l*u-d*i)*E,e[6]=x*E,e[7]=(s*m-p*i)*E,e[8]=(h*i-s*u)*E,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const m=Math.cos(u),p=Math.sin(u);return this.set(s*m,s*p,-s*(m*h+p*d)+h+e,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(rp.makeScale(e,i)),this}rotate(e){return this.premultiply(rp.makeRotation(-e)),this}translate(e,i){return this.premultiply(rp.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rp=new _e;function Vy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function _f(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Nb(){const o=_f("canvas");return o.style.display="block",o}const bx={};function iu(o){o in bx||(bx[o]=!0,console.warn(o))}function Ub(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const Tx=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ax=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lb(){const o={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Je&&(l.r=Qa(l.r),l.g=Qa(l.g),l.b=Qa(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Je&&(l.r=Do(l.r),l.g=Do(l.g),l.b=Do(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ja?vf:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return iu("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return iu("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Po]:{primaries:e,whitePoint:s,transfer:vf,toXYZ:Tx,fromXYZ:Ax,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:e,whitePoint:s,transfer:Je,toXYZ:Tx,fromXYZ:Ax,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),o}const Pe=Lb();function Qa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Do(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let lo;class Ob{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{lo===void 0&&(lo=_f("canvas")),lo.width=e.width,lo.height=e.height;const l=lo.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=lo}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=_f("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Qa(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Qa(i[s]/255)*255):i[s]=Qa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zb=0;class Pm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=Ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(op(l[h].image)):u.push(op(l[h]))}else u=op(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function op(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Ob.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pb=0;const lp=new et;class Wn extends Fo{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=Za,l=Za,u=Fi,h=_a,d=Hi,m=Ma,p=Wn.DEFAULT_ANISOTROPY,g=ja){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Ho(),this.name="",this.source=new Pm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lp).x}get height(){return this.source.getSize(lp).y}get depth(){return this.source.getSize(lp).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ly)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qp:e.x=e.x-Math.floor(e.x);break;case Za:e.x=e.x<0?0:1;break;case mf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qp:e.y=e.y-Math.floor(e.y);break;case Za:e.y=e.y<0?0:1;break;case mf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Ly;Wn.DEFAULT_ANISOTROPY=1;class ke{constructor(e=0,i=0,s=0,l=1){ke.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const m=e.elements,p=m[0],g=m[4],v=m[8],_=m[1],x=m[5],b=m[9],E=m[2],M=m[6],S=m[10];if(Math.abs(g-_)<.01&&Math.abs(v-E)<.01&&Math.abs(b-M)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+E)<.1&&Math.abs(b+M)<.1&&Math.abs(p+x+S-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,T=(x+1)/2,z=(S+1)/2,O=(g+_)/4,L=(v+E)/4,P=(b+M)/4;return U>T&&U>z?U<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(U),l=O/s,u=L/s):T>z?T<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(T),s=O/l,u=P/l):z<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),s=L/u,l=P/u),this.set(s,l,u,i),this}let N=Math.sqrt((M-b)*(M-b)+(v-E)*(v-E)+(_-g)*(_-g));return Math.abs(N)<.001&&(N=1),this.x=(M-b)/N,this.y=(v-E)/N,this.z=(_-g)/N,this.w=Math.acos((p+x+S-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ne(this.x,e.x,i.x),this.y=Ne(this.y,e.y,i.y),this.z=Ne(this.z,e.z,i.z),this.w=Ne(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ne(this.x,e,i),this.y=Ne(this.y,e,i),this.z=Ne(this.z,e,i),this.w=Ne(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ne(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ib extends Fo{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new ke(0,0,e,i),this.scissorTest=!1,this.viewport=new ke(0,0,e,i);const l={width:e,height:i,depth:s.depth},u=new Wn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Fi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Pm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yr extends Ib{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Im extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=wi,this.minFilter=wi,this.wrapR=Za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bb extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=wi,this.minFilter=wi,this.wrapR=Za,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sr{constructor(e=new et(1/0,1/0,1/0),i=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Qi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Qi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Qi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Qi):Qi.fromBufferAttribute(u,h),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Oc.copy(s.boundingBox)),Oc.applyMatrix4(e.matrixWorld),this.union(Oc)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Pl),zc.subVectors(this.max,Pl),uo.subVectors(e.a,Pl),co.subVectors(e.b,Pl),fo.subVectors(e.c,Pl),Rs.subVectors(co,uo),Cs.subVectors(fo,co),or.subVectors(uo,fo);let i=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-or.z,or.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,or.z,0,-or.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-or.y,or.x,0];return!up(i,uo,co,fo,zc)||(i=[1,0,0,0,1,0,0,0,1],!up(i,uo,co,fo,zc))?!1:(Pc.crossVectors(Rs,Cs),i=[Pc.x,Pc.y,Pc.z],up(i,uo,co,fo,zc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Fa=[new et,new et,new et,new et,new et,new et,new et,new et],Qi=new et,Oc=new Sr,uo=new et,co=new et,fo=new et,Rs=new et,Cs=new et,or=new et,Pl=new et,zc=new et,Pc=new et,lr=new et;function up(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){lr.fromArray(o,u);const d=l.x*Math.abs(lr.x)+l.y*Math.abs(lr.y)+l.z*Math.abs(lr.z),m=e.dot(lr),p=i.dot(lr),g=s.dot(lr);if(Math.max(-Math.max(m,p,g),Math.min(m,p,g))>d)return!1}return!0}const Fb=new Sr,Il=new et,cp=new et;class Go{constructor(e=new et,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):Fb.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Il.subVectors(e,this.center);const i=Il.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Il,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Il.copy(e.center).add(cp)),this.expandByPoint(Il.copy(e.center).sub(cp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Ha=new et,fp=new et,Ic=new et,Ds=new et,hp=new et,Bc=new et,dp=new et;class Bm{constructor(e=new et,i=new et(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ha)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Ha.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Ha.copy(this.origin).addScaledVector(this.direction,i),Ha.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){fp.copy(e).add(i).multiplyScalar(.5),Ic.copy(i).sub(e).normalize(),Ds.copy(this.origin).sub(fp);const u=e.distanceTo(i)*.5,h=-this.direction.dot(Ic),d=Ds.dot(this.direction),m=-Ds.dot(Ic),p=Ds.lengthSq(),g=Math.abs(1-h*h);let v,_,x,b;if(g>0)if(v=h*m-d,_=h*d-m,b=u*g,v>=0)if(_>=-b)if(_<=b){const E=1/g;v*=E,_*=E,x=v*(v+h*_+2*d)+_*(h*v+_+2*m)+p}else _=u,v=Math.max(0,-(h*_+d)),x=-v*v+_*(_+2*m)+p;else _=-u,v=Math.max(0,-(h*_+d)),x=-v*v+_*(_+2*m)+p;else _<=-b?(v=Math.max(0,-(-h*u+d)),_=v>0?-u:Math.min(Math.max(-u,-m),u),x=-v*v+_*(_+2*m)+p):_<=b?(v=0,_=Math.min(Math.max(-u,-m),u),x=_*(_+2*m)+p):(v=Math.max(0,-(h*u+d)),_=v>0?u:Math.min(Math.max(-u,-m),u),x=-v*v+_*(_+2*m)+p);else _=h>0?-u:u,v=Math.max(0,-(h*_+d)),x=-v*v+_*(_+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(fp).addScaledVector(Ic,_),x}intersectSphere(e,i){Ha.subVectors(e.center,this.origin);const s=Ha.dot(this.direction),l=Ha.dot(Ha)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,m;const p=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return p>=0?(s=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p):(s=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p),g>=0?(u=(e.min.y-_.y)*g,h=(e.max.y-_.y)*g):(u=(e.max.y-_.y)*g,h=(e.min.y-_.y)*g),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),v>=0?(d=(e.min.z-_.z)*v,m=(e.max.z-_.z)*v):(d=(e.max.z-_.z)*v,m=(e.min.z-_.z)*v),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Ha)!==null}intersectTriangle(e,i,s,l,u){hp.subVectors(i,e),Bc.subVectors(s,e),dp.crossVectors(hp,Bc);let h=this.direction.dot(dp),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Ds.subVectors(this.origin,e);const m=d*this.direction.dot(Bc.crossVectors(Ds,Bc));if(m<0)return null;const p=d*this.direction.dot(hp.cross(Ds));if(p<0||m+p>h)return null;const g=-d*Ds.dot(dp);return g<0?null:this.at(g/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cn{constructor(e,i,s,l,u,h,d,m,p,g,v,_,x,b,E,M){cn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,m,p,g,v,_,x,b,E,M)}set(e,i,s,l,u,h,d,m,p,g,v,_,x,b,E,M){const S=this.elements;return S[0]=e,S[4]=i,S[8]=s,S[12]=l,S[1]=u,S[5]=h,S[9]=d,S[13]=m,S[2]=p,S[6]=g,S[10]=v,S[14]=_,S[3]=x,S[7]=b,S[11]=E,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new cn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/ho.setFromMatrixColumn(e,0).length(),u=1/ho.setFromMatrixColumn(e,1).length(),h=1/ho.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),g=Math.cos(u),v=Math.sin(u);if(e.order==="XYZ"){const _=h*g,x=h*v,b=d*g,E=d*v;i[0]=m*g,i[4]=-m*v,i[8]=p,i[1]=x+b*p,i[5]=_-E*p,i[9]=-d*m,i[2]=E-_*p,i[6]=b+x*p,i[10]=h*m}else if(e.order==="YXZ"){const _=m*g,x=m*v,b=p*g,E=p*v;i[0]=_+E*d,i[4]=b*d-x,i[8]=h*p,i[1]=h*v,i[5]=h*g,i[9]=-d,i[2]=x*d-b,i[6]=E+_*d,i[10]=h*m}else if(e.order==="ZXY"){const _=m*g,x=m*v,b=p*g,E=p*v;i[0]=_-E*d,i[4]=-h*v,i[8]=b+x*d,i[1]=x+b*d,i[5]=h*g,i[9]=E-_*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(e.order==="ZYX"){const _=h*g,x=h*v,b=d*g,E=d*v;i[0]=m*g,i[4]=b*p-x,i[8]=_*p+E,i[1]=m*v,i[5]=E*p+_,i[9]=x*p-b,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(e.order==="YZX"){const _=h*m,x=h*p,b=d*m,E=d*p;i[0]=m*g,i[4]=E-_*v,i[8]=b*v+x,i[1]=v,i[5]=h*g,i[9]=-d*g,i[2]=-p*g,i[6]=x*v+b,i[10]=_-E*v}else if(e.order==="XZY"){const _=h*m,x=h*p,b=d*m,E=d*p;i[0]=m*g,i[4]=-v,i[8]=p*g,i[1]=_*v+E,i[5]=h*g,i[9]=x*v-b,i[2]=b*v-x,i[6]=d*g,i[10]=E*v+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hb,e,Gb)}lookAt(e,i,s){const l=this.elements;return Ti.subVectors(e,i),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Ns.crossVectors(s,Ti),Ns.lengthSq()===0&&(Math.abs(s.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Ns.crossVectors(s,Ti)),Ns.normalize(),Fc.crossVectors(Ti,Ns),l[0]=Ns.x,l[4]=Fc.x,l[8]=Ti.x,l[1]=Ns.y,l[5]=Fc.y,l[9]=Ti.y,l[2]=Ns.z,l[6]=Fc.z,l[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],g=s[1],v=s[5],_=s[9],x=s[13],b=s[2],E=s[6],M=s[10],S=s[14],N=s[3],U=s[7],T=s[11],z=s[15],O=l[0],L=l[4],P=l[8],C=l[12],w=l[1],I=l[5],j=l[9],st=l[13],ft=l[2],Y=l[6],W=l[10],rt=l[14],K=l[3],xt=l[7],St=l[11],Nt=l[15];return u[0]=h*O+d*w+m*ft+p*K,u[4]=h*L+d*I+m*Y+p*xt,u[8]=h*P+d*j+m*W+p*St,u[12]=h*C+d*st+m*rt+p*Nt,u[1]=g*O+v*w+_*ft+x*K,u[5]=g*L+v*I+_*Y+x*xt,u[9]=g*P+v*j+_*W+x*St,u[13]=g*C+v*st+_*rt+x*Nt,u[2]=b*O+E*w+M*ft+S*K,u[6]=b*L+E*I+M*Y+S*xt,u[10]=b*P+E*j+M*W+S*St,u[14]=b*C+E*st+M*rt+S*Nt,u[3]=N*O+U*w+T*ft+z*K,u[7]=N*L+U*I+T*Y+z*xt,u[11]=N*P+U*j+T*W+z*St,u[15]=N*C+U*st+T*rt+z*Nt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],m=e[9],p=e[13],g=e[2],v=e[6],_=e[10],x=e[14],b=e[3],E=e[7],M=e[11],S=e[15];return b*(+u*m*v-l*p*v-u*d*_+s*p*_+l*d*x-s*m*x)+E*(+i*m*x-i*p*_+u*h*_-l*h*x+l*p*g-u*m*g)+M*(+i*p*v-i*d*x-u*h*v+s*h*x+u*d*g-s*p*g)+S*(-l*d*g-i*m*v+i*d*_+l*h*v-s*h*_+s*m*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],m=e[6],p=e[7],g=e[8],v=e[9],_=e[10],x=e[11],b=e[12],E=e[13],M=e[14],S=e[15],N=v*M*p-E*_*p+E*m*x-d*M*x-v*m*S+d*_*S,U=b*_*p-g*M*p-b*m*x+h*M*x+g*m*S-h*_*S,T=g*E*p-b*v*p+b*d*x-h*E*x-g*d*S+h*v*S,z=b*v*m-g*E*m-b*d*_+h*E*_+g*d*M-h*v*M,O=i*N+s*U+l*T+u*z;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/O;return e[0]=N*L,e[1]=(E*_*u-v*M*u-E*l*x+s*M*x+v*l*S-s*_*S)*L,e[2]=(d*M*u-E*m*u+E*l*p-s*M*p-d*l*S+s*m*S)*L,e[3]=(v*m*u-d*_*u-v*l*p+s*_*p+d*l*x-s*m*x)*L,e[4]=U*L,e[5]=(g*M*u-b*_*u+b*l*x-i*M*x-g*l*S+i*_*S)*L,e[6]=(b*m*u-h*M*u-b*l*p+i*M*p+h*l*S-i*m*S)*L,e[7]=(h*_*u-g*m*u+g*l*p-i*_*p-h*l*x+i*m*x)*L,e[8]=T*L,e[9]=(b*v*u-g*E*u-b*s*x+i*E*x+g*s*S-i*v*S)*L,e[10]=(h*E*u-b*d*u+b*s*p-i*E*p-h*s*S+i*d*S)*L,e[11]=(g*d*u-h*v*u-g*s*p+i*v*p+h*s*x-i*d*x)*L,e[12]=z*L,e[13]=(g*E*l-b*v*l+b*s*_-i*E*_-g*s*M+i*v*M)*L,e[14]=(b*d*l-h*E*l-b*s*m+i*E*m+h*s*M-i*d*M)*L,e[15]=(h*v*l-g*d*l+g*s*m-i*v*m-h*s*_+i*d*_)*L,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,m=e.z,p=u*h,g=u*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,g*d+s,g*m-l*h,0,p*m-l*d,g*m+l*h,u*m*m+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,m=i._w,p=u+u,g=h+h,v=d+d,_=u*p,x=u*g,b=u*v,E=h*g,M=h*v,S=d*v,N=m*p,U=m*g,T=m*v,z=s.x,O=s.y,L=s.z;return l[0]=(1-(E+S))*z,l[1]=(x+T)*z,l[2]=(b-U)*z,l[3]=0,l[4]=(x-T)*O,l[5]=(1-(_+S))*O,l[6]=(M+N)*O,l[7]=0,l[8]=(b+U)*L,l[9]=(M-N)*L,l[10]=(1-(_+E))*L,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=ho.set(l[0],l[1],l[2]).length();const h=ho.set(l[4],l[5],l[6]).length(),d=ho.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Ji.copy(this);const p=1/u,g=1/h,v=1/d;return Ji.elements[0]*=p,Ji.elements[1]*=p,Ji.elements[2]*=p,Ji.elements[4]*=g,Ji.elements[5]*=g,Ji.elements[6]*=g,Ji.elements[8]*=v,Ji.elements[9]*=v,Ji.elements[10]*=v,i.setFromRotationMatrix(Ji),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=ya,m=!1){const p=this.elements,g=2*u/(i-e),v=2*u/(s-l),_=(i+e)/(i-e),x=(s+l)/(s-l);let b,E;if(m)b=u/(h-u),E=h*u/(h-u);else if(d===ya)b=-(h+u)/(h-u),E=-2*h*u/(h-u);else if(d===gf)b=-h/(h-u),E=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=b,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=ya,m=!1){const p=this.elements,g=2/(i-e),v=2/(s-l),_=-(i+e)/(i-e),x=-(s+l)/(s-l);let b,E;if(m)b=1/(h-u),E=h/(h-u);else if(d===ya)b=-2/(h-u),E=-(h+u)/(h-u);else if(d===gf)b=-1/(h-u),E=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=v,p[9]=0,p[13]=x,p[2]=0,p[6]=0,p[10]=b,p[14]=E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const ho=new et,Ji=new cn,Hb=new et(0,0,0),Gb=new et(1,1,1),Ns=new et,Fc=new et,Ti=new et,wx=new cn,Rx=new ru;class Ja{constructor(e=0,i=0,s=0,l=Ja.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],m=l[1],p=l[5],g=l[9],v=l[2],_=l[6],x=l[10];switch(i){case"XYZ":this._y=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Ne(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Ne(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return wx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Rx.setFromEuler(this),this.setFromQuaternion(Rx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ja.DEFAULT_ORDER="XYZ";class Fm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vb=0;const Cx=new et,po=new ru,Ga=new cn,Hc=new et,Bl=new et,kb=new et,Xb=new ru,Dx=new et(1,0,0),Nx=new et(0,1,0),Ux=new et(0,0,1),Lx={type:"added"},qb={type:"removed"},mo={type:"childadded",child:null},pp={type:"childremoved",child:null};class mi extends Fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mi.DEFAULT_UP.clone();const e=new et,i=new Ja,s=new ru,l=new et(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new cn},normalMatrix:{value:new _e}}),this.matrix=new cn,this.matrixWorld=new cn,this.matrixAutoUpdate=mi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return po.setFromAxisAngle(e,i),this.quaternion.multiply(po),this}rotateOnWorldAxis(e,i){return po.setFromAxisAngle(e,i),this.quaternion.premultiply(po),this}rotateX(e){return this.rotateOnAxis(Dx,e)}rotateY(e){return this.rotateOnAxis(Nx,e)}rotateZ(e){return this.rotateOnAxis(Ux,e)}translateOnAxis(e,i){return Cx.copy(e).applyQuaternion(this.quaternion),this.position.add(Cx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(Dx,e)}translateY(e){return this.translateOnAxis(Nx,e)}translateZ(e){return this.translateOnAxis(Ux,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ga.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Hc.copy(e):Hc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Bl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ga.lookAt(Bl,Hc,this.up):Ga.lookAt(Hc,Bl,this.up),this.quaternion.setFromRotationMatrix(Ga),l&&(Ga.extractRotation(l.matrixWorld),po.setFromRotationMatrix(Ga),this.quaternion.premultiply(po.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Lx),mo.child=e,this.dispatchEvent(mo),mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(qb),pp.child=e,this.dispatchEvent(pp),pp.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ga.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ga.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ga),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Lx),mo.child=e,this.dispatchEvent(mo),mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,e,kb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bl,Xb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(e)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,g=m.length;p<g;p++){const v=m[p];u(e.shapes,v)}else u(e.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(u(e.materials,this.material[m]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(u(e.animations,m))}}if(i){const d=h(e.geometries),m=h(e.materials),p=h(e.textures),g=h(e.images),v=h(e.shapes),_=h(e.skeletons),x=h(e.animations),b=h(e.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),g.length>0&&(s.images=g),v.length>0&&(s.shapes=v),_.length>0&&(s.skeletons=_),x.length>0&&(s.animations=x),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const m=[];for(const p in d){const g=d[p];delete g.metadata,m.push(g)}return m}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}mi.DEFAULT_UP=new et(0,1,0);mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $i=new et,Va=new et,mp=new et,ka=new et,vo=new et,go=new et,Ox=new et,vp=new et,gp=new et,_p=new et,xp=new ke,yp=new ke,Sp=new ke;class ea{constructor(e=new et,i=new et,s=new et){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),$i.subVectors(e,i),l.cross($i);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){$i.subVectors(l,i),Va.subVectors(s,i),mp.subVectors(e,i);const h=$i.dot($i),d=$i.dot(Va),m=$i.dot(mp),p=Va.dot(Va),g=Va.dot(mp),v=h*p-d*d;if(v===0)return u.set(0,0,0),null;const _=1/v,x=(p*m-d*g)*_,b=(h*g-d*m)*_;return u.set(1-x-b,b,x)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ka)===null?!1:ka.x>=0&&ka.y>=0&&ka.x+ka.y<=1}static getInterpolation(e,i,s,l,u,h,d,m){return this.getBarycoord(e,i,s,l,ka)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,ka.x),m.addScaledVector(h,ka.y),m.addScaledVector(d,ka.z),m)}static getInterpolatedAttribute(e,i,s,l,u,h){return xp.setScalar(0),yp.setScalar(0),Sp.setScalar(0),xp.fromBufferAttribute(e,i),yp.fromBufferAttribute(e,s),Sp.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(xp,u.x),h.addScaledVector(yp,u.y),h.addScaledVector(Sp,u.z),h}static isFrontFacing(e,i,s,l){return $i.subVectors(s,i),Va.subVectors(e,i),$i.cross(Va).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Va.subVectors(this.a,this.b),$i.cross(Va).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ea.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ea.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return ea.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return ea.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ea.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;vo.subVectors(l,s),go.subVectors(u,s),vp.subVectors(e,s);const m=vo.dot(vp),p=go.dot(vp);if(m<=0&&p<=0)return i.copy(s);gp.subVectors(e,l);const g=vo.dot(gp),v=go.dot(gp);if(g>=0&&v<=g)return i.copy(l);const _=m*v-g*p;if(_<=0&&m>=0&&g<=0)return h=m/(m-g),i.copy(s).addScaledVector(vo,h);_p.subVectors(e,u);const x=vo.dot(_p),b=go.dot(_p);if(b>=0&&x<=b)return i.copy(u);const E=x*p-m*b;if(E<=0&&p>=0&&b<=0)return d=p/(p-b),i.copy(s).addScaledVector(go,d);const M=g*b-x*v;if(M<=0&&v-g>=0&&x-b>=0)return Ox.subVectors(u,l),d=(v-g)/(v-g+(x-b)),i.copy(l).addScaledVector(Ox,d);const S=1/(M+E+_);return h=E*S,d=_*S,i.copy(s).addScaledVector(vo,h).addScaledVector(go,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ky={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Us={h:0,s:0,l:0},Gc={h:0,s:0,l:0};function Mp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class fe{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Pe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Pe.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Pe.workingColorSpace){if(e=zm(e,1),i=Ne(i,0,1),s=Ne(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=Mp(h,u,e+1/3),this.g=Mp(h,u,e),this.b=Mp(h,u,e-1/3)}return Pe.colorSpaceToWorking(this,l),this}setStyle(e,i=Xn){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Xn){const s=ky[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}copyLinearToSRGB(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xn){return Pe.workingToColorSpace(Jn.copy(this),e),Math.round(Ne(Jn.r*255,0,255))*65536+Math.round(Ne(Jn.g*255,0,255))*256+Math.round(Ne(Jn.b*255,0,255))}getHexString(e=Xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Pe.workingColorSpace){Pe.workingToColorSpace(Jn.copy(this),i);const s=Jn.r,l=Jn.g,u=Jn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let m,p;const g=(d+h)/2;if(d===h)m=0,p=0;else{const v=h-d;switch(p=g<=.5?v/(h+d):v/(2-h-d),h){case s:m=(l-u)/v+(l<u?6:0);break;case l:m=(u-s)/v+2;break;case u:m=(s-l)/v+4;break}m/=6}return e.h=m,e.s=p,e.l=g,e}getRGB(e,i=Pe.workingColorSpace){return Pe.workingToColorSpace(Jn.copy(this),i),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=Xn){Pe.workingToColorSpace(Jn.copy(this),e);const i=Jn.r,s=Jn.g,l=Jn.b;return e!==Xn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Us),this.setHSL(Us.h+e,Us.s+i,Us.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Us),e.getHSL(Gc);const s=Kl(Us.h,Gc.h,i),l=Kl(Us.s,Gc.s,i),u=Kl(Us.l,Gc.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jn=new fe;fe.NAMES=ky;let Wb=0;class ou extends Fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wb++}),this.uuid=Ho(),this.name="",this.type="Material",this.blending=Co,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pf,this.blendDst=Ql,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Co&&(s.blending=this.blending),this.side!==zs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==pf&&(s.blendSrc=this.blendSrc),this.blendDst!==Ql&&(s.blendDst=this.blendDst),this.blendEquation!==mr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Lo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ym&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wa&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Wa&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Wa&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const m=u[d];delete m.metadata,h.push(m)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xy extends ou{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ja,this.combine=Uy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const An=new et,Vc=new ue;let Yb=0;class qn{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yb++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=yx,this.updateRanges=[],this.gpuType=xa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Vc.fromBufferAttribute(this,i),Vc.applyMatrix3(e),this.setXY(i,Vc.x,Vc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)An.fromBufferAttribute(this,i),An.applyMatrix3(e),this.setXYZ(i,An.x,An.y,An.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)An.fromBufferAttribute(this,i),An.applyMatrix4(e),this.setXYZ(i,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)An.fromBufferAttribute(this,i),An.applyNormalMatrix(e),this.setXYZ(i,An.x,An.y,An.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)An.fromBufferAttribute(this,i),An.transformDirection(e),this.setXYZ(i,An.x,An.y,An.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=bo(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=si(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=bo(i,this.array)),i}setX(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=bo(i,this.array)),i}setY(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=bo(i,this.array)),i}setZ(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=bo(i,this.array)),i}setW(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),s=si(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),s=si(s,this.array),l=si(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),s=si(s,this.array),l=si(l,this.array),u=si(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==yx&&(e.usage=this.usage),e}}class qy extends qn{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class Wy extends qn{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class Sa extends qn{constructor(e,i,s){super(new Float32Array(e),i,s)}}let jb=0;const Bi=new cn,Ep=new mi,_o=new et,Ai=new Sr,Fl=new Sr,Pn=new et;class ki extends Fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vy(e)?Wy:qy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new _e().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,i,s){return Bi.makeTranslation(e,i,s),this.applyMatrix4(Bi),this}scale(e,i,s){return Bi.makeScale(e,i,s),this.applyMatrix4(Bi),this}lookAt(e){return Ep.lookAt(e),Ep.updateMatrix(),this.applyMatrix4(Ep.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Sa(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sr);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];Ai.setFromBufferAttribute(u),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Go);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(e){const s=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];Fl.setFromBufferAttribute(d),this.morphTargetsRelative?(Pn.addVectors(Ai.min,Fl.min),Ai.expandByPoint(Pn),Pn.addVectors(Ai.max,Fl.max),Ai.expandByPoint(Pn)):(Ai.expandByPoint(Fl.min),Ai.expandByPoint(Fl.max))}Ai.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)Pn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Pn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],m=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)Pn.fromBufferAttribute(d,p),m&&(_o.fromBufferAttribute(e,p),Pn.add(_o)),l=Math.max(l,s.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qn(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let P=0;P<s.count;P++)d[P]=new et,m[P]=new et;const p=new et,g=new et,v=new et,_=new ue,x=new ue,b=new ue,E=new et,M=new et;function S(P,C,w){p.fromBufferAttribute(s,P),g.fromBufferAttribute(s,C),v.fromBufferAttribute(s,w),_.fromBufferAttribute(u,P),x.fromBufferAttribute(u,C),b.fromBufferAttribute(u,w),g.sub(p),v.sub(p),x.sub(_),b.sub(_);const I=1/(x.x*b.y-b.x*x.y);isFinite(I)&&(E.copy(g).multiplyScalar(b.y).addScaledVector(v,-x.y).multiplyScalar(I),M.copy(v).multiplyScalar(x.x).addScaledVector(g,-b.x).multiplyScalar(I),d[P].add(E),d[C].add(E),d[w].add(E),m[P].add(M),m[C].add(M),m[w].add(M))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let P=0,C=N.length;P<C;++P){const w=N[P],I=w.start,j=w.count;for(let st=I,ft=I+j;st<ft;st+=3)S(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const U=new et,T=new et,z=new et,O=new et;function L(P){z.fromBufferAttribute(l,P),O.copy(z);const C=d[P];U.copy(C),U.sub(z.multiplyScalar(z.dot(C))).normalize(),T.crossVectors(O,C);const I=T.dot(m[P])<0?-1:1;h.setXYZW(P,U.x,U.y,U.z,I)}for(let P=0,C=N.length;P<C;++P){const w=N[P],I=w.start,j=w.count;for(let st=I,ft=I+j;st<ft;st+=3)L(e.getX(st+0)),L(e.getX(st+1)),L(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new qn(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,x=s.count;_<x;_++)s.setXYZ(_,0,0,0);const l=new et,u=new et,h=new et,d=new et,m=new et,p=new et,g=new et,v=new et;if(e)for(let _=0,x=e.count;_<x;_+=3){const b=e.getX(_+0),E=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,b),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),g.subVectors(h,u),v.subVectors(l,u),g.cross(v),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,E),p.fromBufferAttribute(s,M),d.add(g),m.add(g),p.add(g),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(E,m.x,m.y,m.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let _=0,x=i.count;_<x;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),g.subVectors(h,u),v.subVectors(l,u),g.cross(v),s.setXYZ(_+0,g.x,g.y,g.z),s.setXYZ(_+1,g.x,g.y,g.z),s.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Pn.fromBufferAttribute(e,i),Pn.normalize(),e.setXYZ(i,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(d,m){const p=d.array,g=d.itemSize,v=d.normalized,_=new p.constructor(m.length*g);let x=0,b=0;for(let E=0,M=m.length;E<M;E++){d.isInterleavedBufferAttribute?x=m[E]*d.data.stride+d.offset:x=m[E]*g;for(let S=0;S<g;S++)_[b++]=p[x++]}return new qn(_,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ki,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=e(m,s);i.setAttribute(d,p)}const u=this.morphAttributes;for(const d in u){const m=[],p=u[d];for(let g=0,v=p.length;g<v;g++){const _=p[g],x=e(_,s);m.push(x)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(e[p]=m[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];e.data.attributes[m]=p.toJSON(e.data)}const l={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],g=[];for(let v=0,_=p.length;v<_;v++){const x=p[v];g.push(x.toJSON(e.data))}g.length>0&&(l[m]=g,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const g=l[p];this.setAttribute(p,g.clone(i))}const u=e.morphAttributes;for(const p in u){const g=[],v=u[p];for(let _=0,x=v.length;_<x;_++)g.push(v[_].clone(i));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,g=h.length;p<g;p++){const v=h[p];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=e.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zx=new cn,ur=new Bm,kc=new Go,Px=new et,Xc=new et,qc=new et,Wc=new et,bp=new et,Yc=new et,Ix=new et,jc=new et;class De extends mi{constructor(e=new ki,i=new Xy){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){Yc.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const g=d[m],v=u[m];g!==0&&(bp.fromBufferAttribute(v,e),h?Yc.addScaledVector(bp,g):Yc.addScaledVector(bp.sub(i),g))}i.add(Yc)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),kc.copy(s.boundingSphere),kc.applyMatrix4(u),ur.copy(e.ray).recast(e.near),!(kc.containsPoint(ur.origin)===!1&&(ur.intersectSphere(kc,Px)===null||ur.origin.distanceToSquared(Px)>(e.far-e.near)**2))&&(zx.copy(u).invert(),ur.copy(e.ray).applyMatrix4(zx),!(s.boundingBox!==null&&ur.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ur)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,m=u.attributes.position,p=u.attributes.uv,g=u.attributes.uv1,v=u.attributes.normal,_=u.groups,x=u.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,E=_.length;b<E;b++){const M=_[b],S=h[M.materialIndex],N=Math.max(M.start,x.start),U=Math.min(d.count,Math.min(M.start+M.count,x.start+x.count));for(let T=N,z=U;T<z;T+=3){const O=d.getX(T),L=d.getX(T+1),P=d.getX(T+2);l=Zc(this,S,e,s,p,g,v,O,L,P),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,x.start),E=Math.min(d.count,x.start+x.count);for(let M=b,S=E;M<S;M+=3){const N=d.getX(M),U=d.getX(M+1),T=d.getX(M+2);l=Zc(this,h,e,s,p,g,v,N,U,T),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let b=0,E=_.length;b<E;b++){const M=_[b],S=h[M.materialIndex],N=Math.max(M.start,x.start),U=Math.min(m.count,Math.min(M.start+M.count,x.start+x.count));for(let T=N,z=U;T<z;T+=3){const O=T,L=T+1,P=T+2;l=Zc(this,S,e,s,p,g,v,O,L,P),l&&(l.faceIndex=Math.floor(T/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,x.start),E=Math.min(m.count,x.start+x.count);for(let M=b,S=E;M<S;M+=3){const N=M,U=M+1,T=M+2;l=Zc(this,h,e,s,p,g,v,N,U,T),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function Zb(o,e,i,s,l,u,h,d){let m;if(e.side===pi?m=s.intersectTriangle(h,u,l,!0,d):m=s.intersectTriangle(l,u,h,e.side===zs,d),m===null)return null;jc.copy(d),jc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(jc);return p<i.near||p>i.far?null:{distance:p,point:jc.clone(),object:o}}function Zc(o,e,i,s,l,u,h,d,m,p){o.getVertexPosition(d,Xc),o.getVertexPosition(m,qc),o.getVertexPosition(p,Wc);const g=Zb(o,e,i,s,Xc,qc,Wc,Ix);if(g){const v=new et;ea.getBarycoord(Ix,Xc,qc,Wc,v),l&&(g.uv=ea.getInterpolatedAttribute(l,d,m,p,v,new ue)),u&&(g.uv1=ea.getInterpolatedAttribute(u,d,m,p,v,new ue)),h&&(g.normal=ea.getInterpolatedAttribute(h,d,m,p,v,new et),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const _={a:d,b:m,c:p,normal:new et,materialIndex:0};ea.getNormal(Xc,qc,Wc,_.normal),g.face=_,g.barycoord=v}return g}class Gi extends ki{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const m=[],p=[],g=[],v=[];let _=0,x=0;b("z","y","x",-1,-1,s,i,e,h,u,0),b("z","y","x",1,-1,s,i,-e,h,u,1),b("x","z","y",1,1,e,s,i,l,h,2),b("x","z","y",1,-1,e,s,-i,l,h,3),b("x","y","z",1,-1,e,i,s,l,u,4),b("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new Sa(p,3)),this.setAttribute("normal",new Sa(g,3)),this.setAttribute("uv",new Sa(v,2));function b(E,M,S,N,U,T,z,O,L,P,C){const w=T/L,I=z/P,j=T/2,st=z/2,ft=O/2,Y=L+1,W=P+1;let rt=0,K=0;const xt=new et;for(let St=0;St<W;St++){const Nt=St*I-st;for(let se=0;se<Y;se++){const Me=se*w-j;xt[E]=Me*N,xt[M]=Nt*U,xt[S]=ft,p.push(xt.x,xt.y,xt.z),xt[E]=0,xt[M]=0,xt[S]=O>0?1:-1,g.push(xt.x,xt.y,xt.z),v.push(se/L),v.push(1-St/P),rt+=1}}for(let St=0;St<P;St++)for(let Nt=0;Nt<L;Nt++){const se=_+Nt+Y*St,Me=_+Nt+Y*(St+1),V=_+(Nt+1)+Y*(St+1),dt=_+(Nt+1)+Y*St;m.push(se,Me,dt),m.push(Me,V,dt),K+=6}d.addGroup(x,K,C),x+=K,_+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Bo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function ri(o){const e={};for(let i=0;i<o.length;i++){const s=Bo(o[i]);for(const l in s)e[l]=s[l]}return e}function Kb(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Yy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pe.workingColorSpace}const Qb={clone:Bo,merge:ri};var Jb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$b=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends ou{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jb,this.fragmentShader=$b,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bo(e.uniforms),this.uniformsGroups=Kb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class jy extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new cn,this.projectionMatrix=new cn,this.projectionMatrixInverse=new cn,this.coordinateSystem=ya,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ls=new et,Bx=new ue,Fx=new ue;class di extends jy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=nu*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nu*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,i){return this.getViewBounds(e,Bx,Fx),i.subVectors(Fx,Bx)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Zl*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;u+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const xo=-90,yo=1;class tT extends mi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new di(xo,yo,e,i);l.layers=this.layers,this.add(l);const u=new di(xo,yo,e,i);u.layers=this.layers,this.add(u);const h=new di(xo,yo,e,i);h.layers=this.layers,this.add(h);const d=new di(xo,yo,e,i);d.layers=this.layers,this.add(d);const m=new di(xo,yo,e,i);m.layers=this.layers,this.add(m);const p=new di(xo,yo,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,m]=i;for(const p of i)this.remove(p);if(e===ya)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(e===gf)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,m,p,g]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,m),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=E,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(v,_,x),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class Zy extends Wn{constructor(e=[],i=Oo,s,l,u,h,d,m,p,g){super(e,i,s,l,u,h,d,m,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class eT extends yr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Zy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Gi(5,5,5),u=new ln({name:"CubemapFromEquirect",uniforms:Bo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:pi,blending:Os});u.uniforms.tEquirect.value=i;const h=new De(l,u),d=i.minFilter;return i.minFilter===_a&&(i.minFilter=Fi),new tT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class pn extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nT={type:"move"};class Tp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const E of e.hand.values()){const M=i.getJointPose(E,s),S=this._getHandJoint(p,E);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const g=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],_=g.position.distanceTo(v.position),x=.02,b=.005;p.inputState.pinching&&_>x+b?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=x-b&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else m!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(nT)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new pn;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class Vi extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ja,this.environmentIntensity=1,this.environmentRotation=new Ja,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class Ky extends Wn{constructor(e=null,i=1,s=1,l,u,h,d,m,p=wi,g=wi,v,_){super(null,h,d,m,p,g,l,u,v,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class No extends qn{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const So=new cn,Hx=new cn,Kc=[],Gx=new Sr,iT=new cn,Hl=new De,Gl=new Go;class aT extends De{constructor(e,i,s){super(e,i),this.isInstancedMesh=!0,this.instanceMatrix=new No(new Float32Array(s*16),16),this.instanceColor=null,this.morphTexture=null,this.count=s,this.boundingBox=null,this.boundingSphere=null;for(let l=0;l<s;l++)this.setMatrixAt(l,iT)}computeBoundingBox(){const e=this.geometry,i=this.count;this.boundingBox===null&&(this.boundingBox=new Sr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,So),Gx.copy(e.boundingBox).applyMatrix4(So),this.boundingBox.union(Gx)}computeBoundingSphere(){const e=this.geometry,i=this.count;this.boundingSphere===null&&(this.boundingSphere=new Go),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let s=0;s<i;s++)this.getMatrixAt(s,So),Gl.copy(e.boundingSphere).applyMatrix4(So),this.boundingSphere.union(Gl)}copy(e,i){return super.copy(e,i),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,i){i.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,i){i.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,i){const s=i.morphTargetInfluences,l=this.morphTexture.source.data.data,u=s.length+1,h=e*u+1;for(let d=0;d<s.length;d++)s[d]=l[h+d]}raycast(e,i){const s=this.matrixWorld,l=this.count;if(Hl.geometry=this.geometry,Hl.material=this.material,Hl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gl.copy(this.boundingSphere),Gl.applyMatrix4(s),e.ray.intersectsSphere(Gl)!==!1))for(let u=0;u<l;u++){this.getMatrixAt(u,So),Hx.multiplyMatrices(s,So),Hl.matrixWorld=Hx,Hl.raycast(e,Kc);for(let h=0,d=Kc.length;h<d;h++){const m=Kc[h];m.instanceId=u,m.object=this,i.push(m)}Kc.length=0}}setColorAt(e,i){this.instanceColor===null&&(this.instanceColor=new No(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),i.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,i){i.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,i){const s=i.morphTargetInfluences,l=s.length+1;this.morphTexture===null&&(this.morphTexture=new Ky(new Float32Array(l*this.count),l,this.count,Nm,xa));const u=this.morphTexture.source.data.data;let h=0;for(let p=0;p<s.length;p++)h+=s[p];const d=this.geometry.morphTargetsRelative?1:1-h,m=l*e;u[m]=d,u.set(s,m+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ap=new et,sT=new et,rT=new _e;class Ya{constructor(e=new et(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Ap.subVectors(s,i).cross(sT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Ap),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||rT.getNormalMatrix(e),l=this.coplanarPoint(Ap).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const cr=new Go,oT=new ue(.5,.5),Qc=new et;class Qy{constructor(e=new Ya,i=new Ya,s=new Ya,l=new Ya,u=new Ya,h=new Ya){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ya,s=!1){const l=this.planes,u=e.elements,h=u[0],d=u[1],m=u[2],p=u[3],g=u[4],v=u[5],_=u[6],x=u[7],b=u[8],E=u[9],M=u[10],S=u[11],N=u[12],U=u[13],T=u[14],z=u[15];if(l[0].setComponents(p-h,x-g,S-b,z-N).normalize(),l[1].setComponents(p+h,x+g,S+b,z+N).normalize(),l[2].setComponents(p+d,x+v,S+E,z+U).normalize(),l[3].setComponents(p-d,x-v,S-E,z-U).normalize(),s)l[4].setComponents(m,_,M,T).normalize(),l[5].setComponents(p-m,x-_,S-M,z-T).normalize();else if(l[4].setComponents(p-m,x-_,S-M,z-T).normalize(),i===ya)l[5].setComponents(p+m,x+_,S+M,z+T).normalize();else if(i===gf)l[5].setComponents(m,_,M,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);const i=oT.distanceTo(e.center);return cr.radius=.7071067811865476+i,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Qc.x=l.normal.x>0?e.max.x:e.min.x,Qc.y=l.normal.y>0?e.max.y:e.min.y,Qc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Qc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class lT extends ou{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vx=new cn,Sm=new Bm,Jc=new Go,$c=new et;class uT extends mi{constructor(e=new ki,i=new lT){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,i){const s=this.geometry,l=this.matrixWorld,u=e.params.Points.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Jc.copy(s.boundingSphere),Jc.applyMatrix4(l),Jc.radius+=u,e.ray.intersectsSphere(Jc)===!1)return;Vx.copy(l).invert(),Sm.copy(e.ray).applyMatrix4(Vx);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=s.index,v=s.attributes.position;if(p!==null){const _=Math.max(0,h.start),x=Math.min(p.count,h.start+h.count);for(let b=_,E=x;b<E;b++){const M=p.getX(b);$c.fromBufferAttribute(v,M),kx($c,M,m,l,e,i,this)}}else{const _=Math.max(0,h.start),x=Math.min(v.count,h.start+h.count);for(let b=_,E=x;b<E;b++)$c.fromBufferAttribute(v,b),kx($c,b,m,l,e,i,this)}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function kx(o,e,i,s,l,u,h){const d=Sm.distanceSqToPoint(o);if(d<i){const m=new et;Sm.closestPointToPoint(o,m),m.applyMatrix4(s);const p=l.ray.origin.distanceTo(m);if(p<l.near||p>l.far)return;u.push({distance:p,distanceToRay:Math.sqrt(d),point:m,index:e,face:null,faceIndex:null,barycoord:null,object:h})}}class Jy extends Wn{constructor(e,i,s,l,u,h,d,m,p){super(e,i,s,l,u,h,d,m,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $y extends Wn{constructor(e,i,s=xr,l,u,h,d=wi,m=wi,p,g=tu,v=1){if(g!==tu&&g!==eu)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:v};super(_,l,u,h,d,m,g,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class tS extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class gr extends ki{constructor(e=1,i=1,s=1,l=32,u=1,h=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:m};const p=this;l=Math.floor(l),u=Math.floor(u);const g=[],v=[],_=[],x=[];let b=0;const E=[],M=s/2;let S=0;N(),h===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(g),this.setAttribute("position",new Sa(v,3)),this.setAttribute("normal",new Sa(_,3)),this.setAttribute("uv",new Sa(x,2));function N(){const T=new et,z=new et;let O=0;const L=(i-e)/s;for(let P=0;P<=u;P++){const C=[],w=P/u,I=w*(i-e)+e;for(let j=0;j<=l;j++){const st=j/l,ft=st*m+d,Y=Math.sin(ft),W=Math.cos(ft);z.x=I*Y,z.y=-w*s+M,z.z=I*W,v.push(z.x,z.y,z.z),T.set(Y,L,W).normalize(),_.push(T.x,T.y,T.z),x.push(st,1-w),C.push(b++)}E.push(C)}for(let P=0;P<l;P++)for(let C=0;C<u;C++){const w=E[C][P],I=E[C+1][P],j=E[C+1][P+1],st=E[C][P+1];(e>0||C!==0)&&(g.push(w,I,st),O+=3),(i>0||C!==u-1)&&(g.push(I,j,st),O+=3)}p.addGroup(S,O,0),S+=O}function U(T){const z=b,O=new ue,L=new et;let P=0;const C=T===!0?e:i,w=T===!0?1:-1;for(let j=1;j<=l;j++)v.push(0,M*w,0),_.push(0,w,0),x.push(.5,.5),b++;const I=b;for(let j=0;j<=l;j++){const ft=j/l*m+d,Y=Math.cos(ft),W=Math.sin(ft);L.x=C*W,L.y=M*w,L.z=C*Y,v.push(L.x,L.y,L.z),_.push(0,w,0),O.x=Y*.5+.5,O.y=W*.5*w+.5,x.push(O.x,O.y),b++}for(let j=0;j<l;j++){const st=z+j,ft=I+j;T===!0?g.push(ft,ft+1,st):g.push(ft+1,ft,st),P+=3}p.addGroup(S,P,T===!0?1:2),S+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yn extends ki{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,g=m+1,v=e/d,_=i/m,x=[],b=[],E=[],M=[];for(let S=0;S<g;S++){const N=S*_-h;for(let U=0;U<p;U++){const T=U*v-u;b.push(T,-N,0),E.push(0,0,1),M.push(U/d),M.push(1-S/m)}}for(let S=0;S<m;S++)for(let N=0;N<d;N++){const U=N+p*S,T=N+p*(S+1),z=N+1+p*(S+1),O=N+1+p*S;x.push(U,T,O),x.push(T,z,O)}this.setIndex(x),this.setAttribute("position",new Sa(b,3)),this.setAttribute("normal",new Sa(E,3)),this.setAttribute("uv",new Sa(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yn(e.width,e.height,e.widthSegments,e.heightSegments)}}class cT extends ou{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ib,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fT extends ou{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class hT extends jy{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,h=u+p*this.view.width,d-=g*this.view.offsetY,m=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,m,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class dT extends ki{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class pT extends di{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Xx=new cn;class mT{constructor(e,i,s=0,l=1/0){this.ray=new Bm(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Fm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Xx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xx),this}intersectObject(e,i=!0,s=[]){return Mm(e,this,s,i),s.sort(qx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)Mm(e[l],this,s,i);return s.sort(qx),s}}function qx(o,e){return o.distance-e.distance}function Mm(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)Mm(u[h],e,i,!0)}}function Wx(o,e,i,s){const l=vT(s);switch(i){case By:return o*e;case Nm:return o*e/l.components*l.byteLength;case Um:return o*e/l.components*l.byteLength;case Hy:return o*e*2/l.components*l.byteLength;case Lm:return o*e*2/l.components*l.byteLength;case Fy:return o*e*3/l.components*l.byteLength;case Hi:return o*e*4/l.components*l.byteLength;case Om:return o*e*4/l.components*l.byteLength;case lf:case uf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case cf:case ff:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Yp:case Zp:return Math.max(o,16)*Math.max(e,8)/4;case Wp:case jp:return Math.max(o,8)*Math.max(e,8)/2;case Kp:case Qp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Jp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case tm:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case em:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case nm:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case im:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case am:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case sm:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case rm:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case om:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case lm:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case um:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case cm:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case fm:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case hm:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case dm:case pm:case mm:return Math.ceil(o/4)*Math.ceil(e/4)*16;case vm:case gm:return Math.ceil(o/4)*Math.ceil(e/4)*8;case _m:case xm:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function vT(o){switch(o){case Ma:case Oy:return{byteLength:1,components:1};case Jl:case zy:case su:return{byteLength:2,components:1};case Cm:case Dm:return{byteLength:2,components:4};case xr:case Rm:case xa:return{byteLength:4,components:1};case Py:case Iy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function eS(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function gT(o){const e=new WeakMap;function i(d,m){const p=d.array,g=d.usage,v=p.byteLength,_=o.createBuffer();o.bindBuffer(m,_),o.bufferData(m,p,g),d.onUploadCallback();let x;if(p instanceof Float32Array)x=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)x=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?x=o.HALF_FLOAT:x=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)x=o.SHORT;else if(p instanceof Uint32Array)x=o.UNSIGNED_INT;else if(p instanceof Int32Array)x=o.INT;else if(p instanceof Int8Array)x=o.BYTE;else if(p instanceof Uint8Array)x=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)x=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:x,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:v}}function s(d,m,p){const g=m.array,v=m.updateRanges;if(o.bindBuffer(p,d),v.length===0)o.bufferSubData(p,0,g);else{v.sort((x,b)=>x.start-b.start);let _=0;for(let x=1;x<v.length;x++){const b=v[_],E=v[x];E.start<=b.start+b.count+1?b.count=Math.max(b.count,E.start+E.count-b.start):(++_,v[_]=E)}v.length=_+1;for(let x=0,b=v.length;x<b;x++){const E=v[x];o.bufferSubData(p,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=e.get(d);m&&(o.deleteBuffer(m.buffer),e.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:u,update:h}}var _T=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xT=`#ifdef USE_ALPHAHASH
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
#endif`,yT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ST=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,MT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ET=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bT=`#ifdef USE_AOMAP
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
#endif`,TT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,AT=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,RT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,NT=`#ifdef USE_IRIDESCENCE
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
#endif`,UT=`#ifdef USE_BUMPMAP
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
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,PT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,IT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,BT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,FT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,HT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,GT=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,VT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kT=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,XT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,WT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,YT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jT="gl_FragColor = linearToOutputTexel( gl_FragColor );",ZT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,KT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,QT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,JT=`#ifdef USE_ENVMAP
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
#endif`,$T=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,e2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,a2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s2=`#ifdef USE_GRADIENTMAP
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
}`,r2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u2=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,c2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,f2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,h2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,v2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,g2=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,x2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w2=`#if defined( USE_POINTS_UV )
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
#endif`,R2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,C2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,D2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,U2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L2=`#ifdef USE_MORPHTARGETS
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
#endif`,O2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,P2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,I2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H2=`#ifdef USE_NORMALMAP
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
#endif`,G2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Y2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tA=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,eA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,nA=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,iA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,aA=`#ifdef USE_SKINNING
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
#endif`,sA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rA=`#ifdef USE_SKINNING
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
#endif`,oA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fA=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hA=`#ifdef USE_TRANSMISSION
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
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const gA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_A=`uniform sampler2D t2D;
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
}`,xA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yA=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EA=`#include <common>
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
}`,bA=`#if DEPTH_PACKING == 3200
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
}`,TA=`#define DISTANCE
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
}`,AA=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CA=`uniform float scale;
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
}`,DA=`uniform vec3 diffuse;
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
}`,NA=`#include <common>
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
}`,UA=`uniform vec3 diffuse;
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
}`,LA=`#define LAMBERT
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
}`,OA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,zA=`#define MATCAP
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
}`,PA=`#define MATCAP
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
}`,IA=`#define NORMAL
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
}`,BA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,FA=`#define PHONG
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
}`,HA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,GA=`#define STANDARD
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
}`,VA=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,kA=`#define TOON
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
}`,XA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qA=`uniform float size;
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
}`,WA=`uniform vec3 diffuse;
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
}`,YA=`#include <common>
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
}`,jA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ZA=`uniform float rotation;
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
}`,KA=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:_T,alphahash_pars_fragment:xT,alphamap_fragment:yT,alphamap_pars_fragment:ST,alphatest_fragment:MT,alphatest_pars_fragment:ET,aomap_fragment:bT,aomap_pars_fragment:TT,batching_pars_vertex:AT,batching_vertex:wT,begin_vertex:RT,beginnormal_vertex:CT,bsdfs:DT,iridescence_fragment:NT,bumpmap_pars_fragment:UT,clipping_planes_fragment:LT,clipping_planes_pars_fragment:OT,clipping_planes_pars_vertex:zT,clipping_planes_vertex:PT,color_fragment:IT,color_pars_fragment:BT,color_pars_vertex:FT,color_vertex:HT,common:GT,cube_uv_reflection_fragment:VT,defaultnormal_vertex:kT,displacementmap_pars_vertex:XT,displacementmap_vertex:qT,emissivemap_fragment:WT,emissivemap_pars_fragment:YT,colorspace_fragment:jT,colorspace_pars_fragment:ZT,envmap_fragment:KT,envmap_common_pars_fragment:QT,envmap_pars_fragment:JT,envmap_pars_vertex:$T,envmap_physical_pars_fragment:c2,envmap_vertex:t2,fog_vertex:e2,fog_pars_vertex:n2,fog_fragment:i2,fog_pars_fragment:a2,gradientmap_pars_fragment:s2,lightmap_pars_fragment:r2,lights_lambert_fragment:o2,lights_lambert_pars_fragment:l2,lights_pars_begin:u2,lights_toon_fragment:f2,lights_toon_pars_fragment:h2,lights_phong_fragment:d2,lights_phong_pars_fragment:p2,lights_physical_fragment:m2,lights_physical_pars_fragment:v2,lights_fragment_begin:g2,lights_fragment_maps:_2,lights_fragment_end:x2,logdepthbuf_fragment:y2,logdepthbuf_pars_fragment:S2,logdepthbuf_pars_vertex:M2,logdepthbuf_vertex:E2,map_fragment:b2,map_pars_fragment:T2,map_particle_fragment:A2,map_particle_pars_fragment:w2,metalnessmap_fragment:R2,metalnessmap_pars_fragment:C2,morphinstance_vertex:D2,morphcolor_vertex:N2,morphnormal_vertex:U2,morphtarget_pars_vertex:L2,morphtarget_vertex:O2,normal_fragment_begin:z2,normal_fragment_maps:P2,normal_pars_fragment:I2,normal_pars_vertex:B2,normal_vertex:F2,normalmap_pars_fragment:H2,clearcoat_normal_fragment_begin:G2,clearcoat_normal_fragment_maps:V2,clearcoat_pars_fragment:k2,iridescence_pars_fragment:X2,opaque_fragment:q2,packing:W2,premultiplied_alpha_fragment:Y2,project_vertex:j2,dithering_fragment:Z2,dithering_pars_fragment:K2,roughnessmap_fragment:Q2,roughnessmap_pars_fragment:J2,shadowmap_pars_fragment:$2,shadowmap_pars_vertex:tA,shadowmap_vertex:eA,shadowmask_pars_fragment:nA,skinbase_vertex:iA,skinning_pars_vertex:aA,skinning_vertex:sA,skinnormal_vertex:rA,specularmap_fragment:oA,specularmap_pars_fragment:lA,tonemapping_fragment:uA,tonemapping_pars_fragment:cA,transmission_fragment:fA,transmission_pars_fragment:hA,uv_pars_fragment:dA,uv_pars_vertex:pA,uv_vertex:mA,worldpos_vertex:vA,background_vert:gA,background_frag:_A,backgroundCube_vert:xA,backgroundCube_frag:yA,cube_vert:SA,cube_frag:MA,depth_vert:EA,depth_frag:bA,distanceRGBA_vert:TA,distanceRGBA_frag:AA,equirect_vert:wA,equirect_frag:RA,linedashed_vert:CA,linedashed_frag:DA,meshbasic_vert:NA,meshbasic_frag:UA,meshlambert_vert:LA,meshlambert_frag:OA,meshmatcap_vert:zA,meshmatcap_frag:PA,meshnormal_vert:IA,meshnormal_frag:BA,meshphong_vert:FA,meshphong_frag:HA,meshphysical_vert:GA,meshphysical_frag:VA,meshtoon_vert:kA,meshtoon_frag:XA,points_vert:qA,points_frag:WA,shadow_vert:YA,shadow_frag:jA,sprite_vert:ZA,sprite_frag:KA},Ht={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ma={basic:{uniforms:ri([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:ri([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new fe(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:ri([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:ri([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:ri([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new fe(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:ri([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:ri([Ht.points,Ht.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:ri([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:ri([Ht.common,Ht.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:ri([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:ri([Ht.sprite,Ht.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:ri([Ht.common,Ht.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:ri([Ht.lights,Ht.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ma.physical={uniforms:ri([ma.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const tf={r:0,b:0,g:0},fr=new Ja,QA=new cn;function JA(o,e,i,s,l,u,h){const d=new fe(0);let m=u===!0?0:1,p,g,v=null,_=0,x=null;function b(U){let T=U.isScene===!0?U.background:null;return T&&T.isTexture&&(T=(U.backgroundBlurriness>0?i:e).get(T)),T}function E(U){let T=!1;const z=b(U);z===null?S(d,m):z&&z.isColor&&(S(z,1),T=!0);const O=o.xr.getEnvironmentBlendMode();O==="additive"?s.buffers.color.setClear(0,0,0,1,h):O==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||T)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(U,T){const z=b(T);z&&(z.isCubeTexture||z.mapping===Mf)?(g===void 0&&(g=new De(new Gi(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Bo(ma.backgroundCube.uniforms),vertexShader:ma.backgroundCube.vertexShader,fragmentShader:ma.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(O,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),fr.copy(T.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),g.material.uniforms.envMap.value=z,g.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(QA.makeRotationFromEuler(fr)),g.material.toneMapped=Pe.getTransfer(z.colorSpace)!==Je,(v!==z||_!==z.version||x!==o.toneMapping)&&(g.material.needsUpdate=!0,v=z,_=z.version,x=o.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null)):z&&z.isTexture&&(p===void 0&&(p=new De(new Yn(2,2),new ln({name:"BackgroundMaterial",uniforms:Bo(ma.background.uniforms),vertexShader:ma.background.vertexShader,fragmentShader:ma.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=z,p.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,p.material.toneMapped=Pe.getTransfer(z.colorSpace)!==Je,z.matrixAutoUpdate===!0&&z.updateMatrix(),p.material.uniforms.uvTransform.value.copy(z.matrix),(v!==z||_!==z.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,v=z,_=z.version,x=o.toneMapping),p.layers.enableAll(),U.unshift(p,p.geometry,p.material,0,0,null))}function S(U,T){U.getRGB(tf,Yy(o)),s.buffers.color.setClear(tf.r,tf.g,tf.b,T,h)}function N(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(U,T=1){d.set(U),m=T,S(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(U){m=U,S(d,m)},render:E,addToRenderList:M,dispose:N}}function $A(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let u=l,h=!1;function d(w,I,j,st,ft){let Y=!1;const W=v(st,j,I);u!==W&&(u=W,p(u.object)),Y=x(w,st,j,ft),Y&&b(w,st,j,ft),ft!==null&&e.update(ft,o.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,T(w,I,j,st),ft!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ft).buffer))}function m(){return o.createVertexArray()}function p(w){return o.bindVertexArray(w)}function g(w){return o.deleteVertexArray(w)}function v(w,I,j){const st=j.wireframe===!0;let ft=s[w.id];ft===void 0&&(ft={},s[w.id]=ft);let Y=ft[I.id];Y===void 0&&(Y={},ft[I.id]=Y);let W=Y[st];return W===void 0&&(W=_(m()),Y[st]=W),W}function _(w){const I=[],j=[],st=[];for(let ft=0;ft<i;ft++)I[ft]=0,j[ft]=0,st[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:j,attributeDivisors:st,object:w,attributes:{},index:null}}function x(w,I,j,st){const ft=u.attributes,Y=I.attributes;let W=0;const rt=j.getAttributes();for(const K in rt)if(rt[K].location>=0){const St=ft[K];let Nt=Y[K];if(Nt===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(Nt=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(Nt=w.instanceColor)),St===void 0||St.attribute!==Nt||Nt&&St.data!==Nt.data)return!0;W++}return u.attributesNum!==W||u.index!==st}function b(w,I,j,st){const ft={},Y=I.attributes;let W=0;const rt=j.getAttributes();for(const K in rt)if(rt[K].location>=0){let St=Y[K];St===void 0&&(K==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),K==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const Nt={};Nt.attribute=St,St&&St.data&&(Nt.data=St.data),ft[K]=Nt,W++}u.attributes=ft,u.attributesNum=W,u.index=st}function E(){const w=u.newAttributes;for(let I=0,j=w.length;I<j;I++)w[I]=0}function M(w){S(w,0)}function S(w,I){const j=u.newAttributes,st=u.enabledAttributes,ft=u.attributeDivisors;j[w]=1,st[w]===0&&(o.enableVertexAttribArray(w),st[w]=1),ft[w]!==I&&(o.vertexAttribDivisor(w,I),ft[w]=I)}function N(){const w=u.newAttributes,I=u.enabledAttributes;for(let j=0,st=I.length;j<st;j++)I[j]!==w[j]&&(o.disableVertexAttribArray(j),I[j]=0)}function U(w,I,j,st,ft,Y,W){W===!0?o.vertexAttribIPointer(w,I,j,ft,Y):o.vertexAttribPointer(w,I,j,st,ft,Y)}function T(w,I,j,st){E();const ft=st.attributes,Y=j.getAttributes(),W=I.defaultAttributeValues;for(const rt in Y){const K=Y[rt];if(K.location>=0){let xt=ft[rt];if(xt===void 0&&(rt==="instanceMatrix"&&w.instanceMatrix&&(xt=w.instanceMatrix),rt==="instanceColor"&&w.instanceColor&&(xt=w.instanceColor)),xt!==void 0){const St=xt.normalized,Nt=xt.itemSize,se=e.get(xt);if(se===void 0)continue;const Me=se.buffer,V=se.type,dt=se.bytesPerElement,it=V===o.INT||V===o.UNSIGNED_INT||xt.gpuType===Rm;if(xt.isInterleavedBufferAttribute){const ut=xt.data,bt=ut.stride,zt=xt.offset;if(ut.isInstancedInterleavedBuffer){for(let Ct=0;Ct<K.locationSize;Ct++)S(K.location+Ct,ut.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ct=0;Ct<K.locationSize;Ct++)M(K.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let Ct=0;Ct<K.locationSize;Ct++)U(K.location+Ct,Nt/K.locationSize,V,St,bt*dt,(zt+Nt/K.locationSize*Ct)*dt,it)}else{if(xt.isInstancedBufferAttribute){for(let ut=0;ut<K.locationSize;ut++)S(K.location+ut,xt.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let ut=0;ut<K.locationSize;ut++)M(K.location+ut);o.bindBuffer(o.ARRAY_BUFFER,Me);for(let ut=0;ut<K.locationSize;ut++)U(K.location+ut,Nt/K.locationSize,V,St,Nt*dt,Nt/K.locationSize*ut*dt,it)}}else if(W!==void 0){const St=W[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(K.location,St);break;case 3:o.vertexAttrib3fv(K.location,St);break;case 4:o.vertexAttrib4fv(K.location,St);break;default:o.vertexAttrib1fv(K.location,St)}}}}N()}function z(){P();for(const w in s){const I=s[w];for(const j in I){const st=I[j];for(const ft in st)g(st[ft].object),delete st[ft];delete I[j]}delete s[w]}}function O(w){if(s[w.id]===void 0)return;const I=s[w.id];for(const j in I){const st=I[j];for(const ft in st)g(st[ft].object),delete st[ft];delete I[j]}delete s[w.id]}function L(w){for(const I in s){const j=s[I];if(j[w.id]===void 0)continue;const st=j[w.id];for(const ft in st)g(st[ft].object),delete st[ft];delete j[w.id]}}function P(){C(),h=!0,u!==l&&(u=l,p(u.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:P,resetDefaultState:C,dispose:z,releaseStatesOfGeometry:O,releaseStatesOfProgram:L,initAttributes:E,enableAttribute:M,disableUnusedAttributes:N}}function tw(o,e,i){let s;function l(p){s=p}function u(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function h(p,g,v){v!==0&&(o.drawArraysInstanced(s,p,g,v),i.update(g,s,v))}function d(p,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,v);let x=0;for(let b=0;b<v;b++)x+=g[b];i.update(x,s,1)}function m(p,g,v,_){if(v===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let b=0;b<p.length;b++)h(p[b],g[b],_[b]);else{x.multiDrawArraysInstancedWEBGL(s,p,0,g,0,_,0,v);let b=0;for(let E=0;E<v;E++)b+=g[E]*_[E];i.update(b,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function ew(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(L){return!(L!==Hi&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(L){const P=L===su&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Ma&&s.convert(L)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==xa&&!P)}function m(L){if(L==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const g=m(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const v=i.logarithmicDepthBuffer===!0,_=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),T=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=b>0,O=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:b,maxTextureSize:E,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:N,maxVaryings:U,maxFragmentUniforms:T,vertexTextures:z,maxSamples:O}}function nw(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new Ya,d=new _e,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const x=v.length!==0||_||s!==0||l;return l=_,s=v.length,x},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,_){i=g(v,_,0)},this.setState=function(v,_,x){const b=v.clippingPlanes,E=v.clipIntersection,M=v.clipShadows,S=o.get(v);if(!l||b===null||b.length===0||u&&!M)u?g(null):p();else{const N=u?0:s,U=N*4;let T=S.clippingState||null;m.value=T,T=g(b,_,U,x);for(let z=0;z!==U;++z)T[z]=i[z];S.clippingState=T,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=N}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(v,_,x,b){const E=v!==null?v.length:0;let M=null;if(E!==0){if(M=m.value,b!==!0||M===null){const S=x+E*4,N=_.matrixWorldInverse;d.getNormalMatrix(N),(M===null||M.length<S)&&(M=new Float32Array(S));for(let U=0,T=x;U!==E;++U,T+=4)h.copy(v[U]).applyMatrix4(N,d),h.normal.toArray(M,T),M[T+3]=h.constant}m.value=M,m.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,M}}function iw(o){let e=new WeakMap;function i(h,d){return d===kp?h.mapping=Oo:d===Xp&&(h.mapping=zo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===kp||d===Xp)if(e.has(h)){const m=e.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new eT(m.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const Ao=4,Yx=[.125,.215,.35,.446,.526,.582],vr=20,wp=new hT,jx=new fe;let Rp=null,Cp=0,Dp=0,Np=!1;const pr=(1+Math.sqrt(5))/2,Mo=1/pr,Zx=[new et(-pr,Mo,0),new et(pr,Mo,0),new et(-Mo,0,pr),new et(Mo,0,pr),new et(0,pr,-Mo),new et(0,pr,Mo),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)],aw=new et;class Kx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=aw}=u;Rp=this._renderer.getRenderTarget(),Cp=this._renderer.getActiveCubeFace(),Dp=this._renderer.getActiveMipmapLevel(),Np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const m=this._allocateTargets();return m.depthBuffer=!0,this._sceneToCubeUV(e,s,l,m,d),i>0&&this._blur(m,0,0,i),this._applyPMREM(m),this._cleanup(m),m}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$x(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Rp,Cp,Dp),this._renderer.xr.enabled=Np,e.scissorTest=!1,ef(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Oo||e.mapping===zo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rp=this._renderer.getRenderTarget(),Cp=this._renderer.getActiveCubeFace(),Dp=this._renderer.getActiveMipmapLevel(),Np=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:su,format:Hi,colorSpace:Po,depthBuffer:!1},l=Qx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qx(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sw(u)),this._blurMaterial=rw(u,e,i)}return l}_compileMaterial(e){const i=new De(this._lodPlanes[0],e);this._renderer.compile(i,wp)}_sceneToCubeUV(e,i,s,l,u){const m=new di(90,1,i,s),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,x=v.toneMapping;v.getClearColor(jx),v.toneMapping=Ka,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(l),v.clearDepth(),v.setRenderTarget(null));const E=new Xy({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),M=new De(new Gi,E);let S=!1;const N=e.background;N?N.isColor&&(E.color.copy(N),e.background=null,S=!0):(E.color.copy(jx),S=!0);for(let U=0;U<6;U++){const T=U%3;T===0?(m.up.set(0,p[U],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x+g[U],u.y,u.z)):T===1?(m.up.set(0,0,p[U]),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y+g[U],u.z)):(m.up.set(0,p[U],0),m.position.set(u.x,u.y,u.z),m.lookAt(u.x,u.y,u.z+g[U]));const z=this._cubeSize;ef(l,T*z,U>2?z:0,z,z),v.setRenderTarget(l),S&&v.render(M,m),v.render(e,m)}M.geometry.dispose(),M.material.dispose(),v.toneMapping=x,v.autoClear=_,e.background=N}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Oo||e.mapping===zo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=$x()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jx());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new De(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const m=this._cubeSize;ef(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,wp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=Zx[(l-u-1)%Zx.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new De(this._lodPlanes[l],p),_=p.uniforms,x=this._sizeLods[s]-1,b=isFinite(u)?Math.PI/(2*x):2*Math.PI/(2*vr-1),E=u/b,M=isFinite(u)?1+Math.floor(g*E):vr;M>vr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${vr}`);const S=[];let N=0;for(let L=0;L<vr;++L){const P=L/E,C=Math.exp(-P*P/2);S.push(C),L===0?N+=C:L<M&&(N+=2*C)}for(let L=0;L<S.length;L++)S[L]=S[L]/N;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=S,_.latitudinal.value=h==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:U}=this;_.dTheta.value=b,_.mipInt.value=U-s;const T=this._sizeLods[l],z=3*T*(l>U-Ao?l-U+Ao:0),O=4*(this._cubeSize-T);ef(i,z,O,3*T,2*T),m.setRenderTarget(i),m.render(v,wp)}}function sw(o){const e=[],i=[],s=[];let l=o;const u=o-Ao+1+Yx.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-Ao?m=Yx[h-o+Ao-1]:h===0&&(m=0),s.push(m);const p=1/(d-2),g=-p,v=1+p,_=[g,g,v,g,v,v,g,g,v,v,g,v],x=6,b=6,E=3,M=2,S=1,N=new Float32Array(E*b*x),U=new Float32Array(M*b*x),T=new Float32Array(S*b*x);for(let O=0;O<x;O++){const L=O%3*2/3-1,P=O>2?0:-1,C=[L,P,0,L+2/3,P,0,L+2/3,P+1,0,L,P,0,L+2/3,P+1,0,L,P+1,0];N.set(C,E*b*O),U.set(_,M*b*O);const w=[O,O,O,O,O,O];T.set(w,S*b*O)}const z=new ki;z.setAttribute("position",new qn(N,E)),z.setAttribute("uv",new qn(U,M)),z.setAttribute("faceIndex",new qn(T,S)),e.push(z),l>Ao&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Qx(o,e,i){const s=new yr(o,e,i);return s.texture.mapping=Mf,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function ef(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function rw(o,e,i){const s=new Float32Array(vr),l=new et(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:vr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Hm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Os,depthTest:!1,depthWrite:!1})}function Jx(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Os,depthTest:!1,depthWrite:!1})}function $x(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Os,depthTest:!1,depthWrite:!1})}function Hm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ow(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,p=m===kp||m===Xp,g=m===Oo||m===zo;if(p||g){let v=e.get(d);const _=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Kx(o)),v=p?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const x=d.image;return p&&x&&x.height>0||g&&x&&l(x)?(i===null&&(i=new Kx(o)),v=p?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",u),v.texture):null}}}return d}function l(d){let m=0;const p=6;for(let g=0;g<p;g++)d[g]!==void 0&&m++;return m===p}function u(d){const m=d.target;m.removeEventListener("dispose",u);const p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function lw(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&iu("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function uw(o,e,i,s){const l={},u=new WeakMap;function h(v){const _=v.target;_.index!==null&&e.remove(_.index);for(const b in _.attributes)e.remove(_.attributes[b]);_.removeEventListener("dispose",h),delete l[_.id];const x=u.get(_);x&&(e.remove(x),u.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function d(v,_){return l[_.id]===!0||(_.addEventListener("dispose",h),l[_.id]=!0,i.memory.geometries++),_}function m(v){const _=v.attributes;for(const x in _)e.update(_[x],o.ARRAY_BUFFER)}function p(v){const _=[],x=v.index,b=v.attributes.position;let E=0;if(x!==null){const N=x.array;E=x.version;for(let U=0,T=N.length;U<T;U+=3){const z=N[U+0],O=N[U+1],L=N[U+2];_.push(z,O,O,L,L,z)}}else if(b!==void 0){const N=b.array;E=b.version;for(let U=0,T=N.length/3-1;U<T;U+=3){const z=U+0,O=U+1,L=U+2;_.push(z,O,O,L,L,z)}}else return;const M=new(Vy(_)?Wy:qy)(_,1);M.version=E;const S=u.get(v);S&&e.remove(S),u.set(v,M)}function g(v){const _=u.get(v);if(_){const x=v.index;x!==null&&_.version<x.version&&p(v)}else p(v);return u.get(v)}return{get:d,update:m,getWireframeAttribute:g}}function cw(o,e,i){let s;function l(_){s=_}let u,h;function d(_){u=_.type,h=_.bytesPerElement}function m(_,x){o.drawElements(s,x,u,_*h),i.update(x,s,1)}function p(_,x,b){b!==0&&(o.drawElementsInstanced(s,x,u,_*h,b),i.update(x,s,b))}function g(_,x,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,u,_,0,b);let M=0;for(let S=0;S<b;S++)M+=x[S];i.update(M,s,1)}function v(_,x,b,E){if(b===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<_.length;S++)p(_[S]/h,x[S],E[S]);else{M.multiDrawElementsInstancedWEBGL(s,x,0,u,_,0,E,0,b);let S=0;for(let N=0;N<b;N++)S+=x[N]*E[N];i.update(S,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function fw(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function hw(o,e,i){const s=new WeakMap,l=new ke;function u(h,d,m){const p=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let _=s.get(d);if(_===void 0||_.count!==v){let w=function(){P.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var x=w;_!==void 0&&_.texture.dispose();const b=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],N=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let T=0;b===!0&&(T=1),E===!0&&(T=2),M===!0&&(T=3);let z=d.attributes.position.count*T,O=1;z>e.maxTextureSize&&(O=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const L=new Float32Array(z*O*4*v),P=new Im(L,z,O,v);P.type=xa,P.needsUpdate=!0;const C=T*4;for(let I=0;I<v;I++){const j=S[I],st=N[I],ft=U[I],Y=z*O*4*I;for(let W=0;W<j.count;W++){const rt=W*C;b===!0&&(l.fromBufferAttribute(j,W),L[Y+rt+0]=l.x,L[Y+rt+1]=l.y,L[Y+rt+2]=l.z,L[Y+rt+3]=0),E===!0&&(l.fromBufferAttribute(st,W),L[Y+rt+4]=l.x,L[Y+rt+5]=l.y,L[Y+rt+6]=l.z,L[Y+rt+7]=0),M===!0&&(l.fromBufferAttribute(ft,W),L[Y+rt+8]=l.x,L[Y+rt+9]=l.y,L[Y+rt+10]=l.z,L[Y+rt+11]=ft.itemSize===4?l.w:1)}}_={count:v,texture:P,size:new ue(z,O)},s.set(d,_),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let M=0;M<p.length;M++)b+=p[M];const E=d.morphTargetsRelative?1:1-b;m.getUniforms().setValue(o,"morphTargetBaseInfluence",E),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:u}}function dw(o,e,i,s){let l=new WeakMap;function u(m){const p=s.render.frame,g=m.geometry,v=e.get(m,g);if(l.get(v)!==p&&(e.update(v),l.set(v,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const _=m.skeleton;l.get(_)!==p&&(_.update(),l.set(_,p))}return v}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:u,dispose:h}}const nS=new Wn,ty=new $y(1,1),iS=new Im,aS=new Bb,sS=new Zy,ey=[],ny=[],iy=new Float32Array(16),ay=new Float32Array(9),sy=new Float32Array(4);function Vo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=ey[l];if(u===void 0&&(u=new Float32Array(l),ey[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function Nn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function Un(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Ef(o,e){let i=ny[e];i===void 0&&(i=new Int32Array(e),ny[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function pw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function mw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Nn(i,e))return;o.uniform2fv(this.addr,e),Un(i,e)}}function vw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(Nn(i,e))return;o.uniform3fv(this.addr,e),Un(i,e)}}function gw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Nn(i,e))return;o.uniform4fv(this.addr,e),Un(i,e)}}function _w(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Nn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Un(i,e)}else{if(Nn(i,s))return;sy.set(s),o.uniformMatrix2fv(this.addr,!1,sy),Un(i,s)}}function xw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Nn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Un(i,e)}else{if(Nn(i,s))return;ay.set(s),o.uniformMatrix3fv(this.addr,!1,ay),Un(i,s)}}function yw(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(Nn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Un(i,e)}else{if(Nn(i,s))return;iy.set(s),o.uniformMatrix4fv(this.addr,!1,iy),Un(i,s)}}function Sw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function Mw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Nn(i,e))return;o.uniform2iv(this.addr,e),Un(i,e)}}function Ew(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Nn(i,e))return;o.uniform3iv(this.addr,e),Un(i,e)}}function bw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Nn(i,e))return;o.uniform4iv(this.addr,e),Un(i,e)}}function Tw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function Aw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(Nn(i,e))return;o.uniform2uiv(this.addr,e),Un(i,e)}}function ww(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(Nn(i,e))return;o.uniform3uiv(this.addr,e),Un(i,e)}}function Rw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(Nn(i,e))return;o.uniform4uiv(this.addr,e),Un(i,e)}}function Cw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(ty.compareFunction=Gy,u=ty):u=nS,i.setTexture2D(e||u,l)}function Dw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||aS,l)}function Nw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||sS,l)}function Uw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||iS,l)}function Lw(o){switch(o){case 5126:return pw;case 35664:return mw;case 35665:return vw;case 35666:return gw;case 35674:return _w;case 35675:return xw;case 35676:return yw;case 5124:case 35670:return Sw;case 35667:case 35671:return Mw;case 35668:case 35672:return Ew;case 35669:case 35673:return bw;case 5125:return Tw;case 36294:return Aw;case 36295:return ww;case 36296:return Rw;case 35678:case 36198:case 36298:case 36306:case 35682:return Cw;case 35679:case 36299:case 36307:return Dw;case 35680:case 36300:case 36308:case 36293:return Nw;case 36289:case 36303:case 36311:case 36292:return Uw}}function Ow(o,e){o.uniform1fv(this.addr,e)}function zw(o,e){const i=Vo(e,this.size,2);o.uniform2fv(this.addr,i)}function Pw(o,e){const i=Vo(e,this.size,3);o.uniform3fv(this.addr,i)}function Iw(o,e){const i=Vo(e,this.size,4);o.uniform4fv(this.addr,i)}function Bw(o,e){const i=Vo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function Fw(o,e){const i=Vo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function Hw(o,e){const i=Vo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function Gw(o,e){o.uniform1iv(this.addr,e)}function Vw(o,e){o.uniform2iv(this.addr,e)}function kw(o,e){o.uniform3iv(this.addr,e)}function Xw(o,e){o.uniform4iv(this.addr,e)}function qw(o,e){o.uniform1uiv(this.addr,e)}function Ww(o,e){o.uniform2uiv(this.addr,e)}function Yw(o,e){o.uniform3uiv(this.addr,e)}function jw(o,e){o.uniform4uiv(this.addr,e)}function Zw(o,e,i){const s=this.cache,l=e.length,u=Ef(i,l);Nn(s,u)||(o.uniform1iv(this.addr,u),Un(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||nS,u[h])}function Kw(o,e,i){const s=this.cache,l=e.length,u=Ef(i,l);Nn(s,u)||(o.uniform1iv(this.addr,u),Un(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||aS,u[h])}function Qw(o,e,i){const s=this.cache,l=e.length,u=Ef(i,l);Nn(s,u)||(o.uniform1iv(this.addr,u),Un(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||sS,u[h])}function Jw(o,e,i){const s=this.cache,l=e.length,u=Ef(i,l);Nn(s,u)||(o.uniform1iv(this.addr,u),Un(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||iS,u[h])}function $w(o){switch(o){case 5126:return Ow;case 35664:return zw;case 35665:return Pw;case 35666:return Iw;case 35674:return Bw;case 35675:return Fw;case 35676:return Hw;case 5124:case 35670:return Gw;case 35667:case 35671:return Vw;case 35668:case 35672:return kw;case 35669:case 35673:return Xw;case 5125:return qw;case 36294:return Ww;case 36295:return Yw;case 36296:return jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Zw;case 35679:case 36299:case 36307:return Kw;case 35680:case 36300:case 36308:case 36293:return Qw;case 36289:case 36303:case 36311:case 36292:return Jw}}class tR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=Lw(i.type)}}class eR{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=$w(i.type)}}class nR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const Up=/(\w+)(\])?(\[|\.)?/g;function ry(o,e){o.seq.push(e),o.map[e.id]=e}function iR(o,e,i){const s=o.name,l=s.length;for(Up.lastIndex=0;;){const u=Up.exec(s),h=Up.lastIndex;let d=u[1];const m=u[2]==="]",p=u[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){ry(i,p===void 0?new tR(d,o,e):new eR(d,o,e));break}else{let v=i.map[d];v===void 0&&(v=new nR(d),ry(i,v)),i=v}}}class hf{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);iR(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],m=s[d.id];m.needsUpdate!==!1&&d.setValue(e,m.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function oy(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const aR=37297;let sR=0;function rR(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const ly=new _e;function oR(o){Pe._getMatrix(ly,Pe.workingColorSpace,o);const e=`mat3( ${ly.elements.map(i=>i.toFixed(4))} )`;switch(Pe.getTransfer(o)){case vf:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function uy(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+rR(o.getShaderSource(e),d)}else return u}function lR(o,e){const i=oR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function uR(o,e){let i;switch(e){case ZE:i="Linear";break;case KE:i="Reinhard";break;case QE:i="Cineon";break;case JE:i="ACESFilmic";break;case tb:i="AgX";break;case eb:i="Neutral";break;case $E:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const nf=new et;function cR(){Pe.getLuminanceCoefficients(nf);const o=nf.x.toFixed(4),e=nf.y.toFixed(4),i=nf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wl).join(`
`)}function hR(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function dR(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Wl(o){return o!==""}function cy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function fy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Em(o){return o.replace(pR,vR)}const mR=new Map;function vR(o,e){let i=xe[e];if(i===void 0){const s=mR.get(e);if(s!==void 0)i=xe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Em(i)}const gR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hy(o){return o.replace(gR,_R)}function _R(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function dy(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function xR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Cy?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===DE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===qa&&(e="SHADOWMAP_TYPE_VSM"),e}function yR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Oo:case zo:e="ENVMAP_TYPE_CUBE";break;case Mf:e="ENVMAP_TYPE_CUBE_UV";break}return e}function SR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case zo:e="ENVMAP_MODE_REFRACTION";break}return e}function MR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Uy:e="ENVMAP_BLENDING_MULTIPLY";break;case YE:e="ENVMAP_BLENDING_MIX";break;case jE:e="ENVMAP_BLENDING_ADD";break}return e}function ER(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function bR(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=xR(i),p=yR(i),g=SR(i),v=MR(i),_=ER(i),x=fR(i),b=hR(u),E=l.createProgram();let M,S,N=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Wl).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(Wl).join(`
`),S.length>0&&(S+=`
`)):(M=[dy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wl).join(`
`),S=[dy(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ka?"#define TONE_MAPPING":"",i.toneMapping!==Ka?xe.tonemapping_pars_fragment:"",i.toneMapping!==Ka?uR("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,lR("linearToOutputTexel",i.outputColorSpace),cR(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Wl).join(`
`)),h=Em(h),h=cy(h,i),h=fy(h,i),d=Em(d),d=cy(d,i),d=fy(d,i),h=hy(h),d=hy(d),i.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",i.glslVersion===Sx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Sx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const U=N+M+h,T=N+S+d,z=oy(l,l.VERTEX_SHADER,U),O=oy(l,l.FRAGMENT_SHADER,T);l.attachShader(E,z),l.attachShader(E,O),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function L(I){if(o.debug.checkShaderErrors){const j=l.getProgramInfoLog(E)||"",st=l.getShaderInfoLog(z)||"",ft=l.getShaderInfoLog(O)||"",Y=j.trim(),W=st.trim(),rt=ft.trim();let K=!0,xt=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(K=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,E,z,O);else{const St=uy(l,z,"vertex"),Nt=uy(l,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+St+`
`+Nt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||rt==="")&&(xt=!1);xt&&(I.diagnostics={runnable:K,programLog:Y,vertexShader:{log:W,prefix:M},fragmentShader:{log:rt,prefix:S}})}l.deleteShader(z),l.deleteShader(O),P=new hf(l,E),C=dR(l,E)}let P;this.getUniforms=function(){return P===void 0&&L(this),P};let C;this.getAttributes=function(){return C===void 0&&L(this),C};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(E,aR)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=sR++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=z,this.fragmentShader=O,this}let TR=0;class AR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new wR(e),i.set(e,s)),s}}class wR{constructor(e){this.id=TR++,this.code=e,this.usedTimes=0}}function RR(o,e,i,s,l,u,h){const d=new Fm,m=new AR,p=new Set,g=[],v=l.logarithmicDepthBuffer,_=l.vertexTextures;let x=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(C){return p.add(C),C===0?"uv":`uv${C}`}function M(C,w,I,j,st){const ft=j.fog,Y=st.geometry,W=C.isMeshStandardMaterial?j.environment:null,rt=(C.isMeshStandardMaterial?i:e).get(C.envMap||W),K=rt&&rt.mapping===Mf?rt.image.height:null,xt=b[C.type];C.precision!==null&&(x=l.getMaxPrecision(C.precision),x!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",x,"instead."));const St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Nt=St!==void 0?St.length:0;let se=0;Y.morphAttributes.position!==void 0&&(se=1),Y.morphAttributes.normal!==void 0&&(se=2),Y.morphAttributes.color!==void 0&&(se=3);let Me,V,dt,it;if(xt){const Ae=ma[xt];Me=Ae.vertexShader,V=Ae.fragmentShader}else Me=C.vertexShader,V=C.fragmentShader,m.update(C),dt=m.getVertexShaderID(C),it=m.getFragmentShaderID(C);const ut=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),zt=st.isInstancedMesh===!0,Ct=st.isBatchedMesh===!0,Tt=!!C.map,Zt=!!C.matcap,G=!!rt,je=!!C.aoMap,ce=!!C.lightMap,te=!!C.bumpMap,Pt=!!C.normalMap,oe=!!C.displacementMap,Vt=!!C.emissiveMap,he=!!C.metalnessMap,tn=!!C.roughnessMap,nn=C.anisotropy>0,B=C.clearcoat>0,R=C.dispersion>0,ot=C.iridescence>0,vt=C.sheen>0,Mt=C.transmission>0,pt=nn&&!!C.anisotropyMap,qt=B&&!!C.clearcoatMap,Dt=B&&!!C.clearcoatNormalMap,Qt=B&&!!C.clearcoatRoughnessMap,$t=ot&&!!C.iridescenceMap,wt=ot&&!!C.iridescenceThicknessMap,It=vt&&!!C.sheenColorMap,re=vt&&!!C.sheenRoughnessMap,Jt=!!C.specularMap,Bt=!!C.specularColorMap,me=!!C.specularIntensityMap,X=Mt&&!!C.transmissionMap,Rt=Mt&&!!C.thicknessMap,Lt=!!C.gradientMap,Xt=!!C.alphaMap,Et=C.alphaTest>0,yt=!!C.alphaHash,Kt=!!C.extensions;let pe=Ka;C.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(pe=o.toneMapping);const Ze={shaderID:xt,shaderType:C.type,shaderName:C.name,vertexShader:Me,fragmentShader:V,defines:C.defines,customVertexShaderID:dt,customFragmentShaderID:it,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:x,batching:Ct,batchingColor:Ct&&st._colorsTexture!==null,instancing:zt,instancingColor:zt&&st.instanceColor!==null,instancingMorph:zt&&st.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ut===null?o.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Po,alphaToCoverage:!!C.alphaToCoverage,map:Tt,matcap:Zt,envMap:G,envMapMode:G&&rt.mapping,envMapCubeUVHeight:K,aoMap:je,lightMap:ce,bumpMap:te,normalMap:Pt,displacementMap:_&&oe,emissiveMap:Vt,normalMapObjectSpace:Pt&&C.normalMapType===rb,normalMapTangentSpace:Pt&&C.normalMapType===sb,metalnessMap:he,roughnessMap:tn,anisotropy:nn,anisotropyMap:pt,clearcoat:B,clearcoatMap:qt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Qt,dispersion:R,iridescence:ot,iridescenceMap:$t,iridescenceThicknessMap:wt,sheen:vt,sheenColorMap:It,sheenRoughnessMap:re,specularMap:Jt,specularColorMap:Bt,specularIntensityMap:me,transmission:Mt,transmissionMap:X,thicknessMap:Rt,gradientMap:Lt,opaque:C.transparent===!1&&C.blending===Co&&C.alphaToCoverage===!1,alphaMap:Xt,alphaTest:Et,alphaHash:yt,combine:C.combine,mapUv:Tt&&E(C.map.channel),aoMapUv:je&&E(C.aoMap.channel),lightMapUv:ce&&E(C.lightMap.channel),bumpMapUv:te&&E(C.bumpMap.channel),normalMapUv:Pt&&E(C.normalMap.channel),displacementMapUv:oe&&E(C.displacementMap.channel),emissiveMapUv:Vt&&E(C.emissiveMap.channel),metalnessMapUv:he&&E(C.metalnessMap.channel),roughnessMapUv:tn&&E(C.roughnessMap.channel),anisotropyMapUv:pt&&E(C.anisotropyMap.channel),clearcoatMapUv:qt&&E(C.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&E(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Qt&&E(C.clearcoatRoughnessMap.channel),iridescenceMapUv:$t&&E(C.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&E(C.iridescenceThicknessMap.channel),sheenColorMapUv:It&&E(C.sheenColorMap.channel),sheenRoughnessMapUv:re&&E(C.sheenRoughnessMap.channel),specularMapUv:Jt&&E(C.specularMap.channel),specularColorMapUv:Bt&&E(C.specularColorMap.channel),specularIntensityMapUv:me&&E(C.specularIntensityMap.channel),transmissionMapUv:X&&E(C.transmissionMap.channel),thicknessMapUv:Rt&&E(C.thicknessMap.channel),alphaMapUv:Xt&&E(C.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Pt||nn),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!Y.attributes.uv&&(Tt||Xt),fog:!!ft,useFog:C.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:bt,skinning:st.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:pe,decodeVideoTexture:Tt&&C.map.isVideoTexture===!0&&Pe.getTransfer(C.map.colorSpace)===Je,decodeVideoTextureEmissive:Vt&&C.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(C.emissiveMap.colorSpace)===Je,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===oi,flipSided:C.side===pi,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Kt&&C.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&C.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return Ze.vertexUv1s=p.has(1),Ze.vertexUv2s=p.has(2),Ze.vertexUv3s=p.has(3),p.clear(),Ze}function S(C){const w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(const I in C.defines)w.push(I),w.push(C.defines[I]);return C.isRawShaderMaterial===!1&&(N(w,C),U(w,C),w.push(o.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function N(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function U(C,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),C.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),C.push(d.mask)}function T(C){const w=b[C.type];let I;if(w){const j=ma[w];I=Qb.clone(j.uniforms)}else I=C.uniforms;return I}function z(C,w){let I;for(let j=0,st=g.length;j<st;j++){const ft=g[j];if(ft.cacheKey===w){I=ft,++I.usedTimes;break}}return I===void 0&&(I=new bR(o,w,C,u),g.push(I)),I}function O(C){if(--C.usedTimes===0){const w=g.indexOf(C);g[w]=g[g.length-1],g.pop(),C.destroy()}}function L(C){m.remove(C)}function P(){m.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:T,acquireProgram:z,releaseProgram:O,releaseShaderCache:L,programs:g,dispose:P}}function CR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function DR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function py(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function my(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(v,_,x,b,E,M){let S=o[e];return S===void 0?(S={id:v.id,object:v,geometry:_,material:x,groupOrder:b,renderOrder:v.renderOrder,z:E,group:M},o[e]=S):(S.id=v.id,S.object=v,S.geometry=_,S.material=x,S.groupOrder=b,S.renderOrder=v.renderOrder,S.z=E,S.group=M),e++,S}function d(v,_,x,b,E,M){const S=h(v,_,x,b,E,M);x.transmission>0?s.push(S):x.transparent===!0?l.push(S):i.push(S)}function m(v,_,x,b,E,M){const S=h(v,_,x,b,E,M);x.transmission>0?s.unshift(S):x.transparent===!0?l.unshift(S):i.unshift(S)}function p(v,_){i.length>1&&i.sort(v||DR),s.length>1&&s.sort(_||py),l.length>1&&l.sort(_||py)}function g(){for(let v=e,_=o.length;v<_;v++){const x=o[v];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:m,finish:g,sort:p}}function NR(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new my,o.set(s,[h])):l>=u.length?(h=new my,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function UR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new et,color:new fe};break;case"SpotLight":i={position:new et,direction:new et,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new et,color:new fe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new et,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":i={color:new fe,position:new et,halfWidth:new et,halfHeight:new et};break}return o[e.id]=i,i}}}function LR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let OR=0;function zR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function PR(o){const e=new UR,i=LR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new et);const l=new et,u=new cn,h=new cn;function d(p){let g=0,v=0,_=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let x=0,b=0,E=0,M=0,S=0,N=0,U=0,T=0,z=0,O=0,L=0;p.sort(zR);for(let C=0,w=p.length;C<w;C++){const I=p[C],j=I.color,st=I.intensity,ft=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)g+=j.r*st,v+=j.g*st,_+=j.b*st;else if(I.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(I.sh.coefficients[W],st);L++}else if(I.isDirectionalLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const rt=I.shadow,K=i.get(I);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,s.directionalShadow[x]=K,s.directionalShadowMap[x]=Y,s.directionalShadowMatrix[x]=I.shadow.matrix,N++}s.directional[x]=W,x++}else if(I.isSpotLight){const W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(j).multiplyScalar(st),W.distance=ft,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,s.spot[E]=W;const rt=I.shadow;if(I.map&&(s.spotLightMap[z]=I.map,z++,rt.updateMatrices(I),I.castShadow&&O++),s.spotLightMatrix[E]=rt.matrix,I.castShadow){const K=i.get(I);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,s.spotShadow[E]=K,s.spotShadowMap[E]=Y,T++}E++}else if(I.isRectAreaLight){const W=e.get(I);W.color.copy(j).multiplyScalar(st),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=W,M++}else if(I.isPointLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const rt=I.shadow,K=i.get(I);K.shadowIntensity=rt.intensity,K.shadowBias=rt.bias,K.shadowNormalBias=rt.normalBias,K.shadowRadius=rt.radius,K.shadowMapSize=rt.mapSize,K.shadowCameraNear=rt.camera.near,K.shadowCameraFar=rt.camera.far,s.pointShadow[b]=K,s.pointShadowMap[b]=Y,s.pointShadowMatrix[b]=I.shadow.matrix,U++}s.point[b]=W,b++}else if(I.isHemisphereLight){const W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(st),W.groundColor.copy(I.groundColor).multiplyScalar(st),s.hemi[S]=W,S++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=v,s.ambient[2]=_;const P=s.hash;(P.directionalLength!==x||P.pointLength!==b||P.spotLength!==E||P.rectAreaLength!==M||P.hemiLength!==S||P.numDirectionalShadows!==N||P.numPointShadows!==U||P.numSpotShadows!==T||P.numSpotMaps!==z||P.numLightProbes!==L)&&(s.directional.length=x,s.spot.length=E,s.rectArea.length=M,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=T+z-O,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=L,P.directionalLength=x,P.pointLength=b,P.spotLength=E,P.rectAreaLength=M,P.hemiLength=S,P.numDirectionalShadows=N,P.numPointShadows=U,P.numSpotShadows=T,P.numSpotMaps=z,P.numLightProbes=L,s.version=OR++)}function m(p,g){let v=0,_=0,x=0,b=0,E=0;const M=g.matrixWorldInverse;for(let S=0,N=p.length;S<N;S++){const U=p[S];if(U.isDirectionalLight){const T=s.directional[v];T.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(M),v++}else if(U.isSpotLight){const T=s.spot[x];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(M),T.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),T.direction.sub(l),T.direction.transformDirection(M),x++}else if(U.isRectAreaLight){const T=s.rectArea[b];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(M),h.identity(),u.copy(U.matrixWorld),u.premultiply(M),h.extractRotation(u),T.halfWidth.set(U.width*.5,0,0),T.halfHeight.set(0,U.height*.5,0),T.halfWidth.applyMatrix4(h),T.halfHeight.applyMatrix4(h),b++}else if(U.isPointLight){const T=s.point[_];T.position.setFromMatrixPosition(U.matrixWorld),T.position.applyMatrix4(M),_++}else if(U.isHemisphereLight){const T=s.hemi[E];T.direction.setFromMatrixPosition(U.matrixWorld),T.direction.transformDirection(M),E++}}}return{setup:d,setupView:m,state:s}}function vy(o){const e=new PR(o),i=[],s=[];function l(g){p.camera=g,i.length=0,s.length=0}function u(g){i.push(g)}function h(g){s.push(g)}function d(){e.setup(i)}function m(g){e.setupView(i,g)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:u,pushShadow:h}}function IR(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new vy(o),e.set(l,[d])):u>=h.length?(d=new vy(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const BR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FR=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function HR(o,e,i){let s=new Qy;const l=new ue,u=new ue,h=new ke,d=new cT({depthPacking:ab}),m=new fT,p={},g=i.maxTextureSize,v={[zs]:pi,[pi]:zs,[oi]:oi},_=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:BR,fragmentShader:FR}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const b=new ki;b.setAttribute("position",new qn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new De(b,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cy;let S=this.type;this.render=function(O,L,P){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||O.length===0)return;const C=o.getRenderTarget(),w=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),j=o.state;j.setBlending(Os),j.buffers.depth.getReversed()===!0?j.buffers.color.setClear(0,0,0,0):j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const st=S!==qa&&this.type===qa,ft=S===qa&&this.type!==qa;for(let Y=0,W=O.length;Y<W;Y++){const rt=O[Y],K=rt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;l.copy(K.mapSize);const xt=K.getFrameExtents();if(l.multiply(xt),u.copy(K.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(u.x=Math.floor(g/xt.x),l.x=u.x*xt.x,K.mapSize.x=u.x),l.y>g&&(u.y=Math.floor(g/xt.y),l.y=u.y*xt.y,K.mapSize.y=u.y)),K.map===null||st===!0||ft===!0){const Nt=this.type!==qa?{minFilter:wi,magFilter:wi}:{};K.map!==null&&K.map.dispose(),K.map=new yr(l.x,l.y,Nt),K.map.texture.name=rt.name+".shadowMap",K.camera.updateProjectionMatrix()}o.setRenderTarget(K.map),o.clear();const St=K.getViewportCount();for(let Nt=0;Nt<St;Nt++){const se=K.getViewport(Nt);h.set(u.x*se.x,u.y*se.y,u.x*se.z,u.y*se.w),j.viewport(h),K.updateMatrices(rt,Nt),s=K.getFrustum(),T(L,P,K.camera,rt,this.type)}K.isPointLightShadow!==!0&&this.type===qa&&N(K,P),K.needsUpdate=!1}S=this.type,M.needsUpdate=!1,o.setRenderTarget(C,w,I)};function N(O,L){const P=e.update(E);_.defines.VSM_SAMPLES!==O.blurSamples&&(_.defines.VSM_SAMPLES=O.blurSamples,x.defines.VSM_SAMPLES=O.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new yr(l.x,l.y)),_.uniforms.shadow_pass.value=O.map.texture,_.uniforms.resolution.value=O.mapSize,_.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(L,null,P,_,E,null),x.uniforms.shadow_pass.value=O.mapPass.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(L,null,P,x,E,null)}function U(O,L,P,C){let w=null;const I=P.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(I!==void 0)w=I;else if(w=P.isPointLight===!0?m:d,o.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0||L.alphaToCoverage===!0){const j=w.uuid,st=L.uuid;let ft=p[j];ft===void 0&&(ft={},p[j]=ft);let Y=ft[st];Y===void 0&&(Y=w.clone(),ft[st]=Y,L.addEventListener("dispose",z)),w=Y}if(w.visible=L.visible,w.wireframe=L.wireframe,C===qa?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:v[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaToCoverage===!0?.5:L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,P.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const j=o.properties.get(w);j.light=P}return w}function T(O,L,P,C,w){if(O.visible===!1)return;if(O.layers.test(L.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&w===qa)&&(!O.frustumCulled||s.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,O.matrixWorld);const st=e.update(O),ft=O.material;if(Array.isArray(ft)){const Y=st.groups;for(let W=0,rt=Y.length;W<rt;W++){const K=Y[W],xt=ft[K.materialIndex];if(xt&&xt.visible){const St=U(O,xt,C,w);O.onBeforeShadow(o,O,L,P,st,St,K),o.renderBufferDirect(P,null,st,St,O,K),O.onAfterShadow(o,O,L,P,st,St,K)}}}else if(ft.visible){const Y=U(O,ft,C,w);O.onBeforeShadow(o,O,L,P,st,Y,null),o.renderBufferDirect(P,null,st,Y,O,null),O.onAfterShadow(o,O,L,P,st,Y,null)}}const j=O.children;for(let st=0,ft=j.length;st<ft;st++)T(j[st],L,P,C,w)}function z(O){O.target.removeEventListener("dispose",z);for(const P in p){const C=p[P],w=O.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}const GR={[Pp]:Ip,[Bp]:Gp,[Fp]:Vp,[Lo]:Hp,[Ip]:Pp,[Gp]:Bp,[Vp]:Fp,[Hp]:Lo};function VR(o,e){function i(){let X=!1;const Rt=new ke;let Lt=null;const Xt=new ke(0,0,0,0);return{setMask:function(Et){Lt!==Et&&!X&&(o.colorMask(Et,Et,Et,Et),Lt=Et)},setLocked:function(Et){X=Et},setClear:function(Et,yt,Kt,pe,Ze){Ze===!0&&(Et*=pe,yt*=pe,Kt*=pe),Rt.set(Et,yt,Kt,pe),Xt.equals(Rt)===!1&&(o.clearColor(Et,yt,Kt,pe),Xt.copy(Rt))},reset:function(){X=!1,Lt=null,Xt.set(-1,0,0,0)}}}function s(){let X=!1,Rt=!1,Lt=null,Xt=null,Et=null;return{setReversed:function(yt){if(Rt!==yt){const Kt=e.get("EXT_clip_control");yt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Rt=yt;const pe=Et;Et=null,this.setClear(pe)}},getReversed:function(){return Rt},setTest:function(yt){yt?ut(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(yt){Lt!==yt&&!X&&(o.depthMask(yt),Lt=yt)},setFunc:function(yt){if(Rt&&(yt=GR[yt]),Xt!==yt){switch(yt){case Pp:o.depthFunc(o.NEVER);break;case Ip:o.depthFunc(o.ALWAYS);break;case Bp:o.depthFunc(o.LESS);break;case Lo:o.depthFunc(o.LEQUAL);break;case Fp:o.depthFunc(o.EQUAL);break;case Hp:o.depthFunc(o.GEQUAL);break;case Gp:o.depthFunc(o.GREATER);break;case Vp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Xt=yt}},setLocked:function(yt){X=yt},setClear:function(yt){Et!==yt&&(Rt&&(yt=1-yt),o.clearDepth(yt),Et=yt)},reset:function(){X=!1,Lt=null,Xt=null,Et=null,Rt=!1}}}function l(){let X=!1,Rt=null,Lt=null,Xt=null,Et=null,yt=null,Kt=null,pe=null,Ze=null;return{setTest:function(Ae){X||(Ae?ut(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(Ae){Rt!==Ae&&!X&&(o.stencilMask(Ae),Rt=Ae)},setFunc:function(Ae,hn,wn){(Lt!==Ae||Xt!==hn||Et!==wn)&&(o.stencilFunc(Ae,hn,wn),Lt=Ae,Xt=hn,Et=wn)},setOp:function(Ae,hn,wn){(yt!==Ae||Kt!==hn||pe!==wn)&&(o.stencilOp(Ae,hn,wn),yt=Ae,Kt=hn,pe=wn)},setLocked:function(Ae){X=Ae},setClear:function(Ae){Ze!==Ae&&(o.clearStencil(Ae),Ze=Ae)},reset:function(){X=!1,Rt=null,Lt=null,Xt=null,Et=null,yt=null,Kt=null,pe=null,Ze=null}}}const u=new i,h=new s,d=new l,m=new WeakMap,p=new WeakMap;let g={},v={},_=new WeakMap,x=[],b=null,E=!1,M=null,S=null,N=null,U=null,T=null,z=null,O=null,L=new fe(0,0,0),P=0,C=!1,w=null,I=null,j=null,st=null,ft=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,rt=0;const K=o.getParameter(o.VERSION);K.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(K)[1]),W=rt>=1):K.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),W=rt>=2);let xt=null,St={};const Nt=o.getParameter(o.SCISSOR_BOX),se=o.getParameter(o.VIEWPORT),Me=new ke().fromArray(Nt),V=new ke().fromArray(se);function dt(X,Rt,Lt,Xt){const Et=new Uint8Array(4),yt=o.createTexture();o.bindTexture(X,yt),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Kt=0;Kt<Lt;Kt++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,Xt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Rt+Kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return yt}const it={};it[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),it[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),it[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ut(o.DEPTH_TEST),h.setFunc(Lo),te(!1),Pt(mx),ut(o.CULL_FACE),je(Os);function ut(X){g[X]!==!0&&(o.enable(X),g[X]=!0)}function bt(X){g[X]!==!1&&(o.disable(X),g[X]=!1)}function zt(X,Rt){return v[X]!==Rt?(o.bindFramebuffer(X,Rt),v[X]=Rt,X===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=Rt),X===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Ct(X,Rt){let Lt=x,Xt=!1;if(X){Lt=_.get(Rt),Lt===void 0&&(Lt=[],_.set(Rt,Lt));const Et=X.textures;if(Lt.length!==Et.length||Lt[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Kt=Et.length;yt<Kt;yt++)Lt[yt]=o.COLOR_ATTACHMENT0+yt;Lt.length=Et.length,Xt=!0}}else Lt[0]!==o.BACK&&(Lt[0]=o.BACK,Xt=!0);Xt&&o.drawBuffers(Lt)}function Tt(X){return b!==X?(o.useProgram(X),b=X,!0):!1}const Zt={[mr]:o.FUNC_ADD,[NE]:o.FUNC_SUBTRACT,[UE]:o.FUNC_REVERSE_SUBTRACT};Zt[LE]=o.MIN,Zt[OE]=o.MAX;const G={[zE]:o.ZERO,[Ny]:o.ONE,[PE]:o.SRC_COLOR,[pf]:o.SRC_ALPHA,[VE]:o.SRC_ALPHA_SATURATE,[HE]:o.DST_COLOR,[BE]:o.DST_ALPHA,[IE]:o.ONE_MINUS_SRC_COLOR,[Ql]:o.ONE_MINUS_SRC_ALPHA,[GE]:o.ONE_MINUS_DST_COLOR,[FE]:o.ONE_MINUS_DST_ALPHA,[kE]:o.CONSTANT_COLOR,[XE]:o.ONE_MINUS_CONSTANT_COLOR,[qE]:o.CONSTANT_ALPHA,[WE]:o.ONE_MINUS_CONSTANT_ALPHA};function je(X,Rt,Lt,Xt,Et,yt,Kt,pe,Ze,Ae){if(X===Os){E===!0&&(bt(o.BLEND),E=!1);return}if(E===!1&&(ut(o.BLEND),E=!0),X!==Dy){if(X!==M||Ae!==C){if((S!==mr||T!==mr)&&(o.blendEquation(o.FUNC_ADD),S=mr,T=mr),Ae)switch(X){case Co:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vx:o.blendFunc(o.ONE,o.ONE);break;case gx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case _x:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case Co:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case vx:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case gx:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _x:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}N=null,U=null,z=null,O=null,L.set(0,0,0),P=0,M=X,C=Ae}return}Et=Et||Rt,yt=yt||Lt,Kt=Kt||Xt,(Rt!==S||Et!==T)&&(o.blendEquationSeparate(Zt[Rt],Zt[Et]),S=Rt,T=Et),(Lt!==N||Xt!==U||yt!==z||Kt!==O)&&(o.blendFuncSeparate(G[Lt],G[Xt],G[yt],G[Kt]),N=Lt,U=Xt,z=yt,O=Kt),(pe.equals(L)===!1||Ze!==P)&&(o.blendColor(pe.r,pe.g,pe.b,Ze),L.copy(pe),P=Ze),M=X,C=!1}function ce(X,Rt){X.side===oi?bt(o.CULL_FACE):ut(o.CULL_FACE);let Lt=X.side===pi;Rt&&(Lt=!Lt),te(Lt),X.blending===Co&&X.transparent===!1?je(Os):je(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),u.setMask(X.colorWrite);const Xt=X.stencilWrite;d.setTest(Xt),Xt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Vt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ut(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function te(X){w!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),w=X)}function Pt(X){X!==RE?(ut(o.CULL_FACE),X!==I&&(X===mx?o.cullFace(o.BACK):X===CE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),I=X}function oe(X){X!==j&&(W&&o.lineWidth(X),j=X)}function Vt(X,Rt,Lt){X?(ut(o.POLYGON_OFFSET_FILL),(st!==Rt||ft!==Lt)&&(o.polygonOffset(Rt,Lt),st=Rt,ft=Lt)):bt(o.POLYGON_OFFSET_FILL)}function he(X){X?ut(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function tn(X){X===void 0&&(X=o.TEXTURE0+Y-1),xt!==X&&(o.activeTexture(X),xt=X)}function nn(X,Rt,Lt){Lt===void 0&&(xt===null?Lt=o.TEXTURE0+Y-1:Lt=xt);let Xt=St[Lt];Xt===void 0&&(Xt={type:void 0,texture:void 0},St[Lt]=Xt),(Xt.type!==X||Xt.texture!==Rt)&&(xt!==Lt&&(o.activeTexture(Lt),xt=Lt),o.bindTexture(X,Rt||it[X]),Xt.type=X,Xt.texture=Rt)}function B(){const X=St[xt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function R(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ot(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function vt(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function qt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Dt(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Qt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $t(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function It(X){Me.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),Me.copy(X))}function re(X){V.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),V.copy(X))}function Jt(X,Rt){let Lt=p.get(Rt);Lt===void 0&&(Lt=new WeakMap,p.set(Rt,Lt));let Xt=Lt.get(X);Xt===void 0&&(Xt=o.getUniformBlockIndex(Rt,X.name),Lt.set(X,Xt))}function Bt(X,Rt){const Xt=p.get(Rt).get(X);m.get(Rt)!==Xt&&(o.uniformBlockBinding(Rt,Xt,X.__bindingPointIndex),m.set(Rt,Xt))}function me(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},xt=null,St={},v={},_=new WeakMap,x=[],b=null,E=!1,M=null,S=null,N=null,U=null,T=null,z=null,O=null,L=new fe(0,0,0),P=0,C=!1,w=null,I=null,j=null,st=null,ft=null,Me.set(0,0,o.canvas.width,o.canvas.height),V.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:ut,disable:bt,bindFramebuffer:zt,drawBuffers:Ct,useProgram:Tt,setBlending:je,setMaterial:ce,setFlipSided:te,setCullFace:Pt,setLineWidth:oe,setPolygonOffset:Vt,setScissorTest:he,activeTexture:tn,bindTexture:nn,unbindTexture:B,compressedTexImage2D:R,compressedTexImage3D:ot,texImage2D:$t,texImage3D:wt,updateUBOMapping:Jt,uniformBlockBinding:Bt,texStorage2D:Dt,texStorage3D:Qt,texSubImage2D:vt,texSubImage3D:Mt,compressedTexSubImage2D:pt,compressedTexSubImage3D:qt,scissor:It,viewport:re,reset:me}}function kR(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new ue,g=new WeakMap;let v;const _=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(B,R){return x?new OffscreenCanvas(B,R):_f("canvas")}function E(B,R,ot){let vt=1;const Mt=nn(B);if((Mt.width>ot||Mt.height>ot)&&(vt=ot/Math.max(Mt.width,Mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const pt=Math.floor(vt*Mt.width),qt=Math.floor(vt*Mt.height);v===void 0&&(v=b(pt,qt));const Dt=R?b(pt,qt):v;return Dt.width=pt,Dt.height=qt,Dt.getContext("2d").drawImage(B,0,0,pt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+qt+")."),Dt}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),B;return B}function M(B){return B.generateMipmaps}function S(B){o.generateMipmap(B)}function N(B){return B.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?o.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(B,R,ot,vt,Mt=!1){if(B!==null){if(o[B]!==void 0)return o[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let pt=R;if(R===o.RED&&(ot===o.FLOAT&&(pt=o.R32F),ot===o.HALF_FLOAT&&(pt=o.R16F),ot===o.UNSIGNED_BYTE&&(pt=o.R8)),R===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.R8UI),ot===o.UNSIGNED_SHORT&&(pt=o.R16UI),ot===o.UNSIGNED_INT&&(pt=o.R32UI),ot===o.BYTE&&(pt=o.R8I),ot===o.SHORT&&(pt=o.R16I),ot===o.INT&&(pt=o.R32I)),R===o.RG&&(ot===o.FLOAT&&(pt=o.RG32F),ot===o.HALF_FLOAT&&(pt=o.RG16F),ot===o.UNSIGNED_BYTE&&(pt=o.RG8)),R===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RG16UI),ot===o.UNSIGNED_INT&&(pt=o.RG32UI),ot===o.BYTE&&(pt=o.RG8I),ot===o.SHORT&&(pt=o.RG16I),ot===o.INT&&(pt=o.RG32I)),R===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),ot===o.UNSIGNED_INT&&(pt=o.RGB32UI),ot===o.BYTE&&(pt=o.RGB8I),ot===o.SHORT&&(pt=o.RGB16I),ot===o.INT&&(pt=o.RGB32I)),R===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(pt=o.RGBA32UI),ot===o.BYTE&&(pt=o.RGBA8I),ot===o.SHORT&&(pt=o.RGBA16I),ot===o.INT&&(pt=o.RGBA32I)),R===o.RGB&&(ot===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),ot===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),R===o.RGBA){const qt=Mt?vf:Pe.getTransfer(vt);ot===o.FLOAT&&(pt=o.RGBA32F),ot===o.HALF_FLOAT&&(pt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(pt=qt===Je?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function T(B,R){let ot;return B?R===null||R===xr||R===$l?ot=o.DEPTH24_STENCIL8:R===xa?ot=o.DEPTH32F_STENCIL8:R===Jl&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===xr||R===$l?ot=o.DEPTH_COMPONENT24:R===xa?ot=o.DEPTH_COMPONENT32F:R===Jl&&(ot=o.DEPTH_COMPONENT16),ot}function z(B,R){return M(B)===!0||B.isFramebufferTexture&&B.minFilter!==wi&&B.minFilter!==Fi?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function O(B){const R=B.target;R.removeEventListener("dispose",O),P(R),R.isVideoTexture&&g.delete(R)}function L(B){const R=B.target;R.removeEventListener("dispose",L),w(R)}function P(B){const R=s.get(B);if(R.__webglInit===void 0)return;const ot=B.source,vt=_.get(ot);if(vt){const Mt=vt[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&C(B),Object.keys(vt).length===0&&_.delete(ot)}s.remove(B)}function C(B){const R=s.get(B);o.deleteTexture(R.__webglTexture);const ot=B.source,vt=_.get(ot);delete vt[R.__cacheKey],h.memory.textures--}function w(B){const R=s.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),s.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(R.__webglFramebuffer[vt]))for(let Mt=0;Mt<R.__webglFramebuffer[vt].length;Mt++)o.deleteFramebuffer(R.__webglFramebuffer[vt][Mt]);else o.deleteFramebuffer(R.__webglFramebuffer[vt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[vt])}else{if(Array.isArray(R.__webglFramebuffer))for(let vt=0;vt<R.__webglFramebuffer.length;vt++)o.deleteFramebuffer(R.__webglFramebuffer[vt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let vt=0;vt<R.__webglColorRenderbuffer.length;vt++)R.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[vt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ot=B.textures;for(let vt=0,Mt=ot.length;vt<Mt;vt++){const pt=s.get(ot[vt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),s.remove(ot[vt])}s.remove(B)}let I=0;function j(){I=0}function st(){const B=I;return B>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+l.maxTextures),I+=1,B}function ft(B){const R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function Y(B,R){const ot=s.get(B);if(B.isVideoTexture&&he(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&ot.__version!==B.version){const vt=B.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(ot,B,R);return}}else B.isExternalTexture&&(ot.__webglTexture=B.sourceTexture?B.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+R)}function W(B,R){const ot=s.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ot.__version!==B.version){it(ot,B,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+R)}function rt(B,R){const ot=s.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&ot.__version!==B.version){it(ot,B,R);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+R)}function K(B,R){const ot=s.get(B);if(B.version>0&&ot.__version!==B.version){ut(ot,B,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+R)}const xt={[qp]:o.REPEAT,[Za]:o.CLAMP_TO_EDGE,[mf]:o.MIRRORED_REPEAT},St={[wi]:o.NEAREST,[nb]:o.NEAREST_MIPMAP_NEAREST,[Lc]:o.NEAREST_MIPMAP_LINEAR,[Fi]:o.LINEAR,[ap]:o.LINEAR_MIPMAP_NEAREST,[_a]:o.LINEAR_MIPMAP_LINEAR},Nt={[lb]:o.NEVER,[pb]:o.ALWAYS,[ub]:o.LESS,[Gy]:o.LEQUAL,[cb]:o.EQUAL,[db]:o.GEQUAL,[fb]:o.GREATER,[hb]:o.NOTEQUAL};function se(B,R){if(R.type===xa&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Fi||R.magFilter===ap||R.magFilter===Lc||R.magFilter===_a||R.minFilter===Fi||R.minFilter===ap||R.minFilter===Lc||R.minFilter===_a)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(B,o.TEXTURE_WRAP_S,xt[R.wrapS]),o.texParameteri(B,o.TEXTURE_WRAP_T,xt[R.wrapT]),(B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY)&&o.texParameteri(B,o.TEXTURE_WRAP_R,xt[R.wrapR]),o.texParameteri(B,o.TEXTURE_MAG_FILTER,St[R.magFilter]),o.texParameteri(B,o.TEXTURE_MIN_FILTER,St[R.minFilter]),R.compareFunction&&(o.texParameteri(B,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(B,o.TEXTURE_COMPARE_FUNC,Nt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===wi||R.minFilter!==Lc&&R.minFilter!==_a||R.type===xa&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(B,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function Me(B,R){let ot=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",O));const vt=R.source;let Mt=_.get(vt);Mt===void 0&&(Mt={},_.set(vt,Mt));const pt=ft(R);if(pt!==B.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),Mt[pt].usedTimes++;const qt=Mt[B.__cacheKey];qt!==void 0&&(Mt[B.__cacheKey].usedTimes--,qt.usedTimes===0&&C(R)),B.__cacheKey=pt,B.__webglTexture=Mt[pt].texture}return ot}function V(B,R,ot){return Math.floor(Math.floor(B/ot)/R)}function dt(B,R,ot,vt){const pt=B.updateRanges;if(pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,ot,vt,R.data);else{pt.sort((wt,It)=>wt.start-It.start);let qt=0;for(let wt=1;wt<pt.length;wt++){const It=pt[qt],re=pt[wt],Jt=It.start+It.count,Bt=V(re.start,R.width,4),me=V(It.start,R.width,4);re.start<=Jt+1&&Bt===me&&V(re.start+re.count-1,R.width,4)===Bt?It.count=Math.max(It.count,re.start+re.count-It.start):(++qt,pt[qt]=re)}pt.length=qt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Qt=o.getParameter(o.UNPACK_SKIP_PIXELS),$t=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let wt=0,It=pt.length;wt<It;wt++){const re=pt[wt],Jt=Math.floor(re.start/4),Bt=Math.ceil(re.count/4),me=Jt%R.width,X=Math.floor(Jt/R.width),Rt=Bt,Lt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,me),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),i.texSubImage2D(o.TEXTURE_2D,0,me,X,Rt,Lt,ot,vt,R.data)}B.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Qt),o.pixelStorei(o.UNPACK_SKIP_ROWS,$t)}}function it(B,R,ot){let vt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(vt=o.TEXTURE_3D);const Mt=Me(B,R),pt=R.source;i.bindTexture(vt,B.__webglTexture,o.TEXTURE0+ot);const qt=s.get(pt);if(pt.version!==qt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+ot);const Dt=Pe.getPrimaries(Pe.workingColorSpace),Qt=R.colorSpace===ja?null:Pe.getPrimaries(R.colorSpace),$t=R.colorSpace===ja||Dt===Qt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let wt=E(R.image,!1,l.maxTextureSize);wt=tn(R,wt);const It=u.convert(R.format,R.colorSpace),re=u.convert(R.type);let Jt=U(R.internalFormat,It,re,R.colorSpace,R.isVideoTexture);se(vt,R);let Bt;const me=R.mipmaps,X=R.isVideoTexture!==!0,Rt=qt.__version===void 0||Mt===!0,Lt=pt.dataReady,Xt=z(R,wt);if(R.isDepthTexture)Jt=T(R.format===eu,R.type),Rt&&(X?i.texStorage2D(o.TEXTURE_2D,1,Jt,wt.width,wt.height):i.texImage2D(o.TEXTURE_2D,0,Jt,wt.width,wt.height,0,It,re,null));else if(R.isDataTexture)if(me.length>0){X&&Rt&&i.texStorage2D(o.TEXTURE_2D,Xt,Jt,me[0].width,me[0].height);for(let Et=0,yt=me.length;Et<yt;Et++)Bt=me[Et],X?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,re,Bt.data):i.texImage2D(o.TEXTURE_2D,Et,Jt,Bt.width,Bt.height,0,It,re,Bt.data);R.generateMipmaps=!1}else X?(Rt&&i.texStorage2D(o.TEXTURE_2D,Xt,Jt,wt.width,wt.height),Lt&&dt(R,wt,It,re)):i.texImage2D(o.TEXTURE_2D,0,Jt,wt.width,wt.height,0,It,re,wt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){X&&Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Jt,me[0].width,me[0].height,wt.depth);for(let Et=0,yt=me.length;Et<yt;Et++)if(Bt=me[Et],R.format!==Hi)if(It!==null)if(X){if(Lt)if(R.layerUpdates.size>0){const Kt=Wx(Bt.width,Bt.height,R.format,R.type);for(const pe of R.layerUpdates){const Ze=Bt.data.subarray(pe*Kt/Bt.data.BYTES_PER_ELEMENT,(pe+1)*Kt/Bt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,pe,Bt.width,Bt.height,1,It,Ze)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Bt.width,Bt.height,wt.depth,It,Bt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,Jt,Bt.width,Bt.height,wt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Lt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Bt.width,Bt.height,wt.depth,It,re,Bt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Et,Jt,Bt.width,Bt.height,wt.depth,0,It,re,Bt.data)}else{X&&Rt&&i.texStorage2D(o.TEXTURE_2D,Xt,Jt,me[0].width,me[0].height);for(let Et=0,yt=me.length;Et<yt;Et++)Bt=me[Et],R.format!==Hi?It!==null?X?Lt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,Bt.data):i.compressedTexImage2D(o.TEXTURE_2D,Et,Jt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,re,Bt.data):i.texImage2D(o.TEXTURE_2D,Et,Jt,Bt.width,Bt.height,0,It,re,Bt.data)}else if(R.isDataArrayTexture)if(X){if(Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Xt,Jt,wt.width,wt.height,wt.depth),Lt)if(R.layerUpdates.size>0){const Et=Wx(wt.width,wt.height,R.format,R.type);for(const yt of R.layerUpdates){const Kt=wt.data.subarray(yt*Et/wt.data.BYTES_PER_ELEMENT,(yt+1)*Et/wt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,wt.width,wt.height,1,It,re,Kt)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,It,re,wt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Jt,wt.width,wt.height,wt.depth,0,It,re,wt.data);else if(R.isData3DTexture)X?(Rt&&i.texStorage3D(o.TEXTURE_3D,Xt,Jt,wt.width,wt.height,wt.depth),Lt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,It,re,wt.data)):i.texImage3D(o.TEXTURE_3D,0,Jt,wt.width,wt.height,wt.depth,0,It,re,wt.data);else if(R.isFramebufferTexture){if(Rt)if(X)i.texStorage2D(o.TEXTURE_2D,Xt,Jt,wt.width,wt.height);else{let Et=wt.width,yt=wt.height;for(let Kt=0;Kt<Xt;Kt++)i.texImage2D(o.TEXTURE_2D,Kt,Jt,Et,yt,0,It,re,null),Et>>=1,yt>>=1}}else if(me.length>0){if(X&&Rt){const Et=nn(me[0]);i.texStorage2D(o.TEXTURE_2D,Xt,Jt,Et.width,Et.height)}for(let Et=0,yt=me.length;Et<yt;Et++)Bt=me[Et],X?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,It,re,Bt):i.texImage2D(o.TEXTURE_2D,Et,Jt,It,re,Bt);R.generateMipmaps=!1}else if(X){if(Rt){const Et=nn(wt);i.texStorage2D(o.TEXTURE_2D,Xt,Jt,Et.width,Et.height)}Lt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,It,re,wt)}else i.texImage2D(o.TEXTURE_2D,0,Jt,It,re,wt);M(R)&&S(vt),qt.__version=pt.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function ut(B,R,ot){if(R.image.length!==6)return;const vt=Me(B,R),Mt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,B.__webglTexture,o.TEXTURE0+ot);const pt=s.get(Mt);if(Mt.version!==pt.__version||vt===!0){i.activeTexture(o.TEXTURE0+ot);const qt=Pe.getPrimaries(Pe.workingColorSpace),Dt=R.colorSpace===ja?null:Pe.getPrimaries(R.colorSpace),Qt=R.colorSpace===ja||qt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);const $t=R.isCompressedTexture||R.image[0].isCompressedTexture,wt=R.image[0]&&R.image[0].isDataTexture,It=[];for(let yt=0;yt<6;yt++)!$t&&!wt?It[yt]=E(R.image[yt],!0,l.maxCubemapSize):It[yt]=wt?R.image[yt].image:R.image[yt],It[yt]=tn(R,It[yt]);const re=It[0],Jt=u.convert(R.format,R.colorSpace),Bt=u.convert(R.type),me=U(R.internalFormat,Jt,Bt,R.colorSpace),X=R.isVideoTexture!==!0,Rt=pt.__version===void 0||vt===!0,Lt=Mt.dataReady;let Xt=z(R,re);se(o.TEXTURE_CUBE_MAP,R);let Et;if($t){X&&Rt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,me,re.width,re.height);for(let yt=0;yt<6;yt++){Et=It[yt].mipmaps;for(let Kt=0;Kt<Et.length;Kt++){const pe=Et[Kt];R.format!==Hi?Jt!==null?X?Lt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,0,0,pe.width,pe.height,Jt,pe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,me,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,0,0,pe.width,pe.height,Jt,Bt,pe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt,me,pe.width,pe.height,0,Jt,Bt,pe.data)}}}else{if(Et=R.mipmaps,X&&Rt){Et.length>0&&Xt++;const yt=nn(It[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Xt,me,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,It[yt].width,It[yt].height,Jt,Bt,It[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,me,It[yt].width,It[yt].height,0,Jt,Bt,It[yt].data);for(let Kt=0;Kt<Et.length;Kt++){const Ze=Et[Kt].image[yt].image;X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,0,0,Ze.width,Ze.height,Jt,Bt,Ze.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,me,Ze.width,Ze.height,0,Jt,Bt,Ze.data)}}else{X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Jt,Bt,It[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,me,Jt,Bt,It[yt]);for(let Kt=0;Kt<Et.length;Kt++){const pe=Et[Kt];X?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,0,0,Jt,Bt,pe.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Kt+1,me,Jt,Bt,pe.image[yt])}}}M(R)&&S(o.TEXTURE_CUBE_MAP),pt.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function bt(B,R,ot,vt,Mt,pt){const qt=u.convert(ot.format,ot.colorSpace),Dt=u.convert(ot.type),Qt=U(ot.internalFormat,qt,Dt,ot.colorSpace),$t=s.get(R),wt=s.get(ot);if(wt.__renderTarget=R,!$t.__hasExternalTextures){const It=Math.max(1,R.width>>pt),re=Math.max(1,R.height>>pt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,pt,Qt,It,re,R.depth,0,qt,Dt,null):i.texImage2D(Mt,pt,Qt,It,re,0,qt,Dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,B),Vt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,Mt,wt.__webglTexture,0,oe(R)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,Mt,wt.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(B,R,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,B),R.depthBuffer){const vt=R.depthTexture,Mt=vt&&vt.isDepthTexture?vt.type:null,pt=T(R.stencilBuffer,Mt),qt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=oe(R);Vt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,pt,R.width,R.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,pt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,pt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,B)}else{const vt=R.textures;for(let Mt=0;Mt<vt.length;Mt++){const pt=vt[Mt],qt=u.convert(pt.format,pt.colorSpace),Dt=u.convert(pt.type),Qt=U(pt.internalFormat,qt,Dt,pt.colorSpace),$t=oe(R);ot&&Vt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,Qt,R.width,R.height):Vt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,$t,Qt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Qt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(B,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(R.depthTexture);vt.__renderTarget=R,(!vt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),Y(R.depthTexture,0);const Mt=vt.__webglTexture,pt=oe(R);if(R.depthTexture.format===tu)Vt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(R.depthTexture.format===eu)Vt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Tt(B){const R=s.get(B),ot=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){const vt=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),vt){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,vt.removeEventListener("dispose",Mt)};vt.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=vt}if(B.depthTexture&&!R.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");const vt=B.texture.mipmaps;vt&&vt.length>0?Ct(R.__webglFramebuffer[0],B):Ct(R.__webglFramebuffer,B)}else if(ot){R.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[vt]),R.__webglDepthbuffer[vt]===void 0)R.__webglDepthbuffer[vt]=o.createRenderbuffer(),zt(R.__webglDepthbuffer[vt],B,!1);else{const Mt=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}else{const vt=B.texture.mipmaps;if(vt&&vt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),zt(R.__webglDepthbuffer,B,!1);else{const Mt=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Zt(B,R,ot){const vt=s.get(B);R!==void 0&&bt(vt.__webglFramebuffer,B,B.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&Tt(B)}function G(B){const R=B.texture,ot=s.get(B),vt=s.get(R);B.addEventListener("dispose",L);const Mt=B.textures,pt=B.isWebGLCubeRenderTarget===!0,qt=Mt.length>1;if(qt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=R.version,h.memory.textures++),pt){ot.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer[Dt]=[];for(let Qt=0;Qt<R.mipmaps.length;Qt++)ot.__webglFramebuffer[Dt][Qt]=o.createFramebuffer()}else ot.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Dt=0;Dt<R.mipmaps.length;Dt++)ot.__webglFramebuffer[Dt]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Dt=0,Qt=Mt.length;Dt<Qt;Dt++){const $t=s.get(Mt[Dt]);$t.__webglTexture===void 0&&($t.__webglTexture=o.createTexture(),h.memory.textures++)}if(B.samples>0&&Vt(B)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Mt.length;Dt++){const Qt=Mt[Dt];ot.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[Dt]);const $t=u.convert(Qt.format,Qt.colorSpace),wt=u.convert(Qt.type),It=U(Qt.internalFormat,$t,wt,Qt.colorSpace,B.isXRRenderTarget===!0),re=oe(B);o.renderbufferStorageMultisample(o.RENDERBUFFER,re,It,B.width,B.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,ot.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),B.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),zt(ot.__webglDepthRenderbuffer,B,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),se(o.TEXTURE_CUBE_MAP,R);for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Qt=0;Qt<R.mipmaps.length;Qt++)bt(ot.__webglFramebuffer[Dt][Qt],B,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Qt);else bt(ot.__webglFramebuffer[Dt],B,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(R)&&S(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Dt=0,Qt=Mt.length;Dt<Qt;Dt++){const $t=Mt[Dt],wt=s.get($t);let It=o.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(It=B.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,wt.__webglTexture),se(It,$t),bt(ot.__webglFramebuffer,B,$t,o.COLOR_ATTACHMENT0+Dt,It,0),M($t)&&S(It)}i.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Dt=B.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,vt.__webglTexture),se(Dt,R),R.mipmaps&&R.mipmaps.length>0)for(let Qt=0;Qt<R.mipmaps.length;Qt++)bt(ot.__webglFramebuffer[Qt],B,R,o.COLOR_ATTACHMENT0,Dt,Qt);else bt(ot.__webglFramebuffer,B,R,o.COLOR_ATTACHMENT0,Dt,0);M(R)&&S(Dt),i.unbindTexture()}B.depthBuffer&&Tt(B)}function je(B){const R=B.textures;for(let ot=0,vt=R.length;ot<vt;ot++){const Mt=R[ot];if(M(Mt)){const pt=N(B),qt=s.get(Mt).__webglTexture;i.bindTexture(pt,qt),S(pt),i.unbindTexture()}}}const ce=[],te=[];function Pt(B){if(B.samples>0){if(Vt(B)===!1){const R=B.textures,ot=B.width,vt=B.height;let Mt=o.COLOR_BUFFER_BIT;const pt=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=s.get(B),Dt=R.length>1;if(Dt)for(let $t=0;$t<R.length;$t++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const Qt=B.texture.mipmaps;Qt&&Qt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let $t=0;$t<R.length;$t++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[$t]);const wt=s.get(R[$t]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,wt,0)}o.blitFramebuffer(0,0,ot,vt,0,0,ot,vt,Mt,o.NEAREST),m===!0&&(ce.length=0,te.length=0,ce.push(o.COLOR_ATTACHMENT0+$t),B.depthBuffer&&B.resolveDepthBuffer===!1&&(ce.push(pt),te.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,te)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ce))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let $t=0;$t<R.length;$t++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.RENDERBUFFER,qt.__webglColorRenderbuffer[$t]);const wt=s.get(R[$t]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+$t,o.TEXTURE_2D,wt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&m){const R=B.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function oe(B){return Math.min(l.maxSamples,B.samples)}function Vt(B){const R=s.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function he(B){const R=h.render.frame;g.get(B)!==R&&(g.set(B,R),B.update())}function tn(B,R){const ot=B.colorSpace,vt=B.format,Mt=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||ot!==Po&&ot!==ja&&(Pe.getTransfer(ot)===Je?(vt!==Hi||Mt!==Ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),R}function nn(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(p.width=B.naturalWidth||B.width,p.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(p.width=B.displayWidth,p.height=B.displayHeight):(p.width=B.width,p.height=B.height),p}this.allocateTextureUnit=st,this.resetTextureUnits=j,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=rt,this.setTextureCube=K,this.rebindTextures=Zt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Vt}function XR(o,e){function i(s,l=ja){let u;const h=Pe.getTransfer(l);if(s===Ma)return o.UNSIGNED_BYTE;if(s===Cm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Dm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Py)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Iy)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===Oy)return o.BYTE;if(s===zy)return o.SHORT;if(s===Jl)return o.UNSIGNED_SHORT;if(s===Rm)return o.INT;if(s===xr)return o.UNSIGNED_INT;if(s===xa)return o.FLOAT;if(s===su)return o.HALF_FLOAT;if(s===By)return o.ALPHA;if(s===Fy)return o.RGB;if(s===Hi)return o.RGBA;if(s===tu)return o.DEPTH_COMPONENT;if(s===eu)return o.DEPTH_STENCIL;if(s===Nm)return o.RED;if(s===Um)return o.RED_INTEGER;if(s===Hy)return o.RG;if(s===Lm)return o.RG_INTEGER;if(s===Om)return o.RGBA_INTEGER;if(s===lf||s===uf||s===cf||s===ff)if(h===Je)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===lf)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===uf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===cf)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ff)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===lf)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===uf)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===cf)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ff)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Wp||s===Yp||s===jp||s===Zp)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Wp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Yp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===jp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Zp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Kp||s===Qp||s===Jp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Kp||s===Qp)return h===Je?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Jp)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$p||s===tm||s===em||s===nm||s===im||s===am||s===sm||s===rm||s===om||s===lm||s===um||s===cm||s===fm||s===hm)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===$p)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===tm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===em)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===nm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===im)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===am)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===sm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===rm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===om)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===lm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===um)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===cm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===hm)return h===Je?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===dm||s===pm||s===mm)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===dm)return h===Je?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===pm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===mm)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===vm||s===gm||s===_m||s===xm)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===vm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===gm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===_m)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===xm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===$l?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const qR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WR=`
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

}`;class YR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new tS(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ln({vertexShader:qR,fragmentShader:WR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new De(new Yn(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jR extends Fo{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",m=1,p=null,g=null,v=null,_=null,x=null,b=null;const E=typeof XRWebGLBinding<"u",M=new YR,S={},N=i.getContextAttributes();let U=null,T=null;const z=[],O=[],L=new ue;let P=null;const C=new di;C.viewport=new ke;const w=new di;w.viewport=new ke;const I=[C,w],j=new pT;let st=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ut=z[it];return ut===void 0&&(ut=new Tp,z[it]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(it){let ut=z[it];return ut===void 0&&(ut=new Tp,z[it]=ut),ut.getGripSpace()},this.getHand=function(it){let ut=z[it];return ut===void 0&&(ut=new Tp,z[it]=ut),ut.getHandSpace()};function Y(it){const ut=O.indexOf(it.inputSource);if(ut===-1)return;const bt=z[ut];bt!==void 0&&(bt.update(it.inputSource,it.frame,p||h),bt.dispatchEvent({type:it.type,data:it.inputSource}))}function W(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",W),l.removeEventListener("inputsourceschange",rt);for(let it=0;it<z.length;it++){const ut=O[it];ut!==null&&(O[it]=null,z[it].disconnect(ut))}st=null,ft=null,M.reset();for(const it in S)delete S[it];e.setRenderTarget(U),x=null,_=null,v=null,l=null,T=null,dt.stop(),s.isPresenting=!1,e.setPixelRatio(P),e.setSize(L.width,L.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){u=it,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){d=it,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(it){p=it},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return v===null&&E&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(it){if(l=it,l!==null){if(U=e.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",W),l.addEventListener("inputsourceschange",rt),N.xrCompatible!==!0&&await i.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(L),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,zt=null,Ct=null;N.depth&&(Ct=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,bt=N.stencil?eu:tu,zt=N.stencil?$l:xr);const Tt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:u};v=this.getBinding(),_=v.createProjectionLayer(Tt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),T=new yr(_.textureWidth,_.textureHeight,{format:Hi,type:Ma,depthTexture:new $y(_.textureWidth,_.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:N.stencil,colorSpace:e.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const bt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:u};x=new XRWebGLLayer(l,i,bt),l.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),T=new yr(x.framebufferWidth,x.framebufferHeight,{format:Hi,type:Ma,colorSpace:e.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),dt.setContext(l),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function rt(it){for(let ut=0;ut<it.removed.length;ut++){const bt=it.removed[ut],zt=O.indexOf(bt);zt>=0&&(O[zt]=null,z[zt].disconnect(bt))}for(let ut=0;ut<it.added.length;ut++){const bt=it.added[ut];let zt=O.indexOf(bt);if(zt===-1){for(let Tt=0;Tt<z.length;Tt++)if(Tt>=O.length){O.push(bt),zt=Tt;break}else if(O[Tt]===null){O[Tt]=bt,zt=Tt;break}if(zt===-1)break}const Ct=z[zt];Ct&&Ct.connect(bt)}}const K=new et,xt=new et;function St(it,ut,bt){K.setFromMatrixPosition(ut.matrixWorld),xt.setFromMatrixPosition(bt.matrixWorld);const zt=K.distanceTo(xt),Ct=ut.projectionMatrix.elements,Tt=bt.projectionMatrix.elements,Zt=Ct[14]/(Ct[10]-1),G=Ct[14]/(Ct[10]+1),je=(Ct[9]+1)/Ct[5],ce=(Ct[9]-1)/Ct[5],te=(Ct[8]-1)/Ct[0],Pt=(Tt[8]+1)/Tt[0],oe=Zt*te,Vt=Zt*Pt,he=zt/(-te+Pt),tn=he*-te;if(ut.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(tn),it.translateZ(he),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Ct[10]===-1)it.projectionMatrix.copy(ut.projectionMatrix),it.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const nn=Zt+he,B=G+he,R=oe-tn,ot=Vt+(zt-tn),vt=je*G/B*nn,Mt=ce*G/B*nn;it.projectionMatrix.makePerspective(R,ot,vt,Mt,nn,B),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function Nt(it,ut){ut===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ut.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(l===null)return;let ut=it.near,bt=it.far;M.texture!==null&&(M.depthNear>0&&(ut=M.depthNear),M.depthFar>0&&(bt=M.depthFar)),j.near=w.near=C.near=ut,j.far=w.far=C.far=bt,(st!==j.near||ft!==j.far)&&(l.updateRenderState({depthNear:j.near,depthFar:j.far}),st=j.near,ft=j.far),j.layers.mask=it.layers.mask|6,C.layers.mask=j.layers.mask&3,w.layers.mask=j.layers.mask&5;const zt=it.parent,Ct=j.cameras;Nt(j,zt);for(let Tt=0;Tt<Ct.length;Tt++)Nt(Ct[Tt],zt);Ct.length===2?St(j,C,w):j.projectionMatrix.copy(C.projectionMatrix),se(it,j,zt)};function se(it,ut,bt){bt===null?it.matrix.copy(ut.matrixWorld):(it.matrix.copy(bt.matrixWorld),it.matrix.invert(),it.matrix.multiply(ut.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ut.projectionMatrix),it.projectionMatrixInverse.copy(ut.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=nu*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(_===null&&x===null))return m},this.setFoveation=function(it){m=it,_!==null&&(_.fixedFoveation=it),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=it)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(j)},this.getCameraTexture=function(it){return S[it]};let Me=null;function V(it,ut){if(g=ut.getViewerPose(p||h),b=ut,g!==null){const bt=g.views;x!==null&&(e.setRenderTargetFramebuffer(T,x.framebuffer),e.setRenderTarget(T));let zt=!1;bt.length!==j.cameras.length&&(j.cameras.length=0,zt=!0);for(let G=0;G<bt.length;G++){const je=bt[G];let ce=null;if(x!==null)ce=x.getViewport(je);else{const Pt=v.getViewSubImage(_,je);ce=Pt.viewport,G===0&&(e.setRenderTargetTextures(T,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(T))}let te=I[G];te===void 0&&(te=new di,te.layers.enable(G),te.viewport=new ke,I[G]=te),te.matrix.fromArray(je.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(je.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ce.x,ce.y,ce.width,ce.height),G===0&&(j.matrix.copy(te.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),zt===!0&&j.cameras.push(te)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&E){v=s.getBinding();const G=v.getDepthInformation(bt[0]);G&&G.isValid&&G.texture&&M.init(G,l.renderState)}if(Ct&&Ct.includes("camera-access")&&E){e.state.unbindTexture(),v=s.getBinding();for(let G=0;G<bt.length;G++){const je=bt[G].camera;if(je){let ce=S[je];ce||(ce=new tS,S[je]=ce);const te=v.getCameraImage(je);ce.sourceTexture=te}}}}for(let bt=0;bt<z.length;bt++){const zt=O[bt],Ct=z[bt];zt!==null&&Ct!==void 0&&Ct.update(zt,ut,p||h)}Me&&Me(it,ut),ut.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ut}),b=null}const dt=new eS;dt.setAnimationLoop(V),this.setAnimationLoop=function(it){Me=it},this.dispose=function(){}}}const hr=new Ja,ZR=new cn;function KR(o,e){function i(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function s(M,S){S.color.getRGB(M.fogColor.value,Yy(o)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function l(M,S,N,U,T){S.isMeshBasicMaterial||S.isMeshLambertMaterial?u(M,S):S.isMeshToonMaterial?(u(M,S),v(M,S)):S.isMeshPhongMaterial?(u(M,S),g(M,S)):S.isMeshStandardMaterial?(u(M,S),_(M,S),S.isMeshPhysicalMaterial&&x(M,S,T)):S.isMeshMatcapMaterial?(u(M,S),b(M,S)):S.isMeshDepthMaterial?u(M,S):S.isMeshDistanceMaterial?(u(M,S),E(M,S)):S.isMeshNormalMaterial?u(M,S):S.isLineBasicMaterial?(h(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?m(M,S,N,U):S.isSpriteMaterial?p(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function u(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,i(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===pi&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,i(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===pi&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,i(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,i(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,i(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const N=e.get(S),U=N.envMap,T=N.envMapRotation;U&&(M.envMap.value=U,hr.copy(T),hr.x*=-1,hr.y*=-1,hr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),M.envMapRotation.value.setFromMatrix4(ZR.makeRotationFromEuler(hr)),M.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,i(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,i(S.aoMap,M.aoMapTransform))}function h(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function m(M,S,N,U){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*N,M.scale.value=U*.5,S.map&&(M.map.value=S.map,i(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function p(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,i(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,i(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function v(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function _(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,i(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,i(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function x(M,S,N){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,i(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,i(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,i(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,i(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,i(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===pi&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,i(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,i(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=N.texture,M.transmissionSamplerSize.value.set(N.width,N.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,i(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,i(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,i(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,i(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,i(S.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,S){S.matcap&&(M.matcap.value=S.matcap)}function E(M,S){const N=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(N.matrixWorld),M.nearDistance.value=N.shadow.camera.near,M.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function QR(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(N,U){const T=U.program;s.uniformBlockBinding(N,T)}function p(N,U){let T=l[N.id];T===void 0&&(b(N),T=g(N),l[N.id]=T,N.addEventListener("dispose",M));const z=U.program;s.updateUBOMapping(N,z);const O=e.render.frame;u[N.id]!==O&&(_(N),u[N.id]=O)}function g(N){const U=v();N.__bindingPointIndex=U;const T=o.createBuffer(),z=N.__size,O=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,T),o.bufferData(o.UNIFORM_BUFFER,z,O),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,T),T}function v(){for(let N=0;N<d;N++)if(h.indexOf(N)===-1)return h.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(N){const U=l[N.id],T=N.uniforms,z=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let O=0,L=T.length;O<L;O++){const P=Array.isArray(T[O])?T[O]:[T[O]];for(let C=0,w=P.length;C<w;C++){const I=P[C];if(x(I,O,C,z)===!0){const j=I.__offset,st=Array.isArray(I.value)?I.value:[I.value];let ft=0;for(let Y=0;Y<st.length;Y++){const W=st[Y],rt=E(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,j+ft,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,ft),ft+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,j,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(N,U,T,z){const O=N.value,L=U+"_"+T;if(z[L]===void 0)return typeof O=="number"||typeof O=="boolean"?z[L]=O:z[L]=O.clone(),!0;{const P=z[L];if(typeof O=="number"||typeof O=="boolean"){if(P!==O)return z[L]=O,!0}else if(P.equals(O)===!1)return P.copy(O),!0}return!1}function b(N){const U=N.uniforms;let T=0;const z=16;for(let L=0,P=U.length;L<P;L++){const C=Array.isArray(U[L])?U[L]:[U[L]];for(let w=0,I=C.length;w<I;w++){const j=C[w],st=Array.isArray(j.value)?j.value:[j.value];for(let ft=0,Y=st.length;ft<Y;ft++){const W=st[ft],rt=E(W),K=T%z,xt=K%rt.boundary,St=K+xt;T+=xt,St!==0&&z-St<rt.storage&&(T+=z-St),j.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=T,T+=rt.storage}}}const O=T%z;return O>0&&(T+=z-O),N.__size=T,N.__cache={},this}function E(N){const U={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(U.boundary=4,U.storage=4):N.isVector2?(U.boundary=8,U.storage=8):N.isVector3||N.isColor?(U.boundary=16,U.storage=12):N.isVector4?(U.boundary=16,U.storage=16):N.isMatrix3?(U.boundary=48,U.storage=48):N.isMatrix4?(U.boundary=64,U.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),U}function M(N){const U=N.target;U.removeEventListener("dispose",M);const T=h.indexOf(U.__bindingPointIndex);h.splice(T,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete u[U.id]}function S(){for(const N in l)o.deleteBuffer(l[N]);h=[],l={},u={}}return{bind:m,update:p,dispose:S}}class JR{constructor(e={}){const{canvas:i=Nb(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let x;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=s.getContextAttributes().alpha}else x=h;const b=new Uint32Array(4),E=new Int32Array(4);let M=null,S=null;const N=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ka,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let z=!1;this._outputColorSpace=Xn;let O=0,L=0,P=null,C=-1,w=null;const I=new ke,j=new ke;let st=null;const ft=new fe(0);let Y=0,W=i.width,rt=i.height,K=1,xt=null,St=null;const Nt=new ke(0,0,W,rt),se=new ke(0,0,W,rt);let Me=!1;const V=new Qy;let dt=!1,it=!1;const ut=new cn,bt=new et,zt=new ke,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Zt(){return P===null?K:1}let G=s;function je(D,$){return i.getContext(D,$)}try{const D={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${wm}`),i.addEventListener("webglcontextlost",Lt,!1),i.addEventListener("webglcontextrestored",Xt,!1),i.addEventListener("webglcontextcreationerror",Et,!1),G===null){const $="webgl2";if(G=je($,D),G===null)throw je($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ce,te,Pt,oe,Vt,he,tn,nn,B,R,ot,vt,Mt,pt,qt,Dt,Qt,$t,wt,It,re,Jt,Bt,me;function X(){ce=new lw(G),ce.init(),Jt=new XR(G,ce),te=new ew(G,ce,e,Jt),Pt=new VR(G,ce),te.reversedDepthBuffer&&_&&Pt.buffers.depth.setReversed(!0),oe=new fw(G),Vt=new CR,he=new kR(G,ce,Pt,Vt,te,Jt,oe),tn=new iw(T),nn=new ow(T),B=new gT(G),Bt=new $A(G,B),R=new uw(G,B,oe,Bt),ot=new dw(G,R,B,oe),wt=new hw(G,te,he),Dt=new nw(Vt),vt=new RR(T,tn,nn,ce,te,Bt,Dt),Mt=new KR(T,Vt),pt=new NR,qt=new IR(ce),$t=new JA(T,tn,nn,Pt,ot,x,m),Qt=new HR(T,ot,te),me=new QR(G,oe,te,Pt),It=new tw(G,ce,oe),re=new cw(G,ce,oe),oe.programs=vt.programs,T.capabilities=te,T.extensions=ce,T.properties=Vt,T.renderLists=pt,T.shadowMap=Qt,T.state=Pt,T.info=oe}X();const Rt=new jR(T,G);this.xr=Rt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const D=ce.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ce.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(D){D!==void 0&&(K=D,this.setSize(W,rt,!1))},this.getSize=function(D){return D.set(W,rt)},this.setSize=function(D,$,ct=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=D,rt=$,i.width=Math.floor(D*K),i.height=Math.floor($*K),ct===!0&&(i.style.width=D+"px",i.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(W*K,rt*K).floor()},this.setDrawingBufferSize=function(D,$,ct){W=D,rt=$,K=ct,i.width=Math.floor(D*ct),i.height=Math.floor($*ct),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(I)},this.getViewport=function(D){return D.copy(Nt)},this.setViewport=function(D,$,ct,ht){D.isVector4?Nt.set(D.x,D.y,D.z,D.w):Nt.set(D,$,ct,ht),Pt.viewport(I.copy(Nt).multiplyScalar(K).round())},this.getScissor=function(D){return D.copy(se)},this.setScissor=function(D,$,ct,ht){D.isVector4?se.set(D.x,D.y,D.z,D.w):se.set(D,$,ct,ht),Pt.scissor(j.copy(se).multiplyScalar(K).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(D){Pt.setScissorTest(Me=D)},this.setOpaqueSort=function(D){xt=D},this.setTransparentSort=function(D){St=D},this.getClearColor=function(D){return D.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,ct=!0){let ht=0;if(D){let tt=!1;if(P!==null){const At=P.texture.format;tt=At===Om||At===Lm||At===Um}if(tt){const At=P.texture.type,Ft=At===Ma||At===xr||At===Jl||At===$l||At===Cm||At===Dm,Gt=$t.getClearColor(),Ut=$t.getClearAlpha(),Yt=Gt.r,ae=Gt.g,ne=Gt.b;Ft?(b[0]=Yt,b[1]=ae,b[2]=ne,b[3]=Ut,G.clearBufferuiv(G.COLOR,0,b)):(E[0]=Yt,E[1]=ae,E[2]=ne,E[3]=Ut,G.clearBufferiv(G.COLOR,0,E))}else ht|=G.COLOR_BUFFER_BIT}$&&(ht|=G.DEPTH_BUFFER_BIT),ct&&(ht|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Lt,!1),i.removeEventListener("webglcontextrestored",Xt,!1),i.removeEventListener("webglcontextcreationerror",Et,!1),$t.dispose(),pt.dispose(),qt.dispose(),Vt.dispose(),tn.dispose(),nn.dispose(),ot.dispose(),Bt.dispose(),me.dispose(),vt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",wn),Rt.removeEventListener("sessionend",jn),Ea.stop()};function Lt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const D=oe.autoReset,$=Qt.enabled,ct=Qt.autoUpdate,ht=Qt.needsUpdate,tt=Qt.type;X(),oe.autoReset=D,Qt.enabled=$,Qt.autoUpdate=ct,Qt.needsUpdate=ht,Qt.type=tt}function Et(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function yt(D){const $=D.target;$.removeEventListener("dispose",yt),Kt($)}function Kt(D){pe(D),Vt.remove(D)}function pe(D){const $=Vt.get(D).programs;$!==void 0&&($.forEach(function(ct){vt.releaseProgram(ct)}),D.isShaderMaterial&&vt.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ct,ht,tt,At){$===null&&($=Ct);const Ft=tt.isMesh&&tt.matrixWorld.determinant()<0,Gt=fu(D,$,ct,ht,tt);Pt.setMaterial(ht,Ft);let Ut=ct.index,Yt=1;if(ht.wireframe===!0){if(Ut=R.getWireframeAttribute(ct),Ut===void 0)return;Yt=2}const ae=ct.drawRange,ne=ct.attributes.position;let Ee=ae.start*Yt,Ge=(ae.start+ae.count)*Yt;At!==null&&(Ee=Math.max(Ee,At.start*Yt),Ge=Math.min(Ge,(At.start+At.count)*Yt)),Ut!==null?(Ee=Math.max(Ee,0),Ge=Math.min(Ge,Ut.count)):ne!=null&&(Ee=Math.max(Ee,0),Ge=Math.min(Ge,ne.count));const on=Ge-Ee;if(on<0||on===1/0)return;Bt.setup(tt,ht,Gt,ct,Ut);let Ie,Le=It;if(Ut!==null&&(Ie=B.get(Ut),Le=re,Le.setIndex(Ie)),tt.isMesh)ht.wireframe===!0?(Pt.setLineWidth(ht.wireframeLinewidth*Zt()),Le.setMode(G.LINES)):Le.setMode(G.TRIANGLES);else if(tt.isLine){let ie=ht.linewidth;ie===void 0&&(ie=1),Pt.setLineWidth(ie*Zt()),tt.isLineSegments?Le.setMode(G.LINES):tt.isLineLoop?Le.setMode(G.LINE_LOOP):Le.setMode(G.LINE_STRIP)}else tt.isPoints?Le.setMode(G.POINTS):tt.isSprite&&Le.setMode(G.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)iu("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Le.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(ce.get("WEBGL_multi_draw"))Le.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ie=tt._multiDrawStarts,Be=tt._multiDrawCounts,ye=tt._multiDrawCount,Rn=Ut?B.get(Ut).bytesPerElement:1,vi=Vt.get(ht).currentProgram.getUniforms();for(let Oe=0;Oe<ye;Oe++)vi.setValue(G,"_gl_DrawID",Oe),Le.render(ie[Oe]/Rn,Be[Oe])}else if(tt.isInstancedMesh)Le.renderInstances(Ee,on,tt.count);else if(ct.isInstancedBufferGeometry){const ie=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Be=Math.min(ct.instanceCount,ie);Le.renderInstances(Ee,on,Be)}else Le.render(Ee,on)};function Ze(D,$,ct){D.transparent===!0&&D.side===oi&&D.forceSinglePass===!1?(D.side=pi,D.needsUpdate=!0,Ri(D,$,ct),D.side=zs,D.needsUpdate=!0,Ri(D,$,ct),D.side=oi):Ri(D,$,ct)}this.compile=function(D,$,ct=null){ct===null&&(ct=D),S=qt.get(ct),S.init($),U.push(S),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),D!==ct&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(S.pushLight(tt),tt.castShadow&&S.pushShadow(tt))}),S.setupLights();const ht=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const At=tt.material;if(At)if(Array.isArray(At))for(let Ft=0;Ft<At.length;Ft++){const Gt=At[Ft];Ze(Gt,ct,tt),ht.add(Gt)}else Ze(At,ct,tt),ht.add(At)}),S=U.pop(),ht},this.compileAsync=function(D,$,ct=null){const ht=this.compile(D,$,ct);return new Promise(tt=>{function At(){if(ht.forEach(function(Ft){Vt.get(Ft).currentProgram.isReady()&&ht.delete(Ft)}),ht.size===0){tt(D);return}setTimeout(At,10)}ce.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Ae=null;function hn(D){Ae&&Ae(D)}function wn(){Ea.stop()}function jn(){Ea.start()}const Ea=new eS;Ea.setAnimationLoop(hn),typeof self<"u"&&Ea.setContext(self),this.setAnimationLoop=function(D){Ae=D,Rt.setAnimationLoop(D),D===null?Ea.stop():Ea.start()},Rt.addEventListener("sessionstart",wn),Rt.addEventListener("sessionend",jn),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera($),$=Rt.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,$,P),S=qt.get(D,U.length),S.init($),U.push(S),ut.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V.setFromProjectionMatrix(ut,ya,$.reversedDepth),it=this.localClippingEnabled,dt=Dt.init(this.clippingPlanes,it),M=pt.get(D,N.length),M.init(),N.push(M),Rt.enabled===!0&&Rt.isPresenting===!0){const At=T.xr.getDepthSensingMesh();At!==null&&ko(At,$,-1/0,T.sortObjects)}ko(D,$,0,T.sortObjects),M.finish(),T.sortObjects===!0&&M.sort(xt,St),Tt=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,Tt&&$t.addToRenderList(M,D),this.info.render.frame++,dt===!0&&Dt.beginShadows();const ct=S.state.shadowsArray;Qt.render(ct,D,$),dt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,tt=M.transmissive;if(S.setupLights(),$.isArrayCamera){const At=$.cameras;if(tt.length>0)for(let Ft=0,Gt=At.length;Ft<Gt;Ft++){const Ut=At[Ft];Is(ht,tt,D,Ut)}Tt&&$t.render(D);for(let Ft=0,Gt=At.length;Ft<Gt;Ft++){const Ut=At[Ft];cu(M,D,Ut,Ut.viewport)}}else tt.length>0&&Is(ht,tt,D,$),Tt&&$t.render(D),cu(M,D,$);P!==null&&L===0&&(he.updateMultisampleRenderTarget(P),he.updateRenderTargetMipmap(P)),D.isScene===!0&&D.onAfterRender(T,D,$),Bt.resetDefaultState(),C=-1,w=null,U.pop(),U.length>0?(S=U[U.length-1],dt===!0&&Dt.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,N.pop(),N.length>0?M=N[N.length-1]:M=null};function ko(D,$,ct,ht){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)S.pushLight(D),D.castShadow&&S.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||V.intersectsSprite(D)){ht&&zt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ut);const Ft=ot.update(D),Gt=D.material;Gt.visible&&M.push(D,Ft,Gt,ct,zt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||V.intersectsObject(D))){const Ft=ot.update(D),Gt=D.material;if(ht&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),zt.copy(D.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),zt.copy(Ft.boundingSphere.center)),zt.applyMatrix4(D.matrixWorld).applyMatrix4(ut)),Array.isArray(Gt)){const Ut=Ft.groups;for(let Yt=0,ae=Ut.length;Yt<ae;Yt++){const ne=Ut[Yt],Ee=Gt[ne.materialIndex];Ee&&Ee.visible&&M.push(D,Ft,Ee,ct,zt.z,ne)}}else Gt.visible&&M.push(D,Ft,Gt,ct,zt.z,null)}}const At=D.children;for(let Ft=0,Gt=At.length;Ft<Gt;Ft++)ko(At[Ft],$,ct,ht)}function cu(D,$,ct,ht){const tt=D.opaque,At=D.transmissive,Ft=D.transparent;S.setupLightsView(ct),dt===!0&&Dt.setGlobalState(T.clippingPlanes,ct),ht&&Pt.viewport(I.copy(ht)),tt.length>0&&ba(tt,$,ct),At.length>0&&ba(At,$,ct),Ft.length>0&&ba(Ft,$,ct),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Is(D,$,ct,ht){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[ht.id]===void 0&&(S.state.transmissionRenderTarget[ht.id]=new yr(1,1,{generateMipmaps:!0,type:ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float")?su:Ma,minFilter:_a,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pe.workingColorSpace}));const At=S.state.transmissionRenderTarget[ht.id],Ft=ht.viewport||I;At.setSize(Ft.z*T.transmissionResolutionScale,Ft.w*T.transmissionResolutionScale);const Gt=T.getRenderTarget(),Ut=T.getActiveCubeFace(),Yt=T.getActiveMipmapLevel();T.setRenderTarget(At),T.getClearColor(ft),Y=T.getClearAlpha(),Y<1&&T.setClearColor(16777215,.5),T.clear(),Tt&&$t.render(ct);const ae=T.toneMapping;T.toneMapping=Ka;const ne=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),S.setupLightsView(ht),dt===!0&&Dt.setGlobalState(T.clippingPlanes,ht),ba(D,ct,ht),he.updateMultisampleRenderTarget(At),he.updateRenderTargetMipmap(At),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Ge=0,on=$.length;Ge<on;Ge++){const Ie=$[Ge],Le=Ie.object,ie=Ie.geometry,Be=Ie.material,ye=Ie.group;if(Be.side===oi&&Le.layers.test(ht.layers)){const Rn=Be.side;Be.side=pi,Be.needsUpdate=!0,Bs(Le,ct,ht,ie,Be,ye),Be.side=Rn,Be.needsUpdate=!0,Ee=!0}}Ee===!0&&(he.updateMultisampleRenderTarget(At),he.updateRenderTargetMipmap(At))}T.setRenderTarget(Gt,Ut,Yt),T.setClearColor(ft,Y),ne!==void 0&&(ht.viewport=ne),T.toneMapping=ae}function ba(D,$,ct){const ht=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,At=D.length;tt<At;tt++){const Ft=D[tt],Gt=Ft.object,Ut=Ft.geometry,Yt=Ft.group;let ae=Ft.material;ae.allowOverride===!0&&ht!==null&&(ae=ht),Gt.layers.test(ct.layers)&&Bs(Gt,$,ct,Ut,ae,Yt)}}function Bs(D,$,ct,ht,tt,At){D.onBeforeRender(T,$,ct,ht,tt,At),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(T,$,ct,ht,D,At),tt.transparent===!0&&tt.side===oi&&tt.forceSinglePass===!1?(tt.side=pi,tt.needsUpdate=!0,T.renderBufferDirect(ct,$,ht,tt,D,At),tt.side=zs,tt.needsUpdate=!0,T.renderBufferDirect(ct,$,ht,tt,D,At),tt.side=oi):T.renderBufferDirect(ct,$,ht,tt,D,At),D.onAfterRender(T,$,ct,ht,tt,At)}function Ri(D,$,ct){$.isScene!==!0&&($=Ct);const ht=Vt.get(D),tt=S.state.lights,At=S.state.shadowsArray,Ft=tt.state.version,Gt=vt.getParameters(D,tt.state,At,$,ct),Ut=vt.getProgramCacheKey(Gt);let Yt=ht.programs;ht.environment=D.isMeshStandardMaterial?$.environment:null,ht.fog=$.fog,ht.envMap=(D.isMeshStandardMaterial?nn:tn).get(D.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Yt===void 0&&(D.addEventListener("dispose",yt),Yt=new Map,ht.programs=Yt);let ae=Yt.get(Ut);if(ae!==void 0){if(ht.currentProgram===ae&&ht.lightsStateVersion===Ft)return $a(D,Gt),ae}else Gt.uniforms=vt.getUniforms(D),D.onBeforeCompile(Gt,T),ae=vt.acquireProgram(Gt,Ut),Yt.set(Ut,ae),ht.uniforms=Gt.uniforms;const ne=ht.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ne.clippingPlanes=Dt.uniform),$a(D,Gt),ht.needsLights=hu(D),ht.lightsStateVersion=Ft,ht.needsLights&&(ne.ambientLightColor.value=tt.state.ambient,ne.lightProbe.value=tt.state.probe,ne.directionalLights.value=tt.state.directional,ne.directionalLightShadows.value=tt.state.directionalShadow,ne.spotLights.value=tt.state.spot,ne.spotLightShadows.value=tt.state.spotShadow,ne.rectAreaLights.value=tt.state.rectArea,ne.ltc_1.value=tt.state.rectAreaLTC1,ne.ltc_2.value=tt.state.rectAreaLTC2,ne.pointLights.value=tt.state.point,ne.pointLightShadows.value=tt.state.pointShadow,ne.hemisphereLights.value=tt.state.hemi,ne.directionalShadowMap.value=tt.state.directionalShadowMap,ne.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ne.spotShadowMap.value=tt.state.spotShadowMap,ne.spotLightMatrix.value=tt.state.spotLightMatrix,ne.spotLightMap.value=tt.state.spotLightMap,ne.pointShadowMap.value=tt.state.pointShadowMap,ne.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=ae,ht.uniformsList=null,ae}function Fs(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=hf.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function $a(D,$){const ct=Vt.get(D);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function fu(D,$,ct,ht,tt){$.isScene!==!0&&($=Ct),he.resetTextureUnits();const At=$.fog,Ft=ht.isMeshStandardMaterial?$.environment:null,Gt=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Po,Ut=(ht.isMeshStandardMaterial?nn:tn).get(ht.envMap||Ft),Yt=ht.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ae=!!ct.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ne=!!ct.morphAttributes.position,Ee=!!ct.morphAttributes.normal,Ge=!!ct.morphAttributes.color;let on=Ka;ht.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(on=T.toneMapping);const Ie=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Le=Ie!==void 0?Ie.length:0,ie=Vt.get(ht),Be=S.state.lights;if(dt===!0&&(it===!0||D!==w)){const mn=D===w&&ht.id===C;Dt.setState(ht,D,mn)}let ye=!1;ht.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==Be.state.version||ie.outputColorSpace!==Gt||tt.isBatchedMesh&&ie.batching===!1||!tt.isBatchedMesh&&ie.batching===!0||tt.isBatchedMesh&&ie.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ie.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ie.instancing===!1||!tt.isInstancedMesh&&ie.instancing===!0||tt.isSkinnedMesh&&ie.skinning===!1||!tt.isSkinnedMesh&&ie.skinning===!0||tt.isInstancedMesh&&ie.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ie.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ie.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ie.instancingMorph===!1&&tt.morphTexture!==null||ie.envMap!==Ut||ht.fog===!0&&ie.fog!==At||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==Dt.numPlanes||ie.numIntersection!==Dt.numIntersection)||ie.vertexAlphas!==Yt||ie.vertexTangents!==ae||ie.morphTargets!==ne||ie.morphNormals!==Ee||ie.morphColors!==Ge||ie.toneMapping!==on||ie.morphTargetsCount!==Le)&&(ye=!0):(ye=!0,ie.__version=ht.version);let Rn=ie.currentProgram;ye===!0&&(Rn=Ri(ht,$,tt));let vi=!1,Oe=!1,ts=!1;const an=Rn.getUniforms(),ti=ie.uniforms;if(Pt.useProgram(Rn.program)&&(vi=!0,Oe=!0,ts=!0),ht.id!==C&&(C=ht.id,Oe=!0),vi||w!==D){Pt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),an.setValue(G,"projectionMatrix",D.projectionMatrix),an.setValue(G,"viewMatrix",D.matrixWorldInverse);const Zn=an.map.cameraPosition;Zn!==void 0&&Zn.setValue(G,bt.setFromMatrixPosition(D.matrixWorld)),te.logarithmicDepthBuffer&&an.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&an.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,Oe=!0,ts=!0)}if(tt.isSkinnedMesh){an.setOptional(G,tt,"bindMatrix"),an.setOptional(G,tt,"bindMatrixInverse");const mn=tt.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),an.setValue(G,"boneTexture",mn.boneTexture,he))}tt.isBatchedMesh&&(an.setOptional(G,tt,"batchingTexture"),an.setValue(G,"batchingTexture",tt._matricesTexture,he),an.setOptional(G,tt,"batchingIdTexture"),an.setValue(G,"batchingIdTexture",tt._indirectTexture,he),an.setOptional(G,tt,"batchingColorTexture"),tt._colorsTexture!==null&&an.setValue(G,"batchingColorTexture",tt._colorsTexture,he));const Sn=ct.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&wt.update(tt,ct,Rn),(Oe||ie.receiveShadow!==tt.receiveShadow)&&(ie.receiveShadow=tt.receiveShadow,an.setValue(G,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(ti.envMap.value=Ut,ti.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&$.environment!==null&&(ti.envMapIntensity.value=$.environmentIntensity),Oe&&(an.setValue(G,"toneMappingExposure",T.toneMappingExposure),ie.needsLights&&Tf(ti,ts),At&&ht.fog===!0&&Mt.refreshFogUniforms(ti,At),Mt.refreshMaterialUniforms(ti,ht,K,rt,S.state.transmissionRenderTarget[D.id]),hf.upload(G,Fs(ie),ti,he)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(hf.upload(G,Fs(ie),ti,he),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&an.setValue(G,"center",tt.center),an.setValue(G,"modelViewMatrix",tt.modelViewMatrix),an.setValue(G,"normalMatrix",tt.normalMatrix),an.setValue(G,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const mn=ht.uniformsGroups;for(let Zn=0,Mr=mn.length;Zn<Mr;Zn++){const ia=mn[Zn];me.update(ia,Rn),me.bind(ia,Rn)}}return Rn}function Tf(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function hu(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(D,$,ct){const ht=Vt.get(D);ht.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Vt.get(D.texture).__webglTexture=$,Vt.get(D.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ct,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){const ct=Vt.get(D);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0};const Xo=G.createFramebuffer();this.setRenderTarget=function(D,$=0,ct=0){P=D,O=$,L=ct;let ht=!0,tt=null,At=!1,Ft=!1;if(D){const Ut=Vt.get(D);if(Ut.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(G.FRAMEBUFFER,null),ht=!1;else if(Ut.__webglFramebuffer===void 0)he.setupRenderTarget(D);else if(Ut.__hasExternalTextures)he.rebindTextures(D,Vt.get(D.texture).__webglTexture,Vt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ne=D.depthTexture;if(Ut.__boundDepthTexture!==ne){if(ne!==null&&Vt.has(ne)&&(D.width!==ne.image.width||D.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(D)}}const Yt=D.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ft=!0);const ae=Vt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ae[$])?tt=ae[$][ct]:tt=ae[$],At=!0):D.samples>0&&he.useMultisampledRTT(D)===!1?tt=Vt.get(D).__webglMultisampledFramebuffer:Array.isArray(ae)?tt=ae[ct]:tt=ae,I.copy(D.viewport),j.copy(D.scissor),st=D.scissorTest}else I.copy(Nt).multiplyScalar(K).floor(),j.copy(se).multiplyScalar(K).floor(),st=Me;if(ct!==0&&(tt=Xo),Pt.bindFramebuffer(G.FRAMEBUFFER,tt)&&ht&&Pt.drawBuffers(D,tt),Pt.viewport(I),Pt.scissor(j),Pt.setScissorTest(st),At){const Ut=Vt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ct)}else if(Ft){const Ut=$;for(let Yt=0;Yt<D.textures.length;Yt++){const ae=Vt.get(D.textures[Yt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Yt,ae.__webglTexture,ct,Ut)}}else if(D!==null&&ct!==0){const Ut=Vt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ut.__webglTexture,ct)}C=-1},this.readRenderTargetPixels=function(D,$,ct,ht,tt,At,Ft,Gt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Vt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ut=Ut[Ft]),Ut){Pt.bindFramebuffer(G.FRAMEBUFFER,Ut);try{const Yt=D.textures[Gt],ae=Yt.format,ne=Yt.type;if(!te.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-ht&&ct>=0&&ct<=D.height-tt&&(D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Gt),G.readPixels($,ct,ht,tt,Jt.convert(ae),Jt.convert(ne),At))}finally{const Yt=P!==null?Vt.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(G.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(D,$,ct,ht,tt,At,Ft,Gt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Vt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ut=Ut[Ft]),Ut)if($>=0&&$<=D.width-ht&&ct>=0&&ct<=D.height-tt){Pt.bindFramebuffer(G.FRAMEBUFFER,Ut);const Yt=D.textures[Gt],ae=Yt.format,ne=Yt.type;if(!te.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ee=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ee),G.bufferData(G.PIXEL_PACK_BUFFER,At.byteLength,G.STREAM_READ),D.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Gt),G.readPixels($,ct,ht,tt,Jt.convert(ae),Jt.convert(ne),0);const Ge=P!==null?Vt.get(P).__webglFramebuffer:null;Pt.bindFramebuffer(G.FRAMEBUFFER,Ge);const on=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ub(G,on,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ee),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,At),G.deleteBuffer(Ee),G.deleteSync(on),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,ct=0){const ht=Math.pow(2,-ct),tt=Math.floor(D.image.width*ht),At=Math.floor(D.image.height*ht),Ft=$!==null?$.x:0,Gt=$!==null?$.y:0;he.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,ct,0,0,Ft,Gt,tt,At),Pt.unbindTexture()};const Hs=G.createFramebuffer(),Af=G.createFramebuffer();this.copyTextureToTexture=function(D,$,ct=null,ht=null,tt=0,At=null){At===null&&(tt!==0?(iu("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=tt,tt=0):At=0);let Ft,Gt,Ut,Yt,ae,ne,Ee,Ge,on;const Ie=D.isCompressedTexture?D.mipmaps[At]:D.image;if(ct!==null)Ft=ct.max.x-ct.min.x,Gt=ct.max.y-ct.min.y,Ut=ct.isBox3?ct.max.z-ct.min.z:1,Yt=ct.min.x,ae=ct.min.y,ne=ct.isBox3?ct.min.z:0;else{const Sn=Math.pow(2,-tt);Ft=Math.floor(Ie.width*Sn),Gt=Math.floor(Ie.height*Sn),D.isDataArrayTexture?Ut=Ie.depth:D.isData3DTexture?Ut=Math.floor(Ie.depth*Sn):Ut=1,Yt=0,ae=0,ne=0}ht!==null?(Ee=ht.x,Ge=ht.y,on=ht.z):(Ee=0,Ge=0,on=0);const Le=Jt.convert($.format),ie=Jt.convert($.type);let Be;$.isData3DTexture?(he.setTexture3D($,0),Be=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(he.setTexture2DArray($,0),Be=G.TEXTURE_2D_ARRAY):(he.setTexture2D($,0),Be=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);const ye=G.getParameter(G.UNPACK_ROW_LENGTH),Rn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),vi=G.getParameter(G.UNPACK_SKIP_PIXELS),Oe=G.getParameter(G.UNPACK_SKIP_ROWS),ts=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ie.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ie.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Yt),G.pixelStorei(G.UNPACK_SKIP_ROWS,ae),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ne);const an=D.isDataArrayTexture||D.isData3DTexture,ti=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){const Sn=Vt.get(D),mn=Vt.get($),Zn=Vt.get(Sn.__renderTarget),Mr=Vt.get(mn.__renderTarget);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Mr.__webglFramebuffer);for(let ia=0;ia<Ut;ia++)an&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vt.get(D).__webglTexture,tt,ne+ia),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vt.get($).__webglTexture,At,on+ia)),G.blitFramebuffer(Yt,ae,Ft,Gt,Ee,Ge,Ft,Gt,G.DEPTH_BUFFER_BIT,G.NEAREST);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||Vt.has(D)){const Sn=Vt.get(D),mn=Vt.get($);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,Hs),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Af);for(let Zn=0;Zn<Ut;Zn++)an?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Sn.__webglTexture,tt,ne+Zn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Sn.__webglTexture,tt),ti?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,mn.__webglTexture,At,on+Zn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,mn.__webglTexture,At),tt!==0?G.blitFramebuffer(Yt,ae,Ft,Gt,Ee,Ge,Ft,Gt,G.COLOR_BUFFER_BIT,G.NEAREST):ti?G.copyTexSubImage3D(Be,At,Ee,Ge,on+Zn,Yt,ae,Ft,Gt):G.copyTexSubImage2D(Be,At,Ee,Ge,Yt,ae,Ft,Gt);Pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ti?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(Be,At,Ee,Ge,on,Ft,Gt,Ut,Le,ie,Ie.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(Be,At,Ee,Ge,on,Ft,Gt,Ut,Le,Ie.data):G.texSubImage3D(Be,At,Ee,Ge,on,Ft,Gt,Ut,Le,ie,Ie):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,At,Ee,Ge,Ft,Gt,Le,ie,Ie.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,At,Ee,Ge,Ie.width,Ie.height,Le,Ie.data):G.texSubImage2D(G.TEXTURE_2D,At,Ee,Ge,Ft,Gt,Le,ie,Ie);G.pixelStorei(G.UNPACK_ROW_LENGTH,ye),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Rn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,vi),G.pixelStorei(G.UNPACK_SKIP_ROWS,Oe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ts),At===0&&$.generateMipmaps&&G.generateMipmap(Be),Pt.unbindTexture()},this.initRenderTarget=function(D){Vt.get(D).__webglFramebuffer===void 0&&he.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?he.setTextureCube(D,0):D.isData3DTexture?he.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?he.setTexture2DArray(D,0):he.setTexture2D(D,0),Pt.unbindTexture()},this.resetState=function(){O=0,L=0,P=null,Pt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ya}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Pe._getUnpackColorSpace()}}const af=12,$R=72,t3=84,rS="./media/";function e3(o){return new Promise((e,i)=>{const s=new Image;s.decoding="async",s.onload=()=>e(s),s.onerror=()=>i(new Error(`failed to load ${o}`)),s.src=o})}async function n3(){const o=await fetch(`${rS}manifest.json`);if(!o.ok)throw new Error("media/manifest.json missing");return await o.json()}async function i3(o,e){const i=await n3();let s=0,l=0;const u=()=>e(++l/Math.max(1,s)),h=P=>(s++,e3(`${rS}${P}`).then(C=>(u(),C))),d=(P,C)=>h(P).then(w=>{const I=new Wn(w),j=C!=="depth";return I.colorSpace=j?Xn:ja,I.anisotropy=j?Math.min(8,o):1,I.generateMipmaps=j,I.minFilter=j?_a:Fi,I.wrapS=I.wrapT=C==="repeat"?mf:Za,I.needsUpdate=!0,I}),m=async P=>{const[C,w]=await Promise.all([d(P.color,"color"),d(P.depth,"depth")]);return{map:C,depth:w,info:P}},p=[...i.bits,...i.flakes],[g,v,_,x,b,E,M,S]=await Promise.all([Promise.all(i.whole.map(m)),Promise.all(i.torn.map(P=>P?Promise.all([m(P.halves[0]),m(P.halves[1])]):Promise.resolve(null))),Promise.all(i.top.map(m)),Promise.all(["cut-back","raw-croissant","knife","dough-triangle"].map(P=>m(i.rel[P]))),Promise.all(i.cream.map(P=>d(P.file,"repeat"))),Promise.all([d(i.tex["dough-sheet"].file,"repeat"),d(i.tex["butter-block"].file,"repeat"),d(i.tex["layers-edge"].file,"repeat"),d(i.tex["honeycomb-macro"].file,"color"),d(i.tex["oven-raw"].file,"color"),d(i.tex["oven-baked"].file,"color")]),Promise.all([d(i.tex["honeycomb-macro"].depth,"depth"),d(i.tex["oven-raw"].depth,"depth"),d(i.tex["oven-baked"].depth,"depth")]),Promise.all(p.map(P=>h(P.file)))]),N=256,U=af*p.length,T=new Uint8Array(N*N*4*U),z=document.createElement("canvas");z.width=N,z.height=N*af;const O=z.getContext("2d",{willReadFrequently:!0});S.forEach((P,C)=>{O.clearRect(0,0,z.width,z.height),O.drawImage(P,0,0),T.set(O.getImageData(0,0,N,N*af).data,C*N*N*4*af)});const L=new Im(T,N,N,U);return L.format=Hi,L.type=Ma,L.colorSpace=Xn,L.generateMipmaps=!0,L.minFilter=_a,L.magFilter=Fi,L.wrapS=L.wrapT=Za,L.needsUpdate=!0,{manifest:i,whole:g,torn:v,top:_,rel:{"cut-back":x[0],"raw-croissant":x[1],knife:x[2],"dough-triangle":x[3]},cream:b,tex:{dough:E[0],butter:E[1],layers:E[2],honey:E[3],ovenRaw:E[4],ovenBaked:E[5]},depth:{honey:M[0],ovenRaw:M[1],ovenBaked:M[2]},atlas:L,flakeImgs:S.slice(i.bits.length)}}const Gm=30,xf=12,a3=Math.tan(Io.degToRad(Gm/2));function yf(o,e){const i=2*xf*a3,s=o/Math.max(1,e);return{visH:i,visW:i*s,aspect:s,mobile:o<760||s<.85,w:o,h:e}}function s3(o,e){const i=(xf-e)/xf;return{hw:o.visW/2*i,hh:o.visH/2*i}}function Vm(){const o=new di(Gm,1,.1,100);return o.position.set(0,0,xf),o}const lu=(o,e,i=Gm)=>2*Math.tan(Io.degToRad(i/2))/(o*e);function sf(o,e){o.traverse(i=>{const s=i.material;s&&(s.stencilWrite=e!==0,s.stencilRef=1,s.stencilFuncMask=255,s.stencilWriteMask=e===1?255:0,s.stencilFunc=e===2?ob:ym,s.stencilFail=Wa,s.stencilZFail=e===1?xx:Wa,s.stencilZPass=e===1?xx:Wa)})}function r3(o,e,i,s,l,u={}){const h=au(o),d=$e[s].bitSize,m=[],p=Math.round(e*.2),g=Math.round(e*.3),v=u.keepOut??.3,_=u.cx??0;for(let x=0;x<e;x++){const b=x<p?0:x<p+g?2:1;let E=0,M=0,S=0;for(let O=0;O<40;O++){if(b===0)S=3.2+h()*3,E=(x%2?-1:1)*(.6+h()*.36),M=(h()*2-1)*.9;else if(b===1){S=h()<.6?1.2+h()*1.4:-1.4-h()*1.2;const P=h()<.5?-1:1;E=_+P*(v+h()*(.9-v)),M=(h()*2-1)*.84}else S=-3-h()*3,E=(h()*2-1)*.95,M=(h()*2-1)*.9;if(!(b!==2&&Math.abs(E)>.97||b!==2&&(u.avoid??[]).some(([P,C,w,I])=>E>P&&E<w&&M>C&&M<I)))break}const{hw:N,hh:U}=s3(i,S),T=Math.floor(h()*12),z=d[T]*l*(b===0?1.3:b===2?.7:1)*(.85+h()*.3);m.push({x:E*N,y:M*U,z:S,size:z,spin:h()*Math.PI*2,spinV:(h()-.5)*.45,tx:(h()-.5)*.7,ty:(h()-.5)*.7,ph:h()*100,cell:T})}return m}function o3(o,e,i,s){if(i.x=o.x+Math.sin(e*.55+o.ph)*.08,i.y=o.y+Math.sin(e*.7+o.ph*1.3)*.11,i.z=o.z+Math.sin(e*.4+o.ph*.7)*.08,s){const l=i.x-s.x,u=i.y-s.y,h=l*l+u*u,d=Math.exp(-h/1.4)*.55,m=Math.sqrt(h)||1;i.x+=l/m*d,i.y+=u/m*d}i.size=o.size,i.spin=o.spin+e*o.spinV,i.tx=o.tx+Math.sin(e*.8+o.ph)*.25,i.ty=o.ty+Math.cos(e*.6+o.ph)*.25,i.alpha=1,i.blur=0,i.stretch=0}const Xi=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
// integer hash for lattice noise: a float hash can evaluate a corner (i + 1) a hair differently from the
// neighbouring cell's floor(p) on D3D, which tears the noise along every cell edge. Integer maths is exact.
float hi21(ivec2 c){ uvec2 q = uvec2(c)*uvec2(1597334673u, 3812015801u); uint n = (q.x ^ q.y)*1597334673u; return float(n >> 8)*(1.0/16777215.0); }
float vnoise(vec2 p){ vec2 fl = floor(p); ivec2 i = ivec2(fl); vec2 f = p - fl; vec2 u = f*f*f*(f*(f*6.0 - 15.0) + 10.0);
  return mix(mix(hi21(i), hi21(i + ivec2(1, 0)), u.x), mix(hi21(i + ivec2(0, 1)), hi21(i + ivec2(1, 1)), u.x), u.y); }
float fbm3(vec2 p){ float s = 0.5*vnoise(p); p = p*2.03 + 7.1; s += 0.25*vnoise(p); p = p*2.03 + 7.1; s += 0.125*vnoise(p); return s/0.875; }
`,oS=`
${Xi}
float leadField(vec2 uv, float a, float t, vec2 o){
  vec2 d = (uv - o)*vec2(a, 1.0);
  float far = length(max(abs(vec2(0.0, 0.0) - o), abs(vec2(1.0, 1.0) - o))*vec2(a, 1.0));
  float ang = atan(d.y, d.x);
  float lobes = 0.07*sin(ang*3.0 + 1.1) + 0.05*sin(ang*5.0 - 0.7 + t*0.3) + 0.025*sin(ang*11.0 + t*0.9);
  return length(d)/far*(1.0 - lobes) - 0.05*(fbm3(d*3.0 + vec2(t*0.2, 0.0)) - 0.5);
}
float dripProfile(float x, float t){
  // narrow drip columns with rounded ends, at fixed places across the width
  float s = 0.0;
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    float xc = fract(0.11 + fi*0.157 + 0.03*sin(fi*7.3));
    float w = 0.012 + 0.016*fract(fi*0.618);
    float len = 0.08 + 0.17*fract(fi*0.371 + 0.2);
    float q = (x - xc)/w;
    s = max(s, len*sqrt(max(0.0, 1.0 - q*q)));
  }
  return s;
}
float revealField(vec2 uv, float a, float t){
  float x = uv.x;
  return (1.0 - uv.y) + dripProfile(x, t) + 0.035*(fbm3(vec2(x*a*4.0, t*0.05)) - 0.5);
}
`,l3=`
uniform sampler2D uDepth;
uniform vec2 uSize;
uniform float uAmp;
uniform vec4 uSeam;      // side (−1 keep left, +1 keep right, 0 off), seam u, amplitude, -
uniform float uTime;
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vXY;
varying float vSeamD;
${Xi}
float seamU(float v){ return uSeam.y + uSeam.z*(0.55*sin(v*17.0 + 1.3) + 0.3*sin(v*41.0 + 0.4) + 0.4*(vnoise(vec2(v*23.0, 3.1)) - 0.5)); }
void main(){
  vec2 q = uv;
  float d = texture2D(uDepth, q).r;
  vec2 e = vec2(1.0/256.0, 1.0/256.0);
  float dl = texture2D(uDepth, q - vec2(e.x, 0.0)).r, dr = texture2D(uDepth, q + vec2(e.x, 0.0)).r;
  float db = texture2D(uDepth, q - vec2(0.0, e.y)).r, dt = texture2D(uDepth, q + vec2(0.0, e.y)).r;
  float sd = 1.0;
  if (abs(uSeam.x) > 0.5) {
    // distance from the seam, in u, positive on the kept side; the torn face pinches toward the back
    sd = (q.x - seamU(q.y))*uSeam.x;
    float pinch = smoothstep(0.0, 0.06, sd);
    d *= mix(0.35, 1.0, pinch);
  }
  vSeamD = sd;
  vec3 p = vec3((q - 0.5)*uSize, (d - 0.5)*uAmp);
  float dzdx = (dr - dl)*uAmp/(2.0*e.x*uSize.x);
  float dzdy = (dt - db)*uAmp/(2.0*e.y*uSize.y);
  vNormal = normalize(normalMatrix*normalize(vec3(-dzdx, -dzdy, 1.0)));
  vec4 mv = modelViewMatrix*vec4(p, 1.0);
  vView = mv.xyz;
  vUv = q;
  vXY = (q - 0.5)*uSize;
  gl_Position = projectionMatrix*mv;
}
`,u3=`
uniform sampler2D uMap;
uniform float uTime;
uniform float uBlur;
uniform float uOpacity;
uniform vec3 uLight;
uniform vec3 uKey;
uniform vec3 uRim;
uniform float uRimStr;
uniform float uRelight;
uniform float uPx;
uniform float uSweep;
uniform float uDust;
uniform vec4 uSeam;
uniform vec3 uCrumb;
uniform float uGrade;     // 0 = photo, >0 = warm bake grade (oven / proof)
varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vXY;
varying float vSeamD;
${Xi}
void main(){
  vec4 c = texture2D(uMap, vUv, uBlur);
  float a = c.a*uOpacity;
  vec3 alb = c.rgb;
  if (abs(uSeam.x) > 0.5) {
    float aa = fwidth(vSeamD)*1.2 + 1e-4;
    a *= smoothstep(-aa, aa, vSeamD);
    // the torn face: crumb colour, open cells, a darker lip where the crust broke
    float face = 1.0 - smoothstep(0.0, 0.05, vSeamD);
    float cells = smoothstep(0.35, 0.75, vnoise(vUv*vec2(60.0, 40.0)))*0.5 + 0.5;
    vec3 crumb = uCrumb*mix(0.72, 1.06, cells);
    alb = mix(alb, crumb, face*0.85);
    alb *= 1.0 - 0.25*smoothstep(0.05, 0.075, vSeamD)*(1.0 - smoothstep(0.075, 0.1, vSeamD));
  }
  // hide rubber sheets: where the photo is visibly smeared on screen (steep depth at the silhouette)
  vec2 jx = dFdx(vXY), jy = dFdy(vXY);
  float ja = dot(jx, jx), jb = dot(jx, jy), jd = dot(jy, jy);
  float disc = sqrt(max((ja - jd)*(ja - jd) + 4.0*jb*jb, 0.0));
  float smin = sqrt(max((ja + jd - disc)*0.5, 1e-14));
  float stretch = (-vView.z*uPx)/smin;
  a *= 1.0 - smoothstep(2.6, 4.8, stretch);
  if (a < 0.02) discard;

  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 L = normalize(uLight);
  vec3 V = normalize(-vView);
  float ndl = dot(n, L);
  float relight = mix(1.0, 0.78 + 0.36*max(ndl, 0.0), uRelight);
  vec3 col = alb*relight*uKey;
  float lum = dot(alb, vec3(0.299, 0.587, 0.114));
  if (uGrade > 0.0) {
    // pale dough → amber crust, darkest where it was palest; the photo's own shading stays
    vec3 crust = mix(vec3(0.42, 0.2, 0.05), vec3(0.95, 0.62, 0.22), smoothstep(0.25, 0.95, lum));
    col = mix(col, crust*relight*uKey*(0.6 + 0.6*lum), uGrade);
  }
  float fres = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 2.4);
  col += uRim*fres*uRimStr*(0.35 + 0.65*lum);
  vec3 H = normalize(L + V);
  float gloss = pow(max(dot(n, H), 0.0), 48.0);
  col += uKey*gloss*0.1*(0.4 + lum);
  // glint sweeping across the glaze
  float gx = vUv.x - uSweep + (vUv.y - 0.5)*0.3;
  float glint = exp(-gx*gx*700.0) + 0.4*exp(-(gx - 0.05)*(gx - 0.05)*3000.0);
  col += uRim*glint*0.22*(0.3 + 0.7*lum)*smoothstep(0.0, 0.4, n.z);
  // icing sugar: settles on the faces that point up
  if (uDust > 0.0) {
    float up = smoothstep(0.05, 0.6, n.y + 0.25*n.z);
    float speck = smoothstep(0.55, 0.9, vnoise(vUv*vec2(420.0, 300.0)))*0.8 + smoothstep(0.4, 0.8, vnoise(vUv*vec2(90.0, 70.0)))*0.5;
    col = mix(col, vec3(0.98, 0.97, 0.95), clamp(up*speck*uDust, 0.0, 0.92));
  }
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`,gy=new Map;function c3(o,e){const i=`${o}x${e}`;let s=gy.get(i);return s||gy.set(i,s=new Yn(1,1,o,e)),s}const bf={blending:Dy,blendSrc:pf,blendDst:Ql,blendSrcAlpha:Ny,blendDstAlpha:Ql},lS=new et(-.42,.55,.72).normalize();class na{constructor(e,i=.32,s){F(this,"mesh");F(this,"material");F(this,"uniforms");F(this,"aspect");F(this,"height",1);F(this,"width",1);F(this,"amp",1);F(this,"ampScale");this.aspect=e.info.aspect,this.ampScale=i;const l=s??c3(this.aspect>=1?200:Math.round(200*this.aspect),this.aspect>=1?Math.round(200/this.aspect):200);this.uniforms={uMap:{value:e.map},uDepth:{value:e.depth},uSize:{value:new ue(1,1)},uAmp:{value:1},uTime:{value:0},uBlur:{value:0},uOpacity:{value:1},uLight:{value:lS.clone()},uKey:{value:new fe(1,1,1)},uRim:{value:new fe(1,1,1)},uRimStr:{value:.3},uRelight:{value:1},uPx:{value:.001},uSweep:{value:-1},uDust:{value:0},uSeam:{value:new ke(0,.5,.02,0)},uCrumb:{value:new fe("#f2dfae")},uGrade:{value:0}},this.material=new ln({uniforms:this.uniforms,vertexShader:l3,fragmentShader:u3,alphaToCoverage:!0,side:oi,...bf}),this.mesh=new De(l,this.material),this.mesh.frustumCulled=!1}setHeight(e){this.height=e,this.width=e*this.aspect,this.amp=e*this.ampScale,this.uniforms.uSize.value.set(this.width,this.height),this.uniforms.uAmp.value=this.amp}set opacity(e){this.uniforms.uOpacity.value=e,this.mesh.visible=e>.004}seam(e,i=.5,s=.018){this.uniforms.uSeam.value.set(e,i,s,0)}}const f3=`
uniform sampler2D uMap;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uBlur;
uniform float uSpread;
varying vec2 vUv;
void main(){
  vec2 uv = (vUv - 0.5)*uSpread + 0.5;
  float a = 0.0;
  a += texture2D(uMap, uv + vec2(0.00000, 0.00000), uBlur).a;
  a += texture2D(uMap, uv + vec2(-0.00860, 0.00789), uBlur).a;
  a += texture2D(uMap, uv + vec2(0.00141, -0.01644), uBlur).a;
  a += texture2D(uMap, uv + vec2(0.01234, 0.01600), uBlur).a;
  a += texture2D(uMap, uv + vec2(-0.02299, -0.00398), uBlur).a;
  a += texture2D(uMap, uv + vec2(0.02194, -0.01411), uBlur).a;
  a += texture2D(uMap, uv + vec2(-0.00726, 0.02764), uBlur).a;
  a += texture2D(uMap, uv + vec2(-0.01441, -0.02730), uBlur).a;
  a += texture2D(uMap, uv + vec2(0.03108, 0.01108), uBlur).a;
  a /= 9.0;
  // deep mips average a whisper of alpha over the whole quad: floor it and fade the quad's own edges
  a = max(a - 0.025, 0.0)/0.975;
  vec2 e = min(vUv, 1.0 - vUv);
  a *= smoothstep(0.0, 0.1, min(e.x, e.y));
  gl_FragColor = vec4(uColor, a*uOpacity);
}
`,h3=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }
`;class km{constructor(e){F(this,"mesh");F(this,"uniforms");this.uniforms={uMap:{value:e},uColor:{value:new fe("#000")},uOpacity:{value:.25},uBlur:{value:4.5},uSpread:{value:1.18}};const i=new ln({uniforms:this.uniforms,vertexShader:h3,fragmentShader:f3,transparent:!0,depthWrite:!1,depthTest:!0});this.mesh=new De(new Yn(1,1),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-5}fit(e){const i=this.uniforms.uSpread.value;this.mesh.scale.set(e.width*i,e.height*i,1)}}const d3=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,p3=`
uniform vec2 uRes;
uniform float uTime;
uniform vec3 uC0;
uniform vec3 uC1;
uniform vec3 uRim;
uniform float uDark;
uniform vec4 uPastry;     // centre x, centre y, half width, half height (uv)
uniform vec2 uMouse;
uniform sampler2D uWord;
uniform float uWordOn;
uniform vec4 uWordRect;   // x0, y0, w, h (uv)
uniform vec4 uWordCol;
uniform float uLetters[12];
uniform float uLetterN;
uniform float uWordIn;
uniform float uCapTop;    // cap top, as v in the word texture
uniform float uCapH;      // cap height, in v
uniform float uMask;
uniform float uReveal;
uniform float uMotes;
uniform vec3 uMoteCol;
uniform float uShadow;
varying vec2 vUv;
${oS}

float eob(float x){ float s = 1.7; x -= 1.0; return 1.0 + (s + 1.0)*x*x*x + s*x*x; }

// a layer of drifting particles on a grid: vel (uv/s), size (cells), elongation, density, softness
float moteLayer(vec2 p, vec2 vel, float scale, float size, float elong, float dens, float soft, float t, float seed){
  vec2 g = p*scale - vel*t*scale;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float h = hi21(ivec2(id) + ivec2(int(seed*97.0), 13));
  if (h > dens) return 0.0;
  vec2 o = vec2(hi21(ivec2(id) + 7), hi21(ivec2(id) + 19)) - 0.5;
  o += 0.12*vec2(sin(t*0.7 + h*40.0), cos(t*0.5 + h*30.0));
  vec2 q = f - o*0.6;
  float ang = h*6.283 + t*(h - 0.5)*1.5;
  q = mat2(cos(ang), -sin(ang), sin(ang), cos(ang))*q;
  q.x /= elong;
  float r = size*(0.55 + 0.9*hi21(ivec2(id) + 31));
  // keep the whole mote (and its soft edge) inside its own cell, or the cell walls cut it square
  r = min(r, (0.47 - length(o*0.6))/max(elong, 1.0));
  if (r <= 0.005) return 0.0;
  float tw = 0.65 + 0.35*sin(t*(1.0 + 2.0*h) + h*50.0);
  // (written with edge0 < edge1: smoothstep with reversed edges is undefined and differs between drivers)
  return (1.0 - smoothstep(r*soft, r, length(q)))*tw;
}

void main(){
  vec2 uv = vUv;
  float a = uRes.x/uRes.y;
  vec2 p = vec2(uv.x*a, uv.y);
  float t = uTime;

  float cover = 1.0;
  if (uMask > 0.5) {
    float aa = 2.0/uRes.y;
    cover = smoothstep(-aa, aa, uReveal - revealField(uv, a, t));
    if (cover < 0.004) discard;
  }

  // ---- gradient + faint laminated bands ----
  vec3 col = mix(uC1, uC0, smoothstep(-0.2, 1.0, uv.y + 0.1*(uv.x - 0.5)));
  float wave = uv.y*46.0 + 0.6*sin(uv.x*a*3.0 + uv.y*4.0) + 0.9*fbm3(vec2(uv.x*a*1.6, uv.y*3.0));
  float band = smoothstep(0.35, 0.5, abs(fract(wave) - 0.5));
  col *= 1.0 - 0.025*band*smoothstep(0.75, 0.0, uv.y);

  // ---- key light pool behind the pastry ----
  vec2 pc = vec2(uPastry.x*a, uPastry.y);
  vec2 gd = (p - pc)/vec2(uPastry.z*a*2.4, uPastry.w*3.4);
  col += mix(vec3(1.0), uRim, 0.4)*exp(-dot(gd, gd)*1.3)*mix(0.16, 0.09, uDark);
  col = mix(col, col*mix(0.86, 0.7, uDark), smoothstep(0.55, 1.35, length((uv - vec2(0.5, 0.52))*vec2(a, 1.0))));

  // ---- giant word: letters fold down one by one, hinged at the cap top ----
  if (uWordOn > 0.5) {
    vec2 m = uMouse*vec2(-0.006, -0.004);
    vec2 wq = (uv + m - uWordRect.xy)/uWordRect.zw;
    if (wq.x > 0.0 && wq.x < 1.0) {
      float idx = 0.0;
      for (int i = 1; i < 12; i++) { if (wq.x > uLetters[i]) idx += 1.0; }
      float s = 0.085;
      float lp = clamp(uWordIn*(1.0 + s*(uLetterN - 1.0)) - s*idx, 0.0, 1.0);
      float ang = (1.0 - eob(lp))*1.5707;
      float cs = cos(ang);
      float below = uCapTop - wq.y;
      float tv = uCapTop - below/max(cs, 1e-3);
      // tv leaves the texture below a lifted flap: clamp-to-edge would smear the bottom row (the Q's tail) down the page
      if (below > -0.02 && cs > 0.03 && tv > 0.002 && tv < 0.998) {
        vec2 tq = vec2(wq.x, tv);
        float vis = smoothstep(0.0, 0.12, lp);
        // the flap's shadow on the page, longest while it is still lifted
        float lift = texture2D(uWord, vec2(wq.x, uCapTop - (below - 0.015)/max(cs, 0.2)) + vec2(-0.002, 0.0), 3.5).a;
        col = mix(col, col*mix(0.84, 0.62, uDark), lift*0.45*vis*uWordCol.a*(0.4 + 0.6*cs));
        float gl = texture2D(uWord, tq).a;
        vec3 wc = uWordCol.rgb*(0.86 + 0.18*(tq.y - uCapTop + uCapH)/uCapH);
        wc *= mix(0.6, 1.0, cs);
        col = mix(col, wc, gl*uWordCol.a*vis);
      }
    }
  }

  // ---- contact shadow under the pastry ----
  vec2 bc = vec2(uPastry.x*a, uPastry.y - uPastry.w*0.92);
  vec2 e = (p - bc)/vec2(uPastry.z*a*1.05, uPastry.w*0.16);
  col *= 1.0 - mix(0.22, 0.4, uDark)*exp(-dot(e, e)*1.2)*uShadow;

  // ---- ambient particles ----
  float k0 = 0.0, k1 = 0.0;
  if (uMotes < 0.5) {            // butter motes: warm bokeh rising
    k0 = moteLayer(p, vec2(0.004, -0.018), 9.0, 0.09, 1.0, 0.25, 0.2, t, 1.0);
    k1 = moteLayer(p, vec2(-0.003, -0.01), 18.0, 0.07, 1.0, 0.3, 0.4, t, 2.0)*0.7;
  } else if (uMotes < 1.5) {     // pistachio dust: fine, drifting sideways
    k0 = moteLayer(p, vec2(0.012, 0.004), 26.0, 0.07, 1.0, 0.35, 0.3, t, 3.0);
    k1 = moteLayer(p, vec2(0.006, 0.002), 44.0, 0.06, 1.0, 0.4, 0.5, t, 4.0)*0.6;
  } else if (uMotes < 2.5) {     // cocoa haze: slow soft blobs and warm specks
    k0 = moteLayer(p, vec2(0.003, -0.004), 5.0, 0.3, 1.4, 0.35, 0.0, t, 5.0)*0.35;
    k1 = moteLayer(p, vec2(0.002, -0.012), 30.0, 0.06, 1.0, 0.25, 0.4, t, 6.0);
  } else if (uMotes < 3.5) {     // raspberry seeds: tiny teardrops sinking
    k0 = moteLayer(p, vec2(0.002, 0.02), 22.0, 0.05, 1.8, 0.3, 0.5, t, 7.0);
    k1 = moteLayer(p, vec2(-0.002, 0.012), 36.0, 0.05, 1.6, 0.3, 0.6, t, 8.0)*0.6;
  } else if (uMotes < 4.5) {     // coconut flecks: thin slivers tumbling down
    k0 = moteLayer(p, vec2(0.006, 0.03), 14.0, 0.06, 3.5, 0.3, 0.5, t, 9.0);
    k1 = moteLayer(p, vec2(0.004, 0.018), 24.0, 0.05, 3.0, 0.3, 0.6, t, 10.0)*0.6;
  } else {                       // icing-sugar snow: soft flakes falling
    k0 = moteLayer(p, vec2(0.01*sin(t*0.3), 0.045), 11.0, 0.08, 1.0, 0.4, 0.1, t, 11.0);
    k1 = moteLayer(p, vec2(0.005, 0.025), 22.0, 0.06, 1.0, 0.45, 0.3, t, 12.0)*0.7;
  }
  float motes = clamp(k0 + k1, 0.0, 1.0);
  col = mix(col, uMoteCol, motes*0.55);

  col += (h21(uv*uRes + fract(t*7.0)*100.0) - 0.5)*0.024;
  gl_FragColor = vec4(col, cover);
  #include <colorspace_fragment>
}
`;class _y{constructor(e){F(this,"mesh");F(this,"uniforms");this.uniforms={uRes:{value:new ue(1,1)},uTime:{value:0},uC0:{value:new fe},uC1:{value:new fe},uRim:{value:new fe},uDark:{value:0},uPastry:{value:new ke(.5,.45,.2,.12)},uMouse:{value:new ue},uWord:{value:e},uWordOn:{value:0},uWordRect:{value:new ke(0,.4,1,.2)},uWordCol:{value:new ke(0,0,0,1)},uLetters:{value:new Array(12).fill(2)},uLetterN:{value:1},uWordIn:{value:1},uCapTop:{value:.86},uCapH:{value:.72},uMask:{value:0},uReveal:{value:0},uMotes:{value:0},uMoteCol:{value:new fe("#fff")},uShadow:{value:1}};const i=new ln({uniforms:this.uniforms,vertexShader:d3,fragmentShader:p3,depthTest:!1,depthWrite:!1,alphaToCoverage:!0,...bf});this.mesh=new De(new Yn(2,2),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100}dress(e,i,s,l,u,h){this.uniforms.uC0.value.set(e),this.uniforms.uC1.value.set(i),this.uniforms.uRim.value.set(s),this.uniforms.uMoteCol.value.set(h),this.uniforms.uDark.value=l?1:0,this.uniforms.uMotes.value=u}setWord(e,i,s=1){this.uniforms.uWordOn.value=1,this.uniforms.uWord.value=e.tex;const l=this.uniforms.uLetters.value;for(let h=0;h<12;h++)l[h]=h<e.letters.length?e.letters[h]:2;this.uniforms.uLetterN.value=e.letters.length-1,this.uniforms.uCapTop.value=.5+e.capF/2,this.uniforms.uCapH.value=e.capF;const u=new fe(i);this.uniforms.uWordCol.value.set(u.r,u.g,u.b,s)}}const uS=(o,e)=>`800 condensed ${o}px ${e}`;function m3(o,e){const l=document.createElement("canvas");l.width=2560,l.height=720;const u=l.getContext("2d"),h=E=>{u.font=uS(E,e);try{u.fontStretch="condensed",u.letterSpacing=`${(-.01*E).toFixed(1)}px`}catch{}};h(400);const d=u.measureText(o),m=u.measureText("H").actualBoundingBoxAscent||290,p=Math.min(400*2560*.96/d.width,400*720*.6/m);h(p);const g=u.measureText(o).width,v=u.measureText("H").actualBoundingBoxAscent||m*(p/400),_=(2560-g)/2;u.fillStyle="#fff",u.textBaseline="alphabetic",u.textAlign="left",u.fillText(o,_,720/2+v/2);const x=[0];for(let E=1;E<o.length;E++)x.push((_+u.measureText(o.slice(0,E)).width)/2560);x.push(1);const b=new Jy(l);return b.colorSpace=Xn,b.generateMipmaps=!0,b.minFilter=_a,b.anisotropy=4,{tex:b,letters:x,ratio:g/v,inkF:g/2560,capF:v/720,texAspect:2560/720}}const v3=`
attribute vec4 iPosSize;   // xyz, size
attribute vec4 iRot;       // spin, tiltX, tiltY, layer
attribute vec4 iMisc;      // alpha, blurExtra, roundness, stretch
uniform float uFocus;
uniform float uBlurScale;
varying vec2 vUv;
varying float vLayer;
varying float vBlur;
varying float vAlpha;
varying float vRound;
varying vec3 vNormal;
varying vec3 vT;
varying vec3 vB;
varying vec3 vView;
mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
void main(){
  mat3 R = rz(iRot.x)*rx(iRot.y)*ry(iRot.z);
  vec2 q = position.xy;
  q.y *= 1.0 + iMisc.w;           // motion stretch along the card's up axis
  vec3 lp = R*vec3(q*iPosSize.w, 0.0);
  vec4 wp = modelMatrix*vec4(iPosSize.xyz + lp, 1.0);
  vec4 mv = viewMatrix*wp;
  gl_Position = projectionMatrix*mv;
  mat3 nm = mat3(viewMatrix)*mat3(modelMatrix);
  vNormal = normalize(nm*(R*vec3(0.0, 0.0, 1.0)));
  vT = normalize(nm*(R*vec3(1.0, 0.0, 0.0)));
  vB = normalize(nm*(R*vec3(0.0, 1.0, 0.0)));
  vView = mv.xyz;
  vUv = position.xy + 0.5;
  vLayer = iRot.w;
  vRound = iMisc.z;
  float dist = -mv.z;
  float coc = abs(1.0/max(dist, 0.2) - 1.0/uFocus);
  vBlur = clamp(log2(1.0 + coc*uBlurScale), 0.0, 5.0) + iMisc.y;
  vAlpha = iMisc.x*smoothstep(0.5, 1.6, dist);
}
`,g3=`
precision highp sampler2DArray;
uniform sampler2DArray uAtlas;
uniform vec3 uLight;
uniform vec3 uKey;
uniform vec3 uRim;
uniform float uRimStr;
varying vec2 vUv;
varying float vLayer;
varying float vBlur;
varying float vAlpha;
varying float vRound;
varying vec3 vNormal;
varying vec3 vT;
varying vec3 vB;
varying vec3 vView;
void main(){
  // total LOD = footprint + blur, capped: past ~16 px a 256 px cell averages into a tinted square
  float lod0 = log2(max(max(length(dFdx(vUv*256.0)), length(dFdy(vUv*256.0))), 1e-4));
  float lod = min(max(lod0, 0.0) + vBlur, 4.5);
  vec4 c = textureLod(uAtlas, vec3(vUv.x, 1.0 - vUv.y, vLayer), lod);
  vec2 q = (vUv - 0.5)*2.0;
  float a = c.a*vAlpha*(1.0 - smoothstep(0.72, 1.0, length(q))*smoothstep(2.0, 4.0, lod));
  if (a < 0.008) discard;
  vec3 n0 = gl_FrontFacing ? vNormal : -vNormal;
  vec3 n = normalize(n0 + (vT*q.x + vB*q.y)*vRound*1.1);
  vec3 L = normalize(uLight);
  vec3 V = normalize(-vView);
  float ndl = dot(n, L);
  vec3 alb = c.rgb;
  vec3 col = alb*uKey*mix(1.0, 0.74 + 0.42*max(ndl, 0.0), 0.75);
  float fres = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 2.0);
  float lum = dot(alb, vec3(0.299, 0.587, 0.114));
  col += uRim*fres*uRimStr*(0.3 + 0.7*lum)*vRound;
  col += uKey*pow(max(dot(n, normalize(L + V)), 0.0), 40.0)*0.08*vRound*max(0.0, 1.0 - vBlur*0.3);
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`;class Xm{constructor(e,i){F(this,"mesh");F(this,"uniforms");F(this,"max");F(this,"layer");F(this,"round");F(this,"poses");F(this,"aPos");F(this,"aRot");F(this,"aMisc");F(this,"zs");F(this,"live",[]);F(this,"v",new et);this.max=i;const s=new Yn(1,1,1,1),l=new dT;l.index=s.index,l.setAttribute("position",s.getAttribute("position")),l.setAttribute("uv",s.getAttribute("uv")),this.aPos=new No(new Float32Array(i*4),4).setUsage(jl),this.aRot=new No(new Float32Array(i*4),4).setUsage(jl),this.aMisc=new No(new Float32Array(i*4),4).setUsage(jl),l.setAttribute("iPosSize",this.aPos),l.setAttribute("iRot",this.aRot),l.setAttribute("iMisc",this.aMisc),l.instanceCount=0,this.uniforms={uAtlas:{value:e},uFocus:{value:12},uBlurScale:{value:70},uLight:{value:lS.clone()},uKey:{value:new fe(1,1,1)},uRim:{value:new fe(1,1,1)},uRimStr:{value:.3}};const u=new ln({uniforms:this.uniforms,vertexShader:v3,fragmentShader:g3,transparent:!0,depthWrite:!1,side:oi});this.mesh=new De(l,u),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.layer=new Float32Array(i),this.round=new Float32Array(i).fill(.5),this.poses=Array.from({length:i},()=>({x:0,y:0,z:0,size:0,spin:0,tx:0,ty:0,alpha:0,blur:0,stretch:0})),this.zs=new Float32Array(i)}assign(e,i,s){this.layer[e]=i,this.round[e]=s}commit(e,i){const s=Math.min(e,this.max);this.mesh.updateMatrixWorld();const l=i.matrixWorldInverse,u=this.live;u.length=0;for(let p=0;p<s;p++){const g=this.poses[p];g.alpha<=.004||g.size<=0||(this.v.set(g.x,g.y,g.z).applyMatrix4(this.mesh.matrixWorld).applyMatrix4(l),this.zs[p]=this.v.z,u.push(p))}u.sort((p,g)=>this.zs[p]-this.zs[g]);const h=this.aPos.array,d=this.aRot.array,m=this.aMisc.array;for(let p=0;p<u.length;p++){const g=u[p],v=this.poses[g];h[p*4]=v.x,h[p*4+1]=v.y,h[p*4+2]=v.z,h[p*4+3]=v.size,d[p*4]=v.spin,d[p*4+1]=v.tx,d[p*4+2]=v.ty,d[p*4+3]=this.layer[g],m[p*4]=v.alpha,m[p*4+1]=v.blur,m[p*4+2]=this.round[g],m[p*4+3]=v.stretch}this.mesh.geometry.instanceCount=u.length,this.mesh.visible=u.length>0,this.aPos.needsUpdate=this.aRot.needsUpdate=this.aMisc.needsUpdate=!0,this.aPos.clearUpdateRanges(),this.aRot.clearUpdateRanges(),this.aMisc.clearUpdateRanges(),this.aPos.addUpdateRange(0,Math.max(4,u.length*4)),this.aRot.addUpdateRange(0,Math.max(4,u.length*4)),this.aMisc.addUpdateRange(0,Math.max(4,u.length*4))}}class qm{constructor(e,i=160){F(this,"bits");F(this,"f",[]);F(this,"n",0);F(this,"r",au(7));F(this,"gravity",9);this.bits=new Xm(e,i),this.bits.mesh.renderOrder=8;for(let s=0;s<i;s++)this.f.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,spinV:0,tx:0,ty:0,txV:0,tyV:0,size:0,age:1,life:0,floor:-1/0})}get active(){return this.n}spawn(e,i,s,l,u={}){const h=this.r,d=u.speed??3,m=u.up??1.5,p=u.bias??0,g=u.size??.3,v=u.life??1.6,_=u.crumbs??.4,[x,b,E]=u.jitter??[.1,.1,.1],[M,S]=u.dir??[0,1];for(let N=0;N<e;N++){if(this.n>=this.bits.max){let w=0;for(let I=1;I<this.n;I++)this.f[I].age/this.f[I].life>this.f[w].age/this.f[w].life&&(w=I);this.f[w]=this.f[this.n-1],this.n--}const U=this.n++,T=this.f[U],z=h()*Math.PI*2,O=d*(.35+h()*.85);let L=Math.cos(z),P=Math.sin(z);L=L*(1-p)+M*p,P=P*(1-p)+S*p,T.x=i+(h()*2-1)*x,T.y=s+(h()*2-1)*b,T.z=l+(h()*2-1)*E,T.vx=L*O,T.vy=P*O+m*(.5+h()),T.vz=(h()*2-1)*O*.7,T.spin=h()*6.28,T.spinV=(h()*2-1)*9,T.tx=h()*6.28,T.ty=h()*6.28,T.txV=(h()*2-1)*7,T.tyV=(h()*2-1)*7;const C=h()<_;T.size=g*(C?.45+h()*.4:.6+h()*.7),T.age=0,T.life=v*(.7+h()*.6),T.floor=u.floor??-1/0,this.bits.assign(U,(C?t3:$R)+Math.floor(h()*12),C?.55:.25)}}clear(){this.n=0}update(e,i){const s=this.gravity;for(let l=0;l<this.n;l++){const u=this.f[l];if(u.age+=e,u.age>=u.life){const p=this.n-1;this.f[l]=this.f[p],this.f[p]=u,this.bits.layer[l]=this.bits.layer[p],this.bits.round[l]=this.bits.round[p],this.n--,l--;continue}const h=Math.exp(-e*1.6);u.vx*=h,u.vz*=h,u.vy=u.vy*Math.exp(-e*.6)-s*e,u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.y<u.floor&&(u.y=u.floor,u.vy=Math.abs(u.vy)*.2,u.vx*=.5,u.vz*=.5,u.spinV*=.6,u.txV*=.4,u.tyV*=.4),u.spin+=u.spinV*e,u.tx+=u.txV*e,u.ty+=u.tyV*e;const d=this.bits.poses[l];d.x=u.x,d.y=u.y,d.z=u.z,d.size=u.size,d.spin=u.spin,d.tx=u.tx,d.ty=u.ty;const m=u.age/u.life;d.alpha=Math.min(1,u.age*20)*(1-Math.max(0,(m-.75)/.25)),d.blur=0,d.stretch=Math.min(.5,Math.abs(u.vy)*.02)}this.bits.commit(this.n,i)}}const To=3,bm=2,wo=2.3,Ro=1.55,Dn=.07,Vl=.62,xy=.42,$n=To*wo,kn=bm*Ro,_3=new et(-.4,.9,.45).normalize(),x3=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vO;
varying vec2 vUv;
void main(){
  vec4 w = modelMatrix*vec4(position, 1.0);
  vW = w.xyz; vO = position; vUv = uv;
  vN = normalize(mat3(modelMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*w;
}
`,y3=`
uniform vec3 uKeyDir;
uniform vec3 uTint;
uniform float uKind;       // 0 card, 1 floor (compartment AO), 2 lid top (printed), 3 counter, 4 wax
uniform sampler2D uPrint;
uniform vec4 uShadow;      // counter: box centre x, z, half w, half d
uniform float uLidShadow;
uniform float uSeal;
uniform vec4 uVp;          // counter: this stage's viewport in drawing-buffer px (x, y from the bottom, w, h)
uniform vec3 uPaper;       // counter: the page colour around the stage
${Xi}
varying vec3 vN;
varying vec3 vW;
varying vec3 vO;
varying vec2 vUv;
float sdBox(vec2 p, vec2 b){ vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
void main(){
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 L = normalize(uKeyDir);
  vec3 V = normalize(cameraPosition - vW);
  vec3 alb = uTint;
  float gloss = 16.0, spec = 0.03;
  float edge = 0.0;
  // paperboard: fibres and a faint mottling
  float fib = fbm3(vW.xz*vec2(40.0, 3.0) + vW.y*7.0)*0.5 + fbm3(vW.zy*vec2(30.0, 4.0))*0.5;
  alb *= 0.95 + 0.06*fib;
  if (uKind > 0.5 && uKind < 1.5) {
    // floor of the box: darker in each compartment's corners and along its walls
    vec2 q = vec2(vW.x, vW.z);
    vec2 cell = vec2(${wo.toFixed(3)}, ${Ro.toFixed(3)});
    vec2 f = mod(q + vec2(${($n/2).toFixed(3)}, ${(kn/2).toFixed(3)}), cell) - cell*0.5;
    float d = -sdBox(f, cell*0.5);
    alb *= 0.72 + 0.28*smoothstep(0.0, 0.35, d);
  } else if (uKind > 1.5 && uKind < 2.5) {
    vec4 pr = texture2D(uPrint, vUv);
    alb = mix(alb, pr.rgb, pr.a);
  } else if (uKind > 2.5 && uKind < 3.5) {
    // the counter: warm paper with a linen weave, the box's soft shadow
    vec2 q = vW.xz;
    float weave = 0.5 + 0.25*sin(q.x*120.0) + 0.25*sin(q.y*120.0);
    alb *= 0.97 + 0.03*weave + 0.04*(fbm3(q*0.8) - 0.5);
    vec2 sd = max(abs(q - uShadow.xy - vec2(0.25, 0.35)) - uShadow.zw, 0.0);
    float sh = exp(-dot(sd, sd)*1.5);
    alb *= 1.0 - 0.32*sh;
    alb *= 1.0 - 0.15*smoothstep(4.0, 14.0, length(q));
    // melt into the page at the stage's edges (widest toward the receipt column), so there is no seam
    vec2 sp = (gl_FragCoord.xy - uVp.xy)/max(uVp.zw, vec2(1.0));
    float ex = min(smoothstep(0.0, 0.06, sp.x), smoothstep(0.0, 0.22, 1.0 - sp.x));
    float ey = min(smoothstep(0.0, 0.08, sp.y), smoothstep(0.0, 0.08, 1.0 - sp.y));
    edge = 1.0 - ex*ey;
  } else if (uKind > 3.5) {
    // wax: deep red, an embossed three-fold mark, a soft irregular rim
    vec2 q = vO.xz/0.5;
    float r = length(q);
    float bars = 1e9;
    for (int i = 0; i < 3; i++) {
      float fi = float(i);
      bars = min(bars, sdBox(q - vec2((fi - 1.0)*0.12, (fi - 1.0)*0.2), vec2(0.38, 0.07)) - 0.03);
    }
    float emb = smoothstep(0.02, -0.02, bars);
    float rim = smoothstep(0.72, 0.95, r);
    vec3 h = vec3(-dFdx(emb + rim*0.6), 1.0, -dFdy(emb + rim*0.6));
    n = normalize(mix(n, normalize(vec3(h.x*30.0, 1.0, h.z*30.0)), 0.6));
    alb = mix(vec3(0.42, 0.04, 0.06), vec3(0.62, 0.09, 0.1), emb*0.6 + fib*0.2);
    gloss = 80.0; spec = 0.5;
  }
  float ndl = dot(n, L);
  // warm bounce light off the paperboard: faces turned from the key stay warm card, never grey
  vec3 col = alb*(vec3(1.0, 0.96, 0.9)*max(0.0, (ndl + 0.3)/1.3)*0.88 + vec3(0.78, 0.72, 0.66)*(0.42 + 0.14*n.y));
  col += vec3(1.0)*pow(max(dot(n, normalize(L + V)), 0.0), gloss)*spec;
  col *= 1.0 - uLidShadow;
  col = mix(col, uPaper, edge);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`;class S3{constructor(e){F(this,"camera",new di(30,1,.1,200));F(this,"scene",new Vi);F(this,"dpr",1);F(this,"lid",new pn);F(this,"seal");F(this,"pieces",new Array(Sf).fill(null));F(this,"leaving",[]);F(this,"assets");F(this,"burst");F(this,"ray",new mT);F(this,"plane",new Ya(new et(0,1,0),-2.2));F(this,"v",new et);F(this,"view",{x:0,y:0,w:1,h:1});F(this,"sealT",-1);F(this,"time",0);F(this,"mats",[]);this.assets=e;const i=(x,b,E={})=>{const M=new ln({uniforms:{uKeyDir:{value:_3.clone()},uTint:{value:new fe(b)},uKind:{value:x},uPrint:{value:null},uShadow:{value:new ke(0,0,$n/2,kn/2)},uLidShadow:{value:0},uSeal:{value:0},uVp:{value:new ke(0,0,1,1)},uPaper:{value:new fe(Ye.paper)},...E},vertexShader:x3,fragmentShader:y3,side:oi});return this.mats.push(M),M},s=i(0,"#efe3cd"),l=i(0,"#e9dcc3"),u=i(1,"#e6d7bb"),h=new De(new Yn(60,60),i(3,Ye.paper));h.rotation.x=-Math.PI/2,h.position.y=-.001,this.scene.add(h);const d=new De(new Yn($n,kn),u);d.rotation.x=-Math.PI/2,d.position.y=.02,this.scene.add(d);const m=(x,b,E,M,S,N)=>{const U=new De(new Gi(x,b,E),N);return U.position.set(M,b/2,S),this.scene.add(U),U};m($n+Dn*2,Vl,Dn,0,kn/2+Dn/2,s),m($n+Dn*2,Vl,Dn,0,-kn/2-Dn/2,s),m(Dn,Vl,kn,$n/2+Dn/2,0,s),m(Dn,Vl,kn,-$n/2-Dn/2,0,s);for(let x=1;x<To;x++)m(.035,xy,kn,-$n/2+x*wo,0,l);for(let x=1;x<bm;x++)m($n,xy,.035,0,-kn/2+x*Ro,l);const p=this.printTexture(),g=i(2,"#f1e6d1",{uPrint:{value:p}}),v=new De(new Gi($n+Dn*2+.04,.05,kn+Dn*2+.04),[s,s,g,l,s,s]);v.position.set(0,.025,(kn+Dn*2)/2+.02);const _=new De(new Gi($n+Dn*2+.04,.22,.04),s);_.position.set(0,-.08,kn+Dn*2+.04),this.lid.add(v,_),this.lid.position.set(0,Vl,-kn/2-Dn),this.scene.add(this.lid),this.seal=new De(new gr(.5,.52,.08,48,1),i(4,"#7a0c12")),this.seal.position.set(0,.07,kn+Dn*2-.25),this.lid.add(this.seal),this.burst=new qm(e.atlas,120),this.scene.add(this.burst.bits.mesh)}printTexture(){const i=Math.round(1400*(kn+Dn*2)/($n+Dn*2)),s=document.createElement("canvas");s.width=1400,s.height=i;const l=s.getContext("2d");l.clearRect(0,0,1400,i),l.fillStyle=Ye.ink;const u=1400/2,h=i*.22;l.beginPath(),l.ellipse(u,h,92,58,0,0,Math.PI*2),l.ellipse(u,h,30,19,0,0,Math.PI*2),l.fill("evenodd"),l.textAlign="center",l.font='800 condensed 150px "Bricolage Grotesque", sans-serif';try{l.fontStretch="condensed"}catch{}l.fillText(Ye.name,1400/2,i*.5),l.font='italic 46px "Instrument Serif", serif',l.fillText("freshly cut, freshly baked, freshly glazed",1400/2,i*.61),l.font='500 24px "JetBrains Mono", monospace',l.fillText("DONUTS · BLAINE, MINNESOTA",1400/2,i*.695);const d=new Jy(s);return d.colorSpace=Xn,d.anisotropy=8,d}slotPos(e,i=new et){const s=e%To,l=Math.floor(e/To);return i.set(-$n/2+(s+.5)*wo,.05,-kn/2+(l+.5)*Ro)}hitSlot(e,i){const s=this.view,l=new ue((e-s.x)/s.w*2-1,-((i-s.y)/s.h*2-1));this.ray.setFromCamera(l,this.camera);const u=new et;if(!this.ray.ray.intersectPlane(new Ya(new et(0,1,0),-.1),u))return-1;const h=Math.floor((u.x+$n/2)/wo),d=Math.floor((u.z+kn/2)/Ro);return h<0||h>=To||d<0||d>=bm?-1:d*To+h}makePiece(e,i){const s=new na(this.assets.top[e],.16),l=s.aspect;s.setHeight(Math.min(Ro*.82,wo*.84/l)),s.uniforms.uRim.value.set($e[e].rim),s.uniforms.uDust.value=$e[e].dust*.8,s.uniforms.uRelight.value=.6;const u=new pn;return s.mesh.rotation.x=-Math.PI/2,u.add(s.mesh),this.scene.add(u),{k:e,relief:s,g:u,from:i.clone(),t0:this.time,state:"fly",spin:(Math.random()*2-1)*2.4}}worldFromClient(e,i){if(e<0||i<this.view.y-40||i>this.view.y+this.view.h+40)return new et($n*.9,3.2,-1);const s=this.view,l=new ue((e-s.x)/s.w*2-1,-((i-s.y)/s.h*2-1));this.ray.setFromCamera(l,this.camera);const u=new et;return this.ray.ray.intersectPlane(this.plane,u)||u.set(0,2.2,4),u}frame(e,i,s,l){this.time=e,this.view=s;const u=s.w/s.h;this.camera.aspect=u,this.camera.updateProjectionMatrix();const h=_t.pointer,d=_t.box.lid,m=Math.max(13.5,($n+1.6)/(.536*u)+1.5)*He(1,.94,d),p=Io.degToRad(He(52,60,d)+h.y*2),g=Io.degToRad(h.x*4);this.camera.position.set(Math.sin(g)*Math.cos(p)*m,Math.sin(p)*m,Math.cos(g)*Math.cos(p)*m+.6),this.camera.lookAt(0,.3,.3+d*.9);const v=l.getPixelRatio();for(const T of this.mats)T.uniforms.uVp.value.set(s.x*v,(window.innerHeight-s.y-s.h)*v,s.w*v,s.h*v);for(;_t.box.flights.length;){const T=_t.box.flights.shift(),z=this.pieces[T.slot];z&&this.leaving.push({...z,state:"out",t0:e}),this.pieces[T.slot]=this.makePiece(T.k,this.worldFromClient(T.x,T.y))}for(;_t.box.removals.length;){const T=_t.box.removals.shift(),z=this.pieces[T.slot];z&&(this.leaving.push({...z,state:"out",t0:e}),this.pieces[T.slot]=null)}const _=lu(s.h,this.dpr,this.camera.fov),x=new et;this.pieces.forEach((T,z)=>{if(!T)return;this.slotPos(z,x);const O=e-T.t0,L=_t.reduced?1:un(O/.75),P=yn(L),C=He(T.from.x,x.x,P),w=He(T.from.z,x.z,P),I=He(T.from.y,x.y,va(L))+Math.sin(L*Math.PI)*1.6;T.g.position.set(C,I,w),T.g.rotation.set(Math.sin(L*Math.PI)*.35,T.spin*(1-P),Math.sin(L*Math.PI)*.2);const j=un((O-.75)/.5),st=L>=1?Math.sin(j*Math.PI*2.5)*Math.exp(-j*4)*.22:0;T.g.scale.set(1+st*.5,1-st,1+st*.5),T.state==="fly"&&L>=1&&(T.state="rest",_t.box.placedAt[z]=e,_t.reduced||this.burst.spawn(12,x.x,.35,x.z,{speed:1.8,up:2.2,size:.16,jitter:[.6,.05,.4],life:1,floor:.06})),T.relief.uniforms.uPx.value=_}),this.leaving=this.leaving.filter(T=>{const z=e-T.t0,O=un(z/.5);return T.g.position.y+=i*6*(1-O*.5),T.g.rotation.y+=i*3,T.relief.opacity=1-Uo(O),O>=1?(this.scene.remove(T.g),T.relief.material.dispose(),!1):!0});const b=_t.box;b.lid+=(b.lidTarget-b.lid)*(1-Math.exp(-i*(b.lidTarget>b.lid?3.2:5))),Math.abs(b.lidTarget-b.lid)<.002&&(b.lid=b.lidTarget);const E=yn(b.lid);this.lid.rotation.x=He(-2.05,0,E),b.lid>.995&&this.sealT<0&&(this.sealT=e),b.lid<.9&&(this.sealT=-1);const M=this.sealT<0?0:un((e-this.sealT)/.6);b.seal=M,this.seal.visible=M>0;const S=va(un(M/.5)),N=M>.5?Math.sin((M-.5)/.5*Math.PI*2)*Math.exp(-((M-.5)/.5)*3)*.35:0;this.seal.position.y=.07+(1-S)*2.5,this.seal.scale.set((1+N*.6)*He(1.3,1,S),1-N,(1+N*.6)*He(1.3,1,S)),M>.5&&M-i/.6<=.5&&!_t.reduced&&(this.seal.getWorldPosition(this.v),this.burst.spawn(10,this.v.x,this.v.y+.1,this.v.z,{speed:1.5,up:1.6,size:.12,life:.8,crumbs:1}));const U=Wt(E,.6,1)*.45;this.pieces.forEach(T=>T&&T.relief.uniforms.uKey.value.setScalar(1-U)),this.burst.update(i,this.camera),l.render(this.scene,this.camera)}}const M3=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,E3=`
uniform sampler2D uCream;
uniform vec2 uRes;
uniform vec2 uFrom;
uniform float uR;
uniform float uTime;
uniform float uRadius;    // card corner radius, px
${Xi}
varying vec2 vUv;
void main(){
  float a = uRes.x/uRes.y;
  vec2 p = vec2(vUv.x*a, vUv.y);
  vec2 f = vec2(uFrom.x*a, uFrom.y);
  vec2 d = p - f;
  float ang = atan(d.y, d.x);
  float edge = uR*(1.0 + 0.08*sin(ang*4.0 + uTime*1.3) + 0.05*sin(ang*9.0 - uTime*0.8)) - length(d);
  float aa = 1.5/uRes.y;
  float cov = smoothstep(-aa, aa, edge);
  // rounded card corners
  vec2 px = vUv*uRes;
  vec2 q = abs(px - uRes*0.5) - (uRes*0.5 - uRadius);
  float corner = length(max(q, 0.0)) - uRadius;
  cov *= smoothstep(1.0, -1.0, corner);
  if (cov < 0.003) discard;
  vec2 tq = p*0.5 + vec2(0.0, uTime*0.01) - d*0.08*(1.0 - smoothstep(0.0, 0.5, uR));
  vec3 c = texture2D(uCream, tq).rgb;
  float e = 1.5/1024.0;
  float hC = dot(c, vec3(0.33)), hX = dot(texture2D(uCream, tq + vec2(e, 0.0)).rgb, vec3(0.33)), hY = dot(texture2D(uCream, tq + vec2(0.0, e)).rgb, vec3(0.33));
  float lip = smoothstep(0.0, 0.02, edge)*(1.0 - smoothstep(0.02, 0.07, edge));
  vec3 n = normalize(vec3((hC - hX)*7.0 - dFdx(lip)*uRes.y*0.04, (hC - hY)*7.0 - dFdy(lip)*uRes.y*0.04, 1.0));
  vec3 col = c*(0.86 + 0.22*dot(n, normalize(vec3(-0.4, 0.6, 0.7))));
  col += pow(max(dot(n, normalize(vec3(-0.3, 0.5, 1.0))), 0.0), 60.0)*0.45;
  col *= 1.0 - 0.18*(1.0 - smoothstep(0.0, 0.01, edge));
  gl_FragColor = vec4(col, cov);
  #include <colorspace_fragment>
}
`;class b3{constructor(e,i){F(this,"camera",Vm());F(this,"scene",new Vi);F(this,"floodScene",new Vi);F(this,"dpr",1);F(this,"relief");F(this,"shadow");F(this,"g",new pn);F(this,"tilt",new pn);F(this,"bits");F(this,"flood");F(this,"k");F(this,"hover",0);F(this,"r",0);this.k=i;const s=$e[i];this.relief=new na(e.whole[i],.34),this.relief.uniforms.uRim.value.set(s.rim),this.relief.uniforms.uRimStr.value=s.dark?.5:.3,this.relief.uniforms.uDust.value=s.dust,this.tilt.add(this.relief.mesh),this.g.add(this.tilt),this.shadow=new km(e.whole[i].map),this.shadow.uniforms.uColor.value.set(s.dark?"#000":"#3a2208"),this.scene.add(this.shadow.mesh,this.g),this.bits=new Xm(e.atlas,6);for(let l=0;l<6;l++)this.bits.assign(l,i*12+(l*5+i)%12,s.round[(l*5+i)%12]);this.scene.add(this.bits.mesh),this.flood=new De(new Yn(2,2),new ln({uniforms:{uCream:{value:e.cream[i]},uRes:{value:new ue},uFrom:{value:new ue(.5,.5)},uR:{value:0},uTime:{value:0},uRadius:{value:18}},vertexShader:M3,fragmentShader:E3,transparent:!0,depthTest:!1,depthWrite:!1,...bf})),this.flood.frustumCulled=!1,this.floodScene.add(this.flood)}frame(e,i,s,l){const u=_t.cards[this.k];this.hover+=(u.target-this.hover)*(1-Math.exp(-i*(u.target>this.hover?5:3.5))),i===.016&&u.hover===1&&(this.hover=1),u.hover=this.hover;const h=this.hover,d=yf(s.w,s.h);this.camera.aspect=d.aspect,this.camera.updateProjectionMatrix(),this.camera.position.set(0,0,12),this.camera.lookAt(0,0,0);const m=this.flood.material.uniforms;m.uRes.value.set(s.w,s.h),m.uFrom.value.set(un(u.px,0,1),un(1-u.py,0,1)),this.r=He(this.r,h>.02?1.6:0,1-Math.exp(-i*(h>.02?2.4:4))),m.uR.value=this.r*Uo(h),m.uTime.value=e;const p=d.visW*.74,g=Math.min(p/this.relief.aspect,d.visH*.36);this.relief.setHeight(g),this.relief.uniforms.uPx.value=lu(d.h,this.dpr),this.relief.uniforms.uTime.value=e;const v=lx(h,1.4);this.g.position.set(0,He(-d.visH*.04,d.visH*.02,v)+Math.sin(e*1.1+this.k)*.03*h,v*1.6),this.g.scale.setScalar(He(.92,1.08,v)),this.tilt.rotation.set(-(u.py-.5)*.5*h,(u.px-.5)*.7*h,0),this.shadow.fit(this.relief),this.shadow.mesh.position.set(.1,this.g.position.y-g*.22-v*.25,-1),this.shadow.uniforms.uOpacity.value=.18+.18*h,this.shadow.uniforms.uBlur.value=3+v*2.5;for(let _=0;_<6;_++){const x=this.bits.poses[_],b=_/6*Math.PI*2+.4,E=(_%2?.56:.42)*d.visW*lx(Math.max(0,h*1.15-_*.03),1.6);x.x=Math.cos(b)*E*.9,x.y=this.g.position.y+Math.sin(b)*E*.75*d.visH/d.visW,x.z=.5+_%3*.6,x.size=$e[this.k].bitSize[(_*5+this.k)%12]*g*1.4*h,x.spin=e*.4*(_%2?1:-1)+_,x.tx=Math.sin(e*.7+_)*.3,x.ty=Math.cos(e*.6+_)*.3,x.alpha=un(h*2-.1),x.blur=0,x.stretch=0}this.bits.commit(6,this.camera),h>.005&&l.render(this.floodScene,this.camera),l.render(this.scene,this.camera)}}const yy=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,T3=`
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uSpot;
${Xi}
varying vec2 vUv;
void main(){
  float a = uRes.x/uRes.y;
  vec2 p = vec2(vUv.x*a, vUv.y);
  vec3 col = mix(vec3(0.07, 0.035, 0.018), vec3(0.16, 0.085, 0.04), smoothstep(-0.2, 1.1, vUv.y));
  vec2 d = (p - vec2(uSpot.x*a, uSpot.y))/vec2(0.9, 0.6);
  col += vec3(0.5, 0.3, 0.14)*exp(-dot(d, d)*1.4)*0.32;
  // a worn linen texture
  col *= 0.94 + 0.06*fbm3(p*vec2(160.0, 6.0)) + 0.03*fbm3(p*vec2(5.0, 140.0));
  col += (h21(vUv*uRes + fract(uTime*7.0)*100.0) - 0.5)*0.03;
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`,A3=`
uniform sampler2D uMap;
uniform sampler2D uDepth;
uniform vec2 uRes;
uniform float uZoom;
uniform vec2 uCell;
uniform float uIn;
uniform float uPaper;
uniform vec3 uPaperCol;
uniform vec2 uMouse;
varying vec2 vUv;
void main(){
  float a = uRes.x/uRes.y, ia = 1.5;
  vec2 uv = vUv - 0.5;
  if (a > ia) uv.y *= ia/a; else uv.x *= a/ia;
  // zoom about the chosen cell; near layers move faster (depth parallax)
  vec2 base = uCell + uv/uZoom;
  float d = texture2D(uDepth, base).r;
  vec2 q = uCell + uv/(uZoom*(1.0 + (d - 0.5)*0.35*log2(uZoom + 1.0))) + uMouse*0.004*(d - 0.5);
  // radial motion blur toward the cell while diving
  vec3 col = vec3(0.0);
  float blur = clamp((uZoom - 1.0)*0.01, 0.0, 0.04);
  for (int i = 0; i < 6; i++) {
    float f = float(i)/5.0;
    col += texture2D(uMap, mix(q, uCell, f*blur*4.0)).rgb;
  }
  col /= 6.0;
  col *= 1.0 - 0.3*smoothstep(0.4, 1.0, length(uv*vec2(a, 1.0)));
  col = mix(col, uPaperCol, uPaper);
  gl_FragColor = vec4(col, uIn);
  #include <colorspace_fragment>
}
`;class w3{constructor(e){F(this,"camera",Vm());F(this,"scene",new Vi);F(this,"bgScene",new Vi);F(this,"diveScene",new Vi);F(this,"dpr",1);F(this,"front");F(this,"back");F(this,"knife");F(this,"frontG",new pn);F(this,"frontPivot",new pn);F(this,"backG",new pn);F(this,"knifeG",new pn);F(this,"shadow");F(this,"bg");F(this,"dive");F(this,"burst");F(this,"lastStroke",0);F(this,"lastP",0);F(this,"v",new et);F(this,"objH",1);this.front=new na(e.whole[0],.34),this.back=new na(e.rel["cut-back"],.3),this.knife=new na(e.rel.knife,.05);for(const i of[this.front,this.back])i.uniforms.uRim.value.set("#ffd9a0"),i.uniforms.uRimStr.value=.45;this.knife.uniforms.uRimStr.value=.6,this.frontPivot.add(this.front.mesh),this.frontG.add(this.frontPivot),this.backG.add(this.back.mesh),this.knifeG.add(this.knife.mesh),this.shadow=new km(e.rel["cut-back"].map),this.scene.add(this.shadow.mesh,this.backG,this.frontG,this.knifeG),this.burst=new qm(e.atlas,140),this.burst.gravity=7,this.scene.add(this.burst.bits.mesh),this.bg=new De(new Yn(2,2),new ln({uniforms:{uRes:{value:new ue},uTime:{value:0},uSpot:{value:new ue(.5,.55)}},vertexShader:yy,fragmentShader:T3,depthTest:!1,depthWrite:!1})),this.bg.frustumCulled=!1,this.bgScene.add(this.bg),this.dive=new De(new Yn(2,2),new ln({uniforms:{uMap:{value:e.tex.honey},uDepth:{value:e.depth.honey},uRes:{value:new ue},uZoom:{value:1},uCell:{value:new ue(.43,.52)},uIn:{value:0},uPaper:{value:0},uPaperCol:{value:new fe("#f6efe2")},uMouse:{value:new ue}},vertexShader:yy,fragmentShader:A3,transparent:!0,depthTest:!1,depthWrite:!1})),this.dive.frustumCulled=!1,this.diveScene.add(this.dive)}anchors(e){const i=[];for(const s of sE.callouts)this.v.set((s.u-.5)*this.back.width,(s.v-.5)*this.back.height,this.back.amp*.3),this.back.mesh.localToWorld(this.v).project(this.camera),i.push({x:e.x+(this.v.x*.5+.5)*e.w,y:e.y+(.5-this.v.y*.5)*e.h,on:0});return i}frame(e,i,s,l){const u=un(_t.cut.p),h=yf(s.w,s.h);this.camera.aspect=h.aspect,this.camera.updateProjectionMatrix();const d=_t.pointer;this.camera.position.set(d.x*.25,d.y*.15,12),this.camera.lookAt(0,0,0);const m=lu(h.h,this.dpr),p=h.visW*(h.mobile?.94:.66),g=Math.min(p/this.front.aspect,h.visH*.62);this.front.setHeight(g),this.back.setHeight(this.front.width*.97/this.back.aspect),this.objH=g*.9;const v=-h.visH*.02;for(const j of[this.front,this.back,this.knife])j.uniforms.uPx.value=m,j.uniforms.uTime.value=e;const _=Wt(u,.04,.4),x=this.front.width*1.15;this.knife.setHeight(x/this.knife.aspect);const E=_*5.5*Math.PI*2,M=v+this.objH*.62,S=v-this.objH*.62,N=He(M+this.knife.height*.5+h.visH*.14,S-this.knife.height*.1,yn(_)),U=Math.sin(E)*this.front.width*.12+this.front.width*.08;this.knifeG.position.set(U,N,0),this.knifeG.rotation.set(0,0,Math.sin(E)*.02-.03);const T=Wt(u,.38,.44);this.knifeG.position.y-=va(T)*h.visH*.6,this.knife.opacity=Wt(u,0,.04)*(1-T);const z=Math.floor(E/Math.PI);if(z!==this.lastStroke&&u>this.lastP&&_>.05&&_<.95&&!_t.reduced){const j=Math.min(M,N-this.knife.height*.15),st=10+Math.round(_*8);this.burst.spawn(st,U+(Math.sin(E)>0?1:-1)*this.front.width*.3,j,.3,{speed:2.6,up:2.4,size:this.objH*.07,crumbs:.75,jitter:[this.front.width*.25,.05,.2],life:1.4,bias:.3,dir:[Math.sin(E)>0?1:-1,.3]})}this.lastStroke=z,this.lastP=u;const O=va(Wt(u,.42,.6));this.frontPivot.position.set(0,this.front.height*.42,0),this.frontG.position.set(0,v-this.front.height*.42-O*h.visH*.1,O*10.5),this.frontG.rotation.set(-O*1.15,O*.2,O*.1),this.front.uniforms.uBlur.value=O*3,this.front.opacity=1-Wt(u,.56,.6);const L=Wt(u,.42,.47),P=Math.sin(Wt(u,.44,.62)*Math.PI*3)*Math.exp(-Wt(u,.44,.62)*3)*.04;this.back.opacity=L,this.backG.position.set(0,v,-this.front.amp*.1),this.backG.rotation.set(P-d.y*.05,d.x*.12,0),this.shadow.fit(this.back),this.shadow.mesh.position.set(.1,v-this.back.height*.08,-this.back.amp*.8),this.shadow.uniforms.uOpacity.value=.5*L;const C=Wt(u,.8,1),w=He(1,7,va(Wt(u,.82,.99))),I=this.dive.material.uniforms;I.uIn.value=Uo(Wt(u,.8,.86)),I.uZoom.value=w,I.uPaper.value=yn(Wt(u,.93,.995)),I.uRes.value.set(s.w,s.h),I.uMouse.value.set(d.x,d.y),this.backG.position.z+=va(Wt(u,.76,.86))*5,this.bg.material.uniforms.uRes.value.set(s.w,s.h),this.bg.material.uniforms.uTime.value=e,this.burst.update(i,this.camera),_t.labels.cut=this.anchors(s).map(j=>({...j,on:Wt(u,.6,.66)*(1-Wt(u,.76,.8))})),(C<.3||I.uIn.value<1)&&(l.render(this.bgScene,this.camera),l.render(this.scene,this.camera)),I.uIn.value>0&&l.render(this.diveScene,this.camera)}}const R3=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,C3=`
uniform vec2 uRes;
uniform float uTime;
uniform float uLead;
uniform float uReveal;
uniform float uFlowT;
uniform vec2 uOrigin;
uniform sampler2D uCream;
uniform vec3 uC;
uniform vec3 uC2;
uniform float uDark;
varying vec2 vUv;
${oS}

float lumA(vec2 q){ return dot(texture2D(uCream, q).rgb, vec3(0.299, 0.587, 0.114)); }

void main(){
  vec2 uv = vUv;
  float a = uRes.x/uRes.y;
  float aa = 2.0/uRes.y;
  float t = uTime;
  vec2 p = vec2(uv.x*a, uv.y);
  float lf = leadField(uv, a, t, uOrigin);
  float dl = uLead - lf;
  float dr = uReveal - revealField(uv, a, t);
  float inL = smoothstep(-aa, aa, dl);
  float inR = smoothstep(-aa, aa, dr);
  float cov = inL*(1.0 - inR);

  // ---- surface: the cream photo, pushed outward from the tear while it spreads, dragged down while it slides ----
  vec2 d = (uv - uOrigin)*vec2(a, 1.0);
  float r = length(d);
  vec2 radial = d/max(r, 1e-3);
  vec2 w = vec2(fbm3(p*1.6 + vec2(0.0, uFlowT*0.3)), fbm3(p*1.6 + vec2(5.2, 1.3 - uFlowT*0.3))) - 0.5;
  vec2 q = p*0.62 - radial*uFlowT*0.08*(1.0 - inR) + vec2(0.0, uFlowT*0.05) + w*0.12;
  q += radial*0.05*sin(r*9.0 - uFlowT*2.0);
  vec3 photo = texture2D(uCream, q).rgb;
  vec3 base = mix(uC2, uC, 0.5) * 0.25 + photo*0.75;

  // lips: the filling heaps up along the lead edge and along the slide edge (surface tension)
  float lip = smoothstep(0.0, 0.01, dl)*(1.0 - smoothstep(0.01, 0.06, dl));
  float lipR = smoothstep(0.0, 0.008, -dr)*(1.0 - smoothstep(0.008, 0.05, -dr));
  float e = 1.5/1024.0;
  float hC = lumA(q), hX = lumA(q + vec2(e, 0.0)), hY = lumA(q + vec2(0.0, e));
  vec3 n = normalize(vec3((hC - hX)*7.0 - dFdx(lip + lipR)*uRes.y*0.06, (hC - hY)*7.0 - dFdy(lip + lipR)*uRes.y*0.06, 1.0));
  float diff = 0.84 + 0.24*dot(n, normalize(vec3(-0.45, 0.55, 0.7)));
  float spec = pow(max(dot(n, normalize(vec3(-0.3, 0.5, 1.0))), 0.0), 70.0);
  float sheen = pow(max(dot(n, normalize(vec3(0.4, -0.2, 1.0))), 0.0), 12.0);
  vec3 col = base*diff + vec3(1.0)*spec*mix(0.55, 0.4, uDark) + vec3(1.0)*sheen*0.04;
  // thinner, darker skin right at the edges
  col *= 1.0 - 0.2*(1.0 - smoothstep(0.0, 0.006, dl))*inL;
  col *= 1.0 - 0.15*(1.0 - smoothstep(0.0, 0.006, -dr))*(1.0 - inR);

  // shadow the filling throws on the page ahead of the lead edge
  float actv = smoothstep(-0.1, 0.02, uLead)*(1.0 - smoothstep(1.05, 1.25, uReveal));
  float ahead = smoothstep(0.06, 0.0, -dl)*(1.0 - inL);
  float under = smoothstep(0.05, 0.0, dr)*inR*inL;
  float sh = max(ahead*0.22, under*0.2)*actv;

  float alpha = cov + (1.0 - cov)*sh;
  if (alpha < 0.003) discard;
  gl_FragColor = vec4(col*cov/max(alpha, 1e-4), alpha);
  #include <colorspace_fragment>
}
`;class D3{constructor(e){F(this,"mesh");F(this,"uniforms");this.uniforms={uRes:{value:new ue(1,1)},uTime:{value:0},uLead:{value:-1},uReveal:{value:-1},uFlowT:{value:0},uOrigin:{value:new ue(.5,.45)},uCream:{value:e},uC:{value:new fe},uC2:{value:new fe},uDark:{value:0}};const i=new ln({uniforms:this.uniforms,vertexShader:R3,fragmentShader:C3,depthTest:!1,depthWrite:!1,transparent:!0,...bf});this.mesh=new De(new Yn(2,2),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100}dress(e,i,s,l){this.uniforms.uCream.value=e,this.uniforms.uC.value.set(i),this.uniforms.uC2.value.set(s),this.uniforms.uDark.value=l?1:0}}const ta=14,N3=`
attribute float aSide;
attribute float aAlong;
attribute float aAlpha;
varying float vSide;
varying float vAlong;
varying float vAlpha;
void main(){
  vSide = aSide;
  vAlong = aAlong;
  vAlpha = aAlpha;
  gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0);
}
`,U3=`
uniform vec3 uColor;
uniform vec3 uRim;
varying float vSide;
varying float vAlong;
varying float vAlpha;
void main(){
  float s = abs(vSide);
  float body = smoothstep(1.0, 0.7, s);
  // a round tube: lit on the upper-left edge, a soft core highlight
  float shade = 0.72 + 0.34*sqrt(max(0.0, 1.0 - s*s)) + 0.12*(-vSide);
  vec3 col = uColor*shade + uRim*pow(max(0.0, 1.0 - abs(vSide + 0.35)*2.2), 6.0)*0.35;
  // a fibrous look along the strand
  col *= 0.94 + 0.06*sin(vAlong*90.0 + vSide*3.0);
  float a = body*vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`;class L3{constructor(e=9,i=3){F(this,"mesh");F(this,"uniforms");F(this,"list",[]);F(this,"pos");F(this,"alpha");F(this,"aPos");F(this,"aAlpha");F(this,"tmp",new et);F(this,"cam",new et);F(this,"n");this.n=e;const s=au(i);for(let p=0;p<e;p++)this.list.push({yL:(s()*2-1)*.32,yR:(s()*2-1)*.32,w0:.012+s()*.02,snapAt:.08+s()*.34,snapped:!1,snapT:0,snapLen:0});const l=e*2*(ta+1)*2;this.pos=new Float32Array(l*3),this.alpha=new Float32Array(l);const u=new Float32Array(l),h=new Float32Array(l),d=[];for(let p=0;p<e*2;p++)for(let g=0;g<=ta;g++){const v=(p*(ta+1)+g)*2;u[v]=-1,u[v+1]=1,h[v]=h[v+1]=g/ta,g<ta&&d.push(v,v+1,v+2,v+1,v+3,v+2)}const m=new ki;this.aPos=new qn(this.pos,3).setUsage(jl),this.aAlpha=new qn(this.alpha,1).setUsage(jl),m.setAttribute("position",this.aPos),m.setAttribute("aSide",new qn(u,1)),m.setAttribute("aAlong",new qn(h,1)),m.setAttribute("aAlpha",this.aAlpha),m.setIndex(d),this.uniforms={uColor:{value:new fe("#f2dfae")},uRim:{value:new fe("#fff")}},this.mesh=new De(m,new ln({uniforms:this.uniforms,vertexShader:N3,fragmentShader:U3,transparent:!0,depthWrite:!1,side:oi})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}reset(){for(const e of this.list)e.snapped=!1}update(e,i,s,l,u,h,d=1){h.getWorldPosition(this.cam);const m=new et,p=new et;let g=!1;for(let v=0;v<this.n;v++){const _=this.list[v];e(_.yL,m),i(_.yR,p),!_.snapped&&l>_.snapAt&&(_.snapped=!0,_.snapT=u,_.snapLen=m.distanceTo(p)),_.snapped&&l<_.snapAt*.3&&(_.snapped=!1);const x=m.distanceTo(p),b=l>.004?d:0;if(_.snapped){const E=u-_.snapT,M=Math.exp(-E*5)*Math.cos(E*18),S=Math.max(.15,.5+.5*M)*Math.min(_.snapLen,s*.4)*.5,N=_.w0*s*.9,U=Math.max(0,1-E/1.6);this.loose(v*2,m,p,S,N,b*U),this.loose(v*2+1,p,m,S,N,b*U)}else{const E=_.w0*s*Math.min(1.4,Math.sqrt(.05/Math.max(.02,l)))*.8,M=x*.18+s*.02;this.ribbon(v*2,m,p,0,.5,M,E,b,!0),this.ribbon(v*2+1,p,m,0,.5,M,E,b,!1)}b>0&&(g=!0)}this.aPos.needsUpdate=!0,this.aAlpha.needsUpdate=!0,this.mesh.visible=g}ribbon(e,i,s,l,u,h,d,m,p){for(let g=0;g<=ta;g++){const v=l+(u-l)*g/ta,_=this.tmp.lerpVectors(i,s,v);_.y-=h*4*v*(1-v);const x=1-.55*Math.sin(Math.PI*Math.min(1,v*2)*.5)**2;this.write(e,g,_,i,s,d*x,m*1)}}loose(e,i,s,l,u,h){const d=new et().subVectors(s,i).normalize();for(let m=0;m<=ta;m++){const p=m/ta,g=this.tmp.copy(i).addScaledVector(d,l*p);g.y-=l*.6*p*p,this.write(e,m,g,i,s,u*(1-p*.85),h*(1-p*.3))}}write(e,i,s,l,u,h,d){const m=new et().subVectors(u,l).normalize(),p=new et().subVectors(this.cam,s).normalize(),g=new et().crossVectors(m,p).normalize().multiplyScalar(h),v=(e*(ta+1)+i)*2;this.pos[v*3]=s.x-g.x,this.pos[v*3+1]=s.y-g.y,this.pos[v*3+2]=s.z-g.z,this.pos[v*3+3]=s.x+g.x,this.pos[v*3+4]=s.y+g.y,this.pos[v*3+5]=s.z+g.z,this.alpha[v]=this.alpha[v+1]=d}}const O3=o=>1/(1+.05*Math.max(1,o));class z3{constructor(e,i){F(this,"group",new pn);F(this,"tilt",new pn);F(this,"whole");F(this,"halves");F(this,"halfGroups",[new pn,new pn]);F(this,"strands");F(this,"shadow");F(this,"synthetic");F(this,"objH",1);F(this,"closed",[new ue,new ue]);F(this,"edge",[0,0]);F(this,"gap",0);F(this,"info");F(this,"k");F(this,"sq",0);F(this,"sqV",0);this.k=i;const s=$e[i];this.whole=new na(e.whole[i],.34);const l=e.torn[i];this.info=e.manifest.torn[i],this.synthetic=!l,l?this.halves=[new na(l[0],.34),new na(l[1],.34)]:(this.halves=[new na(e.whole[i],.34),new na(e.whole[i],.34)],this.halves[0].seam(-1,.5,.02),this.halves[1].seam(1,.5,.02));for(const u of[this.whole,...this.halves])u.uniforms.uRim.value.set(s.rim),u.uniforms.uCrumb.value.set(s.crumb),u.uniforms.uRimStr.value=s.dark?.5:.3,u.uniforms.uDust.value=s.dust;this.halfGroups[0].add(this.halves[0].mesh),this.halfGroups[1].add(this.halves[1].mesh),this.strands=new L3(9,11+i),this.strands.uniforms.uColor.value.set(s.crumb),this.strands.uniforms.uRim.value.set(s.rim),this.shadow=new km(e.whole[i].map),this.shadow.uniforms.uColor.value.set(s.dark?"#000000":"#3a2208"),this.tilt.add(this.whole.mesh),this.group.add(this.tilt)}setHeight(e){if(this.objH=e,this.whole.setHeight(e/O3(this.whole.aspect)),this.shadow.fit(this.whole),this.synthetic){for(const i of this.halves)i.setHeight(this.whole.height);this.closed[0].set(0,0),this.closed[1].set(0,0),this.edge=[0,0],this.gap=0}else{const i=this.info,s=e;this.gap=i.gap*s,i.halves.forEach((l,u)=>{this.halves[u].setHeight(l.hh*s);const h=(u===0?1:-1)*this.gap*.5;this.closed[u].set(l.cx*s+h,l.cy*s),this.edge[u]=(l.edgeU-.5)*this.halves[u].width})}}anchor(e,i,s){const l=this.halves[e];return s.set(this.edge[e]+(e===0?-1:1)*l.width*.02,i*this.objH*.9,l.amp*.12),l.mesh.localToWorld(s)}setPx(e){for(const i of[this.whole,...this.halves])i.uniforms.uPx.value=e}setTime(e){for(const i of[this.whole,...this.halves])i.uniforms.uTime.value=e}spring(e){return this.sqV+=(-260*this.sq-13*this.sqV)*e,this.sq+=this.sqV*e,this.sq}}const kl=$e.length,Sy=20,P3=12,Xa=.12;class I3{constructor(e,i){F(this,"camera",Vm());F(this,"sceneA",new Vi);F(this,"sceneB",new Vi);F(this,"sceneF",new Vi);F(this,"sceneT",new Vi);F(this,"bgA");F(this,"bgB");F(this,"flood");F(this,"rigs");F(this,"bits");F(this,"homes",[]);F(this,"words");F(this,"burst");F(this,"L");F(this,"layKey","");F(this,"pastryY",0);F(this,"pastryX",0);F(this,"wordY",.55);F(this,"wordCap",.3);F(this,"setA",-1);F(this,"setB",-1);F(this,"lastU",0);F(this,"lastA",-1);F(this,"lastPull",0);F(this,"lastE",1);F(this,"settleK",-1);F(this,"settleT",0);F(this,"shedT",0);F(this,"dpr",1);F(this,"push",{x:0,y:0});F(this,"assets");F(this,"v",new et);F(this,"lastLand",1);this.assets=e;const s=new Ky(new Uint8Array(4),1,1);s.needsUpdate=!0,this.bgA=new _y(s),this.bgB=new _y(s),this.bgB.uniforms.uMask.value=1,sf(this.bgB.mesh,1),this.flood=new D3(s),this.sceneA.add(this.bgA.mesh),this.sceneB.add(this.bgB.mesh),this.sceneF.add(this.flood.mesh),this.rigs=$e.map((l,u)=>new z3(e,u)),this.words=$e.map(l=>m3(l.word,i)),this.L=yf(1440,900),this.bits=$e.map(()=>new Xm(e.atlas,Sy)),this.burst=new qm(e.atlas,180),this.sceneT.add(this.burst.bits.mesh)}setDpr(e){this.dpr=e}pastryRect(e){const i=this.rigs[un(Math.round(_t.hero.pos),0,kl-1)],s=this.L,l=i.whole.width/s.visW*e.w,u=i.objH/s.visH*e.h,h=(.5-this.pastryY/s.visH)*e.h;return{x:(.5+this.pastryX/s.visW)*e.w-l/2,y:h-u/2,w:l,h:u}}relayout(e){const i=yf(e.w,e.h);this.L=i,this.camera.aspect=i.aspect,this.camera.updateProjectionMatrix();const s=`${Math.round(e.w/24)}x${Math.round(e.h/24)}`;if(s===this.layKey)return;this.layKey=s,this.setA=this.setB=-9,this.pastryY=i.mobile?i.visH*.07:-i.visH*.035,this.pastryX=i.mobile?0:i.visW*.06;const l=i.mobile?i.visW*.86:Math.min(i.visW*.44,i.visH*.92),u=(i.mobile?.3:.42)*i.visH;this.rigs.forEach(d=>{const m=d.whole.aspect*.97;d.setHeight(Math.min(l/m,u))}),this.wordCap=i.mobile?.14:.29,this.wordY=.5+this.pastryY/i.visH+(i.mobile?.12:.075);const h=i.mobile?[[-1.1,-1.1,1.1,-.25],[-1.1,.8,1.1,1.1]]:[[-1.05,-.75,-.42,.55],[-.5,-1.05,1.05,-.62],[-1.05,.82,1.05,1.05]];this.bits.forEach((d,m)=>{const p=this.rigs[m];this.homes[m]=r3(101+m*31,i.mobile?P3:Sy,i,m,p.objH*1.25,{avoid:h,keepOut:p.whole.width/i.visW*1.05,cx:this.pastryX/i.visW*2}),this.homes[m].forEach((g,v)=>d.assign(v,m*12+g.cell,$e[m].round[g.cell]))})}dressBackdrop(e,i,s){const l=$e[i];e.dress(l.bg,l.bg2,l.rim,l.dark,l.motes,l.moteCol),e.setWord(this.words[i],l.wordCol,l.dark?.9:.95);const u=this.words[i],d=Math.min(this.wordCap*s.h,s.w*(this.L.mobile?.92:.95)/u.ratio)*u.ratio/u.inkF,m=d/u.texAspect;e.uniforms.uWordRect.value.set(.5-d/s.w/2,this.wordY-m/s.h/2,d/s.w,m/s.h);const p=this.rigs[i],g=this.L;e.uniforms.uPastry.value.set(.5+this.pastryX/g.visW,.5+this.pastryY/g.visH,p.whole.width*.45/g.visW,p.objH*.5/g.visH)}place(e,i){e.parent!==i&&(i?i.add(e):e.removeFromParent())}assign(e,i,s){if(!(e===this.setA&&i===this.setB)){if(this.setA=e,this.setB=i,this.dressBackdrop(this.bgA,e,s),i>=0){this.dressBackdrop(this.bgB,i,s);const l=$e[i];this.flood.dress(this.assets.cream[i],l.flood,l.flood2,l.dark)}this.bgB.mesh.visible=i>=0,this.flood.mesh.visible=i>=0;for(let l=0;l<kl;l++){const u=this.rigs[l],h=l===e?this.sceneA:l===i?this.sceneB:null;this.place(u.group,h),this.place(u.shadow.mesh,h),this.place(this.bits[l].mesh,h),this.place(u.halfGroups[0],l===e?this.sceneT:null),this.place(u.halfGroups[1],l===e?this.sceneT:null),this.place(u.strands.mesh,l===e?this.sceneT:null),sf(u.group,l===i?2:0),sf(u.shadow.mesh,l===i?2:0),sf(this.bits[l].mesh,l===i?2:0)}}}toWorld(e,i,s){const l=this.L;return{x:((e-s.x)/s.w-.5)*l.visW,y:-((i-s.y)/s.h-.5)*l.visH}}poseArrive(e,i,s,l){const u=this.rigs[e],h=this.L,d=_t.pointer,m=va(Wt(i,0,.42)),p=Wt(i,.42,1),g=u.spring(l),v=i<.42?-.1*Wt(i,.25,.42):Math.sin(p*Math.PI*3)*Math.exp(-p*4.5)*.2,_=un(v+g,-.25,.3);u.group.position.set(this.pastryX,this.pastryY+(1-m)*h.visH*.75-_*u.objH*.5+Math.sin(s*.9)*.025,0),u.group.scale.set(1+_*.6,1-_,1),u.group.rotation.set(0,0,(1-m)*.25);const x=_t.hero.hover;if(u.tilt.rotation.set(-d.y*(.06+x*.08),d.x*(.18+x*.12)+Math.sin(s*.35)*.03,Math.sin(s*.5)*.012),u.whole.opacity=1,u.whole.uniforms.uBlur.value=(1-m)*1.5,u.shadow.mesh.position.set(this.pastryX+.05*u.objH,this.pastryY-u.objH*.12,-u.whole.amp*.6),u.shadow.uniforms.uOpacity.value=($e[e].dark?.5:.24)*Wt(i,.3,.6),i>=1){this.settleK!==e&&(this.settleK=e,this.settleT=s-.2);const b=(s-this.settleT)%6.5/1.3;u.whole.uniforms.uSweep.value=b<1?He(-.3,1.3,yn(b)):-1}else u.whole.uniforms.uSweep.value=-1;return p}poseBits(e,i,s,l){const u=this.bits[e],h=this.homes[e];if(!h)return;const d=this.L,m=Wt(i,.25,1);for(let p=0;p<h.length;p++){const g=h[p],v=u.poses[p];o3(g,l,v,this.push);const _=Math.atan2(g.y-this.pastryY,g.x-this.pastryX),x=Math.cos(_),b=Math.sin(_);if(m<1){const E=p*7%11/11*.35,M=lE(Wt(m,E,E+.6));v.x+=x*(1-M)*d.visW*.7,v.y+=b*(1-M)*d.visW*.7,v.spin+=(1-M)*4,v.alpha=Wt(m,E,E+.08),v.blur+=(1-M)*1.5}if(s>0){const E=p*5%9/9*.2,M=va(Wt(s,E,E+.7));v.x+=x*M*d.visW*.8,v.y+=b*M*d.visW*.8,v.z+=M*2.5,v.spin+=M*4,v.blur+=M*2.5,v.stretch=Math.max(v.stretch,M*.6)}}u.commit(h.length,this.camera)}poseHalves(e,i,s,l,u){const h=this.rigs[e],d=this.L,m=_t.pointer;for(let p=0;p<2;p++){const g=h.halfGroups[p],v=p===0?-1:1;if(g.visible=u,!u)continue;const _=h.closed[p];g.position.set(this.pastryX+_.x+v*(i+s*d.visW*.6),this.pastryY+_.y+s*d.visH*.05-s*s*d.visH*.32,s*2.2),g.rotation.set(-m.y*.08+s*.3,m.x*.2+v*s*.7,v*(s*.75+Math.min(i/h.objH,.3)*.25));const x=h.halves[p];x.opacity=1,x.uniforms.uBlur.value=s*3,x.uniforms.uTime.value=l}}frame(e,i,s,l){this.relayout(s);const u=this.L,h=un(_t.hero.pos,0,kl-1);let d=Math.floor(h),m=h-d;d>=kl-1&&(d=kl-1,m=0);const p=m>1e-4?d+1:-1;this.assign(d,p,s);const g=lu(u.h,this.dpr);this.rigs.forEach(O=>O.setPx(g));const v=_t.pointer;this.camera.position.set(v.x*.3,v.y*.16,12),this.camera.lookAt(0,0,0),this.push.x=v.x*u.visW*.5,this.push.y=v.y*u.visH*.5;for(const O of[this.bgA,this.bgB])O.uniforms.uRes.value.set(s.w,s.h),O.uniforms.uTime.value=e,O.uniforms.uMouse.value.set(v.x,v.y);const _=d===0&&p<0?_t.intro:1;this.bgA.uniforms.uWordIn.value=Wt(_,.25,1),this.bgA.uniforms.uShadow.value=Wt(_,.3,.6);const x=this.rigs[d];x.setTime(e);const b=m>=Xa,E=p<0&&_>=1?_t.hero.pull:0,M=Math.abs(E)>.015;this.poseArrive(d,_,e,i);const S=Wt(m,0,Xa);S>0&&(x.group.scale.x*=1+.07*va(S),x.group.scale.y*=1-.11*va(S),x.group.position.x+=Math.sin(e*70)*.012*S),x.whole.opacity=b||M?0:1;const N=Uo(Wt(m,Xa,.62)),U=M?Math.abs(E)*x.objH*.2:b?Wt(m,Xa,.2)*x.objH*.25:0;if(this.poseHalves(d,U,N,e,b||M),b||M){const O=(U*2+N*u.visW*1.2)/x.objH;x.strands.update((L,P)=>x.anchor(0,L,P),(L,P)=>x.anchor(1,L,P),x.objH,O,e,this.camera,1-Wt(m,.4,.6))}else x.strands.mesh.visible=!1;x.shadow.uniforms.uOpacity.value*=1-Wt(m,Xa,.3),this.bgA.uniforms.uShadow.value*=1-Wt(m,Xa,.3),this.poseBits(d,_,Wt(m,Xa,.6),e);const T=this.pastryY,z=this.pastryX;for(d===this.lastA&&this.lastU<Xa&&m>=Xa&&!_t.reduced&&this.burst.spawn(80,z,T,x.whole.amp*.4,{speed:6,up:2.5,size:x.objH*.1,jitter:[x.objH*.1,x.objH*.3,.2],crumbs:.45,life:1.8}),p<0&&Math.abs(this.lastPull)<.05&&Math.abs(E)>=.05&&this.burst.spawn(16,z,T,x.whole.amp*.4,{speed:2.5,up:1.5,size:x.objH*.08,jitter:[.05,x.objH*.3,.1]}),p<0&&_>=1&&this.lastE<1&&!_t.reduced&&this.burst.spawn(18,z,T-x.objH*.45,.4,{speed:2.6,up:1.2,size:x.objH*.07,jitter:[x.whole.width*.35,.05,.3],life:1.2});_t.hero.crunch.length;){const O=_t.hero.crunch.shift(),L=this.toWorld(O.x,O.y,s);O.kind==="crunch"?(x.sqV+=2.6,this.burst.spawn(28,L.x,L.y,x.whole.amp*.5,{speed:4,up:2.2,size:x.objH*.085,jitter:[.1,.1,.2],crumbs:.5})):this.burst.spawn(3,L.x,L.y,x.whole.amp*.5,{speed:1,up:.5,size:x.objH*.07,jitter:[.2,.1,.1]})}if(_t.hero.hover>.5&&p<0&&!_t.reduced&&(this.shedT+=i,this.shedT>.35)){this.shedT=0;const O=Math.random()*2-1;this.burst.spawn(1,z+O*x.whole.width*.35,T+x.objH*(.1+Math.random()*.25),x.whole.amp*.5,{speed:.6,up:.2,size:x.objH*.07,jitter:[.05,.05,.05],life:2.2})}if(this.lastU=m,this.lastA=d,this.lastPull=E,this.lastE=p<0?_:1,p>=0){const O=He(-.06,1.18,yn(Wt(m,.13,.6))),L=He(-.3,1.32,yn(Wt(m,.5,.97))),P=this.flood.uniforms;P.uRes.value.set(s.w,s.h),P.uOrigin.value.set(.5+z/u.visW,.5+T/u.visH),P.uTime.value=e,P.uLead.value=O,P.uReveal.value=L,P.uFlowT.value=m*3+e*.05,this.bgB.uniforms.uReveal.value=L;const C=Wt(m,.55,1);this.bgB.uniforms.uWordIn.value=Wt(C,.25,1),this.bgB.uniforms.uShadow.value=Wt(C,.3,.6),this.rigs[p].setTime(e),this.poseArrive(p,C,e,i),this.poseBits(p,C,0,e),this.lastLand<.42&&C>=.42&&!_t.reduced&&this.burst.spawn(16,z,T-this.rigs[p].objH*.45,.4,{speed:2.6,up:1.2,size:this.rigs[p].objH*.07,jitter:[this.rigs[p].whole.width*.35,.05,.3],life:1.2}),this.lastLand=C}else this.lastLand=1;this.burst.update(i,this.camera),l.render(this.sceneA,this.camera),p>=0&&(l.clearDepth(),l.render(this.sceneB,this.camera),l.render(this.sceneF,this.camera)),l.clearDepth(),l.render(this.sceneT,this.camera)}pastryScreen(e){return this.v.set(this.pastryX,this.pastryY,0).project(this.camera),{x:e.x+(this.v.x*.5+.5)*e.w,y:e.y+(.5-this.v.y*.5)*e.h}}}const Qe=3,xn=.2,Xl=.17,B3=new et(-.45,.85,.4).normalize(),uu=`
uniform vec3 uKeyDir;
vec3 shade(vec3 alb, vec3 n, vec3 w, float gloss, float spec){
  vec3 L = normalize(uKeyDir);
  vec3 V = normalize(cameraPosition - w);
  float ndl = dot(n, L);
  float wrap = max(0.0, (ndl + 0.35)/1.35);
  vec3 key = vec3(1.0, 0.95, 0.86)*wrap*0.95;
  vec3 fill = vec3(0.62, 0.66, 0.78)*(0.32 + 0.18*n.y);
  vec3 col = alb*(key + fill);
  vec3 H = normalize(L + V);
  col += vec3(1.0, 0.96, 0.88)*pow(max(dot(n, H), 0.0), gloss)*spec;
  float fres = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 3.0);
  col += vec3(1.0, 0.92, 0.8)*fres*0.08;
  return col;
}
`,F3=`
varying vec3 vW;
void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }
`,H3=`
uniform vec4 uShadow;   // centre x, z, half w, half d
uniform float uShadowK;
uniform vec3 uFocus;
${Xi}
${uu}
varying vec3 vW;
void main(){
  vec2 q = vW.xz;
  // dark walnut, grain along x
  float g = fbm3(vec2(q.x*0.22, q.y*3.2 + fbm3(q*0.3)*2.0));
  float rings = 0.5 + 0.5*sin(q.y*9.0 + g*14.0);
  vec3 wood = mix(vec3(0.14, 0.075, 0.04), vec3(0.3, 0.17, 0.09), g*0.8 + rings*0.25);
  wood *= 0.9 + 0.1*vnoise(q*vec2(1.0, 40.0));
  // flour: a dusting that thickens toward the dough, and loose specks
  float r = length(q - uFocus.xz);
  // a thin, powdery dusting: sparse drifts near the dough, broken up by a fine texture, never clouds
  float drift = smoothstep(0.58, 0.85, fbm3(q*0.55 + 3.0))*smoothstep(6.5, 1.5, r);
  float powder = 0.45 + 0.55*fbm3(q*7.0 + 11.0);
  float dust = drift*powder;
  // loose specks: only near the slab, and faded out where the noise would alias (far away / grazing)
  float fw = fwidth(q.x*70.0) + fwidth(q.y*70.0);
  float speck = smoothstep(0.9, 0.985, vnoise(q*70.0))*smoothstep(7.0, 2.0, r)*(1.0 - smoothstep(0.4, 1.2, fw));
  vec3 alb = mix(wood, vec3(0.93, 0.9, 0.84), clamp(dust*0.32 + speck*0.35, 0.0, 0.6));
  vec3 col = shade(alb, vec3(0.0, 1.0, 0.0), vW, 30.0, 0.03);
  // soft shadow of whatever sits on the board
  vec2 sd = max(abs(q - uShadow.xy) - uShadow.zw, 0.0);
  float sh = exp(-dot(sd, sd)*2.2)*smoothstep(-0.2, 0.6, length(max(uShadow.zw - abs(q - uShadow.xy), 0.0)) + 0.4);
  col *= 1.0 - 0.55*uShadowK*sh;
  // light pool + falloff, then the bench melts into the dark of the room (no visible board edge, no horizon line)
  col *= 0.6 + 0.55*exp(-r*r*0.012);
  col = mix(vec3(0.0116, 0.0048, 0.0024), col, exp(-pow(max(r - 7.0, 0.0)*0.085, 2.0)));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`,G3=`
uniform vec3 uSize;
uniform vec4 uFold;    // angle left, angle right, radius left, radius right
uniform vec2 uHinge;   // hinge x left, right (local, world units)
uniform vec2 uPin;     // ridge x, amount
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying float vFace;
void main(){
  vec3 p = position*uSize;
  vec3 n = normal;
  vFace = n.y > 0.5 ? 0.0 : (n.y < -0.5 ? 1.0 : 2.0);
  vL = position;
  float ridge = uPin.y*exp(-pow((p.x - uPin.x)/0.45, 2.0));
  if (position.y > 0.0) p.y += ridge*uSize.y;
  float yl = p.y;
  if (p.x < uHinge.x && uFold.x > 0.0) {
    float s = uHinge.x - p.x, R = uFold.z, th = uFold.x;
    float ph = min(s/R, th);
    vec2 P = vec2(uHinge.x - R*sin(ph), R - R*cos(ph));
    vec2 Tg = vec2(-cos(ph), sin(ph));
    vec2 Nm = vec2(sin(ph), cos(ph));
    P += max(0.0, s - th*R)*Tg;
    p.xy = P + yl*Nm;
    n.xy = (-n.x)*Tg + n.y*Nm;
  } else if (p.x > uHinge.y && uFold.y > 0.0) {
    float s = p.x - uHinge.y, R = uFold.w, th = uFold.y;
    float ph = min(s/R, th);
    vec2 P = vec2(uHinge.y + R*sin(ph), R - R*cos(ph));
    vec2 Tg = vec2(cos(ph), sin(ph));
    vec2 Nm = vec2(-sin(ph), cos(ph));
    P += max(0.0, s - th*R)*Tg;
    p.xy = P + yl*Nm;
    n.xy = n.x*Tg + n.y*Nm;
  }
  vec4 w = modelMatrix*vec4(p, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix)*n);
  gl_Position = projectionMatrix*viewMatrix*w;
}
`,V3=`
uniform sampler2D uDough;
uniform sampler2D uButter;
uniform sampler2D uLayersTex;
uniform vec3 uSize;
uniform float uLayers;
uniform float uCut;        // 0…1 progress of the zigzag cut along x
uniform vec4 uZig;         // x0, base width, apex z (far), base z (near)
uniform float uHole;       // the lifted triangle leaves a hole (0/1)
uniform float uOpacity;
${Xi}
${uu}
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying float vFace;
void main(){
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 dough = vec3(0.93, 0.85, 0.66);
  vec3 butter = vec3(0.98, 0.84, 0.36);
  vec3 alb;
  float gloss = 20.0, spec = 0.05;
  vec2 tuv = (vL.xz + 0.5)*uSize.xz/3.2;
  if (vFace < 1.5) {
    vec3 tx = texture2D(uDough, tuv).rgb;
    alb = tx*vec3(1.02, 1.0, 0.96);
    if (vFace > 0.5) alb *= 0.85;
    // flour on top
    // (rotated fbm, not thresholded value noise: that shows its lattice as little white squares)
    vec2 ru = mat2(0.8, -0.6, 0.6, 0.8)*tuv;
    float fl = smoothstep(0.6, 0.88, fbm3(ru*7.0 + 2.0))*0.22 + smoothstep(0.86, 0.98, vnoise(mat2(0.6, 0.8, -0.8, 0.6)*tuv*140.0))*0.18;
    alb = mix(alb, vec3(0.97, 0.95, 0.9), fl*step(vFace, 0.5));
    if (vFace < 0.5) {
      // the zigzag cut: a dark groove behind the wheel
      vec2 q = vec2(vL.x*uSize.x, vL.z*uSize.z);
      float x0 = uZig.x, bw = uZig.y, zf = uZig.z, zn = uZig.w;
      float u = (q.x - x0)/bw;
      float tri = abs(fract(u) - 0.5)*2.0;            // 1 at the near-base corners, 0 at the apexes
      float zz = mix(zf, zn, tri);
      float slope = 2.0*(zn - zf)/bw;
      float d = abs(q.y - zz)/sqrt(1.0 + slope*slope);
      float cutX = mix(-uSize.x*0.5 - 0.2, uSize.x*0.5 + 0.2, uCut);
      float groove = smoothstep(0.035, 0.0, d)*step(q.x, cutX);
      alb *= 1.0 - 0.6*groove;
      // the lifted triangle: board shows through, with a thin dark rim
      float inside = step(abs(q.x - (x0 + bw*0.5)), bw*0.5*(q.y - zf)/(zn - zf))*step(zf, q.y)*step(q.y, zn);
      if (uHole > 0.5 && inside > 0.5) discard;
    }
  } else {
    // a cut edge: exactly 2N + 1 bands, dough and butter
    float nb = 2.0*uLayers + 1.0;
    float b = (vL.y + 0.5)*nb;
    float aa = fwidth(b)*3.1416*0.9 + 1e-3;
    float isB = smoothstep(aa, -aa, sin(b*3.1416));
    if (uLayers < 0.5) isB = 0.0;
    vec2 luv = vec2((vL.x + vL.z)*uSize.x*0.25, vL.y*0.5 + 0.5);
    float lt = dot(texture2D(uLayersTex, luv).rgb, vec3(0.333));
    vec3 bt = texture2D(uButter, luv*2.0).rgb;
    alb = mix(dough*(0.82 + 0.3*lt), mix(butter, bt, 0.45), isB);
    gloss = mix(18.0, 60.0, isB);
    spec = mix(0.03, 0.2, isB);
    alb *= 0.92 + 0.08*vnoise(vec2(vL.x*40.0 + vL.z*40.0, b*0.5));
  }
  vec3 col = shade(alb, n, vW, gloss, spec);
  // a little contact darkening at the bottom
  col *= mix(0.78, 1.0, smoothstep(-0.5, -0.2, vL.y)*step(1.5, vFace) + step(vFace, 1.5));
  gl_FragColor = vec4(col, uOpacity);
  #include <colorspace_fragment>
}
`,k3=`
varying vec3 vN;
varying vec3 vW;
varying vec3 vO;
varying vec2 vUv;
void main(){
  vec4 w = modelMatrix*vec4(position, 1.0);
  vW = w.xyz;
  vO = position;
  vUv = uv;
  vN = normalize(mat3(modelMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*w;
}
`,X3=`
uniform sampler2D uMap;
uniform float uKind;     // 0 butter, 1 beech, 2 dark wood, 3 steel
uniform float uOpacity;
${Xi}
${uu}
varying vec3 vN;
varying vec3 vW;
varying vec3 vO;
varying vec2 vUv;
void main(){
  vec3 n = normalize(vN);
  vec3 alb; float gloss = 30.0, spec = 0.1;
  if (uKind < 0.5) {
    alb = texture2D(uMap, vUv*0.9 + 0.05).rgb*vec3(1.02, 1.0, 0.9);
    gloss = 70.0; spec = 0.35;
  } else if (uKind < 2.5) {
    // wood grain along the cylinder axis (local y)
    float g = fbm3(vec2(vO.y*1.5, atan(vO.x, vO.z)*2.0 + fbm3(vO.xz*3.0)));
    float r = 0.5 + 0.5*sin(vO.y*3.0 + g*12.0);
    alb = uKind < 1.5 ? mix(vec3(0.78, 0.6, 0.38), vec3(0.88, 0.72, 0.5), g*0.7 + r*0.3) : mix(vec3(0.2, 0.1, 0.05), vec3(0.34, 0.18, 0.09), g);
    gloss = 24.0; spec = 0.12;
  } else {
    vec3 V = normalize(cameraPosition - vW);
    vec3 R = reflect(-V, n);
    float env = smoothstep(-0.2, 0.8, R.y)*0.7 + 0.25*smoothstep(0.6, 1.0, abs(R.x));
    alb = mix(vec3(0.35, 0.36, 0.38), vec3(0.95, 0.95, 0.97), env);
    gloss = 90.0; spec = 0.6;
  }
  vec3 col = shade(alb, n, vW, gloss, spec);
  gl_FragColor = vec4(col, uOpacity);
  #include <colorspace_fragment>
}
`,q3=`
attribute float aIdx;
uniform vec3 uSize;     // w, sheet thickness, d
uniform float uSpread;
uniform float uCount;
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying float vIdx;
void main(){
  float i = aIdx;
  float c = (uCount - 1.0)*0.5;
  vec3 p = position*uSize;
  float fan = (i - c)/c;
  float a = fan*0.05*uSpread;
  p.xy = mat2(cos(a), sin(a), -sin(a), cos(a))*p.xy;
  p += vec3(fan*0.35*uSpread, uSize.y*(i + 0.5) + i*uSpread*0.24, -fan*0.25*uSpread);
  vec4 w = modelMatrix*vec4(p, 1.0);
  vW = w.xyz;
  vec3 n = normal;
  n.xy = mat2(cos(a), sin(a), -sin(a), cos(a))*n.xy;
  vN = normalize(mat3(modelMatrix)*n);
  vL = position;
  vIdx = i;
  gl_Position = projectionMatrix*viewMatrix*w;
}
`,W3=`
uniform sampler2D uDough;
uniform vec3 uSize;
${Xi}
${uu}
varying vec3 vN;
varying vec3 vW;
varying vec3 vL;
varying float vIdx;
void main(){
  vec3 n = normalize(vN);
  vec3 dough = texture2D(uDough, (vL.xz + 0.5)*uSize.xz/3.2 + vIdx*0.13).rgb;
  vec3 butter = vec3(0.98, 0.8, 0.28);
  // the 27 alternate: dough, butter, dough… so the fanned stack reads as laminated, not as one card repeated
  float bSheet = mod(vIdx, 2.0);
  float isB = bSheet > 0.5 ? 0.85 : (n.y > 0.9 ? 0.12 : smoothstep(0.6, 0.66, vL.y + 0.5)*0.7);
  vec3 alb = mix(dough*mix(0.97, 0.9, step(0.5, 1.0 - bSheet)), butter, isB);
  // the lower sheets sit in the shade of the ones above
  alb *= mix(0.72, 1.0, vIdx/26.0);
  alb *= 0.95 + 0.05*vnoise(vL.xz*30.0 + vIdx);
  vec3 col = shade(alb, n, vW, mix(20.0, 70.0, isB), mix(0.03, 0.3, isB));
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`,Y3=`
uniform vec2 uSize;      // base width, length (base → tip)
uniform float uRoll;     // rolled length
uniform float uCore;     // core radius
uniform float uPitch;    // radius gained per turn
varying vec2 vUv;
varying vec3 vN;
varying vec3 vW;
void main(){
  vUv = uv;
  float s = uv.y*uSize.y;            // distance from the base along the sheet
  vec3 p = vec3((uv.x - 0.5)*uSize.x*mix(1.0, 0.92, step(s, uRoll)), s, 0.0);
  vec3 n = vec3(0.0, 0.0, 1.0);
  if (s < uRoll) {
    float b = uPitch/6.2832;
    float Rout = sqrt(uCore*uCore + b*2.0*uRoll);
    float a = uRoll - s;               // arc length back from the contact point
    float disc = max(Rout*Rout - 2.0*b*a, uCore*uCore*0.25);
    float beta = (Rout - sqrt(disc))/max(b, 1e-4);
    float r = Rout - b*beta;
    vec2 C = vec2(uRoll, Rout);
    vec2 P = C + r*vec2(-sin(beta), -cos(beta));
    p.y = P.x;
    p.z = P.y;
    n = normalize(vec3(0.0, sin(beta), cos(beta)));
  }
  p.y -= uSize.y*0.5;
  vec4 w = modelMatrix*vec4(p, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix)*n);
  gl_Position = projectionMatrix*viewMatrix*w;
}
`,j3=`
uniform sampler2D uMap;
uniform float uOpacity;
${Xi}
${uu}
varying vec2 vUv;
varying vec3 vN;
varying vec3 vW;
void main(){
  vec4 c = texture2D(uMap, vUv);
  float a = c.a*uOpacity;
  if (a < 0.4) discard;
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) { n = -n; c.rgb *= 0.86; }
  vec3 col = shade(c.rgb, n, vW, 24.0, 0.05);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}
`,Z3=`
attribute vec4 aSeed;
uniform float uPuff;
uniform float uScale;
uniform float uPx;
varying float vA;
void main(){
  vec3 dir = normalize(aSeed.xyz - 0.5);
  float k = 1.0 - pow(1.0 - uPuff, 3.0);
  vec3 p = dir*k*uScale*(0.4 + aSeed.w) + vec3(0.0, k*uScale*0.25*aSeed.w, 0.0);
  vec4 mv = modelViewMatrix*vec4(p, 1.0);
  gl_Position = projectionMatrix*mv;
  gl_PointSize = (0.2 + 0.5*aSeed.w)*uScale*(0.6 + k)/(-mv.z)*uPx;
  vA = (1.0 - uPuff)*smoothstep(0.0, 0.08, uPuff)*(0.4 + 0.6*aSeed.w);
}
`,K3=`
varying float vA;
void main(){
  vec2 q = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.0, length(q))*vA*0.6;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vec3(0.98, 0.97, 0.94), a);
}
`,Q3=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,J3=`
uniform sampler2D uRaw;
uniform sampler2D uBaked;
uniform sampler2D uDepth;
uniform vec2 uRes;
uniform float uTime;
uniform float uBake;
uniform float uMatch;    // 1 when the baked photo lines up with the raw one
uniform float uIn;
uniform vec2 uMouse;
uniform float uZoom;
${Xi}
varying vec2 vUv;
void main(){
  // cover-fit the 3:2 photo
  float a = uRes.x/uRes.y, ia = 1.5;
  vec2 uv = vUv - 0.5;
  if (a > ia) uv.y *= ia/a; else uv.x *= a/ia;
  uv /= uZoom;
  uv += 0.5;
  float t = uTime;
  float d = texture2D(uDepth, uv).r;
  // depth parallax with the pointer, and the croissants rise as they bake (near pixels move up)
  uv += uMouse*vec2(-0.008, -0.006)*(d - 0.4);
  uv.y -= smoothstep(0.45, 0.85, d)*uBake*0.012;
  // heat haze, strongest low in the frame
  vec2 hz = vec2(fbm3(vec2(uv.x*14.0, uv.y*9.0 - t*1.6)), fbm3(vec2(uv.x*14.0 + 4.0, uv.y*9.0 - t*1.4))) - 0.5;
  uv += hz*0.0035*(0.4 + uBake)*smoothstep(1.0, 0.2, uv.y);
  vec3 raw = texture2D(uRaw, uv).rgb;
  vec3 col = raw;
  // bake front: from the edges of the tray toward the middle, uneven
  vec2 c = (uv - vec2(0.5, 0.45))*vec2(1.5, 1.0);
  float rr = length(c) - 0.3*fbm3(uv*6.0);
  float front = smoothstep(1.05 - uBake*1.5, 1.3 - uBake*1.5, rr);
  float bk = clamp(front, 0.0, 1.0)*smoothstep(0.0, 0.15, uBake);
  if (uMatch > 0.5) {
    col = mix(raw, texture2D(uBaked, uv).rgb, bk);
  } else {
    // no matching photo yet: brown the pale dough toward amber crust, the parchment a little
    float lum = dot(raw, vec3(0.299, 0.587, 0.114));
    // dough = bright and saturated (r ≫ b); parchment and steel are duller, so they only warm a little
    // (raw is linear here: dough ≈ lum 0.6, r − b ≈ 0.65; parchment ≈ lum 0.33)
    float pale = smoothstep(0.32, 0.58, lum)*smoothstep(0.18, 0.36, raw.r - raw.b)*mix(0.75, 1.0, smoothstep(0.25, 0.6, d));
    // deep laminated crust: dark mahogany in the folds, amber on the ridges (a little lighter where it catches light)
    // (linear: sRGB ≈ (165, 85, 25) in the body, (230, 150, 60) on the ridges, near-black mahogany in the folds)
    vec3 crust = mix(vec3(0.12, 0.032, 0.005), vec3(0.6, 0.19, 0.032), smoothstep(0.3, 0.85, lum));
    crust = mix(crust, vec3(0.86, 0.46, 0.12), smoothstep(0.78, 0.98, lum)*0.65);
    // the parchment only toasts a little, so the pastry separates from the tray
    vec3 baked = mix(raw*vec3(0.98, 0.9, 0.8), crust*(0.85 + 0.25*lum), pale);
    // caramelised ridges
    baked *= 1.0 - 0.18*pale*smoothstep(0.55, 0.8, fbm3(uv*vec2(60.0, 30.0)));
    col = mix(raw, baked, bk);
  }
  // the element glow, flickering, top of the cavity; the oven lamp warms the whole frame as it bakes
  float flick = 0.85 + 0.15*sin(t*7.0)*sin(t*2.3 + 1.0);
  col += vec3(1.0, 0.38, 0.08)*smoothstep(0.82, 1.0, vUv.y)*0.22*flick*(0.4 + uBake);
  col *= mix(vec3(1.0), vec3(1.07, 0.98, 0.86), uBake);
  col *= 1.0 - 0.35*smoothstep(0.5, 1.2, length((vUv - 0.5)*vec2(a, 1.0)));
  col += (h21(vUv*uRes + fract(t*7.0)*100.0) - 0.5)*0.02;
  gl_FragColor = vec4(col, uIn);
  #include <colorspace_fragment>
}
`,rf=[{p:0,elev:44,az:-20,dist:17,ty:0,tz:0},{p:.1,elev:40,az:-12,dist:15.5,ty:0,tz:0},{p:.55,elev:38,az:14,dist:16,ty:0,tz:0},{p:.6,elev:20,az:26,dist:29,ty:3,tz:0},{p:.69,elev:16,az:34,dist:28,ty:3,tz:0},{p:.72,elev:60,az:0,dist:15,ty:0,tz:.2},{p:.77,elev:58,az:0,dist:14,ty:0,tz:.3},{p:.8,elev:34,az:-8,dist:8.5,ty:.4,tz:1},{p:.84,elev:26,az:0,dist:8.8,ty:.6,tz:1},{p:.86,elev:10,az:0,dist:9.5,ty:1,tz:1},{p:1,elev:9,az:0,dist:9,ty:1,tz:1}];class $3{constructor(e){F(this,"camera",new di(30,1,.1,200));F(this,"scene",new Vi);F(this,"ovenScene",new Vi);F(this,"dpr",1);F(this,"board");F(this,"slab");F(this,"slabG",new pn);F(this,"butter");F(this,"pin",new pn);F(this,"pinRoll",new pn);F(this,"wheel",new pn);F(this,"wheelDisc",new pn);F(this,"sheets");F(this,"tri");F(this,"triG",new pn);F(this,"puff");F(this,"raw");F(this,"rawG",new pn);F(this,"oven");F(this,"keyU",{uKeyDir:{value:B3.clone()}});F(this,"v",new et);F(this,"info",{layers:0,phase:"lock",bake:0,labels:[]});const i=(M,S=null)=>new ln({uniforms:{...this.keyU,uMap:{value:S},uKind:{value:M},uOpacity:{value:1}},vertexShader:k3,fragmentShader:X3});this.board=new De(new Yn(400,400),new ln({uniforms:{...this.keyU,uShadow:{value:new ke(0,0,4,1.5)},uShadowK:{value:1},uFocus:{value:new et}},vertexShader:F3,fragmentShader:H3})),this.board.rotation.x=-Math.PI/2,this.scene.add(this.board),this.slab=new De(new Gi(1,1,1,160,2,6),new ln({uniforms:{...this.keyU,uSize:{value:new et(3*Qe,xn,Qe)},uFold:{value:new ke},uHinge:{value:new ue(-Qe/2,Qe/2)},uPin:{value:new ue(0,0)},uDough:{value:e.tex.dough},uButter:{value:e.tex.butter},uLayersTex:{value:e.tex.layers},uLayers:{value:0},uCut:{value:0},uZig:{value:new ke},uHole:{value:0},uOpacity:{value:1}},vertexShader:G3,fragmentShader:V3,side:oi})),this.slab.frustumCulled=!1,this.slabG.add(this.slab),this.scene.add(this.slabG),this.butter=new De(new Gi(Qe*.86,Xl,Qe*.86),i(0,e.tex.butter)),this.scene.add(this.butter);const s=new De(new gr(.36,.36,Qe*1.35,48,1),i(1)),l=new De(new gr(.15,.17,1,24),i(2)),u=l.clone();l.position.y=Qe*.675+.5,u.position.y=-2.5250000000000004,this.pinRoll.add(s,l,u),this.pinRoll.rotation.x=Math.PI/2,this.pin.add(this.pinRoll),this.scene.add(this.pin);const h=new De(new gr(.5,.5,.045,64),i(3));h.rotation.x=Math.PI/2,this.wheelDisc.add(h);const d=new De(new Gi(.08,.7,.16),i(3));d.position.set(.25,.4,0),d.rotation.z=-.6;const m=new De(new gr(.11,.13,1.5,20),i(1));m.position.set(.95,1.25,0),m.rotation.z=-.9,this.wheel.add(this.wheelDisc,d,m),this.scene.add(this.wheel);const p=new Gi(1,1,1);this.sheets=new aT(p,new ln({uniforms:{...this.keyU,uSize:{value:new et(3*Qe,xn/27,Qe)},uSpread:{value:0},uCount:{value:27},uDough:{value:e.tex.dough}},vertexShader:q3,fragmentShader:W3}),27);const g=new Float32Array(27).map((M,S)=>S);p.setAttribute("aIdx",new No(g,1));for(let M=0;M<27;M++)this.sheets.setMatrixAt(M,new cn);this.sheets.frustumCulled=!1,this.scene.add(this.sheets);const v=e.rel["dough-triangle"];this.tri=new De(new Yn(1,1,4,140),new ln({uniforms:{...this.keyU,uMap:{value:v.map},uSize:{value:new ue(1,1)},uRoll:{value:0},uCore:{value:.08},uPitch:{value:.05},uOpacity:{value:1}},vertexShader:Y3,fragmentShader:j3,side:oi})),this.tri.frustumCulled=!1,this.triG.add(this.tri),this.scene.add(this.triG);const _=160,x=au(41),b=new Float32Array(_*4).map(()=>x()),E=new ki;E.setAttribute("position",new qn(new Float32Array(_*3),3)),E.setAttribute("aSeed",new qn(b,4)),this.puff=new uT(E,new ln({uniforms:{uPuff:{value:0},uScale:{value:1.6},uPx:{value:800}},vertexShader:Z3,fragmentShader:K3,transparent:!0,depthWrite:!1})),this.puff.frustumCulled=!1,this.scene.add(this.puff),this.raw=new na(e.rel["raw-croissant"],.3),this.rawG.add(this.raw.mesh),this.scene.add(this.rawG),this.oven=new De(new Yn(2,2),new ln({uniforms:{uRaw:{value:e.tex.ovenRaw},uBaked:{value:e.tex.ovenBaked},uDepth:{value:e.depth.ovenRaw},uRes:{value:new ue(1,1)},uTime:{value:0},uBake:{value:0},uMatch:{value:1},uIn:{value:0},uMouse:{value:new ue},uZoom:{value:1}},vertexShader:Q3,fragmentShader:J3,transparent:!0,depthTest:!1,depthWrite:!1})),this.oven.frustumCulled=!1,this.ovenScene.add(this.oven)}cameraAt(e,i){let s=0;for(;s<rf.length-2&&e>rf[s+1].p;)s++;const l=rf[s],u=rf[s+1],h=oE(Wt(e,l.p,u.p)),d=Io.degToRad(He(l.elev,u.elev,h)),m=Io.degToRad(He(l.az,u.az,h)+_t.pointer.x*3),p=He(l.dist,u.dist,h)*Math.max(1,1.45/Math.max(.55,i)),g=He(l.ty,u.ty,h),v=He(l.tz,u.tz,h);this.camera.position.set(Math.sin(m)*Math.cos(d)*p,g+Math.sin(d)*p,v+Math.cos(m)*Math.cos(d)*p),this.camera.lookAt(0,g,v)}poseSlab(e){const i=this.slab.material.uniforms,s=i.uSize.value,l=i.uFold.value,u=i.uHinge.value,h=i.uPin.value;l.set(0,0,xn/2,xn),h.set(0,0);let d=3*Qe,m=xn,p=0,g=0,v=0,_=0;this.butter.visible=!1;let x="lock";const b=(T,z,O,L)=>{const P=yn(Wt(e,T,T+(z-T)*.22)),C=yn(Wt(e,T+(z-T)*.22,z));d=Qe*(1+2*C),m=He(L,xn,C),p=O,g=(1-P)*-Math.PI/2,v=Wt(e,T+(z-T)*.15,T+(z-T)*.25)*(1-Wt(e,z-(z-T)*.08,z)),_=He(-d/2-.5,d/2+.6,C),h.set(_+.55,.35*v*(C>0&&C<1?1:0)),x="roll"},E=(T,z,O)=>{d=3*Qe,m=xn,p=O;const L=yn(Wt(e,T,T+(z-T)*.5)),P=yn(Wt(e,T+(z-T)*.42,z));l.set(L*Math.PI,P*Math.PI,xn/2,xn),x="fold"};if(e<.1){d=3*Qe,m=xn,p=0;const T=Uo(Wt(e,0,.04));this.butter.visible=!0,this.butter.position.set(He(Qe*2.6,0,T),xn+Xl/2+(1-T)*.6,0),this.butter.rotation.set(0,(1-T)*.5,0);const z=yn(Wt(e,.042,.07)),O=yn(Wt(e,.066,.097));l.set(z*Math.PI,O*Math.PI,(xn+Xl)/2,xn+Xl/2),x="lock"}else e<.17?b(.1,.17,1,3*xn+Xl):e<.24?E(.17,.24,1):e<.31?b(.24,.31,3,3*xn):e<.38?E(.31,.38,3):e<.45?b(.38,.45,9,3*xn):e<.52?E(.45,.52,9):e<.6?b(.52,.6,27,3*xn):(d=3*Qe*He(1,1.18,yn(Wt(e,.7,.73))),m=xn,p=27,x="explode");s.set(d,m,Qe),u.set(-d/6,d/6),this.slabG.position.set(0,m/2,0),this.slabG.rotation.y=g,i.uLayers.value=p,this.pin.visible=v>.01,this.pin.position.set(_,m+.36+(1-v)*1.2+(h.y>0?.05:0),0),this.pinRoll.rotation.y=-_/.36,this.info.phase=x,this.info.layers=x==="fold"&&l.y>2.8?p*3:x==="lock"&&l.y>2.8?1:p;const M=this.board.material.uniforms.uShadow.value,S=Math.abs(Math.cos(g)),N=Math.abs(Math.sin(g)),U=x==="fold"?d*He(.5,1/6,(l.x+l.y)/(2*Math.PI)):d/2;M.set(0,0,U*S+Qe/2*N,Qe/2*S+U*N)}frame(e,i,s,l){const u=un(_t.turns.p);this.camera.aspect=s.w/s.h,this.camera.updateProjectionMatrix(),this.cameraAt(u,this.camera.aspect);const h=u<.6||u>.7&&u<.86;this.poseSlab(u);const d=yn(Wt(u,.6,.65)),m=yn(Wt(u,.67,.7)),p=d*(1-m)*1,g=u>=.6&&u<=.7;if(this.sheets.visible=g,this.sheets.material.uniforms.uSpread.value=p,this.slab.visible=h&&!g,this.info.labels=[],g)for(const T of[0,13,26]){const O=(T-13)/13;this.v.set(3*Qe*.5+O*.35*p,xn/27*(T+.5)+T*p*.24,-O*.25*p).project(this.camera),this.info.labels.push({x:s.x+(this.v.x*.5+.5)*s.w,y:s.y+(.5-this.v.y*.5)*s.h,on:Wt(p,.6,1)})}const v=this.slab.material.uniforms,_=v.uSize.value.x,x=Qe*.66;v.uZig.value.set(-x*.5,x,-Qe/2+.05,Qe/2-.05);const b=yn(Wt(u,.725,.77));if(v.uCut.value=u>=.7?b:0,v.uHole.value=u>=.775?1:0,this.wheel.visible=u>.715&&u<.785,this.wheel.visible){const T=He(-_/2-.2,_/2+.2,b),z=(T+x*.5)/x,O=Math.abs((z%1+1)%1-.5)*2,L=He(-Qe/2+.05,Qe/2-.05,O),P=1-Wt(u,.715,.728)+Wt(u,.772,.785);this.wheel.position.set(T,xn+.5+P*1.5,L),this.wheelDisc.rotation.z=-T/.5,this.wheel.rotation.y=Math.atan2(L-He(-Qe/2,Qe/2,O),1)*.3}u>=.7&&u<.86&&(this.slabG.rotation.y=0);const E=u>.773&&u<.86;if(this.triG.visible=E,E){const T=this.tri.material.uniforms,z=Qe-.1;T.uSize.value.set(x,z);const O=yn(Wt(u,.775,.79)),L=yn(Wt(u,.79,.835));T.uRoll.value=L*z,T.uPitch.value=.07,T.uCore.value=.1,this.triG.position.set(0,xn+.02+O*.5,He(0,.6,O)),this.triG.rotation.set(-Math.PI/2+O*.2,0,0),this.tri.material.uniforms.uOpacity.value=1-Wt(u,.84,.85)}const M=Wt(u,.835,.875);this.puff.visible=M>0&&M<1,this.puff.material.uniforms.uPuff.value=M,this.puff.material.uniforms.uPx.value=s.h*this.dpr*1.2,this.puff.position.set(0,.9,1);const S=u>.845;if(this.rawG.visible=S&&u<.905,S){const T=yn(Wt(u,.85,.885)),z=1+Math.sin(e*1.6)*.012,O=1.6*(1+.2*T)*z;this.raw.setHeight(O),this.raw.opacity=Wt(u,.845,.855),this.raw.uniforms.uPx.value=lu(s.h,this.dpr),this.rawG.position.set(0,O*.42,1),this.rawG.rotation.set(-.12,_t.pointer.x*.15,0)}S&&this.board.material.uniforms.uShadow.value.set(0,1.05,this.raw.width*.34,.2),this.board.material.uniforms.uShadowK.value=S?.75*this.raw.uniforms.uOpacity.value:this.sheets.visible?.6:1,this.board.material.uniforms.uFocus.value.set(0,0,0);const N=Wt(u,.885,.905),U=this.oven.material.uniforms;this.info.bake=Wt(u,.905,.99),N>0&&(U.uRes.value.set(s.w,s.h),U.uTime.value=e,U.uBake.value=yn(this.info.bake),U.uIn.value=N,U.uZoom.value=He(1.12,1,Uo(Wt(u,.885,1))),U.uMouse.value.set(_t.pointer.x,_t.pointer.y)),N<1&&l.render(this.scene,this.camera),N>0&&l.render(this.ovenScene,this.camera),_t.labels.turns=this.info.labels}}const My='"Bricolage Grotesque", "Arial Narrow", sans-serif';class tC{constructor(e){F(this,"renderer");F(this,"assets");F(this,"hero");F(this,"turns");F(this,"cut");F(this,"box");F(this,"cards",[]);F(this,"targets",[]);F(this,"dpr",1);F(this,"maxDpr",1.75);F(this,"drewLast",!0);F(this,"last",0);F(this,"slow",0);F(this,"fast",0);F(this,"stop",null);F(this,"disposed",!1);F(this,"onPointer",e=>{_t.pointer.tx=e.clientX/window.innerWidth*2-1,_t.pointer.ty=-(e.clientY/window.innerHeight*2-1),_t.pointer.cx=e.clientX,_t.pointer.cy=e.clientY});F(this,"onResize",()=>this.resize());this.renderer=new JR({canvas:e,antialias:!0,alpha:!0,stencil:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Xn,this.renderer.toneMapping=Ka,this.maxDpr=Math.min(window.devicePixelRatio||1,window.innerWidth<760?1.5:1.75),this.dpr=this.maxDpr,this.resize()}async init(e){performance.mark("tg-init"),await Promise.race([document.fonts.load(uS(200,My)),new Promise(i=>setTimeout(i,2500))]),this.assets=await i3(this.renderer.capabilities.getMaxAnisotropy(),i=>e(i*.85)),!this.disposed&&(performance.measure("tg-assets","tg-init"),this.hero=new I3(this.assets,My),this.turns=new $3(this.assets),this.cut=new w3(this.assets),this.box=new S3(this.assets),this.cards=Array.from({length:Yl},(i,s)=>new b3(this.assets,s)),this.applyDpr(),e(.88),await this.warm(e),!this.disposed&&(performance.measure("tg-warm","tg-init"),this.refreshTargets(),window.addEventListener("pointermove",this.onPointer,{passive:!0}),window.addEventListener("resize",this.onResize),this.last=performance.now(),this.stop=Ps(i=>this.frame(i))))}async warm(e){const i=this.renderer,s=window.innerWidth,l=window.innerHeight,u={x:0,y:0,w:s,h:l},h={hero:_t.hero.pos,pull:_t.hero.pull,intro:_t.intro,turns:_t.turns.p,cut:_t.cut.p,cards:_t.cards.map(p=>p.hover),lid:_t.box.lid};i.setViewport(0,0,s,l),i.setScissor(0,0,2,2),i.setScissorTest(!0);const d=()=>new Promise(p=>setTimeout(p,0)),m=[];_t.intro=1;for(let p=0;p<Yl-1;p++)m.push(()=>{_t.hero.pos=p+.4,this.hero.frame(.5,.016,u,i),_t.hero.pos=p+.8,this.hero.frame(.6,.016,u,i),_t.hero.pos=p,this.hero.frame(.7,.016,u,i)});m.push(()=>{_t.hero.pull=.5,this.hero.frame(.8,.016,u,i),_t.hero.pull=0});for(const p of[.05,.2,.42,.65,.78,.87,.95])m.push(()=>(_t.turns.p=p,this.turns.frame(.5,.016,u,i)));for(const p of[.2,.5,.7,.95])m.push(()=>(_t.cut.p=p,this.cut.frame(.5,.016,u,i)));m.push(()=>{_t.box.lid=.5,this.box.frame(.5,.016,u,i)}),m.push(()=>{this.cards.forEach((p,g)=>{_t.cards[g].hover=1,p.frame(.5,.016,u,i)})});for(let p=0;p<m.length;p++){const g=performance.now();if(i.clear(!0,!0,!0),m[p](),i.getContext().finish(),performance.measure(`tgw ${p}`,{start:g,end:performance.now()}),e(.88+.12*(p+1)/m.length),await d(),this.disposed)return}_t.hero.pos=h.hero,_t.hero.pull=h.pull,_t.intro=h.intro,_t.turns.p=h.turns,_t.cut.p=h.cut,_t.box.lid=h.lid,_t.cards.forEach((p,g)=>p.hover=h.cards[g]),i.setScissorTest(!1),i.clear(!0,!0,!0)}refreshTargets(){const e=[];document.querySelectorAll("[data-stage]").forEach(i=>{const s=i.dataset.stage,l=Number(i.dataset.k??0),u=s==="hero"?this.hero:s==="turns"?this.turns:s==="cut"?this.cut:s==="box"?this.box:s==="card"?this.cards[l]:null;u&&e.push({kind:s,k:l,el:i,scene:u})}),this.targets=e}resize(){this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.refreshTargets()}applyDpr(){this.hero?.setDpr(this.dpr);for(const e of[this.turns,this.cut,this.box,...this.cards])e&&(e.dpr=this.dpr)}adapt(e){e>24?this.slow++:this.slow=Math.max(0,this.slow-1),e<14?this.fast++:this.fast=0,this.slow>45&&this.dpr>1?(this.dpr=Math.max(1,this.dpr-.25),this.slow=0,this.resize(),this.applyDpr()):this.fast>240&&this.dpr<this.maxDpr&&(this.dpr=Math.min(this.maxDpr,this.dpr+.25),this.fast=0,this.resize(),this.applyDpr())}frame(e){const i=Math.min(.05,Math.max(0,(e-this.last)/1e3));this.last=e;const s=e/1e3;this.adapt(i*1e3);const l=_t.pointer,u=1-Math.exp(-i*4);l.x+=(l.tx-l.x)*u,l.y+=(l.ty-l.y)*u,_t.ready&&(_t.intro=_t.reduced?1:Math.min(1,_t.intro+i/1.5)),_t.reduced?_t.hero.pos=_t.hero.target:_t.hero.pos=uE(_t.hero.pos,un(_t.hero.target,0,Yl-1),i,.62);const h=this.renderer,d=window.innerWidth,m=window.innerHeight,p=[];for(const g of this.targets){const v=g.el.getBoundingClientRect();v.bottom<=0||v.top>=m||v.right<=0||v.left>=d||v.width<2||v.height<2||p.push({tg:g,rect:v})}if(!(!p.length&&!this.drewLast)){h.setScissorTest(!1),h.clear(!0,!0,!0),this.drewLast=p.length>0;for(const{tg:g,rect:v}of p){const _=Math.max(0,v.left),x=Math.min(d,v.right),b=Math.max(0,v.top),E=Math.min(m,v.bottom);h.setViewport(v.left,m-v.bottom,v.width,v.height),h.setScissor(_,m-E,x-_,E-b),h.setScissorTest(!0),h.clear(!1,!0,!0),g.scene.frame(s,i,{x:v.left,y:v.top,w:v.width,h:v.height},h)}h.setScissorTest(!1)}}dispose(){this.disposed=!0,this.stop?.(),window.removeEventListener("pointermove",this.onPointer),window.removeEventListener("resize",this.onResize),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}}}function cS({className:o=""}){return q.jsx("svg",{className:o,viewBox:"0 0 30 24",fill:"currentColor","aria-hidden":!0,children:q.jsx("path",{fillRule:"evenodd",d:"M15 1.5c6.6 0 11.5 4.6 11.5 10.5S21.6 22.5 15 22.5 3.5 17.9 3.5 12 8.4 1.5 15 1.5Zm0 7c-2.3 0-4 1.6-4 3.5s1.7 3.5 4 3.5 4-1.6 4-3.5-1.7-3.5-4-3.5Z"})})}function eC(){return q.jsxs("a",{href:"#top",onClick:o=>(o.preventDefault(),df("#top")),className:"logo","aria-label":"Glazer Donuts home",children:[q.jsx(cS,{className:"h-[19px] w-auto"}),q.jsx("span",{className:"display logo-word",children:Ye.name})]})}function nC(){const[o,e]=Ce.useState(0);return Ce.useEffect(()=>Ry(()=>e(_t.box.slots.filter(i=>i>=0).length)),[]),o}function iC(){const o=nC();return q.jsxs("header",{className:"nav",children:[q.jsx(eC,{}),q.jsx("nav",{className:"nav-links","aria-label":"Main",children:Ye.nav.map(e=>q.jsx("a",{href:e.href,onClick:i=>(i.preventDefault(),df(e.href)),children:e.label},e.href))}),q.jsxs("div",{className:"nav-right",children:[q.jsxs("a",{href:"#box",className:"pill ghost nav-box",onClick:e=>(e.preventDefault(),df("#box")),children:[q.jsx("span",{children:"Box"}),q.jsx("span",{className:"mono nav-count",children:o},o)]}),q.jsxs("a",{href:Am,target:"_blank",rel:"noopener noreferrer",className:"pill solid nav-cta",children:[q.jsx("span",{children:"Order"}),q.jsx(_r,{})]})]})]})}function aC(){const o=Ce.useRef(null);return Ce.useEffect(()=>Ps(()=>{const e=o.current;if(!e)return;const i=document.documentElement.scrollHeight-window.innerHeight;e.style.transform=`scaleX(${i>0?window.scrollY/i:0})`}),[]),q.jsx("div",{ref:o,className:"progress","aria-hidden":!0})}const Ey="M78 4c36 0 66 14.8 66 33S114 70 78 70 12 55.2 12 37 42 4 78 4Zm0 24c-10 0-18 4-18 9s8 9 18 9 18-4 18-9-8-9-18-9Z";function sC({progress:o,done:e}){const i=o<.25?1:o<.55?3:o<.85?9:27,s=o<.34?"cut":o<.67?"baked":"glazed",l=i*2+1;return q.jsx("div",{className:`loader ${e?"done":""}`,"aria-hidden":e,children:q.jsxs("div",{className:"loader-in",children:[q.jsxs("svg",{className:"loader-c",viewBox:"0 0 156 74",fill:"none",children:[q.jsx("defs",{children:q.jsx("clipPath",{id:"lc",children:q.jsx("path",{d:Ey,clipRule:"evenodd",fillRule:"evenodd"})})}),q.jsx("g",{clipPath:"url(#lc)",children:Array.from({length:l},(u,h)=>h%2?q.jsx("rect",{x:"0",y:74-(h+1)*74/l,width:156*Math.min(1,o*1.15),height:74/l,fill:"currentColor"},h):null)}),q.jsx("path",{d:Ey,fillRule:"evenodd",stroke:"currentColor",strokeWidth:"1.6"})]}),q.jsx("div",{className:"display loader-word",children:Ye.name}),q.jsxs("div",{className:"mono loader-count",children:["Freshly ",q.jsx("b",{children:s})]})]})})}function rC(){const o=Ce.useRef(null),e=Ce.useRef(null);return Ce.useEffect(()=>{if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;document.documentElement.classList.add("has-cursor");const i=Array.from({length:7},()=>({x:-100,y:-100}));let s=-100,l=-100;const u=d=>{s=d.clientX,l=d.clientY;const m=d.target,p=m?.closest("[data-cursor]")?.getAttribute("data-cursor")??(m?.closest("a,button,input,label")?"link":"");o.current?.setAttribute("data-mode",p)};window.addEventListener("pointermove",u,{passive:!0});const h=Ps(()=>{o.current&&(o.current.style.transform=`translate3d(${s}px, ${l}px, 0)`);let d=s,m=l;i.forEach((p,g)=>{p.x+=(d-p.x)*.35,p.y+=(m-p.y)*.35,d=p.x,m=p.y;const v=e.current?.children[g];v&&(v.style.transform=`translate3d(${p.x}px, ${p.y}px, 0) scale(${1-g*.12})`)})});return()=>{window.removeEventListener("pointermove",u),h(),document.documentElement.classList.remove("has-cursor")}},[]),q.jsxs(q.Fragment,{children:[q.jsx("div",{ref:e,className:"cursor-trail","aria-hidden":!0,children:Array.from({length:7},(i,s)=>q.jsx("i",{},s))}),q.jsx("div",{ref:o,className:"cursor","aria-hidden":!0,children:q.jsxs("span",{className:"cursor-tear mono",children:[q.jsx("svg",{width:"14",height:"10",viewBox:"0 0 14 10",fill:"none",children:q.jsx("path",{d:"M5 1 1 5l4 4M9 1l4 4-4 4",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})}),"tear"]})})]})}const _r=({dir:o=1})=>q.jsx("svg",{width:"16",height:"16",viewBox:"0 0 18 18",fill:"none",style:{transform:o<0?"scaleX(-1)":void 0},"aria-hidden":!0,children:q.jsx("path",{d:"M3 9h11M10 4.5 14.5 9 10 13.5",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})});function oC(){const[,o]=Ce.useState(0),e=Ce.useRef(null),i=Ce.useRef(null),s=Ce.useRef(null);Ce.useEffect(()=>Ry(()=>o(E=>E+1)),[]);const l=_t.box.slots,u=l.filter(E=>E>=0),h=_t.box.lidTarget>0,d=(E,M,S,N=-1)=>{h&&(_t.box.lidTarget=0);const U=N>=0&&l[N]<0?N:l.indexOf(-1);U<0||(l[U]=E,_t.box.flights.push({k:E,slot:U,x:M,y:S,t:performance.now()}),ql())},m=E=>{l[E]<0||(_t.box.removals.push({slot:E,k:l[E],t:performance.now()}),l[E]=-1,h&&(_t.box.lidTarget=0),ql())},p=()=>{_t.box.lidTarget=h?0:1,ql()},g=()=>{l.forEach((E,M)=>m(M)),_t.box.lidTarget=0,ql()},v=E=>{const M=window.__tg?.engine?.box;if(!M||h)return;const S=M.hitSlot(E.clientX,E.clientY);S>=0&&m(S)},_=E=>M=>{s.current={k:E,id:M.pointerId,x:M.clientX,y:M.clientY,moved:!1};try{M.currentTarget.setPointerCapture(M.pointerId)}catch{}},x=E=>{const M=s.current;!M||M.id!==E.pointerId||(!M.moved&&Math.hypot(E.clientX-M.x,E.clientY-M.y)>8&&(M.moved=!0,i.current&&(i.current.src=`media/top-${$e[M.k].id}-thumb.webp`,i.current.classList.add("on"))),M.moved&&i.current&&(i.current.style.transform=`translate3d(${E.clientX}px, ${E.clientY}px, 0) translate(-50%, -50%) rotate(-8deg)`))},b=E=>{const M=s.current;if(s.current=null,i.current?.classList.remove("on"),!M||M.id!==E.pointerId)return;if(!M.moved){const N=E.currentTarget.getBoundingClientRect();d(M.k,N.left+N.width/2,N.top+N.height/2);return}const S=e.current?.getBoundingClientRect();if(S&&E.clientX>S.left&&E.clientX<S.right&&E.clientY>S.top&&E.clientY<S.bottom){const N=window.__tg?.engine?.box?.hitSlot(E.clientX,E.clientY)??-1;d(M.k,E.clientX,E.clientY,N)}};return q.jsxs("section",{id:"box",className:"boxsec","aria-label":"Build a half dozen",children:[q.jsxs("div",{ref:e,className:"box-stage","data-stage":"box",onClick:v,children:[q.jsx("div",{className:"fb box-fb","aria-hidden":!0,children:l.map((E,M)=>q.jsx("span",{children:E>=0&&q.jsx("img",{src:`media/top-${$e[E].id}-thumb.webp`,alt:""})},M))}),q.jsx("div",{className:"box-tip mono","aria-hidden":!0,children:h?"lid closed":u.length?q.jsxs(q.Fragment,{children:[q.jsx("span",{className:"hint-click",children:"click"}),q.jsx("span",{className:"hint-tap",children:"tap"})," a donut to lift it out"]}):"six squares, waiting"})]}),q.jsxs("div",{className:"box-side",children:[q.jsx("div",{className:"mono",children:"The Box"}),q.jsxs("h2",{className:"display box-title",children:["Half a",q.jsx("br",{}),"dozen."]}),q.jsx("p",{className:"box-copy",children:"Pick six and watch each one drop into its square. Happy with your box? Close the lid and place the real order on Glazer’s ordering page."}),q.jsx("div",{className:"box-rail",role:"list",children:$e.map((E,M)=>q.jsxs("button",{role:"listitem",className:"box-pick",onPointerDown:_(M),onPointerMove:x,onPointerUp:b,disabled:u.length>=Sf&&!h,"aria-label":`Add ${E.name}`,children:[q.jsx("img",{src:`media/top-${E.id}-thumb.webp`,alt:"",draggable:!1}),q.jsx("span",{className:"mono",children:E.name.split(" ")[0]})]},E.id))}),q.jsxs("div",{className:"receipt","aria-live":"polite",children:[q.jsxs("div",{className:"receipt-rows",children:[u.length===0&&q.jsx("div",{className:"receipt-empty serif",children:"Nothing in the box yet."}),u.map((E,M)=>q.jsxs("div",{className:"receipt-row",children:[q.jsx("span",{children:$e[E].name}),q.jsx("i",{}),q.jsx("span",{className:"mono",children:"×1"})]},M))]}),q.jsxs("div",{className:"receipt-total",children:[q.jsxs("span",{className:"mono",children:[u.length," of 6 ",u.length===1?"donut":"donuts"]}),q.jsx("span",{className:"display",children:u.length===6?"Full":`${6-u.length} left`})]})]}),q.jsxs("div",{className:"box-actions",children:[q.jsxs("button",{className:"pill solid",onClick:p,disabled:!u.length,children:[q.jsx("span",{children:h?"Open the box":"Close the box"}),q.jsx(_r,{})]}),u.length>0&&q.jsx("button",{className:"pill ghost",onClick:g,children:q.jsx("span",{children:"Empty"})})]}),q.jsxs("div",{className:`pickup ${h?"on":""}`,children:[q.jsx("div",{className:"mono",children:"Ready? Order on Glazer’s ordering page"}),q.jsxs("a",{className:"pill solid reserve",href:Am,target:"_blank",rel:"noopener noreferrer",tabIndex:h?0:-1,children:[q.jsx("span",{children:"Order now"}),q.jsx(_r,{})]})]})]}),q.jsx("img",{ref:i,className:"box-ghost",alt:"","aria-hidden":!0})]})}const dr=Yl;function fS(o,e){const i=_t.box.slots.indexOf(-1);return i<0?!1:(_t.box.slots[i]=o,_t.box.flights.push({k:o,slot:i,x:e?.x??-1,y:e?.y??-1,t:performance.now()}),_t.box.lidTarget>0&&(_t.box.lidTarget=0),ql(),!0)}function lC(){const o=Ce.useRef(null),e=Ce.useRef(null),i=Ce.useRef(null),s=Ce.useRef(null),l=Ce.useRef(null),u=Ce.useRef(null),[h,d]=Ce.useState(null),m=N=>{const U=o.current;if(!U)return;N=un(N,0,dr-1);const T=U.getBoundingClientRect().top+window.scrollY,z=U.offsetHeight-window.innerHeight;TE(T+z*(N+.5)/dr,!0)},p=N=>m(_t.hero.target+N);Ce.useEffect(()=>{let N=-1,U="",T=0,z=performance.now();const O=Ps(P=>{const C=Math.min(.05,(P-z)/1e3);z=P;const w=o.current,I=e.current;if(!w||!I)return;const{p:j,rect:st,vh:ft}=by(w);_t.hero.target=Math.min(dr-1,Math.floor(j*dr*.9999));const Y=_t.hero;if(Y.dragging?T=0:(T+=(-180*Y.pull-16*T)*C,Y.pull+=T*C,Math.abs(Y.pull)<.002&&Math.abs(T)<.01&&(Y.pull=T=0)),Y.hover+=((i.current?.matches(":hover")?1:0)-Y.hover)*(1-Math.exp(-C*6)),st.bottom<0||st.top>ft)return;const W=window.__tg?.engine;if(W?.hero&&i.current){const Nt=W.hero.pastryRect({x:0,y:0,w:window.innerWidth,h:ft});i.current.style.cssText=`left:${Nt.x}px;top:${Nt.y}px;width:${Nt.w}px;height:${Nt.h}px`}const rt=un(Y.pos,0,dr-1),K=Math.round(rt),xt=_t.ready&&Math.abs(rt-K)<.08&&(K>0||_t.intro>.7),St=xt?`${K}`:"-";if(St!==U&&(U=St,I.querySelectorAll(".hero-copy").forEach(Nt=>{const se=xt&&Number(Nt.dataset.k)===K;Nt.classList.toggle("on",se),Nt.setAttribute("aria-hidden",se?"false":"true"),Nt.querySelectorAll("button").forEach(Me=>Me.setAttribute("tabindex",se?"0":"-1"))})),I.classList.toggle("ready",_t.ready&&_t.intro>.4),K!==N){N=K;const Nt=$e[K];I.style.setProperty("--ink",Nt.ink),I.style.setProperty("--on",Nt.bg),s.current&&(s.current.textContent=String(K+1)),I.querySelectorAll(".hero-rail button").forEach((se,Me)=>se.classList.toggle("cur",Me===K)),_t.glFailed&&l.current&&(l.current.src=`media/whole-${Nt.id}.webp`,w.firstElementChild.style.background=`radial-gradient(70% 60% at 50% 45%, ${Nt.bg}, ${Nt.bg2})`)}}),L=P=>{if(P.key!=="ArrowLeft"&&P.key!=="ArrowRight")return;const C=P.target;if(C&&/INPUT|TEXTAREA|SELECT/.test(C.tagName))return;const w=o.current?.getBoundingClientRect();!w||w.top>1||w.bottom<window.innerHeight*.6||(P.preventDefault(),p(P.key==="ArrowRight"?1:-1))};return window.addEventListener("keydown",L),()=>{O(),window.removeEventListener("keydown",L)}},[]);const g=()=>Math.max(110,window.innerWidth*.16),v=N=>{if(!(Math.abs(_t.hero.pos-_t.hero.target)>.01)){u.current={x:N.clientX,y:N.clientY,id:N.pointerId,moved:!1,fired:!1};try{N.currentTarget.setPointerCapture(N.pointerId)}catch{}}},_=N=>{const U=u.current;if(!U||U.id!==N.pointerId||U.fired)return;const T=N.clientX-U.x,z=N.clientY-U.y;if(!U.moved&&Math.abs(T)>6&&Math.abs(T)>Math.abs(z)&&(U.moved=!0),!U.moved)return;_t.hero.dragging=!0;const O=_t.hero.target,L=T<0?1:-1,P=O+L>=0&&O+L<dr,C=Math.abs(T)/g();_t.hero.pull=Math.sign(T)*(P?C:Math.min(.6,C*.5)),P&&C>=1&&(U.fired=!0,_t.hero.dragging=!1,p(L))},x=N=>{const U=u.current;u.current=null,_t.hero.dragging=!1,!(!U||U.id!==N.pointerId)&&!U.moved&&!U.fired&&_t.hero.crunch.push({kind:"crunch",x:N.clientX,y:N.clientY,t:performance.now()})},b=Ce.useRef(null),E=N=>{N.target.closest("a,button,.tear-zone")||(b.current={x:N.clientX,y:N.clientY,id:N.pointerId})},M=N=>{const U=b.current;if(b.current=null,!U||U.id!==N.pointerId)return;const T=N.clientX-U.x,z=N.clientY-U.y;Math.abs(T)>56&&Math.abs(T)>Math.abs(z)*1.3&&p(T<0?1:-1)},S=(N,U)=>{const T=U.getBoundingClientRect(),z=fS(N,{x:T.left+T.width/2,y:T.top});d({k:z?N:-1,n:_t.box.slots.filter(O=>O>=0).length,key:performance.now()})};return q.jsx("section",{id:"pastries",ref:o,className:"hero","aria-label":"Four Glazer favourites",children:q.jsxs("div",{className:"hero-stick","data-stage":"hero",onPointerDown:E,onPointerUp:M,onPointerCancel:()=>b.current=null,children:[q.jsxs("h1",{className:"sr-only",children:[Ye.name,". ",Ye.line]}),q.jsx("img",{ref:l,className:"fb hero-fb",src:"media/whole-maple.webp",alt:""}),q.jsx("div",{ref:i,className:"tear-zone","data-cursor":"tear",onPointerDown:v,onPointerMove:_,onPointerUp:x,onPointerCancel:x,"aria-hidden":!0}),q.jsxs("div",{ref:e,className:"hero-ui",style:{"--ink":$e[0].ink,"--on":$e[0].bg},children:[$e.map((N,U)=>q.jsxs("div",{className:"hero-copy","data-k":U,"aria-hidden":"true",children:[q.jsxs("div",{className:"mono hero-meta fade",children:["N°",of(U+1)," ",q.jsx("i",{children:"·"})," ",Ye.full]}),q.jsx("h2",{className:"hero-name serif",children:N.name.split(" ").map((T,z)=>q.jsxs(Ce.Fragment,{children:[z>0&&" ",q.jsx("span",{className:"word",style:{"--d":`${.04+z*.06}s`},children:q.jsx("span",{children:T})})]},z))}),q.jsx("p",{className:"hero-line fade",style:{"--d":"0.16s"},children:N.line}),q.jsx("p",{className:"hero-body fade",style:{"--d":"0.22s"},children:N.body}),q.jsxs("div",{className:"hero-buy fade",style:{"--d":"0.3s"},children:[q.jsxs("span",{className:"mono hero-specs",children:["Thu – Sun",q.jsx("br",{}),"7am – 1pm"]}),q.jsxs("button",{className:"pill solid",tabIndex:-1,onClick:T=>S(U,T.currentTarget),children:[q.jsx("span",{children:"Add to box"}),q.jsx(_r,{})]})]})]},N.id)),q.jsxs("div",{className:"hero-hint mono","aria-hidden":!0,children:[q.jsx("svg",{width:"22",height:"12",viewBox:"0 0 22 12",fill:"none",children:q.jsx("path",{d:"M6 1 1 6l5 5M16 1l5 5-5 5M1 6h20",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})}),"pull to tear · ",q.jsx("span",{className:"hint-click",children:"click"}),q.jsx("span",{className:"hint-tap",children:"tap"})," to crunch"]}),q.jsx("nav",{className:"hero-rail","aria-label":"Choose a donut",children:$e.map((N,U)=>q.jsxs("button",{className:U===0?"cur":"",onClick:()=>m(U),"aria-label":`${of(U+1)} ${N.name}`,children:[q.jsx("img",{src:`media/whole-${N.id}-thumb.webp`,alt:"",draggable:!1}),q.jsx("span",{className:"mono",children:of(U+1)})]},N.id))}),q.jsxs("div",{className:"hero-pager",children:[q.jsxs("div",{className:"mono",children:["Donut ",q.jsx("span",{ref:s,children:"1"})," · ",dr]}),q.jsxs("div",{className:"flex gap-2",children:[q.jsx("button",{className:"round",onClick:()=>p(-1),"aria-label":"Previous donut",children:q.jsx(_r,{dir:-1})}),q.jsx("button",{className:"round",onClick:()=>p(1),"aria-label":"Next donut",children:q.jsx(_r,{})})]})]}),h&&q.jsx("div",{className:"toast mono",role:"status",children:h.k>=0?q.jsxs(q.Fragment,{children:[$e[h.k].name," is in your box ",q.jsxs("b",{children:[h.n," / 6"]})]}):q.jsx(q.Fragment,{children:"Your box is full. Close it below."})},h.key)]})]})})}function uC(){const o=Ce.useRef(null),e=Ce.useRef(null);Ce.useEffect(()=>{const u=!window.matchMedia("(hover: hover)").matches;return Ps(()=>{const h=o.current;if(!h)return;const d=h.getBoundingClientRect();if(!(d.bottom<0||d.top>window.innerHeight)&&(e.current&&(e.current.style.transform=`translate3d(${(-d.top*.12).toFixed(1)}px, 0, 0)`),h.querySelectorAll(".card").forEach((m,p)=>m.classList.toggle("hot",_t.cards[p].hover>.35)),u)){let m=-1,p=1e9;h.querySelectorAll(".card").forEach((g,v)=>{const _=g.getBoundingClientRect(),x=Math.abs(_.top+_.height/2-window.innerHeight/2);x<p&&(p=x,m=v)}),_t.cards.forEach((g,v)=>{g.target=v===m&&p<window.innerHeight*.3?1:0,g.px=.5,g.py=.55})}})},[]);const i=u=>h=>{h.pointerType==="mouse"&&(_t.cards[u].target=1,s(u)(h))},s=u=>h=>{const d=h.currentTarget.getBoundingClientRect();_t.cards[u].px=(h.clientX-d.left)/d.width,_t.cards[u].py=(h.clientY-d.top)/d.height},l=u=>()=>_t.cards[u].target=0;return q.jsxs("section",{id:"carte",ref:o,className:"carte","aria-label":"The menu",children:[q.jsxs("div",{className:"carte-head",children:[q.jsx("div",{ref:e,className:"display carte-ghost","aria-hidden":!0,children:"THE MENU THE MENU THE MENU"}),q.jsx("h2",{className:"display carte-word",children:"The Menu"}),q.jsx("p",{className:"carte-sub serif",children:"four favourites from the reviews · full menu and prices on the ordering page"})]}),q.jsx("div",{className:"cards",children:$e.map((u,h)=>q.jsxs("article",{className:"card","data-stage":"card","data-k":h,style:{"--c":u.bg,"--c2":u.bg2,"--ink":u.ink,"--fink":u.floodInk,"--fglow":u.floodInk==="#2a1708"?"rgba(255,248,230,0.55)":"rgba(20,8,2,0.5)"},onPointerEnter:i(h),onPointerMove:s(h),onPointerLeave:l(h),children:[q.jsx("img",{className:"fb card-fb",src:`media/whole-${u.id}.webp`,alt:""}),q.jsxs("div",{className:"card-top mono",children:[q.jsxs("span",{children:["N°",of(h+1)]}),q.jsx("span",{children:"Glazer"})]}),q.jsxs("div",{className:"card-bottom",children:[q.jsx("h3",{className:"serif card-name",children:u.name}),q.jsx("p",{className:"card-menu",children:u.menu}),q.jsxs("div",{className:"card-row",children:[q.jsx("span",{className:"mono",children:u.line}),q.jsxs("button",{className:"card-add",onClick:d=>fS(h,{x:d.clientX,y:d.clientY}),"aria-label":`Add ${u.name} to the box`,children:[q.jsx("span",{className:"display",children:"Box"}),q.jsx("span",{className:"plus","aria-hidden":!0,children:"+"})]})]})]})]},u.id))})]})}function cC(){const o=Ce.useRef(null),e=Ce.useRef(null);return Ce.useEffect(()=>{const i=o.current,s=e.current,l=s.getContext("2d"),u=["media/flakes-gold.webp","media/flakes-crumb.webp"].map(w=>{const I=new Image;return I.src=w,I});let h=0,d=0,m=1,p=new Float32Array(0),g=new Float32Array(0),v=null;const _=[];let x=!1,b=0,E=performance.now(),M=!0;const S={x:-999,y:-999,vx:0,vy:0},N=()=>{m=Math.min(2,window.devicePixelRatio||1),h=i.clientWidth,d=i.clientHeight,s.width=Math.round(h*m),s.height=Math.round(d*m),s.style.width=`${h}px`,s.style.height=`${d}px`,v=document.createElement("canvas"),v.width=s.width,v.height=s.height;const w=v.getContext("2d");w.scale(m,m);let I=d*.9;const j=rt=>`800 condensed ${rt}px "Bricolage Grotesque", "Arial Narrow", sans-serif`;w.font=j(I);try{w.fontStretch="condensed",w.letterSpacing=`${(-.01*I).toFixed(1)}px`}catch{}const st=w.measureText(Ye.name);I=Math.min(I,I*h*.98/st.width),w.font=j(I);const ft=w.measureText("H").actualBoundingBoxAscent||I*.7,Y=w.measureText(Ye.name).width;w.fillStyle=getComputedStyle(i).color||"#f6efe2",w.textBaseline="alphabetic",w.fillText(Ye.name,(h-Y)/2,d-(d-ft)*.12);const W=w.getImageData(0,0,v.width,v.height).data;p=new Float32Array(Math.ceil(h)).fill(d);for(let rt=0;rt<p.length;rt++){const K=Math.min(v.width-1,Math.round(rt*m));for(let xt=0;xt<v.height;xt++)if(W[(xt*v.width+K)*4+3]>128){p[rt]=xt/m;break}}g=new Float32Array(p),_.length=0,M=!0},U=()=>{g.set(p);for(const w of _){if(!w.rest)continue;const I=Math.max(0,Math.floor(w.x-w.s*.35)),j=Math.min(g.length-1,Math.ceil(w.x+w.s*.35));for(let st=I;st<=j;st++)g[st]=Math.min(g[st],w.y-w.s*.18)}M=!1},T=w=>g[Math.max(0,Math.min(g.length-1,Math.round(w)))]??d,z=w=>{const I=Math.min(.04,(w-E)/1e3);if(E=w,!x||!h)return;M&&U();const j=_.reduce((ft,Y)=>ft+(Y.rest?1:0),0);if(!_t.reduced&&j<520)for(b+=I*9;b>1;)b--,_.push({x:Math.random()*h,y:-30,vx:(Math.random()-.5)*20,vy:30+Math.random()*40,a:Math.random()*6.28,va:(Math.random()-.5)*4,s:13+Math.random()*15,cell:Math.floor(Math.random()*12),img:Math.random()<.25?1:0,rest:!1,t:0});let st=!1;for(let ft=_.length-1;ft>=0;ft--){const Y=_[ft],W=Y.x-S.x,rt=Y.y-S.y;if(W*W+rt*rt<2116&&Math.abs(S.vx)+Math.abs(S.vy)>40&&(Y.rest&&(st=!0),Y.rest=!1,Y.vx=S.vx*.6+W*2,Y.vy=Math.min(-60,S.vy*.4-120*Math.random()),Y.va=(Math.random()-.5)*14),Y.rest)continue;Y.vy+=260*I,Y.vx*=Math.exp(-I*1.5),Y.vx+=Math.sin(w*.0015+Y.cell)*8*I,Y.x+=Y.vx*I,Y.y+=Y.vy*I,Y.a+=Y.va*I;const xt=T(Y.x);if(Y.vy>0&&Y.y+Y.s*.2>=xt&&xt<d-2){const St=T(Y.x-Y.s*.6),Nt=T(Y.x+Y.s*.6);St-xt>Y.s*.5||Nt-xt>Y.s*.5?(Y.vx+=(St>Nt?-1:1)*60,Y.y=xt-Y.s*.2,Y.vy=0):(Y.y=xt-Y.s*.2,Y.rest=!0,Y.va=0,Y.a=(Math.random()-.5)*.6+(Y.cell%2?Math.PI:0),st=!0)}(Y.y>d+40||Y.x<-40||Y.x>h+40)&&_.splice(ft,1)}st&&(M=!0),S.vx*=.8,S.vy*=.8,l.setTransform(m,0,0,m,0,0),l.clearRect(0,0,h,d),v&&l.drawImage(v,0,0,h,d);for(const ft of _){const Y=u[ft.img];if(!Y.complete||!Y.naturalWidth)continue;const W=Y.naturalWidth;l.save(),l.translate(ft.x,ft.y),l.rotate(ft.a),l.drawImage(Y,0,ft.cell*W,W,W,-ft.s/2,-ft.s/2,ft.s,ft.s),l.restore()}},O=new ResizeObserver(N);O.observe(i),document.fonts.ready.then(N);const L=new IntersectionObserver(([w])=>x=w.isIntersecting);L.observe(i);const P=w=>{const I=i.getBoundingClientRect(),j=w.clientX-I.left,st=w.clientY-I.top;S.vx=(j-S.x)*30,S.vy=(st-S.y)*30,S.x=j,S.y=st};i.addEventListener("pointermove",P),i.addEventListener("pointerleave",()=>S.x=S.y=-999);const C=Ps(z);return()=>{O.disconnect(),L.disconnect(),i.removeEventListener("pointermove",P),C()}},[]),q.jsx("div",{ref:o,className:"heap",children:q.jsx("canvas",{ref:e,"aria-hidden":!0})})}function fC(){return q.jsxs("footer",{id:"visit",className:"footer",children:[q.jsxs("div",{className:"ft-grid",children:[q.jsxs("div",{className:"ft-alert",children:[q.jsx("div",{className:"mono",children:"Order ahead"}),q.jsx("p",{className:"serif ft-big",children:Ye.line}),q.jsxs("div",{className:"ft-form",children:[q.jsxs("a",{className:"pill solid",href:Am,target:"_blank",rel:"noopener noreferrer",children:[q.jsx("span",{children:"Order now"}),q.jsx(_r,{})]}),q.jsx("a",{className:"pill ghost",href:`tel:${Ye.tel}`,children:q.jsxs("span",{children:["Call ",Ye.phone]})})]})]}),q.jsxs("div",{className:"ft-col",children:[q.jsx("div",{className:"mono",children:"Visit"}),q.jsx("p",{children:Ye.address}),rE.hours.map(([o,e])=>q.jsxs("div",{className:"ft-hour",children:[q.jsx("span",{children:o}),q.jsx("i",{}),q.jsx("span",{className:"mono",children:e})]},o))]}),q.jsxs("div",{className:"ft-col",children:[q.jsx("div",{className:"mono",children:"Get in touch"}),q.jsx("a",{href:`tel:${Ye.tel}`,className:"ft-link",children:Ye.phone}),q.jsx("a",{href:`mailto:${Ye.email}`,className:"ft-link",children:Ye.email}),q.jsx("a",{href:"https://glazerdonuts.com",target:"_blank",rel:"noopener noreferrer",className:"ft-link",children:"glazerdonuts.com"}),q.jsx("a",{href:"#top",className:"ft-link",onClick:o=>(o.preventDefault(),df("#top")),children:"Back to the top ↑"})]})]}),q.jsx("h2",{className:"sr-only",children:Ye.name}),q.jsx(cC,{}),q.jsxs("div",{className:"ft-base mono",children:[q.jsxs("span",{className:"flex items-center gap-2",children:[q.jsx(cS,{className:"h-3 w-auto"})," ",Ye.full," · concept site demo"]}),q.jsx("span",{children:"Brush the crumbs off the letters."})]})]})}const Lp=[0,1,3,9,27],Eo=au(5),hC=Array.from({length:14},(o,e)=>({x:Eo()*100,y:Eo()*100,s:28+Eo()*46,cell:Math.floor(Eo()*12),crumb:e%3===0,depth:.4+Eo()*1.4,rot:Eo()*360}));function dC(){const o=Ce.useRef(null),e=Ce.useRef(null);return Ce.useEffect(()=>Ps(()=>{const i=o.current;if(!i)return;const{p:s,rect:l,vh:u}=by(i);l.bottom<-50||l.top>u+50||(i.querySelectorAll(".st-line").forEach((h,d)=>{const m=Wt(s,.05+d*.03,.8+d*.03),p=Lp[Math.min(Lp.length-1,Math.floor(m*Lp.length*.9999))];if(h.dataset.n===String(p))return;h.dataset.n=String(p);const g=h.getBoundingClientRect().height;h.style.setProperty("--bh",`${(g/(2*p+1)).toFixed(3)}px`),h.style.setProperty("--shift",p?`${(.035+.12/(p+1)).toFixed(3)}em`:"0em")}),i.querySelectorAll(".st-flake").forEach(h=>{const d=Number(h.dataset.depth);h.style.transform=`translate3d(0, ${((.5-s)*60*d).toFixed(1)}vh, 0) rotate(${(Number(h.dataset.rot)+s*220*d).toFixed(1)}deg)`}))}),[]),q.jsx("section",{ref:o,className:"statement","aria-label":"Freshly cut, freshly baked, freshly glazed",children:q.jsxs("div",{className:"st-stick",children:[q.jsx("div",{className:"st-flakes","aria-hidden":!0,children:hC.map((i,s)=>q.jsx("i",{className:"st-flake","data-depth":i.depth,"data-rot":i.rot,style:{left:`${i.x}%`,top:`${i.y}%`,width:i.s*i.depth,height:i.s*i.depth,backgroundImage:`url(media/flakes-${i.crumb?"crumb":"gold"}.webp)`,backgroundPosition:`0 ${(i.cell/11*100).toFixed(3)}%`,filter:i.depth<.8?"blur(2px)":i.depth>1.5?"blur(1.5px)":void 0}},s))}),q.jsx("div",{className:"st-text",children:ox.lines.map((i,s)=>q.jsxs("div",{className:"st-line display","data-n":"-1",children:[q.jsx("span",{className:"st-ink",children:i}),q.jsx("span",{className:"st-butter","aria-hidden":!0,children:i})]},s))}),q.jsxs("div",{className:"st-foot",children:[q.jsx("p",{className:"st-note",children:ox.note}),q.jsxs("div",{className:"st-count",children:[q.jsx("span",{ref:e,className:"display",children:"7–1"}),q.jsx("span",{className:"mono",children:"Thursday to Sunday"})]})]})]})})}function pC(){Ce.useEffect(()=>{const o=document.documentElement.style;let e="";const i=(s,l)=>{const u=document.getElementById(s)?.getBoundingClientRect();return!!u&&u.top<=l&&u.bottom>l};return Ps(()=>{let l=Ye.ink,u=Ye.paper;if(i("pastries",34)){const d=$e[Math.round(un(_t.hero.pos,0,$e.length-1))];[l,u]=[d.ink,d.bg]}else i("turns",34)?[l,u]=_t.turns.p>.89?["#fff3df","#2a1708"]:["#f6efe2","#1c0f08"]:i("cut",34)?[l,u]=_t.cut.p>.95?[Ye.ink,Ye.paper]:["#f6efe2","#1c0f08"]:i("oven",34)?[l,u]=["#f6efe2","#1a120c"]:i("visit",34)&&([l,u]=[Ye.paper,Ye.ink]);!ux(u)&&!ux(l)&&(u="#ffffff");const h=l+u;h!==e&&(e=h,o.setProperty("--nav-ink",l),o.setProperty("--nav-on",u))})},[])}function mC(){const[o,e]=Ce.useState(0),[i,s]=Ce.useState(!1);return pC(),Ce.useEffect(()=>{const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches;_t.reduced=l,window.scrollTo(0,0);const u=bE(l);ip(!0);const h=document.createElement("canvas");h.id="stage",h.setAttribute("aria-hidden","true"),document.body.appendChild(h);let d=!0,m=null;const p=()=>{d&&(e(1),s(!0),ip(!1),wE(),m?.refreshTargets(),window.__tg={engine:m,state:_t})},g=v=>{d&&(console.warn("[glazer] WebGL stage unavailable, showing still images instead.",v),_t.glFailed=!0,document.documentElement.classList.add("gl-failed"),h.remove(),p())};try{performance.mark("tg-ctx"),m=new tC(h),performance.measure("tg-context","tg-ctx"),m.init(v=>d&&e(v)).then(p,g)}catch(v){g(v)}return()=>{d=!1,m?.dispose(),h.remove(),u(),ip(!1)}},[]),q.jsxs(q.Fragment,{children:[q.jsx(sC,{progress:o,done:i}),q.jsx(rC,{}),q.jsx(aC,{}),q.jsx(iC,{}),q.jsxs("main",{id:"top",children:[q.jsx(lC,{}),q.jsx(dC,{}),q.jsx(oC,{}),q.jsx(uC,{})]}),q.jsx(fC,{})]})}"scrollRestoration"in history&&(history.scrollRestoration="manual");aE.createRoot(document.getElementById("root")).render(q.jsx(Ce.StrictMode,{children:q.jsx(mC,{})}));
