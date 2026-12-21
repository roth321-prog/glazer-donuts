var N1=Object.defineProperty;var U1=(o,e,i)=>e in o?N1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var X=(o,e,i)=>U1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var Od={exports:{}},El={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z_;function L1(){if(z_)return El;z_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return El.Fragment=e,El.jsx=i,El.jsxs=i,El}var P_;function O1(){return P_||(P_=1,Od.exports=L1()),Od.exports}var q=O1(),zd={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function z1(){if(I_)return ce;I_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),v=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),_=Symbol.for("react.view_transition"),S=Symbol.iterator;function T(V){return V===null||typeof V!="object"?null:(V=S&&V[S]||V["@@iterator"],typeof V=="function"?V:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function U(V,dt,nt){this.props=V,this.context=dt,this.refs=y,this.updater=nt||E}U.prototype.isReactComponent={},U.prototype.setState=function(V,dt){if(typeof V!="object"&&typeof V!="function"&&V!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,V,dt,"setState")},U.prototype.forceUpdate=function(V){this.updater.enqueueForceUpdate(this,V,"forceUpdate")};function N(){}N.prototype=U.prototype;function b(V,dt,nt){this.props=V,this.context=dt,this.refs=y,this.updater=nt||E}var z=b.prototype=new N;z.constructor=b,M(z,U.prototype),z.isPureReactComponent=!0;var L=Array.isArray;function O(){}var F={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function w(V,dt,nt){var ut=nt.ref;return{$$typeof:o,type:V,key:dt,ref:ut!==void 0?ut:null,props:nt}}function I(V,dt){return w(V.type,dt,V.props)}function Q(V){return typeof V=="object"&&V!==null&&V.$$typeof===o}function st(V){var dt={"=":"=0",":":"=2"};return"$"+V.replace(/[=:]/g,function(nt){return dt[nt]})}var ft=/\/+/g;function Y(V,dt){return typeof V=="object"&&V!==null&&V.key!=null?st(""+V.key):dt.toString(36)}function W(V){switch(V.status){case"fulfilled":return V.value;case"rejected":throw V.reason;default:switch(typeof V.status=="string"?V.then(O,O):(V.status="pending",V.then(function(dt){V.status==="pending"&&(V.status="fulfilled",V.value=dt)},function(dt){V.status==="pending"&&(V.status="rejected",V.reason=dt)})),V.status){case"fulfilled":return V.value;case"rejected":throw V.reason}}throw V}function rt(V,dt,nt,ut,Tt){var zt=typeof V;(zt==="undefined"||zt==="boolean")&&(V=null);var Ct=!1;if(V===null)Ct=!0;else switch(zt){case"bigint":case"string":case"number":Ct=!0;break;case"object":switch(V.$$typeof){case o:case e:Ct=!0;break;case g:return Ct=V._init,rt(Ct(V._payload),dt,nt,ut,Tt)}}if(Ct)return Tt=Tt(V),Ct=ut===""?"."+Y(V,0):ut,L(Tt)?(nt="",Ct!=null&&(nt=Ct.replace(ft,"$&/")+"/"),rt(Tt,dt,nt,"",function(H){return H})):Tt!=null&&(Q(Tt)&&(Tt=I(Tt,nt+(Tt.key==null||V&&V.key===Tt.key?"":(""+Tt.key).replace(ft,"$&/")+"/")+Ct)),dt.push(Tt)),1;Ct=0;var bt=ut===""?".":ut+":";if(L(V))for(var jt=0;jt<V.length;jt++)ut=V[jt],zt=bt+Y(ut,jt),Ct+=rt(ut,dt,nt,zt,Tt);else if(jt=T(V),typeof jt=="function")for(V=jt.call(V),jt=0;!(ut=V.next()).done;)ut=ut.value,zt=bt+Y(ut,jt++),Ct+=rt(ut,dt,nt,zt,Tt);else if(zt==="object"){if(typeof V.then=="function")return rt(W(V),dt,nt,ut,Tt);throw dt=String(V),Error("Objects are not valid as a React child (found: "+(dt==="[object Object]"?"object with keys {"+Object.keys(V).join(", ")+"}":dt)+"). If you meant to render a collection of children, use an array instead.")}return Ct}function Z(V,dt,nt){if(V==null)return V;var ut=[],Tt=0;return rt(V,ut,"","",function(zt){return dt.call(nt,zt,Tt++)}),ut}function _t(V){if(V._status===-1){var dt=V._result,nt=dt();nt.then(function(ut){(V._status===0||V._status===-1)&&(V._status=1,V._result=ut,nt.status===void 0&&(nt.status="fulfilled",nt.value=ut))},function(ut){(V._status===0||V._status===-1)&&(V._status=2,V._result=ut,nt.status===void 0&&(nt.status="rejected",nt.reason=ut))}),V._status===-1&&(V._status=0,V._result=nt)}if(V._status===1)return V._result.default;throw V._result}var St=typeof reportError=="function"?reportError:function(V){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var dt=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof V=="object"&&V!==null&&typeof V.message=="string"?String(V.message):String(V),error:V});if(!window.dispatchEvent(dt))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",V);return}console.error(V)};function Nt(V){var dt=F.T,nt={};nt.types=dt!==null?dt.types:null,F.T=nt;try{var ut=V(),Tt=F.S;Tt!==null&&Tt(nt,ut),typeof ut=="object"&&ut!==null&&typeof ut.then=="function"&&ut.then(O,St)}catch(zt){St(zt)}finally{dt!==null&&nt.types!==null&&(dt.types=nt.types),F.T=dt}}function ae(V){var dt=F.T;if(dt!==null){var nt=dt.types;nt===null?dt.types=[V]:nt.indexOf(V)===-1&&nt.push(V)}else Nt(ae.bind(null,V))}var Se={map:Z,forEach:function(V,dt,nt){Z(V,function(){dt.apply(this,arguments)},nt)},count:function(V){var dt=0;return Z(V,function(){dt++}),dt},toArray:function(V){return Z(V,function(dt){return dt})||[]},only:function(V){if(!Q(V))throw Error("React.Children.only expected to receive a single React element child.");return V}};return ce.Activity=m,ce.Children=Se,ce.Component=U,ce.Fragment=i,ce.Profiler=l,ce.PureComponent=b,ce.StrictMode=s,ce.Suspense=v,ce.ViewTransition=_,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,ce.__COMPILER_RUNTIME={__proto__:null,c:function(V){return F.H.useMemoCache(V)}},ce.addTransitionType=ae,ce.cache=function(V){return function(){return V.apply(null,arguments)}},ce.cacheSignal=function(){return null},ce.cloneElement=function(V,dt,nt){if(V==null)throw Error("The argument must be a React element, but you passed "+V+".");var ut=M({},V.props),Tt=V.key;if(dt!=null)for(zt in dt.key!==void 0&&(Tt=""+dt.key),dt)!C.call(dt,zt)||zt==="key"||zt==="__self"||zt==="__source"||zt==="ref"&&dt.ref===void 0||(ut[zt]=dt[zt]);var zt=arguments.length-2;if(zt===1)ut.children=nt;else if(1<zt){for(var Ct=Array(zt),bt=0;bt<zt;bt++)Ct[bt]=arguments[bt+2];ut.children=Ct}return w(V.type,Tt,ut)},ce.createContext=function(V){return V={$$typeof:h,_currentValue:V,_currentValue2:V,_threadCount:0,Provider:null,Consumer:null},V.Provider=V,V.Consumer={$$typeof:u,_context:V},V},ce.createElement=function(V,dt,nt){var ut,Tt={},zt=null;if(dt!=null)for(ut in dt.key!==void 0&&(zt=""+dt.key),dt)C.call(dt,ut)&&ut!=="key"&&ut!=="__self"&&ut!=="__source"&&(Tt[ut]=dt[ut]);var Ct=arguments.length-2;if(Ct===1)Tt.children=nt;else if(1<Ct){for(var bt=Array(Ct),jt=0;jt<Ct;jt++)bt[jt]=arguments[jt+2];Tt.children=bt}if(V&&V.defaultProps)for(ut in Ct=V.defaultProps,Ct)Tt[ut]===void 0&&(Tt[ut]=Ct[ut]);return w(V,zt,Tt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(V){return{$$typeof:d,render:V}},ce.isValidElement=Q,ce.lazy=function(V){return{$$typeof:g,_payload:{_status:-1,_result:V},_init:_t}},ce.memo=function(V,dt){return{$$typeof:p,type:V,compare:dt===void 0?null:dt}},ce.startTransition=Nt,ce.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},ce.use=function(V){return F.H.use(V)},ce.useActionState=function(V,dt,nt){return F.H.useActionState(V,dt,nt)},ce.useCallback=function(V,dt){return F.H.useCallback(V,dt)},ce.useContext=function(V){return F.H.useContext(V)},ce.useDebugValue=function(){},ce.useDeferredValue=function(V,dt){return F.H.useDeferredValue(V,dt)},ce.useEffect=function(V,dt){return F.H.useEffect(V,dt)},ce.useEffectEvent=function(V){return F.H.useEffectEvent(V)},ce.useId=function(){return F.H.useId()},ce.useImperativeHandle=function(V,dt,nt){return F.H.useImperativeHandle(V,dt,nt)},ce.useInsertionEffect=function(V,dt){return F.H.useInsertionEffect(V,dt)},ce.useLayoutEffect=function(V,dt){return F.H.useLayoutEffect(V,dt)},ce.useMemo=function(V,dt){return F.H.useMemo(V,dt)},ce.useOptimistic=function(V,dt){return F.H.useOptimistic(V,dt)},ce.useReducer=function(V,dt,nt){return F.H.useReducer(V,dt,nt)},ce.useRef=function(V){return F.H.useRef(V)},ce.useState=function(V){return F.H.useState(V)},ce.useSyncExternalStore=function(V,dt,nt){return F.H.useSyncExternalStore(V,dt,nt)},ce.useTransition=function(){return F.H.useTransition()},ce.version="19.3.1",ce}var B_;function cm(){return B_||(B_=1,zd.exports=z1()),zd.exports}var Re=cm(),Pd={exports:{}},Tl={},Id={exports:{}},Bd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function P1(){return F_||(F_=1,(function(o){function e(W,rt){var Z=W.length;W.push(rt);t:for(;0<Z;){var _t=Z-1>>>1,St=W[_t];if(0<l(St,rt))W[_t]=rt,W[Z]=St,Z=_t;else break t}}function i(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var rt=W[0],Z=W.pop();if(Z!==rt){W[0]=Z;t:for(var _t=0,St=W.length,Nt=St>>>1;_t<Nt;){var ae=2*(_t+1)-1,Se=W[ae],V=ae+1,dt=W[V];if(0>l(Se,Z))V<St&&0>l(dt,Se)?(W[_t]=dt,W[V]=Z,_t=V):(W[_t]=Se,W[ae]=Z,_t=ae);else if(V<St&&0>l(dt,Z))W[_t]=dt,W[V]=Z,_t=V;else break t}}return rt}function l(W,rt){var Z=W.sortIndex-rt.sortIndex;return Z!==0?Z:W.id-rt.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var v=[],p=[],g=1,m=null,_=3,S=!1,T=!1,E=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function b(W){for(var rt=i(p);rt!==null;){if(rt.callback===null)s(p);else if(rt.startTime<=W)s(p),rt.sortIndex=rt.expirationTime,e(v,rt);else break;rt=i(p)}}function z(W){if(E=!1,b(W),!T)if(i(v)!==null)T=!0,L||(L=!0,Q());else{var rt=i(p);rt!==null&&Y(z,rt.startTime-W)}}var L=!1,O=-1,F=5,C=-1;function w(){return M?!0:!(o.unstable_now()-C<F)}function I(){if(M=!1,L){var W=o.unstable_now();C=W;var rt=!0;try{t:{T=!1,E&&(E=!1,U(O),O=-1),S=!0;var Z=_;try{e:{for(b(W),m=i(v);m!==null&&!(m.expirationTime>W&&w());){var _t=m.callback;if(typeof _t=="function"){m.callback=null,_=m.priorityLevel;var St=_t(m.expirationTime<=W);if(W=o.unstable_now(),typeof St=="function"){m.callback=St,b(W),rt=!0;break e}m===i(v)&&s(v),b(W)}else s(v);m=i(v)}if(m!==null)rt=!0;else{var Nt=i(p);Nt!==null&&Y(z,Nt.startTime-W),rt=!1}}break t}finally{m=null,_=Z,S=!1}rt=void 0}}finally{rt?Q():L=!1}}}var Q;if(typeof N=="function")Q=function(){N(I)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,ft=st.port2;st.port1.onmessage=I,Q=function(){ft.postMessage(null)}}else Q=function(){y(I,0)};function Y(W,rt){O=y(function(){W(o.unstable_now())},rt)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(W){W.callback=null},o.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<W?Math.floor(1e3/W):5},o.unstable_getCurrentPriorityLevel=function(){return _},o.unstable_next=function(W){switch(_){case 1:case 2:case 3:var rt=3;break;default:rt=_}var Z=_;_=rt;try{return W()}finally{_=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(W,rt){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var Z=_;_=W;try{return rt()}finally{_=Z}},o.unstable_scheduleCallback=function(W,rt,Z){var _t=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?_t+Z:_t):Z=_t,W){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Z+St,W={id:g++,callback:rt,priorityLevel:W,startTime:Z,expirationTime:St,sortIndex:-1},Z>_t?(W.sortIndex=Z,e(p,W),i(v)===null&&W===i(p)&&(E?(U(O),O=-1):E=!0,Y(z,Z-_t))):(W.sortIndex=St,e(v,W),T||S||(T=!0,L||(L=!0,Q()))),W},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(W){var rt=_;return function(){var Z=_;_=rt;try{return W.apply(this,arguments)}finally{_=Z}}}})(Bd)),Bd}var H_;function I1(){return H_||(H_=1,Id.exports=P1()),Id.exports}var Fd={exports:{}},Pn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var V_;function B1(){if(V_)return Pn;V_=1;var o=cm();function e(g){var m="https://react.dev/errors/"+g;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)m+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+g+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(g,m,_){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:g,containerInfo:m,implementation:_}}var v=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function p(g,m){if(g==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Pn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Pn.browser=function(g){return{$$typeof:u,_reason:g}},Pn.createPortal=function(g,m){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(g,m,null,_)},Pn.flushSync=function(g){var m=v.T,_=s.p;try{if(v.T=null,s.p=2,g)return g()}finally{v.T=m,s.p=_,s.d.f()}},Pn.preconnect=function(g,m){typeof g=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(g,m))},Pn.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},Pn.preinit=function(g,m){if(typeof g=="string"&&m&&typeof m.as=="string"){var _=m.as,S=p(_,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,E=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;_==="style"?s.d.S(g,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:S,integrity:T,fetchPriority:E}):_==="script"&&s.d.X(g,{crossOrigin:S,integrity:T,fetchPriority:E,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Pn.preinitModule=function(g,m){if(typeof g=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var _=p(m.as,m.crossOrigin);s.d.M(g,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(g)},Pn.preload=function(g,m){if(typeof g=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var _=m.as,S=p(_,m.crossOrigin);s.d.L(g,_,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Pn.preloadModule=function(g,m){if(typeof g=="string")if(m){var _=p(m.as,m.crossOrigin);s.d.m(g,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(g)},Pn.requestFormReset=function(g){s.d.r(g)},Pn.unstable_batchedUpdates=function(g,m){return g(m)},Pn.useFormState=function(g,m,_){return v.H.useFormState(g,m,_)},Pn.useFormStatus=function(){return v.H.useHostTransitionStatus()},Pn.version="19.3.1",Pn}var G_;function F1(){if(G_)return Fd.exports;G_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Fd.exports=B1(),Fd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var X_;function H1(){if(X_)return Tl;X_=1;var o=I1(),e=cm(),i=F1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function v(t){if(u(t)!==t)throw Error(s(188))}function p(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return v(c),t;if(f===r)return v(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var x=!1,A=c.child;A;){if(A===a){x=!0,a=c,r=f;break}if(A===r){x=!0,r=c,a=f;break}A=A.sibling}if(!x){for(A=f.child;A;){if(A===a){x=!0,a=f,r=c;break}if(A===r){x=!0,r=f,a=c;break}A=A.sibling}if(!x)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function _(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=_(t);return a===null||E(n,t,a.child,{foundSelf:!1}),n}function E(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&E(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function N(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function b(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function L(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var O=Object.assign,F=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),ft=Symbol.for("react.consumer"),Y=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),rt=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Nt=Symbol.for("react.activity"),ae=Symbol.for("react.legacy_hidden"),Se=Symbol.for("react.memo_cache_sentinel"),V=Symbol.for("react.view_transition"),dt=Symbol.for("react.recoverable"),nt=Symbol.iterator;function ut(t){return t===null||typeof t!="object"?null:(t=nt&&t[nt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case st:return"Profiler";case Q:return"StrictMode";case rt:return"Suspense";case Z:return"SuspenseList";case Nt:return"Activity";case V:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case Y:return t.displayName||"Context";case ft:return(t._context.displayName||"Context")+".Consumer";case W:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:zt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return zt(t(n))}catch{}}return null}var Ct=Array.isArray,bt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,jt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H={pending:!1,data:null,method:null,action:null},ke=[],le=-1;function $t(t){return{current:t}}function Pt(t){0>le||(t.current=ke[le],ke[le]=null,le--)}function re(t,n){le++,ke[le]=t.current,t.current=n}var Gt=$t(null),ue=$t(null),Ze=$t(null),Je=$t(null);function P(t,n){switch(re(Ze,n),re(ue,t),re(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?kg(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=kg(n),t=qg(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Pt(Gt),re(Gt,t)}function R(){Pt(Gt),Pt(ue),Pt(Ze)}function ot(t){var n=t.memoizedState;n!==null&&($r._currentValue=n.memoizedState,re(Je,t)),n=Gt.current;var a=qg(n,t.type);n!==a&&(re(ue,t),re(Gt,a))}function vt(t){ue.current===t&&(Pt(Gt),Pt(ue)),Je.current===t&&(Pt(Je),$r._currentValue=H)}var Mt,pt;function qt(t){if(Mt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Mt=n&&n[1]||"",pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Mt+t+pt}var Dt=!1;function Kt(t,n){if(!t||Dt)return"";Dt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var gt=function(){throw Error()};if(Object.defineProperty(gt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(gt,[])}catch(Ot){var j=Ot}Reflect.construct(t,[],gt)}else{try{gt.call()}catch(Ot){j=Ot}gt=!1;try{var it=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),gt=!0,new t}finally{gt&&(it!==void 0?Object.defineProperty(t.prototype,"props",it):delete t.prototype.props)}}}else{try{throw Error()}catch(Ot){j=Ot}(gt=t())&&typeof gt.catch=="function"&&gt.catch(function(){})}}catch(Ot){if(Ot&&j&&typeof Ot.stack=="string")return[Ot.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),x=f[0],A=f[1];if(x&&A){var B=x.split(`
`),J=A.split(`
`);for(c=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;c<J.length&&!J[c].includes("DetermineComponentFrameRoot");)c++;if(r===B.length||c===J.length)for(r=B.length-1,c=J.length-1;1<=r&&0<=c&&B[r]!==J[c];)c--;for(;1<=r&&0<=c;r--,c--)if(B[r]!==J[c]){if(r!==1||c!==1)do if(r--,c--,0>c||B[r]!==J[c]){var lt=`
`+B[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=c);break}}}finally{Dt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?qt(a):""}function Jt(t,n){switch(t.tag){case 26:case 27:case 5:return qt(t.type);case 16:return qt("Lazy");case 13:return t.child!==n&&n!==null?qt("Suspense Fallback"):qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return Kt(t.type,!1);case 11:return Kt(t.type.render,!1);case 1:return Kt(t.type,!0);case 31:return qt("Activity");case 30:return qt("ViewTransition");default:return""}}function wt(t){try{var n="",a=null;do n+=Jt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var It=Object.prototype.hasOwnProperty,se=o.unstable_scheduleCallback,Qt=o.unstable_cancelCallback,Bt=o.unstable_shouldYield,de=o.unstable_requestPaint,k=o.unstable_now,Rt=o.unstable_getCurrentPriorityLevel,Lt=o.unstable_ImmediatePriority,kt=o.unstable_UserBlockingPriority,Et=o.unstable_NormalPriority,yt=o.unstable_LowPriority,Zt=o.unstable_IdlePriority,fe=o.log,qe=o.unstable_setDisableYieldValue,be=null,rn=null;function Sn(t){if(typeof fe=="function"&&qe(t),rn&&typeof rn.setStrictMode=="function")try{rn.setStrictMode(be,t)}catch{}}var Hn=Math.clz32?Math.clz32:Kl,pa=Math.log,Lo=Math.LN2;function Kl(t){return t>>>=0,t===0?32:31-(pa(t)/Lo|0)|0}var Ds=256,ma=262144,Ns=4194304;function Ei(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Us(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,x=t.pingedLanes;t=t.warmLanes;var A=r&134217727;return A!==0?(r=A&~f,r!==0?c=Ei(r):(x&=A,x!==0?c=Ei(x):a||(a=A&~t,a!==0&&(c=Ei(a))))):(A=r&~f,A!==0?c=Ei(A):x!==0?c=Ei(x):a||(a=r&~t,a!==0&&(c=Ei(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function qa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ql(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Hn(a),c=1<<r;n|=t[r],a&=~c}return n}function lf(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jl(){var t=Ns;return Ns<<=1,(Ns&62914560)===0&&(Ns=4194304),t}function Oo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ls(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function uf(t,n,a,r,c,f){var x=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var A=t.entanglements,B=t.expirationTimes,J=t.hiddenUpdates;for(a=x&~a;0<a;){var lt=31-Hn(a),gt=1<<lt;A[lt]=0,B[lt]=-1;var j=J[lt];if(j!==null)for(J[lt]=null,lt=0;lt<j.length;lt++){var it=j[lt];it!==null&&(it.lane&=-536870913)}a&=~gt}r!==0&&D(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(x&~n))}function D(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Hn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function $(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Hn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function ct(t,n){var a=n&-n;return a=(a&42)!==0?1:ht(a),(a&(t.suspendedLanes|n))!==0?0:a}function ht(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function tt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function At(){var t=jt.p;return t!==0?t:(t=window.event,t===void 0?32:R_(t.type))}function Ft(t,n){var a=jt.p;try{return jt.p=t,n()}finally{jt.p=a}}var Vt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Vt,Wt="__reactProps$"+Vt,ie="__reactContainer$"+Vt,ee="__reactEvents$"+Vt,Me="__reactListeners$"+Vt,Be="__reactHandles$"+Vt,nn="__reactResources$"+Vt,ze="__reactMarker$"+Vt,Ne="__reactLoad$"+Vt;function ne(t){delete t[Ut],delete t[Wt],delete t[Me],delete t[Be]}function Pe(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[ie]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=l_(t);t!==null;){if(a=t[Ut])return a;t=l_(t)}return n}t=a,a=t.parentNode}return null}function xe(t){if(t=t[Ut]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Mn(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function li(t){var n=t[nn];return n||(n=t[nn]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ue(t){t[ze]=!0}function Wa(t){t[Ne]=void 0}var $e=new Set,Yn={};function pn(t,n){ln(t,n),ln(t+"Capture",n)}function ln(t,n){for(Yn[t]=n,t=0;t<n.length;t++)$e.add(n[t])}var Vn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),vr={},Zi={};function Ky(t){return It.call(Zi,t)?!0:It.call(vr,t)?!1:Vn.test(t)?Zi[t]=!0:(vr[t]=!0,!1)}var Le=!1;function Dm(){var t=Le;return Le=!1,t}function $l(t,n,a){if(Ky(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function tu(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function va(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ui(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Nm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Qy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(x){a=""+x,f.call(this,x)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(x){a=""+x},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function cf(t){if(!t._valueTracker){var n=Nm(t)?"checked":"value";t._valueTracker=Qy(t,n,""+t[n])}}function Um(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=Nm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Jy=/[\n"\\]/g;function Ti(t){return t.replace(Jy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function ff(t,n,a,r,c,f,x,A){t.name="",x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"?t.type=x:t.removeAttribute("type"),n!=null?x==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ui(n)):t.value!==""+ui(n)&&(t.value=""+ui(n)):x!=="submit"&&x!=="reset"||t.removeAttribute("value"),n!=null?x==="number"&&t.value==n?hf(t,ui(t.value)):hf(t,ui(n)):a!=null?hf(t,ui(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),A!=null&&typeof A!="function"&&typeof A!="symbol"&&typeof A!="boolean"?t.name=""+ui(A):t.removeAttribute("name")}function Lm(t,n,a,r,c,f,x,A){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){cf(t);return}a=a!=null?""+ui(a):"",n=n!=null?""+ui(n):a,A||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=A?t.checked:!!r,t.defaultChecked=!!r,x!=null&&typeof x!="function"&&typeof x!="symbol"&&typeof x!="boolean"&&(t.name=x),cf(t)}function hf(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function gr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ui(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function Om(t,n,a){if(n!=null&&(n=""+ui(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ui(a):""}function zm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ct(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ui(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),cf(t)}function _r(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var $y=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||$y.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Im(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Pm(t,c,r),Le=!0)}else for(var f in n)n.hasOwnProperty(f)&&Pm(t,f,n[f])}function df(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),eS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function eu(t){return eS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ki(){}var pf=null;function mf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var xr=null,yr=null;function Bm(t){var n=xe(t);if(n&&(t=n.stateNode)){var a=t[Wt]||null;t:switch(t=n.stateNode,n.type){case"input":if(ff(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ti(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Wt]||null;if(!c)throw Error(s(90));ff(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&Um(r)}break t;case"textarea":Om(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&gr(t,!!a.multiple,n,!1)}}}var vf=!1;function Fm(t,n,a){if(vf)return t(n,a);vf=!0;try{var r=t(n);return r}finally{if(vf=!1,(xr!==null||yr!==null)&&(ec(),xr&&(n=xr,t=yr,yr=xr=null,Bm(n),t)))for(n=0;n<t.length;n++)Bm(t[n])}}function zo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Wt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ga=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),gf=!1;if(ga)try{var Po={};Object.defineProperty(Po,"passive",{get:function(){gf=!0}}),window.addEventListener("test",Po,Po),window.removeEventListener("test",Po,Po)}catch{gf=!1}var Ya=null,_f=null,nu=null;function Hm(){if(nu)return nu;var t,n=_f,a=n.length,r,c="value"in Ya?Ya.value:Ya.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var x=a-t;for(r=1;r<=x&&n[a-r]===c[f-r];r++);return nu=c.slice(t,1<r?1-r:void 0)}function iu(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function au(){return!0}function Vm(){return!1}function jn(t){function n(a,r,c,f,x){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=x,this.currentTarget=null;for(var A in t)t.hasOwnProperty(A)&&(a=t[A],this[A]=a?a(f):f[A]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?au:Vm,this.isPropagationStopped=Vm,this}return O(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=au)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=au)},persist:function(){},isPersistent:au}),n}var ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},su=jn(ja),Io=O({},ja,{view:0,detail:0}),nS=jn(Io),xf,yf,Bo,ru=O({},Io,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Mf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Bo&&(Bo&&t.type==="mousemove"?(xf=t.screenX-Bo.screenX,yf=t.screenY-Bo.screenY):yf=xf=0,Bo=t),xf)},movementY:function(t){return"movementY"in t?t.movementY:yf}}),Gm=jn(ru),iS=O({},ru,{dataTransfer:0}),aS=jn(iS),sS=O({},Io,{relatedTarget:0}),Sf=jn(sS),rS=O({},ja,{animationName:0,elapsedTime:0,pseudoElement:0}),oS=jn(rS),lS=O({},ja,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),uS=jn(lS),cS=O({},ja,{data:0}),Xm=jn(cS),fS={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},dS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pS(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=dS[t])?!!n[t]:!1}function Mf(){return pS}var mS=O({},Io,{key:function(t){if(t.key){var n=fS[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=iu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?hS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Mf,charCode:function(t){return t.type==="keypress"?iu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?iu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),vS=jn(mS),gS=O({},ru,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),km=jn(gS),_S=O({},ja,{submitter:0}),xS=jn(_S),yS=O({},Io,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Mf}),SS=jn(yS),MS=O({},ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),ES=jn(MS),TS=O({},ru,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),bS=jn(TS),AS=O({},ja,{newState:0,oldState:0,source:0}),wS=jn(AS),RS=[9,13,27,32],Ef=ga&&"CompositionEvent"in window,Fo=null;ga&&"documentMode"in document&&(Fo=document.documentMode);var CS=ga&&"TextEvent"in window&&!Fo,qm=ga&&(!Ef||Fo&&8<Fo&&11>=Fo),Wm=" ",Ym=!1;function jm(t,n){switch(t){case"keyup":return RS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Sr=!1;function DS(t,n){switch(t){case"compositionend":return Zm(n);case"keypress":return n.which!==32?null:(Ym=!0,Wm);case"textInput":return t=n.data,t===Wm&&Ym?null:t;default:return null}}function NS(t,n){if(Sr)return t==="compositionend"||!Ef&&jm(t,n)?(t=Hm(),nu=_f=Ya=null,Sr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return qm&&n.locale!=="ko"?null:n.data;default:return null}}var US={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Km(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!US[t.type]:n==="textarea"}function Qm(t,n,a,r){xr?yr?yr.push(r):yr=[r]:xr=r,n=oc(n,"onChange"),0<n.length&&(a=new su("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ho=null,Vo=null;function LS(t){Bg(t,0)}function ou(t){var n=Mn(t);if(Um(n))return t}function Jm(t,n){if(t==="change")return n}var $m=!1;if(ga){var Tf;if(ga){var bf="oninput"in document;if(!bf){var t0=document.createElement("div");t0.setAttribute("oninput","return;"),bf=typeof t0.oninput=="function"}Tf=bf}else Tf=!1;$m=Tf&&(!document.documentMode||9<document.documentMode)}function e0(){Ho&&(Ho.detachEvent("onpropertychange",n0),Vo=Ho=null)}function n0(t){if(t.propertyName==="value"&&ou(Vo)){var n=[];Qm(n,Vo,t,mf(t)),Fm(LS,n)}}function OS(t,n,a){t==="focusin"?(e0(),Ho=n,Vo=a,Ho.attachEvent("onpropertychange",n0)):t==="focusout"&&e0()}function zS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return ou(Vo)}function PS(t,n){if(t==="click")return ou(n)}function IS(t,n){if(t==="input"||t==="change")return ou(n)}function BS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ci=typeof Object.is=="function"?Object.is:BS;function Go(t,n){if(ci(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!It.call(n,c)||!ci(t[c],n[c]))return!1}return!0}function Af(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function i0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function a0(t,n){var a=i0(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=i0(a)}}function s0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?s0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function r0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Af(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Af(t.document)}return n}function wf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var FS=ga&&"documentMode"in document&&11>=document.documentMode,Mr=null,Rf=null,Xo=null,Cf=!1;function o0(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Cf||Mr==null||Mr!==Af(r)||(r=Mr,"selectionStart"in r&&wf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Xo&&Go(Xo,r)||(Xo=r,r=oc(Rf,"onSelect"),0<r.length&&(n=new su("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=Mr)))}function Os(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var Er={animationend:Os("Animation","AnimationEnd"),animationiteration:Os("Animation","AnimationIteration"),animationstart:Os("Animation","AnimationStart"),transitionrun:Os("Transition","TransitionRun"),transitionstart:Os("Transition","TransitionStart"),transitioncancel:Os("Transition","TransitionCancel"),transitionend:Os("Transition","TransitionEnd")},Df={},l0={};ga&&(l0=document.createElement("div").style,"AnimationEvent"in window||(delete Er.animationend.animation,delete Er.animationiteration.animation,delete Er.animationstart.animation),"TransitionEvent"in window||delete Er.transitionend.transition);function zs(t){if(Df[t])return Df[t];if(!Er[t])return t;var n=Er[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in l0)return Df[t]=n[a];return t}var u0=zs("animationend"),c0=zs("animationiteration"),f0=zs("animationstart"),HS=zs("transitionrun"),VS=zs("transitionstart"),GS=zs("transitioncancel"),h0=zs("transitionend"),d0=new Map,Nf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Nf.push("scrollEnd");function Bi(t,n){d0.set(t,n),pn(n,[t])}var XS=0;function _a(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Gi.identifierPrefix;var a=XS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function p0(t){if(t==null||typeof t=="string")return t;var n=null,a=Xr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function xa(t,n){return t=p0(t),n=p0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var lu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},bi=[],Tr=0,Uf=0;function uu(){for(var t=Tr,n=Uf=Tr=0;n<t;){var a=bi[n];bi[n++]=null;var r=bi[n];bi[n++]=null;var c=bi[n];bi[n++]=null;var f=bi[n];if(bi[n++]=null,r!==null&&c!==null){var x=r.pending;x===null?c.next=c:(c.next=x.next,x.next=c),r.pending=c}f!==0&&m0(a,c,f)}}function cu(t,n,a,r){bi[Tr++]=t,bi[Tr++]=n,bi[Tr++]=a,bi[Tr++]=r,Uf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Lf(t,n,a,r){return cu(t,n,a,r),fu(t)}function Ps(t,n){return cu(t,null,null,n),fu(t)}function m0(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Hn(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function fu(t){if(50<fl)throw fl=0,tc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var br={};function kS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,n,a,r){return new kS(t,n,a,r)}function Of(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ya(t,n){var a=t.alternate;return a===null?(a=ei(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function v0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function hu(t,n,a,r,c,f){var x=0;if(r=t,typeof r=="function")Of(r)&&(x=1);else if(typeof r=="string")x=_1(t,a,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Nt:return t=ei(31,a,n,c),t.elementType=Nt,t.lanes=f,t;case I:return Is(a.children,c,f,n);case Q:x=8,c|=24;break;case st:return t=ei(12,a,n,c|2),t.elementType=st,t.lanes=f,t;case rt:return t=ei(13,a,n,c),t.elementType=rt,t.lanes=f,t;case Z:return t=ei(19,a,n,c),t.elementType=Z,t.lanes=f,t;case ae:case V:return t=c|32,t=ei(30,a,n,t),t.elementType=V,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case Y:x=10;break t;case ft:x=9;break t;case W:x=11;break t;case _t:x=14;break t;case St:x=16,r=null;break t}x=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=ei(x,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Is(t,n,a,r){return t=ei(7,t,r,n),t.lanes=a,t}function zf(t,n,a){return t=ei(6,t,null,n),t.lanes=a,t}function g0(t){var n=ei(18,null,null,0);return n.stateNode=t,n}function Pf(t,n,a){return n=ei(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var _0=new WeakMap;function Ai(t,n){if(typeof t=="object"&&t!==null){var a=_0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:wt(n)},_0.set(t,n),n)}return{value:t,source:n,stack:wt(n)}}var Ar=[],wr=0,du=null,ko=0,wi=[],Ri=0,Za=null,Qi=1,Ji="";function Sa(t,n){Ar[wr++]=ko,Ar[wr++]=du,du=t,ko=n}function x0(t,n,a){wi[Ri++]=Qi,wi[Ri++]=Ji,wi[Ri++]=Za,Za=t;var r=Qi;t=Ji;var c=32-Hn(r)-1;r&=~(1<<c),a+=1;var f=32-Hn(n)+c;if(30<f){var x=c-c%5;f=(r&(1<<x)-1).toString(32),r>>=x,c-=x,Qi=1<<32-Hn(n)+c|a<<c|r,Ji=f+t}else Qi=1<<f|a<<c|r,Ji=t}function pu(t){t.return!==null&&(Sa(t,1),x0(t,1,0))}function If(t){for(;t===du;)du=Ar[--wr],Ar[wr]=null,ko=Ar[--wr],Ar[wr]=null;for(;t===Za;)Za=wi[--Ri],wi[Ri]=null,Ji=wi[--Ri],wi[Ri]=null,Qi=wi[--Ri],wi[Ri]=null}function y0(t,n){wi[Ri++]=Qi,wi[Ri++]=Ji,wi[Ri++]=Za,Qi=n.id,Ji=n.overflow,Za=t}var wn=null,tn=null,ye=!1,Ka=null,Ci=!1,Bf=Error(s(519));function Qa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw qo(Ai(n,t)),Bf}function S0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[Wt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<dl.length;a++)Te(dl[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),Lm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),zm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Gg(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Ki),n=!0):n=!1,n||Qa(t,!0)}function mu(t){for(wn=t.return;wn;)switch(wn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:wn=wn.return}}function Rr(t){if(t!==wn)return!1;if(!ye)return mu(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||pd(t.type,t.memoizedProps)),a=!a),a&&tn&&Qa(t),mu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=o_(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));tn=o_(t)}else n===27?(n=tn,ds(t.type)?(t=Ed,Ed=null,tn=t):tn=n):tn=wn?Ni(t.stateNode.nextSibling):null;return!0}function Bs(){tn=wn=null,ye=!1}function Ff(){var t=Ka;return t!==null&&(ai===null?ai=t:ai.push.apply(ai,t),Ka=null),t}function qo(t){Ka===null?Ka=[t]:Ka.push(t)}var Hf=$t(null),Fs=null,Ma=null;function Ja(t,n,a){re(Hf,n._currentValue),n._currentValue=a}function Ea(t){t._currentValue=Hf.current,Pt(Hf)}function vu(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Vf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var x=c.child;f=f.firstContext;t:for(;f!==null;){var A=f;f=c;for(var B=0;B<n.length;B++)if(A.context===n[B]){f.lanes|=a,A=f.alternate,A!==null&&(A.lanes|=a),vu(f.return,a,t),r||(x=null);break t}f=A.next}}else if(c.tag===18){if(x=c.return,x===null)throw Error(s(341));x.lanes|=a,f=x.alternate,f!==null&&(f.lanes|=a),vu(x,a,t),x=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,x=c.alternate,x!==null&&(x.lanes|=a),vu(c.return,a,t),x=c.child,x=x!==null?x.sibling:null):x=c.child;if(x!==null)x.return=c;else for(x=c;x!==null;){if(x===t){x=null;break}if(c=x.sibling,c!==null){c.return=x.return,x=c;break}x=x.return}c=x}}function Hs(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var x=c.alternate;if(x===null)throw Error(s(387));if(x=x.memoizedProps,x!==null){var A=c.type;ci(c.pendingProps.value,x.value)||(t!==null?t.push(A):t=[A])}}else if(c===Je.current){if(x=c.alternate,x===null)throw Error(s(387));x.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push($r):t=[$r])}c=c.return}return t!==null&&Vf(n,t,a,r),n.flags|=262144,t!==null}function gu(t){for(t=t.firstContext;t!==null;){if(!ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Vs(t){Fs=t,Ma=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Nn(t){return M0(Fs,t)}function _u(t,n){return Fs===null&&Vs(t),M0(t,n)}function M0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Ma===null){if(t===null)throw Error(s(308));Ma=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else Ma=Ma.next=n;return a}var qS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},WS=o.unstable_scheduleCallback,YS=o.unstable_NormalPriority,mn={$$typeof:Y,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Gf(){return{controller:new qS,data:new Map,refCount:0}}function Wo(t){t.refCount--,t.refCount===0&&WS(YS,function(){t.controller.abort()})}function E0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Yo=null;function jS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var jo=null,Xf=0,Gs=0,Cr=null;function ZS(t,n){if(jo===null){var a=jo=[];Xf=0,Gs=sd(),Cr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Xf++,n.then(T0,T0),n}function T0(){if(--Xf===0&&(Yo=null,jo!==null)){Cr!==null&&(Cr.status="fulfilled");var t=jo;jo=null,Gs=0,Cr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function KS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var b0=bt.S;bt.S=function(t,n){if(gg=k(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ZS(t,n),Yo!==null)for(var a=Yr;a!==null;)E0(a,Yo),a=a.next;if(a=t.types,a!==null){for(var r=Yr;r!==null;)E0(r,a),r=r.next;if(Gs!==0){r=Yo,r===null&&(r=Yo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}b0!==null&&b0(t,n)};var Xs=$t(null);function kf(){var t=Xs.current;return t!==null?t:Ke.pooledCache}function xu(t,n){n===null?re(Xs,Xs.current):re(Xs,n.pool)}function A0(){var t=kf();return t===null?null:{parent:mn._currentValue,pool:t}}var Dr=Error(s(460)),qf=Error(s(474)),yu=Error(s(542)),Su={then:function(){}};function w0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function R0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ki,Ki),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,D0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ki,Ki);else{if(t=Ke,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,D0(t),t}throw qs=n,Dr}}function ks(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(qs=a,Dr):a}}var qs=null;function C0(){if(qs===null)throw Error(s(459));var t=qs;return qs=null,t}function D0(t){if(t===Dr||t===yu)throw Error(s(483))}var Nr=null,Zo=0;function Mu(t){var n=Zo;return Zo+=1,Nr===null&&(Nr=[]),R0(Nr,t,n)}function $a(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Eu(t,n){throw n.$$typeof===F?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function N0(t){function n(K,G){if(t){var et=K.deletions;et===null?(K.deletions=[G],K.flags|=16):et.push(G)}}function a(K,G){if(!t)return null;for(;G!==null;)n(K,G),G=G.sibling;return null}function r(K){for(var G=new Map;K!==null;)K.key===null?G.set(K.index,K):G.set(K.key,K),K=K.sibling;return G}function c(K,G){return K=ya(K,G),K.index=0,K.sibling=null,K}function f(K,G,et){return K.index=et,t?(et=K.alternate,et!==null?(et=et.index,et<G?(K.flags|=2,G):et):(K.flags|=134217730,G)):(K.flags|=1048576,G)}function x(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function A(K,G,et,mt){return G===null||G.tag!==6?(G=zf(et,K.mode,mt),G.return=K,G):(G=c(G,et),G.return=K,G)}function B(K,G,et,mt){var Xt=et.type;return Xt===I?(K=lt(K,G,et.props.children,mt,et.key),$a(K,et),K):G!==null&&(G.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===St&&ks(Xt)===G.type)?(G=c(G,et.props),$a(G,et),G.return=K,G):(G=hu(et.type,et.key,et.props,null,K.mode,mt),$a(G,et),G.return=K,G)}function J(K,G,et,mt){return G===null||G.tag!==4||G.stateNode.containerInfo!==et.containerInfo||G.stateNode.implementation!==et.implementation?(G=Pf(et,K.mode,mt),G.return=K,G):(G=c(G,et.children||[]),G.return=K,G)}function lt(K,G,et,mt,Xt){return G===null||G.tag!==7?(G=Is(et,K.mode,mt,Xt),G.return=K,G):(G=c(G,et),G.return=K,G)}function gt(K,G,et){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=zf(""+G,K.mode,et),G.return=K,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case C:return et=hu(G.type,G.key,G.props,null,K.mode,et),$a(et,G),et.return=K,et;case w:return G=Pf(G,K.mode,et),G.return=K,G;case St:return G=ks(G),gt(K,G,et)}if(Ct(G)||ut(G))return G=Is(G,K.mode,et,null),G.return=K,G;if(typeof G.then=="function")return gt(K,Mu(G),et);if(G.$$typeof===Y)return gt(K,_u(K,G),et);Eu(K,G)}return null}function j(K,G,et,mt){var Xt=G!==null?G.key:null;if(typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint")return Xt!==null?null:A(K,G,""+et,mt);if(typeof et=="object"&&et!==null){switch(et.$$typeof){case C:return et.key===Xt?B(K,G,et,mt):null;case w:return et.key===Xt?J(K,G,et,mt):null;case St:return et=ks(et),j(K,G,et,mt)}if(Ct(et)||ut(et))return Xt!==null?null:lt(K,G,et,mt,null);if(typeof et.then=="function")return j(K,G,Mu(et),mt);if(et.$$typeof===Y)return j(K,G,_u(K,et),mt);Eu(K,et)}return null}function it(K,G,et,mt,Xt){if(typeof mt=="string"&&mt!==""||typeof mt=="number"||typeof mt=="bigint")return K=K.get(et)||null,A(G,K,""+mt,Xt);if(typeof mt=="object"&&mt!==null){switch(mt.$$typeof){case C:return K=K.get(mt.key===null?et:mt.key)||null,B(G,K,mt,Xt);case w:return K=K.get(mt.key===null?et:mt.key)||null,J(G,K,mt,Xt);case St:return mt=ks(mt),it(K,G,et,mt,Xt)}if(Ct(mt)||ut(mt))return K=K.get(et)||null,lt(G,K,mt,Xt,null);if(typeof mt.then=="function")return it(K,G,et,Mu(mt),Xt);if(mt.$$typeof===Y)return it(K,G,et,_u(G,mt),Xt);Eu(G,mt)}return null}function Ot(K,G,et,mt){for(var Xt=null,we=null,te=G,oe=G=0,_n=null;te!==null&&oe<et.length;oe++){te.index>oe?(_n=te,te=null):_n=te.sibling;var De=j(K,te,et[oe],mt);if(De===null){te===null&&(te=_n);break}t&&te&&De.alternate===null&&n(K,te),G=f(De,G,oe),we===null?Xt=De:we.sibling=De,we=De,te=_n}if(oe===et.length)return a(K,te),ye&&Sa(K,oe),Xt;if(te===null){for(;oe<et.length;oe++)te=gt(K,et[oe],mt),te!==null&&(G=f(te,G,oe),we===null?Xt=te:we.sibling=te,we=te);return ye&&Sa(K,oe),Xt}for(te=r(te);oe<et.length;oe++)_n=it(te,K,oe,et[oe],mt),_n!==null&&(t&&(De=_n.alternate,De!==null&&te.delete(De.key===null?oe:De.key)),G=f(_n,G,oe),we===null?Xt=_n:we.sibling=_n,we=_n);return t&&te.forEach(function(_s){return n(K,_s)}),ye&&Sa(K,oe),Xt}function Yt(K,G,et,mt){if(et==null)throw Error(s(151));for(var Xt=null,we=null,te=G,oe=G=0,_n=null,De=et.next();te!==null&&!De.done;oe++,De=et.next()){te.index>oe?(_n=te,te=null):_n=te.sibling;var _s=j(K,te,De.value,mt);if(_s===null){te===null&&(te=_n);break}t&&te&&_s.alternate===null&&n(K,te),G=f(_s,G,oe),we===null?Xt=_s:we.sibling=_s,we=_s,te=_n}if(De.done)return a(K,te),ye&&Sa(K,oe),Xt;if(te===null){for(;!De.done;oe++,De=et.next())De=gt(K,De.value,mt),De!==null&&(G=f(De,G,oe),we===null?Xt=De:we.sibling=De,we=De);return ye&&Sa(K,oe),Xt}for(te=r(te);!De.done;oe++,De=et.next())De=it(te,K,oe,De.value,mt),De!==null&&(t&&(_n=De.alternate,_n!==null&&te.delete(_n.key===null?oe:_n.key)),G=f(De,G,oe),we===null?Xt=De:we.sibling=De,we=De);return t&&te.forEach(function(D1){return n(K,D1)}),ye&&Sa(K,oe),Xt}function me(K,G,et,mt){if(typeof et=="object"&&et!==null&&et.type===I&&et.key===null&&et.props.ref===void 0&&(et=et.props.children),typeof et=="object"&&et!==null){switch(et.$$typeof){case C:t:{for(var Xt=et.key;G!==null;){if(G.key===Xt){if(Xt=et.type,Xt===I){if(G.tag===7){a(K,G.sibling),mt=c(G,et.props.children),$a(mt,et),mt.return=K,K=mt;break t}}else if(G.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===St&&ks(Xt)===G.type){a(K,G.sibling),mt=c(G,et.props),$a(mt,et),mt.return=K,K=mt;break t}a(K,G);break}else n(K,G);G=G.sibling}et.type===I?(mt=Is(et.props.children,K.mode,mt,et.key),$a(mt,et),mt.return=K,K=mt):(mt=hu(et.type,et.key,et.props,null,K.mode,mt),$a(mt,et),mt.return=K,K=mt)}return x(K);case w:t:{for(Xt=et.key;G!==null;){if(G.key===Xt)if(G.tag===4&&G.stateNode.containerInfo===et.containerInfo&&G.stateNode.implementation===et.implementation){a(K,G.sibling),mt=c(G,et.children||[]),mt.return=K,K=mt;break t}else{a(K,G);break}else n(K,G);G=G.sibling}mt=Pf(et,K.mode,mt),mt.return=K,K=mt}return x(K);case St:return et=ks(et),me(K,G,et,mt)}if(Ct(et))return Ot(K,G,et,mt);if(ut(et)){if(Xt=ut(et),typeof Xt!="function")throw Error(s(150));return et=Xt.call(et),Yt(K,G,et,mt)}if(typeof et.then=="function")return me(K,G,Mu(et),mt);if(et.$$typeof===Y)return me(K,G,_u(K,et),mt);Eu(K,et)}return typeof et=="string"&&et!==""||typeof et=="number"||typeof et=="bigint"?(et=""+et,G!==null&&G.tag===6?(a(K,G.sibling),mt=c(G,et),mt.return=K,K=mt):(a(K,G),mt=zf(et,K.mode,mt),mt.return=K,K=mt),x(K)):a(K,G)}return function(K,G,et,mt){try{Zo=0;var Xt=me(K,G,et,mt);return Nr=null,Xt}catch(te){if(te===Dr||te===yu)throw te;var we=ei(29,te,null,K.mode);return we.lanes=mt,we.return=K,we}finally{}}}var Ws=N0(!0),U0=N0(!1),ts=!1;function Wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Yf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function es(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ns(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Ie&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=fu(t),m0(t,null,a),n}return cu(t,r,n,a),fu(t)}function Ko(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}function jf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var x={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=x:f=f.next=x,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Zf=!1;function Qo(){if(Zf){var t=Cr;if(t!==null)throw t}}function Jo(t,n,a,r){Zf=!1;var c=t.updateQueue;ts=!1;var f=c.firstBaseUpdate,x=c.lastBaseUpdate,A=c.shared.pending;if(A!==null){c.shared.pending=null;var B=A,J=B.next;B.next=null,x===null?f=J:x.next=J,x=B;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,A=lt.lastBaseUpdate,A!==x&&(A===null?lt.firstBaseUpdate=J:A.next=J,lt.lastBaseUpdate=B))}if(f!==null){var gt=c.baseState;x=0,lt=J=B=null,A=f;do{var j=A.lane&-536870913,it=j!==A.lane;if(it?(Ae&j)===j:(r&j)===j){j!==0&&j===Gs&&(Zf=!0),lt!==null&&(lt=lt.next={lane:0,tag:A.tag,payload:A.payload,callback:null,next:null});t:{var Ot=t,Yt=A;j=n;var me=a;switch(Yt.tag){case 1:if(Ot=Yt.payload,typeof Ot=="function"){gt=Ot.call(me,gt,j);break t}gt=Ot;break t;case 3:Ot.flags=Ot.flags&-65537|128;case 0:if(Ot=Yt.payload,j=typeof Ot=="function"?Ot.call(me,gt,j):Ot,j==null)break t;gt=O({},gt,j);break t;case 2:ts=!0}}j=A.callback,j!==null&&(t.flags|=64,it&&(t.flags|=8192),it=c.callbacks,it===null?c.callbacks=[j]:it.push(j))}else it={lane:j,tag:A.tag,payload:A.payload,callback:A.callback,next:null},lt===null?(J=lt=it,B=gt):lt=lt.next=it,x|=j;if(A=A.next,A===null){if(A=c.shared.pending,A===null)break;it=A,A=it.next,it.next=null,c.lastBaseUpdate=it,c.shared.pending=null}}while(!0);lt===null&&(B=gt),c.baseState=B,c.firstBaseUpdate=J,c.lastBaseUpdate=lt,f===null&&(c.shared.lanes=0),us|=x,t.lanes=x,t.memoizedState=gt}}function L0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function O0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)L0(a[t],n)}var is=$t(null),Tu=$t(0);function z0(t,n){t=Ra,re(Tu,t),re(is,n),Ra=t|n.baseLanes}function Kf(){re(Tu,Ra),re(is,is.current)}function Qf(){Ra=Tu.current,Pt(is),Pt(Tu)}var Un=$t(null),Gn=null;function as(t){var n=t.alternate;re(Ln,Ln.current&1),re(Un,t),Gn===null&&(n===null||is.current!==null||n.memoizedState!==null)&&(Gn=t)}function Jf(t){re(Ln,Ln.current),re(Un,t),Gn===null&&(Gn=t)}function P0(t){t.tag===22?(re(Ln,Ln.current),re(Un,t),Gn===null&&(Gn=t)):ss()}function ss(){re(Ln,Ln.current),re(Un,Un.current)}function fi(t){Pt(Un),Gn===t&&(Gn=null),Pt(Ln)}var Ln=$t(0);function $o(t,n){re(Un,Un.current),re(Ln,n)}function $f(t){Pt(Ln),Pt(Un),Gn===t&&(Gn=null)}function bu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Sd(a)||Md(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ta=0,pe=null,We=null,vn=null,Au=!1,Ur=!1,Ys=!1,wu=0,tl=0,Lr=null,QS=0;function un(){throw Error(s(321))}function th(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ci(t[a],n[a]))return!1;return!0}function eh(t,n,a,r,c,f){return Ta=f,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,bt.H=t===null||t.memoizedState===null?xv:yv,Ys=!1,f=a(r,c),Ys=!1,Ur&&(f=B0(n,a,r,c)),I0(t),f}function I0(t){bt.H=Ou;var n=We!==null&&We.next!==null;if(Ta=0,vn=We=pe=null,Au=!1,tl=0,Lr=null,n)throw Error(s(300));t===null||gn||(t=t.dependencies,t!==null&&gu(t)&&(gn=!0))}function B0(t,n,a,r){pe=t;var c=0;do{if(Ur&&(Lr=null),tl=0,Ur=!1,25<=c)throw Error(s(301));if(c+=1,vn=We=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}bt.H=sM,f=n(a,r)}while(Ur);return f}function JS(){var t=bt.H,n=t.useState()[0];return n=typeof n.then=="function"?el(n):n,t=t.useState()[0],(We!==null?We.memoizedState:null)!==t&&(pe.flags|=1024),n}function nh(){var t=wu!==0;return wu=0,t}function ih(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function ah(t){if(Au){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Au=!1}Ta=0,vn=We=pe=null,Ur=!1,tl=wu=0,Lr=null}function Zn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?pe.memoizedState=vn=t:vn=vn.next=t,vn}function dn(){if(We===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=We.next;var n=vn===null?pe.memoizedState:vn.next;if(n!==null)vn=n,We=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));We=t,t={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},vn===null?pe.memoizedState=vn=t:vn=vn.next=t}return vn}function Ru(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function el(t){var n=tl;return tl+=1,Lr===null&&(Lr=[]),t=R0(Lr,t,n),n=pe,(vn===null?n.memoizedState:vn.next)===null&&(n=n.alternate,bt.H=n===null||n.memoizedState===null?xv:yv),t}function Cu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return el(t);if(t.$$typeof===dt)return;if(t.$$typeof===Y)return Nn(t)}throw Error(s(438,String(t)))}function sh(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=Ru(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Se;return n.index++,a}function ba(t,n){return typeof n=="function"?n(t):n}function Du(t){var n=dn();return rh(n,We,t)}function rh(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var x=c.next;c.next=f.next,f.next=x}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var A=x=null,B=null,J=n,lt=!1;do{var gt=J.lane&-536870913;if(gt!==J.lane?(Ae&gt)===gt:(Ta&gt)===gt){var j=J.revertLane;if(j===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),gt===Gs&&(lt=!0);else if((Ta&j)===j){J=J.next,j===Gs&&(lt=!0);continue}else gt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(A=B=gt,x=f):B=B.next=gt,pe.lanes|=j,us|=j;gt=J.action,Ys&&a(f,gt),f=J.hasEagerState?J.eagerState:a(f,gt)}else j={lane:gt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(A=B=j,x=f):B=B.next=j,pe.lanes|=gt,us|=gt;J=J.next}while(J!==null&&J!==n);if(B===null?x=f:B.next=A,!ci(f,t.memoizedState)&&(gn=!0,lt&&(a=Cr,a!==null)))throw a;t.memoizedState=f,t.baseState=x,t.baseQueue=B,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function oh(t){var n=dn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var x=c=c.next;do f=t(f,x.action),x=x.next;while(x!==c);ci(f,n.memoizedState)||(gn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function F0(t,n,a){var r=pe,c=dn(),f=ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var x=!ci((We||c).memoizedState,a);if(x&&(c.memoizedState=a,gn=!0),c=c.queue,ch(G0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||x||vn!==null&&(vn.memoizedState.tag&1)!==0,Or(t?9:8,{destroy:void 0},V0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Ke===null)throw Error(s(349));f||(Ta&127)!==0||H0(r,n,a)}return a}function H0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=Ru(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function V0(t,n,a,r){n.value=a,n.getSnapshot=r,X0(n)&&k0(t)}function G0(t,n,a){return a(function(){X0(n)&&k0(t)})}function X0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ci(t,a)}catch{return!0}}function k0(t){var n=Ps(t,2);n!==null&&si(n,t,2)}function lh(t){var n=Zn();if(typeof t=="function"){var a=t;if(t=a(),Ys){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:t},n}function q0(t,n,a,r){return t.baseState=a,rh(t,We,typeof r=="function"?r:ba)}function $S(t,n,a,r,c){if(Lu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(x){f.listeners.push(x)}};bt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,W0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function W0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=bt.T,x={};x.types=f!==null?f.types:null,bt.T=x;try{var A=a(c,r),B=bt.S;B!==null&&B(x,A),Y0(t,n,A)}catch(J){uh(t,n,J)}finally{f!==null&&x.types!==null&&(f.types=x.types),bt.T=f}}else try{f=a(c,r),Y0(t,n,f)}catch(J){uh(t,n,J)}}function Y0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){j0(t,n,r)},function(r){return uh(t,n,r)}):j0(t,n,a)}function j0(t,n,a){n.status="fulfilled",n.value=a,Z0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,W0(t,a)))}function uh(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Z0(n),n=n.next;while(n!==r)}t.action=null}function Z0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function K0(t,n){return n}function Q0(t,n){if(ye){var a=Ke.formState;if(a!==null){t:{var r=pe;if(ye){if(tn){e:{for(var c=tn,f=Ci;c.nodeType!==8;){if(!f){c=null;break e}if(c=Ni(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){tn=Ni(c.nextSibling),r=c.data==="F!";break t}}Qa(r)}r=!1}r&&(n=a[0])}}return a=Zn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:K0,lastRenderedState:n},a.queue=r,a=vv.bind(null,pe,r),r.dispatch=a,r=lh(!1),f=mh.bind(null,pe,!1,r.queue),r=Zn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=$S.bind(null,pe,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function J0(t){var n=dn();return $0(n,We,t)}function $0(t,n,a){if(n=rh(t,n,K0)[0],t=Du(ba)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=el(n)}catch(x){throw x===Dr?yu:x}else r=n;n=dn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,Or(9,{destroy:void 0},tM.bind(null,c,a),null)),[r,f,t]}function tM(t,n){t.action=n}function tv(t){var n=dn(),a=We;if(a!==null)return $0(n,a,t);dn(),n=n.memoizedState,a=dn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Or(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=Ru(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function ev(){return dn().memoizedState}function Nu(t,n,a,r){var c=Zn();pe.flags|=t,c.memoizedState=Or(1|n,{destroy:void 0},a,r===void 0?null:r)}function Uu(t,n,a,r){var c=dn();r=r===void 0?null:r;var f=c.memoizedState.inst;We!==null&&r!==null&&th(r,We.memoizedState.deps)?c.memoizedState=Or(n,f,a,r):(pe.flags|=t,c.memoizedState=Or(1|n,f,a,r))}function nv(t,n){Nu(8390656,8,t,n)}function ch(t,n){Uu(2048,8,t,n)}function eM(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=Ru(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function iv(t){var n=dn().memoizedState;return eM({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function av(t,n){return Uu(4,2,t,n)}function sv(t,n){return Uu(4,4,t,n)}function rv(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function ov(t,n,a){a=a!=null?a.concat([t]):null,Uu(4,4,rv.bind(null,n,t),a)}function fh(){}function lv(t,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&th(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function uv(t,n){var a=dn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&th(n,r[1]))return r[0];if(r=t(),Ys){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r}function hh(t,n,a){return a===void 0||(Ta&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=xg(),pe.lanes|=t,us|=t,a)}function cv(t,n,a,r){return ci(a,n)?a:is.current!==null?(t=hh(t,a,r),ci(t,n)||(gn=!0),t):(Ta&106)===0||(Ta&1073741824)!==0&&(Ae&261930)===0?(gn=!0,t.memoizedState=a):(t=xg(),pe.lanes|=t,us|=t,n)}function fv(t,n,a,r,c){var f=jt.p;jt.p=f!==0&&8>f?f:8;var x=bt.T,A={};A.types=x!==null?x.types:null,bt.T=A,mh(t,!1,n,a);try{var B=c(),J=bt.S;if(J!==null&&J(A,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var lt=KS(B,r);nl(t,n,lt,mi(t))}else nl(t,n,r,mi(t))}catch(gt){nl(t,n,{then:function(){},status:"rejected",reason:gt},mi())}finally{jt.p=f,x!==null&&A.types!==null&&(x.types=A.types),bt.T=x}}function nM(){}function dh(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=hv(t).queue;fv(t,c,n,H,a===null?nM:function(){return dv(t),a(r)})}function hv(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:H,baseState:H,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:H},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function dv(t){var n=hv(t);n.next===null&&(n=t.alternate.memoizedState),nl(t,n.next.queue,{},mi())}function ph(){return Nn($r)}function pv(){return dn().memoizedState}function mv(){return dn().memoizedState}function iM(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();t=es(a);var r=ns(n,t,a);r!==null&&(si(r,n,a),Ko(r,n,a)),n={cache:Gf()},t.payload=n;return}n=n.return}}function aM(t,n,a){var r=mi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Lu(t)?gv(n,a):(a=Lf(t,n,a,r),a!==null&&(si(a,t,r),_v(a,n,r)))}function vv(t,n,a){var r=mi();nl(t,n,a,r)}function nl(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Lu(t))gv(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var x=n.lastRenderedState,A=f(x,a);if(c.hasEagerState=!0,c.eagerState=A,ci(A,x))return cu(t,n,c,0),Ke===null&&uu(),!1}catch{}finally{}if(a=Lf(t,n,c,r),a!==null)return si(a,t,r),_v(a,n,r),!0}return!1}function mh(t,n,a,r){if(r={lane:2,revertLane:sd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Lu(t)){if(n)throw Error(s(479))}else n=Lf(t,a,r,2),n!==null&&si(n,t,2)}function Lu(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function gv(t,n){Ur=Au=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function _v(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,$(t,a)}}var Ou={readContext:Nn,use:Cu,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},xv={readContext:Nn,use:Cu,useCallback:function(t,n){return Zn().memoizedState=[t,n===void 0?null:n],t},useContext:Nn,useEffect:nv,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,Nu(4194308,4,rv.bind(null,n,t),a)},useLayoutEffect:function(t,n){return Nu(4194308,4,t,n)},useInsertionEffect:function(t,n){Nu(4,2,t,n)},useMemo:function(t,n){var a=Zn();n=n===void 0?null:n;var r=t();if(Ys){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Zn();if(a!==void 0){var c=a(n);if(Ys){Sn(!0);try{a(n)}finally{Sn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=aM.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var n=Zn();return t={current:t},n.memoizedState=t},useState:function(t){t=lh(t);var n=t.queue,a=vv.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:fh,useDeferredValue:function(t,n){var a=Zn();return hh(a,t,n)},useTransition:function(){var t=lh(!1);return t=fv.bind(null,pe,t.queue,!0,!1),Zn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=pe,c=Zn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ke===null)throw Error(s(349));(Ae&127)!==0||H0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,nv(G0.bind(null,r,f,t),[t]),r.flags|=2048,Or(9,{destroy:void 0},V0.bind(null,r,f,a,n),null),a},useId:function(){var t=Zn(),n=Ke.identifierPrefix;if(ye){var a=Ji,r=Qi;a=(r&~(1<<32-Hn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=wu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=QS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:ph,useFormState:Q0,useActionState:Q0,useOptimistic:function(t){var n=Zn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=mh.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:sh,useCacheRefresh:function(){return Zn().memoizedState=iM.bind(null,pe)},useEffectEvent:function(t){var n=Zn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},yv={readContext:Nn,use:Cu,useCallback:lv,useContext:Nn,useEffect:ch,useImperativeHandle:ov,useInsertionEffect:av,useLayoutEffect:sv,useMemo:uv,useReducer:Du,useRef:ev,useState:function(){return Du(ba)},useDebugValue:fh,useDeferredValue:function(t,n){var a=dn();return cv(a,We.memoizedState,t,n)},useTransition:function(){var t=Du(ba)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:el(t),n]},useSyncExternalStore:F0,useId:pv,useHostTransitionStatus:ph,useFormState:J0,useActionState:J0,useOptimistic:function(t,n){var a=dn();return q0(a,We,t,n)},useMemoCache:sh,useCacheRefresh:mv,useEffectEvent:iv},sM={readContext:Nn,use:Cu,useCallback:lv,useContext:Nn,useEffect:ch,useImperativeHandle:ov,useInsertionEffect:av,useLayoutEffect:sv,useMemo:uv,useReducer:oh,useRef:ev,useState:function(){return oh(ba)},useDebugValue:fh,useDeferredValue:function(t,n){var a=dn();return We===null?hh(a,t,n):cv(a,We.memoizedState,t,n)},useTransition:function(){var t=oh(ba)[0],n=dn().memoizedState;return[typeof t=="boolean"?t:el(t),n]},useSyncExternalStore:F0,useId:pv,useHostTransitionStatus:ph,useFormState:tv,useActionState:tv,useOptimistic:function(t,n){var a=dn();return We!==null?q0(a,We,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:sh,useCacheRefresh:mv,useEffectEvent:iv};function vh(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:O({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var gh={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=mi(),c=es(r);c.payload=n,a!=null&&(c.callback=a),n=ns(t,c,r),n!==null&&(si(n,t,r),Ko(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=mi(),c=es(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=ns(t,c,r),n!==null&&(si(n,t,r),Ko(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=mi(),r=es(a);r.tag=2,n!=null&&(r.callback=n),n=ns(t,r,a),n!==null&&(si(n,t,a),Ko(n,t,a))}};function Sv(t,n,a,r,c,f,x){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,x):n.prototype&&n.prototype.isPureReactComponent?!Go(a,r)||!Go(c,f):!0}function Mv(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&gh.enqueueReplaceState(n,n.state,null)}function js(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=O({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function Ev(t){lu(t)}function Tv(t){console.error(t)}function bv(t){lu(t)}function zu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Av(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function _h(t,n,a){return a=es(a),a.tag=3,a.payload={element:null},a.callback=function(){zu(t,n)},a}function wv(t){return t=es(t),t.tag=3,t}function Rv(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){Av(n,a,r)}}var x=a.stateNode;x!==null&&typeof x.componentDidCatch=="function"&&(t.callback=function(){Av(n,a,r),typeof c!="function"&&(cs===null?cs=new Set([this]):cs.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})})}function rM(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Hs(n,a,c,!0),a=Un.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Gn===null?nc():a.alternate===null&&cn===0&&(cn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===Su?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),nd(t,r,c)),!1;case 22:return a.flags|=65536,r===Su?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),nd(t,r,c)),!1}throw Error(s(435,a.tag))}return nd(t,r,c),nc(),!1}if(ye)return n=Un.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==Bf&&(t=Error(s(422),{cause:r}),qo(Ai(t,a)))):(r!==Bf&&(n=Error(s(423),{cause:r}),qo(Ai(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=Ai(r,a),c=_h(t.stateNode,r,c),jf(t,c),cn!==4&&(cn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ai(f,a),cl===null?cl=[f]:cl.push(f),cn!==4&&(cn=2),n===null)return!0;r=Ai(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=_h(a.stateNode,r,t),jf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(cs===null||!cs.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=wv(c),Rv(c,t,a,r),jf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var xh=Error(s(461)),gn=!1;function En(t,n,a,r){n.child=t===null?U0(n,null,a,r):Ws(n,t.child,a,r)}function Cv(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var x={};for(var A in r)A!=="ref"&&(x[A]=r[A])}else x=r;return Vs(n),r=eh(t,n,a,x,f,c),A=nh(),t!==null&&!gn?(ih(t,n,c),Aa(t,n,c)):(ye&&A&&pu(n),n.flags|=1,En(t,n,r,c),n.child)}function Dv(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!Of(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Nv(t,n,f,r,c)):(t=hu(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!wh(t,c)){var x=f.memoizedProps;if(a=a.compare,a=a!==null?a:Go,a(x,r)&&t.ref===n.ref)return Aa(t,n,c)}return n.flags|=1,t=ya(f,r),t.ref=n.ref,t.return=n,n.child=t}function Nv(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(Go(f,r)&&t.ref===n.ref)if(gn=!1,n.pendingProps=r=f,wh(t,c))(t.flags&131072)!==0&&(gn=!0);else return n.lanes=t.lanes,Aa(t,n,c)}return yh(t,n,a,r,c)}function Uv(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Lv(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&xu(n,f!==null?f.cachePool:null),f!==null?z0(n,f):Kf(),P0(n);else return r=n.lanes=536870912,Lv(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(xu(n,f.cachePool),z0(n,f),ss(),n.memoizedState=null):(t!==null&&xu(n,null),Kf(),ss());return En(t,n,c,a),n.child}function il(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Lv(t,n,a,r,c){var f=kf();return f=f===null?null:{parent:mn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&xu(n,null),Kf(),P0(n),t!==null&&Hs(t,n,r,!0),n.childLanes=c,null}function Pu(t,n){return n=Iu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function Ov(t,n,a){return Ws(n,t.child,null,a),t=Pu(n,n.pendingProps),t.flags|=2,fi(n),n.memoizedState=null,t}function oM(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(r.mode==="hidden")return t=Pu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},il(null,t);if(Jf(n),(t=tn)?(t=r_(t,Ci),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=g0(t),a.return=n,n.child=a,wn=n,tn=null)):t=null,t===null)throw Qa(n);return n.lanes=536870912,null}return Pu(n,r)}var f=t.memoizedState;if(f!==null){var x=f.dehydrated;if(Jf(n),c)if(n.flags&256)n.flags&=-257,n=Ov(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(gn||Hs(t,n,a,!1),c=(a&t.childLanes)!==0,gn||c){if(is.current===null){if(r=Ke,r!==null&&(x=ct(r,a),x!==0&&x!==f.retryLane))throw f.retryLane=x,Ps(t,x),si(r,t,x),xh;nc()}n=Ov(t,n,a)}else t=f.treeContext,tn=Ni(x.nextSibling),wn=n,ye=!0,Ka=null,Ci=!1,t!==null&&y0(n,t),n=Pu(n,r),n.flags|=134221824;return n}return t=ya(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function zr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function yh(t,n,a,r,c){return Vs(n),a=eh(t,n,a,r,void 0,c),r=nh(),t!==null&&!gn?(ih(t,n,c),Aa(t,n,c)):(ye&&r&&pu(n),n.flags|=1,En(t,n,a,c),n.child)}function zv(t,n,a,r,c,f){return Vs(n),n.updateQueue=null,a=B0(n,r,a,c),I0(t),r=nh(),t!==null&&!gn?(ih(t,n,f),Aa(t,n,f)):(ye&&r&&pu(n),n.flags|=1,En(t,n,a,f),n.child)}function Pv(t,n,a,r,c){if(Vs(n),n.stateNode===null){var f=br,x=a.contextType;typeof x=="object"&&x!==null&&(f=Nn(x)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=gh,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Wf(n),x=a.contextType,f.context=typeof x=="object"&&x!==null?Nn(x):br,f.state=n.memoizedState,x=a.getDerivedStateFromProps,typeof x=="function"&&(vh(n,a,x,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(x=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),x!==f.state&&gh.enqueueReplaceState(f,f.state,null),Jo(n,r,f,c),Qo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var A=n.memoizedProps,B=js(a,A);f.props=B;var J=f.context,lt=a.contextType;x=br,typeof lt=="object"&&lt!==null&&(x=Nn(lt));var gt=a.getDerivedStateFromProps;lt=typeof gt=="function"||typeof f.getSnapshotBeforeUpdate=="function",A=n.pendingProps!==A,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(A||J!==x)&&Mv(n,f,r,x),ts=!1;var j=n.memoizedState;f.state=j,Jo(n,r,f,c),Qo(),J=n.memoizedState,A||j!==J||ts?(typeof gt=="function"&&(vh(n,a,gt,r),J=n.memoizedState),(B=ts||Sv(n,a,B,r,j,J,x))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),f.props=r,f.state=J,f.context=x,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Yf(t,n),x=n.memoizedProps,lt=js(a,x),f.props=lt,gt=n.pendingProps,j=f.context,J=a.contextType,B=br,typeof J=="object"&&J!==null&&(B=Nn(J)),A=a.getDerivedStateFromProps,(J=typeof A=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(x!==gt||j!==B)&&Mv(n,f,r,B),ts=!1,j=n.memoizedState,f.state=j,Jo(n,r,f,c),Qo();var it=n.memoizedState;x!==gt||j!==it||ts||t!==null&&t.dependencies!==null&&gu(t.dependencies)?(typeof A=="function"&&(vh(n,a,A,r),it=n.memoizedState),(lt=ts||Sv(n,a,lt,r,j,it,B)||t!==null&&t.dependencies!==null&&gu(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,it,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,it,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=it),f.props=r,f.state=it,f.context=B,r=lt):(typeof f.componentDidUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||x===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,zr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Ws(n,t.child,null,c),n.child=Ws(n,null,a,c)):En(t,n,a,c),n.memoizedState=f.state,t=n.child):t=Aa(t,n,c),t}function Iv(t,n,a,r){return Bs(),n.flags|=256,En(t,n,a,r),n.child}var Sh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mh(t){return{baseLanes:t,cachePool:A0()}}function Eh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=pi),t}function Bv(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,x;if((x=f)||(x=t!==null&&t.memoizedState===null?!1:(Ln.current&2)!==0),x&&(c=!0,n.flags&=-129),x=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(c?as(n):ss(),(t=tn)?(t=r_(t,Ci),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Za!==null?{id:Qi,overflow:Ji}:null,retryLane:536870912,hydrationErrors:null},a=g0(t),a.return=n,n.child=a,wn=n,tn=null)):t=null,t===null)throw Qa(n);return Md(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(ss(),c=n.mode,f=Iu({mode:"hidden",children:f},c),r=Is(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Mh(a),r.childLanes=Eh(t,x,a),n.memoizedState=Sh,il(null,r)):(as(n),Th(n,f))}var A=t.memoizedState;if(A!==null){var B=A.dehydrated;if(B!==null)return lM(t,n,f,x,r,B,A,a)}return c?(ss(),c=r.fallback,f=n.mode,A=t.child,B=A.sibling,r=ya(A,{mode:"hidden",children:r.children}),r.subtreeFlags=A.subtreeFlags&1206910976,B!==null?c=ya(B,c):(c=Is(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,il(null,r),r=n.child,c=t.child.memoizedState,c===null?c=Mh(a):(f=c.cachePool,f!==null?(A=mn._currentValue,f=f.parent!==A?{parent:A,pool:A}:f):f=A0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=Eh(t,x,a),n.memoizedState=Sh,il(t.child,r)):(as(n),a=t.child,t=a.sibling,a=ya(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(x=n.deletions,x===null?(n.deletions=[t],n.flags|=16):x.push(t)),n.child=a,n.memoizedState=null,a)}function Th(t,n){return n=Iu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Iu(t,n){return t=ei(22,t,null,n),t.lanes=0,t}function Bu(t,n,a){return Ws(n,t.child,null,a),t=Th(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function lM(t,n,a,r,c,f,x,A){if(a)return n.flags&256?(as(n),n.flags&=-257,Bu(t,n,A)):n.memoizedState!==null?(ss(),n.child=t.child,n.flags|=128,null):(ss(),f=c.fallback,x=n.mode,c=Iu({mode:"visible",children:c.children},x),f=Is(f,x,A,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Ws(n,t.child,null,A),c=n.child,c.memoizedState=Mh(A),c.childLanes=Eh(t,r,A),n.memoizedState=Sh,il(null,c));if(as(n),Md(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,qo({value:c,source:null,stack:null})),Bu(t,n,A)}if(gn||Hs(t,n,A,!1),r=(A&t.childLanes)!==0,gn||r){if(is.current!==null)return Bu(t,n,A);if(r=Ke,r!==null&&(c=ct(r,A),c!==0&&c!==x.retryLane))throw x.retryLane=c,Ps(t,c),si(r,t,c),xh;return Sd(f)||nc(),Bu(t,n,A)}return Sd(f)?(n.flags|=192,n.child=t.child,null):(t=x.treeContext,tn=Ni(f.nextSibling),wn=n,ye=!0,Ka=null,Ci=!1,t!==null&&y0(n,t),n=Th(n,c.children),n.flags|=134221824,n)}function Fv(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),vu(t.return,n,a)}function Hv(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&bu(a)===null&&(n=t),t=t.sibling}return n}function Fu(t,n,a,r,c,f){var x=t.memoizedState;x===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(x.isBackwards=n,x.rendering=null,x.renderingStartTime=0,x.last=r,x.tail=a,x.tailMode=c,x.treeForkCount=f)}function bh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Ah(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var x=Ln.current;if(n.flags&128)return $o(n,x),null;var A=(x&2)!==0;if(A?(x=x&1|2,n.flags|=128):x&=1,$o(n,x),c==="backwards"&&t!==null?(bh(t),En(t,n,r,a),bh(t)):En(t,n,r,a),r=ye?ko:0,!A&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Fv(t,a,n);else if(t.tag===19)Fv(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Hv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,bh(n)),Fu(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&bu(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Fu(n,!0,a,null,f,r);break;case"together":Fu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Hv(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Fu(n,!1,c,a,f,r)}return n.child}function Vv(t,n,a){var r=n.pendingProps;return Ja(n,n.type,r.value),En(t,n,r.children,a),n.child}function Aa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),us|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Hs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ya(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ya(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function wh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&gu(t)))}function uM(t,n,a){switch(n.tag){case 3:P(n,n.stateNode.containerInfo),Ja(n,mn,t.memoizedState.cache),Bs();break;case 27:case 5:ot(n);break;case 4:P(n,n.stateNode.containerInfo);break;case 10:Ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Jf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return as(n),n.flags|=128,null;r=Hs(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Bv(t,n,a):(as(n),t=Aa(t,n,a),t!==null?t.sibling:null)}as(n);break;case 19:if(n.flags&128)return Ah(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Hs(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Ah(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),$o(n,Ln.current),r)break;return null;case 22:return n.lanes=0,Uv(t,n,a,n.pendingProps);case 24:Ja(n,mn,t.memoizedState.cache)}return Aa(t,n,a)}function Gv(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)gn=!0;else{if(!wh(t,a)&&(n.flags&128)===0)return gn=!1,uM(t,n,a);gn=(t.flags&131072)!==0}else gn=!1,ye&&(n.flags&1048576)!==0&&x0(n,ko,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=ks(n.elementType),n.type=t,typeof t=="function")Of(t)?(r=js(t,r),n.tag=1,n=Pv(null,n,t,r,a)):(n.tag=0,n=yh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===W){n.tag=11,n=Cv(null,n,t,r,a);break t}else if(c===_t){n.tag=14,n=Dv(null,n,t,r,a);break t}else if(c===Y){n.tag=10,n.type=t,n=Vv(null,n,a);break t}}throw n=zt(t)||t,Error(s(306,n,""))}}return n;case 0:return yh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=js(r,n.pendingProps),Pv(t,n,r,c,a);case 3:t:{if(P(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Yf(t,n),Jo(n,r,null,a);var x=n.memoizedState;if(r=x.cache,Ja(n,mn,r),r!==f.cache&&Vf(n,[mn],a,!0),Qo(),r=x.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:x.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Iv(t,n,r,a);break t}else if(r!==c){c=Ai(Error(s(424)),n),qo(c),n=Iv(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(tn=Ni(t.firstChild),wn=n,ye=!0,Ka=null,Ci=!0,a=U0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Bs(),r===c){n=Aa(t,n,a);break t}En(t,n,r,a)}n=n.child}return n;case 26:return zr(t,n),t===null?(a=d_(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Wg(n.type,n.pendingProps,Ze.current,n)):n.memoizedState=d_(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return ot(n),t===null&&ye&&(r=n.stateNode=u_(n.type,n.pendingProps,Ze.current),wn=n,Ci=!0,c=tn,ds(n.type)?(Ed=c,tn=Ni(r.firstChild)):tn=c),En(t,n,n.pendingProps.children,a),zr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((c=r=tn)&&(r=i1(r,n.type,n.pendingProps,Ci),r!==null?(n.stateNode=r,wn=n,tn=Ni(r.firstChild),Ci=!1,c=!0):c=!1),c||Qa(n)),ot(n),c=n.type,f=n.pendingProps,x=t!==null?t.memoizedProps:null,r=f.children,pd(c,f)?r=null:x!==null&&pd(c,x)&&(n.flags|=32),n.memoizedState!==null&&(c=eh(t,n,JS,null,null,a),$r._currentValue=c),zr(t,n),En(t,n,r,a),n.child;case 6:return t===null&&ye&&((t=a=tn)&&(a=a1(a,n.pendingProps,Ci),a!==null?(n.stateNode=a,wn=n,tn=null,t=!0):t=!1),t||Qa(n)),null;case 13:return Bv(t,n,a);case 4:return P(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ws(n,null,r,a):En(t,n,r,a),n.child;case 11:return Cv(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,zr(t,n),En(t,n,r,a),n.child;case 8:return En(t,n,n.pendingProps.children,a),n.child;case 12:return En(t,n,n.pendingProps.children,a),n.child;case 10:return Vv(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Vs(n),c=Nn(c),r=r(c),n.flags|=1,En(t,n,r,a),n.child;case 14:return Dv(t,n,n.type,n.pendingProps,a);case 15:return Nv(t,n,n.type,n.pendingProps,a);case 19:return Ah(t,n,a);case 31:return oM(t,n,a);case 22:return Uv(t,n,a,n.pendingProps);case 24:return Vs(n),r=Nn(mn),t===null?(c=kf(),c===null&&(c=Ke,f=Gf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Wf(n),Ja(n,mn,c)):((t.lanes&a)!==0&&(Yf(t,n),Jo(n,null,null,a),Qo()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ja(n,mn,r)):(r=f.cache,Ja(n,mn,r),r!==c.cache&&Vf(n,[mn],a,!0))),En(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&pu(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:zr(t,n),En(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function wa(t){t.flags|=4}function Rh(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?g_(n,r):g_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(Eg())t.flags|=8192;else throw qs=Su,qf}else t.flags&=-16777217}function Xv(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!__(n))if(Eg())t.flags|=8192;else throw qs=Su,qf}function Hu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Jl():536870912,t.lanes|=n,Hr|=n)}function al(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function en(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function cM(t,n,a){var r=n.pendingProps;switch(If(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(n),null;case 1:return en(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ea(mn),R(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Rr(n)?wa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Ff())),en(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(wa(n),f!==null?(en(n),Xv(n,f)):(en(n),Rh(n,c,null,r,a))):f?f!==t.memoizedState?(wa(n),en(n),Xv(n,f)):(en(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&wa(n),en(n),Rh(n,c,t,r,a)),null;case 27:if(vt(n),a=Ze.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&wa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}t=Gt.current,Rr(n)?S0(n):(t=u_(c,r,a),n.stateNode=t,wa(n))}return en(n),n.subtreeFlags&=-33554433,null;case 5:if(vt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&wa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return en(n),n.subtreeFlags&=-33554433,null}if(f=Gt.current,Rr(n))S0(n);else{var x=ml(Ze.current);switch(f){case 1:f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=x.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=x.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=x.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?x.createElement("select",{is:r.is}):x.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?x.createElement(c,{is:r.is}):x.createElement(c)}}f[Ut]=n,f[Wt]=r;t:for(x=n.child;x!==null;){if(x.tag===5||x.tag===6)f.appendChild(x.stateNode);else if(x.tag!==4&&x.tag!==27&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===n)break t;for(;x.sibling===null;){if(x.return===null||x.return===n)break t;x=x.return}x.sibling.return=x.return,x=x.sibling}n.stateNode=f;t:switch(zn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&wa(n)}}return en(n),n.subtreeFlags&=-33554433,Rh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&wa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=Ze.current,Rr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=wn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Gg(t.nodeValue,a)),t||Qa(n,!0)}else t=ml(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return en(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=Rr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),t=!1}else a=Ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return en(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=Rr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Ut]=n}else Bs(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;en(n),c=!1}else c=Ff(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Hu(n,n.updateQueue),en(n),null);case 4:return R(),t===null&&ud(n.stateNode.containerInfo),n.flags|=67108864,en(n),null;case 10:return Ea(n.type),en(n),null;case 19:if($f(n),r=n.memoizedState,r===null)return en(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)al(r,!1);else{if(cn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=bu(t),f!==null){for(n.flags|=128,al(r,!1),t=f.updateQueue,n.updateQueue=t,Hu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)v0(a,t),a=a.sibling;return $o(n,Ln.current&1|2),ye&&Sa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&k()>Ju&&(n.flags|=128,c=!0,al(r,!1),n.lanes=4194304)}else{if(!c)if(t=bu(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Hu(n,t),al(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ye)return en(n),null}else 2*k()-r.renderingStartTime>Ju&&a!==536870912&&(n.flags|=128,c=!0,al(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=k(),t.sibling=null,f=Ln.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ye?$o(n,f):(a=f,re(Un,n),re(Ln,a),Gn===null&&(Gn=n)),ye&&Sa(n,r.treeForkCount),t}return en(n),null;case 22:case 23:return fi(n),Qf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(en(n),n.subtreeFlags&6&&(n.flags|=8192)):en(n),a=n.updateQueue,a!==null&&Hu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Pt(Xs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Ea(mn),en(n),null;case 25:return null;case 30:return n.flags|=33554432,en(n),null}throw Error(s(156,n.tag))}function fM(t,n){switch(If(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ea(mn),R(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return vt(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(s(340));Bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(fi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Bs()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return $f(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return R(),null;case 10:return Ea(n.type),null;case 22:case 23:return fi(n),Qf(),t!==null&&Pt(Xs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ea(mn),null;case 25:return null;default:return null}}function kv(t,n){switch(If(n),n.tag){case 3:Ea(mn),R();break;case 26:case 27:case 5:vt(n);break;case 4:R();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:$f(n);break;case 10:Ea(n.type);break;case 22:case 23:fi(n),Qf(),t!==null&&Pt(Xs);break;case 24:Ea(mn)}}function sl(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,x=a.inst;r=f(),x.destroy=r}a=a.next}while(a!==c)}}catch(A){Ve(n,n.return,A)}}function rs(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var x=r.inst,A=x.destroy;if(A!==void 0){x.destroy=void 0,c=n;var B=a,J=A;try{J()}catch(lt){Ve(c,B,lt)}}}r=r.next}while(r!==f)}}catch(lt){Ve(n,n.return,lt)}}function qv(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{O0(n,a)}catch(r){Ve(t,t.return,r)}}}function Wv(t,n,a){a.props=js(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ve(t,n,r)}}function $i(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=_a(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=$g(f)),r=c.ref;break;case 7:if(t.stateNode===null){var x=new vi(t);m(t.child,!1,e1,x,void 0,void 0),t.stateNode=x}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(A){Ve(t,n,A)}}function On(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Ve(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Ve(t,n,c)}else a.current=null}function Vu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)s_(t.stateNode,n[a])}function Yv(t){for(var n=t.return;n!==null&&(Dh(n)&&s_(t.stateNode,n.stateNode),!Ch(n));)n=n.return}function rl(t){for(var n=t.return;n!==null&&(Dh(n)&&n1(t.stateNode,n.stateNode),!Ch(n));)n=n.return}function Ch(t){return t.tag===5||t.tag===3||t.tag===27}function Dh(t){return t&&t.tag===7&&t.stateNode!==null}function Nh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Ve(t,t.return,c)}}function Uh(t,n,a){try{var r=t.stateNode;IM(r,t.type,a,n),r[Wt]=n}catch(c){Ve(t,t.return,c)}}function jv(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ds(t.type)||t.tag===4}function Lh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||jv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ds(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Oh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ki)),Vu(t,r),Le=!0;else if(c!==4&&(c===27&&(Vu(t,r),r=null,ds(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(Oh(t,n,a,r),t=t.sibling;t!==null;)Oh(t,n,a,r),t=t.sibling}function Gu(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Vu(t,r),Le=!0;else if(c!==4&&(c===27&&(Vu(t,r),r=null,ds(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Gu(t,n,a,r),t=t.sibling;t!==null;)Gu(t,n,a,r),t=t.sibling}function Zv(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);zn(n,r,a),n[Ut]=t,n[Wt]=a}catch(f){Ve(t,t.return,f)}}var Xu=!1,hi=null;function Kv(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Xu=!0)}var ta=null;function Qv(){var t=ta;return ta=null,t}var ni=0;function Pr(t,n,a,r,c){return ni=0,Jv(t.child,n,a,r,c)}function Jv(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var x=t.stateNode;if(r!==null){var A=gd(x);r.push(A),A.view&&(f=!0)}else f||gd(x).view&&(f=!0);Xu=!0,Qg(x,ni===0?n:n+"_"+ni,a),ni++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Jv(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function ea(t,n){for(;t!==null;)t.tag===5?Jg(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ea(t.child,n)),t=t.sibling}function ku(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(ku(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=xa(n.default,n.share),n!=="none"&&(Pr(t,a,n,null,!1)||ea(t.child,!1))}t=t.sibling}}function zh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=_a(r,a),f=xa(r.default,a.paired?r.share:r.enter);f!=="none"?Pr(t,c,f,null,!1)?(ku(t),a.paired||n||kr(t,r.onEnter)):ea(t.child,!1):ku(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)zh(t,n),t=t.sibling;else ku(t)}function Ph(t){if(hi!==null&&hi.size!==0){var n=hi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=xa(a.default,a.share);if(f!=="none"&&(Pr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,kr(t,a.onShare)):ea(t.child,!1)),n.delete(r),n.size===0)break}}}Ph(t)}t=t.sibling}}}function Ih(t){if(t.tag===30){var n=t.memoizedProps,a=_a(n,t.stateNode),r=hi!==null?hi.get(a):void 0,c=xa(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Pr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,hi.delete(a),kr(t,n.onShare)):kr(t,n.onExit):ea(t.child,!1)),hi!==null&&Ph(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Ih(t),t=t.sibling;else hi!==null&&Ph(t)}function $v(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=_a(n,t.stateNode);n=xa(n.default,n.update),t.flags&=-5,n!=="none"&&Pr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&$v(t);t=t.sibling}}function Bh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ea(t.child,!1))}Bh(t)}t=t.sibling}}function qu(t){if(t.tag===30)t.stateNode.paired=null,ea(t.child,!1),Bh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)qu(t),t=t.sibling;else Bh(t)}function tg(t){for(t=t.child;t!==null;)t.tag===30?ea(t.child,!1):(t.subtreeFlags&33554432)!==0&&tg(t),t=t.sibling}function Fh(t,n,a,r,c,f,x){for(var A=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&ni<f.length){var J=f[ni],lt=gd(B);(J.view||lt.view)&&(A=!0);var gt;if(gt=(t.flags&4)===0)if(lt.clip)gt=!0;else{gt=J.rect;var j=lt.rect;gt=gt.y!==j.y||gt.x!==j.x||gt.height!==j.height||gt.width!==j.width}gt&&(t.flags|=4),lt.abs?lt=!J.abs:(J=J.rect,lt=lt.rect,lt=J.height!==lt.height||J.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Qg(B,ni===0?a:a+"_"+ni,c),A&&(t.flags&4)!==0||(ta===null&&(ta=[]),ta.push(B,ni===0?r:r+"_"+ni,n.memoizedProps)),ni++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&x?t.flags|=n.flags&32:Fh(t,n.child,a,r,c,f,x)&&(A=!0));n=n.sibling}return A}function eg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=_a(a,r),f=xa(a.default,a.update),x;x=t.memoizedState,t.memoizedState=null,r=t;var A=t.child;ni=0,c=Fh(r,A,c,c,f,x,!1),(t.flags&4)!==0&&c&&kr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&eg(t);t=t.sibling}}var Rn=!1,Fe=!1,na=!1,Hh=!1,ng=typeof WeakSet=="function"?WeakSet:Set,Cn=null,ia=!1,ol=!1,Wu=!1,Vh=!1;function hM(t,n,a){if(t=t.containerInfo,hd=to,t=r0(t),wf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,x=c.focusNode;c=c.focusOffset;try{r.nodeType,x.nodeType}catch{r=null;break t}var A=0,B=-1,J=-1,lt=0,gt=0,j=t,it=null;e:for(;;){for(var Ot;j!==r||f!==0&&j.nodeType!==3||(B=A+f),j!==x||c!==0&&j.nodeType!==3||(J=A+c),j.nodeType===3&&(A+=j.nodeValue.length),(Ot=j.firstChild)!==null;)it=j,j=Ot;for(;;){if(j===t)break e;if(it===r&&++lt===f&&(B=A),it===x&&++gt===c&&(J=A),(Ot=j.nextSibling)!==null)break;j=it,it=j.parentNode}j=Ot}r=B===-1||J===-1?null:{start:B,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(dd={focusedElem:t,selectionRange:r},to=!1,a=(a&335544064)===a,Cn=n,n=a?9270:1024;Cn!==null;){if(t=Cn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&Ih(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Kv(t),Yu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&Ih(r),Yu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Kv(t),Yu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Cn=r):(a&&$v(t),Yu(a))}}hi=null}function Yu(t){for(;Cn!==null;){var n=Cn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var x=js(n.type,c);a=f.getSnapshotBeforeUpdate(x,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(A){Ve(n,n.return,A)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)yd(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":yd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=_a(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=xa(c.default,c.update),c!=="none"&&Pr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Cn=r;break}Cn=n.return}}function ig(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:aa(t,a),r&4&&sl(5,a);break;case 1:if(aa(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(x){Ve(a,a.return,x)}else{var c=js(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(x){Ve(a,a.return,x)}}r&64&&qv(a),r&512&&$i(a,a.return);break;case 3:if(aa(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{O0(t,n)}catch(x){Ve(a,a.return,x)}}break;case 27:n===null&&r&4&&Zv(a);case 26:case 5:aa(t,a),n===null&&r&4&&Nh(a),r&512&&$i(a,a.return);break;case 12:aa(t,a);break;case 31:aa(t,a),r&4&&og(t,a);break;case 13:aa(t,a),r&4&&lg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=TM.bind(null,a),s1(t,a))));break;case 22:if(r=a.memoizedState!==null||Rn,!r){var f=n!==null&&n.memoizedState!==null||Fe;n=Rn,c=Fe,Rn=r,(Fe=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Vi(t,a,r)):aa(t,a),Rn=n,Fe=c}break;case 30:aa(t,a),r&512&&$i(a,a.return);break;case 7:r&512&&$i(a,a.return);default:aa(t,a)}}function Gh(t,n){for(t=t.child;t!==null;)ag(t,n),t=t.sibling}function ag(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,x=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=x==null||typeof x=="boolean"?"":(""+x).trim()}}catch(B){Ve(t,t.return,B)}Xh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(B){Ve(t,t.return,B)}break;case 18:try{var A=t.stateNode;n?Kg(A,!0):Kg(t.stateNode,!1)}catch(B){Ve(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Gh(t,n);break;default:Gh(t,n)}}function Xh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:ag(a,r);break t;case 22:a.memoizedState===null&&Xh(a,r);break t;default:Xh(a,r)}}t=t.sibling}}function sg(t){var n=t.alternate;n!==null&&(t.alternate=null,sg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ne(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,ii=!1;function Fi(t,n,a){for(a=a.child;a!==null;)rg(t,n,a),a=a.sibling}function rg(t,n,a){if(rn&&typeof rn.onCommitFiberUnmount=="function")try{rn.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Fe||On(a,n),Fi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Fe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||On(a,n),rl(a);var r=an,c=ii;ds(a.type)&&(an=a.stateNode,ii=!1),Fi(t,n,a),c_(a.stateNode,a.type,a.memoizedProps),an=r,ii=c;break;case 5:Fe||On(a,n),rl(a);case 6:if(a.tag===6&&rl(a),r=an,c=ii,an=null,Fi(t,n,a),an=r,ii=c,an!==null)if(ii)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(a.stateNode),Le=!0}catch(f){Ve(a,n,f)}else try{an.removeChild(a.stateNode),Le=!0}catch(f){Ve(a,n,f)}break;case 18:an!==null&&(ii?(t=an,Zg(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),eo(t)):Zg(an,a.stateNode));break;case 4:r=an,c=ii,an=a.stateNode.containerInfo,ii=!0,Fi(t,n,a),an=r,ii=c;break;case 0:case 11:case 14:case 15:rs(2,a,n),Fe||rs(4,a,n),Fi(t,n,a);break;case 1:Fe||(On(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Wv(a,n,r)),Fi(t,n,a);break;case 21:Fi(t,n,a);break;case 22:Fe=(r=Fe)||a.memoizedState!==null,Fi(t,n,a),Fe=r;break;case 30:On(a,n),Fi(t,n,a);break;case 7:Fe||On(a,n),Fi(t,n,a);break;default:Fi(t,n,a)}}function og(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{eo(t)}catch(a){Ve(n,n.return,a)}}}function lg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{eo(t)}catch(a){Ve(n,n.return,a)}}function dM(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new ng),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new ng),n;default:throw Error(s(435,t.tag))}}function ju(t,n){var a=dM(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=bM.bind(null,t,r);r.then(c,c)}})}function Kn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],x=t,A=n,B=A;t:for(;B!==null;){switch(B.tag){case 27:if(ds(B.type)){an=B.stateNode,ii=!1;break t}break;case 5:an=B.stateNode,ii=!1;break t;case 3:case 4:an=B.stateNode.containerInfo,ii=!0;break t}B=B.return}if(an===null)throw Error(s(160));rg(x,A,f),an=null,ii=!1,x=f.alternate,x!==null&&(x.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)ug(n,t,a),n=n.sibling}var Hi=null;function ug(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var x=r[f];x.ref.impl=x.nextImpl}Kn(n,t,a),Qn(t),c&4&&(rs(3,t,t.return),sl(3,t),rs(5,t,t.return));break;case 1:Kn(n,t,a),Qn(t),c&512&&(Fe||r===null||On(r,r.return)),c&64&&Rn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Hi,Kn(n,t,a),Qn(t),c&512&&(Fe||r===null||On(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Rn)t.stateNode=Wg(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[ze]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),zn(r,n,a),r[Ut]=t,Ue(r),n=r;break t;case"link":if(f=v_("link","href",c).get(n+(a.href||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(x,1);break e}}r=c.createElement(n),zn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=v_("meta","content",c).get(n+(a.content||""))){for(x=0;x<f.length;x++)if(r=f[x],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(x,1);break e}}r=c.createElement(n),zn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,Ue(r),n=r}t.stateNode=n}else Rn||wd(f,t.type,t.stateNode);else t.stateNode=m_(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Fe||n.parentNode.removeChild(n)):c.count--,a===null?Rn||wd(f,t.type,t.stateNode):m_(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Uh(t,t.memoizedProps,r.memoizedProps);break;case 27:Kn(n,t,a),Qn(t),c&512&&(Fe||r===null||On(r,r.return)),r!==null&&c&4&&Uh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=na,na=!1,Kn(n,t,a),na=f,Qn(t),c&512&&(Fe||r===null||On(r,r.return)),t.flags&32){n=t.stateNode;try{_r(n,""),Le=!0}catch(lt){Ve(t,t.return,lt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,Uh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Hh=!0);break;case 6:if(Kn(n,t,a),Qn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(lt){Ve(t,t.return,lt)}}break;case 3:if(Le=!1,uc=null,f=Hi,Hi=vl(n.containerInfo),Kn(n,t,a),Hi=f,Qn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{eo(n.containerInfo)}catch(lt){Ve(t,t.return,lt)}Hh&&(Hh=!1,cg(t)),Le=!1;break;case 4:c=na,na=Rn,r=Dm(),f=Hi,Hi=vl(t.stateNode.containerInfo),Kn(n,t,a),Qn(t),Hi=f,Le&&ol&&(Wu=!0),Le=r,na=c;break;case 12:Kn(n,t,a),Qn(t);break;case 31:Kn(n,t,a),Qn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ju(t,n)));break;case 13:Kn(n,t,a),Qn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Qu=k()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ju(t,n)));break;case 22:f=t.memoizedState!==null,x=r!==null&&r.memoizedState!==null;var A=Rn,B=Fe,J=na;Rn=A||f,na=J||f,Fe=B||x,Kn(n,t,a),Fe=B,na=J,Rn=A,Qn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||x||Rn||Fe||(n=x||Fe,a=Rn,r=Fe,Rn=f||Rn,Fe=n,os(t,2),Rn=a,Fe=r),!f&&na||Gh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,ju(t,a))));break;case 19:Kn(n,t,a),Qn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,ju(t,n)));break;case 30:c&512&&(Fe||r===null||On(r,r.return)),c=Dm(),f=ol,x=(a&335544064)===a,A=t.memoizedProps,ol=x&&xa(A.default,A.update)!=="none",Kn(n,t,a),Qn(t),x&&r!==null&&Le&&(t.flags|=4),ol=f,Le=c;break;case 21:break;case 7:c&512&&(Fe||r===null||On(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Kn(n,t,a),Qn(t)}}function Qn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(jv(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(Dh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(Ch(c))break;c=c.return}var x=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var A=a.stateNode,B=Lh(t);Gu(t,B,A,x);break;case 5:var J=a.stateNode;a.flags&32&&(_r(J,""),a.flags&=-33);var lt=Lh(t);Gu(t,lt,J,x);break;case 3:case 4:var gt=a.stateNode.containerInfo,j=Lh(t);Oh(t,j,gt,x);break;default:throw Error(s(161))}}catch(it){Ve(t,t.return,it)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function cg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;cg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,to=!0,n.reset(),to=!1),t=t.sibling}}function Ir(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)fg(n,t),n=n.sibling;else eg(n)}function fg(t,n){var a=t.alternate;if(a===null)zh(t,!1);else switch(t.tag){case 3:if(Vh=ia=!1,Qv(),Ir(n,t),!ia&&!Wu){if(t=ta,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Jg(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Vh=!0}ta=null;break;case 5:Ir(n,t);break;case 4:r=ia,ia=!1,Ir(n,t),ia&&(Wu=!0),ia=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?zh(t,!1):Ir(n,t));break;case 30:r=ia,c=Qv(),ia=!1,Ir(n,t),ia&&(t.flags|=4);var f=t.memoizedProps,x=t.stateNode;n=_a(f,x),x=_a(a.memoizedProps,x);var A=xa(f.default,f.update);A==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ni=0,n=Fh(t,a,n,x,A,f,!0),ni!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(kr(t,t.memoizedProps.onUpdate),ta=c):c!==null&&(c.push.apply(c,ta),ta=c),ia=(t.flags&32)!==0?!0:r;break;default:Ir(n,t)}}function aa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)ig(t,n.alternate,n),n=n.sibling}function os(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:rs(4,a,a.return),os(a,r);break;case 1:On(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Wv(a,a.return,c),os(a,r);break;case 27:(r&2)!==0&&c_(a.stateNode,a.type,a.memoizedProps);case 5:On(a,a.return),a.tag!==5&&a.tag!==27||rl(a),os(a,r);break;case 6:rl(a);break;case 26:On(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Fe||c.parentNode.removeChild(c),os(a,r);break;case 22:a.memoizedState===null&&os(a,r);break;case 30:On(a,a.return),os(a,r);break;case 7:On(a,a.return);default:os(a,r)}t=t.sibling}}function Vi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,x=f.flags,A=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Vi(c,f,a),sl(4,f);break;case 1:if(Vi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(lt){Ve(r,r.return,lt)}if(r=f,c=r.updateQueue,c!==null){var B=r.stateNode;try{var J=c.shared.hiddenCallbacks;if(J!==null)for(c.shared.hiddenCallbacks=null,c=0;c<J.length;c++)L0(J[c],B)}catch(lt){Ve(r,r.return,lt)}}A&&x&64&&qv(f),$i(f,f.return);break;case 27:(a&2)!==0&&Zv(f);case 5:f.tag!==5&&f.tag!==27||Yv(f),Vi(c,f,a),A&&r===null&&x&4&&Nh(f),$i(f,f.return);break;case 6:Yv(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Rn||wd(vl(B.ownerDocument),f.type,B),Vi(c,f,a),A&&r===null&&x&4&&Nh(f),$i(f,f.return);break;case 12:Vi(c,f,a);break;case 31:Vi(c,f,a),A&&x&4&&og(c,f);break;case 13:Vi(c,f,a),A&&x&4&&lg(c,f);break;case 22:f.memoizedState===null&&Vi(c,f,a),$i(f,f.return);break;case 30:Vi(c,f,a),$i(f,f.return);break;case 7:$i(f,f.return);default:Vi(c,f,a)}n=n.sibling}}function kh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Wo(a))}function qh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Wo(t))}function Di(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)hg(t,n,a,r),n=n.sibling;else c&&tg(n)}function hg(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&qu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Di(t,n,a,r),f&2048&&sl(9,n);break;case 1:Di(t,n,a,r);break;case 3:Di(t,n,a,r),c&&Vh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Wo(f)));break;case 12:if(f&2048){Di(t,n,a,r),f=n.stateNode;try{var x=n.memoizedProps,A=x.id,B=x.onPostCommit;typeof B=="function"&&B(A,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){Ve(n,n.return,J)}}else Di(t,n,a,r);break;case 31:Di(t,n,a,r);break;case 13:Di(t,n,a,r);break;case 23:break;case 22:x=n.stateNode,A=n.alternate,n.memoizedState!==null?(c&&A!==null&&A.memoizedState===null&&qu(A),x._visibility&2?Di(t,n,a,r):ll(t,n)):(c&&A!==null&&A.memoizedState!==null&&qu(n),x._visibility&2?Di(t,n,a,r):(x._visibility|=2,Br(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&kh(A,n);break;case 24:Di(t,n,a,r),f&2048&&qh(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ea(f.child,!0),ea(n.child,!0))),Di(t,n,a,r);break;default:Di(t,n,a,r)}}function Br(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,x=n,A=a,B=r,J=x.flags;switch(x.tag){case 0:case 11:case 15:Br(f,x,A,B,c),sl(8,x);break;case 23:break;case 22:var lt=x.stateNode;x.memoizedState!==null?lt._visibility&2?Br(f,x,A,B,c):ll(f,x):(lt._visibility|=2,Br(f,x,A,B,c)),c&&J&2048&&kh(x.alternate,x);break;case 24:Br(f,x,A,B,c),c&&J&2048&&qh(x.alternate,x);break;default:Br(f,x,A,B,c)}n=n.sibling}}function ll(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:ll(a,r),c&2048&&kh(r.alternate,r);break;case 24:ll(a,r),c&2048&&qh(r.alternate,r);break;default:ll(a,r)}n=n.sibling}}var Zs=8192;function Ks(t,n,a){if(t.subtreeFlags&Zs)for(t=t.child;t!==null;)dg(t,n,a),t=t.sibling}function dg(t,n,a){switch(t.tag){case 26:Ks(t,n,a),t.flags&Zs&&(t.memoizedState!==null?x1(a,Hi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&y_(a,t)));break;case 5:Ks(t,n,a),t.flags&Zs&&(t=t.stateNode,(n&335544128)===n&&y_(a,t));break;case 3:case 4:var r=Hi;Hi=vl(t.stateNode.containerInfo),Ks(t,n,a),Hi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Zs,Zs=16777216,Ks(t,n,a),Zs=r):Ks(t,n,a));break;case 30:if((t.flags&Zs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,hi===null&&(hi=new Map),hi.set(r,c)}Ks(t,n,a);break;default:Ks(t,n,a)}}function pg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function ul(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Cn=r,vg(r,t)}pg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)mg(t),t=t.sibling}function mg(t){switch(t.tag){case 0:case 11:case 15:ul(t),t.flags&2048&&rs(9,t,t.return);break;case 3:ul(t);break;case 12:ul(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Zu(t)):ul(t);break;default:ul(t)}}function Zu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Cn=r,vg(r,t)}pg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:rs(8,n,n.return),Zu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Zu(n));break;default:Zu(n)}t=t.sibling}}function vg(t,n){for(;Cn!==null;){var a=Cn;switch(a.tag){case 0:case 11:case 15:rs(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Wo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Cn=r;else t:for(a=t;Cn!==null;){r=Cn;var c=r.sibling,f=r.return;if(sg(r),r===a){Cn=null;break t}if(c!==null){c.return=f,Cn=c;break t}Cn=f}}}var pM={getCacheForType:function(t){var n=Nn(mn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Nn(mn).controller.signal}},mM=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Ke=null,Ee=null,Ae=0,He=0,di=null,ls=!1,Fr=!1,Wh=!1,Ra=0,cn=0,us=0,Qs=0,Ku=0,pi=0,Hr=0,cl=null,ai=null,Yh=!1,Qu=0,gg=0,Ju=1/0,$u=null,cs=null,on=0,Gi=null,Js=null,sa=0,jh=0,Zh=null,_g=null,Vr=null,Gr=null,Xr=null,fl=0,tc=null;function mi(){return(Ie&2)!==0&&Ae!==0?Ae&-Ae:bt.T!==null?sd():At()}function xg(){if(pi===0)if((Ae&536870912)===0||ye){var t=ma;ma<<=1,(ma&3932160)===0&&(ma=262144),pi=t}else pi=536870912;return t=Un.current,t!==null&&(t.flags|=32),pi}function kr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=$g(_a(t.memoizedProps,a))),Gr===null&&(Gr=[]),Gr.push(n.bind(null,r))}}function si(t,n,a){(t===Ke&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(qr(t,0),fs(t,Ae,pi,!1)),Ls(t,a),((Ie&2)===0||t!==Ke)&&(t===Ke&&((Ie&2)===0&&(Qs|=a),cn===4&&fs(t,Ae,pi,!1)),ra(t))}function yg(t,n,a){if((Ie&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||qa(t,n),c=r?_M(t,n):Qh(t,n,!0),f=r;do{if(c===0){Fr&&!r&&fs(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!vM(a)){c=Qh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var x=0;else x=t.pendingLanes&-536870913,x=x!==0?x:x&536870912?536870912:0;if(x!==0){n=x;t:{var A=t;c=cl;var B=A.current.memoizedState.isDehydrated;if(B&&(qr(A,x).flags|=256),x=Qh(A,x,!1),x!==2&&x!==6){if(Wh&&!B){A.errorRecoveryDisabledLanes|=f,Qs|=f,c=4;break t}f=ai,ai=c,f!==null&&(ai===null?ai=f:ai.push.apply(ai,f))}c=x}if(f=!1,c!==2)continue}}if(c===1){qr(t,0),fs(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:fs(r,n,pi,!ls);break t;case 2:ai=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Qu+300-k(),10<c)){if(fs(r,n,pi,!ls),Us(r,0,!0)!==0)break t;sa=n,r.timeoutHandle=vd(Sg.bind(null,r,a,ai,$u,Yh,n,pi,Qs,Hr,ls,f,"Throttled",-0,0),c);break t}Sg(r,a,ai,$u,Yh,n,pi,Qs,Hr,ls,f,null,-0,0)}}break}while(!0);ra(t)}function Sg(t,n,a,r,c,f,x,A,B,J,lt,gt,j,it){t.timeoutHandle=-1;var Ot=n.subtreeFlags,Yt=(f&335544064)===f;if(gt=null,(Yt||Ot&8192||(Ot&16785408)===16785408)&&(gt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ki},hi=null,dg(n,f,gt),Yt&&(Ot=gt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Ot.count++,Ot.waitingForViewTransition=!0,Ot=xl.bind(Ot),Yt.finished.then(Ot,Ot))),Ot=(f&62914560)===f?Qu-k():(f&4194048)===f?gg-k():0,Ot=y1(gt,Ot),Ot!==null)){sa=f,t.cancelPendingCommit=Ot(Cg.bind(null,t,n,f,a,r,c,x,A,B,J,lt,gt,null,j,it)),fs(t,f,x,!J);return}Cg(t,n,f,a,r,c,x,A,B,J,lt,gt)}function vM(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!ci(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fs(t,n,a,r){n=Ql(t,n),n&=~Ku,n&=~Qs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Hn(c),x=1<<f;r[f]=-1,c&=~x}a!==0&&D(t,a,n)}function ec(){return(Ie&6)===0?(hl(0),!1):!0}function Kh(){if(Ee!==null){if(He===0)var t=Ee.return;else t=Ee,Ma=Fs=null,ah(t),Nr=null,Zo=0,t=Ee;for(;t!==null;)kv(t.alternate,t),t=t.return;Ee=null}}function qr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,HM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),sa=0,Kh(),Ke=t,Ee=a=ya(t.current,null),Ae=n,He=0,di=null,ls=!1,Fr=qa(t,n),Wh=!1,Hr=pi=Ku=Qs=us=cn=0,ai=cl=null,Yh=!1,Ra=Ql(t,n),uu(),a}function Mg(t,n){pe=null,bt.H=Ou,n===Dr||n===yu?(n=C0(),He=3):n===qf?(n=C0(),He=4):He=n===xh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,Ee===null&&(cn=1,zu(t,Ai(n,t.current)))}function Eg(){var t=Un.current;return t===null?!0:(Ae&4194048)===Ae?Gn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Gn:!1}function Tg(){var t=bt.H;return bt.H=Ou,t===null?Ou:t}function bg(){var t=bt.A;return bt.A=pM,t}function nc(){cn=4,ls||(Ae&4194048)!==Ae&&Un.current!==null||(Fr=!0),(us&134217727)===0&&(Qs&134217727)===0||Ke===null||fs(Ke,Ae,pi,!1)}function Qh(t,n,a){var r=Ie;Ie|=2;var c=Tg(),f=bg();(Ke!==t||Ae!==n)&&($u=null,qr(t,n)),n=!1;var x=cn;t:do try{if(He!==0&&Ee!==null){var A=Ee,B=di;switch(He){case 8:Kh(),x=6;break t;case 3:case 2:case 9:case 6:Un.current===null&&(n=!0);var J=He;if(He=0,di=null,Wr(t,A,B,J),a&&Fr){x=0;break t}break;default:J=He,He=0,di=null,Wr(t,A,B,J)}}gM(),x=cn;break}catch(lt){Mg(t,lt)}while(!0);return n&&t.shellSuspendCounter++,Ma=Fs=null,Ie=r,bt.H=c,bt.A=f,Ee===null&&(Ke=null,Ae=0,uu()),x}function gM(){for(;Ee!==null;)Ag(Ee)}function _M(t,n){var a=Ie;Ie|=2;var r=Tg(),c=bg();Ke!==t||Ae!==n?($u=null,Ju=k()+500,qr(t,n)):Fr=qa(t,n);t:do try{if(He!==0&&Ee!==null){n=Ee;var f=di;e:switch(He){case 1:He=0,di=null,Wr(t,n,f,1);break;case 2:case 9:if(w0(f)){He=0,di=null,wg(n);break}n=function(){He!==2&&He!==9||Ke!==t||(He=7),ra(t)},f.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:w0(f)?(He=0,di=null,wg(n)):(He=0,di=null,Wr(t,n,f,7));break;case 5:var x=null;switch(Ee.tag){case 26:x=Ee.memoizedState;case 5:case 27:var A=Ee;if(x?__(x):A.stateNode.complete){He=0,di=null;var B=A.sibling;if(B!==null)Ee=B;else{var J=A.return;J!==null?(Ee=J,ic(J)):Ee=null}break e}}He=0,di=null,Wr(t,n,f,5);break;case 6:He=0,di=null,Wr(t,n,f,6);break;case 8:Kh(),cn=6;break t;default:throw Error(s(462))}}xM();break}catch(lt){Mg(t,lt)}while(!0);return Ma=Fs=null,bt.H=r,bt.A=c,Ie=a,Ee!==null?0:(Ke=null,Ae=0,uu(),cn)}function xM(){for(;Ee!==null&&!Bt();)Ag(Ee)}function Ag(t){var n=Gv(t.alternate,t,Ra);t.memoizedProps=t.pendingProps,n===null?ic(t):Ee=n}function wg(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=zv(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=zv(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:ah(n);var r=n;r===wn&&(ye?(mu(r),r.tag===5&&r.stateNode!=null&&(tn=r.stateNode)):(mu(r),ye=!0));default:kv(a,n),n=Ee=v0(n,Ra),n=Gv(a,n,Ra)}t.memoizedProps=t.pendingProps,n===null?ic(t):Ee=n}function Wr(t,n,a,r){Ma=Fs=null,ah(n),Nr=null,Zo=0;var c=n.return;try{if(rM(t,c,n,a,Ae)){cn=1,zu(t,Ai(a,t.current)),Ee=null;return}}catch(f){if(c!==null)throw Ee=c,f;cn=1,zu(t,Ai(a,t.current)),Ee=null;return}n.flags&32768?(ye||r===1?t=!0:Fr||(Ae&536870912)!==0?t=!1:(ls=t=!0,(r===2||r===9||r===3||r===6)&&(r=Un.current,r!==null&&r.tag===13&&(r.flags|=16384))),Rg(n,t)):ic(n)}function ic(t){var n=t;do{if((n.flags&32768)!==0){Rg(n,ls);return}t=n.return;var a=cM(n.alternate,n,Ra);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);cn===0&&(cn=5)}function Rg(t,n){do{var a=fM(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);cn=6,Ee=null}function Cg(t,n,a,r,c,f,x,A,B,J,lt,gt){t.cancelPendingCommit=null;do ac();while(on!==0);if((Ie&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ke&&(Ee=Ke=null,Ae=0),Js=n,Gi=t,sa=a,Zh=c,_g=r,yM(t,n,a,x,A,B,gt)}}function yM(t,n,a,r,c,f,x){var A=n.lanes|n.childLanes;if(jh=A,A|=Uf,uf(t,a,A,r,c,f),Gr=null,(a&335544064)===a?(Xr=jS(t),r=10262):(Xr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,AM(Et,function(){return ed(),null})):(t.callbackNode=null,t.callbackPriority=0),Xu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null,c=jt.p,jt.p=2,f=Ie,Ie|=4;try{hM(t,n,a)}finally{Ie=f,jt.p=c,bt.T=r}}on=1,Xu?Vr=WM(x,t.containerInfo,Xr,Jh,$h,MM,td,ed,SM):(Jh(),$h(),td())}function SM(t){if(on!==0){var n=Gi.onRecoverableError;n(t,{componentStack:null})}}function MM(){on===3&&(on=0,fg(Js,Gi),on=4)}function Jh(){if(on===1){on=0;var t=Gi,n=Js,a=sa,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=bt.T,bt.T=null;var c=jt.p;jt.p=2;var f=Ie;Ie|=4;try{ol=Wu=!1,ug(n,t,a),a=dd;var x=r0(t.containerInfo),A=a.focusedElem,B=a.selectionRange;if(x!==A&&A&&A.ownerDocument&&s0(A.ownerDocument.documentElement,A)){if(B!==null&&wf(A)){var J=B.start,lt=B.end;if(lt===void 0&&(lt=J),"selectionStart"in A)A.selectionStart=J,A.selectionEnd=Math.min(lt,A.value.length);else{var gt=A.ownerDocument||document,j=gt&&gt.defaultView||window;if(j.getSelection){var it=j.getSelection(),Ot=A.textContent.length,Yt=Math.min(B.start,Ot),me=B.end===void 0?Yt:Math.min(B.end,Ot);!it.extend&&Yt>me&&(x=me,me=Yt,Yt=x);var K=a0(A,Yt),G=a0(A,me);if(K&&G&&(it.rangeCount!==1||it.anchorNode!==K.node||it.anchorOffset!==K.offset||it.focusNode!==G.node||it.focusOffset!==G.offset)){var et=gt.createRange();et.setStart(K.node,K.offset),it.removeAllRanges(),Yt>me?(it.addRange(et),it.extend(G.node,G.offset)):(et.setEnd(G.node,G.offset),it.addRange(et))}}}}for(gt=[],it=A;it=it.parentNode;)it.nodeType===1&&gt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof A.focus=="function"&&A.focus(),A=0;A<gt.length;A++){var mt=gt[A];mt.element.scrollLeft=mt.left,mt.element.scrollTop=mt.top}}to=!!hd,dd=hd=null}finally{Ie=f,jt.p=c,bt.T=r}}t.current=n,on=2}}function $h(){if(on===2){on=0;var t=Gi,n=Js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=bt.T,bt.T=null;var r=jt.p;jt.p=2;var c=Ie;Ie|=4;try{ig(t,n.alternate,n)}finally{Ie=c,jt.p=r,bt.T=a}}on=3}}function td(){if(on===4||on===3){on=0;var t=Vr;Vr=null,de();var n=Gi,a=Js,r=sa,c=_g,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?on=5:(on=0,Js=Gi=null,Dg(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(cs=null),tt(r),a=a.stateNode,rn&&typeof rn.onCommitFiberRoot=="function")try{rn.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=bt.T,f=jt.p,jt.p=2,bt.T=null;try{for(var x=n.onRecoverableError,A=0;A<c.length;A++){var B=c[A];x(B.value,{componentStack:B.stack})}}finally{bt.T=a,jt.p=f}}if(c=Gr,x=Xr,Xr=null,c!==null&&(Gr=null,x===null&&(x=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(x),a!==void 0&&t.finished.finally(a);(sa&3)!==0&&ac(),ra(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===tc?fl++:(fl=0,tc=n):(fl=0,tc=null),hl(0)}}function Dg(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Wo(n)))}function ac(){return Vr!==null&&(Vr.skipTransition(),Vr=null),Jh(),$h(),td(),ed()}function ed(){if(on!==5)return!1;var t=Gi,n=jh;jh=0;var a=tt(sa),r=bt.T,c=jt.p;try{jt.p=32>a?32:a,bt.T=null,a=Zh,Zh=null;var f=Gi,x=sa;if(on=0,Js=Gi=null,sa=0,(Ie&6)!==0)throw Error(s(331));var A=Ie;if(Ie|=4,mg(f.current),hg(f,f.current,x,a),Ie=A,hl(0,!1),rn&&typeof rn.onPostCommitFiberRoot=="function")try{rn.onPostCommitFiberRoot(be,f)}catch{}return!0}finally{jt.p=c,bt.T=r,Dg(t,n)}}function Ng(t,n,a){n=Ai(a,n),n=_h(t.stateNode,n,2),t=ns(t,n,2),t!==null&&(Ls(t,2),ra(t))}function Ve(t,n,a){if(t.tag===3)Ng(t,t,a);else for(;n!==null;){if(n.tag===3){Ng(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(cs===null||!cs.has(r))){t=Ai(a,t),a=wv(2),r=ns(n,a,2),r!==null&&(Rv(a,r,n,t),Ls(r,2),ra(r));break}}n=n.return}}function nd(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new mM;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Wh=!0,c.add(a),t=EM.bind(null,t,n,a),n.then(t,t))}function EM(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ke===t&&(Ae&a)===a&&((cn===4||cn===3&&(Ae&62914560)===Ae&&300>k()-Qu)&&(Ie&2)===0?qr(t,0):Ku|=a,Hr===Ae&&(Hr=0)),ra(t)}function Ug(t,n){n===0&&(n=Jl()),t=Ps(t,n),t!==null&&(Ls(t,n),ra(t))}function TM(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),Ug(t,a)}function bM(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Ug(t,a)}function AM(t,n){return se(t,n)}var Yr=null,jr=null,id=!1,sc=!1,ad=!1,hs=0;function ra(t){t!==jr&&t.next===null&&(jr===null?Yr=jr=t:jr=jr.next=t),sc=!0,id||(id=!0,RM())}function hl(t,n){if(!ad&&sc){ad=!0;do for(var a=!1,r=Yr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var x=r.suspendedLanes,A=r.pingedLanes;f=(1<<31-Hn(42|t)+1)-1,f&=c&~(x&~A),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Pg(r,f))}else f=Ae,f=Us(r,r===Ke?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||qa(r,f)||(a=!0,Pg(r,f));r=r.next}while(a);ad=!1}}function wM(){Lg()}function Lg(){sc=id=!1;var t=0;hs!==0&&FM()&&(t=hs);for(var n=k(),a=null,r=Yr;r!==null;){var c=r.next,f=Og(r,n);f===0?(r.next=null,a===null?Yr=c:a.next=c,c===null&&(jr=a)):(a=r,(t!==0||(f&3)!==0)&&(sc=!0)),r=c}on!==0&&on!==5||hl(t),hs!==0&&(hs=0)}function Og(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var x=31-Hn(f),A=1<<x,B=c[x];B===-1?((A&a)===0||(A&r)!==0)&&(c[x]=lf(A,n)):B<=n&&(t.expiredLanes|=A),f&=~A}if(n=Ke,a=Ae,a=Us(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&Qt(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||qa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&Qt(r),tt(a)){case 2:case 8:a=kt;break;case 32:a=Et;break;case 268435456:a=Zt;break;default:a=Et}return r=zg.bind(null,t),a=se(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&Qt(r),t.callbackPriority=2,t.callbackNode=null,2}function zg(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ac()&&t.callbackNode!==a)return null;var r=Ae;return r=Us(t,t===Ke?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(yg(t,r,n),Og(t,k()),t.callbackNode!=null&&t.callbackNode===a?zg.bind(null,t):null)}function Pg(t,n){if(ac())return null;yg(t,n,!0)}function RM(){VM(function(){(Ie&6)!==0?se(Lt,wM):Lg()})}function sd(){if(hs===0){var t=Gs;t===0&&(t=Ds,Ds<<=1,(Ds&261888)===0&&(Ds=256)),hs=t}return hs}function Ig(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:eu(t)}function CM(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=Ig((c[Wt]||null).action),x=r.submitter;x&&(n=(n=x[Wt]||null)?Ig(n.formAction):x.getAttribute("formAction"),n!==null&&(f=n,x=null));var A=new su("action","action",null,r,c);t.push({event:A,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(hs!==0){var B=new FormData(c,x);dh(a,{pending:!0,data:B,method:c.method,action:f},null,B)}}else typeof f=="function"&&(A.preventDefault(),B=new FormData(c,x),dh(a,{pending:!0,data:B,method:c.method,action:f},f,B))},currentTarget:c}]})}}for(var rd=0;rd<Nf.length;rd++){var od=Nf[rd],DM=od.toLowerCase(),NM=od[0].toUpperCase()+od.slice(1);Bi(DM,"on"+NM)}Bi(u0,"onAnimationEnd"),Bi(c0,"onAnimationIteration"),Bi(f0,"onAnimationStart"),Bi("dblclick","onDoubleClick"),Bi("focusin","onFocus"),Bi("focusout","onBlur"),Bi(HS,"onTransitionRun"),Bi(VS,"onTransitionStart"),Bi(GS,"onTransitionCancel"),Bi(h0,"onTransitionEnd"),ln("onMouseEnter",["mouseout","mouseover"]),ln("onMouseLeave",["mouseout","mouseover"]),ln("onPointerEnter",["pointerout","pointerover"]),ln("onPointerLeave",["pointerout","pointerover"]),pn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),pn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),pn("onBeforeInput",["compositionend","keypress","textInput","paste"]),pn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),pn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),pn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),UM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(dl));function Bg(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var x=r.length-1;0<=x;x--){var A=r[x],B=A.instance,J=A.currentTarget;if(A=A.listener,B!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=J;try{f(c)}catch(lt){lu(lt)}c.currentTarget=null,f=B}else for(x=0;x<r.length;x++){if(A=r[x],B=A.instance,J=A.currentTarget,A=A.listener,B!==f&&c.isPropagationStopped())break t;f=A,c.currentTarget=J;try{f(c)}catch(lt){lu(lt)}c.currentTarget=null,f=B}}}}function Te(t,n){var a=n[ee];a===void 0&&(a=n[ee]=new Set);var r=t+"__bubble";a.has(r)||(Fg(n,t,2,!1),a.add(r))}function ld(t,n,a){var r=0;n&&(r|=4),Fg(a,t,r,n)}var rc="_reactListening"+Math.random().toString(36).slice(2);function ud(t){if(!t[rc]){t[rc]=!0,$e.forEach(function(a){a!=="selectionchange"&&(UM.has(a)||ld(a,!1,t),ld(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[rc]||(n[rc]=!0,ld("selectionchange",!1,n))}}function Fg(t,n,a,r){switch(R_(n)){case 2:var c=T1;break;case 8:c=b1;break;default:c=Cd}a=c.bind(null,n,a,t),c=void 0,!gf||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function cd(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var x=r.tag;if(x===3||x===4){var A=r.stateNode.containerInfo;if(A===c)break;if(x===4)for(x=r.return;x!==null;){var B=x.tag;if((B===3||B===4)&&x.stateNode.containerInfo===c)return;x=x.return}for(;A!==null;){if(x=Pe(A),x===null)return;if(B=x.tag,B===5||B===6||B===26||B===27){r=f=x;continue t}A=A.parentNode}}r=r.return}Fm(function(){var J=f,lt=mf(a),gt=[];t:{var j=d0.get(t);if(j!==void 0){var it=su,Ot=t;switch(t){case"keypress":if(iu(a)===0)break t;case"keydown":case"keyup":it=vS;break;case"focusin":Ot="focus",it=Sf;break;case"focusout":Ot="blur",it=Sf;break;case"beforeblur":case"afterblur":it=Sf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=Gm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=aS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=SS;break;case u0:case c0:case f0:it=oS;break;case h0:it=ES;break;case"scroll":case"scrollend":it=nS;break;case"wheel":it=bS;break;case"copy":case"cut":case"paste":it=uS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=km;break;case"submit":it=xS;break;case"toggle":case"beforetoggle":it=wS}var Yt=(n&4)!==0,me=!Yt&&(t==="scroll"||t==="scrollend"),K=Yt?j!==null?j+"Capture":null:j;Yt=[];for(var G=J,et;G!==null;){var mt=G;if(et=mt.stateNode,mt=mt.tag,mt!==5&&mt!==26&&mt!==27||et===null||K===null||(mt=zo(G,K),mt!=null&&Yt.push(pl(G,mt,et))),me)break;G=G.return}0<Yt.length&&(j=new it(j,Ot,null,a,lt),gt.push({event:j,listeners:Yt}))}}if((n&7)===0){t:{if(it=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",it&&a!==pf&&(Ot=a.relatedTarget||a.fromElement)&&(Pe(Ot)||Ot[ie]))break t;(j||it)&&(Ot=lt.window===lt?lt:(it=lt.ownerDocument)?it.defaultView||it.parentWindow:window,j?(it=a.relatedTarget||a.toElement,j=J,it=it?Pe(it):null,it!==null&&(me=u(it),Yt=it.tag,it!==me||Yt!==5&&Yt!==27&&Yt!==6)&&(it=null)):(j=null,it=J),j!==it&&(Yt=Gm,mt="onMouseLeave",K="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=km,mt="onPointerLeave",K="onPointerEnter",G="pointer"),me=j==null?Ot:Mn(j),et=it==null?Ot:Mn(it),Ot=new Yt(mt,G+"leave",j,a,lt),Ot.target=me,Ot.relatedTarget=et,mt=null,Pe(lt)===J&&(Yt=new Yt(K,G+"enter",it,a,lt),Yt.target=et,Yt.relatedTarget=me,mt=Yt),me=mt,Yt=j&&it?L(j,it,LM):null,j!==null&&Hg(gt,Ot,j,Yt,!1),it!==null&&me!==null&&Hg(gt,me,it,Yt,!0)))}t:{if(j=J?Mn(J):window,it=j.nodeName&&j.nodeName.toLowerCase(),it==="select"||it==="input"&&j.type==="file")var Xt=Jm;else if(Km(j))if($m)Xt=IS;else{Xt=zS;var we=OS}else it=j.nodeName,!it||it.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?J&&df(J.elementType)&&(Xt=Jm):Xt=PS;if(Xt&&(Xt=Xt(t,J))){Qm(gt,Xt,a,lt);break t}we&&we(t,j,J)}switch(we=J?Mn(J):window,t){case"focusin":(Km(we)||we.contentEditable==="true")&&(Mr=we,Rf=J,Xo=null);break;case"focusout":Xo=Rf=Mr=null;break;case"mousedown":Cf=!0;break;case"contextmenu":case"mouseup":case"dragend":Cf=!1,o0(gt,a,lt);break;case"selectionchange":if(FS)break;case"keydown":case"keyup":o0(gt,a,lt)}var te;if(Ef)t:{switch(t){case"compositionstart":var oe="onCompositionStart";break t;case"compositionend":oe="onCompositionEnd";break t;case"compositionupdate":oe="onCompositionUpdate";break t}oe=void 0}else Sr?jm(t,a)&&(oe="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(oe="onCompositionStart");oe&&(qm&&a.locale!=="ko"&&(Sr||oe!=="onCompositionStart"?oe==="onCompositionEnd"&&Sr&&(te=Hm()):(Ya=lt,_f="value"in Ya?Ya.value:Ya.textContent,Sr=!0)),we=oc(J,oe),0<we.length&&(oe=new Xm(oe,t,null,a,lt),gt.push({event:oe,listeners:we}),te?oe.data=te:(te=Zm(a),te!==null&&(oe.data=te)))),(te=CS?DS(t,a):NS(t,a))&&(oe=oc(J,"onBeforeInput"),0<oe.length&&(we=new Xm("onBeforeInput","beforeinput",null,a,lt),gt.push({event:we,listeners:oe}),we.data=te)),CM(gt,t,J,a,lt)}Bg(gt,n)})}function pl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function oc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=zo(t,a),c!=null&&r.unshift(pl(t,c,f)),c=zo(t,n),c!=null&&r.push(pl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function LM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Hg(t,n,a,r,c){for(var f=n._reactName,x=[];a!==null&&a!==r;){var A=a,B=A.alternate,J=A.stateNode;if(A=A.tag,B!==null&&B===r)break;A!==5&&A!==26&&A!==27||J===null||(B=J,c?(J=zo(a,f),J!=null&&x.unshift(pl(a,J,B))):c||(J=zo(a,f),J!=null&&x.push(pl(a,J,B)))),a=a.return}x.length!==0&&t.push({event:n,listeners:x})}var OM=/\r\n?/g,zM=/\u0000|\uFFFD/g;function Vg(t){return(typeof t=="string"?t:""+t).replace(OM,`
`).replace(zM,"")}function Gg(t,n){return n=Vg(n),Vg(t)===n}function Ge(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||_r(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&_r(t,""+r);else return;break;case"className":tu(t,"class",r);break;case"tabIndex":tu(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":tu(t,a,r);break;case"style":Im(t,r,f);return;case"data":if(n!=="object"){tu(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=eu(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",c.name,c,null),Ge(t,n,"formEncType",c.formEncType,c,null),Ge(t,n,"formMethod",c.formMethod,c,null),Ge(t,n,"formTarget",c.formTarget,c,null)):(Ge(t,n,"encType",c.encType,c,null),Ge(t,n,"method",c.method,c,null),Ge(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=eu(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ki);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=eu(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),$l(t,"popover",r);break;case"xlinkActuate":va(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":va(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":va(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":va(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":va(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":va(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":va(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":va(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":va(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":$l(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=tS.get(a)||a,$l(t,a,r);else return}Le=!0}function fd(t,n,a,r,c,f){switch(a){case"style":Im(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));f?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")_r(t,r);else if(typeof r=="number"||typeof r=="bigint")_r(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ki);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Yn.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Wt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):$l(t,a,r)}return}Le=!0}function zn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var x=a[f];if(x!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,f,x,a,null)}}c&&Ge(t,n,"srcSet",a.srcSet,a,null),r&&Ge(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var A=f=x=c=null,B=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":c=lt;break;case"type":x=lt;break;case"checked":B=lt;break;case"defaultChecked":J=lt;break;case"value":f=lt;break;case"defaultValue":A=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Ge(t,n,r,lt,a,null)}}Lm(t,f,A,B,J,x,c,!1);return;case"select":Te("invalid",t),r=x=f=null;for(c in a)if(a.hasOwnProperty(c)&&(A=a[c],A!=null))switch(c){case"value":f=A;break;case"defaultValue":x=A;break;case"multiple":r=A;default:Ge(t,n,c,A,a,null)}n=f,a=x,t.multiple=!!r,n!=null?gr(t,!!r,n,!1):a!=null&&gr(t,!!r,a,!0);return;case"textarea":Te("invalid",t),f=c=r=null;for(x in a)if(a.hasOwnProperty(x)&&(A=a[x],A!=null))switch(x){case"value":r=A;break;case"defaultValue":c=A;break;case"children":f=A;break;case"dangerouslySetInnerHTML":if(A!=null)throw Error(s(91));break;default:Ge(t,n,x,A,a,null)}zm(t,r,c,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ge(t,n,B,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<dl.length;r++)Te(dl[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,J,r,a,null)}return;default:if(df(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&fd(t,n,lt,r,a,void 0));return}}for(A in a)a.hasOwnProperty(A)&&(r=a[A],r!=null&&Ge(t,n,A,r,a,null))}var PM={};function IM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,x=null,A=null,B=null,J=null,lt=null;for(it in a){var gt=a[it];if(a.hasOwnProperty(it)&&gt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":B=gt;default:r.hasOwnProperty(it)||Ge(t,n,it,null,r,gt)}}for(var j in r){var it=r[j];if(gt=a[j],r.hasOwnProperty(j)&&(it!=null||gt!=null))switch(j){case"type":it!==gt&&(Le=!0),f=it;break;case"name":it!==gt&&(Le=!0),c=it;break;case"checked":it!==gt&&(Le=!0),J=it;break;case"defaultChecked":it!==gt&&(Le=!0),lt=it;break;case"value":it!==gt&&(Le=!0),x=it;break;case"defaultValue":it!==gt&&(Le=!0),A=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,n));break;default:it!==gt&&Ge(t,n,j,it,r,gt)}}ff(t,x,A,B,J,lt,f,c);return;case"select":it=x=A=j=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":it=B;default:r.hasOwnProperty(f)||Ge(t,n,f,null,r,B)}for(c in r)if(f=r[c],B=a[c],r.hasOwnProperty(c)&&(f!=null||B!=null))switch(c){case"value":f!==B&&(Le=!0),j=f;break;case"defaultValue":f!==B&&(Le=!0),A=f;break;case"multiple":f!==B&&(Le=!0),x=f;default:f!==B&&Ge(t,n,c,f,r,B)}n=A,a=x,r=it,j!=null?gr(t,!!a,j,!1):!!r!=!!a&&(n!=null?gr(t,!!a,n,!0):gr(t,!!a,a?[]:"",!1));return;case"textarea":it=j=null;for(A in a)if(c=a[A],a.hasOwnProperty(A)&&c!=null&&!r.hasOwnProperty(A))switch(A){case"value":break;case"children":break;default:Ge(t,n,A,null,r,c)}for(x in r)if(c=r[x],f=a[x],r.hasOwnProperty(x)&&(c!=null||f!=null))switch(x){case"value":c!==f&&(Le=!0),j=c;break;case"defaultValue":c!==f&&(Le=!0),it=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Ge(t,n,x,c,r,f)}Om(t,j,it);return;case"option":for(var Ot in a)if(j=a[Ot],a.hasOwnProperty(Ot)&&j!=null&&!r.hasOwnProperty(Ot))switch(Ot){case"selected":t.selected=!1;break;default:Ge(t,n,Ot,null,r,j)}for(B in r)if(j=r[B],it=a[B],r.hasOwnProperty(B)&&j!==it&&(j!=null||it!=null))switch(B){case"selected":j!==it&&(Le=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol";break;default:Ge(t,n,B,j,r,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)j=a[Yt],a.hasOwnProperty(Yt)&&j!=null&&!r.hasOwnProperty(Yt)&&Ge(t,n,Yt,null,r,j);for(J in r)if(j=r[J],it=a[J],r.hasOwnProperty(J)&&j!==it&&(j!=null||it!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:Ge(t,n,J,j,r,it)}return;default:if(df(n)){for(var me in a)j=a[me],a.hasOwnProperty(me)&&j!==void 0&&!r.hasOwnProperty(me)&&fd(t,n,me,void 0,r,j);for(lt in r)j=r[lt],it=a[lt],!r.hasOwnProperty(lt)||j===it||j===void 0&&it===void 0||fd(t,n,lt,j,r,it);return}}for(var K in a)j=a[K],a.hasOwnProperty(K)&&j!=null&&!r.hasOwnProperty(K)&&Ge(t,n,K,null,r,j);for(gt in r)j=r[gt],it=a[gt],!r.hasOwnProperty(gt)||j===it||j==null&&it==null||Ge(t,n,gt,j,r,it)}function Xg(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function BM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,x=c.initiatorType,A=c.duration;if(f&&A&&Xg(x)){for(x=0,A=c.responseEnd,r+=1;r<a.length;r++){var B=a[r],J=B.startTime;if(J>A)break;var lt=B.transferSize,gt=B.initiatorType;lt&&Xg(gt)&&(B=B.responseEnd,x+=lt*(B<A?1:(A-J)/(B-J)))}if(--r,n+=8*(f+x)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var hd=null,dd=null;function ml(t){return t.nodeType===9?t:t.ownerDocument}function kg(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function qg(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Wg(t,n,a,r){return a=ml(a).createElement(t),a[Ut]=r,a[Wt]=n,zn(a,t,n),Ue(a),a}function pd(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var md=null;function FM(){var t=window.event;return t&&t.type==="popstate"?t===md?!1:(md=t,!0):(md=null,!1)}var vd=typeof setTimeout=="function"?setTimeout:void 0,HM=typeof clearTimeout=="function"?clearTimeout:void 0,Yg=typeof Promise=="function"?Promise:void 0,jg=typeof requestAnimationFrame=="function"?requestAnimationFrame:vd,VM=typeof queueMicrotask=="function"?queueMicrotask:typeof Yg<"u"?function(t){return Yg.resolve(null).then(t).catch(GM)}:vd;function GM(t){setTimeout(function(){throw t})}function ds(t){return t==="head"}function Zg(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),eo(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Td(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Td(a);for(var f=a.firstChild;f;){var x=f.nextSibling,A=f.nodeName;f[ze]||A==="SCRIPT"||A==="STYLE"||A==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=x}}else a==="body"&&Td(t.ownerDocument.body);a=c}while(a);eo(n)}function Kg(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Qg(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Jg(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function XM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function gd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return XM(n,a,t)}function kM(t){return t.documentElement.clientHeight}function qM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function WM(t,n,a,r,c,f,x,A,B){var J=n.nodeType===9?n:n.ownerDocument;try{var lt=J.startViewTransition({update:function(){var j=J.defaultView,it=j.navigation&&j.navigation.transition,Ot=J.fonts.status;r();var Yt=[];if(Ot==="loaded"&&(kM(J),J.fonts.status==="loading"&&Yt.push(J.fonts.ready)),Ot=Yt.length,t!==null)for(var me=t.suspenseyImages,K=0,G=0;G<me.length;G++){var et=me[G];if(!et.complete){var mt=et.getBoundingClientRect();if(0<mt.bottom&&0<mt.right&&mt.top<j.innerHeight&&mt.left<j.innerWidth){if(K+=x_(et),K>cc){Yt.length=Ot;break}et=new Promise(qM.bind(et)),Yt.push(et)}}}if(0<Yt.length)return j=Promise.race([Promise.all(Yt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(c,c),(it?Promise.allSettled([it.finished,j]):j).then(f,f);if(c(),it)return it.finished.then(f,f);f()},types:a});J.__reactViewTransition=lt;var gt=[];return lt.ready.then(function(){for(var j=J.documentElement.getAnimations({subtree:!0}),it=0;it<j.length;it++){var Ot=j[it],Yt=Ot.effect,me=Yt.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){gt.push(Ot),Ot=Yt.getKeyframes();for(var K=me=void 0,G=!0,et=0;et<Ot.length;et++){var mt=Ot[et],Xt=mt.width;if(me===void 0)me=Xt;else if(me!==Xt){G=!1;break}if(Xt=mt.height,K===void 0)K=Xt;else if(K!==Xt){G=!1;break}delete mt.width,delete mt.height,mt.transform==="none"&&delete mt.transform}G&&me!==void 0&&K!==void 0&&(Yt.setKeyframes(Ot),G=getComputedStyle(Yt.target,Yt.pseudoElement),G.width!==me||G.height!==K)&&(G=Ot[0],G.width=me,G.height=K,G=Ot[Ot.length-1],G.width=me,G.height=K,Yt.setKeyframes(Ot))}}x()},function(j){J.__reactViewTransition===lt&&(J.__reactViewTransition=null);try{if(typeof j=="object"&&j!==null)switch(j.name){case"InvalidStateError":(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null)}j!==null&&B(j)}finally{r(),c(),x()}}),lt.finished.finally(function(){for(var j=0;j<gt.length;j++)gt[j].cancel();J.__reactViewTransition===lt&&(J.__reactViewTransition=null),A()}),lt}catch{return r(),c(),x(),null}}function $s(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}$s.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:O({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},$s.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},$s.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function $g(t){return{name:t,group:new $s("group",t),imagePair:new $s("image-pair",t),old:new $s("old",t),new:new $s("new",t)}}function vi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}vi.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(e_(f,t,n,a)===-1){var x=this,A=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(A=function(B){x.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(c=x.removeEventListener.bind(x,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Zr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:A,cleanup:c}),m(this._fragmentFiber.child,!1,YM,t,A,r)}this._eventListeners=f}};function YM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}vi.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=e_(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Zr(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,jM,t,a,c),r.splice(n,1),f!==null&&f()}};function jM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function t_(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function e_(t,n,a,r){if(t.length===0)return-1;r=t_(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&t_(f.optionsOrUseCapture)===r)return c}return-1}vi.prototype.dispatchEvent=function(t){var n=_(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Zr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Zr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},vi.prototype.focus=function(t){m(this._fragmentFiber.child,!0,n_,t,void 0,void 0)};function n_(t,n){return t.tag===6?!1:(t=M(t),r1(t,n))}vi.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,_d,n,void 0,void 0);for(var a=n.length-1;0<=a&&!n_(n[a],t);a--);};function _d(t,n){return n.push(t),!1}vi.prototype.blur=function(){var t=_(this._fragmentFiber);t!==null&&(t=M(t),t=ml(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,ZM,t,void 0,void 0))};function ZM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}vi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,KM,t,void 0,void 0)};function KM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}vi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,QM,t,void 0,void 0);for(var a=n=0;a<Xi.length;a++){var r=Xi[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Xi[n++]=r}Xi.length=n}};function QM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Xi=[],xd=!1;function JM(t,n,a){Xi.push({fragmentInstance:t,observer:n,instance:a}),xd||(xd=!0,o1(function(){xd=!1;var r=Xi;Xi=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}vi.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,$M,t,void 0,void 0),t};function $M(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}vi.prototype.getRootNode=function(t){var n=_(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},vi.prototype.compareDocumentPosition=function(t){var n=_(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,_d,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var x=n.compareDocumentPosition(t),A=c.compareDocumentPosition(t),B=x&Node.DOCUMENT_POSITION_CONTAINED_BY||A&Node.DOCUMENT_POSITION_CONTAINED_BY;return A=r&&f&&x&Node.DOCUMENT_POSITION_FOLLOWING&&A&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||B||A?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:x,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||t1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function t1(t,n,a,r,c){var f=Pe(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=_(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=L(a,f,z),n===null?n=!1:(m(n,!0,N,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=L(r,f,z),n===null?n=!1:(m(n,!0,b,f,r),f=y,U=y=null,n=f!==null)),n):!1}function i_(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}vi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,_d,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||_(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),i_(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),i_(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function e1(t,n){return t=M(t),a_(t,n),!1}function a_(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function s_(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var x=0,A=0;A<Xi.length;A++){var B=Xi[A];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(Xi[x++]=B)}Xi.length=x,f.observe(t)}),a_(t,n))}function n1(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Zr(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?JM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function yd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":yd(a),ne(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function i1(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ni(t.nextSibling),t===null)break}return null}function a1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ni(t.nextSibling),t===null))return null;return t}function r_(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ni(t.nextSibling),t===null))return null;return t}function Sd(t){return t.data==="$?"||t.data==="$~"}function Md(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function s1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function Ni(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Ed=null;function o_(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ni(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function l_(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function r1(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function o1(t){jg(function(){jg(function(n){return t(n)})})}function u_(t,n,a){switch(n=ml(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function c_(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Ge(t,n,r,null,PM,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ki&&(t.onclick=null),ne(t)}function Td(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ne(t)}var Ui=new Map,f_=new Set;function vl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ca=jt.d;jt.d={f:l1,r:u1,D:c1,C:f1,L:h1,m:d1,X:m1,S:p1,M:v1};function l1(){var t=Ca.f(),n=ec();return t||n}function u1(t){var n=xe(t);n!==null&&n.tag===5&&n.type==="form"?dv(n):Ca.r(t)}var Kr=typeof document>"u"?null:document;function h_(t,n,a){var r=Kr;if(r&&typeof n=="string"&&n){var c=Ti(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),f_.has(c)||(f_.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),zn(n,"link",t),Ue(n),r.head.appendChild(n)))}}function c1(t){Ca.D(t),h_("dns-prefetch",t,null)}function f1(t,n){Ca.C(t,n),h_("preconnect",t,n)}function h1(t,n,a){Ca.L(t,n,a);var r=Kr;if(r&&t&&n){var c='link[rel="preload"][as="'+Ti(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ti(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ti(a.imageSizes)+'"]')):c+='[href="'+Ti(t)+'"]';var f=c;switch(n){case"style":f=Qr(t);break;case"script":f=Jr(t)}if(!(Ui.has(f)||(t=O({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ui.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(gl(f))||n==="script"&&r.querySelector(_l(f))))){var x=r.createElement("link");zn(x,"link",t),n==="style"&&(x[Ne]=!0,x.onload=x.onerror=function(){Wa(x)}),Ue(x),r.head.appendChild(x)}}}function d1(t,n){Ca.m(t,n);var a=Kr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ti(r)+'"][href="'+Ti(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Jr(t)}if(!Ui.has(f)&&(t=O({rel:"modulepreload",href:t},n),Ui.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(_l(f)))return}r=a.createElement("link"),zn(r,"link",t),Ue(r),a.head.appendChild(r)}}}function p1(t,n,a){Ca.S(t,n,a);var r=Kr;if(r&&t){var c=li(r).hoistableStyles,f=Qr(t);n=n||"default";var x=c.get(f);if(!x){var A={loading:0,preload:null};if(x=r.querySelector(gl(f)))A.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ui.get(f))&&bd(t,a);var B=x=r.createElement("link");Ue(B),zn(B,"link",t),B._p=new Promise(function(J,lt){B.onload=J,B.onerror=lt}),B.addEventListener("load",function(){A.loading|=1}),B.addEventListener("error",function(){A.loading|=2}),A.loading|=4,lc(x,n,r)}x={type:"stylesheet",instance:x,count:1,state:A},c.set(f,x)}}}function m1(t,n){Ca.X(t,n);var a=Kr;if(a&&t){var r=li(a).hoistableScripts,c=Jr(t),f=r.get(c);f||(f=a.querySelector(_l(c)),f||(t=O({src:t,async:!0},n),(n=Ui.get(c))&&Ad(t,n),f=a.createElement("script"),Ue(f),zn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function v1(t,n){Ca.M(t,n);var a=Kr;if(a&&t){var r=li(a).hoistableScripts,c=Jr(t),f=r.get(c);f||(f=a.querySelector(_l(c)),f||(t=O({src:t,async:!0,type:"module"},n),(n=Ui.get(c))&&Ad(t,n),f=a.createElement("script"),Ue(f),zn(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function d_(t,n,a,r){var c=(c=Ze.current)?vl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Qr(a.href),n=li(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Qr(a.href);var f=li(c).hoistableStyles,x=f.get(t);if(x||(c=c.ownerDocument||c,x={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,x),(f=c.querySelector(gl(t)))?f._p||(x.instance=f,x.state.loading=5):(f=Ui.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ui.set(t,f)),g1(c,t,f,x.state))),n&&r===null)throw Error(s(528,""));return x}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Jr(a),n=li(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Qr(t){return'href="'+Ti(t)+'"'}function gl(t){return'link[rel="stylesheet"]['+t+"]"}function p_(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function g1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ne]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Ne]=!0,n.onload=n.onerror=Wa.bind(null,n),zn(n,"link",a),Ue(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Jr(t){return'[src="'+Ti(t)+'"]'}function _l(t){return"script[async]"+t}function m_(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+Ti(a.href)+'"]');if(r)return n.instance=r,Ue(r),r;var c=O({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ue(r),zn(r,"style",c),lc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Qr(a.href);var f=t.querySelector(gl(c));if(f)return n.state.loading|=4,n.instance=f,Ue(f),f;r=p_(a),(c=Ui.get(c))&&bd(r,c),f=(t.ownerDocument||t).createElement("link"),Ue(f);var x=f;return x._p=new Promise(function(A,B){x.onload=A,x.onerror=B}),zn(f,"link",r),n.state.loading|=4,lc(f,a.precedence,t),n.instance=f;case"script":return f=Jr(a.src),(c=t.querySelector(_l(f)))?(n.instance=c,Ue(c),c):(r=a,(c=Ui.get(f))&&(r=O({},a),Ad(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),Ue(c),zn(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,lc(r,a.precedence,t));return n.instance}function lc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,x=0;x<r.length;x++){var A=r[x];if(A.dataset.precedence===n)f=A;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function bd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var uc=null;function v_(t,n,a){if(uc===null){var r=new Map,c=uc=new Map;c.set(a,r)}else c=uc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[ze]||f[Ut]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var x=f.getAttribute(n)||"";x=t+x;var A=r.get(x);A?A.push(f):r.set(x,[f])}}return r}function wd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function _1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function g_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function __(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function x_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function y_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=x_(n),t.suspenseyImages.push(n)),t=S1.bind(t),n.decode().then(t,t))}function x1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Qr(r.href),f=n.querySelector(gl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=xl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ue(f);return}f=n.ownerDocument||n,r=p_(r),(c=Ui.get(c))&&bd(r,c),f=f.createElement("link"),Ue(f);var x=f;x._p=new Promise(function(A,B){x.onload=A,x.onerror=B}),zn(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=xl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var cc=0;function y1(t,n){return t.stylesheets&&t.count===0&&hc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&hc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&cc===0&&(cc=62500*BM());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&hc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>cc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function S_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)hc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function xl(){this.count--,S_(this)}function S1(){this.imgCount--,S_(this)}var fc=null;function hc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,fc=new Map,n.forEach(M1,t),fc=null,xl.call(t))}function M1(t,n){if(!(n.state.loading&4)){var a=fc.get(t);if(a)var r=a.get(null);else{a=new Map,fc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var x=c[f];(x.nodeName==="LINK"||x.getAttribute("media")!=="not all")&&(a.set(x.dataset.precedence,x),r=x)}r&&a.set(null,r)}c=n.instance,x=c.getAttribute("data-precedence"),f=a.get(x)||r,f===r&&a.set(null,c),a.set(x,c),this.count++,r=xl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var $r={$$typeof:Y,Provider:null,Consumer:null,_currentValue:H,_currentValue2:H,_threadCount:0};function E1(t,n,a,r,c,f,x,A,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Oo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Oo(0),this.hiddenUpdates=Oo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=x,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function M_(t,n,a,r,c,f,x,A,B,J,lt,gt){return t=new E1(t,n,a,x,B,J,lt,gt,A),n=1,f===!0&&(n|=24),f=ei(3,null,null,n),t.current=f,f.stateNode=t,n=Gf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Wf(f),t}function E_(t){return t?(t=br,t):br}function T_(t,n,a,r,c,f){c=E_(c),r.context===null?r.context=c:r.pendingContext=c,r=es(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=ns(t,r,n),a!==null&&(si(a,t,n),Ko(a,t,n))}function b_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Rd(t,n){b_(t,n),(t=t.alternate)&&b_(t,n)}function A_(t){if(t.tag===13||t.tag===31){var n=Ps(t,67108864);n!==null&&si(n,t,67108864),Rd(t,67108864)}}function w_(t){if(t.tag===13||t.tag===31){var n=mi();n=ht(n);var a=Ps(t,n);a!==null&&si(a,t,n),Rd(t,n)}}var to=!0;function T1(t,n,a,r){var c=bt.T;bt.T=null;var f=jt.p;try{jt.p=2,Cd(t,n,a,r)}finally{jt.p=f,bt.T=c}}function b1(t,n,a,r){var c=bt.T;bt.T=null;var f=jt.p;try{jt.p=8,Cd(t,n,a,r)}finally{jt.p=f,bt.T=c}}function Cd(t,n,a,r){if(to){var c=Dd(r);if(c===null)cd(t,n,r,dc,a),C_(t,r);else if(w1(c,t,n,a,r))r.stopPropagation();else if(C_(t,r),n&4&&-1<A1.indexOf(t)){for(;c!==null;){var f=xe(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var x=Ei(f.pendingLanes);if(x!==0){var A=f;for(A.pendingLanes|=2,A.entangledLanes|=2;x;){var B=1<<31-Hn(x);A.entanglements[1]|=B,x&=~B}ra(f),(Ie&6)===0&&(Ju=k()+500,hl(0))}}break;case 31:case 13:A=Ps(f,2),A!==null&&si(A,f,2),ec(),Rd(f,2)}if(f=Dd(r),f===null&&cd(t,n,r,dc,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else cd(t,n,r,null,a)}}function Dd(t){return t=mf(t),Nd(t)}var dc=null;function Nd(t){if(dc=null,t=Pe(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return dc=t,null}function R_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Rt()){case Lt:return 2;case kt:return 8;case Et:case yt:return 32;case Zt:return 268435456;default:return 32}default:return 32}}var Ud=!1,ps=null,ms=null,vs=null,yl=new Map,Sl=new Map,gs=[],A1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function C_(t,n){switch(t){case"focusin":case"focusout":ps=null;break;case"dragenter":case"dragleave":ms=null;break;case"mouseover":case"mouseout":vs=null;break;case"pointerover":case"pointerout":yl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Sl.delete(n.pointerId)}}function Ml(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=xe(n),n!==null&&A_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function w1(t,n,a,r,c){switch(n){case"focusin":return ps=Ml(ps,t,n,a,r,c),!0;case"dragenter":return ms=Ml(ms,t,n,a,r,c),!0;case"mouseover":return vs=Ml(vs,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return yl.set(f,Ml(yl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,Sl.set(f,Ml(Sl.get(f)||null,t,n,a,r,c)),!0}return!1}function D_(t){var n=Pe(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){w_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Ft(t.priority,function(){w_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function pc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Dd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);pf=r,a.target.dispatchEvent(r),pf=null}else return n=xe(a),n!==null&&A_(n),t.blockedOn=a,!1;n.shift()}return!0}function N_(t,n,a){pc(t)&&a.delete(n)}function R1(){Ud=!1,ps!==null&&pc(ps)&&(ps=null),ms!==null&&pc(ms)&&(ms=null),vs!==null&&pc(vs)&&(vs=null),yl.forEach(N_),Sl.forEach(N_)}function mc(t,n){t.blockedOn===n&&(t.blockedOn=null,Ud||(Ud=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,R1)))}var vc=null;function U_(t){vc!==t&&(vc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){vc===t&&(vc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(Nd(r||a)===null)continue;break}var f=xe(a);f!==null&&(t.splice(n,3),n-=3,dh(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function eo(t){function n(B){return mc(B,t)}ps!==null&&mc(ps,t),ms!==null&&mc(ms,t),vs!==null&&mc(vs,t),yl.forEach(n),Sl.forEach(n);for(var a=0;a<gs.length;a++){var r=gs[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<gs.length&&(a=gs[0],a.blockedOn===null);)D_(a),a.blockedOn===null&&gs.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],x=c[Wt]||null;if(typeof f=="function")x||U_(a);else if(x){var A=null;if(f&&f.hasAttribute("formAction")){if(c=f,x=f[Wt]||null)A=x.formAction;else if(Nd(c)!==null)continue}else A=x.action;typeof A=="function"?a[r+1]=A:(a.splice(r,3),r-=3),U_(a)}}}function L_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(x){return c=x})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Ld(t){this._internalRoot=t}gc.prototype.render=Ld.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=mi();T_(a,r,t,n,null,null)},gc.prototype.unmount=Ld.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;T_(t.current,2,null,t,null,null),ec(),n[ie]=null}};function gc(t){this._internalRoot=t}gc.prototype.unstable_scheduleHydration=function(t){if(t){var n=At();t={blockedOn:null,target:t,priority:n};for(var a=0;a<gs.length&&n!==0&&n<gs[a].priority;a++);gs.splice(a,0,t),a===0&&D_(t)}};var O_=e.version;if(O_!=="19.3.1")throw Error(s(527,O_,"19.3.1"));jt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=p(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var C1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:bt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _c=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_c.isDisabled&&_c.supportsFiber)try{be=_c.inject(C1),rn=_c}catch{}}return Tl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=Ev,f=Tv,x=bv;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(x=n.onRecoverableError)),n=M_(t,1,!1,null,null,a,r,null,c,f,x,L_),t[ie]=n.current,ud(t),new Ld(n)},Tl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=Ev,x=Tv,A=bv,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(x=a.onCaughtError),a.onRecoverableError!==void 0&&(A=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=M_(t,1,!0,n,a??null,r,c,B,f,x,A,L_),n.context=E_(null),a=n.current,r=mi(),r=ht(r),c=es(r),c.callback=null,ns(a,c,r),a=r,n.current.lanes=a,Ls(n,a),ra(n),t[ie]=n.current,ud(t),new gc(n)},Tl.version="19.3.1",Tl}var k_;function V1(){if(k_)return Pd.exports;k_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Pd.exports=H1(),Pd.exports}var G1=V1();const fm="https://glazerdonuts.com/s/order",Xe={name:"GLAZER",full:"Glazer Donuts",line:"Freshly cut, freshly baked, freshly glazed.",paper:"#fbf1e6",ink:"#2b1205",nav:[{label:"Donuts",href:"#pastries"},{label:"The Box",href:"#box"},{label:"Menu",href:"#carte"},{label:"Visit",href:"#visit"}],address:"10340 Baltimore St NE, Ste 140, Blaine, MN 55449 · inside Treats",phone:"763-208-1745",tel:"+17632081745",email:"glazerdonutsmn@gmail.com"},je=[{id:"maple",word:"MAPLE",name:"Maple Bacon",line:"sweet, salty, crunchy",body:"Maple glaze with crispy bacon on top. A favourite in Glazer’s Google reviews.",bg:"#eaa24c",bg2:"#b8641c",ink:"#2b1205",wordCol:"#f6c784",flood:"#b8661c",flood2:"#7a3a0c",floodInk:"#fff4e4",crumb:"#f2d9a8",rim:"#ffe6bf",dark:!1,motes:0,moteCol:"#fff0d6",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.14,.18,.15],round:[.5,.8,.5,.3,.5,.3,.5,.8,.5,.3,.5,.3],dust:0,menu:"Maple glaze, crispy bacon."},{id:"fritter",word:"FRITTER",name:"Apple Fritter",line:"craggy, crackly, glazed",body:"Apple and cinnamon folded through the dough, glazed into every nook. One reviewer called it the best apple fritter.",bg:"#f3c66c",bg2:"#cf8a32",ink:"#2e1806",wordCol:"#f9dea0",flood:"#d08c34",flood2:"#93561a",floodInk:"#2e1806",crumb:"#f3dcae",rim:"#fff1c8",dark:!1,motes:0,moteCol:"#fff6dc",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.3,.5,.3,.5,.3,.5,.3,.5,.3,.5,.8],dust:0,menu:"Apple, cinnamon, crackly glaze."},{id:"cinnamon",word:"CINNAMON",name:"Cinnamon Roll",line:"swirled and iced",body:"A soft swirl of cinnamon sugar under a thick blanket of icing, made for pulling apart one ring at a time.",bg:"#5c301a",bg2:"#2a130a",ink:"#fbefe0",wordCol:"#7c4628",flood:"#efe2cf",flood2:"#c9a988",floodInk:"#2a130a",crumb:"#f0dcb8",rim:"#ffe2c4",dark:!0,motes:2,moteCol:"#d8a070",bitSize:[.2,.16,.19,.16,.2,.15,.18,.15,.2,.14,.18,.16],round:[.5,.7,.5,.7,.5,.3,.5,.3,.5,.3,.5,.2],dust:0,menu:"Cinnamon swirl, thick icing."},{id:"glazed",word:"GLAZED",name:"Classic Glazed",line:"simple and shiny",body:"A light, puffy raised donut under a thin, shiny glaze. Simple, soft, freshly glazed.",bg:"#f6a9c0",bg2:"#d9638a",ink:"#3a0a1c",wordCol:"#fbd0dd",flood:"#f0b24e",flood2:"#c27a22",floodInk:"#2e1806",crumb:"#f3dcae",rim:"#fff0f4",dark:!1,motes:5,moteCol:"#ffffff",bitSize:[.2,.15,.19,.15,.2,.15,.18,.15,.2,.16,.18,.15],round:[.5,.8,.5,.3,.5,.3,.5,.3,.5,.3,.5,.8],dust:0,menu:"Thin, shiny sugar glaze."}],Ol=je.length,q_={lines:["Freshly cut.","Freshly","baked.","Freshly glazed."],note:"Thursday to Sunday, 7am to 1pm, inside Treats in Blaine."},X1={hours:[["Thu – Sun","7am – 1pm"],["Mon – Wed","closed"]]},hn=(o,e=0,i=1)=>Math.min(i,Math.max(e,o)),ri=(o,e,i)=>o+(e-o)*i,sn=(o,e,i)=>hn((o-e)/(i-e)),hm=o=>1-Math.pow(1-hn(o),3),k1=o=>1-Math.pow(1-hn(o),5),xo=o=>Math.pow(hn(o),2.2),zl=o=>{const e=hn(o);return e<.5?4*e*e*e:1-Math.pow(-2*e+2,3)/2},W_=(o,e=1.6)=>{const i=hn(o)-1;return 1+(e+1)*i*i*i+e*i*i};function ef(o){let e=o>>>0;return()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function iy(o){const e=o.getBoundingClientRect(),i=window.innerHeight,s=Math.max(1,e.height-i);return{p:hn(-e.top/s),rect:e,vh:i}}function q1(o,e,i,s=.9){const l=e-o;if(Math.abs(l)<1e-4)return e;const u=s*(Math.abs(l)>1.2?2.4:1),h=Math.sign(l)*Math.min(Math.abs(l),u*i);return o+h}const W1=o=>{const e=parseInt(o.slice(1),16);return[e>>16&255,e>>8&255,e&255]},Y_=o=>{const[e,i,s]=W1(o);return .2126*e+.7152*i+.0722*s>150},Vc=o=>String(o).padStart(2,"0");var j_="1.3.32";function ay(o,e,i){return Math.max(o,Math.min(e,i))}function Y1(o,e,i){return(1-i)*o+i*e}function j1(o,e,i,s){return Y1(o,e,1-Math.exp(-i*s))}function Z_(o,e){return(o%e+e)%e}const Z1=.05;var K1=class{constructor(){X(this,"isRunning",!1);X(this,"value",0);X(this,"from",0);X(this,"to",0);X(this,"currentTime",0);X(this,"lerp");X(this,"duration");X(this,"easing");X(this,"onUpdate")}advance(o){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=o;const i=ay(0,this.currentTime/this.duration,1);e=i>=1;const s=e?1:this.easing(i);this.value=this.from+(this.to-this.from)*s}else this.lerp?(this.value=j1(this.value,this.to,this.lerp*60,o),Math.abs(this.to-this.value)<Z1&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(o,e,{lerp:i,duration:s,easing:l,onStart:u,onUpdate:h}){this.from=this.value=o,this.to=e,this.lerp=i,this.duration=s,this.easing=l,this.currentTime=0,this.isRunning=!0,u?.(),this.onUpdate=h}};function Q1(o,e){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,o.apply(this,s)},e)}}var J1=class{constructor(o,e,{autoResize:i=!0,debounce:s=250}={}){X(this,"wrapper");X(this,"content");X(this,"width",0);X(this,"height",0);X(this,"scrollHeight",0);X(this,"scrollWidth",0);X(this,"debouncedResize");X(this,"wrapperResizeObserver");X(this,"contentResizeObserver");X(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});X(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});X(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=o,this.content=e,i&&(this.debouncedResize=Q1(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},sy=class{constructor(){X(this,"events",{})}emit(o,...e){const i=this.events[o]||[];for(let s=0,l=i.length;s<l;s++)i[s]?.(...e)}on(o,e){return this.events[o]?this.events[o].push(e):this.events[o]=[e],()=>{this.events[o]=this.events[o]?.filter(i=>e!==i)}}off(o,e){this.events[o]=this.events[o]?.filter(i=>e!==i)}destroy(){this.events={}}};const K_=40,$1=.875,tE=new Set(["button","checkbox","image","reset","submit"]);function eE(o,e){return o instanceof HTMLElement?o.matches("button, summary")||o instanceof HTMLInputElement&&tE.has(o.type)?e===" ":o.isContentEditable||o.matches("input, textarea, select, video, audio, embed, object")||o.localName.includes("-")&&!o.shadowRoot:!1}function nE({key:o,shiftKey:e},i,s,l){if(e&&o!==" ")return;const u=i*$1;if(o==="ArrowUp")return{deltaX:0,deltaY:-40};if(o==="ArrowDown")return{deltaX:0,deltaY:K_};if(o==="ArrowLeft")return{deltaX:-40,deltaY:0};if(o==="ArrowRight")return{deltaX:K_,deltaY:0};if(o==="PageUp")return{deltaX:0,deltaY:-u};if(o==="PageDown")return{deltaX:0,deltaY:u};if(o===" ")return{deltaX:0,deltaY:e?-u:u};if(o==="Home")return{deltaX:0,deltaY:-s};if(o==="End")return{deltaX:0,deltaY:l-s}}const iE=100/6,xs={passive:!1};function Q_(o,e){return o===1?iE:o===2?e:1}var aE=class{constructor(o,e={wheelMultiplier:1,touchMultiplier:1}){X(this,"element");X(this,"options");X(this,"touchStart",{x:0,y:0});X(this,"lastDelta",{x:0,y:0});X(this,"window",{width:0,height:0});X(this,"emitter",new sy);X(this,"onTouchStart",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:o})});X(this,"onTouchMove",o=>{const{clientX:e,clientY:i}=o.targetTouches?o.targetTouches[0]:o,s=-(e-this.touchStart.x)*this.options.touchMultiplier,l=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:s,y:l},this.emitter.emit("scroll",{deltaX:s,deltaY:l,event:o})});X(this,"onTouchEnd",o=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:o})});X(this,"onWheel",o=>{const{deltaMode:e}=o;let{deltaX:i,deltaY:s}=o;const l=Q_(e,this.window.width),u=Q_(e,this.window.height);i*=l,s*=u,i*=this.options.wheelMultiplier,s*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:o})});X(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=o,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,xs),this.element.addEventListener("touchstart",this.onTouchStart,xs),this.element.addEventListener("touchmove",this.onTouchMove,xs),this.element.addEventListener("touchend",this.onTouchEnd,xs)}on(o,e){return this.emitter.on(o,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,xs),this.element.removeEventListener("touchstart",this.onTouchStart,xs),this.element.removeEventListener("touchmove",this.onTouchMove,xs),this.element.removeEventListener("touchend",this.onTouchEnd,xs)}};const J_=o=>Math.min(1,1.001-2**(-10*o)),bl=new WeakMap;var sE=class ry{constructor({wrapper:e=window,content:i=document.documentElement,eventsTarget:s=e,smoothWheel:l=!0,syncTouch:u=!1,syncTouchLerp:h=.075,touchInertiaExponent:d=1.7,duration:v,easing:p,lerp:g=.1,infinite:m=!1,orientation:_="vertical",gestureOrientation:S=_==="horizontal"?"both":"vertical",touchMultiplier:T=1,wheelMultiplier:E=1,autoResize:M=!0,prevent:y,virtualScroll:U,overscroll:N=!0,autoRaf:b=!1,anchors:z=!1,autoToggle:L=!1,allowNestedScroll:O=!1,__experimental__naiveDimensions:F=!1,naiveDimensions:C=F,stopInertiaOnNavigate:w=!1,respectReducedMotion:I=!0,smoothKeyboard:Q=!1}={}){X(this,"_isScrolling",!1);X(this,"_isStopped",!1);X(this,"_isLocked",!1);X(this,"_isManuallyLocked",!1);X(this,"_preventNextNativeScrollEvent",!1);X(this,"_resetVelocityTimeout",null);X(this,"_rafId",null);X(this,"_isDraggingSelection",!1);X(this,"_pressedNode",null);X(this,"nestedInstances",new Set);X(this,"_nestedSweepFrame",0);X(this,"_adopter",null);X(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));X(this,"isTouching");X(this,"isIos");X(this,"time",0);X(this,"userData",{});X(this,"lastVelocity",0);X(this,"velocity",0);X(this,"direction",0);X(this,"options");X(this,"targetScroll");X(this,"animatedScroll");X(this,"animate",new K1);X(this,"emitter",new sy);X(this,"dimensions");X(this,"virtualScroll");X(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});X(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});X(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});X(this,"onClick",e=>{const i=e.composedPath().flatMap(l=>{if(!(l instanceof HTMLAnchorElement&&l.href))return[];try{return[new URL(l.href)]}catch{return[]}}),s=new URL(window.location.href);if(this.options.anchors){const l=i.find(u=>s.host===u.host&&s.pathname===u.pathname&&u.hash);if(l){const u=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:h}=l,d=document.getElementById(h.slice(1))?h:h.replace(/(?:%[\da-f]{2})+/gi,v=>{try{return decodeURIComponent(v)}catch{return v}});this.scrollTo(d,u);return}}if(this.options.stopInertiaOnNavigate&&i.some(l=>s.host===l.host&&s.pathname!==l.pathname)){this.internalReset();return}});X(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});X(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});X(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});X(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let i=e.composedPath();if(eE(i[0],e.key))return;const s=this._pressedNode?.deref();if(i[0]===document.body&&s?.isConnected){i=[];for(let u=s;u;u=u.parentNode??u.host??null)i.push(u)}if(!i.includes(this.rootElement)||this.prefersReducedMotion)return;const l=nE(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Z_(this.targetScroll,this.limit):this.targetScroll,this.limit);l&&this.onVirtualScroll({...l,event:e},i)});X(this,"onVirtualScroll",(e,i=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:s,deltaY:l,event:u}=e;if(this.emitter.emit("virtual-scroll",{deltaX:s,deltaY:l,event:u}),u.ctrlKey||u.lenisStopPropagation)return;const h=u.type.includes("touch"),d=u.type.includes("wheel"),v=u.type==="keydown";if(h&&this.isIos&&(u.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(u)),this._isDraggingSelection)){u.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=u.type==="touchstart"||u.type==="touchmove";const p=s===0&&l===0;if(this.options.syncTouch&&h&&u.type==="touchstart"&&p&&!this.isStopped&&!this.isLocked){this.internalReset();return}const g=this.options.gestureOrientation==="vertical"&&l===0||this.options.gestureOrientation==="horizontal"&&s===0,m=this.options.allowNestedScroll==="smooth";if(p||g&&!m)return;const _=Math.abs(s)>=Math.abs(l)?"horizontal":"vertical";if(this._adopter&&_!==(this.isHorizontal?"horizontal":"vertical"))return;const S=i.slice(0,i.indexOf(this.rootElement)),T=this.options.prevent,E=L=>typeof T=="function"&&T?.(L)||L.hasAttribute?.("data-lenis-prevent")||_==="vertical"&&L.hasAttribute?.("data-lenis-prevent-vertical")||_==="horizontal"&&L.hasAttribute?.("data-lenis-prevent-horizontal")||h&&L.hasAttribute?.("data-lenis-prevent-touch")||d&&L.hasAttribute?.("data-lenis-prevent-wheel")||v&&L.hasAttribute?.("data-lenis-prevent-keyboard"),M=S.find(L=>L instanceof HTMLElement&&(E(L)||(this.options.allowNestedScroll||v)&&this.hasNestedScroll(L,{deltaX:s,deltaY:l})));if(M){m&&(d&&this.options.smoothWheel||h&&this.options.syncTouch)&&!S.slice(S.indexOf(M)).some(L=>L instanceof HTMLElement&&E(L))&&this.isNestedAdoptable(M)&&this.adoptNestedScroller(M,e);return}if(g)return;const y=this.options.syncTouch&&h||this.options.smoothWheel&&d||v,U=!y&&u.type==="touchmove"&&!u.cancelable;if(this.isStopped||this.isLocked&&!U){u.cancelable&&u.preventDefault();return}if(!y){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),u.lenisStopPropagation=!0;return}let N=l;this.options.gestureOrientation==="both"?N=Math.abs(l)>Math.abs(s)?l:s:this.options.gestureOrientation==="horizontal"&&(N=s),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?N:l)>0||this.animatedScroll===this.limit&&(this._adopter?N:l)<0))&&(u.lenisStopPropagation=!0),u.cancelable&&u.preventDefault();const b=h&&this.options.syncTouch,z=h&&u.type==="touchend";z&&(N=Math.sign(N)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+N,{programmatic:!1,...b?{lerp:z?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});X(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});X(this,"raf",e=>{const i=this.time||e;if(this.time=e,this.animate.advance((e-i)*.001),this.nestedInstances.size>0){for(const s of this.nestedInstances)s.time=i,s.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=j_,window.lenis||(window.lenis={}),window.lenis.version=j_,_==="horizontal"&&(window.lenis.horizontal=!0),u===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof v=="number"&&typeof p!="function"?p=J_:typeof p=="function"&&typeof v!="number"&&(v=1),this.options={wrapper:e,content:i,eventsTarget:s,smoothWheel:l,syncTouch:u,syncTouchLerp:h,touchInertiaExponent:d,duration:v,easing:p,lerp:g,infinite:m,gestureOrientation:S,orientation:_,touchMultiplier:T,wheelMultiplier:E,autoResize:M,prevent:y,virtualScroll:U,overscroll:N,autoRaf:b,anchors:z,autoToggle:L,allowNestedScroll:O,naiveDimensions:C,stopInertiaOnNavigate:w,respectReducedMotion:I,smoothKeyboard:Q},this.dimensions=new J1(e,i,{autoResize:M}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new aE(s,{touchMultiplier:T,wheelMultiplier:E}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),bl.set(this.rootElement,this)}static get(e){return bl.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),bl.get(this.rootElement)===this&&bl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,i){return this.emitter.on(e,i)}off(e,i){return this.emitter.off(e,i)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const i=window.getSelection();if(!i||i.isCollapsed||i.rangeCount===0)return!1;const s=e.targetTouches[0]??e.changedTouches[0];if(!s)return!1;const l=i.getRangeAt(0).getClientRects();if(l.length===0)return!1;const u=l[0],h=l[l.length-1],d=40,v=Math.hypot(s.clientX-u.left,s.clientY-u.top)<=d,p=Math.hypot(s.clientX-h.right,s.clientY-h.bottom)<=d;return v||p}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(const e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:i=0,immediate:s=!1,lock:l=!1,programmatic:u=!0,lerp:h=u?this.options.lerp:void 0,duration:d=u?this.options.duration:void 0,easing:v=u?this.options.easing:void 0,onStart:p,onComplete:g,force:m=!1,userData:_}={}){if(this.prefersReducedMotion&&(u?s=!0:(h=1,d=void 0,v=void 0)),(this.isStopped||this._isLocked)&&!m)return;let S=e,T=i;if(typeof S=="string"&&["top","left","start","#"].includes(S))S=0;else if(typeof S=="string"&&["bottom","right","end"].includes(S))S=this.limit;else{let E=null;if(typeof S=="string"?(E=S.startsWith("#")?document.getElementById(S.slice(1)):document.querySelector(S),E||(S==="#top"?S=0:console.warn("Lenis: Target not found",S))):S instanceof Element&&(E=S),E){if(this.options.wrapper!==window){const z=this.rootElement.getBoundingClientRect();T-=this.isHorizontal?z.left:z.top}const M=E.getBoundingClientRect(),y=getComputedStyle(E),U=this.isHorizontal?Number.parseFloat(y.scrollMarginLeft):Number.parseFloat(y.scrollMarginTop),N=getComputedStyle(this.rootElement),b=this.isHorizontal?Number.parseFloat(N.scrollPaddingLeft):Number.parseFloat(N.scrollPaddingTop);S=(this.isHorizontal?M.left:M.top)+this.animatedScroll-(Number.isNaN(U)?0:U)-(Number.isNaN(b)?0:b)}}if(typeof S=="number"){if(S+=T,this.options.infinite){if(u){this.targetScroll=this.animatedScroll=this.scroll;const E=S-this.animatedScroll;E>this.limit/2?S-=this.limit:E<-this.limit/2&&(S+=this.limit)}}else S=ay(0,S,this.limit);if(S===this.targetScroll){p?.(this),g?.(this);return}if(this.userData=_??{},s){this.animatedScroll=this.targetScroll=S,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}u||(this.targetScroll=S),typeof d=="number"&&typeof v!="function"?v=J_:typeof v=="function"&&typeof d!="number"&&(d=1),this.animate.fromTo(this.animatedScroll,S,{duration:d,easing:v,lerp:h,onStart:()=>{l&&(this.isLocked=!0),this.isScrolling="smooth",p?.(this)},onUpdate:(E,M)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=E-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=E,this.setScroll(this.scroll),u&&(this.targetScroll=E),M||this.emit(),M&&(this.internalReset(),this.emit(),g?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(bl.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,i){const s=getComputedStyle(e),l=["auto","overlay","scroll"].includes(s.overflowX)&&e.scrollWidth>e.clientWidth,u=["auto","overlay","scroll"].includes(s.overflowY)&&e.scrollHeight>e.clientHeight,h=l&&!u?"horizontal":"vertical",d=window.lenis?.horizontal,v=new ry({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:h,gestureOrientation:h,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});v._adopter=this,window.lenis&&(window.lenis.horizontal=d),this.nestedInstances.add(v),i.event.type.includes("touch")&&(v.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,v.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,v.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,v.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),v.onVirtualScroll(i)}hasNestedScroll(e,{deltaX:i,deltaY:s}){const l=Date.now();e._lenis||(e._lenis={});const u=e._lenis;let h,d,v,p,g,m,_,S,T,E;if(l-(u.time??0)>2e3){u.time=Date.now();const O=window.getComputedStyle(e);if(u.computedStyle=O,h=["auto","overlay","scroll"].includes(O.overflowX),d=["auto","overlay","scroll"].includes(O.overflowY),g=["auto"].includes(O.overscrollBehaviorX),m=["auto"].includes(O.overscrollBehaviorY),u.hasOverflowX=h,u.hasOverflowY=d,!(h||d))return!1;_=e.scrollWidth,S=e.scrollHeight,T=e.clientWidth,E=e.clientHeight,v=_>T,p=S>E,u.isScrollableX=v,u.isScrollableY=p,u.scrollWidth=_,u.scrollHeight=S,u.clientWidth=T,u.clientHeight=E,u.hasOverscrollBehaviorX=g,u.hasOverscrollBehaviorY=m}else v=u.isScrollableX,p=u.isScrollableY,h=u.hasOverflowX,d=u.hasOverflowY,_=u.scrollWidth,S=u.scrollHeight,T=u.clientWidth,E=u.clientHeight,g=u.hasOverscrollBehaviorX,m=u.hasOverscrollBehaviorY;if(!(h&&v||d&&p))return!1;const M=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";let y,U,N,b,z,L;if(M==="horizontal")y=Math.round(e.scrollLeft),U=_-T,N=i,b=h,z=v,L=g;else if(M==="vertical")y=Math.round(e.scrollTop),U=S-E,N=s,b=d,z=p,L=m;else return!1;return!L&&(y>=U||y<=0)?!0:(N>0?y<U:y>0)&&b&&z}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Z_(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const _p=new Set;let la=null;function rE(o){o||(la=new sE({lerp:.09,smoothWheel:!0,wheelMultiplier:.9}));let e=0;const i=s=>{la?.raf(s),_p.forEach(l=>l(s)),e=requestAnimationFrame(i)};return e=requestAnimationFrame(i),()=>{cancelAnimationFrame(e),la?.destroy(),la=null}}function Cs(o){return _p.add(o),()=>{_p.delete(o)}}function Hd(o){o?la?.stop():la?.start(),document.documentElement.style.overflow=o?"hidden":""}function Yc(o){const e=o==="#top"?0:document.querySelector(o);e!==null&&(la?la.scrollTo(e,{duration:1.6}):typeof e=="number"?window.scrollTo({top:e}):e.scrollIntoView(),history.replaceState(null,"",o==="#top"?" ":o))}function oE(o,e=!0){la?la.scrollTo(o,{immediate:e,duration:e?0:1.6}):window.scrollTo({top:o,behavior:e?"instant":"smooth"})}const xt={hero:{target:0,pos:0,pull:0,dragging:!1,hover:0,crunch:[]},intro:0,turns:{p:0},cut:{p:0},box:{slots:[],placedAt:[],flights:[],removals:[],lid:0,lidTarget:0,seal:0},cards:Array.from({length:Ol},()=>({hover:0,target:0,px:0,py:0})),pointer:{x:0,y:0,tx:0,ty:0,cx:0,cy:0},labels:{turns:[],cut:[]},reduced:!1,ready:!1,glFailed:!1},nf=6;xt.box.slots=new Array(nf).fill(-1);xt.box.placedAt=new Array(nf).fill(-10);const lE=new Set;function uE(){xt.ready=!0,lE.forEach(o=>o())}const xp=new Set;function oy(o){return xp.add(o),()=>{xp.delete(o)}}function Ul(){xp.forEach(o=>o())}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dm="180",cE=0,$_=1,fE=2,ly=1,hE=2,Pa=3,Rs=0,oi=1,yi=2,As=0,Eo=1,tx=2,ex=3,nx=4,uy=5,ur=100,dE=101,pE=102,mE=103,vE=104,gE=200,cy=201,_E=202,xE=203,jc=204,Fl=205,yE=206,SE=207,ME=208,EE=209,TE=210,bE=211,AE=212,wE=213,RE=214,yp=0,Sp=1,Mp=2,bo=3,Ep=4,Tp=5,bp=6,Ap=7,fy=0,CE=1,DE=2,Ga=0,NE=1,UE=2,LE=3,OE=4,zE=5,PE=6,IE=7,hy=300,Ao=301,wo=302,wp=303,Rp=304,af=306,Cp=1e3,Ha=1001,Zc=1002,Si=1003,BE=1004,xc=1005,Oi=1006,Vd=1007,ua=1008,ha=1009,dy=1010,py=1011,Hl=1012,pm=1013,pr=1014,Va=1015,Wl=1016,mm=1017,vm=1018,Vl=1020,my=35902,vy=35899,gy=1021,_y=1022,zi=1023,Gl=1026,Xl=1027,xy=1028,gm=1029,yy=1030,_m=1031,xm=1033,Gc=33776,Xc=33777,kc=33778,qc=33779,Dp=35840,Np=35841,Up=35842,Lp=35843,Op=36196,zp=37492,Pp=37496,Ip=37808,Bp=37809,Fp=37810,Hp=37811,Vp=37812,Gp=37813,Xp=37814,kp=37815,qp=37816,Wp=37817,Yp=37818,jp=37819,Zp=37820,Kp=37821,Qp=36492,Jp=36494,$p=36495,tm=36283,em=36284,nm=36285,im=36286,FE=3200,HE=3201,VE=0,GE=1,Fa="",Bn="srgb",Ro="srgb-linear",Kc="linear",Ye="srgb",Ia=7680,ix=7681,XE=514,am=519,kE=512,qE=513,WE=514,Sy=515,YE=516,jE=517,ZE=518,KE=519,ax=35044,Pl=35048,sx="300 es",ca=2e3,Qc=2001;class Do{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){const s=this._listeners;if(s===void 0)return;const l=s[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const s=i[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rx=1234567;const Il=Math.PI/180,kl=180/Math.PI;function No(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Xn[o&255]+Xn[o>>8&255]+Xn[o>>16&255]+Xn[o>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[i&63|128]+Xn[i>>8&255]+"-"+Xn[i>>16&255]+Xn[i>>24&255]+Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]).toLowerCase()}function Ce(o,e,i){return Math.max(e,Math.min(i,o))}function ym(o,e){return(o%e+e)%e}function QE(o,e,i,s,l){return s+(o-e)*(l-s)/(i-e)}function JE(o,e,i){return o!==e?(i-o)/(e-o):0}function Bl(o,e,i){return(1-i)*o+i*e}function $E(o,e,i,s){return Bl(o,e,1-Math.exp(-i*s))}function tT(o,e=1){return e-Math.abs(ym(o,e*2)-e)}function eT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*(3-2*o))}function nT(o,e,i){return o<=e?0:o>=i?1:(o=(o-e)/(i-e),o*o*o*(o*(o*6-15)+10))}function iT(o,e){return o+Math.floor(Math.random()*(e-o+1))}function aT(o,e){return o+Math.random()*(e-o)}function sT(o){return o*(.5-Math.random())}function rT(o){o!==void 0&&(rx=o);let e=rx+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function oT(o){return o*Il}function lT(o){return o*kl}function uT(o){return(o&o-1)===0&&o!==0}function cT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function fT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function hT(o,e,i,s,l){const u=Math.cos,h=Math.sin,d=u(i/2),v=h(i/2),p=u((e+s)/2),g=h((e+s)/2),m=u((e-s)/2),_=h((e-s)/2),S=u((s-e)/2),T=h((s-e)/2);switch(l){case"XYX":o.set(d*g,v*m,v*_,d*p);break;case"YZY":o.set(v*_,d*g,v*m,d*p);break;case"ZXZ":o.set(v*m,v*_,d*g,d*p);break;case"XZX":o.set(d*g,v*T,v*S,d*p);break;case"YXY":o.set(v*S,d*g,v*T,d*p);break;case"ZYZ":o.set(v*T,v*S,d*g,d*p);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+l)}}function go(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const Jc={DEG2RAD:Il,RAD2DEG:kl,generateUUID:No,clamp:Ce,euclideanModulo:ym,mapLinear:QE,inverseLerp:JE,lerp:Bl,damp:$E,pingpong:tT,smoothstep:eT,smootherstep:nT,randInt:iT,randFloat:aT,randFloatSpread:sT,seededRandom:rT,degToRad:oT,radToDeg:lT,isPowerOfTwo:uT,ceilPowerOfTwo:cT,floorPowerOfTwo:fT,setQuaternionFromProperEuler:hT,normalize:Jn,denormalize:go};class _e{constructor(e=0,i=0){_e.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let v=s[l+0],p=s[l+1],g=s[l+2],m=s[l+3];const _=u[h+0],S=u[h+1],T=u[h+2],E=u[h+3];if(d===0){e[i+0]=v,e[i+1]=p,e[i+2]=g,e[i+3]=m;return}if(d===1){e[i+0]=_,e[i+1]=S,e[i+2]=T,e[i+3]=E;return}if(m!==E||v!==_||p!==S||g!==T){let M=1-d;const y=v*_+p*S+g*T+m*E,U=y>=0?1:-1,N=1-y*y;if(N>Number.EPSILON){const z=Math.sqrt(N),L=Math.atan2(z,y*U);M=Math.sin(M*L)/z,d=Math.sin(d*L)/z}const b=d*U;if(v=v*M+_*b,p=p*M+S*b,g=g*M+T*b,m=m*M+E*b,M===1-d){const z=1/Math.sqrt(v*v+p*p+g*g+m*m);v*=z,p*=z,g*=z,m*=z}}e[i]=v,e[i+1]=p,e[i+2]=g,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],v=s[l+1],p=s[l+2],g=s[l+3],m=u[h],_=u[h+1],S=u[h+2],T=u[h+3];return e[i]=d*T+g*m+v*S-p*_,e[i+1]=v*T+g*_+p*m-d*S,e[i+2]=p*T+g*S+d*_-v*m,e[i+3]=g*T-d*m-v*_-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,v=Math.sin,p=d(s/2),g=d(l/2),m=d(u/2),_=v(s/2),S=v(l/2),T=v(u/2);switch(h){case"XYZ":this._x=_*g*m+p*S*T,this._y=p*S*m-_*g*T,this._z=p*g*T+_*S*m,this._w=p*g*m-_*S*T;break;case"YXZ":this._x=_*g*m+p*S*T,this._y=p*S*m-_*g*T,this._z=p*g*T-_*S*m,this._w=p*g*m+_*S*T;break;case"ZXY":this._x=_*g*m-p*S*T,this._y=p*S*m+_*g*T,this._z=p*g*T+_*S*m,this._w=p*g*m-_*S*T;break;case"ZYX":this._x=_*g*m-p*S*T,this._y=p*S*m+_*g*T,this._z=p*g*T-_*S*m,this._w=p*g*m+_*S*T;break;case"YZX":this._x=_*g*m+p*S*T,this._y=p*S*m+_*g*T,this._z=p*g*T-_*S*m,this._w=p*g*m-_*S*T;break;case"XZY":this._x=_*g*m-p*S*T,this._y=p*S*m-_*g*T,this._z=p*g*T+_*S*m,this._w=p*g*m+_*S*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],v=i[9],p=i[2],g=i[6],m=i[10],_=s+d+m;if(_>0){const S=.5/Math.sqrt(_+1);this._w=.25/S,this._x=(g-v)*S,this._y=(u-p)*S,this._z=(h-l)*S}else if(s>d&&s>m){const S=2*Math.sqrt(1+s-d-m);this._w=(g-v)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(u+p)/S}else if(d>m){const S=2*Math.sqrt(1+d-s-m);this._w=(u-p)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(v+g)/S}else{const S=2*Math.sqrt(1+m-s-d);this._w=(h-l)/S,this._x=(u+p)/S,this._y=(v+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ce(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,v=i._y,p=i._z,g=i._w;return this._x=s*g+h*d+l*p-u*v,this._y=l*g+h*v+u*d-s*p,this._z=u*g+h*p+s*v-l*d,this._w=h*g-s*d-l*v-u*p,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const v=1-d*d;if(v<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*u+i*this._z,this.normalize(),this}const p=Math.sqrt(v),g=Math.atan2(p,d),m=Math.sin((1-i)*g)/p,_=Math.sin(i*g)/p;return this._w=h*m+this._w*_,this._x=s*m+this._x*_,this._y=l*m+this._y*_,this._z=u*m+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class at{constructor(e=0,i=0,s=0){at.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(ox.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(ox.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,v=e.w,p=2*(h*l-d*s),g=2*(d*i-u*l),m=2*(u*s-h*i);return this.x=i+v*p+h*m-d*g,this.y=s+v*g+d*p-u*m,this.z=l+v*m+u*g-h*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,v=i.z;return this.x=l*v-u*d,this.y=u*h-s*v,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Gd.copy(this).projectOnVector(e),this.sub(Gd)}reflect(e){return this.sub(Gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Ce(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Gd=new at,ox=new Yl;class ve{constructor(e,i,s,l,u,h,d,v,p){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,v,p)}set(e,i,s,l,u,h,d,v,p){const g=this.elements;return g[0]=e,g[1]=l,g[2]=d,g[3]=i,g[4]=u,g[5]=v,g[6]=s,g[7]=h,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],v=s[6],p=s[1],g=s[4],m=s[7],_=s[2],S=s[5],T=s[8],E=l[0],M=l[3],y=l[6],U=l[1],N=l[4],b=l[7],z=l[2],L=l[5],O=l[8];return u[0]=h*E+d*U+v*z,u[3]=h*M+d*N+v*L,u[6]=h*y+d*b+v*O,u[1]=p*E+g*U+m*z,u[4]=p*M+g*N+m*L,u[7]=p*y+g*b+m*O,u[2]=_*E+S*U+T*z,u[5]=_*M+S*N+T*L,u[8]=_*y+S*b+T*O,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],v=e[6],p=e[7],g=e[8];return i*h*g-i*d*p-s*u*g+s*d*v+l*u*p-l*h*v}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],v=e[6],p=e[7],g=e[8],m=g*h-d*p,_=d*v-g*u,S=p*u-h*v,T=i*m+s*_+l*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/T;return e[0]=m*E,e[1]=(l*p-g*s)*E,e[2]=(d*s-l*h)*E,e[3]=_*E,e[4]=(g*i-l*v)*E,e[5]=(l*u-d*i)*E,e[6]=S*E,e[7]=(s*v-p*i)*E,e[8]=(h*i-s*u)*E,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const v=Math.cos(u),p=Math.sin(u);return this.set(s*v,s*p,-s*(v*h+p*d)+h+e,-l*p,l*v,-l*(-p*h+v*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Xd.makeScale(e,i)),this}rotate(e){return this.premultiply(Xd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Xd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xd=new ve;function My(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function $c(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function dT(){const o=$c("canvas");return o.style.display="block",o}const lx={};function ql(o){o in lx||(lx[o]=!0,console.warn(o))}function pT(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const ux=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cx=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mT(){const o={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Ye&&(l.r=Xa(l.r),l.g=Xa(l.g),l.b=Xa(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ye&&(l.r=To(l.r),l.g=To(l.g),l.b=To(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Fa?Kc:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(l,u){return ql("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(l,u)},toWorkingColorSpace:function(l,u){return ql("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(l,u)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Ro]:{primaries:e,whitePoint:s,transfer:Kc,toXYZ:ux,fromXYZ:cx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Bn},outputColorSpaceConfig:{drawingBufferColorSpace:Bn}},[Bn]:{primaries:e,whitePoint:s,transfer:Ye,toXYZ:ux,fromXYZ:cx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Bn}}}),o}const Oe=mT();function Xa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function To(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let no;class vT{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{no===void 0&&(no=$c("canvas")),no.width=e.width,no.height=e.height;const l=no.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),s=no}return s.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=$c("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Xa(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Xa(i[s]/255)*255):i[s]=Xa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gT=0;class Sm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=No(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?e.set(i.videoWidth,i.videoHeight,0):i instanceof VideoFrame?e.set(i.displayHeight,i.displayWidth,0):i!==null?e.set(i.width,i.height,i.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(kd(l[h].image)):u.push(kd(l[h]))}else u=kd(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function kd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?vT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let _T=0;const qd=new at;class Fn extends Do{constructor(e=Fn.DEFAULT_IMAGE,i=Fn.DEFAULT_MAPPING,s=Ha,l=Ha,u=Oi,h=ua,d=zi,v=ha,p=Fn.DEFAULT_ANISOTROPY,g=Fa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_T++}),this.uuid=No(),this.name="",this.source=new Sm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=v,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qd).x}get height(){return this.source.getSize(qd).y}get depth(){return this.source.getSize(qd).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cp:e.x=e.x-Math.floor(e.x);break;case Ha:e.x=e.x<0?0:1;break;case Zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cp:e.y=e.y-Math.floor(e.y);break;case Ha:e.y=e.y<0?0:1;break;case Zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=hy;Fn.DEFAULT_ANISOTROPY=1;class Qe{constructor(e=0,i=0,s=0,l=1){Qe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const v=e.elements,p=v[0],g=v[4],m=v[8],_=v[1],S=v[5],T=v[9],E=v[2],M=v[6],y=v[10];if(Math.abs(g-_)<.01&&Math.abs(m-E)<.01&&Math.abs(T-M)<.01){if(Math.abs(g+_)<.1&&Math.abs(m+E)<.1&&Math.abs(T+M)<.1&&Math.abs(p+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const N=(p+1)/2,b=(S+1)/2,z=(y+1)/2,L=(g+_)/4,O=(m+E)/4,F=(T+M)/4;return N>b&&N>z?N<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(N),l=L/s,u=O/s):b>z?b<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(b),s=L/l,u=F/l):z<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(z),s=O/u,l=F/u),this.set(s,l,u,i),this}let U=Math.sqrt((M-T)*(M-T)+(m-E)*(m-E)+(_-g)*(_-g));return Math.abs(U)<.001&&(U=1),this.x=(M-T)/U,this.y=(m-E)/U,this.z=(_-g)/U,this.w=Math.acos((p+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ce(this.x,e.x,i.x),this.y=Ce(this.y,e.y,i.y),this.z=Ce(this.z,e.z,i.z),this.w=Ce(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ce(this.x,e,i),this.y=Ce(this.y,e,i),this.z=Ce(this.z,e,i),this.w=Ce(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ce(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class xT extends Do{constructor(e=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=s.depth,this.scissor=new Qe(0,0,e,i),this.scissorTest=!1,this.viewport=new Qe(0,0,e,i);const l={width:e,height:i,depth:s.depth},u=new Fn(l);this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(e={}){const i={minFilter:Oi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(i.mapping=e.mapping),e.wrapS!==void 0&&(i.wrapS=e.wrapS),e.wrapT!==void 0&&(i.wrapT=e.wrapT),e.wrapR!==void 0&&(i.wrapR=e.wrapR),e.magFilter!==void 0&&(i.magFilter=e.magFilter),e.minFilter!==void 0&&(i.minFilter=e.minFilter),e.format!==void 0&&(i.format=e.format),e.type!==void 0&&(i.type=e.type),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(i.colorSpace=e.colorSpace),e.flipY!==void 0&&(i.flipY=e.flipY),e.generateMipmaps!==void 0&&(i.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(i.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isArrayTexture=this.textures[l].image.depth>1;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new Sm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class mr extends xT{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class Mm extends Fn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Si,this.minFilter=Si,this.wrapR=Ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class yT extends Fn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Si,this.minFilter=Si,this.wrapR=Ha,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jl{constructor(e=new at(1/0,1/0,1/0),i=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(ki.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(ki.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=ki.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,ki):ki.fromBufferAttribute(u,h),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yc.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),yc.copy(s.boundingBox)),yc.applyMatrix4(e.matrixWorld),this.union(yc)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Al),Sc.subVectors(this.max,Al),io.subVectors(e.a,Al),ao.subVectors(e.b,Al),so.subVectors(e.c,Al),ys.subVectors(ao,io),Ss.subVectors(so,ao),tr.subVectors(io,so);let i=[0,-ys.z,ys.y,0,-Ss.z,Ss.y,0,-tr.z,tr.y,ys.z,0,-ys.x,Ss.z,0,-Ss.x,tr.z,0,-tr.x,-ys.y,ys.x,0,-Ss.y,Ss.x,0,-tr.y,tr.x,0];return!Wd(i,io,ao,so,Sc)||(i=[1,0,0,0,1,0,0,0,1],!Wd(i,io,ao,so,Sc))?!1:(Mc.crossVectors(ys,Ss),i=[Mc.x,Mc.y,Mc.z],Wd(i,io,ao,so,Sc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Da),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Da=[new at,new at,new at,new at,new at,new at,new at,new at],ki=new at,yc=new jl,io=new at,ao=new at,so=new at,ys=new at,Ss=new at,tr=new at,Al=new at,Sc=new at,Mc=new at,er=new at;function Wd(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){er.fromArray(o,u);const d=l.x*Math.abs(er.x)+l.y*Math.abs(er.y)+l.z*Math.abs(er.z),v=e.dot(er),p=i.dot(er),g=s.dot(er);if(Math.max(-Math.max(v,p,g),Math.min(v,p,g))>d)return!1}return!0}const ST=new jl,wl=new at,Yd=new at;class Em{constructor(e=new at,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):ST.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wl.subVectors(e,this.center);const i=wl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(wl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wl.copy(e.center).add(Yd)),this.expandByPoint(wl.copy(e.center).sub(Yd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Na=new at,jd=new at,Ec=new at,Ms=new at,Zd=new at,Tc=new at,Kd=new at;class Ey{constructor(e=new at,i=new at(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Na)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Na.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Na.copy(this.origin).addScaledVector(this.direction,i),Na.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){jd.copy(e).add(i).multiplyScalar(.5),Ec.copy(i).sub(e).normalize(),Ms.copy(this.origin).sub(jd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(Ec),d=Ms.dot(this.direction),v=-Ms.dot(Ec),p=Ms.lengthSq(),g=Math.abs(1-h*h);let m,_,S,T;if(g>0)if(m=h*v-d,_=h*d-v,T=u*g,m>=0)if(_>=-T)if(_<=T){const E=1/g;m*=E,_*=E,S=m*(m+h*_+2*d)+_*(h*m+_+2*v)+p}else _=u,m=Math.max(0,-(h*_+d)),S=-m*m+_*(_+2*v)+p;else _=-u,m=Math.max(0,-(h*_+d)),S=-m*m+_*(_+2*v)+p;else _<=-T?(m=Math.max(0,-(-h*u+d)),_=m>0?-u:Math.min(Math.max(-u,-v),u),S=-m*m+_*(_+2*v)+p):_<=T?(m=0,_=Math.min(Math.max(-u,-v),u),S=_*(_+2*v)+p):(m=Math.max(0,-(h*u+d)),_=m>0?u:Math.min(Math.max(-u,-v),u),S=-m*m+_*(_+2*v)+p);else _=h>0?-u:u,m=Math.max(0,-(h*_+d)),S=-m*m+_*(_+2*v)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(jd).addScaledVector(Ec,_),S}intersectSphere(e,i){Na.subVectors(e.center,this.origin);const s=Na.dot(this.direction),l=Na.dot(Na)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,v=s+h;return v<0?null:d<0?this.at(v,i):this.at(d,i)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,v;const p=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,_=this.origin;return p>=0?(s=(e.min.x-_.x)*p,l=(e.max.x-_.x)*p):(s=(e.max.x-_.x)*p,l=(e.min.x-_.x)*p),g>=0?(u=(e.min.y-_.y)*g,h=(e.max.y-_.y)*g):(u=(e.max.y-_.y)*g,h=(e.min.y-_.y)*g),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-_.z)*m,v=(e.max.z-_.z)*m):(d=(e.max.z-_.z)*m,v=(e.min.z-_.z)*m),s>v||d>l)||((d>s||s!==s)&&(s=d),(v<l||l!==l)&&(l=v),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Na)!==null}intersectTriangle(e,i,s,l,u){Zd.subVectors(i,e),Tc.subVectors(s,e),Kd.crossVectors(Zd,Tc);let h=this.direction.dot(Kd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Ms.subVectors(this.origin,e);const v=d*this.direction.dot(Tc.crossVectors(Ms,Tc));if(v<0)return null;const p=d*this.direction.dot(Zd.cross(Ms));if(p<0||v+p>h)return null;const g=-d*Ms.dot(Kd);return g<0?null:this.at(g/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yn{constructor(e,i,s,l,u,h,d,v,p,g,m,_,S,T,E,M){yn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,v,p,g,m,_,S,T,E,M)}set(e,i,s,l,u,h,d,v,p,g,m,_,S,T,E,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=u,y[5]=h,y[9]=d,y[13]=v,y[2]=p,y[6]=g,y[10]=m,y[14]=_,y[3]=S,y[7]=T,y[11]=E,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/ro.setFromMatrixColumn(e,0).length(),u=1/ro.setFromMatrixColumn(e,1).length(),h=1/ro.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),v=Math.cos(l),p=Math.sin(l),g=Math.cos(u),m=Math.sin(u);if(e.order==="XYZ"){const _=h*g,S=h*m,T=d*g,E=d*m;i[0]=v*g,i[4]=-v*m,i[8]=p,i[1]=S+T*p,i[5]=_-E*p,i[9]=-d*v,i[2]=E-_*p,i[6]=T+S*p,i[10]=h*v}else if(e.order==="YXZ"){const _=v*g,S=v*m,T=p*g,E=p*m;i[0]=_+E*d,i[4]=T*d-S,i[8]=h*p,i[1]=h*m,i[5]=h*g,i[9]=-d,i[2]=S*d-T,i[6]=E+_*d,i[10]=h*v}else if(e.order==="ZXY"){const _=v*g,S=v*m,T=p*g,E=p*m;i[0]=_-E*d,i[4]=-h*m,i[8]=T+S*d,i[1]=S+T*d,i[5]=h*g,i[9]=E-_*d,i[2]=-h*p,i[6]=d,i[10]=h*v}else if(e.order==="ZYX"){const _=h*g,S=h*m,T=d*g,E=d*m;i[0]=v*g,i[4]=T*p-S,i[8]=_*p+E,i[1]=v*m,i[5]=E*p+_,i[9]=S*p-T,i[2]=-p,i[6]=d*v,i[10]=h*v}else if(e.order==="YZX"){const _=h*v,S=h*p,T=d*v,E=d*p;i[0]=v*g,i[4]=E-_*m,i[8]=T*m+S,i[1]=m,i[5]=h*g,i[9]=-d*g,i[2]=-p*g,i[6]=S*m+T,i[10]=_-E*m}else if(e.order==="XZY"){const _=h*v,S=h*p,T=d*v,E=d*p;i[0]=v*g,i[4]=-m,i[8]=p*g,i[1]=_*m+E,i[5]=h*g,i[9]=S*m-T,i[2]=T*m-S,i[6]=d*g,i[10]=E*m+_}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(MT,e,ET)}lookAt(e,i,s){const l=this.elements;return gi.subVectors(e,i),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Es.crossVectors(s,gi),Es.lengthSq()===0&&(Math.abs(s.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Es.crossVectors(s,gi)),Es.normalize(),bc.crossVectors(gi,Es),l[0]=Es.x,l[4]=bc.x,l[8]=gi.x,l[1]=Es.y,l[5]=bc.y,l[9]=gi.y,l[2]=Es.z,l[6]=bc.z,l[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],v=s[8],p=s[12],g=s[1],m=s[5],_=s[9],S=s[13],T=s[2],E=s[6],M=s[10],y=s[14],U=s[3],N=s[7],b=s[11],z=s[15],L=l[0],O=l[4],F=l[8],C=l[12],w=l[1],I=l[5],Q=l[9],st=l[13],ft=l[2],Y=l[6],W=l[10],rt=l[14],Z=l[3],_t=l[7],St=l[11],Nt=l[15];return u[0]=h*L+d*w+v*ft+p*Z,u[4]=h*O+d*I+v*Y+p*_t,u[8]=h*F+d*Q+v*W+p*St,u[12]=h*C+d*st+v*rt+p*Nt,u[1]=g*L+m*w+_*ft+S*Z,u[5]=g*O+m*I+_*Y+S*_t,u[9]=g*F+m*Q+_*W+S*St,u[13]=g*C+m*st+_*rt+S*Nt,u[2]=T*L+E*w+M*ft+y*Z,u[6]=T*O+E*I+M*Y+y*_t,u[10]=T*F+E*Q+M*W+y*St,u[14]=T*C+E*st+M*rt+y*Nt,u[3]=U*L+N*w+b*ft+z*Z,u[7]=U*O+N*I+b*Y+z*_t,u[11]=U*F+N*Q+b*W+z*St,u[15]=U*C+N*st+b*rt+z*Nt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],v=e[9],p=e[13],g=e[2],m=e[6],_=e[10],S=e[14],T=e[3],E=e[7],M=e[11],y=e[15];return T*(+u*v*m-l*p*m-u*d*_+s*p*_+l*d*S-s*v*S)+E*(+i*v*S-i*p*_+u*h*_-l*h*S+l*p*g-u*v*g)+M*(+i*p*m-i*d*S-u*h*m+s*h*S+u*d*g-s*p*g)+y*(-l*d*g-i*v*m+i*d*_+l*h*m-s*h*_+s*v*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],v=e[6],p=e[7],g=e[8],m=e[9],_=e[10],S=e[11],T=e[12],E=e[13],M=e[14],y=e[15],U=m*M*p-E*_*p+E*v*S-d*M*S-m*v*y+d*_*y,N=T*_*p-g*M*p-T*v*S+h*M*S+g*v*y-h*_*y,b=g*E*p-T*m*p+T*d*S-h*E*S-g*d*y+h*m*y,z=T*m*v-g*E*v-T*d*_+h*E*_+g*d*M-h*m*M,L=i*U+s*N+l*b+u*z;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/L;return e[0]=U*O,e[1]=(E*_*u-m*M*u-E*l*S+s*M*S+m*l*y-s*_*y)*O,e[2]=(d*M*u-E*v*u+E*l*p-s*M*p-d*l*y+s*v*y)*O,e[3]=(m*v*u-d*_*u-m*l*p+s*_*p+d*l*S-s*v*S)*O,e[4]=N*O,e[5]=(g*M*u-T*_*u+T*l*S-i*M*S-g*l*y+i*_*y)*O,e[6]=(T*v*u-h*M*u-T*l*p+i*M*p+h*l*y-i*v*y)*O,e[7]=(h*_*u-g*v*u+g*l*p-i*_*p-h*l*S+i*v*S)*O,e[8]=b*O,e[9]=(T*m*u-g*E*u-T*s*S+i*E*S+g*s*y-i*m*y)*O,e[10]=(h*E*u-T*d*u+T*s*p-i*E*p-h*s*y+i*d*y)*O,e[11]=(g*d*u-h*m*u-g*s*p+i*m*p+h*s*S-i*d*S)*O,e[12]=z*O,e[13]=(g*E*l-T*m*l+T*s*_-i*E*_-g*s*M+i*m*M)*O,e[14]=(T*d*l-h*E*l-T*s*v+i*E*v+h*s*M-i*d*M)*O,e[15]=(h*m*l-g*d*l+g*s*v-i*m*v-h*s*_+i*d*_)*O,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,v=e.z,p=u*h,g=u*d;return this.set(p*h+s,p*d-l*v,p*v+l*d,0,p*d+l*v,g*d+s,g*v-l*h,0,p*v-l*d,g*v+l*h,u*v*v+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,v=i._w,p=u+u,g=h+h,m=d+d,_=u*p,S=u*g,T=u*m,E=h*g,M=h*m,y=d*m,U=v*p,N=v*g,b=v*m,z=s.x,L=s.y,O=s.z;return l[0]=(1-(E+y))*z,l[1]=(S+b)*z,l[2]=(T-N)*z,l[3]=0,l[4]=(S-b)*L,l[5]=(1-(_+y))*L,l[6]=(M+U)*L,l[7]=0,l[8]=(T+N)*O,l[9]=(M-U)*O,l[10]=(1-(_+E))*O,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=ro.set(l[0],l[1],l[2]).length();const h=ro.set(l[4],l[5],l[6]).length(),d=ro.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],qi.copy(this);const p=1/u,g=1/h,m=1/d;return qi.elements[0]*=p,qi.elements[1]*=p,qi.elements[2]*=p,qi.elements[4]*=g,qi.elements[5]*=g,qi.elements[6]*=g,qi.elements[8]*=m,qi.elements[9]*=m,qi.elements[10]*=m,i.setFromRotationMatrix(qi),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=ca,v=!1){const p=this.elements,g=2*u/(i-e),m=2*u/(s-l),_=(i+e)/(i-e),S=(s+l)/(s-l);let T,E;if(v)T=u/(h-u),E=h*u/(h-u);else if(d===ca)T=-(h+u)/(h-u),E=-2*h*u/(h-u);else if(d===Qc)T=-h/(h-u),E=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=m,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=T,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=ca,v=!1){const p=this.elements,g=2/(i-e),m=2/(s-l),_=-(i+e)/(i-e),S=-(s+l)/(s-l);let T,E;if(v)T=1/(h-u),E=h/(h-u);else if(d===ca)T=-2/(h-u),E=-(h+u)/(h-u);else if(d===Qc)T=-1/(h-u),E=-u/(h-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=m,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=T,p[14]=E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const ro=new at,qi=new yn,MT=new at(0,0,0),ET=new at(1,1,1),Es=new at,bc=new at,gi=new at,fx=new yn,hx=new Yl;class ka{constructor(e=0,i=0,s=0,l=ka.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],v=l[1],p=l[5],g=l[9],m=l[2],_=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ce(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(v,p)):(this._y=Math.atan2(-m,u),this._z=0);break;case"ZXY":this._x=Math.asin(Ce(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-m,S),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(v,u));break;case"ZYX":this._y=Math.asin(-Ce(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(_,S),this._z=Math.atan2(v,u)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Ce(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-m,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return fx.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fx,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return hx.setFromEuler(this),this.setFromQuaternion(hx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ka.DEFAULT_ORDER="XYZ";class Tm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let TT=0;const dx=new at,oo=new Yl,Ua=new yn,Ac=new at,Rl=new at,bT=new at,AT=new Yl,px=new at(1,0,0),mx=new at(0,1,0),vx=new at(0,0,1),gx={type:"added"},wT={type:"removed"},lo={type:"childadded",child:null},Qd={type:"childremoved",child:null};class Mi extends Do{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:TT++}),this.uuid=No(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mi.DEFAULT_UP.clone();const e=new at,i=new ka,s=new Yl,l=new at(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new yn},normalMatrix:{value:new ve}}),this.matrix=new yn,this.matrixWorld=new yn,this.matrixAutoUpdate=Mi.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return oo.setFromAxisAngle(e,i),this.quaternion.multiply(oo),this}rotateOnWorldAxis(e,i){return oo.setFromAxisAngle(e,i),this.quaternion.premultiply(oo),this}rotateX(e){return this.rotateOnAxis(px,e)}rotateY(e){return this.rotateOnAxis(mx,e)}rotateZ(e){return this.rotateOnAxis(vx,e)}translateOnAxis(e,i){return dx.copy(e).applyQuaternion(this.quaternion),this.position.add(dx.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(px,e)}translateY(e){return this.translateOnAxis(mx,e)}translateZ(e){return this.translateOnAxis(vx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ua.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?Ac.copy(e):Ac.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ua.lookAt(Rl,Ac,this.up):Ua.lookAt(Ac,Rl,this.up),this.quaternion.setFromRotationMatrix(Ua),l&&(Ua.extractRotation(l.matrixWorld),oo.setFromRotationMatrix(Ua),this.quaternion.premultiply(oo.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gx),lo.child=e,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(wT),Qd.child=e,this.dispatchEvent(Qd),Qd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ua.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ua.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ua),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gx),lo.child=e,this.dispatchEvent(lo),lo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,e,bT),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rl,AT,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(d=>({...d})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(e),l.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(d,v){return d[v.uuid]===void 0&&(d[v.uuid]=v.toJSON(e)),v.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const v=d.shapes;if(Array.isArray(v))for(let p=0,g=v.length;p<g;p++){const m=v[p];u(e.shapes,m)}else u(e.shapes,v)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let v=0,p=this.material.length;v<p;v++)d.push(u(e.materials,this.material[v]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const v=this.animations[d];l.animations.push(u(e.animations,v))}}if(i){const d=h(e.geometries),v=h(e.materials),p=h(e.textures),g=h(e.images),m=h(e.shapes),_=h(e.skeletons),S=h(e.animations),T=h(e.nodes);d.length>0&&(s.geometries=d),v.length>0&&(s.materials=v),p.length>0&&(s.textures=p),g.length>0&&(s.images=g),m.length>0&&(s.shapes=m),_.length>0&&(s.skeletons=_),S.length>0&&(s.animations=S),T.length>0&&(s.nodes=T)}return s.object=l,s;function h(d){const v=[];for(const p in d){const g=d[p];delete g.metadata,v.push(g)}return v}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Mi.DEFAULT_UP=new at(0,1,0);Mi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wi=new at,La=new at,Jd=new at,Oa=new at,uo=new at,co=new at,_x=new at,$d=new at,tp=new at,ep=new at,np=new Qe,ip=new Qe,ap=new Qe;class ji{constructor(e=new at,i=new at,s=new at){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Wi.subVectors(e,i),l.cross(Wi);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Wi.subVectors(l,i),La.subVectors(s,i),Jd.subVectors(e,i);const h=Wi.dot(Wi),d=Wi.dot(La),v=Wi.dot(Jd),p=La.dot(La),g=La.dot(Jd),m=h*p-d*d;if(m===0)return u.set(0,0,0),null;const _=1/m,S=(p*v-d*g)*_,T=(h*g-d*v)*_;return u.set(1-S-T,T,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Oa)===null?!1:Oa.x>=0&&Oa.y>=0&&Oa.x+Oa.y<=1}static getInterpolation(e,i,s,l,u,h,d,v){return this.getBarycoord(e,i,s,l,Oa)===null?(v.x=0,v.y=0,"z"in v&&(v.z=0),"w"in v&&(v.w=0),null):(v.setScalar(0),v.addScaledVector(u,Oa.x),v.addScaledVector(h,Oa.y),v.addScaledVector(d,Oa.z),v)}static getInterpolatedAttribute(e,i,s,l,u,h){return np.setScalar(0),ip.setScalar(0),ap.setScalar(0),np.fromBufferAttribute(e,i),ip.fromBufferAttribute(e,s),ap.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(np,u.x),h.addScaledVector(ip,u.y),h.addScaledVector(ap,u.z),h}static isFrontFacing(e,i,s,l){return Wi.subVectors(s,i),La.subVectors(e,i),Wi.cross(La).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),La.subVectors(this.a,this.b),Wi.cross(La).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ji.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return ji.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return ji.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return ji.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ji.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;uo.subVectors(l,s),co.subVectors(u,s),$d.subVectors(e,s);const v=uo.dot($d),p=co.dot($d);if(v<=0&&p<=0)return i.copy(s);tp.subVectors(e,l);const g=uo.dot(tp),m=co.dot(tp);if(g>=0&&m<=g)return i.copy(l);const _=v*m-g*p;if(_<=0&&v>=0&&g<=0)return h=v/(v-g),i.copy(s).addScaledVector(uo,h);ep.subVectors(e,u);const S=uo.dot(ep),T=co.dot(ep);if(T>=0&&S<=T)return i.copy(u);const E=S*p-v*T;if(E<=0&&p>=0&&T<=0)return d=p/(p-T),i.copy(s).addScaledVector(co,d);const M=g*T-S*m;if(M<=0&&m-g>=0&&S-T>=0)return _x.subVectors(u,l),d=(m-g)/(m-g+(S-T)),i.copy(l).addScaledVector(_x,d);const y=1/(M+E+_);return h=E*y,d=_*y,i.copy(s).addScaledVector(uo,h).addScaledVector(co,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ty={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ts={h:0,s:0,l:0},wc={h:0,s:0,l:0};function sp(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class he{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.colorSpaceToWorking(this,i),this}setRGB(e,i,s,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.colorSpaceToWorking(this,l),this}setHSL(e,i,s,l=Oe.workingColorSpace){if(e=ym(e,1),i=Ce(i,0,1),s=Ce(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=sp(h,u,e+1/3),this.g=sp(h,u,e),this.b=sp(h,u,e-1/3)}return Oe.colorSpaceToWorking(this,l),this}setStyle(e,i=Bn){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Bn){const s=Ty[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xa(e.r),this.g=Xa(e.g),this.b=Xa(e.b),this}copyLinearToSRGB(e){return this.r=To(e.r),this.g=To(e.g),this.b=To(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bn){return Oe.workingToColorSpace(kn.copy(this),e),Math.round(Ce(kn.r*255,0,255))*65536+Math.round(Ce(kn.g*255,0,255))*256+Math.round(Ce(kn.b*255,0,255))}getHexString(e=Bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.workingToColorSpace(kn.copy(this),i);const s=kn.r,l=kn.g,u=kn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let v,p;const g=(d+h)/2;if(d===h)v=0,p=0;else{const m=h-d;switch(p=g<=.5?m/(h+d):m/(2-h-d),h){case s:v=(l-u)/m+(l<u?6:0);break;case l:v=(u-s)/m+2;break;case u:v=(s-l)/m+4;break}v/=6}return e.h=v,e.s=p,e.l=g,e}getRGB(e,i=Oe.workingColorSpace){return Oe.workingToColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=Bn){Oe.workingToColorSpace(kn.copy(this),e);const i=kn.r,s=kn.g,l=kn.b;return e!==Bn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(Ts),this.setHSL(Ts.h+e,Ts.s+i,Ts.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(Ts),e.getHSL(wc);const s=Bl(Ts.h,wc.h,i),l=Bl(Ts.s,wc.s,i),u=Bl(Ts.l,wc.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new he;he.NAMES=Ty;let RT=0;class sf extends Do{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=No(),this.name="",this.type="Material",this.blending=Eo,this.side=Rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Fl,this.blendEquation=ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=am,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Eo&&(s.blending=this.blending),this.side!==Rs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==jc&&(s.blendSrc=this.blendSrc),this.blendDst!==Fl&&(s.blendDst=this.blendDst),this.blendEquation!==ur&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==bo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==am&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ia&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Ia&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Ia&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const v=u[d];delete v.metadata,h.push(v)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class by extends sf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ka,this.combine=fy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xn=new at,Rc=new _e;let CT=0;class ti{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:CT++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=ax,this.updateRanges=[],this.gpuType=Va,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)Rc.fromBufferAttribute(this,i),Rc.applyMatrix3(e),this.setXY(i,Rc.x,Rc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix3(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyMatrix4(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.applyNormalMatrix(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)xn.fromBufferAttribute(this,i),xn.transformDirection(e),this.setXYZ(i,xn.x,xn.y,xn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=go(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=Jn(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=go(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=go(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=go(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=go(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),s=Jn(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),s=Jn(s,this.array),l=Jn(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),s=Jn(s,this.array),l=Jn(l,this.array),u=Jn(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ax&&(e.usage=this.usage),e}}class Ay extends ti{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class wy extends ti{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class fa extends ti{constructor(e,i,s){super(new Float32Array(e),i,s)}}let DT=0;const Li=new yn,rp=new Mi,fo=new at,_i=new jl,Cl=new jl,Dn=new at;class da extends Do{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:DT++}),this.uuid=No(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(My(e)?wy:Ay)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new ve().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,i,s){return Li.makeTranslation(e,i,s),this.applyMatrix4(Li),this}scale(e,i,s){return Li.makeScale(e,i,s),this.applyMatrix4(Li),this}lookAt(e){return rp.lookAt(e),rp.updateMatrix(),this.applyMatrix4(rp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fo).negate(),this.translate(fo.x,fo.y,fo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new fa(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];_i.setFromBufferAttribute(u),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Em);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(e){const s=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];Cl.setFromBufferAttribute(d),this.morphTargetsRelative?(Dn.addVectors(_i.min,Cl.min),_i.expandByPoint(Dn),Dn.addVectors(_i.max,Cl.max),_i.expandByPoint(Dn)):(_i.expandByPoint(Cl.min),_i.expandByPoint(Cl.max))}_i.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)Dn.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(Dn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],v=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)Dn.fromBufferAttribute(d,p),v&&(fo.fromBufferAttribute(e,p),Dn.add(fo)),l=Math.max(l,s.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ti(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],v=[];for(let F=0;F<s.count;F++)d[F]=new at,v[F]=new at;const p=new at,g=new at,m=new at,_=new _e,S=new _e,T=new _e,E=new at,M=new at;function y(F,C,w){p.fromBufferAttribute(s,F),g.fromBufferAttribute(s,C),m.fromBufferAttribute(s,w),_.fromBufferAttribute(u,F),S.fromBufferAttribute(u,C),T.fromBufferAttribute(u,w),g.sub(p),m.sub(p),S.sub(_),T.sub(_);const I=1/(S.x*T.y-T.x*S.y);isFinite(I)&&(E.copy(g).multiplyScalar(T.y).addScaledVector(m,-S.y).multiplyScalar(I),M.copy(m).multiplyScalar(S.x).addScaledVector(g,-T.x).multiplyScalar(I),d[F].add(E),d[C].add(E),d[w].add(E),v[F].add(M),v[C].add(M),v[w].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let F=0,C=U.length;F<C;++F){const w=U[F],I=w.start,Q=w.count;for(let st=I,ft=I+Q;st<ft;st+=3)y(e.getX(st+0),e.getX(st+1),e.getX(st+2))}const N=new at,b=new at,z=new at,L=new at;function O(F){z.fromBufferAttribute(l,F),L.copy(z);const C=d[F];N.copy(C),N.sub(z.multiplyScalar(z.dot(C))).normalize(),b.crossVectors(L,C);const I=b.dot(v[F])<0?-1:1;h.setXYZW(F,N.x,N.y,N.z,I)}for(let F=0,C=U.length;F<C;++F){const w=U[F],I=w.start,Q=w.count;for(let st=I,ft=I+Q;st<ft;st+=3)O(e.getX(st+0)),O(e.getX(st+1)),O(e.getX(st+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ti(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let _=0,S=s.count;_<S;_++)s.setXYZ(_,0,0,0);const l=new at,u=new at,h=new at,d=new at,v=new at,p=new at,g=new at,m=new at;if(e)for(let _=0,S=e.count;_<S;_+=3){const T=e.getX(_+0),E=e.getX(_+1),M=e.getX(_+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),g.subVectors(h,u),m.subVectors(l,u),g.cross(m),d.fromBufferAttribute(s,T),v.fromBufferAttribute(s,E),p.fromBufferAttribute(s,M),d.add(g),v.add(g),p.add(g),s.setXYZ(T,d.x,d.y,d.z),s.setXYZ(E,v.x,v.y,v.z),s.setXYZ(M,p.x,p.y,p.z)}else for(let _=0,S=i.count;_<S;_+=3)l.fromBufferAttribute(i,_+0),u.fromBufferAttribute(i,_+1),h.fromBufferAttribute(i,_+2),g.subVectors(h,u),m.subVectors(l,u),g.cross(m),s.setXYZ(_+0,g.x,g.y,g.z),s.setXYZ(_+1,g.x,g.y,g.z),s.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)Dn.fromBufferAttribute(e,i),Dn.normalize(),e.setXYZ(i,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(d,v){const p=d.array,g=d.itemSize,m=d.normalized,_=new p.constructor(v.length*g);let S=0,T=0;for(let E=0,M=v.length;E<M;E++){d.isInterleavedBufferAttribute?S=v[E]*d.data.stride+d.offset:S=v[E]*g;for(let y=0;y<g;y++)_[T++]=p[S++]}return new ti(_,g,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new da,s=this.index.array,l=this.attributes;for(const d in l){const v=l[d],p=e(v,s);i.setAttribute(d,p)}const u=this.morphAttributes;for(const d in u){const v=[],p=u[d];for(let g=0,m=p.length;g<m;g++){const _=p[g],S=e(_,s);v.push(S)}i.morphAttributes[d]=v}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,v=h.length;d<v;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const v=this.parameters;for(const p in v)v[p]!==void 0&&(e[p]=v[p]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const v in s){const p=s[v];e.data.attributes[v]=p.toJSON(e.data)}const l={};let u=!1;for(const v in this.morphAttributes){const p=this.morphAttributes[v],g=[];for(let m=0,_=p.length;m<_;m++){const S=p[m];g.push(S.toJSON(e.data))}g.length>0&&(l[v]=g,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const l=e.attributes;for(const p in l){const g=l[p];this.setAttribute(p,g.clone(i))}const u=e.morphAttributes;for(const p in u){const g=[],m=u[p];for(let _=0,S=m.length;_<S;_++)g.push(m[_].clone(i));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let p=0,g=h.length;p<g;p++){const m=h[p];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const v=e.boundingSphere;return v!==null&&(this.boundingSphere=v.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xx=new yn,nr=new Ey,Cc=new Em,yx=new at,Dc=new at,Nc=new at,Uc=new at,op=new at,Lc=new at,Sx=new at,Oc=new at;class fn extends Mi{constructor(e=new da,i=new by){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){Lc.set(0,0,0);for(let v=0,p=u.length;v<p;v++){const g=d[v],m=u[v];g!==0&&(op.fromBufferAttribute(m,e),h?Lc.addScaledVector(op,g):Lc.addScaledVector(op.sub(i),g))}i.add(Lc)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Cc.copy(s.boundingSphere),Cc.applyMatrix4(u),nr.copy(e.ray).recast(e.near),!(Cc.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Cc,yx)===null||nr.origin.distanceToSquared(yx)>(e.far-e.near)**2))&&(xx.copy(u).invert(),nr.copy(e.ray).applyMatrix4(xx),!(s.boundingBox!==null&&nr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,nr)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,v=u.attributes.position,p=u.attributes.uv,g=u.attributes.uv1,m=u.attributes.normal,_=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,E=_.length;T<E;T++){const M=_[T],y=h[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let b=U,z=N;b<z;b+=3){const L=d.getX(b),O=d.getX(b+1),F=d.getX(b+2);l=zc(this,y,e,s,p,g,m,L,O,F),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,S.start),E=Math.min(d.count,S.start+S.count);for(let M=T,y=E;M<y;M+=3){const U=d.getX(M),N=d.getX(M+1),b=d.getX(M+2);l=zc(this,h,e,s,p,g,m,U,N,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(v!==void 0)if(Array.isArray(h))for(let T=0,E=_.length;T<E;T++){const M=_[T],y=h[M.materialIndex],U=Math.max(M.start,S.start),N=Math.min(v.count,Math.min(M.start+M.count,S.start+S.count));for(let b=U,z=N;b<z;b+=3){const L=b,O=b+1,F=b+2;l=zc(this,y,e,s,p,g,m,L,O,F),l&&(l.faceIndex=Math.floor(b/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,S.start),E=Math.min(v.count,S.start+S.count);for(let M=T,y=E;M<y;M+=3){const U=M,N=M+1,b=M+2;l=zc(this,h,e,s,p,g,m,U,N,b),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function NT(o,e,i,s,l,u,h,d){let v;if(e.side===oi?v=s.intersectTriangle(h,u,l,!0,d):v=s.intersectTriangle(l,u,h,e.side===Rs,d),v===null)return null;Oc.copy(d),Oc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(Oc);return p<i.near||p>i.far?null:{distance:p,point:Oc.clone(),object:o}}function zc(o,e,i,s,l,u,h,d,v,p){o.getVertexPosition(d,Dc),o.getVertexPosition(v,Nc),o.getVertexPosition(p,Uc);const g=NT(o,e,i,s,Dc,Nc,Uc,Sx);if(g){const m=new at;ji.getBarycoord(Sx,Dc,Nc,Uc,m),l&&(g.uv=ji.getInterpolatedAttribute(l,d,v,p,m,new _e)),u&&(g.uv1=ji.getInterpolatedAttribute(u,d,v,p,m,new _e)),h&&(g.normal=ji.getInterpolatedAttribute(h,d,v,p,m,new at),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const _={a:d,b:v,c:p,normal:new at,materialIndex:0};ji.getNormal(Dc,Nc,Uc,_.normal),g.face=_,g.barycoord=m}return g}class ws extends da{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const v=[],p=[],g=[],m=[];let _=0,S=0;T("z","y","x",-1,-1,s,i,e,h,u,0),T("z","y","x",1,-1,s,i,-e,h,u,1),T("x","z","y",1,1,e,s,i,l,h,2),T("x","z","y",1,-1,e,s,-i,l,h,3),T("x","y","z",1,-1,e,i,s,l,u,4),T("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(v),this.setAttribute("position",new fa(p,3)),this.setAttribute("normal",new fa(g,3)),this.setAttribute("uv",new fa(m,2));function T(E,M,y,U,N,b,z,L,O,F,C){const w=b/O,I=z/F,Q=b/2,st=z/2,ft=L/2,Y=O+1,W=F+1;let rt=0,Z=0;const _t=new at;for(let St=0;St<W;St++){const Nt=St*I-st;for(let ae=0;ae<Y;ae++){const Se=ae*w-Q;_t[E]=Se*U,_t[M]=Nt*N,_t[y]=ft,p.push(_t.x,_t.y,_t.z),_t[E]=0,_t[M]=0,_t[y]=L>0?1:-1,g.push(_t.x,_t.y,_t.z),m.push(ae/O),m.push(1-St/F),rt+=1}}for(let St=0;St<F;St++)for(let Nt=0;Nt<O;Nt++){const ae=_+Nt+Y*St,Se=_+Nt+Y*(St+1),V=_+(Nt+1)+Y*(St+1),dt=_+(Nt+1)+Y*St;v.push(ae,Se,dt),v.push(Se,V,dt),Z+=6}d.addGroup(S,Z,C),S+=Z,_+=rt}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ws(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Co(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function $n(o){const e={};for(let i=0;i<o.length;i++){const s=Co(o[i]);for(const l in s)e[l]=s[l]}return e}function UT(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Ry(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const LT={clone:Co,merge:$n};var OT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends sf{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OT,this.fragmentShader=zT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Co(e.uniforms),this.uniformsGroups=UT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class Cy extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yn,this.projectionMatrix=new yn,this.projectionMatrixInverse=new yn,this.coordinateSystem=ca,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bs=new at,Mx=new _e,Ex=new _e;class xi extends Cy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=kl*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kl*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,i){return this.getViewBounds(e,Mx,Ex),i.subVectors(Ex,Mx)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Il*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const v=h.fullWidth,p=h.fullHeight;u+=h.offsetX*l/v,i-=h.offsetY*s/p,l*=h.width/v,s*=h.height/p}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const ho=-90,po=1;class PT extends Mi{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new xi(ho,po,e,i);l.layers=this.layers,this.add(l);const u=new xi(ho,po,e,i);u.layers=this.layers,this.add(u);const h=new xi(ho,po,e,i);h.layers=this.layers,this.add(h);const d=new xi(ho,po,e,i);d.layers=this.layers,this.add(d);const v=new xi(ho,po,e,i);v.layers=this.layers,this.add(v);const p=new xi(ho,po,e,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,v]=i;for(const p of i)this.remove(p);if(e===ca)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),v.up.set(0,1,0),v.lookAt(0,0,-1);else if(e===Qc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),v.up.set(0,-1,0),v.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of i)this.add(p),p.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,v,p,g]=this.children,m=e.getRenderTarget(),_=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,v),e.setRenderTarget(s,4,l),e.render(i,p),s.texture.generateMipmaps=E,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(m,_,S),e.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class Dy extends Fn{constructor(e=[],i=Ao,s,l,u,h,d,v,p,g){super(e,i,s,l,u,h,d,v,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class IT extends mr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new Dy(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ws(5,5,5),u=new Wn({name:"CubemapFromEquirect",uniforms:Co(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:oi,blending:As});u.uniforms.tEquirect.value=i;const h=new fn(l,u),d=i.minFilter;return i.minFilter===ua&&(i.minFilter=Oi),new PT(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,s=!0,l=!0){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class Pi extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const BT={type:"move"};class lp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,v=this._grip,p=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(p&&e.hand){h=!0;for(const E of e.hand.values()){const M=i.getJointPose(E,s),y=this._getHandJoint(p,E);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const g=p.joints["index-finger-tip"],m=p.joints["thumb-tip"],_=g.position.distanceTo(m.position),S=.02,T=.005;p.inputState.pinching&&_>S+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=S-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else v!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(v.matrix.fromArray(u.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,u.linearVelocity?(v.hasLinearVelocity=!0,v.linearVelocity.copy(u.linearVelocity)):v.hasLinearVelocity=!1,u.angularVelocity?(v.hasAngularVelocity=!0,v.angularVelocity.copy(u.angularVelocity)):v.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(BT)))}return d!==null&&(d.visible=l!==null),v!==null&&(v.visible=u!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Pi;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}class hr extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ka,this.environmentIntensity=1,this.environmentRotation=new ka,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class FT extends Fn{constructor(e=null,i=1,s=1,l,u,h,d,v,p=Si,g=Si,m,_){super(null,h,d,v,p,g,l,u,m,_),this.isDataTexture=!0,this.image={data:e,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class up extends ti{constructor(e,i,s,l=1){super(e,i,s),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=l}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cp=new at,HT=new at,VT=new ve;class Ba{constructor(e=new at(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=cp.subVectors(s,i).cross(HT.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(cp),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||VT.getNormalMatrix(e),l=this.coplanarPoint(cp).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ir=new Em,GT=new _e(.5,.5),Pc=new at;class Ny{constructor(e=new Ba,i=new Ba,s=new Ba,l=new Ba,u=new Ba,h=new Ba){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ca,s=!1){const l=this.planes,u=e.elements,h=u[0],d=u[1],v=u[2],p=u[3],g=u[4],m=u[5],_=u[6],S=u[7],T=u[8],E=u[9],M=u[10],y=u[11],U=u[12],N=u[13],b=u[14],z=u[15];if(l[0].setComponents(p-h,S-g,y-T,z-U).normalize(),l[1].setComponents(p+h,S+g,y+T,z+U).normalize(),l[2].setComponents(p+d,S+m,y+E,z+N).normalize(),l[3].setComponents(p-d,S-m,y-E,z-N).normalize(),s)l[4].setComponents(v,_,M,b).normalize(),l[5].setComponents(p-v,S-_,y-M,z-b).normalize();else if(l[4].setComponents(p-v,S-_,y-M,z-b).normalize(),i===ca)l[5].setComponents(p+v,S+_,y+M,z+b).normalize();else if(i===Qc)l[5].setComponents(v,_,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ir.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);const i=GT.distanceTo(e.center);return ir.radius=.7071067811865476+i,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(Pc.x=l.normal.x>0?e.max.x:e.min.x,Pc.y=l.normal.y>0?e.max.y:e.min.y,Pc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Uy extends Fn{constructor(e,i,s,l,u,h,d,v,p){super(e,i,s,l,u,h,d,v,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ly extends Fn{constructor(e,i,s=pr,l,u,h,d=Si,v=Si,p,g=Gl,m=1){if(g!==Gl&&g!==Xl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:i,depth:m};super(_,l,u,h,d,v,g,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Oy extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bm extends da{constructor(e=1,i=1,s=1,l=32,u=1,h=!1,d=0,v=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:v};const p=this;l=Math.floor(l),u=Math.floor(u);const g=[],m=[],_=[],S=[];let T=0;const E=[],M=s/2;let y=0;U(),h===!1&&(e>0&&N(!0),i>0&&N(!1)),this.setIndex(g),this.setAttribute("position",new fa(m,3)),this.setAttribute("normal",new fa(_,3)),this.setAttribute("uv",new fa(S,2));function U(){const b=new at,z=new at;let L=0;const O=(i-e)/s;for(let F=0;F<=u;F++){const C=[],w=F/u,I=w*(i-e)+e;for(let Q=0;Q<=l;Q++){const st=Q/l,ft=st*v+d,Y=Math.sin(ft),W=Math.cos(ft);z.x=I*Y,z.y=-w*s+M,z.z=I*W,m.push(z.x,z.y,z.z),b.set(Y,O,W).normalize(),_.push(b.x,b.y,b.z),S.push(st,1-w),C.push(T++)}E.push(C)}for(let F=0;F<l;F++)for(let C=0;C<u;C++){const w=E[C][F],I=E[C+1][F],Q=E[C+1][F+1],st=E[C][F+1];(e>0||C!==0)&&(g.push(w,I,st),L+=3),(i>0||C!==u-1)&&(g.push(I,Q,st),L+=3)}p.addGroup(y,L,0),y+=L}function N(b){const z=T,L=new _e,O=new at;let F=0;const C=b===!0?e:i,w=b===!0?1:-1;for(let Q=1;Q<=l;Q++)m.push(0,M*w,0),_.push(0,w,0),S.push(.5,.5),T++;const I=T;for(let Q=0;Q<=l;Q++){const ft=Q/l*v+d,Y=Math.cos(ft),W=Math.sin(ft);O.x=C*W,O.y=M*w,O.z=C*Y,m.push(O.x,O.y,O.z),_.push(0,w,0),L.x=Y*.5+.5,L.y=W*.5*w+.5,S.push(L.x,L.y),T++}for(let Q=0;Q<l;Q++){const st=z+Q,ft=I+Q;b===!0?g.push(ft,ft+1,st):g.push(ft+1,ft,st),F+=3}p.addGroup(y,F,b===!0?1:2),y+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bm(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ii extends da{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),v=Math.floor(l),p=d+1,g=v+1,m=e/d,_=i/v,S=[],T=[],E=[],M=[];for(let y=0;y<g;y++){const U=y*_-h;for(let N=0;N<p;N++){const b=N*m-u;T.push(b,-U,0),E.push(0,0,1),M.push(N/d),M.push(1-y/v)}}for(let y=0;y<v;y++)for(let U=0;U<d;U++){const N=U+p*y,b=U+p*(y+1),z=U+1+p*(y+1),L=U+1+p*y;S.push(N,b,L),S.push(b,z,L)}this.setIndex(S),this.setAttribute("position",new fa(T,3)),this.setAttribute("normal",new fa(E,3)),this.setAttribute("uv",new fa(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class XT extends sf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=FE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class kT extends sf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class qT extends Cy{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,v=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,h=u+p*this.view.width,d-=g*this.view.offsetY,v=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,v,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class WT extends da{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class YT extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Tx=new yn;class jT{constructor(e,i,s=0,l=1/0){this.ray=new Ey(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Tm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return Tx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tx),this}intersectObject(e,i=!0,s=[]){return sm(e,this,s,i),s.sort(bx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)sm(e[l],this,s,i);return s.sort(bx),s}}function bx(o,e){return o.distance-e.distance}function sm(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)sm(u[h],e,i,!0)}}function Ax(o,e,i,s){const l=ZT(s);switch(i){case gy:return o*e;case xy:return o*e/l.components*l.byteLength;case gm:return o*e/l.components*l.byteLength;case yy:return o*e*2/l.components*l.byteLength;case _m:return o*e*2/l.components*l.byteLength;case _y:return o*e*3/l.components*l.byteLength;case zi:return o*e*4/l.components*l.byteLength;case xm:return o*e*4/l.components*l.byteLength;case Gc:case Xc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case kc:case qc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Np:case Lp:return Math.max(o,16)*Math.max(e,8)/4;case Dp:case Up:return Math.max(o,8)*Math.max(e,8)/2;case Op:case zp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Bp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Fp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Hp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Vp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Gp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Xp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case kp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case qp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Wp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Yp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case jp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Zp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Kp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Qp:case Jp:case $p:return Math.ceil(o/4)*Math.ceil(e/4)*16;case tm:case em:return Math.ceil(o/4)*Math.ceil(e/4)*8;case nm:case im:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ZT(o){switch(o){case ha:case dy:return{byteLength:1,components:1};case Hl:case py:case Wl:return{byteLength:2,components:1};case mm:case vm:return{byteLength:2,components:4};case pr:case pm:case Va:return{byteLength:4,components:1};case my:case vy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dm}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dm);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function zy(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function KT(o){const e=new WeakMap;function i(d,v){const p=d.array,g=d.usage,m=p.byteLength,_=o.createBuffer();o.bindBuffer(v,_),o.bufferData(v,p,g),d.onUploadCallback();let S;if(p instanceof Float32Array)S=o.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=o.HALF_FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=o.SHORT;else if(p instanceof Uint32Array)S=o.UNSIGNED_INT;else if(p instanceof Int32Array)S=o.INT;else if(p instanceof Int8Array)S=o.BYTE;else if(p instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:_,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,v,p){const g=v.array,m=v.updateRanges;if(o.bindBuffer(p,d),m.length===0)o.bufferSubData(p,0,g);else{m.sort((S,T)=>S.start-T.start);let _=0;for(let S=1;S<m.length;S++){const T=m[_],E=m[S];E.start<=T.start+T.count+1?T.count=Math.max(T.count,E.start+E.count-T.start):(++_,m[_]=E)}m.length=_+1;for(let S=0,T=m.length;S<T;S++){const E=m[S];o.bufferSubData(p,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}v.clearUpdateRanges()}v.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const v=e.get(d);v&&(o.deleteBuffer(v.buffer),e.delete(d))}function h(d,v){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,i(d,v));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,v),p.version=d.version}}return{get:l,remove:u,update:h}}var QT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JT=`#ifdef USE_ALPHAHASH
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
#endif`,$T=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ib=`#ifdef USE_AOMAP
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
#endif`,ab=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sb=`#ifdef USE_BATCHING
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
#endif`,rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ub=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cb=`#ifdef USE_IRIDESCENCE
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
#endif`,fb=`#ifdef USE_BUMPMAP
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
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_b=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yb=`#define PI 3.141592653589793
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
} // validated`,Sb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mb=`vec3 transformedNormal = objectNormal;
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
#endif`,Eb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ab=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cb=`#ifdef USE_ENVMAP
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
#endif`,Db=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nb=`#ifdef USE_ENVMAP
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
#endif`,Ub=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lb=`#ifdef USE_ENVMAP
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
#endif`,Ob=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ib=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bb=`#ifdef USE_GRADIENTMAP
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
}`,Fb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gb=`uniform bool receiveShadow;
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
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,kb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jb=`PhysicalMaterial material;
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
#endif`,Zb=`struct PhysicalMaterial {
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
}`,Kb=`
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
#endif`,Qb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tA=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nA=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iA=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aA=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sA=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rA=`#if defined( USE_POINTS_UV )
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
#endif`,oA=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lA=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hA=`#ifdef USE_MORPHTARGETS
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
#endif`,dA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,mA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_A=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xA=`#ifdef USE_NORMALMAP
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
#endif`,yA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,MA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,EA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,AA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,CA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,DA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,NA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zA=`float getShadowMask() {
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
}`,PA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IA=`#ifdef USE_SKINNING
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
#endif`,BA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,FA=`#ifdef USE_SKINNING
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
#endif`,HA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,GA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kA=`#ifdef USE_TRANSMISSION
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
#endif`,qA=`#ifdef USE_TRANSMISSION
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
#endif`,WA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const KA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QA=`uniform sampler2D t2D;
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
}`,JA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$A=`#ifdef ENVMAP_TYPE_CUBE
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
}`,t2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`#include <common>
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
}`,i2=`#if DEPTH_PACKING == 3200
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
}`,a2=`#define DISTANCE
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
}`,s2=`#define DISTANCE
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l2=`uniform float scale;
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
}`,u2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,f2=`uniform vec3 diffuse;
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
}`,h2=`#define LAMBERT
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
}`,d2=`#define LAMBERT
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
}`,p2=`#define MATCAP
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
}`,m2=`#define MATCAP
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
}`,v2=`#define NORMAL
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
}`,g2=`#define NORMAL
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
}`,_2=`#define PHONG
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
}`,x2=`#define PHONG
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
}`,y2=`#define STANDARD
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
}`,S2=`#define STANDARD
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
}`,M2=`#define TOON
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
}`,E2=`#define TOON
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
}`,T2=`uniform float size;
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
}`,b2=`uniform vec3 diffuse;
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
}`,A2=`#include <common>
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
}`,w2=`uniform vec3 color;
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
}`,R2=`uniform float rotation;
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
}`,C2=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:QT,alphahash_pars_fragment:JT,alphamap_fragment:$T,alphamap_pars_fragment:tb,alphatest_fragment:eb,alphatest_pars_fragment:nb,aomap_fragment:ib,aomap_pars_fragment:ab,batching_pars_vertex:sb,batching_vertex:rb,begin_vertex:ob,beginnormal_vertex:lb,bsdfs:ub,iridescence_fragment:cb,bumpmap_pars_fragment:fb,clipping_planes_fragment:hb,clipping_planes_pars_fragment:db,clipping_planes_pars_vertex:pb,clipping_planes_vertex:mb,color_fragment:vb,color_pars_fragment:gb,color_pars_vertex:_b,color_vertex:xb,common:yb,cube_uv_reflection_fragment:Sb,defaultnormal_vertex:Mb,displacementmap_pars_vertex:Eb,displacementmap_vertex:Tb,emissivemap_fragment:bb,emissivemap_pars_fragment:Ab,colorspace_fragment:wb,colorspace_pars_fragment:Rb,envmap_fragment:Cb,envmap_common_pars_fragment:Db,envmap_pars_fragment:Nb,envmap_pars_vertex:Ub,envmap_physical_pars_fragment:Xb,envmap_vertex:Lb,fog_vertex:Ob,fog_pars_vertex:zb,fog_fragment:Pb,fog_pars_fragment:Ib,gradientmap_pars_fragment:Bb,lightmap_pars_fragment:Fb,lights_lambert_fragment:Hb,lights_lambert_pars_fragment:Vb,lights_pars_begin:Gb,lights_toon_fragment:kb,lights_toon_pars_fragment:qb,lights_phong_fragment:Wb,lights_phong_pars_fragment:Yb,lights_physical_fragment:jb,lights_physical_pars_fragment:Zb,lights_fragment_begin:Kb,lights_fragment_maps:Qb,lights_fragment_end:Jb,logdepthbuf_fragment:$b,logdepthbuf_pars_fragment:tA,logdepthbuf_pars_vertex:eA,logdepthbuf_vertex:nA,map_fragment:iA,map_pars_fragment:aA,map_particle_fragment:sA,map_particle_pars_fragment:rA,metalnessmap_fragment:oA,metalnessmap_pars_fragment:lA,morphinstance_vertex:uA,morphcolor_vertex:cA,morphnormal_vertex:fA,morphtarget_pars_vertex:hA,morphtarget_vertex:dA,normal_fragment_begin:pA,normal_fragment_maps:mA,normal_pars_fragment:vA,normal_pars_vertex:gA,normal_vertex:_A,normalmap_pars_fragment:xA,clearcoat_normal_fragment_begin:yA,clearcoat_normal_fragment_maps:SA,clearcoat_pars_fragment:MA,iridescence_pars_fragment:EA,opaque_fragment:TA,packing:bA,premultiplied_alpha_fragment:AA,project_vertex:wA,dithering_fragment:RA,dithering_pars_fragment:CA,roughnessmap_fragment:DA,roughnessmap_pars_fragment:NA,shadowmap_pars_fragment:UA,shadowmap_pars_vertex:LA,shadowmap_vertex:OA,shadowmask_pars_fragment:zA,skinbase_vertex:PA,skinning_pars_vertex:IA,skinning_vertex:BA,skinnormal_vertex:FA,specularmap_fragment:HA,specularmap_pars_fragment:VA,tonemapping_fragment:GA,tonemapping_pars_fragment:XA,transmission_fragment:kA,transmission_pars_fragment:qA,uv_pars_fragment:WA,uv_pars_vertex:YA,uv_vertex:jA,worldpos_vertex:ZA,background_vert:KA,background_frag:QA,backgroundCube_vert:JA,backgroundCube_frag:$A,cube_vert:t2,cube_frag:e2,depth_vert:n2,depth_frag:i2,distanceRGBA_vert:a2,distanceRGBA_frag:s2,equirect_vert:r2,equirect_frag:o2,linedashed_vert:l2,linedashed_frag:u2,meshbasic_vert:c2,meshbasic_frag:f2,meshlambert_vert:h2,meshlambert_frag:d2,meshmatcap_vert:p2,meshmatcap_frag:m2,meshnormal_vert:v2,meshnormal_frag:g2,meshphong_vert:_2,meshphong_frag:x2,meshphysical_vert:y2,meshphysical_frag:S2,meshtoon_vert:M2,meshtoon_frag:E2,points_vert:T2,points_frag:b2,shadow_vert:A2,shadow_frag:w2,sprite_vert:R2,sprite_frag:C2},Ht={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},oa={basic:{uniforms:$n([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:$n([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:$n([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:$n([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:$n([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new he(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:$n([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:$n([Ht.points,Ht.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:$n([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:$n([Ht.common,Ht.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:$n([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:$n([Ht.sprite,Ht.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:$n([Ht.common,Ht.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:$n([Ht.lights,Ht.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};oa.physical={uniforms:$n([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Ic={r:0,b:0,g:0},ar=new ka,D2=new yn;function N2(o,e,i,s,l,u,h){const d=new he(0);let v=u===!0?0:1,p,g,m=null,_=0,S=null;function T(N){let b=N.isScene===!0?N.background:null;return b&&b.isTexture&&(b=(N.backgroundBlurriness>0?i:e).get(b)),b}function E(N){let b=!1;const z=T(N);z===null?y(d,v):z&&z.isColor&&(y(z,1),b=!0);const L=o.xr.getEnvironmentBlendMode();L==="additive"?s.buffers.color.setClear(0,0,0,1,h):L==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||b)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,b){const z=T(b);z&&(z.isCubeTexture||z.mapping===af)?(g===void 0&&(g=new fn(new ws(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Co(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(L,O,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),ar.copy(b.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),g.material.uniforms.envMap.value=z,g.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(D2.makeRotationFromEuler(ar)),g.material.toneMapped=Oe.getTransfer(z.colorSpace)!==Ye,(m!==z||_!==z.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,m=z,_=z.version,S=o.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):z&&z.isTexture&&(p===void 0&&(p=new fn(new Ii(2,2),new Wn({name:"BackgroundMaterial",uniforms:Co(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:Rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=z,p.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,p.material.toneMapped=Oe.getTransfer(z.colorSpace)!==Ye,z.matrixAutoUpdate===!0&&z.updateMatrix(),p.material.uniforms.uvTransform.value.copy(z.matrix),(m!==z||_!==z.version||S!==o.toneMapping)&&(p.material.needsUpdate=!0,m=z,_=z.version,S=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function y(N,b){N.getRGB(Ic,Ry(o)),s.buffers.color.setClear(Ic.r,Ic.g,Ic.b,b,h)}function U(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,b=1){d.set(N),v=b,y(d,v)},getClearAlpha:function(){return v},setClearAlpha:function(N){v=N,y(d,v)},render:E,addToRenderList:M,dispose:U}}function U2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=_(null);let u=l,h=!1;function d(w,I,Q,st,ft){let Y=!1;const W=m(st,Q,I);u!==W&&(u=W,p(u.object)),Y=S(w,st,Q,ft),Y&&T(w,st,Q,ft),ft!==null&&e.update(ft,o.ELEMENT_ARRAY_BUFFER),(Y||h)&&(h=!1,b(w,I,Q,st),ft!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ft).buffer))}function v(){return o.createVertexArray()}function p(w){return o.bindVertexArray(w)}function g(w){return o.deleteVertexArray(w)}function m(w,I,Q){const st=Q.wireframe===!0;let ft=s[w.id];ft===void 0&&(ft={},s[w.id]=ft);let Y=ft[I.id];Y===void 0&&(Y={},ft[I.id]=Y);let W=Y[st];return W===void 0&&(W=_(v()),Y[st]=W),W}function _(w){const I=[],Q=[],st=[];for(let ft=0;ft<i;ft++)I[ft]=0,Q[ft]=0,st[ft]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:Q,attributeDivisors:st,object:w,attributes:{},index:null}}function S(w,I,Q,st){const ft=u.attributes,Y=I.attributes;let W=0;const rt=Q.getAttributes();for(const Z in rt)if(rt[Z].location>=0){const St=ft[Z];let Nt=Y[Z];if(Nt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(Nt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(Nt=w.instanceColor)),St===void 0||St.attribute!==Nt||Nt&&St.data!==Nt.data)return!0;W++}return u.attributesNum!==W||u.index!==st}function T(w,I,Q,st){const ft={},Y=I.attributes;let W=0;const rt=Q.getAttributes();for(const Z in rt)if(rt[Z].location>=0){let St=Y[Z];St===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(St=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(St=w.instanceColor));const Nt={};Nt.attribute=St,St&&St.data&&(Nt.data=St.data),ft[Z]=Nt,W++}u.attributes=ft,u.attributesNum=W,u.index=st}function E(){const w=u.newAttributes;for(let I=0,Q=w.length;I<Q;I++)w[I]=0}function M(w){y(w,0)}function y(w,I){const Q=u.newAttributes,st=u.enabledAttributes,ft=u.attributeDivisors;Q[w]=1,st[w]===0&&(o.enableVertexAttribArray(w),st[w]=1),ft[w]!==I&&(o.vertexAttribDivisor(w,I),ft[w]=I)}function U(){const w=u.newAttributes,I=u.enabledAttributes;for(let Q=0,st=I.length;Q<st;Q++)I[Q]!==w[Q]&&(o.disableVertexAttribArray(Q),I[Q]=0)}function N(w,I,Q,st,ft,Y,W){W===!0?o.vertexAttribIPointer(w,I,Q,ft,Y):o.vertexAttribPointer(w,I,Q,st,ft,Y)}function b(w,I,Q,st){E();const ft=st.attributes,Y=Q.getAttributes(),W=I.defaultAttributeValues;for(const rt in Y){const Z=Y[rt];if(Z.location>=0){let _t=ft[rt];if(_t===void 0&&(rt==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),rt==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){const St=_t.normalized,Nt=_t.itemSize,ae=e.get(_t);if(ae===void 0)continue;const Se=ae.buffer,V=ae.type,dt=ae.bytesPerElement,nt=V===o.INT||V===o.UNSIGNED_INT||_t.gpuType===pm;if(_t.isInterleavedBufferAttribute){const ut=_t.data,Tt=ut.stride,zt=_t.offset;if(ut.isInstancedInterleavedBuffer){for(let Ct=0;Ct<Z.locationSize;Ct++)y(Z.location+Ct,ut.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Ct=0;Ct<Z.locationSize;Ct++)M(Z.location+Ct);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let Ct=0;Ct<Z.locationSize;Ct++)N(Z.location+Ct,Nt/Z.locationSize,V,St,Tt*dt,(zt+Nt/Z.locationSize*Ct)*dt,nt)}else{if(_t.isInstancedBufferAttribute){for(let ut=0;ut<Z.locationSize;ut++)y(Z.location+ut,_t.meshPerAttribute);w.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let ut=0;ut<Z.locationSize;ut++)M(Z.location+ut);o.bindBuffer(o.ARRAY_BUFFER,Se);for(let ut=0;ut<Z.locationSize;ut++)N(Z.location+ut,Nt/Z.locationSize,V,St,Nt*dt,Nt/Z.locationSize*ut*dt,nt)}}else if(W!==void 0){const St=W[rt];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Z.location,St);break;case 3:o.vertexAttrib3fv(Z.location,St);break;case 4:o.vertexAttrib4fv(Z.location,St);break;default:o.vertexAttrib1fv(Z.location,St)}}}}U()}function z(){F();for(const w in s){const I=s[w];for(const Q in I){const st=I[Q];for(const ft in st)g(st[ft].object),delete st[ft];delete I[Q]}delete s[w]}}function L(w){if(s[w.id]===void 0)return;const I=s[w.id];for(const Q in I){const st=I[Q];for(const ft in st)g(st[ft].object),delete st[ft];delete I[Q]}delete s[w.id]}function O(w){for(const I in s){const Q=s[I];if(Q[w.id]===void 0)continue;const st=Q[w.id];for(const ft in st)g(st[ft].object),delete st[ft];delete Q[w.id]}}function F(){C(),h=!0,u!==l&&(u=l,p(u.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:C,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfProgram:O,initAttributes:E,enableAttribute:M,disableUnusedAttributes:U}}function L2(o,e,i){let s;function l(p){s=p}function u(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function h(p,g,m){m!==0&&(o.drawArraysInstanced(s,p,g,m),i.update(g,s,m))}function d(p,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,m);let S=0;for(let T=0;T<m;T++)S+=g[T];i.update(S,s,1)}function v(p,g,m,_){if(m===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let T=0;T<p.length;T++)h(p[T],g[T],_[T]);else{S.multiDrawArraysInstancedWEBGL(s,p,0,g,0,_,0,m);let T=0;for(let E=0;E<m;E++)T+=g[E]*_[E];i.update(T,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=v}function O2(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(O){return!(O!==zi&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(O){const F=O===Wl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==ha&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Va&&!F)}function v(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const g=v(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const m=i.logarithmicDepthBuffer===!0,_=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),b=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=T>0,L=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:v,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:S,maxVertexTextures:T,maxTextureSize:E,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:b,vertexTextures:z,maxSamples:L}}function z2(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new Ba,d=new ve,v={value:null,needsUpdate:!1};this.uniform=v,this.numPlanes=0,this.numIntersection=0,this.init=function(m,_){const S=m.length!==0||_||s!==0||l;return l=_,s=m.length,S},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(m,_){i=g(m,_,0)},this.setState=function(m,_,S){const T=m.clippingPlanes,E=m.clipIntersection,M=m.clipShadows,y=o.get(m);if(!l||T===null||T.length===0||u&&!M)u?g(null):p();else{const U=u?0:s,N=U*4;let b=y.clippingState||null;v.value=b,b=g(T,_,N,S);for(let z=0;z!==N;++z)b[z]=i[z];y.clippingState=b,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=U}};function p(){v.value!==i&&(v.value=i,v.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(m,_,S,T){const E=m!==null?m.length:0;let M=null;if(E!==0){if(M=v.value,T!==!0||M===null){const y=S+E*4,U=_.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<y)&&(M=new Float32Array(y));for(let N=0,b=S;N!==E;++N,b+=4)h.copy(m[N]).applyMatrix4(U,d),h.normal.toArray(M,b),M[b+3]=h.constant}v.value=M,v.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,M}}function P2(o){let e=new WeakMap;function i(h,d){return d===wp?h.mapping=Ao:d===Rp&&(h.mapping=wo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===wp||d===Rp)if(e.has(h)){const v=e.get(h).texture;return i(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const p=new IT(v.height);return p.fromEquirectangularTexture(o,h),e.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const yo=4,wx=[.125,.215,.35,.446,.526,.582],cr=20,fp=new qT,Rx=new he;let hp=null,dp=0,pp=0,mp=!1;const lr=(1+Math.sqrt(5))/2,mo=1/lr,Cx=[new at(-lr,mo,0),new at(lr,mo,0),new at(-mo,0,lr),new at(mo,0,lr),new at(0,lr,-mo),new at(0,lr,mo),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],I2=new at;class Dx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100,u={}){const{size:h=256,position:d=I2}=u;hp=this._renderer.getRenderTarget(),dp=this._renderer.getActiveCubeFace(),pp=this._renderer.getActiveMipmapLevel(),mp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const v=this._allocateTargets();return v.depthBuffer=!0,this._sceneToCubeUV(e,s,l,v,d),i>0&&this._blur(v,0,0,i),this._applyPMREM(v),this._cleanup(v),v}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ux(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hp,dp,pp),this._renderer.xr.enabled=mp,e.scissorTest=!1,Bc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===Ao||e.mapping===wo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hp=this._renderer.getRenderTarget(),dp=this._renderer.getActiveCubeFace(),pp=this._renderer.getActiveMipmapLevel(),mp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:Wl,format:zi,colorSpace:Ro,depthBuffer:!1},l=Nx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nx(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B2(u)),this._blurMaterial=F2(u,e,i)}return l}_compileMaterial(e){const i=new fn(this._lodPlanes[0],e);this._renderer.compile(i,fp)}_sceneToCubeUV(e,i,s,l,u){const v=new xi(90,1,i,s),p=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],m=this._renderer,_=m.autoClear,S=m.toneMapping;m.getClearColor(Rx),m.toneMapping=Ga,m.autoClear=!1,m.state.buffers.depth.getReversed()&&(m.setRenderTarget(l),m.clearDepth(),m.setRenderTarget(null));const E=new by({name:"PMREM.Background",side:oi,depthWrite:!1,depthTest:!1}),M=new fn(new ws,E);let y=!1;const U=e.background;U?U.isColor&&(E.color.copy(U),e.background=null,y=!0):(E.color.copy(Rx),y=!0);for(let N=0;N<6;N++){const b=N%3;b===0?(v.up.set(0,p[N],0),v.position.set(u.x,u.y,u.z),v.lookAt(u.x+g[N],u.y,u.z)):b===1?(v.up.set(0,0,p[N]),v.position.set(u.x,u.y,u.z),v.lookAt(u.x,u.y+g[N],u.z)):(v.up.set(0,p[N],0),v.position.set(u.x,u.y,u.z),v.lookAt(u.x,u.y,u.z+g[N]));const z=this._cubeSize;Bc(l,b*z,N>2?z:0,z,z),m.setRenderTarget(l),y&&m.render(M,v),m.render(e,v)}M.geometry.dispose(),M.material.dispose(),m.toneMapping=S,m.autoClear=_,e.background=U}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===Ao||e.mapping===wo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ux());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new fn(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const v=this._cubeSize;Bc(i,0,0,3*v,2*v),s.setRenderTarget(i),s.render(h,fp)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=Cx[(l-u-1)%Cx.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const v=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,m=new fn(this._lodPlanes[l],p),_=p.uniforms,S=this._sizeLods[s]-1,T=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*cr-1),E=u/T,M=isFinite(u)?1+Math.floor(g*E):cr;M>cr&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${cr}`);const y=[];let U=0;for(let O=0;O<cr;++O){const F=O/E,C=Math.exp(-F*F/2);y.push(C),O===0?U+=C:O<M&&(U+=2*C)}for(let O=0;O<y.length;O++)y[O]=y[O]/U;_.envMap.value=e.texture,_.samples.value=M,_.weights.value=y,_.latitudinal.value=h==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:N}=this;_.dTheta.value=T,_.mipInt.value=N-s;const b=this._sizeLods[l],z=3*b*(l>N-yo?l-N+yo:0),L=4*(this._cubeSize-b);Bc(i,z,L,3*b,2*b),v.setRenderTarget(i),v.render(m,fp)}}function B2(o){const e=[],i=[],s=[];let l=o;const u=o-yo+1+wx.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let v=1/d;h>o-yo?v=wx[h-o+yo-1]:h===0&&(v=0),s.push(v);const p=1/(d-2),g=-p,m=1+p,_=[g,g,m,g,m,m,g,g,m,m,g,m],S=6,T=6,E=3,M=2,y=1,U=new Float32Array(E*T*S),N=new Float32Array(M*T*S),b=new Float32Array(y*T*S);for(let L=0;L<S;L++){const O=L%3*2/3-1,F=L>2?0:-1,C=[O,F,0,O+2/3,F,0,O+2/3,F+1,0,O,F,0,O+2/3,F+1,0,O,F+1,0];U.set(C,E*T*L),N.set(_,M*T*L);const w=[L,L,L,L,L,L];b.set(w,y*T*L)}const z=new da;z.setAttribute("position",new ti(U,E)),z.setAttribute("uv",new ti(N,M)),z.setAttribute("faceIndex",new ti(b,y)),e.push(z),l>yo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function Nx(o,e,i){const s=new mr(o,e,i);return s.texture.mapping=af,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Bc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function F2(o,e,i){const s=new Float32Array(cr),l=new at(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Am(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Ux(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Am(),fragmentShader:`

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
		`,blending:As,depthTest:!1,depthWrite:!1})}function Lx(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Am(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function Am(){return`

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
	`}function H2(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const v=d.mapping,p=v===wp||v===Rp,g=v===Ao||v===wo;if(p||g){let m=e.get(d);const _=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Dx(o)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const S=d.image;return p&&S&&S.height>0||g&&S&&l(S)?(i===null&&(i=new Dx(o)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function l(d){let v=0;const p=6;for(let g=0;g<p;g++)d[g]!==void 0&&v++;return v===p}function u(d){const v=d.target;v.removeEventListener("dispose",u);const p=e.get(v);p!==void 0&&(e.delete(v),p.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function V2(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ql("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function G2(o,e,i,s){const l={},u=new WeakMap;function h(m){const _=m.target;_.index!==null&&e.remove(_.index);for(const T in _.attributes)e.remove(_.attributes[T]);_.removeEventListener("dispose",h),delete l[_.id];const S=u.get(_);S&&(e.remove(S),u.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function d(m,_){return l[_.id]===!0||(_.addEventListener("dispose",h),l[_.id]=!0,i.memory.geometries++),_}function v(m){const _=m.attributes;for(const S in _)e.update(_[S],o.ARRAY_BUFFER)}function p(m){const _=[],S=m.index,T=m.attributes.position;let E=0;if(S!==null){const U=S.array;E=S.version;for(let N=0,b=U.length;N<b;N+=3){const z=U[N+0],L=U[N+1],O=U[N+2];_.push(z,L,L,O,O,z)}}else if(T!==void 0){const U=T.array;E=T.version;for(let N=0,b=U.length/3-1;N<b;N+=3){const z=N+0,L=N+1,O=N+2;_.push(z,L,L,O,O,z)}}else return;const M=new(My(_)?wy:Ay)(_,1);M.version=E;const y=u.get(m);y&&e.remove(y),u.set(m,M)}function g(m){const _=u.get(m);if(_){const S=m.index;S!==null&&_.version<S.version&&p(m)}else p(m);return u.get(m)}return{get:d,update:v,getWireframeAttribute:g}}function X2(o,e,i){let s;function l(_){s=_}let u,h;function d(_){u=_.type,h=_.bytesPerElement}function v(_,S){o.drawElements(s,S,u,_*h),i.update(S,s,1)}function p(_,S,T){T!==0&&(o.drawElementsInstanced(s,S,u,_*h,T),i.update(S,s,T))}function g(_,S,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,_,0,T);let M=0;for(let y=0;y<T;y++)M+=S[y];i.update(M,s,1)}function m(_,S,T,E){if(T===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<_.length;y++)p(_[y]/h,S[y],E[y]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,u,_,0,E,0,T);let y=0;for(let U=0;U<T;U++)y+=S[U]*E[U];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=v,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=m}function k2(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function q2(o,e,i){const s=new WeakMap,l=new Qe;function u(h,d,v){const p=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=g!==void 0?g.length:0;let _=s.get(d);if(_===void 0||_.count!==m){let w=function(){F.dispose(),s.delete(d),d.removeEventListener("dispose",w)};var S=w;_!==void 0&&_.texture.dispose();const T=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let b=0;T===!0&&(b=1),E===!0&&(b=2),M===!0&&(b=3);let z=d.attributes.position.count*b,L=1;z>e.maxTextureSize&&(L=Math.ceil(z/e.maxTextureSize),z=e.maxTextureSize);const O=new Float32Array(z*L*4*m),F=new Mm(O,z,L,m);F.type=Va,F.needsUpdate=!0;const C=b*4;for(let I=0;I<m;I++){const Q=y[I],st=U[I],ft=N[I],Y=z*L*4*I;for(let W=0;W<Q.count;W++){const rt=W*C;T===!0&&(l.fromBufferAttribute(Q,W),O[Y+rt+0]=l.x,O[Y+rt+1]=l.y,O[Y+rt+2]=l.z,O[Y+rt+3]=0),E===!0&&(l.fromBufferAttribute(st,W),O[Y+rt+4]=l.x,O[Y+rt+5]=l.y,O[Y+rt+6]=l.z,O[Y+rt+7]=0),M===!0&&(l.fromBufferAttribute(ft,W),O[Y+rt+8]=l.x,O[Y+rt+9]=l.y,O[Y+rt+10]=l.z,O[Y+rt+11]=ft.itemSize===4?l.w:1)}}_={count:m,texture:F,size:new _e(z,L)},s.set(d,_),d.addEventListener("dispose",w)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)v.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let M=0;M<p.length;M++)T+=p[M];const E=d.morphTargetsRelative?1:1-T;v.getUniforms().setValue(o,"morphTargetBaseInfluence",E),v.getUniforms().setValue(o,"morphTargetInfluences",p)}v.getUniforms().setValue(o,"morphTargetsTexture",_.texture,i),v.getUniforms().setValue(o,"morphTargetsTextureSize",_.size)}return{update:u}}function W2(o,e,i,s){let l=new WeakMap;function u(v){const p=s.render.frame,g=v.geometry,m=e.get(v,g);if(l.get(m)!==p&&(e.update(m),l.set(m,p)),v.isInstancedMesh&&(v.hasEventListener("dispose",d)===!1&&v.addEventListener("dispose",d),l.get(v)!==p&&(i.update(v.instanceMatrix,o.ARRAY_BUFFER),v.instanceColor!==null&&i.update(v.instanceColor,o.ARRAY_BUFFER),l.set(v,p))),v.isSkinnedMesh){const _=v.skeleton;l.get(_)!==p&&(_.update(),l.set(_,p))}return m}function h(){l=new WeakMap}function d(v){const p=v.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:u,dispose:h}}const Py=new Fn,Ox=new Ly(1,1),Iy=new Mm,By=new yT,Fy=new Dy,zx=[],Px=[],Ix=new Float32Array(16),Bx=new Float32Array(9),Fx=new Float32Array(4);function Uo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=zx[l];if(u===void 0&&(u=new Float32Array(l),zx[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function bn(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function An(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function rf(o,e){let i=Px[e];i===void 0&&(i=new Int32Array(e),Px[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function Y2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function j2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2fv(this.addr,e),An(i,e)}}function Z2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(bn(i,e))return;o.uniform3fv(this.addr,e),An(i,e)}}function K2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4fv(this.addr,e),An(i,e)}}function Q2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(bn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),An(i,e)}else{if(bn(i,s))return;Fx.set(s),o.uniformMatrix2fv(this.addr,!1,Fx),An(i,s)}}function J2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(bn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),An(i,e)}else{if(bn(i,s))return;Bx.set(s),o.uniformMatrix3fv(this.addr,!1,Bx),An(i,s)}}function $2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(bn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),An(i,e)}else{if(bn(i,s))return;Ix.set(s),o.uniformMatrix4fv(this.addr,!1,Ix),An(i,s)}}function tw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function ew(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2iv(this.addr,e),An(i,e)}}function nw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3iv(this.addr,e),An(i,e)}}function iw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4iv(this.addr,e),An(i,e)}}function aw(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function sw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(bn(i,e))return;o.uniform2uiv(this.addr,e),An(i,e)}}function rw(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(bn(i,e))return;o.uniform3uiv(this.addr,e),An(i,e)}}function ow(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(bn(i,e))return;o.uniform4uiv(this.addr,e),An(i,e)}}function lw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(Ox.compareFunction=Sy,u=Ox):u=Py,i.setTexture2D(e||u,l)}function uw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||By,l)}function cw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Fy,l)}function fw(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||Iy,l)}function hw(o){switch(o){case 5126:return Y2;case 35664:return j2;case 35665:return Z2;case 35666:return K2;case 35674:return Q2;case 35675:return J2;case 35676:return $2;case 5124:case 35670:return tw;case 35667:case 35671:return ew;case 35668:case 35672:return nw;case 35669:case 35673:return iw;case 5125:return aw;case 36294:return sw;case 36295:return rw;case 36296:return ow;case 35678:case 36198:case 36298:case 36306:case 35682:return lw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return cw;case 36289:case 36303:case 36311:case 36292:return fw}}function dw(o,e){o.uniform1fv(this.addr,e)}function pw(o,e){const i=Uo(e,this.size,2);o.uniform2fv(this.addr,i)}function mw(o,e){const i=Uo(e,this.size,3);o.uniform3fv(this.addr,i)}function vw(o,e){const i=Uo(e,this.size,4);o.uniform4fv(this.addr,i)}function gw(o,e){const i=Uo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function _w(o,e){const i=Uo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function xw(o,e){const i=Uo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function yw(o,e){o.uniform1iv(this.addr,e)}function Sw(o,e){o.uniform2iv(this.addr,e)}function Mw(o,e){o.uniform3iv(this.addr,e)}function Ew(o,e){o.uniform4iv(this.addr,e)}function Tw(o,e){o.uniform1uiv(this.addr,e)}function bw(o,e){o.uniform2uiv(this.addr,e)}function Aw(o,e){o.uniform3uiv(this.addr,e)}function ww(o,e){o.uniform4uiv(this.addr,e)}function Rw(o,e,i){const s=this.cache,l=e.length,u=rf(i,l);bn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Py,u[h])}function Cw(o,e,i){const s=this.cache,l=e.length,u=rf(i,l);bn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||By,u[h])}function Dw(o,e,i){const s=this.cache,l=e.length,u=rf(i,l);bn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Fy,u[h])}function Nw(o,e,i){const s=this.cache,l=e.length,u=rf(i,l);bn(s,u)||(o.uniform1iv(this.addr,u),An(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||Iy,u[h])}function Uw(o){switch(o){case 5126:return dw;case 35664:return pw;case 35665:return mw;case 35666:return vw;case 35674:return gw;case 35675:return _w;case 35676:return xw;case 5124:case 35670:return yw;case 35667:case 35671:return Sw;case 35668:case 35672:return Mw;case 35669:case 35673:return Ew;case 5125:return Tw;case 36294:return bw;case 36295:return Aw;case 36296:return ww;case 35678:case 36198:case 36298:case 36306:case 35682:return Rw;case 35679:case 36299:case 36307:return Cw;case 35680:case 36300:case 36308:case 36293:return Dw;case 36289:case 36303:case 36311:case 36292:return Nw}}class Lw{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=hw(i.type)}}class Ow{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Uw(i.type)}}class zw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const vp=/(\w+)(\])?(\[|\.)?/g;function Hx(o,e){o.seq.push(e),o.map[e.id]=e}function Pw(o,e,i){const s=o.name,l=s.length;for(vp.lastIndex=0;;){const u=vp.exec(s),h=vp.lastIndex;let d=u[1];const v=u[2]==="]",p=u[3];if(v&&(d=d|0),p===void 0||p==="["&&h+2===l){Hx(i,p===void 0?new Lw(d,o,e):new Ow(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new zw(d),Hx(i,m)),i=m}}}class Wc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);Pw(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],v=s[d.id];v.needsUpdate!==!1&&d.setValue(e,v.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Vx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const Iw=37297;let Bw=0;function Fw(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Gx=new ve;function Hw(o){Oe._getMatrix(Gx,Oe.workingColorSpace,o);const e=`mat3( ${Gx.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Kc:return[e,"LinearTransferOETF"];case Ye:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Xx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),u=(o.getShaderInfoLog(e)||"").trim();if(s&&u==="")return"";const h=/ERROR: 0:(\d+)/.exec(u);if(h){const d=parseInt(h[1]);return i.toUpperCase()+`

`+u+`

`+Fw(o.getShaderSource(e),d)}else return u}function Vw(o,e){const i=Hw(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Gw(o,e){let i;switch(e){case NE:i="Linear";break;case UE:i="Reinhard";break;case LE:i="Cineon";break;case OE:i="ACESFilmic";break;case PE:i="AgX";break;case IE:i="Neutral";break;case zE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Fc=new at;function Xw(){Oe.getLuminanceCoefficients(Fc);const o=Fc.x.toFixed(4),e=Fc.y.toFixed(4),i=Fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ll).join(`
`)}function qw(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function Ww(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Ll(o){return o!==""}function kx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Yw=/^[ \t]*#include +<([\w\d./]+)>/gm;function rm(o){return o.replace(Yw,Zw)}const jw=new Map;function Zw(o,e){let i=ge[e];if(i===void 0){const s=jw.get(e);if(s!==void 0)i=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return rm(i)}const Kw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wx(o){return o.replace(Kw,Qw)}function Qw(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Yx(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function Jw(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===ly?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===hE?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Pa&&(e="SHADOWMAP_TYPE_VSM"),e}function $w(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case Ao:case wo:e="ENVMAP_TYPE_CUBE";break;case af:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case wo:e="ENVMAP_MODE_REFRACTION";break}return e}function eR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case fy:e="ENVMAP_BLENDING_MULTIPLY";break;case CE:e="ENVMAP_BLENDING_MIX";break;case DE:e="ENVMAP_BLENDING_ADD";break}return e}function nR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function iR(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const v=Jw(i),p=$w(i),g=tR(i),m=eR(i),_=nR(i),S=kw(i),T=qw(u),E=l.createProgram();let M,y,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ll).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Ll).join(`
`),y.length>0&&(y+=`
`)):(M=[Yx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+v:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ll).join(`
`),y=[Yx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+g:"",i.envMap?"#define "+m:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+v:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ga?"#define TONE_MAPPING":"",i.toneMapping!==Ga?ge.tonemapping_pars_fragment:"",i.toneMapping!==Ga?Gw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,Vw("linearToOutputTexel",i.outputColorSpace),Xw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ll).join(`
`)),h=rm(h),h=kx(h,i),h=qx(h,i),d=rm(d),d=kx(d,i),d=qx(d,i),h=Wx(h),d=Wx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===sx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===sx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const N=U+M+h,b=U+y+d,z=Vx(l,l.VERTEX_SHADER,N),L=Vx(l,l.FRAGMENT_SHADER,b);l.attachShader(E,z),l.attachShader(E,L),i.index0AttributeName!==void 0?l.bindAttribLocation(E,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(E,0,"position"),l.linkProgram(E);function O(I){if(o.debug.checkShaderErrors){const Q=l.getProgramInfoLog(E)||"",st=l.getShaderInfoLog(z)||"",ft=l.getShaderInfoLog(L)||"",Y=Q.trim(),W=st.trim(),rt=ft.trim();let Z=!0,_t=!0;if(l.getProgramParameter(E,l.LINK_STATUS)===!1)if(Z=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,E,z,L);else{const St=Xx(l,z,"vertex"),Nt=Xx(l,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(E,l.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Y+`
`+St+`
`+Nt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(W===""||rt==="")&&(_t=!1);_t&&(I.diagnostics={runnable:Z,programLog:Y,vertexShader:{log:W,prefix:M},fragmentShader:{log:rt,prefix:y}})}l.deleteShader(z),l.deleteShader(L),F=new Wc(l,E),C=Ww(l,E)}let F;this.getUniforms=function(){return F===void 0&&O(this),F};let C;this.getAttributes=function(){return C===void 0&&O(this),C};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=l.getProgramParameter(E,Iw)),w},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(E),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Bw++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=z,this.fragmentShader=L,this}let aR=0;class sR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new rR(e),i.set(e,s)),s}}class rR{constructor(e){this.id=aR++,this.code=e,this.usedTimes=0}}function oR(o,e,i,s,l,u,h){const d=new Tm,v=new sR,p=new Set,g=[],m=l.logarithmicDepthBuffer,_=l.vertexTextures;let S=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(C){return p.add(C),C===0?"uv":`uv${C}`}function M(C,w,I,Q,st){const ft=Q.fog,Y=st.geometry,W=C.isMeshStandardMaterial?Q.environment:null,rt=(C.isMeshStandardMaterial?i:e).get(C.envMap||W),Z=rt&&rt.mapping===af?rt.image.height:null,_t=T[C.type];C.precision!==null&&(S=l.getMaxPrecision(C.precision),S!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",S,"instead."));const St=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Nt=St!==void 0?St.length:0;let ae=0;Y.morphAttributes.position!==void 0&&(ae=1),Y.morphAttributes.normal!==void 0&&(ae=2),Y.morphAttributes.color!==void 0&&(ae=3);let Se,V,dt,nt;if(_t){const be=oa[_t];Se=be.vertexShader,V=be.fragmentShader}else Se=C.vertexShader,V=C.fragmentShader,v.update(C),dt=v.getVertexShaderID(C),nt=v.getFragmentShaderID(C);const ut=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),zt=st.isInstancedMesh===!0,Ct=st.isBatchedMesh===!0,bt=!!C.map,jt=!!C.matcap,H=!!rt,ke=!!C.aoMap,le=!!C.lightMap,$t=!!C.bumpMap,Pt=!!C.normalMap,re=!!C.displacementMap,Gt=!!C.emissiveMap,ue=!!C.metalnessMap,Ze=!!C.roughnessMap,Je=C.anisotropy>0,P=C.clearcoat>0,R=C.dispersion>0,ot=C.iridescence>0,vt=C.sheen>0,Mt=C.transmission>0,pt=Je&&!!C.anisotropyMap,qt=P&&!!C.clearcoatMap,Dt=P&&!!C.clearcoatNormalMap,Kt=P&&!!C.clearcoatRoughnessMap,Jt=ot&&!!C.iridescenceMap,wt=ot&&!!C.iridescenceThicknessMap,It=vt&&!!C.sheenColorMap,se=vt&&!!C.sheenRoughnessMap,Qt=!!C.specularMap,Bt=!!C.specularColorMap,de=!!C.specularIntensityMap,k=Mt&&!!C.transmissionMap,Rt=Mt&&!!C.thicknessMap,Lt=!!C.gradientMap,kt=!!C.alphaMap,Et=C.alphaTest>0,yt=!!C.alphaHash,Zt=!!C.extensions;let fe=Ga;C.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(fe=o.toneMapping);const qe={shaderID:_t,shaderType:C.type,shaderName:C.name,vertexShader:Se,fragmentShader:V,defines:C.defines,customVertexShaderID:dt,customFragmentShaderID:nt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:S,batching:Ct,batchingColor:Ct&&st._colorsTexture!==null,instancing:zt,instancingColor:zt&&st.instanceColor!==null,instancingMorph:zt&&st.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:ut===null?o.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ro,alphaToCoverage:!!C.alphaToCoverage,map:bt,matcap:jt,envMap:H,envMapMode:H&&rt.mapping,envMapCubeUVHeight:Z,aoMap:ke,lightMap:le,bumpMap:$t,normalMap:Pt,displacementMap:_&&re,emissiveMap:Gt,normalMapObjectSpace:Pt&&C.normalMapType===GE,normalMapTangentSpace:Pt&&C.normalMapType===VE,metalnessMap:ue,roughnessMap:Ze,anisotropy:Je,anisotropyMap:pt,clearcoat:P,clearcoatMap:qt,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Kt,dispersion:R,iridescence:ot,iridescenceMap:Jt,iridescenceThicknessMap:wt,sheen:vt,sheenColorMap:It,sheenRoughnessMap:se,specularMap:Qt,specularColorMap:Bt,specularIntensityMap:de,transmission:Mt,transmissionMap:k,thicknessMap:Rt,gradientMap:Lt,opaque:C.transparent===!1&&C.blending===Eo&&C.alphaToCoverage===!1,alphaMap:kt,alphaTest:Et,alphaHash:yt,combine:C.combine,mapUv:bt&&E(C.map.channel),aoMapUv:ke&&E(C.aoMap.channel),lightMapUv:le&&E(C.lightMap.channel),bumpMapUv:$t&&E(C.bumpMap.channel),normalMapUv:Pt&&E(C.normalMap.channel),displacementMapUv:re&&E(C.displacementMap.channel),emissiveMapUv:Gt&&E(C.emissiveMap.channel),metalnessMapUv:ue&&E(C.metalnessMap.channel),roughnessMapUv:Ze&&E(C.roughnessMap.channel),anisotropyMapUv:pt&&E(C.anisotropyMap.channel),clearcoatMapUv:qt&&E(C.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&E(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Kt&&E(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&E(C.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&E(C.iridescenceThicknessMap.channel),sheenColorMapUv:It&&E(C.sheenColorMap.channel),sheenRoughnessMapUv:se&&E(C.sheenRoughnessMap.channel),specularMapUv:Qt&&E(C.specularMap.channel),specularColorMapUv:Bt&&E(C.specularColorMap.channel),specularIntensityMapUv:de&&E(C.specularIntensityMap.channel),transmissionMapUv:k&&E(C.transmissionMap.channel),thicknessMapUv:Rt&&E(C.thicknessMap.channel),alphaMapUv:kt&&E(C.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Pt||Je),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!Y.attributes.uv&&(bt||kt),fog:!!ft,useFog:C.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:C.flatShading===!0&&C.wireframe===!1,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Tt,skinning:st.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Nt,morphTextureStride:ae,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:fe,decodeVideoTexture:bt&&C.map.isVideoTexture===!0&&Oe.getTransfer(C.map.colorSpace)===Ye,decodeVideoTextureEmissive:Gt&&C.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(C.emissiveMap.colorSpace)===Ye,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===yi,flipSided:C.side===oi,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:Zt&&C.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&C.extensions.multiDraw===!0||Ct)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return qe.vertexUv1s=p.has(1),qe.vertexUv2s=p.has(2),qe.vertexUv3s=p.has(3),p.clear(),qe}function y(C){const w=[];if(C.shaderID?w.push(C.shaderID):(w.push(C.customVertexShaderID),w.push(C.customFragmentShaderID)),C.defines!==void 0)for(const I in C.defines)w.push(I),w.push(C.defines[I]);return C.isRawShaderMaterial===!1&&(U(w,C),N(w,C),w.push(o.outputColorSpace)),w.push(C.customProgramCacheKey),w.join()}function U(C,w){C.push(w.precision),C.push(w.outputColorSpace),C.push(w.envMapMode),C.push(w.envMapCubeUVHeight),C.push(w.mapUv),C.push(w.alphaMapUv),C.push(w.lightMapUv),C.push(w.aoMapUv),C.push(w.bumpMapUv),C.push(w.normalMapUv),C.push(w.displacementMapUv),C.push(w.emissiveMapUv),C.push(w.metalnessMapUv),C.push(w.roughnessMapUv),C.push(w.anisotropyMapUv),C.push(w.clearcoatMapUv),C.push(w.clearcoatNormalMapUv),C.push(w.clearcoatRoughnessMapUv),C.push(w.iridescenceMapUv),C.push(w.iridescenceThicknessMapUv),C.push(w.sheenColorMapUv),C.push(w.sheenRoughnessMapUv),C.push(w.specularMapUv),C.push(w.specularColorMapUv),C.push(w.specularIntensityMapUv),C.push(w.transmissionMapUv),C.push(w.thicknessMapUv),C.push(w.combine),C.push(w.fogExp2),C.push(w.sizeAttenuation),C.push(w.morphTargetsCount),C.push(w.morphAttributeCount),C.push(w.numDirLights),C.push(w.numPointLights),C.push(w.numSpotLights),C.push(w.numSpotLightMaps),C.push(w.numHemiLights),C.push(w.numRectAreaLights),C.push(w.numDirLightShadows),C.push(w.numPointLightShadows),C.push(w.numSpotLightShadows),C.push(w.numSpotLightShadowsWithMaps),C.push(w.numLightProbes),C.push(w.shadowMapType),C.push(w.toneMapping),C.push(w.numClippingPlanes),C.push(w.numClipIntersection),C.push(w.depthPacking)}function N(C,w){d.disableAll(),w.supportsVertexTextures&&d.enable(0),w.instancing&&d.enable(1),w.instancingColor&&d.enable(2),w.instancingMorph&&d.enable(3),w.matcap&&d.enable(4),w.envMap&&d.enable(5),w.normalMapObjectSpace&&d.enable(6),w.normalMapTangentSpace&&d.enable(7),w.clearcoat&&d.enable(8),w.iridescence&&d.enable(9),w.alphaTest&&d.enable(10),w.vertexColors&&d.enable(11),w.vertexAlphas&&d.enable(12),w.vertexUv1s&&d.enable(13),w.vertexUv2s&&d.enable(14),w.vertexUv3s&&d.enable(15),w.vertexTangents&&d.enable(16),w.anisotropy&&d.enable(17),w.alphaHash&&d.enable(18),w.batching&&d.enable(19),w.dispersion&&d.enable(20),w.batchingColor&&d.enable(21),w.gradientMap&&d.enable(22),C.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),C.push(d.mask)}function b(C){const w=T[C.type];let I;if(w){const Q=oa[w];I=LT.clone(Q.uniforms)}else I=C.uniforms;return I}function z(C,w){let I;for(let Q=0,st=g.length;Q<st;Q++){const ft=g[Q];if(ft.cacheKey===w){I=ft,++I.usedTimes;break}}return I===void 0&&(I=new iR(o,w,C,u),g.push(I)),I}function L(C){if(--C.usedTimes===0){const w=g.indexOf(C);g[w]=g[g.length-1],g.pop(),C.destroy()}}function O(C){v.remove(C)}function F(){v.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:b,acquireProgram:z,releaseProgram:L,releaseShaderCache:O,programs:g,dispose:F}}function lR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,v){o.get(h)[d]=v}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function uR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function jx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Zx(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(m,_,S,T,E,M){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:_,material:S,groupOrder:T,renderOrder:m.renderOrder,z:E,group:M},o[e]=y):(y.id=m.id,y.object=m,y.geometry=_,y.material=S,y.groupOrder=T,y.renderOrder=m.renderOrder,y.z=E,y.group=M),e++,y}function d(m,_,S,T,E,M){const y=h(m,_,S,T,E,M);S.transmission>0?s.push(y):S.transparent===!0?l.push(y):i.push(y)}function v(m,_,S,T,E,M){const y=h(m,_,S,T,E,M);S.transmission>0?s.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function p(m,_){i.length>1&&i.sort(m||uR),s.length>1&&s.sort(_||jx),l.length>1&&l.sort(_||jx)}function g(){for(let m=e,_=o.length;m<_;m++){const S=o[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:v,finish:g,sort:p}}function cR(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new Zx,o.set(s,[h])):l>=u.length?(h=new Zx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function fR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new at,color:new he};break;case"SpotLight":i={position:new at,direction:new at,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new at,color:new he,distance:0,decay:0};break;case"HemisphereLight":i={direction:new at,skyColor:new he,groundColor:new he};break;case"RectAreaLight":i={color:new he,position:new at,halfWidth:new at,halfHeight:new at};break}return o[e.id]=i,i}}}function hR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let dR=0;function pR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function mR(o){const e=new fR,i=hR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new at);const l=new at,u=new yn,h=new yn;function d(p){let g=0,m=0,_=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let S=0,T=0,E=0,M=0,y=0,U=0,N=0,b=0,z=0,L=0,O=0;p.sort(pR);for(let C=0,w=p.length;C<w;C++){const I=p[C],Q=I.color,st=I.intensity,ft=I.distance,Y=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)g+=Q.r*st,m+=Q.g*st,_+=Q.b*st;else if(I.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(I.sh.coefficients[W],st);O++}else if(I.isDirectionalLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const rt=I.shadow,Z=i.get(I);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,s.directionalShadow[S]=Z,s.directionalShadowMap[S]=Y,s.directionalShadowMatrix[S]=I.shadow.matrix,U++}s.directional[S]=W,S++}else if(I.isSpotLight){const W=e.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(Q).multiplyScalar(st),W.distance=ft,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,s.spot[E]=W;const rt=I.shadow;if(I.map&&(s.spotLightMap[z]=I.map,z++,rt.updateMatrices(I),I.castShadow&&L++),s.spotLightMatrix[E]=rt.matrix,I.castShadow){const Z=i.get(I);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,s.spotShadow[E]=Z,s.spotShadowMap[E]=Y,b++}E++}else if(I.isRectAreaLight){const W=e.get(I);W.color.copy(Q).multiplyScalar(st),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),s.rectArea[M]=W,M++}else if(I.isPointLight){const W=e.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){const rt=I.shadow,Z=i.get(I);Z.shadowIntensity=rt.intensity,Z.shadowBias=rt.bias,Z.shadowNormalBias=rt.normalBias,Z.shadowRadius=rt.radius,Z.shadowMapSize=rt.mapSize,Z.shadowCameraNear=rt.camera.near,Z.shadowCameraFar=rt.camera.far,s.pointShadow[T]=Z,s.pointShadowMap[T]=Y,s.pointShadowMatrix[T]=I.shadow.matrix,N++}s.point[T]=W,T++}else if(I.isHemisphereLight){const W=e.get(I);W.skyColor.copy(I.color).multiplyScalar(st),W.groundColor.copy(I.groundColor).multiplyScalar(st),s.hemi[y]=W,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ht.LTC_FLOAT_1,s.rectAreaLTC2=Ht.LTC_FLOAT_2):(s.rectAreaLTC1=Ht.LTC_HALF_1,s.rectAreaLTC2=Ht.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=m,s.ambient[2]=_;const F=s.hash;(F.directionalLength!==S||F.pointLength!==T||F.spotLength!==E||F.rectAreaLength!==M||F.hemiLength!==y||F.numDirectionalShadows!==U||F.numPointShadows!==N||F.numSpotShadows!==b||F.numSpotMaps!==z||F.numLightProbes!==O)&&(s.directional.length=S,s.spot.length=E,s.rectArea.length=M,s.point.length=T,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=N,s.pointShadowMap.length=N,s.spotShadow.length=b,s.spotShadowMap.length=b,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=N,s.spotLightMatrix.length=b+z-L,s.spotLightMap.length=z,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=O,F.directionalLength=S,F.pointLength=T,F.spotLength=E,F.rectAreaLength=M,F.hemiLength=y,F.numDirectionalShadows=U,F.numPointShadows=N,F.numSpotShadows=b,F.numSpotMaps=z,F.numLightProbes=O,s.version=dR++)}function v(p,g){let m=0,_=0,S=0,T=0,E=0;const M=g.matrixWorldInverse;for(let y=0,U=p.length;y<U;y++){const N=p[y];if(N.isDirectionalLight){const b=s.directional[m];b.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),m++}else if(N.isSpotLight){const b=s.spot[S];b.position.setFromMatrixPosition(N.matrixWorld),b.position.applyMatrix4(M),b.direction.setFromMatrixPosition(N.matrixWorld),l.setFromMatrixPosition(N.target.matrixWorld),b.direction.sub(l),b.direction.transformDirection(M),S++}else if(N.isRectAreaLight){const b=s.rectArea[T];b.position.setFromMatrixPosition(N.matrixWorld),b.position.applyMatrix4(M),h.identity(),u.copy(N.matrixWorld),u.premultiply(M),h.extractRotation(u),b.halfWidth.set(N.width*.5,0,0),b.halfHeight.set(0,N.height*.5,0),b.halfWidth.applyMatrix4(h),b.halfHeight.applyMatrix4(h),T++}else if(N.isPointLight){const b=s.point[_];b.position.setFromMatrixPosition(N.matrixWorld),b.position.applyMatrix4(M),_++}else if(N.isHemisphereLight){const b=s.hemi[E];b.direction.setFromMatrixPosition(N.matrixWorld),b.direction.transformDirection(M),E++}}}return{setup:d,setupView:v,state:s}}function Kx(o){const e=new mR(o),i=[],s=[];function l(g){p.camera=g,i.length=0,s.length=0}function u(g){i.push(g)}function h(g){s.push(g)}function d(){e.setup(i)}function v(g){e.setupView(i,g)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:v,pushLight:u,pushShadow:h}}function vR(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new Kx(o),e.set(l,[d])):u>=h.length?(d=new Kx(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const gR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_R=`uniform sampler2D shadow_pass;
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
}`;function xR(o,e,i){let s=new Ny;const l=new _e,u=new _e,h=new Qe,d=new XT({depthPacking:HE}),v=new kT,p={},g=i.maxTextureSize,m={[Rs]:oi,[oi]:Rs,[yi]:yi},_=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:gR,fragmentShader:_R}),S=_.clone();S.defines.HORIZONTAL_PASS=1;const T=new da;T.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new fn(T,_),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ly;let y=this.type;this.render=function(L,O,F){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||L.length===0)return;const C=o.getRenderTarget(),w=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(As),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const st=y!==Pa&&this.type===Pa,ft=y===Pa&&this.type!==Pa;for(let Y=0,W=L.length;Y<W;Y++){const rt=L[Y],Z=rt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",rt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const _t=Z.getFrameExtents();if(l.multiply(_t),u.copy(Z.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(u.x=Math.floor(g/_t.x),l.x=u.x*_t.x,Z.mapSize.x=u.x),l.y>g&&(u.y=Math.floor(g/_t.y),l.y=u.y*_t.y,Z.mapSize.y=u.y)),Z.map===null||st===!0||ft===!0){const Nt=this.type!==Pa?{minFilter:Si,magFilter:Si}:{};Z.map!==null&&Z.map.dispose(),Z.map=new mr(l.x,l.y,Nt),Z.map.texture.name=rt.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const St=Z.getViewportCount();for(let Nt=0;Nt<St;Nt++){const ae=Z.getViewport(Nt);h.set(u.x*ae.x,u.y*ae.y,u.x*ae.z,u.y*ae.w),Q.viewport(h),Z.updateMatrices(rt,Nt),s=Z.getFrustum(),b(O,F,Z.camera,rt,this.type)}Z.isPointLightShadow!==!0&&this.type===Pa&&U(Z,F),Z.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(C,w,I)};function U(L,O){const F=e.update(E);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,S.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,S.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new mr(l.x,l.y)),_.uniforms.shadow_pass.value=L.map.texture,_.uniforms.resolution.value=L.mapSize,_.uniforms.radius.value=L.radius,o.setRenderTarget(L.mapPass),o.clear(),o.renderBufferDirect(O,null,F,_,E,null),S.uniforms.shadow_pass.value=L.mapPass.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,o.setRenderTarget(L.map),o.clear(),o.renderBufferDirect(O,null,F,S,E,null)}function N(L,O,F,C){let w=null;const I=F.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(I!==void 0)w=I;else if(w=F.isPointLight===!0?v:d,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const Q=w.uuid,st=O.uuid;let ft=p[Q];ft===void 0&&(ft={},p[Q]=ft);let Y=ft[st];Y===void 0&&(Y=w.clone(),ft[st]=Y,O.addEventListener("dispose",z)),w=Y}if(w.visible=O.visible,w.wireframe=O.wireframe,C===Pa?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:m[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Q=o.properties.get(w);Q.light=F}return w}function b(L,O,F,C,w){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&w===Pa)&&(!L.frustumCulled||s.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,L.matrixWorld);const st=e.update(L),ft=L.material;if(Array.isArray(ft)){const Y=st.groups;for(let W=0,rt=Y.length;W<rt;W++){const Z=Y[W],_t=ft[Z.materialIndex];if(_t&&_t.visible){const St=N(L,_t,C,w);L.onBeforeShadow(o,L,O,F,st,St,Z),o.renderBufferDirect(F,null,st,St,L,Z),L.onAfterShadow(o,L,O,F,st,St,Z)}}}else if(ft.visible){const Y=N(L,ft,C,w);L.onBeforeShadow(o,L,O,F,st,Y,null),o.renderBufferDirect(F,null,st,Y,L,null),L.onAfterShadow(o,L,O,F,st,Y,null)}}const Q=L.children;for(let st=0,ft=Q.length;st<ft;st++)b(Q[st],O,F,C,w)}function z(L){L.target.removeEventListener("dispose",z);for(const F in p){const C=p[F],w=L.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}const yR={[yp]:Sp,[Mp]:bp,[Ep]:Ap,[bo]:Tp,[Sp]:yp,[bp]:Mp,[Ap]:Ep,[Tp]:bo};function SR(o,e){function i(){let k=!1;const Rt=new Qe;let Lt=null;const kt=new Qe(0,0,0,0);return{setMask:function(Et){Lt!==Et&&!k&&(o.colorMask(Et,Et,Et,Et),Lt=Et)},setLocked:function(Et){k=Et},setClear:function(Et,yt,Zt,fe,qe){qe===!0&&(Et*=fe,yt*=fe,Zt*=fe),Rt.set(Et,yt,Zt,fe),kt.equals(Rt)===!1&&(o.clearColor(Et,yt,Zt,fe),kt.copy(Rt))},reset:function(){k=!1,Lt=null,kt.set(-1,0,0,0)}}}function s(){let k=!1,Rt=!1,Lt=null,kt=null,Et=null;return{setReversed:function(yt){if(Rt!==yt){const Zt=e.get("EXT_clip_control");yt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Rt=yt;const fe=Et;Et=null,this.setClear(fe)}},getReversed:function(){return Rt},setTest:function(yt){yt?ut(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(yt){Lt!==yt&&!k&&(o.depthMask(yt),Lt=yt)},setFunc:function(yt){if(Rt&&(yt=yR[yt]),kt!==yt){switch(yt){case yp:o.depthFunc(o.NEVER);break;case Sp:o.depthFunc(o.ALWAYS);break;case Mp:o.depthFunc(o.LESS);break;case bo:o.depthFunc(o.LEQUAL);break;case Ep:o.depthFunc(o.EQUAL);break;case Tp:o.depthFunc(o.GEQUAL);break;case bp:o.depthFunc(o.GREATER);break;case Ap:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}kt=yt}},setLocked:function(yt){k=yt},setClear:function(yt){Et!==yt&&(Rt&&(yt=1-yt),o.clearDepth(yt),Et=yt)},reset:function(){k=!1,Lt=null,kt=null,Et=null,Rt=!1}}}function l(){let k=!1,Rt=null,Lt=null,kt=null,Et=null,yt=null,Zt=null,fe=null,qe=null;return{setTest:function(be){k||(be?ut(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(be){Rt!==be&&!k&&(o.stencilMask(be),Rt=be)},setFunc:function(be,rn,Sn){(Lt!==be||kt!==rn||Et!==Sn)&&(o.stencilFunc(be,rn,Sn),Lt=be,kt=rn,Et=Sn)},setOp:function(be,rn,Sn){(yt!==be||Zt!==rn||fe!==Sn)&&(o.stencilOp(be,rn,Sn),yt=be,Zt=rn,fe=Sn)},setLocked:function(be){k=be},setClear:function(be){qe!==be&&(o.clearStencil(be),qe=be)},reset:function(){k=!1,Rt=null,Lt=null,kt=null,Et=null,yt=null,Zt=null,fe=null,qe=null}}}const u=new i,h=new s,d=new l,v=new WeakMap,p=new WeakMap;let g={},m={},_=new WeakMap,S=[],T=null,E=!1,M=null,y=null,U=null,N=null,b=null,z=null,L=null,O=new he(0,0,0),F=0,C=!1,w=null,I=null,Q=null,st=null,ft=null;const Y=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,rt=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=rt>=1):Z.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=rt>=2);let _t=null,St={};const Nt=o.getParameter(o.SCISSOR_BOX),ae=o.getParameter(o.VIEWPORT),Se=new Qe().fromArray(Nt),V=new Qe().fromArray(ae);function dt(k,Rt,Lt,kt){const Et=new Uint8Array(4),yt=o.createTexture();o.bindTexture(k,yt),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Zt=0;Zt<Lt;Zt++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(Rt,0,o.RGBA,1,1,kt,0,o.RGBA,o.UNSIGNED_BYTE,Et):o.texImage2D(Rt+Zt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Et);return yt}const nt={};nt[o.TEXTURE_2D]=dt(o.TEXTURE_2D,o.TEXTURE_2D,1),nt[o.TEXTURE_CUBE_MAP]=dt(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[o.TEXTURE_2D_ARRAY]=dt(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),nt[o.TEXTURE_3D]=dt(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ut(o.DEPTH_TEST),h.setFunc(bo),$t(!1),Pt($_),ut(o.CULL_FACE),ke(As);function ut(k){g[k]!==!0&&(o.enable(k),g[k]=!0)}function Tt(k){g[k]!==!1&&(o.disable(k),g[k]=!1)}function zt(k,Rt){return m[k]!==Rt?(o.bindFramebuffer(k,Rt),m[k]=Rt,k===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Rt),k===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Ct(k,Rt){let Lt=S,kt=!1;if(k){Lt=_.get(Rt),Lt===void 0&&(Lt=[],_.set(Rt,Lt));const Et=k.textures;if(Lt.length!==Et.length||Lt[0]!==o.COLOR_ATTACHMENT0){for(let yt=0,Zt=Et.length;yt<Zt;yt++)Lt[yt]=o.COLOR_ATTACHMENT0+yt;Lt.length=Et.length,kt=!0}}else Lt[0]!==o.BACK&&(Lt[0]=o.BACK,kt=!0);kt&&o.drawBuffers(Lt)}function bt(k){return T!==k?(o.useProgram(k),T=k,!0):!1}const jt={[ur]:o.FUNC_ADD,[dE]:o.FUNC_SUBTRACT,[pE]:o.FUNC_REVERSE_SUBTRACT};jt[mE]=o.MIN,jt[vE]=o.MAX;const H={[gE]:o.ZERO,[cy]:o.ONE,[_E]:o.SRC_COLOR,[jc]:o.SRC_ALPHA,[TE]:o.SRC_ALPHA_SATURATE,[ME]:o.DST_COLOR,[yE]:o.DST_ALPHA,[xE]:o.ONE_MINUS_SRC_COLOR,[Fl]:o.ONE_MINUS_SRC_ALPHA,[EE]:o.ONE_MINUS_DST_COLOR,[SE]:o.ONE_MINUS_DST_ALPHA,[bE]:o.CONSTANT_COLOR,[AE]:o.ONE_MINUS_CONSTANT_COLOR,[wE]:o.CONSTANT_ALPHA,[RE]:o.ONE_MINUS_CONSTANT_ALPHA};function ke(k,Rt,Lt,kt,Et,yt,Zt,fe,qe,be){if(k===As){E===!0&&(Tt(o.BLEND),E=!1);return}if(E===!1&&(ut(o.BLEND),E=!0),k!==uy){if(k!==M||be!==C){if((y!==ur||b!==ur)&&(o.blendEquation(o.FUNC_ADD),y=ur,b=ur),be)switch(k){case Eo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case tx:o.blendFunc(o.ONE,o.ONE);break;case ex:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case nx:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Eo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case tx:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case ex:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nx:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}U=null,N=null,z=null,L=null,O.set(0,0,0),F=0,M=k,C=be}return}Et=Et||Rt,yt=yt||Lt,Zt=Zt||kt,(Rt!==y||Et!==b)&&(o.blendEquationSeparate(jt[Rt],jt[Et]),y=Rt,b=Et),(Lt!==U||kt!==N||yt!==z||Zt!==L)&&(o.blendFuncSeparate(H[Lt],H[kt],H[yt],H[Zt]),U=Lt,N=kt,z=yt,L=Zt),(fe.equals(O)===!1||qe!==F)&&(o.blendColor(fe.r,fe.g,fe.b,qe),O.copy(fe),F=qe),M=k,C=!1}function le(k,Rt){k.side===yi?Tt(o.CULL_FACE):ut(o.CULL_FACE);let Lt=k.side===oi;Rt&&(Lt=!Lt),$t(Lt),k.blending===Eo&&k.transparent===!1?ke(As):ke(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),h.setFunc(k.depthFunc),h.setTest(k.depthTest),h.setMask(k.depthWrite),u.setMask(k.colorWrite);const kt=k.stencilWrite;d.setTest(kt),kt&&(d.setMask(k.stencilWriteMask),d.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),d.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Gt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ut(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(k){w!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),w=k)}function Pt(k){k!==cE?(ut(o.CULL_FACE),k!==I&&(k===$_?o.cullFace(o.BACK):k===fE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),I=k}function re(k){k!==Q&&(W&&o.lineWidth(k),Q=k)}function Gt(k,Rt,Lt){k?(ut(o.POLYGON_OFFSET_FILL),(st!==Rt||ft!==Lt)&&(o.polygonOffset(Rt,Lt),st=Rt,ft=Lt)):Tt(o.POLYGON_OFFSET_FILL)}function ue(k){k?ut(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function Ze(k){k===void 0&&(k=o.TEXTURE0+Y-1),_t!==k&&(o.activeTexture(k),_t=k)}function Je(k,Rt,Lt){Lt===void 0&&(_t===null?Lt=o.TEXTURE0+Y-1:Lt=_t);let kt=St[Lt];kt===void 0&&(kt={type:void 0,texture:void 0},St[Lt]=kt),(kt.type!==k||kt.texture!==Rt)&&(_t!==Lt&&(o.activeTexture(Lt),_t=Lt),o.bindTexture(k,Rt||nt[k]),kt.type=k,kt.texture=Rt)}function P(){const k=St[_t];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function R(){try{o.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{o.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{o.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(){try{o.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{o.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(){try{o.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{o.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{o.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{o.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{o.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(k){Se.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),Se.copy(k))}function se(k){V.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function Qt(k,Rt){let Lt=p.get(Rt);Lt===void 0&&(Lt=new WeakMap,p.set(Rt,Lt));let kt=Lt.get(k);kt===void 0&&(kt=o.getUniformBlockIndex(Rt,k.name),Lt.set(k,kt))}function Bt(k,Rt){const kt=p.get(Rt).get(k);v.get(Rt)!==kt&&(o.uniformBlockBinding(Rt,kt,k.__bindingPointIndex),v.set(Rt,kt))}function de(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},_t=null,St={},m={},_=new WeakMap,S=[],T=null,E=!1,M=null,y=null,U=null,N=null,b=null,z=null,L=null,O=new he(0,0,0),F=0,C=!1,w=null,I=null,Q=null,st=null,ft=null,Se.set(0,0,o.canvas.width,o.canvas.height),V.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:ut,disable:Tt,bindFramebuffer:zt,drawBuffers:Ct,useProgram:bt,setBlending:ke,setMaterial:le,setFlipSided:$t,setCullFace:Pt,setLineWidth:re,setPolygonOffset:Gt,setScissorTest:ue,activeTexture:Ze,bindTexture:Je,unbindTexture:P,compressedTexImage2D:R,compressedTexImage3D:ot,texImage2D:Jt,texImage3D:wt,updateUBOMapping:Qt,uniformBlockBinding:Bt,texStorage2D:Dt,texStorage3D:Kt,texSubImage2D:vt,texSubImage3D:Mt,compressedTexSubImage2D:pt,compressedTexSubImage3D:qt,scissor:It,viewport:se,reset:de}}function MR(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,v=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new _e,g=new WeakMap;let m;const _=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(P,R){return S?new OffscreenCanvas(P,R):$c("canvas")}function E(P,R,ot){let vt=1;const Mt=Je(P);if((Mt.width>ot||Mt.height>ot)&&(vt=ot/Math.max(Mt.width,Mt.height)),vt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const pt=Math.floor(vt*Mt.width),qt=Math.floor(vt*Mt.height);m===void 0&&(m=T(pt,qt));const Dt=R?T(pt,qt):m;return Dt.width=pt,Dt.height=qt,Dt.getContext("2d").drawImage(P,0,0,pt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+qt+")."),Dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){o.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(P,R,ot,vt,Mt=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let pt=R;if(R===o.RED&&(ot===o.FLOAT&&(pt=o.R32F),ot===o.HALF_FLOAT&&(pt=o.R16F),ot===o.UNSIGNED_BYTE&&(pt=o.R8)),R===o.RED_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.R8UI),ot===o.UNSIGNED_SHORT&&(pt=o.R16UI),ot===o.UNSIGNED_INT&&(pt=o.R32UI),ot===o.BYTE&&(pt=o.R8I),ot===o.SHORT&&(pt=o.R16I),ot===o.INT&&(pt=o.R32I)),R===o.RG&&(ot===o.FLOAT&&(pt=o.RG32F),ot===o.HALF_FLOAT&&(pt=o.RG16F),ot===o.UNSIGNED_BYTE&&(pt=o.RG8)),R===o.RG_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RG8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RG16UI),ot===o.UNSIGNED_INT&&(pt=o.RG32UI),ot===o.BYTE&&(pt=o.RG8I),ot===o.SHORT&&(pt=o.RG16I),ot===o.INT&&(pt=o.RG32I)),R===o.RGB_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),ot===o.UNSIGNED_INT&&(pt=o.RGB32UI),ot===o.BYTE&&(pt=o.RGB8I),ot===o.SHORT&&(pt=o.RGB16I),ot===o.INT&&(pt=o.RGB32I)),R===o.RGBA_INTEGER&&(ot===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),ot===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),ot===o.UNSIGNED_INT&&(pt=o.RGBA32UI),ot===o.BYTE&&(pt=o.RGBA8I),ot===o.SHORT&&(pt=o.RGBA16I),ot===o.INT&&(pt=o.RGBA32I)),R===o.RGB&&(ot===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),ot===o.UNSIGNED_INT_10F_11F_11F_REV&&(pt=o.R11F_G11F_B10F)),R===o.RGBA){const qt=Mt?Kc:Oe.getTransfer(vt);ot===o.FLOAT&&(pt=o.RGBA32F),ot===o.HALF_FLOAT&&(pt=o.RGBA16F),ot===o.UNSIGNED_BYTE&&(pt=qt===Ye?o.SRGB8_ALPHA8:o.RGBA8),ot===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),ot===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function b(P,R){let ot;return P?R===null||R===pr||R===Vl?ot=o.DEPTH24_STENCIL8:R===Va?ot=o.DEPTH32F_STENCIL8:R===Hl&&(ot=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===pr||R===Vl?ot=o.DEPTH_COMPONENT24:R===Va?ot=o.DEPTH_COMPONENT32F:R===Hl&&(ot=o.DEPTH_COMPONENT16),ot}function z(P,R){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Si&&P.minFilter!==Oi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function L(P){const R=P.target;R.removeEventListener("dispose",L),F(R),R.isVideoTexture&&g.delete(R)}function O(P){const R=P.target;R.removeEventListener("dispose",O),w(R)}function F(P){const R=s.get(P);if(R.__webglInit===void 0)return;const ot=P.source,vt=_.get(ot);if(vt){const Mt=vt[R.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&C(P),Object.keys(vt).length===0&&_.delete(ot)}s.remove(P)}function C(P){const R=s.get(P);o.deleteTexture(R.__webglTexture);const ot=P.source,vt=_.get(ot);delete vt[R.__cacheKey],h.memory.textures--}function w(P){const R=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(R.__webglFramebuffer[vt]))for(let Mt=0;Mt<R.__webglFramebuffer[vt].length;Mt++)o.deleteFramebuffer(R.__webglFramebuffer[vt][Mt]);else o.deleteFramebuffer(R.__webglFramebuffer[vt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[vt])}else{if(Array.isArray(R.__webglFramebuffer))for(let vt=0;vt<R.__webglFramebuffer.length;vt++)o.deleteFramebuffer(R.__webglFramebuffer[vt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let vt=0;vt<R.__webglColorRenderbuffer.length;vt++)R.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[vt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ot=P.textures;for(let vt=0,Mt=ot.length;vt<Mt;vt++){const pt=s.get(ot[vt]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),s.remove(ot[vt])}s.remove(P)}let I=0;function Q(){I=0}function st(){const P=I;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),I+=1,P}function ft(P){const R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function Y(P,R){const ot=s.get(P);if(P.isVideoTexture&&ue(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ot.__version!==P.version){const vt=P.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{nt(ot,P,R);return}}else P.isExternalTexture&&(ot.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ot.__webglTexture,o.TEXTURE0+R)}function W(P,R){const ot=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ot.__version!==P.version){nt(ot,P,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,ot.__webglTexture,o.TEXTURE0+R)}function rt(P,R){const ot=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ot.__version!==P.version){nt(ot,P,R);return}i.bindTexture(o.TEXTURE_3D,ot.__webglTexture,o.TEXTURE0+R)}function Z(P,R){const ot=s.get(P);if(P.version>0&&ot.__version!==P.version){ut(ot,P,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ot.__webglTexture,o.TEXTURE0+R)}const _t={[Cp]:o.REPEAT,[Ha]:o.CLAMP_TO_EDGE,[Zc]:o.MIRRORED_REPEAT},St={[Si]:o.NEAREST,[BE]:o.NEAREST_MIPMAP_NEAREST,[xc]:o.NEAREST_MIPMAP_LINEAR,[Oi]:o.LINEAR,[Vd]:o.LINEAR_MIPMAP_NEAREST,[ua]:o.LINEAR_MIPMAP_LINEAR},Nt={[kE]:o.NEVER,[KE]:o.ALWAYS,[qE]:o.LESS,[Sy]:o.LEQUAL,[WE]:o.EQUAL,[ZE]:o.GEQUAL,[YE]:o.GREATER,[jE]:o.NOTEQUAL};function ae(P,R){if(R.type===Va&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Oi||R.magFilter===Vd||R.magFilter===xc||R.magFilter===ua||R.minFilter===Oi||R.minFilter===Vd||R.minFilter===xc||R.minFilter===ua)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,_t[R.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,_t[R.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,_t[R.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,St[R.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,St[R.minFilter]),R.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Nt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Si||R.minFilter!==xc&&R.minFilter!==ua||R.type===Va&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const ot=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function Se(P,R){let ot=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",L));const vt=R.source;let Mt=_.get(vt);Mt===void 0&&(Mt={},_.set(vt,Mt));const pt=ft(R);if(pt!==P.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,ot=!0),Mt[pt].usedTimes++;const qt=Mt[P.__cacheKey];qt!==void 0&&(Mt[P.__cacheKey].usedTimes--,qt.usedTimes===0&&C(R)),P.__cacheKey=pt,P.__webglTexture=Mt[pt].texture}return ot}function V(P,R,ot){return Math.floor(Math.floor(P/ot)/R)}function dt(P,R,ot,vt){const pt=P.updateRanges;if(pt.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,ot,vt,R.data);else{pt.sort((wt,It)=>wt.start-It.start);let qt=0;for(let wt=1;wt<pt.length;wt++){const It=pt[qt],se=pt[wt],Qt=It.start+It.count,Bt=V(se.start,R.width,4),de=V(It.start,R.width,4);se.start<=Qt+1&&Bt===de&&V(se.start+se.count-1,R.width,4)===Bt?It.count=Math.max(It.count,se.start+se.count-It.start):(++qt,pt[qt]=se)}pt.length=qt+1;const Dt=o.getParameter(o.UNPACK_ROW_LENGTH),Kt=o.getParameter(o.UNPACK_SKIP_PIXELS),Jt=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let wt=0,It=pt.length;wt<It;wt++){const se=pt[wt],Qt=Math.floor(se.start/4),Bt=Math.ceil(se.count/4),de=Qt%R.width,k=Math.floor(Qt/R.width),Rt=Bt,Lt=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,de),o.pixelStorei(o.UNPACK_SKIP_ROWS,k),i.texSubImage2D(o.TEXTURE_2D,0,de,k,Rt,Lt,ot,vt,R.data)}P.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,Dt),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Kt),o.pixelStorei(o.UNPACK_SKIP_ROWS,Jt)}}function nt(P,R,ot){let vt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(vt=o.TEXTURE_3D);const Mt=Se(P,R),pt=R.source;i.bindTexture(vt,P.__webglTexture,o.TEXTURE0+ot);const qt=s.get(pt);if(pt.version!==qt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+ot);const Dt=Oe.getPrimaries(Oe.workingColorSpace),Kt=R.colorSpace===Fa?null:Oe.getPrimaries(R.colorSpace),Jt=R.colorSpace===Fa||Dt===Kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let wt=E(R.image,!1,l.maxTextureSize);wt=Ze(R,wt);const It=u.convert(R.format,R.colorSpace),se=u.convert(R.type);let Qt=N(R.internalFormat,It,se,R.colorSpace,R.isVideoTexture);ae(vt,R);let Bt;const de=R.mipmaps,k=R.isVideoTexture!==!0,Rt=qt.__version===void 0||Mt===!0,Lt=pt.dataReady,kt=z(R,wt);if(R.isDepthTexture)Qt=b(R.format===Xl,R.type),Rt&&(k?i.texStorage2D(o.TEXTURE_2D,1,Qt,wt.width,wt.height):i.texImage2D(o.TEXTURE_2D,0,Qt,wt.width,wt.height,0,It,se,null));else if(R.isDataTexture)if(de.length>0){k&&Rt&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,de[0].width,de[0].height);for(let Et=0,yt=de.length;Et<yt;Et++)Bt=de[Et],k?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,se,Bt.data):i.texImage2D(o.TEXTURE_2D,Et,Qt,Bt.width,Bt.height,0,It,se,Bt.data);R.generateMipmaps=!1}else k?(Rt&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,wt.width,wt.height),Lt&&dt(R,wt,It,se)):i.texImage2D(o.TEXTURE_2D,0,Qt,wt.width,wt.height,0,It,se,wt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){k&&Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,de[0].width,de[0].height,wt.depth);for(let Et=0,yt=de.length;Et<yt;Et++)if(Bt=de[Et],R.format!==zi)if(It!==null)if(k){if(Lt)if(R.layerUpdates.size>0){const Zt=Ax(Bt.width,Bt.height,R.format,R.type);for(const fe of R.layerUpdates){const qe=Bt.data.subarray(fe*Zt/Bt.data.BYTES_PER_ELEMENT,(fe+1)*Zt/Bt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,fe,Bt.width,Bt.height,1,It,qe)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Bt.width,Bt.height,wt.depth,It,Bt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Et,Qt,Bt.width,Bt.height,wt.depth,0,Bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Lt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,Et,0,0,0,Bt.width,Bt.height,wt.depth,It,se,Bt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,Et,Qt,Bt.width,Bt.height,wt.depth,0,It,se,Bt.data)}else{k&&Rt&&i.texStorage2D(o.TEXTURE_2D,kt,Qt,de[0].width,de[0].height);for(let Et=0,yt=de.length;Et<yt;Et++)Bt=de[Et],R.format!==zi?It!==null?k?Lt&&i.compressedTexSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,Bt.data):i.compressedTexImage2D(o.TEXTURE_2D,Et,Qt,Bt.width,Bt.height,0,Bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,Bt.width,Bt.height,It,se,Bt.data):i.texImage2D(o.TEXTURE_2D,Et,Qt,Bt.width,Bt.height,0,It,se,Bt.data)}else if(R.isDataArrayTexture)if(k){if(Rt&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,Qt,wt.width,wt.height,wt.depth),Lt)if(R.layerUpdates.size>0){const Et=Ax(wt.width,wt.height,R.format,R.type);for(const yt of R.layerUpdates){const Zt=wt.data.subarray(yt*Et/wt.data.BYTES_PER_ELEMENT,(yt+1)*Et/wt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,yt,wt.width,wt.height,1,It,se,Zt)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,It,se,wt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Qt,wt.width,wt.height,wt.depth,0,It,se,wt.data);else if(R.isData3DTexture)k?(Rt&&i.texStorage3D(o.TEXTURE_3D,kt,Qt,wt.width,wt.height,wt.depth),Lt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,It,se,wt.data)):i.texImage3D(o.TEXTURE_3D,0,Qt,wt.width,wt.height,wt.depth,0,It,se,wt.data);else if(R.isFramebufferTexture){if(Rt)if(k)i.texStorage2D(o.TEXTURE_2D,kt,Qt,wt.width,wt.height);else{let Et=wt.width,yt=wt.height;for(let Zt=0;Zt<kt;Zt++)i.texImage2D(o.TEXTURE_2D,Zt,Qt,Et,yt,0,It,se,null),Et>>=1,yt>>=1}}else if(de.length>0){if(k&&Rt){const Et=Je(de[0]);i.texStorage2D(o.TEXTURE_2D,kt,Qt,Et.width,Et.height)}for(let Et=0,yt=de.length;Et<yt;Et++)Bt=de[Et],k?Lt&&i.texSubImage2D(o.TEXTURE_2D,Et,0,0,It,se,Bt):i.texImage2D(o.TEXTURE_2D,Et,Qt,It,se,Bt);R.generateMipmaps=!1}else if(k){if(Rt){const Et=Je(wt);i.texStorage2D(o.TEXTURE_2D,kt,Qt,Et.width,Et.height)}Lt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,It,se,wt)}else i.texImage2D(o.TEXTURE_2D,0,Qt,It,se,wt);M(R)&&y(vt),qt.__version=pt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function ut(P,R,ot){if(R.image.length!==6)return;const vt=Se(P,R),Mt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+ot);const pt=s.get(Mt);if(Mt.version!==pt.__version||vt===!0){i.activeTexture(o.TEXTURE0+ot);const qt=Oe.getPrimaries(Oe.workingColorSpace),Dt=R.colorSpace===Fa?null:Oe.getPrimaries(R.colorSpace),Kt=R.colorSpace===Fa||qt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);const Jt=R.isCompressedTexture||R.image[0].isCompressedTexture,wt=R.image[0]&&R.image[0].isDataTexture,It=[];for(let yt=0;yt<6;yt++)!Jt&&!wt?It[yt]=E(R.image[yt],!0,l.maxCubemapSize):It[yt]=wt?R.image[yt].image:R.image[yt],It[yt]=Ze(R,It[yt]);const se=It[0],Qt=u.convert(R.format,R.colorSpace),Bt=u.convert(R.type),de=N(R.internalFormat,Qt,Bt,R.colorSpace),k=R.isVideoTexture!==!0,Rt=pt.__version===void 0||vt===!0,Lt=Mt.dataReady;let kt=z(R,se);ae(o.TEXTURE_CUBE_MAP,R);let Et;if(Jt){k&&Rt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,de,se.width,se.height);for(let yt=0;yt<6;yt++){Et=It[yt].mipmaps;for(let Zt=0;Zt<Et.length;Zt++){const fe=Et[Zt];R.format!==zi?Qt!==null?k?Lt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,fe.width,fe.height,Qt,fe.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,de,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,0,0,fe.width,fe.height,Qt,Bt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt,de,fe.width,fe.height,0,Qt,Bt,fe.data)}}}else{if(Et=R.mipmaps,k&&Rt){Et.length>0&&kt++;const yt=Je(It[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,de,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(wt){k?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,It[yt].width,It[yt].height,Qt,Bt,It[yt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,It[yt].width,It[yt].height,0,Qt,Bt,It[yt].data);for(let Zt=0;Zt<Et.length;Zt++){const qe=Et[Zt].image[yt].image;k?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,qe.width,qe.height,Qt,Bt,qe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,de,qe.width,qe.height,0,Qt,Bt,qe.data)}}else{k?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Qt,Bt,It[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,de,Qt,Bt,It[yt]);for(let Zt=0;Zt<Et.length;Zt++){const fe=Et[Zt];k?Lt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,0,0,Qt,Bt,fe.image[yt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Zt+1,de,Qt,Bt,fe.image[yt])}}}M(R)&&y(o.TEXTURE_CUBE_MAP),pt.__version=Mt.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function Tt(P,R,ot,vt,Mt,pt){const qt=u.convert(ot.format,ot.colorSpace),Dt=u.convert(ot.type),Kt=N(ot.internalFormat,qt,Dt,ot.colorSpace),Jt=s.get(R),wt=s.get(ot);if(wt.__renderTarget=R,!Jt.__hasExternalTextures){const It=Math.max(1,R.width>>pt),se=Math.max(1,R.height>>pt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,pt,Kt,It,se,R.depth,0,qt,Dt,null):i.texImage2D(Mt,pt,Kt,It,se,0,qt,Dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Gt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,Mt,wt.__webglTexture,0,re(R)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,Mt,wt.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(P,R,ot){if(o.bindRenderbuffer(o.RENDERBUFFER,P),R.depthBuffer){const vt=R.depthTexture,Mt=vt&&vt.isDepthTexture?vt.type:null,pt=b(R.stencilBuffer,Mt),qt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=re(R);Gt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,pt,R.width,R.height):ot?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,pt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,pt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,P)}else{const vt=R.textures;for(let Mt=0;Mt<vt.length;Mt++){const pt=vt[Mt],qt=u.convert(pt.format,pt.colorSpace),Dt=u.convert(pt.type),Kt=N(pt.internalFormat,qt,Dt,pt.colorSpace),Jt=re(R);ot&&Gt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Kt,R.width,R.height):Gt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Jt,Kt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,Kt,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Ct(P,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=s.get(R.depthTexture);vt.__renderTarget=R,(!vt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),Y(R.depthTexture,0);const Mt=vt.__webglTexture,pt=re(R);if(R.depthTexture.format===Gl)Gt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(R.depthTexture.format===Xl)Gt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function bt(P){const R=s.get(P),ot=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){const vt=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),vt){const Mt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,vt.removeEventListener("dispose",Mt)};vt.addEventListener("dispose",Mt),R.__depthDisposeCallback=Mt}R.__boundDepthTexture=vt}if(P.depthTexture&&!R.__autoAllocateDepthBuffer){if(ot)throw new Error("target.depthTexture not supported in Cube render targets");const vt=P.texture.mipmaps;vt&&vt.length>0?Ct(R.__webglFramebuffer[0],P):Ct(R.__webglFramebuffer,P)}else if(ot){R.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[vt]),R.__webglDepthbuffer[vt]===void 0)R.__webglDepthbuffer[vt]=o.createRenderbuffer(),zt(R.__webglDepthbuffer[vt],P,!1);else{const Mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}else{const vt=P.texture.mipmaps;if(vt&&vt.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),zt(R.__webglDepthbuffer,P,!1);else{const Mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}i.bindFramebuffer(o.FRAMEBUFFER,null)}function jt(P,R,ot){const vt=s.get(P);R!==void 0&&Tt(vt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ot!==void 0&&bt(P)}function H(P){const R=P.texture,ot=s.get(P),vt=s.get(R);P.addEventListener("dispose",O);const Mt=P.textures,pt=P.isWebGLCubeRenderTarget===!0,qt=Mt.length>1;if(qt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=R.version,h.memory.textures++),pt){ot.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer[Dt]=[];for(let Kt=0;Kt<R.mipmaps.length;Kt++)ot.__webglFramebuffer[Dt][Kt]=o.createFramebuffer()}else ot.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ot.__webglFramebuffer=[];for(let Dt=0;Dt<R.mipmaps.length;Dt++)ot.__webglFramebuffer[Dt]=o.createFramebuffer()}else ot.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Dt=0,Kt=Mt.length;Dt<Kt;Dt++){const Jt=s.get(Mt[Dt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&Gt(P)===!1){ot.__webglMultisampledFramebuffer=o.createFramebuffer(),ot.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ot.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Mt.length;Dt++){const Kt=Mt[Dt];ot.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ot.__webglColorRenderbuffer[Dt]);const Jt=u.convert(Kt.format,Kt.colorSpace),wt=u.convert(Kt.type),It=N(Kt.internalFormat,Jt,wt,Kt.colorSpace,P.isXRRenderTarget===!0),se=re(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,se,It,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,ot.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(ot.__webglDepthRenderbuffer=o.createRenderbuffer(),zt(ot.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),ae(o.TEXTURE_CUBE_MAP,R);for(let Dt=0;Dt<6;Dt++)if(R.mipmaps&&R.mipmaps.length>0)for(let Kt=0;Kt<R.mipmaps.length;Kt++)Tt(ot.__webglFramebuffer[Dt][Kt],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Kt);else Tt(ot.__webglFramebuffer[Dt],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(R)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Dt=0,Kt=Mt.length;Dt<Kt;Dt++){const Jt=Mt[Dt],wt=s.get(Jt);let It=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(It=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(It,wt.__webglTexture),ae(It,Jt),Tt(ot.__webglFramebuffer,P,Jt,o.COLOR_ATTACHMENT0+Dt,It,0),M(Jt)&&y(It)}i.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Dt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,vt.__webglTexture),ae(Dt,R),R.mipmaps&&R.mipmaps.length>0)for(let Kt=0;Kt<R.mipmaps.length;Kt++)Tt(ot.__webglFramebuffer[Kt],P,R,o.COLOR_ATTACHMENT0,Dt,Kt);else Tt(ot.__webglFramebuffer,P,R,o.COLOR_ATTACHMENT0,Dt,0);M(R)&&y(Dt),i.unbindTexture()}P.depthBuffer&&bt(P)}function ke(P){const R=P.textures;for(let ot=0,vt=R.length;ot<vt;ot++){const Mt=R[ot];if(M(Mt)){const pt=U(P),qt=s.get(Mt).__webglTexture;i.bindTexture(pt,qt),y(pt),i.unbindTexture()}}}const le=[],$t=[];function Pt(P){if(P.samples>0){if(Gt(P)===!1){const R=P.textures,ot=P.width,vt=P.height;let Mt=o.COLOR_BUFFER_BIT;const pt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=s.get(P),Dt=R.length>1;if(Dt)for(let Jt=0;Jt<R.length;Jt++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer);const Kt=P.texture.mipmaps;Kt&&Kt.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Jt=0;Jt<R.length;Jt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);const wt=s.get(R[Jt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,wt,0)}o.blitFramebuffer(0,0,ot,vt,0,0,ot,vt,Mt,o.NEAREST),v===!0&&(le.length=0,$t.length=0,le.push(o.COLOR_ATTACHMENT0+Jt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(le.push(pt),$t.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,$t)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,le))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let Jt=0;Jt<R.length;Jt++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Jt]);const wt=s.get(R[Jt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Jt,o.TEXTURE_2D,wt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&v){const R=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function re(P){return Math.min(l.maxSamples,P.samples)}function Gt(P){const R=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ue(P){const R=h.render.frame;g.get(P)!==R&&(g.set(P,R),P.update())}function Ze(P,R){const ot=P.colorSpace,vt=P.format,Mt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ot!==Ro&&ot!==Fa&&(Oe.getTransfer(ot)===Ye?(vt!==zi||Mt!==ha)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ot)),R}function Je(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(p.width=P.naturalWidth||P.width,p.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(p.width=P.displayWidth,p.height=P.displayHeight):(p.width=P.width,p.height=P.height),p}this.allocateTextureUnit=st,this.resetTextureUnits=Q,this.setTexture2D=Y,this.setTexture2DArray=W,this.setTexture3D=rt,this.setTextureCube=Z,this.rebindTextures=jt,this.setupRenderTarget=H,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Gt}function ER(o,e){function i(s,l=Fa){let u;const h=Oe.getTransfer(l);if(s===ha)return o.UNSIGNED_BYTE;if(s===mm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===vm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===my)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===vy)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===dy)return o.BYTE;if(s===py)return o.SHORT;if(s===Hl)return o.UNSIGNED_SHORT;if(s===pm)return o.INT;if(s===pr)return o.UNSIGNED_INT;if(s===Va)return o.FLOAT;if(s===Wl)return o.HALF_FLOAT;if(s===gy)return o.ALPHA;if(s===_y)return o.RGB;if(s===zi)return o.RGBA;if(s===Gl)return o.DEPTH_COMPONENT;if(s===Xl)return o.DEPTH_STENCIL;if(s===xy)return o.RED;if(s===gm)return o.RED_INTEGER;if(s===yy)return o.RG;if(s===_m)return o.RG_INTEGER;if(s===xm)return o.RGBA_INTEGER;if(s===Gc||s===Xc||s===kc||s===qc)if(h===Ye)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Gc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Xc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===kc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===qc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Gc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Xc)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===kc)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===qc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Dp||s===Np||s===Up||s===Lp)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===Dp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Np)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Up)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Lp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Op||s===zp||s===Pp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Op||s===zp)return h===Ye?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Pp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ip||s===Bp||s===Fp||s===Hp||s===Vp||s===Gp||s===Xp||s===kp||s===qp||s===Wp||s===Yp||s===jp||s===Zp||s===Kp)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Ip)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Bp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Fp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Hp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Vp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Gp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Xp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===kp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===qp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Wp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Yp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===jp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Zp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Kp)return h===Ye?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Qp||s===Jp||s===$p)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Qp)return h===Ye?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Jp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===$p)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===tm||s===em||s===nm||s===im)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===tm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===em)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===nm)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===im)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Vl?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const TR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bR=`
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

}`;class AR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i){if(this.texture===null){const s=new Oy(e.texture);(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new Wn({vertexShader:TR,fragmentShader:bR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new fn(new Ii(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wR extends Do{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",v=1,p=null,g=null,m=null,_=null,S=null,T=null;const E=typeof XRWebGLBinding<"u",M=new AR,y={},U=i.getContextAttributes();let N=null,b=null;const z=[],L=[],O=new _e;let F=null;const C=new xi;C.viewport=new Qe;const w=new xi;w.viewport=new Qe;const I=[C,w],Q=new YT;let st=null,ft=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let ut=z[nt];return ut===void 0&&(ut=new lp,z[nt]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(nt){let ut=z[nt];return ut===void 0&&(ut=new lp,z[nt]=ut),ut.getGripSpace()},this.getHand=function(nt){let ut=z[nt];return ut===void 0&&(ut=new lp,z[nt]=ut),ut.getHandSpace()};function Y(nt){const ut=L.indexOf(nt.inputSource);if(ut===-1)return;const Tt=z[ut];Tt!==void 0&&(Tt.update(nt.inputSource,nt.frame,p||h),Tt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function W(){l.removeEventListener("select",Y),l.removeEventListener("selectstart",Y),l.removeEventListener("selectend",Y),l.removeEventListener("squeeze",Y),l.removeEventListener("squeezestart",Y),l.removeEventListener("squeezeend",Y),l.removeEventListener("end",W),l.removeEventListener("inputsourceschange",rt);for(let nt=0;nt<z.length;nt++){const ut=L[nt];ut!==null&&(L[nt]=null,z[nt].disconnect(ut))}st=null,ft=null,M.reset();for(const nt in y)delete y[nt];e.setRenderTarget(N),S=null,_=null,m=null,l=null,b=null,dt.stop(),s.isPresenting=!1,e.setPixelRatio(F),e.setSize(O.width,O.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){u=nt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){d=nt,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(nt){p=nt},this.getBaseLayer=function(){return _!==null?_:S},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(l,i)),m},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(nt){if(l=nt,l!==null){if(N=e.getRenderTarget(),l.addEventListener("select",Y),l.addEventListener("selectstart",Y),l.addEventListener("selectend",Y),l.addEventListener("squeeze",Y),l.addEventListener("squeezestart",Y),l.addEventListener("squeezeend",Y),l.addEventListener("end",W),l.addEventListener("inputsourceschange",rt),U.xrCompatible!==!0&&await i.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(O),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Tt=null,zt=null,Ct=null;U.depth&&(Ct=U.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,Tt=U.stencil?Xl:Gl,zt=U.stencil?Vl:pr);const bt={colorFormat:i.RGBA8,depthFormat:Ct,scaleFactor:u};m=this.getBinding(),_=m.createProjectionLayer(bt),l.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),b=new mr(_.textureWidth,_.textureHeight,{format:zi,type:ha,depthTexture:new Ly(_.textureWidth,_.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Tt),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const Tt={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(l,i,Tt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),b=new mr(S.framebufferWidth,S.framebufferHeight,{format:zi,type:ha,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(v),p=null,h=await l.requestReferenceSpace(d),dt.setContext(l),dt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function rt(nt){for(let ut=0;ut<nt.removed.length;ut++){const Tt=nt.removed[ut],zt=L.indexOf(Tt);zt>=0&&(L[zt]=null,z[zt].disconnect(Tt))}for(let ut=0;ut<nt.added.length;ut++){const Tt=nt.added[ut];let zt=L.indexOf(Tt);if(zt===-1){for(let bt=0;bt<z.length;bt++)if(bt>=L.length){L.push(Tt),zt=bt;break}else if(L[bt]===null){L[bt]=Tt,zt=bt;break}if(zt===-1)break}const Ct=z[zt];Ct&&Ct.connect(Tt)}}const Z=new at,_t=new at;function St(nt,ut,Tt){Z.setFromMatrixPosition(ut.matrixWorld),_t.setFromMatrixPosition(Tt.matrixWorld);const zt=Z.distanceTo(_t),Ct=ut.projectionMatrix.elements,bt=Tt.projectionMatrix.elements,jt=Ct[14]/(Ct[10]-1),H=Ct[14]/(Ct[10]+1),ke=(Ct[9]+1)/Ct[5],le=(Ct[9]-1)/Ct[5],$t=(Ct[8]-1)/Ct[0],Pt=(bt[8]+1)/bt[0],re=jt*$t,Gt=jt*Pt,ue=zt/(-$t+Pt),Ze=ue*-$t;if(ut.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ze),nt.translateZ(ue),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),Ct[10]===-1)nt.projectionMatrix.copy(ut.projectionMatrix),nt.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{const Je=jt+ue,P=H+ue,R=re-Ze,ot=Gt+(zt-Ze),vt=ke*H/P*Je,Mt=le*H/P*Je;nt.projectionMatrix.makePerspective(R,ot,vt,Mt,Je,P),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function Nt(nt,ut){ut===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(ut.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(l===null)return;let ut=nt.near,Tt=nt.far;M.texture!==null&&(M.depthNear>0&&(ut=M.depthNear),M.depthFar>0&&(Tt=M.depthFar)),Q.near=w.near=C.near=ut,Q.far=w.far=C.far=Tt,(st!==Q.near||ft!==Q.far)&&(l.updateRenderState({depthNear:Q.near,depthFar:Q.far}),st=Q.near,ft=Q.far),Q.layers.mask=nt.layers.mask|6,C.layers.mask=Q.layers.mask&3,w.layers.mask=Q.layers.mask&5;const zt=nt.parent,Ct=Q.cameras;Nt(Q,zt);for(let bt=0;bt<Ct.length;bt++)Nt(Ct[bt],zt);Ct.length===2?St(Q,C,w):Q.projectionMatrix.copy(C.projectionMatrix),ae(nt,Q,zt)};function ae(nt,ut,Tt){Tt===null?nt.matrix.copy(ut.matrixWorld):(nt.matrix.copy(Tt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(ut.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(ut.projectionMatrix),nt.projectionMatrixInverse.copy(ut.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=kl*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(_===null&&S===null))return v},this.setFoveation=function(nt){v=nt,_!==null&&(_.fixedFoveation=nt),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=nt)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(Q)},this.getCameraTexture=function(nt){return y[nt]};let Se=null;function V(nt,ut){if(g=ut.getViewerPose(p||h),T=ut,g!==null){const Tt=g.views;S!==null&&(e.setRenderTargetFramebuffer(b,S.framebuffer),e.setRenderTarget(b));let zt=!1;Tt.length!==Q.cameras.length&&(Q.cameras.length=0,zt=!0);for(let H=0;H<Tt.length;H++){const ke=Tt[H];let le=null;if(S!==null)le=S.getViewport(ke);else{const Pt=m.getViewSubImage(_,ke);le=Pt.viewport,H===0&&(e.setRenderTargetTextures(b,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(b))}let $t=I[H];$t===void 0&&($t=new xi,$t.layers.enable(H),$t.viewport=new Qe,I[H]=$t),$t.matrix.fromArray(ke.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(ke.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(le.x,le.y,le.width,le.height),H===0&&(Q.matrix.copy($t.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),zt===!0&&Q.cameras.push($t)}const Ct=l.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&E){m=s.getBinding();const H=m.getDepthInformation(Tt[0]);H&&H.isValid&&H.texture&&M.init(H,l.renderState)}if(Ct&&Ct.includes("camera-access")&&E){e.state.unbindTexture(),m=s.getBinding();for(let H=0;H<Tt.length;H++){const ke=Tt[H].camera;if(ke){let le=y[ke];le||(le=new Oy,y[ke]=le);const $t=m.getCameraImage(ke);le.sourceTexture=$t}}}}for(let Tt=0;Tt<z.length;Tt++){const zt=L[Tt],Ct=z[Tt];zt!==null&&Ct!==void 0&&Ct.update(zt,ut,p||h)}Se&&Se(nt,ut),ut.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ut}),T=null}const dt=new zy;dt.setAnimationLoop(V),this.setAnimationLoop=function(nt){Se=nt},this.dispose=function(){}}}const sr=new ka,RR=new yn;function CR(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,Ry(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,U,N,b){y.isMeshBasicMaterial||y.isMeshLambertMaterial?u(M,y):y.isMeshToonMaterial?(u(M,y),m(M,y)):y.isMeshPhongMaterial?(u(M,y),g(M,y)):y.isMeshStandardMaterial?(u(M,y),_(M,y),y.isMeshPhysicalMaterial&&S(M,y,b)):y.isMeshMatcapMaterial?(u(M,y),T(M,y)):y.isMeshDepthMaterial?u(M,y):y.isMeshDistanceMaterial?(u(M,y),E(M,y)):y.isMeshNormalMaterial?u(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?v(M,y,U,N):y.isSpriteMaterial?p(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===oi&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===oi&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const U=e.get(y),N=U.envMap,b=U.envMapRotation;N&&(M.envMap.value=N,sr.copy(b),sr.x*=-1,sr.y*=-1,sr.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),M.envMapRotation.value.setFromMatrix4(RR.makeRotationFromEuler(sr)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function v(M,y,U,N){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*U,M.scale.value=N*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function p(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function g(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function m(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function _(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,U){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===oi&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,y){y.matcap&&(M.matcap.value=y.matcap)}function E(M,y){const U=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function DR(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function v(U,N){const b=N.program;s.uniformBlockBinding(U,b)}function p(U,N){let b=l[U.id];b===void 0&&(T(U),b=g(U),l[U.id]=b,U.addEventListener("dispose",M));const z=N.program;s.updateUBOMapping(U,z);const L=e.render.frame;u[U.id]!==L&&(_(U),u[U.id]=L)}function g(U){const N=m();U.__bindingPointIndex=N;const b=o.createBuffer(),z=U.__size,L=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,b),o.bufferData(o.UNIFORM_BUFFER,z,L),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,b),b}function m(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(U){const N=l[U.id],b=U.uniforms,z=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let L=0,O=b.length;L<O;L++){const F=Array.isArray(b[L])?b[L]:[b[L]];for(let C=0,w=F.length;C<w;C++){const I=F[C];if(S(I,L,C,z)===!0){const Q=I.__offset,st=Array.isArray(I.value)?I.value:[I.value];let ft=0;for(let Y=0;Y<st.length;Y++){const W=st[Y],rt=E(W);typeof W=="number"||typeof W=="boolean"?(I.__data[0]=W,o.bufferSubData(o.UNIFORM_BUFFER,Q+ft,I.__data)):W.isMatrix3?(I.__data[0]=W.elements[0],I.__data[1]=W.elements[1],I.__data[2]=W.elements[2],I.__data[3]=0,I.__data[4]=W.elements[3],I.__data[5]=W.elements[4],I.__data[6]=W.elements[5],I.__data[7]=0,I.__data[8]=W.elements[6],I.__data[9]=W.elements[7],I.__data[10]=W.elements[8],I.__data[11]=0):(W.toArray(I.__data,ft),ft+=rt.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Q,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,N,b,z){const L=U.value,O=N+"_"+b;if(z[O]===void 0)return typeof L=="number"||typeof L=="boolean"?z[O]=L:z[O]=L.clone(),!0;{const F=z[O];if(typeof L=="number"||typeof L=="boolean"){if(F!==L)return z[O]=L,!0}else if(F.equals(L)===!1)return F.copy(L),!0}return!1}function T(U){const N=U.uniforms;let b=0;const z=16;for(let O=0,F=N.length;O<F;O++){const C=Array.isArray(N[O])?N[O]:[N[O]];for(let w=0,I=C.length;w<I;w++){const Q=C[w],st=Array.isArray(Q.value)?Q.value:[Q.value];for(let ft=0,Y=st.length;ft<Y;ft++){const W=st[ft],rt=E(W),Z=b%z,_t=Z%rt.boundary,St=Z+_t;b+=_t,St!==0&&z-St<rt.storage&&(b+=z-St),Q.__data=new Float32Array(rt.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=b,b+=rt.storage}}}const L=b%z;return L>0&&(b+=z-L),U.__size=b,U.__cache={},this}function E(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),N}function M(U){const N=U.target;N.removeEventListener("dispose",M);const b=h.indexOf(N.__bindingPointIndex);h.splice(b,1),o.deleteBuffer(l[N.id]),delete l[N.id],delete u[N.id]}function y(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},u={}}return{bind:v,update:p,dispose:y}}class NR{constructor(e={}){const{canvas:i=dT(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:v=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const T=new Uint32Array(4),E=new Int32Array(4);let M=null,y=null;const U=[],N=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ga,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let z=!1;this._outputColorSpace=Bn;let L=0,O=0,F=null,C=-1,w=null;const I=new Qe,Q=new Qe;let st=null;const ft=new he(0);let Y=0,W=i.width,rt=i.height,Z=1,_t=null,St=null;const Nt=new Qe(0,0,W,rt),ae=new Qe(0,0,W,rt);let Se=!1;const V=new Ny;let dt=!1,nt=!1;const ut=new yn,Tt=new at,zt=new Qe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function jt(){return F===null?Z:1}let H=s;function ke(D,$){return i.getContext(D,$)}try{const D={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:v,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${dm}`),i.addEventListener("webglcontextlost",Lt,!1),i.addEventListener("webglcontextrestored",kt,!1),i.addEventListener("webglcontextcreationerror",Et,!1),H===null){const $="webgl2";if(H=ke($,D),H===null)throw ke($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let le,$t,Pt,re,Gt,ue,Ze,Je,P,R,ot,vt,Mt,pt,qt,Dt,Kt,Jt,wt,It,se,Qt,Bt,de;function k(){le=new V2(H),le.init(),Qt=new ER(H,le),$t=new O2(H,le,e,Qt),Pt=new SR(H,le),$t.reversedDepthBuffer&&_&&Pt.buffers.depth.setReversed(!0),re=new k2(H),Gt=new lR,ue=new MR(H,le,Pt,Gt,$t,Qt,re),Ze=new P2(b),Je=new H2(b),P=new KT(H),Bt=new U2(H,P),R=new G2(H,P,re,Bt),ot=new W2(H,R,P,re),wt=new q2(H,$t,ue),Dt=new z2(Gt),vt=new oR(b,Ze,Je,le,$t,Bt,Dt),Mt=new CR(b,Gt),pt=new cR,qt=new vR(le),Jt=new N2(b,Ze,Je,Pt,ot,S,v),Kt=new xR(b,ot,$t),de=new DR(H,re,$t,Pt),It=new L2(H,le,re),se=new X2(H,le,re),re.programs=vt.programs,b.capabilities=$t,b.extensions=le,b.properties=Gt,b.renderLists=pt,b.shadowMap=Kt,b.state=Pt,b.info=re}k();const Rt=new wR(b,H);this.xr=Rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const D=le.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=le.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(D){D!==void 0&&(Z=D,this.setSize(W,rt,!1))},this.getSize=function(D){return D.set(W,rt)},this.setSize=function(D,$,ct=!0){if(Rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=D,rt=$,i.width=Math.floor(D*Z),i.height=Math.floor($*Z),ct===!0&&(i.style.width=D+"px",i.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(W*Z,rt*Z).floor()},this.setDrawingBufferSize=function(D,$,ct){W=D,rt=$,Z=ct,i.width=Math.floor(D*ct),i.height=Math.floor($*ct),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(I)},this.getViewport=function(D){return D.copy(Nt)},this.setViewport=function(D,$,ct,ht){D.isVector4?Nt.set(D.x,D.y,D.z,D.w):Nt.set(D,$,ct,ht),Pt.viewport(I.copy(Nt).multiplyScalar(Z).round())},this.getScissor=function(D){return D.copy(ae)},this.setScissor=function(D,$,ct,ht){D.isVector4?ae.set(D.x,D.y,D.z,D.w):ae.set(D,$,ct,ht),Pt.scissor(Q.copy(ae).multiplyScalar(Z).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(D){Pt.setScissorTest(Se=D)},this.setOpaqueSort=function(D){_t=D},this.setTransparentSort=function(D){St=D},this.getClearColor=function(D){return D.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,ct=!0){let ht=0;if(D){let tt=!1;if(F!==null){const At=F.texture.format;tt=At===xm||At===_m||At===gm}if(tt){const At=F.texture.type,Ft=At===ha||At===pr||At===Hl||At===Vl||At===mm||At===vm,Vt=Jt.getClearColor(),Ut=Jt.getClearAlpha(),Wt=Vt.r,ie=Vt.g,ee=Vt.b;Ft?(T[0]=Wt,T[1]=ie,T[2]=ee,T[3]=Ut,H.clearBufferuiv(H.COLOR,0,T)):(E[0]=Wt,E[1]=ie,E[2]=ee,E[3]=Ut,H.clearBufferiv(H.COLOR,0,E))}else ht|=H.COLOR_BUFFER_BIT}$&&(ht|=H.DEPTH_BUFFER_BIT),ct&&(ht|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Lt,!1),i.removeEventListener("webglcontextrestored",kt,!1),i.removeEventListener("webglcontextcreationerror",Et,!1),Jt.dispose(),pt.dispose(),qt.dispose(),Gt.dispose(),Ze.dispose(),Je.dispose(),ot.dispose(),Bt.dispose(),de.dispose(),vt.dispose(),Rt.dispose(),Rt.removeEventListener("sessionstart",Sn),Rt.removeEventListener("sessionend",Hn),pa.stop()};function Lt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const D=re.autoReset,$=Kt.enabled,ct=Kt.autoUpdate,ht=Kt.needsUpdate,tt=Kt.type;k(),re.autoReset=D,Kt.enabled=$,Kt.autoUpdate=ct,Kt.needsUpdate=ht,Kt.type=tt}function Et(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function yt(D){const $=D.target;$.removeEventListener("dispose",yt),Zt($)}function Zt(D){fe(D),Gt.remove(D)}function fe(D){const $=Gt.get(D).programs;$!==void 0&&($.forEach(function(ct){vt.releaseProgram(ct)}),D.isShaderMaterial&&vt.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ct,ht,tt,At){$===null&&($=Ct);const Ft=tt.isMesh&&tt.matrixWorld.determinant()<0,Vt=Ql(D,$,ct,ht,tt);Pt.setMaterial(ht,Ft);let Ut=ct.index,Wt=1;if(ht.wireframe===!0){if(Ut=R.getWireframeAttribute(ct),Ut===void 0)return;Wt=2}const ie=ct.drawRange,ee=ct.attributes.position;let Me=ie.start*Wt,Be=(ie.start+ie.count)*Wt;At!==null&&(Me=Math.max(Me,At.start*Wt),Be=Math.min(Be,(At.start+At.count)*Wt)),Ut!==null?(Me=Math.max(Me,0),Be=Math.min(Be,Ut.count)):ee!=null&&(Me=Math.max(Me,0),Be=Math.min(Be,ee.count));const nn=Be-Me;if(nn<0||nn===1/0)return;Bt.setup(tt,ht,Vt,ct,Ut);let ze,Ne=It;if(Ut!==null&&(ze=P.get(Ut),Ne=se,Ne.setIndex(ze)),tt.isMesh)ht.wireframe===!0?(Pt.setLineWidth(ht.wireframeLinewidth*jt()),Ne.setMode(H.LINES)):Ne.setMode(H.TRIANGLES);else if(tt.isLine){let ne=ht.linewidth;ne===void 0&&(ne=1),Pt.setLineWidth(ne*jt()),tt.isLineSegments?Ne.setMode(H.LINES):tt.isLineLoop?Ne.setMode(H.LINE_LOOP):Ne.setMode(H.LINE_STRIP)}else tt.isPoints?Ne.setMode(H.POINTS):tt.isSprite&&Ne.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)ql("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ne.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))Ne.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const ne=tt._multiDrawStarts,Pe=tt._multiDrawCounts,xe=tt._multiDrawCount,Mn=Ut?P.get(Ut).bytesPerElement:1,li=Gt.get(ht).currentProgram.getUniforms();for(let Ue=0;Ue<xe;Ue++)li.setValue(H,"_gl_DrawID",Ue),Ne.render(ne[Ue]/Mn,Pe[Ue])}else if(tt.isInstancedMesh)Ne.renderInstances(Me,nn,tt.count);else if(ct.isInstancedBufferGeometry){const ne=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Pe=Math.min(ct.instanceCount,ne);Ne.renderInstances(Me,nn,Pe)}else Ne.render(Me,nn)};function qe(D,$,ct){D.transparent===!0&&D.side===yi&&D.forceSinglePass===!1?(D.side=oi,D.needsUpdate=!0,Ei(D,$,ct),D.side=Rs,D.needsUpdate=!0,Ei(D,$,ct),D.side=yi):Ei(D,$,ct)}this.compile=function(D,$,ct=null){ct===null&&(ct=D),y=qt.get(ct),y.init($),N.push(y),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),D!==ct&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights();const ht=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const At=tt.material;if(At)if(Array.isArray(At))for(let Ft=0;Ft<At.length;Ft++){const Vt=At[Ft];qe(Vt,ct,tt),ht.add(Vt)}else qe(At,ct,tt),ht.add(At)}),y=N.pop(),ht},this.compileAsync=function(D,$,ct=null){const ht=this.compile(D,$,ct);return new Promise(tt=>{function At(){if(ht.forEach(function(Ft){Gt.get(Ft).currentProgram.isReady()&&ht.delete(Ft)}),ht.size===0){tt(D);return}setTimeout(At,10)}le.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let be=null;function rn(D){be&&be(D)}function Sn(){pa.stop()}function Hn(){pa.start()}const pa=new zy;pa.setAnimationLoop(rn),typeof self<"u"&&pa.setContext(self),this.setAnimationLoop=function(D){be=D,Rt.setAnimationLoop(D),D===null?pa.stop():pa.start()},Rt.addEventListener("sessionstart",Sn),Rt.addEventListener("sessionend",Hn),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Rt.enabled===!0&&Rt.isPresenting===!0&&(Rt.cameraAutoUpdate===!0&&Rt.updateCamera($),$=Rt.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,$,F),y=qt.get(D,N.length),y.init($),N.push(y),ut.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),V.setFromProjectionMatrix(ut,ca,$.reversedDepth),nt=this.localClippingEnabled,dt=Dt.init(this.clippingPlanes,nt),M=pt.get(D,U.length),M.init(),U.push(M),Rt.enabled===!0&&Rt.isPresenting===!0){const At=b.xr.getDepthSensingMesh();At!==null&&Lo(At,$,-1/0,b.sortObjects)}Lo(D,$,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(_t,St),bt=Rt.enabled===!1||Rt.isPresenting===!1||Rt.hasDepthSensing()===!1,bt&&Jt.addToRenderList(M,D),this.info.render.frame++,dt===!0&&Dt.beginShadows();const ct=y.state.shadowsArray;Kt.render(ct,D,$),dt===!0&&Dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=M.opaque,tt=M.transmissive;if(y.setupLights(),$.isArrayCamera){const At=$.cameras;if(tt.length>0)for(let Ft=0,Vt=At.length;Ft<Vt;Ft++){const Ut=At[Ft];Ds(ht,tt,D,Ut)}bt&&Jt.render(D);for(let Ft=0,Vt=At.length;Ft<Vt;Ft++){const Ut=At[Ft];Kl(M,D,Ut,Ut.viewport)}}else tt.length>0&&Ds(ht,tt,D,$),bt&&Jt.render(D),Kl(M,D,$);F!==null&&O===0&&(ue.updateMultisampleRenderTarget(F),ue.updateRenderTargetMipmap(F)),D.isScene===!0&&D.onAfterRender(b,D,$),Bt.resetDefaultState(),C=-1,w=null,N.pop(),N.length>0?(y=N[N.length-1],dt===!0&&Dt.setGlobalState(b.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function Lo(D,$,ct,ht){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||V.intersectsSprite(D)){ht&&zt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ut);const Ft=ot.update(D),Vt=D.material;Vt.visible&&M.push(D,Ft,Vt,ct,zt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||V.intersectsObject(D))){const Ft=ot.update(D),Vt=D.material;if(ht&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),zt.copy(D.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),zt.copy(Ft.boundingSphere.center)),zt.applyMatrix4(D.matrixWorld).applyMatrix4(ut)),Array.isArray(Vt)){const Ut=Ft.groups;for(let Wt=0,ie=Ut.length;Wt<ie;Wt++){const ee=Ut[Wt],Me=Vt[ee.materialIndex];Me&&Me.visible&&M.push(D,Ft,Me,ct,zt.z,ee)}}else Vt.visible&&M.push(D,Ft,Vt,ct,zt.z,null)}}const At=D.children;for(let Ft=0,Vt=At.length;Ft<Vt;Ft++)Lo(At[Ft],$,ct,ht)}function Kl(D,$,ct,ht){const tt=D.opaque,At=D.transmissive,Ft=D.transparent;y.setupLightsView(ct),dt===!0&&Dt.setGlobalState(b.clippingPlanes,ct),ht&&Pt.viewport(I.copy(ht)),tt.length>0&&ma(tt,$,ct),At.length>0&&ma(At,$,ct),Ft.length>0&&ma(Ft,$,ct),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Ds(D,$,ct,ht){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ht.id]===void 0&&(y.state.transmissionRenderTarget[ht.id]=new mr(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?Wl:ha,minFilter:ua,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const At=y.state.transmissionRenderTarget[ht.id],Ft=ht.viewport||I;At.setSize(Ft.z*b.transmissionResolutionScale,Ft.w*b.transmissionResolutionScale);const Vt=b.getRenderTarget(),Ut=b.getActiveCubeFace(),Wt=b.getActiveMipmapLevel();b.setRenderTarget(At),b.getClearColor(ft),Y=b.getClearAlpha(),Y<1&&b.setClearColor(16777215,.5),b.clear(),bt&&Jt.render(ct);const ie=b.toneMapping;b.toneMapping=Ga;const ee=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),y.setupLightsView(ht),dt===!0&&Dt.setGlobalState(b.clippingPlanes,ht),ma(D,ct,ht),ue.updateMultisampleRenderTarget(At),ue.updateRenderTargetMipmap(At),le.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Be=0,nn=$.length;Be<nn;Be++){const ze=$[Be],Ne=ze.object,ne=ze.geometry,Pe=ze.material,xe=ze.group;if(Pe.side===yi&&Ne.layers.test(ht.layers)){const Mn=Pe.side;Pe.side=oi,Pe.needsUpdate=!0,Ns(Ne,ct,ht,ne,Pe,xe),Pe.side=Mn,Pe.needsUpdate=!0,Me=!0}}Me===!0&&(ue.updateMultisampleRenderTarget(At),ue.updateRenderTargetMipmap(At))}b.setRenderTarget(Vt,Ut,Wt),b.setClearColor(ft,Y),ee!==void 0&&(ht.viewport=ee),b.toneMapping=ie}function ma(D,$,ct){const ht=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,At=D.length;tt<At;tt++){const Ft=D[tt],Vt=Ft.object,Ut=Ft.geometry,Wt=Ft.group;let ie=Ft.material;ie.allowOverride===!0&&ht!==null&&(ie=ht),Vt.layers.test(ct.layers)&&Ns(Vt,$,ct,Ut,ie,Wt)}}function Ns(D,$,ct,ht,tt,At){D.onBeforeRender(b,$,ct,ht,tt,At),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(b,$,ct,ht,D,At),tt.transparent===!0&&tt.side===yi&&tt.forceSinglePass===!1?(tt.side=oi,tt.needsUpdate=!0,b.renderBufferDirect(ct,$,ht,tt,D,At),tt.side=Rs,tt.needsUpdate=!0,b.renderBufferDirect(ct,$,ht,tt,D,At),tt.side=yi):b.renderBufferDirect(ct,$,ht,tt,D,At),D.onAfterRender(b,$,ct,ht,tt,At)}function Ei(D,$,ct){$.isScene!==!0&&($=Ct);const ht=Gt.get(D),tt=y.state.lights,At=y.state.shadowsArray,Ft=tt.state.version,Vt=vt.getParameters(D,tt.state,At,$,ct),Ut=vt.getProgramCacheKey(Vt);let Wt=ht.programs;ht.environment=D.isMeshStandardMaterial?$.environment:null,ht.fog=$.fog,ht.envMap=(D.isMeshStandardMaterial?Je:Ze).get(D.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Wt===void 0&&(D.addEventListener("dispose",yt),Wt=new Map,ht.programs=Wt);let ie=Wt.get(Ut);if(ie!==void 0){if(ht.currentProgram===ie&&ht.lightsStateVersion===Ft)return qa(D,Vt),ie}else Vt.uniforms=vt.getUniforms(D),D.onBeforeCompile(Vt,b),ie=vt.acquireProgram(Vt,Ut),Wt.set(Ut,ie),ht.uniforms=Vt.uniforms;const ee=ht.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ee.clippingPlanes=Dt.uniform),qa(D,Vt),ht.needsLights=Jl(D),ht.lightsStateVersion=Ft,ht.needsLights&&(ee.ambientLightColor.value=tt.state.ambient,ee.lightProbe.value=tt.state.probe,ee.directionalLights.value=tt.state.directional,ee.directionalLightShadows.value=tt.state.directionalShadow,ee.spotLights.value=tt.state.spot,ee.spotLightShadows.value=tt.state.spotShadow,ee.rectAreaLights.value=tt.state.rectArea,ee.ltc_1.value=tt.state.rectAreaLTC1,ee.ltc_2.value=tt.state.rectAreaLTC2,ee.pointLights.value=tt.state.point,ee.pointLightShadows.value=tt.state.pointShadow,ee.hemisphereLights.value=tt.state.hemi,ee.directionalShadowMap.value=tt.state.directionalShadowMap,ee.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ee.spotShadowMap.value=tt.state.spotShadowMap,ee.spotLightMatrix.value=tt.state.spotLightMatrix,ee.spotLightMap.value=tt.state.spotLightMap,ee.pointShadowMap.value=tt.state.pointShadowMap,ee.pointShadowMatrix.value=tt.state.pointShadowMatrix),ht.currentProgram=ie,ht.uniformsList=null,ie}function Us(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=Wc.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function qa(D,$){const ct=Gt.get(D);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function Ql(D,$,ct,ht,tt){$.isScene!==!0&&($=Ct),ue.resetTextureUnits();const At=$.fog,Ft=ht.isMeshStandardMaterial?$.environment:null,Vt=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Ro,Ut=(ht.isMeshStandardMaterial?Je:Ze).get(ht.envMap||Ft),Wt=ht.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ie=!!ct.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ee=!!ct.morphAttributes.position,Me=!!ct.morphAttributes.normal,Be=!!ct.morphAttributes.color;let nn=Ga;ht.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(nn=b.toneMapping);const ze=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ne=ze!==void 0?ze.length:0,ne=Gt.get(ht),Pe=y.state.lights;if(dt===!0&&(nt===!0||D!==w)){const ln=D===w&&ht.id===C;Dt.setState(ht,D,ln)}let xe=!1;ht.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Pe.state.version||ne.outputColorSpace!==Vt||tt.isBatchedMesh&&ne.batching===!1||!tt.isBatchedMesh&&ne.batching===!0||tt.isBatchedMesh&&ne.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&ne.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&ne.instancing===!1||!tt.isInstancedMesh&&ne.instancing===!0||tt.isSkinnedMesh&&ne.skinning===!1||!tt.isSkinnedMesh&&ne.skinning===!0||tt.isInstancedMesh&&ne.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&ne.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&ne.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&ne.instancingMorph===!1&&tt.morphTexture!==null||ne.envMap!==Ut||ht.fog===!0&&ne.fog!==At||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==Dt.numPlanes||ne.numIntersection!==Dt.numIntersection)||ne.vertexAlphas!==Wt||ne.vertexTangents!==ie||ne.morphTargets!==ee||ne.morphNormals!==Me||ne.morphColors!==Be||ne.toneMapping!==nn||ne.morphTargetsCount!==Ne)&&(xe=!0):(xe=!0,ne.__version=ht.version);let Mn=ne.currentProgram;xe===!0&&(Mn=Ei(ht,$,tt));let li=!1,Ue=!1,Wa=!1;const $e=Mn.getUniforms(),Yn=ne.uniforms;if(Pt.useProgram(Mn.program)&&(li=!0,Ue=!0,Wa=!0),ht.id!==C&&(C=ht.id,Ue=!0),li||w!==D){Pt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),$e.setValue(H,"projectionMatrix",D.projectionMatrix),$e.setValue(H,"viewMatrix",D.matrixWorldInverse);const Vn=$e.map.cameraPosition;Vn!==void 0&&Vn.setValue(H,Tt.setFromMatrixPosition(D.matrixWorld)),$t.logarithmicDepthBuffer&&$e.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&$e.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,Ue=!0,Wa=!0)}if(tt.isSkinnedMesh){$e.setOptional(H,tt,"bindMatrix"),$e.setOptional(H,tt,"bindMatrixInverse");const ln=tt.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),$e.setValue(H,"boneTexture",ln.boneTexture,ue))}tt.isBatchedMesh&&($e.setOptional(H,tt,"batchingTexture"),$e.setValue(H,"batchingTexture",tt._matricesTexture,ue),$e.setOptional(H,tt,"batchingIdTexture"),$e.setValue(H,"batchingIdTexture",tt._indirectTexture,ue),$e.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&$e.setValue(H,"batchingColorTexture",tt._colorsTexture,ue));const pn=ct.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&wt.update(tt,ct,Mn),(Ue||ne.receiveShadow!==tt.receiveShadow)&&(ne.receiveShadow=tt.receiveShadow,$e.setValue(H,"receiveShadow",tt.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Yn.envMap.value=Ut,Yn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&$.environment!==null&&(Yn.envMapIntensity.value=$.environmentIntensity),Ue&&($e.setValue(H,"toneMappingExposure",b.toneMappingExposure),ne.needsLights&&lf(Yn,Wa),At&&ht.fog===!0&&Mt.refreshFogUniforms(Yn,At),Mt.refreshMaterialUniforms(Yn,ht,Z,rt,y.state.transmissionRenderTarget[D.id]),Wc.upload(H,Us(ne),Yn,ue)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Wc.upload(H,Us(ne),Yn,ue),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&$e.setValue(H,"center",tt.center),$e.setValue(H,"modelViewMatrix",tt.modelViewMatrix),$e.setValue(H,"normalMatrix",tt.normalMatrix),$e.setValue(H,"modelMatrix",tt.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const ln=ht.uniformsGroups;for(let Vn=0,vr=ln.length;Vn<vr;Vn++){const Zi=ln[Vn];de.update(Zi,Mn),de.bind(Zi,Mn)}}return Mn}function lf(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function Jl(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(D,$,ct){const ht=Gt.get(D);ht.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),Gt.get(D.texture).__webglTexture=$,Gt.get(D.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:ct,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){const ct=Gt.get(D);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0};const Oo=H.createFramebuffer();this.setRenderTarget=function(D,$=0,ct=0){F=D,L=$,O=ct;let ht=!0,tt=null,At=!1,Ft=!1;if(D){const Ut=Gt.get(D);if(Ut.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(H.FRAMEBUFFER,null),ht=!1;else if(Ut.__webglFramebuffer===void 0)ue.setupRenderTarget(D);else if(Ut.__hasExternalTextures)ue.rebindTextures(D,Gt.get(D.texture).__webglTexture,Gt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ee=D.depthTexture;if(Ut.__boundDepthTexture!==ee){if(ee!==null&&Gt.has(ee)&&(D.width!==ee.image.width||D.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(D)}}const Wt=D.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ft=!0);const ie=Gt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ie[$])?tt=ie[$][ct]:tt=ie[$],At=!0):D.samples>0&&ue.useMultisampledRTT(D)===!1?tt=Gt.get(D).__webglMultisampledFramebuffer:Array.isArray(ie)?tt=ie[ct]:tt=ie,I.copy(D.viewport),Q.copy(D.scissor),st=D.scissorTest}else I.copy(Nt).multiplyScalar(Z).floor(),Q.copy(ae).multiplyScalar(Z).floor(),st=Se;if(ct!==0&&(tt=Oo),Pt.bindFramebuffer(H.FRAMEBUFFER,tt)&&ht&&Pt.drawBuffers(D,tt),Pt.viewport(I),Pt.scissor(Q),Pt.setScissorTest(st),At){const Ut=Gt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ut.__webglTexture,ct)}else if(Ft){const Ut=$;for(let Wt=0;Wt<D.textures.length;Wt++){const ie=Gt.get(D.textures[Wt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Wt,ie.__webglTexture,ct,Ut)}}else if(D!==null&&ct!==0){const Ut=Gt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ut.__webglTexture,ct)}C=-1},this.readRenderTargetPixels=function(D,$,ct,ht,tt,At,Ft,Vt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ut=Ut[Ft]),Ut){Pt.bindFramebuffer(H.FRAMEBUFFER,Ut);try{const Wt=D.textures[Vt],ie=Wt.format,ee=Wt.type;if(!$t.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-ht&&ct>=0&&ct<=D.height-tt&&(D.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Vt),H.readPixels($,ct,ht,tt,Qt.convert(ie),Qt.convert(ee),At))}finally{const Wt=F!==null?Gt.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(H.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(D,$,ct,ht,tt,At,Ft,Vt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Gt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ft!==void 0&&(Ut=Ut[Ft]),Ut)if($>=0&&$<=D.width-ht&&ct>=0&&ct<=D.height-tt){Pt.bindFramebuffer(H.FRAMEBUFFER,Ut);const Wt=D.textures[Vt],ie=Wt.format,ee=Wt.type;if(!$t.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Me=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.bufferData(H.PIXEL_PACK_BUFFER,At.byteLength,H.STREAM_READ),D.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Vt),H.readPixels($,ct,ht,tt,Qt.convert(ie),Qt.convert(ee),0);const Be=F!==null?Gt.get(F).__webglFramebuffer:null;Pt.bindFramebuffer(H.FRAMEBUFFER,Be);const nn=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await pT(H,nn,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Me),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,At),H.deleteBuffer(Me),H.deleteSync(nn),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,ct=0){const ht=Math.pow(2,-ct),tt=Math.floor(D.image.width*ht),At=Math.floor(D.image.height*ht),Ft=$!==null?$.x:0,Vt=$!==null?$.y:0;ue.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,ct,0,0,Ft,Vt,tt,At),Pt.unbindTexture()};const Ls=H.createFramebuffer(),uf=H.createFramebuffer();this.copyTextureToTexture=function(D,$,ct=null,ht=null,tt=0,At=null){At===null&&(tt!==0?(ql("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=tt,tt=0):At=0);let Ft,Vt,Ut,Wt,ie,ee,Me,Be,nn;const ze=D.isCompressedTexture?D.mipmaps[At]:D.image;if(ct!==null)Ft=ct.max.x-ct.min.x,Vt=ct.max.y-ct.min.y,Ut=ct.isBox3?ct.max.z-ct.min.z:1,Wt=ct.min.x,ie=ct.min.y,ee=ct.isBox3?ct.min.z:0;else{const pn=Math.pow(2,-tt);Ft=Math.floor(ze.width*pn),Vt=Math.floor(ze.height*pn),D.isDataArrayTexture?Ut=ze.depth:D.isData3DTexture?Ut=Math.floor(ze.depth*pn):Ut=1,Wt=0,ie=0,ee=0}ht!==null?(Me=ht.x,Be=ht.y,nn=ht.z):(Me=0,Be=0,nn=0);const Ne=Qt.convert($.format),ne=Qt.convert($.type);let Pe;$.isData3DTexture?(ue.setTexture3D($,0),Pe=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ue.setTexture2DArray($,0),Pe=H.TEXTURE_2D_ARRAY):(ue.setTexture2D($,0),Pe=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);const xe=H.getParameter(H.UNPACK_ROW_LENGTH),Mn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),li=H.getParameter(H.UNPACK_SKIP_PIXELS),Ue=H.getParameter(H.UNPACK_SKIP_ROWS),Wa=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,ze.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ze.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Wt),H.pixelStorei(H.UNPACK_SKIP_ROWS,ie),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ee);const $e=D.isDataArrayTexture||D.isData3DTexture,Yn=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){const pn=Gt.get(D),ln=Gt.get($),Vn=Gt.get(pn.__renderTarget),vr=Gt.get(ln.__renderTarget);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,Vn.__webglFramebuffer),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,vr.__webglFramebuffer);for(let Zi=0;Zi<Ut;Zi++)$e&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get(D).__webglTexture,tt,ee+Zi),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Gt.get($).__webglTexture,At,nn+Zi)),H.blitFramebuffer(Wt,ie,Ft,Vt,Me,Be,Ft,Vt,H.DEPTH_BUFFER_BIT,H.NEAREST);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||Gt.has(D)){const pn=Gt.get(D),ln=Gt.get($);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,Ls),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,uf);for(let Vn=0;Vn<Ut;Vn++)$e?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pn.__webglTexture,tt,ee+Vn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pn.__webglTexture,tt),Yn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ln.__webglTexture,At,nn+Vn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ln.__webglTexture,At),tt!==0?H.blitFramebuffer(Wt,ie,Ft,Vt,Me,Be,Ft,Vt,H.COLOR_BUFFER_BIT,H.NEAREST):Yn?H.copyTexSubImage3D(Pe,At,Me,Be,nn+Vn,Wt,ie,Ft,Vt):H.copyTexSubImage2D(Pe,At,Me,Be,Wt,ie,Ft,Vt);Pt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Yn?D.isDataTexture||D.isData3DTexture?H.texSubImage3D(Pe,At,Me,Be,nn,Ft,Vt,Ut,Ne,ne,ze.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(Pe,At,Me,Be,nn,Ft,Vt,Ut,Ne,ze.data):H.texSubImage3D(Pe,At,Me,Be,nn,Ft,Vt,Ut,Ne,ne,ze):D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,At,Me,Be,Ft,Vt,Ne,ne,ze.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,At,Me,Be,ze.width,ze.height,Ne,ze.data):H.texSubImage2D(H.TEXTURE_2D,At,Me,Be,Ft,Vt,Ne,ne,ze);H.pixelStorei(H.UNPACK_ROW_LENGTH,xe),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Mn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,li),H.pixelStorei(H.UNPACK_SKIP_ROWS,Ue),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Wa),At===0&&$.generateMipmaps&&H.generateMipmap(Pe),Pt.unbindTexture()},this.initRenderTarget=function(D){Gt.get(D).__webglFramebuffer===void 0&&ue.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ue.setTextureCube(D,0):D.isData3DTexture?ue.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ue.setTexture2DArray(D,0):ue.setTexture2D(D,0),Pt.unbindTexture()},this.resetState=function(){L=0,O=0,F=null,Pt.reset(),Bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const rr=12;let om=72,Hy=84;const Vy="./media/";function UR(o){return new Promise((e,i)=>{const s=new Image;s.decoding="async",s.onload=()=>e(s),s.onerror=()=>i(new Error(`failed to load ${o}`)),s.src=o})}async function LR(){const o=await fetch(`${Vy}manifest.json`);if(!o.ok)throw new Error("media/manifest.json missing");return await o.json()}async function OR(o,e){const i=await LR();let s=0,l=0;const u=()=>e(++l/Math.max(1,s)),h=L=>(s++,UR(`${Vy}${L}`).then(O=>(u(),O))),d=(L,O)=>h(L).then(F=>{const C=new Fn(F),w=O!=="depth";return C.colorSpace=w?Bn:Fa,C.anisotropy=w?Math.min(8,o):1,C.generateMipmaps=w,C.minFilter=w?ua:Oi,C.wrapS=C.wrapT=O==="repeat"?Zc:Ha,C.needsUpdate=!0,C}),v=window.innerWidth<760,p=async L=>{const[O,F]=await Promise.all([d(v&&L.mobile?L.mobile:L.color,"color"),d(L.depth,"depth")]);return{map:O,depth:F,info:L}},g=[...i.bits,...i.flakes],[m,_,S,T,E]=await Promise.all([Promise.all(i.whole.map(p)),Promise.all(i.torn.map(L=>L?Promise.all([p(L.halves[0]),p(L.halves[1])]):Promise.resolve(null))),Promise.all(i.top.map(p)),Promise.all(i.cream.map(L=>d(v&&L.mobile?L.mobile:L.file,"repeat"))),Promise.all(g.map(L=>h(L.file)))]),M=v?128:256;om=rr*i.bits.length,Hy=om+rr;const y=rr*g.length,U=new Uint8Array(M*M*4*y),N=document.createElement("canvas");N.width=M,N.height=M*rr;const b=N.getContext("2d",{willReadFrequently:!0});E.forEach((L,O)=>{b.clearRect(0,0,N.width,N.height),b.drawImage(L,0,0,M,M*rr),U.set(b.getImageData(0,0,M,M*rr).data,O*M*M*4*rr)});const z=new Mm(U,M,M,y);return z.format=zi,z.type=ha,z.colorSpace=Bn,z.generateMipmaps=!0,z.minFilter=ua,z.magFilter=Oi,z.wrapS=z.wrapT=Ha,z.needsUpdate=!0,{manifest:i,whole:m,torn:_,top:S,cream:T,atlas:z,flakeImgs:E.slice(i.bits.length)}}const wm=30,tf=12,zR=Math.tan(Jc.degToRad(wm/2));function lm(o,e){const i=2*tf*zR,s=o/Math.max(1,e);return{visH:i,visW:i*s,aspect:s,mobile:o<760||s<.85,w:o,h:e}}function PR(o,e){const i=(tf-e)/tf;return{hw:o.visW/2*i,hh:o.visH/2*i}}function Gy(){const o=new xi(wm,1,.1,100);return o.position.set(0,0,tf),o}const Rm=(o,e,i=wm)=>2*Math.tan(Jc.degToRad(i/2))/(o*e);function Hc(o,e){o.traverse(i=>{const s=i.material;s&&(s.stencilWrite=e!==0,s.stencilRef=1,s.stencilFuncMask=255,s.stencilWriteMask=e===1?255:0,s.stencilFunc=e===2?XE:am,s.stencilFail=Ia,s.stencilZFail=e===1?ix:Ia,s.stencilZPass=e===1?ix:Ia)})}function IR(o,e,i,s,l,u={}){const h=ef(o),d=je[s].bitSize,v=[],p=Math.round(e*.2),g=Math.round(e*.3),m=u.keepOut??.3,_=u.cx??0;for(let S=0;S<e;S++){const T=S<p?0:S<p+g?2:1;let E=0,M=0,y=0;for(let L=0;L<40;L++){if(T===0)y=3.2+h()*3,E=(S%2?-1:1)*(.6+h()*.36),M=(h()*2-1)*.9;else if(T===1){y=h()<.6?1.2+h()*1.4:-1.4-h()*1.2;const F=h()<.5?-1:1;E=_+F*(m+h()*(.9-m)),M=(h()*2-1)*.84}else y=-3-h()*3,E=(h()*2-1)*.95,M=(h()*2-1)*.9;if(!(T!==2&&Math.abs(E)>.97||T!==2&&(u.avoid??[]).some(([F,C,w,I])=>E>F&&E<w&&M>C&&M<I)))break}const{hw:U,hh:N}=PR(i,y),b=Math.floor(h()*12),z=d[b]*l*(T===0?1.3:T===2?.7:1)*(.85+h()*.3);v.push({x:E*U,y:M*N,z:y,size:z,spin:h()*Math.PI*2,spinV:(h()-.5)*.45,tx:(h()-.5)*.7,ty:(h()-.5)*.7,ph:h()*100,cell:b})}return v}function BR(o,e,i,s){if(i.x=o.x+Math.sin(e*.55+o.ph)*.08,i.y=o.y+Math.sin(e*.7+o.ph*1.3)*.11,i.z=o.z+Math.sin(e*.4+o.ph*.7)*.08,s){const l=i.x-s.x,u=i.y-s.y,h=l*l+u*u,d=Math.exp(-h/1.4)*.55,v=Math.sqrt(h)||1;i.x+=l/v*d,i.y+=u/v*d}i.size=o.size,i.spin=o.spin+e*o.spinV,i.tx=o.tx+Math.sin(e*.8+o.ph)*.25,i.ty=o.ty+Math.cos(e*.6+o.ph)*.25,i.alpha=1,i.blur=0,i.stretch=0}const Zl=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
// integer hash for lattice noise: a float hash can evaluate a corner (i + 1) a hair differently from the
// neighbouring cell's floor(p) on D3D, which tears the noise along every cell edge. Integer maths is exact.
float hi21(ivec2 c){ uvec2 q = uvec2(c)*uvec2(1597334673u, 3812015801u); uint n = (q.x ^ q.y)*1597334673u; return float(n >> 8)*(1.0/16777215.0); }
float vnoise(vec2 p){ vec2 fl = floor(p); ivec2 i = ivec2(fl); vec2 f = p - fl; vec2 u = f*f*f*(f*(f*6.0 - 15.0) + 10.0);
  return mix(mix(hi21(i), hi21(i + ivec2(1, 0)), u.x), mix(hi21(i + ivec2(0, 1)), hi21(i + ivec2(1, 1)), u.x), u.y); }
float fbm3(vec2 p){ float s = 0.5*vnoise(p); p = p*2.03 + 7.1; s += 0.25*vnoise(p); p = p*2.03 + 7.1; s += 0.125*vnoise(p); return s/0.875; }
`,Xy=`
${Zl}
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
`,FR=`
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
${Zl}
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
`,HR=`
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
${Zl}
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
`,Qx=new Map;function VR(o,e){const i=`${o}x${e}`;let s=Qx.get(i);return s||Qx.set(i,s=new Ii(1,1,o,e)),s}const of={blending:uy,blendSrc:jc,blendDst:Fl,blendSrcAlpha:cy,blendDstAlpha:Fl},ky=new at(-.42,.55,.72).normalize();class fr{constructor(e,i=.32,s){X(this,"mesh");X(this,"material");X(this,"uniforms");X(this,"aspect");X(this,"height",1);X(this,"width",1);X(this,"amp",1);X(this,"ampScale");this.aspect=e.info.aspect,this.ampScale=i;const l=s??VR(this.aspect>=1?200:Math.round(200*this.aspect),this.aspect>=1?Math.round(200/this.aspect):200);this.uniforms={uMap:{value:e.map},uDepth:{value:e.depth},uSize:{value:new _e(1,1)},uAmp:{value:1},uTime:{value:0},uBlur:{value:0},uOpacity:{value:1},uLight:{value:ky.clone()},uKey:{value:new he(1,1,1)},uRim:{value:new he(1,1,1)},uRimStr:{value:.3},uRelight:{value:1},uPx:{value:.001},uSweep:{value:-1},uDust:{value:0},uSeam:{value:new Qe(0,.5,.02,0)},uCrumb:{value:new he("#f2dfae")},uGrade:{value:0}},this.material=new Wn({uniforms:this.uniforms,vertexShader:FR,fragmentShader:HR,alphaToCoverage:!0,side:yi,...of}),this.mesh=new fn(l,this.material),this.mesh.frustumCulled=!1}setHeight(e){this.height=e,this.width=e*this.aspect,this.amp=e*this.ampScale,this.uniforms.uSize.value.set(this.width,this.height),this.uniforms.uAmp.value=this.amp}set opacity(e){this.uniforms.uOpacity.value=e,this.mesh.visible=e>.004}seam(e,i=.5,s=.018){this.uniforms.uSeam.value.set(e,i,s,0)}}const GR=`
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
`,XR=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }
`;class qy{constructor(e){X(this,"mesh");X(this,"uniforms");this.uniforms={uMap:{value:e},uColor:{value:new he("#000")},uOpacity:{value:.25},uBlur:{value:4.5},uSpread:{value:1.18}};const i=new Wn({uniforms:this.uniforms,vertexShader:XR,fragmentShader:GR,transparent:!0,depthWrite:!1,depthTest:!0});this.mesh=new fn(new Ii(1,1),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-5}fit(e){const i=this.uniforms.uSpread.value;this.mesh.scale.set(e.width*i,e.height*i,1)}}const kR=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,qR=`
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
${Xy}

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
`;class Jx{constructor(e){X(this,"mesh");X(this,"uniforms");this.uniforms={uRes:{value:new _e(1,1)},uTime:{value:0},uC0:{value:new he},uC1:{value:new he},uRim:{value:new he},uDark:{value:0},uPastry:{value:new Qe(.5,.45,.2,.12)},uMouse:{value:new _e},uWord:{value:e},uWordOn:{value:0},uWordRect:{value:new Qe(0,.4,1,.2)},uWordCol:{value:new Qe(0,0,0,1)},uLetters:{value:new Array(12).fill(2)},uLetterN:{value:1},uWordIn:{value:1},uCapTop:{value:.86},uCapH:{value:.72},uMask:{value:0},uReveal:{value:0},uMotes:{value:0},uMoteCol:{value:new he("#fff")},uShadow:{value:1}};const i=new Wn({uniforms:this.uniforms,vertexShader:kR,fragmentShader:qR,depthTest:!1,depthWrite:!1,alphaToCoverage:!0,...of});this.mesh=new fn(new Ii(2,2),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-100}dress(e,i,s,l,u,h){this.uniforms.uC0.value.set(e),this.uniforms.uC1.value.set(i),this.uniforms.uRim.value.set(s),this.uniforms.uMoteCol.value.set(h),this.uniforms.uDark.value=l?1:0,this.uniforms.uMotes.value=u}setWord(e,i,s=1){this.uniforms.uWordOn.value=1,this.uniforms.uWord.value=e.tex;const l=this.uniforms.uLetters.value;for(let h=0;h<12;h++)l[h]=h<e.letters.length?e.letters[h]:2;this.uniforms.uLetterN.value=e.letters.length-1,this.uniforms.uCapTop.value=.5+e.capF/2,this.uniforms.uCapH.value=e.capF;const u=new he(i);this.uniforms.uWordCol.value.set(u.r,u.g,u.b,s)}}const Wy=(o,e)=>`800 condensed ${o}px ${e}`;function WR(o,e){const l=document.createElement("canvas");l.width=2560,l.height=720;const u=l.getContext("2d"),h=E=>{u.font=Wy(E,e);try{u.fontStretch="condensed",u.letterSpacing=`${(-.01*E).toFixed(1)}px`}catch{}};h(400);const d=u.measureText(o),v=u.measureText("H").actualBoundingBoxAscent||290,p=Math.min(400*2560*.96/d.width,400*720*.6/v);h(p);const g=u.measureText(o).width,m=u.measureText("H").actualBoundingBoxAscent||v*(p/400),_=(2560-g)/2;u.fillStyle="#fff",u.textBaseline="alphabetic",u.textAlign="left",u.fillText(o,_,720/2+m/2);const S=[0];for(let E=1;E<o.length;E++)S.push((_+u.measureText(o.slice(0,E)).width)/2560);S.push(1);const T=new Uy(l);return T.colorSpace=Bn,T.generateMipmaps=!0,T.minFilter=ua,T.anisotropy=4,{tex:T,letters:S,ratio:g/m,inkF:g/2560,capF:m/720,texAspect:2560/720}}const YR=`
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
`,jR=`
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
`;class Cm{constructor(e,i){X(this,"mesh");X(this,"uniforms");X(this,"max");X(this,"layer");X(this,"round");X(this,"poses");X(this,"aPos");X(this,"aRot");X(this,"aMisc");X(this,"zs");X(this,"live",[]);X(this,"v",new at);this.max=i;const s=new Ii(1,1,1,1),l=new WT;l.index=s.index,l.setAttribute("position",s.getAttribute("position")),l.setAttribute("uv",s.getAttribute("uv")),this.aPos=new up(new Float32Array(i*4),4).setUsage(Pl),this.aRot=new up(new Float32Array(i*4),4).setUsage(Pl),this.aMisc=new up(new Float32Array(i*4),4).setUsage(Pl),l.setAttribute("iPosSize",this.aPos),l.setAttribute("iRot",this.aRot),l.setAttribute("iMisc",this.aMisc),l.instanceCount=0,this.uniforms={uAtlas:{value:e},uFocus:{value:12},uBlurScale:{value:70},uLight:{value:ky.clone()},uKey:{value:new he(1,1,1)},uRim:{value:new he(1,1,1)},uRimStr:{value:.3}};const u=new Wn({uniforms:this.uniforms,vertexShader:YR,fragmentShader:jR,transparent:!0,depthWrite:!1,side:yi});this.mesh=new fn(l,u),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,this.layer=new Float32Array(i),this.round=new Float32Array(i).fill(.5),this.poses=Array.from({length:i},()=>({x:0,y:0,z:0,size:0,spin:0,tx:0,ty:0,alpha:0,blur:0,stretch:0})),this.zs=new Float32Array(i)}assign(e,i,s){this.layer[e]=i,this.round[e]=s}commit(e,i){const s=Math.min(e,this.max);this.mesh.updateMatrixWorld();const l=i.matrixWorldInverse,u=this.live;u.length=0;for(let p=0;p<s;p++){const g=this.poses[p];g.alpha<=.004||g.size<=0||(this.v.set(g.x,g.y,g.z).applyMatrix4(this.mesh.matrixWorld).applyMatrix4(l),this.zs[p]=this.v.z,u.push(p))}u.sort((p,g)=>this.zs[p]-this.zs[g]);const h=this.aPos.array,d=this.aRot.array,v=this.aMisc.array;for(let p=0;p<u.length;p++){const g=u[p],m=this.poses[g];h[p*4]=m.x,h[p*4+1]=m.y,h[p*4+2]=m.z,h[p*4+3]=m.size,d[p*4]=m.spin,d[p*4+1]=m.tx,d[p*4+2]=m.ty,d[p*4+3]=this.layer[g],v[p*4]=m.alpha,v[p*4+1]=m.blur,v[p*4+2]=this.round[g],v[p*4+3]=m.stretch}this.mesh.geometry.instanceCount=u.length,this.mesh.visible=u.length>0,this.aPos.needsUpdate=this.aRot.needsUpdate=this.aMisc.needsUpdate=!0,this.aPos.clearUpdateRanges(),this.aRot.clearUpdateRanges(),this.aMisc.clearUpdateRanges(),this.aPos.addUpdateRange(0,Math.max(4,u.length*4)),this.aRot.addUpdateRange(0,Math.max(4,u.length*4)),this.aMisc.addUpdateRange(0,Math.max(4,u.length*4))}}class Yy{constructor(e,i=160){X(this,"bits");X(this,"f",[]);X(this,"n",0);X(this,"r",ef(7));X(this,"gravity",9);this.bits=new Cm(e,i),this.bits.mesh.renderOrder=8;for(let s=0;s<i;s++)this.f.push({x:0,y:0,z:0,vx:0,vy:0,vz:0,spin:0,spinV:0,tx:0,ty:0,txV:0,tyV:0,size:0,age:1,life:0,floor:-1/0})}get active(){return this.n}spawn(e,i,s,l,u={}){const h=this.r,d=u.speed??3,v=u.up??1.5,p=u.bias??0,g=u.size??.3,m=u.life??1.6,_=u.crumbs??.4,[S,T,E]=u.jitter??[.1,.1,.1],[M,y]=u.dir??[0,1];for(let U=0;U<e;U++){if(this.n>=this.bits.max){let w=0;for(let I=1;I<this.n;I++)this.f[I].age/this.f[I].life>this.f[w].age/this.f[w].life&&(w=I);this.f[w]=this.f[this.n-1],this.n--}const N=this.n++,b=this.f[N],z=h()*Math.PI*2,L=d*(.35+h()*.85);let O=Math.cos(z),F=Math.sin(z);O=O*(1-p)+M*p,F=F*(1-p)+y*p,b.x=i+(h()*2-1)*S,b.y=s+(h()*2-1)*T,b.z=l+(h()*2-1)*E,b.vx=O*L,b.vy=F*L+v*(.5+h()),b.vz=(h()*2-1)*L*.7,b.spin=h()*6.28,b.spinV=(h()*2-1)*9,b.tx=h()*6.28,b.ty=h()*6.28,b.txV=(h()*2-1)*7,b.tyV=(h()*2-1)*7;const C=h()<_;b.size=g*(C?.45+h()*.4:.6+h()*.7),b.age=0,b.life=m*(.7+h()*.6),b.floor=u.floor??-1/0,this.bits.assign(N,(C?Hy:om)+Math.floor(h()*12),C?.55:.25)}}clear(){this.n=0}update(e,i){const s=this.gravity;for(let l=0;l<this.n;l++){const u=this.f[l];if(u.age+=e,u.age>=u.life){const p=this.n-1;this.f[l]=this.f[p],this.f[p]=u,this.bits.layer[l]=this.bits.layer[p],this.bits.round[l]=this.bits.round[p],this.n--,l--;continue}const h=Math.exp(-e*1.6);u.vx*=h,u.vz*=h,u.vy=u.vy*Math.exp(-e*.6)-s*e,u.x+=u.vx*e,u.y+=u.vy*e,u.z+=u.vz*e,u.y<u.floor&&(u.y=u.floor,u.vy=Math.abs(u.vy)*.2,u.vx*=.5,u.vz*=.5,u.spinV*=.6,u.txV*=.4,u.tyV*=.4),u.spin+=u.spinV*e,u.tx+=u.txV*e,u.ty+=u.tyV*e;const d=this.bits.poses[l];d.x=u.x,d.y=u.y,d.z=u.z,d.size=u.size,d.spin=u.spin,d.tx=u.tx,d.ty=u.ty;const v=u.age/u.life;d.alpha=Math.min(1,u.age*20)*(1-Math.max(0,(v-.75)/.25)),d.blur=0,d.stretch=Math.min(.5,Math.abs(u.vy)*.02)}this.bits.commit(this.n,i)}}const _o=3,um=2,So=2.3,Mo=1.55,Tn=.07,Dl=.62,$x=.42,qn=_o*So,In=um*Mo,ZR=new at(-.4,.9,.45).normalize(),KR=`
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
`,QR=`
uniform vec3 uKeyDir;
uniform vec3 uTint;
uniform float uKind;       // 0 card, 1 floor (compartment AO), 2 lid top (printed), 3 counter, 4 wax
uniform sampler2D uPrint;
uniform vec4 uShadow;      // counter: box centre x, z, half w, half d
uniform float uLidShadow;
uniform float uSeal;
uniform vec4 uVp;          // counter: this stage's viewport in drawing-buffer px (x, y from the bottom, w, h)
uniform vec3 uPaper;       // counter: the page colour around the stage
${Zl}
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
    vec2 cell = vec2(${So.toFixed(3)}, ${Mo.toFixed(3)});
    vec2 f = mod(q + vec2(${(qn/2).toFixed(3)}, ${(In/2).toFixed(3)}), cell) - cell*0.5;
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
`;class JR{constructor(e){X(this,"camera",new xi(30,1,.1,200));X(this,"scene",new hr);X(this,"dpr",1);X(this,"lid",new Pi);X(this,"seal");X(this,"pieces",new Array(nf).fill(null));X(this,"leaving",[]);X(this,"assets");X(this,"burst");X(this,"ray",new jT);X(this,"plane",new Ba(new at(0,1,0),-2.2));X(this,"v",new at);X(this,"view",{x:0,y:0,w:1,h:1});X(this,"sealT",-1);X(this,"time",0);X(this,"mats",[]);this.assets=e;const i=(S,T,E={})=>{const M=new Wn({uniforms:{uKeyDir:{value:ZR.clone()},uTint:{value:new he(T)},uKind:{value:S},uPrint:{value:null},uShadow:{value:new Qe(0,0,qn/2,In/2)},uLidShadow:{value:0},uSeal:{value:0},uVp:{value:new Qe(0,0,1,1)},uPaper:{value:new he(Xe.paper)},...E},vertexShader:KR,fragmentShader:QR,side:yi});return this.mats.push(M),M},s=i(0,"#efe3cd"),l=i(0,"#e9dcc3"),u=i(1,"#e6d7bb"),h=new fn(new Ii(60,60),i(3,Xe.paper));h.rotation.x=-Math.PI/2,h.position.y=-.001,this.scene.add(h);const d=new fn(new Ii(qn,In),u);d.rotation.x=-Math.PI/2,d.position.y=.02,this.scene.add(d);const v=(S,T,E,M,y,U)=>{const N=new fn(new ws(S,T,E),U);return N.position.set(M,T/2,y),this.scene.add(N),N};v(qn+Tn*2,Dl,Tn,0,In/2+Tn/2,s),v(qn+Tn*2,Dl,Tn,0,-In/2-Tn/2,s),v(Tn,Dl,In,qn/2+Tn/2,0,s),v(Tn,Dl,In,-qn/2-Tn/2,0,s);for(let S=1;S<_o;S++)v(.035,$x,In,-qn/2+S*So,0,l);for(let S=1;S<um;S++)v(qn,$x,.035,0,-In/2+S*Mo,l);const p=this.printTexture(),g=i(2,"#f1e6d1",{uPrint:{value:p}}),m=new fn(new ws(qn+Tn*2+.04,.05,In+Tn*2+.04),[s,s,g,l,s,s]);m.position.set(0,.025,(In+Tn*2)/2+.02);const _=new fn(new ws(qn+Tn*2+.04,.22,.04),s);_.position.set(0,-.08,In+Tn*2+.04),this.lid.add(m,_),this.lid.position.set(0,Dl,-In/2-Tn),this.scene.add(this.lid),this.seal=new fn(new bm(.5,.52,.08,48,1),i(4,"#7a0c12")),this.seal.position.set(0,.07,In+Tn*2-.25),this.lid.add(this.seal),this.burst=new Yy(e.atlas,120),this.scene.add(this.burst.bits.mesh)}printTexture(){const i=Math.round(1400*(In+Tn*2)/(qn+Tn*2)),s=document.createElement("canvas");s.width=1400,s.height=i;const l=s.getContext("2d");l.clearRect(0,0,1400,i),l.fillStyle=Xe.ink;const u=1400/2,h=i*.22;l.beginPath(),l.ellipse(u,h,92,58,0,0,Math.PI*2),l.ellipse(u,h,30,19,0,0,Math.PI*2),l.fill("evenodd"),l.textAlign="center",l.font='800 condensed 150px "Bricolage Grotesque", sans-serif';try{l.fontStretch="condensed"}catch{}l.fillText(Xe.name,1400/2,i*.5),l.font='italic 46px "Instrument Serif", serif',l.fillText("freshly cut, freshly baked, freshly glazed",1400/2,i*.61),l.font='500 24px "JetBrains Mono", monospace',l.fillText("DONUTS · BLAINE, MINNESOTA",1400/2,i*.695);const d=new Uy(s);return d.colorSpace=Bn,d.anisotropy=8,d}slotPos(e,i=new at){const s=e%_o,l=Math.floor(e/_o);return i.set(-qn/2+(s+.5)*So,.05,-In/2+(l+.5)*Mo)}hitSlot(e,i){const s=this.view,l=new _e((e-s.x)/s.w*2-1,-((i-s.y)/s.h*2-1));this.ray.setFromCamera(l,this.camera);const u=new at;if(!this.ray.ray.intersectPlane(new Ba(new at(0,1,0),-.1),u))return-1;const h=Math.floor((u.x+qn/2)/So),d=Math.floor((u.z+In/2)/Mo);return h<0||h>=_o||d<0||d>=um?-1:d*_o+h}makePiece(e,i){const s=new fr(this.assets.top[e],.16),l=s.aspect;s.setHeight(Math.min(Mo*.82,So*.84/l)),s.uniforms.uRim.value.set(je[e].rim),s.uniforms.uDust.value=je[e].dust*.8,s.uniforms.uRelight.value=.6;const u=new Pi;return s.mesh.rotation.x=-Math.PI/2,u.add(s.mesh),this.scene.add(u),{k:e,relief:s,g:u,from:i.clone(),t0:this.time,state:"fly",spin:(Math.random()*2-1)*2.4}}worldFromClient(e,i){if(e<0||i<this.view.y-40||i>this.view.y+this.view.h+40)return new at(qn*.9,3.2,-1);const s=this.view,l=new _e((e-s.x)/s.w*2-1,-((i-s.y)/s.h*2-1));this.ray.setFromCamera(l,this.camera);const u=new at;return this.ray.ray.intersectPlane(this.plane,u)||u.set(0,2.2,4),u}frame(e,i,s,l){this.time=e,this.view=s;const u=s.w/s.h;this.camera.aspect=u,this.camera.updateProjectionMatrix();const h=xt.pointer,d=xt.box.lid,v=Math.max(13.5,(qn+1.6)/(.536*u)+1.5)*ri(1,.94,d),p=Jc.degToRad(ri(52,60,d)+h.y*2),g=Jc.degToRad(h.x*4);this.camera.position.set(Math.sin(g)*Math.cos(p)*v,Math.sin(p)*v,Math.cos(g)*Math.cos(p)*v+.6),this.camera.lookAt(0,.3,.3+d*.9);const m=l.getPixelRatio();for(const b of this.mats)b.uniforms.uVp.value.set(s.x*m,(window.innerHeight-s.y-s.h)*m,s.w*m,s.h*m);for(;xt.box.flights.length;){const b=xt.box.flights.shift(),z=this.pieces[b.slot];z&&this.leaving.push({...z,state:"out",t0:e}),this.pieces[b.slot]=this.makePiece(b.k,this.worldFromClient(b.x,b.y))}for(;xt.box.removals.length;){const b=xt.box.removals.shift(),z=this.pieces[b.slot];z&&(this.leaving.push({...z,state:"out",t0:e}),this.pieces[b.slot]=null)}const _=Rm(s.h,this.dpr,this.camera.fov),S=new at;this.pieces.forEach((b,z)=>{if(!b)return;this.slotPos(z,S);const L=e-b.t0,O=xt.reduced?1:hn(L/.75),F=zl(O),C=ri(b.from.x,S.x,F),w=ri(b.from.z,S.z,F),I=ri(b.from.y,S.y,xo(O))+Math.sin(O*Math.PI)*1.6;b.g.position.set(C,I,w),b.g.rotation.set(Math.sin(O*Math.PI)*.35,b.spin*(1-F),Math.sin(O*Math.PI)*.2);const Q=hn((L-.75)/.5),st=O>=1?Math.sin(Q*Math.PI*2.5)*Math.exp(-Q*4)*.22:0;b.g.scale.set(1+st*.5,1-st,1+st*.5),b.state==="fly"&&O>=1&&(b.state="rest",xt.box.placedAt[z]=e,xt.reduced||this.burst.spawn(12,S.x,.35,S.z,{speed:1.8,up:2.2,size:.16,jitter:[.6,.05,.4],life:1,floor:.06})),b.relief.uniforms.uPx.value=_}),this.leaving=this.leaving.filter(b=>{const z=e-b.t0,L=hn(z/.5);return b.g.position.y+=i*6*(1-L*.5),b.g.rotation.y+=i*3,b.relief.opacity=1-hm(L),L>=1?(this.scene.remove(b.g),b.relief.material.dispose(),!1):!0});const T=xt.box;T.lid+=(T.lidTarget-T.lid)*(1-Math.exp(-i*(T.lidTarget>T.lid?3.2:5))),Math.abs(T.lidTarget-T.lid)<.002&&(T.lid=T.lidTarget);const E=zl(T.lid);this.lid.rotation.x=ri(-2.05,0,E),T.lid>.995&&this.sealT<0&&(this.sealT=e),T.lid<.9&&(this.sealT=-1);const M=this.sealT<0?0:hn((e-this.sealT)/.6);T.seal=M,this.seal.visible=M>0;const y=xo(hn(M/.5)),U=M>.5?Math.sin((M-.5)/.5*Math.PI*2)*Math.exp(-((M-.5)/.5)*3)*.35:0;this.seal.position.y=.07+(1-y)*2.5,this.seal.scale.set((1+U*.6)*ri(1.3,1,y),1-U,(1+U*.6)*ri(1.3,1,y)),M>.5&&M-i/.6<=.5&&!xt.reduced&&(this.seal.getWorldPosition(this.v),this.burst.spawn(10,this.v.x,this.v.y+.1,this.v.z,{speed:1.5,up:1.6,size:.12,life:.8,crumbs:1}));const N=sn(E,.6,1)*.45;this.pieces.forEach(b=>b&&b.relief.uniforms.uKey.value.setScalar(1-N)),this.burst.update(i,this.camera),l.render(this.scene,this.camera)}}const $R=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,tC=`
uniform sampler2D uCream;
uniform vec2 uRes;
uniform vec2 uFrom;
uniform float uR;
uniform float uTime;
uniform float uRadius;    // card corner radius, px
${Zl}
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
`;class eC{constructor(e,i){X(this,"camera",Gy());X(this,"scene",new hr);X(this,"floodScene",new hr);X(this,"dpr",1);X(this,"relief");X(this,"shadow");X(this,"g",new Pi);X(this,"tilt",new Pi);X(this,"bits");X(this,"flood");X(this,"k");X(this,"hover",0);X(this,"r",0);this.k=i;const s=je[i];this.relief=new fr(e.whole[i],.34),this.relief.uniforms.uRim.value.set(s.rim),this.relief.uniforms.uRimStr.value=s.dark?.5:.3,this.relief.uniforms.uDust.value=s.dust,this.tilt.add(this.relief.mesh),this.g.add(this.tilt),this.shadow=new qy(e.whole[i].map),this.shadow.uniforms.uColor.value.set(s.dark?"#000":"#3a2208"),this.scene.add(this.shadow.mesh,this.g),this.bits=new Cm(e.atlas,6);for(let l=0;l<6;l++)this.bits.assign(l,i*12+(l*5+i)%12,s.round[(l*5+i)%12]);this.scene.add(this.bits.mesh),this.flood=new fn(new Ii(2,2),new Wn({uniforms:{uCream:{value:e.cream[i]},uRes:{value:new _e},uFrom:{value:new _e(.5,.5)},uR:{value:0},uTime:{value:0},uRadius:{value:18}},vertexShader:$R,fragmentShader:tC,transparent:!0,depthTest:!1,depthWrite:!1,...of})),this.flood.frustumCulled=!1,this.floodScene.add(this.flood)}frame(e,i,s,l){const u=xt.cards[this.k];this.hover+=(u.target-this.hover)*(1-Math.exp(-i*(u.target>this.hover?5:3.5))),i===.016&&u.hover===1&&(this.hover=1),u.hover=this.hover;const h=this.hover,d=lm(s.w,s.h);this.camera.aspect=d.aspect,this.camera.updateProjectionMatrix(),this.camera.position.set(0,0,12),this.camera.lookAt(0,0,0);const v=this.flood.material.uniforms;v.uRes.value.set(s.w,s.h),v.uFrom.value.set(hn(u.px,0,1),hn(1-u.py,0,1)),this.r=ri(this.r,h>.02?1.6:0,1-Math.exp(-i*(h>.02?2.4:4))),v.uR.value=this.r*hm(h),v.uTime.value=e;const p=d.visW*.74,g=Math.min(p/this.relief.aspect,d.visH*.36);this.relief.setHeight(g),this.relief.uniforms.uPx.value=Rm(d.h,this.dpr),this.relief.uniforms.uTime.value=e;const m=W_(h,1.4);this.g.position.set(0,ri(-d.visH*.04,d.visH*.02,m)+Math.sin(e*1.1+this.k)*.03*h,m*1.6),this.g.scale.setScalar(ri(.92,1.08,m)),this.tilt.rotation.set(-(u.py-.5)*.5*h,(u.px-.5)*.7*h,0),this.shadow.fit(this.relief),this.shadow.mesh.position.set(.1,this.g.position.y-g*.22-m*.25,-1),this.shadow.uniforms.uOpacity.value=.18+.18*h,this.shadow.uniforms.uBlur.value=3+m*2.5;for(let _=0;_<6;_++){const S=this.bits.poses[_],T=_/6*Math.PI*2+.4,E=(_%2?.56:.42)*d.visW*W_(Math.max(0,h*1.15-_*.03),1.6);S.x=Math.cos(T)*E*.9,S.y=this.g.position.y+Math.sin(T)*E*.75*d.visH/d.visW,S.z=.5+_%3*.6,S.size=je[this.k].bitSize[(_*5+this.k)%12]*g*1.4*h,S.spin=e*.4*(_%2?1:-1)+_,S.tx=Math.sin(e*.7+_)*.3,S.ty=Math.cos(e*.6+_)*.3,S.alpha=hn(h*2-.1),S.blur=0,S.stretch=0}this.bits.commit(6,this.camera),h>.005&&l.render(this.floodScene,this.camera),l.render(this.scene,this.camera)}}const nC=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`,iC=`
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
${Xy}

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
`;class aC{constructor(e){X(this,"mesh");X(this,"uniforms");this.uniforms={uRes:{value:new _e(1,1)},uTime:{value:0},uLead:{value:-1},uReveal:{value:-1},uFlowT:{value:0},uOrigin:{value:new _e(.5,.45)},uCream:{value:e},uC:{value:new he},uC2:{value:new he},uDark:{value:0}};const i=new Wn({uniforms:this.uniforms,vertexShader:nC,fragmentShader:iC,depthTest:!1,depthWrite:!1,transparent:!0,...of});this.mesh=new fn(new Ii(2,2),i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=100}dress(e,i,s,l){this.uniforms.uCream.value=e,this.uniforms.uC.value.set(i),this.uniforms.uC2.value.set(s),this.uniforms.uDark.value=l?1:0}}const Yi=14,sC=`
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
`,rC=`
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
`;class oC{constructor(e=9,i=3){X(this,"mesh");X(this,"uniforms");X(this,"list",[]);X(this,"pos");X(this,"alpha");X(this,"aPos");X(this,"aAlpha");X(this,"tmp",new at);X(this,"cam",new at);X(this,"n");this.n=e;const s=ef(i);for(let p=0;p<e;p++)this.list.push({yL:(s()*2-1)*.32,yR:(s()*2-1)*.32,w0:.012+s()*.02,snapAt:.08+s()*.34,snapped:!1,snapT:0,snapLen:0});const l=e*2*(Yi+1)*2;this.pos=new Float32Array(l*3),this.alpha=new Float32Array(l);const u=new Float32Array(l),h=new Float32Array(l),d=[];for(let p=0;p<e*2;p++)for(let g=0;g<=Yi;g++){const m=(p*(Yi+1)+g)*2;u[m]=-1,u[m+1]=1,h[m]=h[m+1]=g/Yi,g<Yi&&d.push(m,m+1,m+2,m+1,m+3,m+2)}const v=new da;this.aPos=new ti(this.pos,3).setUsage(Pl),this.aAlpha=new ti(this.alpha,1).setUsage(Pl),v.setAttribute("position",this.aPos),v.setAttribute("aSide",new ti(u,1)),v.setAttribute("aAlong",new ti(h,1)),v.setAttribute("aAlpha",this.aAlpha),v.setIndex(d),this.uniforms={uColor:{value:new he("#f2dfae")},uRim:{value:new he("#fff")}},this.mesh=new fn(v,new Wn({uniforms:this.uniforms,vertexShader:sC,fragmentShader:rC,transparent:!0,depthWrite:!1,side:yi})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6}reset(){for(const e of this.list)e.snapped=!1}update(e,i,s,l,u,h,d=1){h.getWorldPosition(this.cam);const v=new at,p=new at;let g=!1;for(let m=0;m<this.n;m++){const _=this.list[m];e(_.yL,v),i(_.yR,p),!_.snapped&&l>_.snapAt&&(_.snapped=!0,_.snapT=u,_.snapLen=v.distanceTo(p)),_.snapped&&l<_.snapAt*.3&&(_.snapped=!1);const S=v.distanceTo(p),T=l>.004?d:0;if(_.snapped){const E=u-_.snapT,M=Math.exp(-E*5)*Math.cos(E*18),y=Math.max(.15,.5+.5*M)*Math.min(_.snapLen,s*.4)*.5,U=_.w0*s*.9,N=Math.max(0,1-E/1.6);this.loose(m*2,v,p,y,U,T*N),this.loose(m*2+1,p,v,y,U,T*N)}else{const E=_.w0*s*Math.min(1.4,Math.sqrt(.05/Math.max(.02,l)))*.8,M=S*.18+s*.02;this.ribbon(m*2,v,p,0,.5,M,E,T,!0),this.ribbon(m*2+1,p,v,0,.5,M,E,T,!1)}T>0&&(g=!0)}this.aPos.needsUpdate=!0,this.aAlpha.needsUpdate=!0,this.mesh.visible=g}ribbon(e,i,s,l,u,h,d,v,p){for(let g=0;g<=Yi;g++){const m=l+(u-l)*g/Yi,_=this.tmp.lerpVectors(i,s,m);_.y-=h*4*m*(1-m);const S=1-.55*Math.sin(Math.PI*Math.min(1,m*2)*.5)**2;this.write(e,g,_,i,s,d*S,v*1)}}loose(e,i,s,l,u,h){const d=new at().subVectors(s,i).normalize();for(let v=0;v<=Yi;v++){const p=v/Yi,g=this.tmp.copy(i).addScaledVector(d,l*p);g.y-=l*.6*p*p,this.write(e,v,g,i,s,u*(1-p*.85),h*(1-p*.3))}}write(e,i,s,l,u,h,d){const v=new at().subVectors(u,l).normalize(),p=new at().subVectors(this.cam,s).normalize(),g=new at().crossVectors(v,p).normalize().multiplyScalar(h),m=(e*(Yi+1)+i)*2;this.pos[m*3]=s.x-g.x,this.pos[m*3+1]=s.y-g.y,this.pos[m*3+2]=s.z-g.z,this.pos[m*3+3]=s.x+g.x,this.pos[m*3+4]=s.y+g.y,this.pos[m*3+5]=s.z+g.z,this.alpha[m]=this.alpha[m+1]=d}}const lC=o=>1/(1+.05*Math.max(1,o));class uC{constructor(e,i){X(this,"group",new Pi);X(this,"tilt",new Pi);X(this,"whole");X(this,"halves");X(this,"halfGroups",[new Pi,new Pi]);X(this,"strands");X(this,"shadow");X(this,"synthetic");X(this,"objH",1);X(this,"closed",[new _e,new _e]);X(this,"edge",[0,0]);X(this,"gap",0);X(this,"info");X(this,"k");X(this,"sq",0);X(this,"sqV",0);this.k=i;const s=je[i];this.whole=new fr(e.whole[i],.34);const l=e.torn[i];this.info=e.manifest.torn[i],this.synthetic=!l,l?this.halves=[new fr(l[0],.34),new fr(l[1],.34)]:(this.halves=[new fr(e.whole[i],.34),new fr(e.whole[i],.34)],this.halves[0].seam(-1,.5,.02),this.halves[1].seam(1,.5,.02));for(const u of[this.whole,...this.halves])u.uniforms.uRim.value.set(s.rim),u.uniforms.uCrumb.value.set(s.crumb),u.uniforms.uRimStr.value=s.dark?.5:.3,u.uniforms.uDust.value=s.dust;this.halfGroups[0].add(this.halves[0].mesh),this.halfGroups[1].add(this.halves[1].mesh),this.strands=new oC(9,11+i),this.strands.uniforms.uColor.value.set(s.crumb),this.strands.uniforms.uRim.value.set(s.rim),this.shadow=new qy(e.whole[i].map),this.shadow.uniforms.uColor.value.set(s.dark?"#000000":"#3a2208"),this.tilt.add(this.whole.mesh),this.group.add(this.tilt)}setHeight(e){if(this.objH=e,this.whole.setHeight(e/lC(this.whole.aspect)),this.shadow.fit(this.whole),this.synthetic){for(const i of this.halves)i.setHeight(this.whole.height);this.closed[0].set(0,0),this.closed[1].set(0,0),this.edge=[0,0],this.gap=0}else{const i=this.info,s=e;this.gap=i.gap*s,i.halves.forEach((l,u)=>{this.halves[u].setHeight(l.hh*s);const h=(u===0?1:-1)*this.gap*.5;this.closed[u].set(l.cx*s+h,l.cy*s),this.edge[u]=(l.edgeU-.5)*this.halves[u].width})}}anchor(e,i,s){const l=this.halves[e];return s.set(this.edge[e]+(e===0?-1:1)*l.width*.02,i*this.objH*.9,l.amp*.12),l.mesh.localToWorld(s)}setPx(e){for(const i of[this.whole,...this.halves])i.uniforms.uPx.value=e}setTime(e){for(const i of[this.whole,...this.halves])i.uniforms.uTime.value=e}spring(e){return this.sqV+=(-260*this.sq-13*this.sqV)*e,this.sq+=this.sqV*e,this.sq}}const Nl=je.length,ty=20,cC=12,za=.12;class fC{constructor(e,i){X(this,"camera",Gy());X(this,"sceneA",new hr);X(this,"sceneB",new hr);X(this,"sceneF",new hr);X(this,"sceneT",new hr);X(this,"bgA");X(this,"bgB");X(this,"flood");X(this,"rigs");X(this,"bits");X(this,"homes",[]);X(this,"words");X(this,"burst");X(this,"L");X(this,"layKey","");X(this,"pastryY",0);X(this,"pastryX",0);X(this,"wordY",.55);X(this,"wordCap",.3);X(this,"setA",-1);X(this,"setB",-1);X(this,"lastU",0);X(this,"lastA",-1);X(this,"lastPull",0);X(this,"lastE",1);X(this,"settleK",-1);X(this,"settleT",0);X(this,"shedT",0);X(this,"dpr",1);X(this,"push",{x:0,y:0});X(this,"assets");X(this,"v",new at);X(this,"lastLand",1);this.assets=e;const s=new FT(new Uint8Array(4),1,1);s.needsUpdate=!0,this.bgA=new Jx(s),this.bgB=new Jx(s),this.bgB.uniforms.uMask.value=1,Hc(this.bgB.mesh,1),this.flood=new aC(s),this.sceneA.add(this.bgA.mesh),this.sceneB.add(this.bgB.mesh),this.sceneF.add(this.flood.mesh),this.rigs=je.map((l,u)=>new uC(e,u)),this.words=je.map(l=>WR(l.word,i)),this.L=lm(1440,900),this.bits=je.map(()=>new Cm(e.atlas,ty)),this.burst=new Yy(e.atlas,180),this.sceneT.add(this.burst.bits.mesh)}setDpr(e){this.dpr=e}pastryRect(e){const i=this.rigs[hn(Math.round(xt.hero.pos),0,Nl-1)],s=this.L,l=i.whole.width/s.visW*e.w,u=i.objH/s.visH*e.h,h=(.5-this.pastryY/s.visH)*e.h;return{x:(.5+this.pastryX/s.visW)*e.w-l/2,y:h-u/2,w:l,h:u}}relayout(e){const i=lm(e.w,e.h);this.L=i,this.camera.aspect=i.aspect,this.camera.updateProjectionMatrix();const s=`${Math.round(e.w/24)}x${Math.round(e.h/24)}`;if(s===this.layKey)return;this.layKey=s,this.setA=this.setB=-9,this.pastryY=i.mobile?i.visH*.07:-i.visH*.035,this.pastryX=i.mobile?0:i.visW*.06;const l=i.mobile?i.visW*.86:Math.min(i.visW*.44,i.visH*.92),u=(i.mobile?.3:.42)*i.visH;this.rigs.forEach(d=>{const v=d.whole.aspect*.97;d.setHeight(Math.min(l/v,u))}),this.wordCap=i.mobile?.14:.29,this.wordY=.5+this.pastryY/i.visH+(i.mobile?.12:.075);const h=i.mobile?[[-1.1,-1.1,1.1,-.25],[-1.1,.8,1.1,1.1]]:[[-1.05,-.75,-.42,.55],[-.5,-1.05,1.05,-.62],[-1.05,.82,1.05,1.05]];this.bits.forEach((d,v)=>{const p=this.rigs[v];this.homes[v]=IR(101+v*31,i.mobile?cC:ty,i,v,p.objH*1.25,{avoid:h,keepOut:p.whole.width/i.visW*1.05,cx:this.pastryX/i.visW*2}),this.homes[v].forEach((g,m)=>d.assign(m,v*12+g.cell,je[v].round[g.cell]))})}dressBackdrop(e,i,s){const l=je[i];e.dress(l.bg,l.bg2,l.rim,l.dark,l.motes,l.moteCol),e.setWord(this.words[i],l.wordCol,l.dark?.9:.95);const u=this.words[i],d=Math.min(this.wordCap*s.h,s.w*(this.L.mobile?.92:.95)/u.ratio)*u.ratio/u.inkF,v=d/u.texAspect;e.uniforms.uWordRect.value.set(.5-d/s.w/2,this.wordY-v/s.h/2,d/s.w,v/s.h);const p=this.rigs[i],g=this.L;e.uniforms.uPastry.value.set(.5+this.pastryX/g.visW,.5+this.pastryY/g.visH,p.whole.width*.45/g.visW,p.objH*.5/g.visH)}place(e,i){e.parent!==i&&(i?i.add(e):e.removeFromParent())}assign(e,i,s){if(!(e===this.setA&&i===this.setB)){if(this.setA=e,this.setB=i,this.dressBackdrop(this.bgA,e,s),i>=0){this.dressBackdrop(this.bgB,i,s);const l=je[i];this.flood.dress(this.assets.cream[i],l.flood,l.flood2,l.dark)}this.bgB.mesh.visible=i>=0,this.flood.mesh.visible=i>=0;for(let l=0;l<Nl;l++){const u=this.rigs[l],h=l===e?this.sceneA:l===i?this.sceneB:null;this.place(u.group,h),this.place(u.shadow.mesh,h),this.place(this.bits[l].mesh,h),this.place(u.halfGroups[0],l===e?this.sceneT:null),this.place(u.halfGroups[1],l===e?this.sceneT:null),this.place(u.strands.mesh,l===e?this.sceneT:null),Hc(u.group,l===i?2:0),Hc(u.shadow.mesh,l===i?2:0),Hc(this.bits[l].mesh,l===i?2:0)}}}toWorld(e,i,s){const l=this.L;return{x:((e-s.x)/s.w-.5)*l.visW,y:-((i-s.y)/s.h-.5)*l.visH}}poseArrive(e,i,s,l){const u=this.rigs[e],h=this.L,d=xt.pointer,v=xo(sn(i,0,.42)),p=sn(i,.42,1),g=u.spring(l),m=i<.42?-.1*sn(i,.25,.42):Math.sin(p*Math.PI*3)*Math.exp(-p*4.5)*.2,_=hn(m+g,-.25,.3);u.group.position.set(this.pastryX,this.pastryY+(1-v)*h.visH*.75-_*u.objH*.5+Math.sin(s*.9)*.025,0),u.group.scale.set(1+_*.6,1-_,1),u.group.rotation.set(0,0,(1-v)*.25);const S=xt.hero.hover;if(u.tilt.rotation.set(-d.y*(.06+S*.08),d.x*(.18+S*.12)+Math.sin(s*.35)*.03,Math.sin(s*.5)*.012),u.whole.opacity=1,u.whole.uniforms.uBlur.value=(1-v)*1.5,u.shadow.mesh.position.set(this.pastryX+.05*u.objH,this.pastryY-u.objH*.12,-u.whole.amp*.6),u.shadow.uniforms.uOpacity.value=(je[e].dark?.5:.24)*sn(i,.3,.6),i>=1){this.settleK!==e&&(this.settleK=e,this.settleT=s-.2);const T=(s-this.settleT)%6.5/1.3;u.whole.uniforms.uSweep.value=T<1?ri(-.3,1.3,zl(T)):-1}else u.whole.uniforms.uSweep.value=-1;return p}poseBits(e,i,s,l){const u=this.bits[e],h=this.homes[e];if(!h)return;const d=this.L,v=sn(i,.25,1);for(let p=0;p<h.length;p++){const g=h[p],m=u.poses[p];BR(g,l,m,this.push);const _=Math.atan2(g.y-this.pastryY,g.x-this.pastryX),S=Math.cos(_),T=Math.sin(_);if(v<1){const E=p*7%11/11*.35,M=k1(sn(v,E,E+.6));m.x+=S*(1-M)*d.visW*.7,m.y+=T*(1-M)*d.visW*.7,m.spin+=(1-M)*4,m.alpha=sn(v,E,E+.08),m.blur+=(1-M)*1.5}if(s>0){const E=p*5%9/9*.2,M=xo(sn(s,E,E+.7));m.x+=S*M*d.visW*.8,m.y+=T*M*d.visW*.8,m.z+=M*2.5,m.spin+=M*4,m.blur+=M*2.5,m.stretch=Math.max(m.stretch,M*.6)}}u.commit(h.length,this.camera)}poseHalves(e,i,s,l,u){const h=this.rigs[e],d=this.L,v=xt.pointer;for(let p=0;p<2;p++){const g=h.halfGroups[p],m=p===0?-1:1;if(g.visible=u,!u)continue;const _=h.closed[p];g.position.set(this.pastryX+_.x+m*(i+s*d.visW*.6),this.pastryY+_.y+s*d.visH*.05-s*s*d.visH*.32,s*2.2),g.rotation.set(-v.y*.08+s*.3,v.x*.2+m*s*.7,m*(s*.75+Math.min(i/h.objH,.3)*.25));const S=h.halves[p];S.opacity=1,S.uniforms.uBlur.value=s*3,S.uniforms.uTime.value=l}}frame(e,i,s,l){this.relayout(s);const u=this.L,h=hn(xt.hero.pos,0,Nl-1);let d=Math.floor(h),v=h-d;d>=Nl-1&&(d=Nl-1,v=0);const p=v>1e-4?d+1:-1;this.assign(d,p,s);const g=Rm(u.h,this.dpr);this.rigs.forEach(L=>L.setPx(g));const m=xt.pointer;this.camera.position.set(m.x*.3,m.y*.16,12),this.camera.lookAt(0,0,0),this.push.x=m.x*u.visW*.5,this.push.y=m.y*u.visH*.5;for(const L of[this.bgA,this.bgB])L.uniforms.uRes.value.set(s.w,s.h),L.uniforms.uTime.value=e,L.uniforms.uMouse.value.set(m.x,m.y);const _=d===0&&p<0?xt.intro:1;this.bgA.uniforms.uWordIn.value=sn(_,.25,1),this.bgA.uniforms.uShadow.value=sn(_,.3,.6);const S=this.rigs[d];S.setTime(e);const T=v>=za,E=p<0&&_>=1?xt.hero.pull:0,M=Math.abs(E)>.015;this.poseArrive(d,_,e,i);const y=sn(v,0,za);y>0&&(S.group.scale.x*=1+.07*xo(y),S.group.scale.y*=1-.11*xo(y),S.group.position.x+=Math.sin(e*70)*.012*y),S.whole.opacity=T||M?0:1;const U=hm(sn(v,za,.62)),N=M?Math.abs(E)*S.objH*.2:T?sn(v,za,.2)*S.objH*.25:0;if(this.poseHalves(d,N,U,e,T||M),T||M){const L=(N*2+U*u.visW*1.2)/S.objH;S.strands.update((O,F)=>S.anchor(0,O,F),(O,F)=>S.anchor(1,O,F),S.objH,L,e,this.camera,1-sn(v,.4,.6))}else S.strands.mesh.visible=!1;S.shadow.uniforms.uOpacity.value*=1-sn(v,za,.3),this.bgA.uniforms.uShadow.value*=1-sn(v,za,.3),this.poseBits(d,_,sn(v,za,.6),e);const b=this.pastryY,z=this.pastryX;for(d===this.lastA&&this.lastU<za&&v>=za&&!xt.reduced&&this.burst.spawn(80,z,b,S.whole.amp*.4,{speed:6,up:2.5,size:S.objH*.1,jitter:[S.objH*.1,S.objH*.3,.2],crumbs:.45,life:1.8}),p<0&&Math.abs(this.lastPull)<.05&&Math.abs(E)>=.05&&this.burst.spawn(16,z,b,S.whole.amp*.4,{speed:2.5,up:1.5,size:S.objH*.08,jitter:[.05,S.objH*.3,.1]}),p<0&&_>=1&&this.lastE<1&&!xt.reduced&&this.burst.spawn(18,z,b-S.objH*.45,.4,{speed:2.6,up:1.2,size:S.objH*.07,jitter:[S.whole.width*.35,.05,.3],life:1.2});xt.hero.crunch.length;){const L=xt.hero.crunch.shift(),O=this.toWorld(L.x,L.y,s);L.kind==="crunch"?(S.sqV+=2.6,this.burst.spawn(28,O.x,O.y,S.whole.amp*.5,{speed:4,up:2.2,size:S.objH*.085,jitter:[.1,.1,.2],crumbs:.5})):this.burst.spawn(3,O.x,O.y,S.whole.amp*.5,{speed:1,up:.5,size:S.objH*.07,jitter:[.2,.1,.1]})}if(xt.hero.hover>.5&&p<0&&!xt.reduced&&(this.shedT+=i,this.shedT>.35)){this.shedT=0;const L=Math.random()*2-1;this.burst.spawn(1,z+L*S.whole.width*.35,b+S.objH*(.1+Math.random()*.25),S.whole.amp*.5,{speed:.6,up:.2,size:S.objH*.07,jitter:[.05,.05,.05],life:2.2})}if(this.lastU=v,this.lastA=d,this.lastPull=E,this.lastE=p<0?_:1,p>=0){const L=ri(-.06,1.18,zl(sn(v,.13,.6))),O=ri(-.3,1.32,zl(sn(v,.5,.97))),F=this.flood.uniforms;F.uRes.value.set(s.w,s.h),F.uOrigin.value.set(.5+z/u.visW,.5+b/u.visH),F.uTime.value=e,F.uLead.value=L,F.uReveal.value=O,F.uFlowT.value=v*3+e*.05,this.bgB.uniforms.uReveal.value=O;const C=sn(v,.55,1);this.bgB.uniforms.uWordIn.value=sn(C,.25,1),this.bgB.uniforms.uShadow.value=sn(C,.3,.6),this.rigs[p].setTime(e),this.poseArrive(p,C,e,i),this.poseBits(p,C,0,e),this.lastLand<.42&&C>=.42&&!xt.reduced&&this.burst.spawn(16,z,b-this.rigs[p].objH*.45,.4,{speed:2.6,up:1.2,size:this.rigs[p].objH*.07,jitter:[this.rigs[p].whole.width*.35,.05,.3],life:1.2}),this.lastLand=C}else this.lastLand=1;this.burst.update(i,this.camera),l.render(this.sceneA,this.camera),p>=0&&(l.clearDepth(),l.render(this.sceneB,this.camera),l.render(this.sceneF,this.camera)),l.clearDepth(),l.render(this.sceneT,this.camera)}pastryScreen(e){return this.v.set(this.pastryX,this.pastryY,0).project(this.camera),{x:e.x+(this.v.x*.5+.5)*e.w,y:e.y+(.5-this.v.y*.5)*e.h}}}const ey='"Bricolage Grotesque", "Arial Narrow", sans-serif';class hC{constructor(e){X(this,"renderer");X(this,"assets");X(this,"hero");X(this,"box");X(this,"cards",[]);X(this,"targets",[]);X(this,"dpr",1);X(this,"maxDpr",1.75);X(this,"drewLast",!0);X(this,"last",0);X(this,"slow",0);X(this,"fast",0);X(this,"stop",null);X(this,"disposed",!1);X(this,"onPointer",e=>{xt.pointer.tx=e.clientX/window.innerWidth*2-1,xt.pointer.ty=-(e.clientY/window.innerHeight*2-1),xt.pointer.cx=e.clientX,xt.pointer.cy=e.clientY});X(this,"onResize",()=>this.resize());this.renderer=new NR({canvas:e,antialias:!0,alpha:!0,stencil:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.autoClear=!1,this.renderer.outputColorSpace=Bn,this.renderer.toneMapping=Ga;const i=window.innerWidth<760;this.maxDpr=Math.min(window.devicePixelRatio||1,i?1.5:1.75),this.dpr=i?Math.min(this.maxDpr,1.25):this.maxDpr,this.resize()}async init(e){performance.mark("tg-init"),await Promise.race([document.fonts.load(Wy(200,ey)),new Promise(i=>setTimeout(i,2500))]),this.assets=await OR(this.renderer.capabilities.getMaxAnisotropy(),i=>e(i*.85)),!this.disposed&&(performance.measure("tg-assets","tg-init"),this.hero=new fC(this.assets,ey),this.box=new JR(this.assets),this.cards=Array.from({length:Ol},(i,s)=>new eC(this.assets,s)),this.applyDpr(),e(.88),await this.warm(e),!this.disposed&&(performance.measure("tg-warm","tg-init"),this.refreshTargets(),window.addEventListener("pointermove",this.onPointer,{passive:!0}),window.addEventListener("resize",this.onResize),this.last=performance.now(),this.stop=Cs(i=>this.frame(i))))}async warm(e){const i=this.renderer,s=window.innerWidth,l=window.innerHeight,u={x:0,y:0,w:s,h:l},h={hero:xt.hero.pos,pull:xt.hero.pull,intro:xt.intro,turns:xt.turns.p,cut:xt.cut.p,cards:xt.cards.map(p=>p.hover),lid:xt.box.lid};i.setViewport(0,0,s,l),i.setScissor(0,0,2,2),i.setScissorTest(!0);const d=()=>new Promise(p=>setTimeout(p,0)),v=[];xt.intro=1;for(let p=0;p<Ol-1;p++)v.push(()=>{xt.hero.pos=p+.4,this.hero.frame(.5,.016,u,i),xt.hero.pos=p+.8,this.hero.frame(.6,.016,u,i),xt.hero.pos=p,this.hero.frame(.7,.016,u,i)});v.push(()=>{xt.hero.pull=.5,this.hero.frame(.8,.016,u,i),xt.hero.pull=0}),v.push(()=>{xt.box.lid=.5,this.box.frame(.5,.016,u,i)}),v.push(()=>{this.cards.forEach((p,g)=>{xt.cards[g].hover=1,p.frame(.5,.016,u,i)})});for(let p=0;p<v.length;p++){const g=performance.now();if(i.clear(!0,!0,!0),v[p](),i.getContext().finish(),performance.measure(`tgw ${p}`,{start:g,end:performance.now()}),e(.88+.12*(p+1)/v.length),await d(),this.disposed)return}xt.hero.pos=h.hero,xt.hero.pull=h.pull,xt.intro=h.intro,xt.turns.p=h.turns,xt.cut.p=h.cut,xt.box.lid=h.lid,xt.cards.forEach((p,g)=>p.hover=h.cards[g]),i.setScissorTest(!1),i.clear(!0,!0,!0)}refreshTargets(){const e=[];document.querySelectorAll("[data-stage]").forEach(i=>{const s=i.dataset.stage,l=Number(i.dataset.k??0),u=s==="hero"?this.hero:s==="box"?this.box:s==="card"?this.cards[l]:null;u&&e.push({kind:s,k:l,el:i,scene:u})}),this.targets=e}resize(){this.renderer.setPixelRatio(this.dpr),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.refreshTargets()}applyDpr(){this.hero?.setDpr(this.dpr);for(const e of[this.box,...this.cards])e&&(e.dpr=this.dpr)}adapt(e){e>24?this.slow++:this.slow=Math.max(0,this.slow-1),e<14?this.fast++:this.fast=0,this.slow>(this.maxDpr<=1.5?20:45)&&this.dpr>1?(this.dpr=Math.max(1,this.dpr-.25),this.slow=0,this.resize(),this.applyDpr()):this.fast>240&&this.dpr<this.maxDpr&&(this.dpr=Math.min(this.maxDpr,this.dpr+.25),this.fast=0,this.resize(),this.applyDpr())}frame(e){const i=Math.min(.05,Math.max(0,(e-this.last)/1e3));this.last=e;const s=e/1e3;this.adapt(i*1e3);const l=xt.pointer,u=1-Math.exp(-i*4);l.x+=(l.tx-l.x)*u,l.y+=(l.ty-l.y)*u,xt.ready&&(xt.intro=xt.reduced?1:Math.min(1,xt.intro+i/1.5)),xt.reduced?xt.hero.pos=xt.hero.target:xt.hero.pos=q1(xt.hero.pos,hn(xt.hero.target,0,Ol-1),i,.62);const h=this.renderer,d=window.innerWidth,v=window.innerHeight,p=[];for(const g of this.targets){const m=g.el.getBoundingClientRect();m.bottom<=0||m.top>=v||m.right<=0||m.left>=d||m.width<2||m.height<2||p.push({tg:g,rect:m})}if(!(!p.length&&!this.drewLast)){h.setScissorTest(!1),h.clear(!0,!0,!0),this.drewLast=p.length>0;for(const{tg:g,rect:m}of p){const _=Math.max(0,m.left),S=Math.min(d,m.right),T=Math.max(0,m.top),E=Math.min(v,m.bottom);h.setViewport(m.left,v-m.bottom,m.width,m.height),h.setScissor(_,v-E,S-_,E-T),h.setScissorTest(!0),h.clear(!1,!0,!0),g.scene.frame(s,i,{x:m.left,y:m.top,w:m.width,h:m.height},h)}h.setScissorTest(!1)}}dispose(){this.disposed=!0,this.stop?.(),window.removeEventListener("pointermove",this.onPointer),window.removeEventListener("resize",this.onResize),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}}}function jy({className:o=""}){return q.jsx("svg",{className:o,viewBox:"0 0 30 24",fill:"currentColor","aria-hidden":!0,children:q.jsx("path",{fillRule:"evenodd",d:"M15 1.5c6.6 0 11.5 4.6 11.5 10.5S21.6 22.5 15 22.5 3.5 17.9 3.5 12 8.4 1.5 15 1.5Zm0 7c-2.3 0-4 1.6-4 3.5s1.7 3.5 4 3.5 4-1.6 4-3.5-1.7-3.5-4-3.5Z"})})}function dC(){return q.jsxs("a",{href:"#top",onClick:o=>(o.preventDefault(),Yc("#top")),className:"logo","aria-label":"Glazer Donuts home",children:[q.jsx(jy,{className:"h-[19px] w-auto"}),q.jsx("span",{className:"display logo-word",children:Xe.name})]})}function pC(){const[o,e]=Re.useState(0);return Re.useEffect(()=>oy(()=>e(xt.box.slots.filter(i=>i>=0).length)),[]),o}function mC(){const o=pC();return q.jsxs("header",{className:"nav",children:[q.jsx(dC,{}),q.jsx("nav",{className:"nav-links","aria-label":"Main",children:Xe.nav.map(e=>q.jsx("a",{href:e.href,onClick:i=>(i.preventDefault(),Yc(e.href)),children:e.label},e.href))}),q.jsxs("div",{className:"nav-right",children:[q.jsxs("a",{href:"#box",className:"pill ghost nav-box",onClick:e=>(e.preventDefault(),Yc("#box")),children:[q.jsx("span",{children:"Box"}),q.jsx("span",{className:"mono nav-count",children:o},o)]}),q.jsxs("a",{href:fm,target:"_blank",rel:"noopener noreferrer",className:"pill solid nav-cta",children:[q.jsx("span",{children:"Order"}),q.jsx(dr,{})]})]})]})}function vC(){const o=Re.useRef(null);return Re.useEffect(()=>Cs(()=>{const e=o.current;if(!e)return;const i=document.documentElement.scrollHeight-window.innerHeight;e.style.transform=`scaleX(${i>0?window.scrollY/i:0})`}),[]),q.jsx("div",{ref:o,className:"progress","aria-hidden":!0})}const ny="M78 4c36 0 66 14.8 66 33S114 70 78 70 12 55.2 12 37 42 4 78 4Zm0 24c-10 0-18 4-18 9s8 9 18 9 18-4 18-9-8-9-18-9Z";function gC({progress:o,done:e}){const i=o<.25?1:o<.55?3:o<.85?9:27,s=o<.34?"cut":o<.67?"baked":"glazed",l=i*2+1;return q.jsx("div",{className:`loader ${e?"done":""}`,"aria-hidden":e,children:q.jsxs("div",{className:"loader-in",children:[q.jsxs("svg",{className:"loader-c",viewBox:"0 0 156 74",fill:"none",children:[q.jsx("defs",{children:q.jsx("clipPath",{id:"lc",children:q.jsx("path",{d:ny,clipRule:"evenodd",fillRule:"evenodd"})})}),q.jsx("g",{clipPath:"url(#lc)",children:Array.from({length:l},(u,h)=>h%2?q.jsx("rect",{x:"0",y:74-(h+1)*74/l,width:156*Math.min(1,o*1.15),height:74/l,fill:"currentColor"},h):null)}),q.jsx("path",{d:ny,fillRule:"evenodd",stroke:"currentColor",strokeWidth:"1.6"})]}),q.jsx("div",{className:"display loader-word",children:Xe.name}),q.jsxs("div",{className:"mono loader-count",children:["Freshly ",q.jsx("b",{children:s})]})]})})}function _C(){const o=Re.useRef(null),e=Re.useRef(null);return Re.useEffect(()=>{if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;document.documentElement.classList.add("has-cursor");const i=Array.from({length:7},()=>({x:-100,y:-100}));let s=-100,l=-100;const u=d=>{s=d.clientX,l=d.clientY;const v=d.target,p=v?.closest("[data-cursor]")?.getAttribute("data-cursor")??(v?.closest("a,button,input,label")?"link":"");o.current?.setAttribute("data-mode",p)};window.addEventListener("pointermove",u,{passive:!0});const h=Cs(()=>{o.current&&(o.current.style.transform=`translate3d(${s}px, ${l}px, 0)`);let d=s,v=l;i.forEach((p,g)=>{p.x+=(d-p.x)*.35,p.y+=(v-p.y)*.35,d=p.x,v=p.y;const m=e.current?.children[g];m&&(m.style.transform=`translate3d(${p.x}px, ${p.y}px, 0) scale(${1-g*.12})`)})});return()=>{window.removeEventListener("pointermove",u),h(),document.documentElement.classList.remove("has-cursor")}},[]),q.jsxs(q.Fragment,{children:[q.jsx("div",{ref:e,className:"cursor-trail","aria-hidden":!0,children:Array.from({length:7},(i,s)=>q.jsx("i",{},s))}),q.jsx("div",{ref:o,className:"cursor","aria-hidden":!0,children:q.jsxs("span",{className:"cursor-tear mono",children:[q.jsx("svg",{width:"14",height:"10",viewBox:"0 0 14 10",fill:"none",children:q.jsx("path",{d:"M5 1 1 5l4 4M9 1l4 4-4 4",stroke:"currentColor",strokeWidth:"1.4",strokeLinecap:"round",strokeLinejoin:"round"})}),"tear"]})})]})}const dr=({dir:o=1})=>q.jsx("svg",{width:"16",height:"16",viewBox:"0 0 18 18",fill:"none",style:{transform:o<0?"scaleX(-1)":void 0},"aria-hidden":!0,children:q.jsx("path",{d:"M3 9h11M10 4.5 14.5 9 10 13.5",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round"})});function xC(){const[,o]=Re.useState(0),e=Re.useRef(null),i=Re.useRef(null),s=Re.useRef(null);Re.useEffect(()=>oy(()=>o(E=>E+1)),[]);const l=xt.box.slots,u=l.filter(E=>E>=0),h=xt.box.lidTarget>0,d=(E,M,y,U=-1)=>{h&&(xt.box.lidTarget=0);const N=U>=0&&l[U]<0?U:l.indexOf(-1);N<0||(l[N]=E,xt.box.flights.push({k:E,slot:N,x:M,y,t:performance.now()}),Ul())},v=E=>{l[E]<0||(xt.box.removals.push({slot:E,k:l[E],t:performance.now()}),l[E]=-1,h&&(xt.box.lidTarget=0),Ul())},p=()=>{xt.box.lidTarget=h?0:1,Ul()},g=()=>{l.forEach((E,M)=>v(M)),xt.box.lidTarget=0,Ul()},m=E=>{const M=window.__tg?.engine?.box;if(!M||h)return;const y=M.hitSlot(E.clientX,E.clientY);y>=0&&v(y)},_=E=>M=>{s.current={k:E,id:M.pointerId,x:M.clientX,y:M.clientY,moved:!1};try{M.currentTarget.setPointerCapture(M.pointerId)}catch{}},S=E=>{const M=s.current;!M||M.id!==E.pointerId||(!M.moved&&Math.hypot(E.clientX-M.x,E.clientY-M.y)>8&&(M.moved=!0,i.current&&(i.current.src=`media/top-${je[M.k].id}-thumb.webp`,i.current.classList.add("on"))),M.moved&&i.current&&(i.current.style.transform=`translate3d(${E.clientX}px, ${E.clientY}px, 0) translate(-50%, -50%) rotate(-8deg)`))},T=E=>{const M=s.current;if(s.current=null,i.current?.classList.remove("on"),!M||M.id!==E.pointerId)return;if(!M.moved){const U=E.currentTarget.getBoundingClientRect();d(M.k,U.left+U.width/2,U.top+U.height/2);return}const y=e.current?.getBoundingClientRect();if(y&&E.clientX>y.left&&E.clientX<y.right&&E.clientY>y.top&&E.clientY<y.bottom){const U=window.__tg?.engine?.box?.hitSlot(E.clientX,E.clientY)??-1;d(M.k,E.clientX,E.clientY,U)}};return q.jsxs("section",{id:"box",className:"boxsec","aria-label":"Build a half dozen",children:[q.jsxs("div",{ref:e,className:"box-stage","data-stage":"box",onClick:m,children:[q.jsx("div",{className:"fb box-fb","aria-hidden":!0,children:l.map((E,M)=>q.jsx("span",{children:E>=0&&q.jsx("img",{src:`media/top-${je[E].id}-thumb.webp`,alt:""})},M))}),q.jsx("div",{className:"box-tip mono","aria-hidden":!0,children:h?"lid closed":u.length?q.jsxs(q.Fragment,{children:[q.jsx("span",{className:"hint-click",children:"click"}),q.jsx("span",{className:"hint-tap",children:"tap"})," a donut to lift it out"]}):"six squares, waiting"})]}),q.jsxs("div",{className:"box-side",children:[q.jsx("div",{className:"mono",children:"The Box"}),q.jsxs("h2",{className:"display box-title",children:["Half a",q.jsx("br",{}),"dozen."]}),q.jsx("p",{className:"box-copy",children:"Pick six and watch each one drop into its square. Happy with your box? Close the lid and place the real order on Glazer’s ordering page."}),q.jsx("div",{className:"box-rail",role:"list",children:je.map((E,M)=>q.jsxs("button",{role:"listitem",className:"box-pick",onPointerDown:_(M),onPointerMove:S,onPointerUp:T,disabled:u.length>=nf&&!h,"aria-label":`Add ${E.name}`,children:[q.jsx("img",{src:`media/top-${E.id}-thumb.webp`,alt:"",draggable:!1}),q.jsx("span",{className:"mono",children:E.name.split(" ")[0]})]},E.id))}),q.jsxs("div",{className:"receipt","aria-live":"polite",children:[q.jsxs("div",{className:"receipt-rows",children:[u.length===0&&q.jsx("div",{className:"receipt-empty serif",children:"Nothing in the box yet."}),u.map((E,M)=>q.jsxs("div",{className:"receipt-row",children:[q.jsx("span",{children:je[E].name}),q.jsx("i",{}),q.jsx("span",{className:"mono",children:"×1"})]},M))]}),q.jsxs("div",{className:"receipt-total",children:[q.jsxs("span",{className:"mono",children:[u.length," of 6 ",u.length===1?"donut":"donuts"]}),q.jsx("span",{className:"display",children:u.length===6?"Full":`${6-u.length} left`})]})]}),q.jsxs("div",{className:"box-actions",children:[q.jsxs("button",{className:"pill solid",onClick:p,disabled:!u.length,children:[q.jsx("span",{children:h?"Open the box":"Close the box"}),q.jsx(dr,{})]}),u.length>0&&q.jsx("button",{className:"pill ghost",onClick:g,children:q.jsx("span",{children:"Empty"})})]}),q.jsxs("div",{className:`pickup ${h?"on":""}`,children:[q.jsx("div",{className:"mono",children:"Ready? Order on Glazer’s ordering page"}),q.jsxs("a",{className:"pill solid reserve",href:fm,target:"_blank",rel:"noopener noreferrer",tabIndex:h?0:-1,children:[q.jsx("span",{children:"Order now"}),q.jsx(dr,{})]})]})]}),q.jsx("img",{ref:i,className:"box-ghost",alt:"","aria-hidden":!0})]})}const or=Ol;function Zy(o,e){const i=xt.box.slots.indexOf(-1);return i<0?!1:(xt.box.slots[i]=o,xt.box.flights.push({k:o,slot:i,x:e?.x??-1,y:e?.y??-1,t:performance.now()}),xt.box.lidTarget>0&&(xt.box.lidTarget=0),Ul(),!0)}function yC(){const o=Re.useRef(null),e=Re.useRef(null),i=Re.useRef(null),s=Re.useRef(null),l=Re.useRef(null),u=Re.useRef(null),[h,d]=Re.useState(null),v=U=>{const N=o.current;if(!N)return;U=hn(U,0,or-1);const b=N.getBoundingClientRect().top+window.scrollY,z=N.offsetHeight-window.innerHeight;oE(b+z*(U+.5)/or,!0)},p=U=>v(xt.hero.target+U);Re.useEffect(()=>{let U=-1,N="",b=0,z=performance.now();const L=Cs(F=>{const C=Math.min(.05,(F-z)/1e3);z=F;const w=o.current,I=e.current;if(!w||!I)return;const{p:Q,rect:st,vh:ft}=iy(w);xt.hero.target=Math.min(or-1,Math.floor(Q*or*.9999));const Y=xt.hero;if(Y.dragging?b=0:(b+=(-180*Y.pull-16*b)*C,Y.pull+=b*C,Math.abs(Y.pull)<.002&&Math.abs(b)<.01&&(Y.pull=b=0)),Y.hover+=((i.current?.matches(":hover")?1:0)-Y.hover)*(1-Math.exp(-C*6)),st.bottom<0||st.top>ft)return;const W=window.__tg?.engine;if(W?.hero&&i.current){const Nt=W.hero.pastryRect({x:0,y:0,w:window.innerWidth,h:ft});i.current.style.cssText=`left:${Nt.x}px;top:${Nt.y}px;width:${Nt.w}px;height:${Nt.h}px`}const rt=hn(Y.pos,0,or-1),Z=Math.round(rt),_t=xt.ready&&Math.abs(rt-Z)<.08&&(Z>0||xt.intro>.7),St=_t?`${Z}`:"-";if(St!==N&&(N=St,I.querySelectorAll(".hero-copy").forEach(Nt=>{const ae=_t&&Number(Nt.dataset.k)===Z;Nt.classList.toggle("on",ae),Nt.setAttribute("aria-hidden",ae?"false":"true"),Nt.querySelectorAll("button").forEach(Se=>Se.setAttribute("tabindex",ae?"0":"-1"))})),I.classList.toggle("ready",xt.ready&&xt.intro>.4),Z!==U){U=Z;const Nt=je[Z];I.style.setProperty("--ink",Nt.ink),I.style.setProperty("--on",Nt.bg),s.current&&(s.current.textContent=String(Z+1)),I.querySelectorAll(".hero-rail button").forEach((ae,Se)=>ae.classList.toggle("cur",Se===Z)),xt.glFailed&&l.current&&(l.current.src=`media/whole-${Nt.id}.webp`,w.firstElementChild.style.background=`radial-gradient(70% 60% at 50% 45%, ${Nt.bg}, ${Nt.bg2})`)}}),O=F=>{if(F.key!=="ArrowLeft"&&F.key!=="ArrowRight")return;const C=F.target;if(C&&/INPUT|TEXTAREA|SELECT/.test(C.tagName))return;const w=o.current?.getBoundingClientRect();!w||w.top>1||w.bottom<window.innerHeight*.6||(F.preventDefault(),p(F.key==="ArrowRight"?1:-1))};return window.addEventListener("keydown",O),()=>{L(),window.removeEventListener("keydown",O)}},[]);const g=()=>Math.max(110,window.innerWidth*.16),m=U=>{if(!(Math.abs(xt.hero.pos-xt.hero.target)>.01)){u.current={x:U.clientX,y:U.clientY,id:U.pointerId,moved:!1,fired:!1};try{U.currentTarget.setPointerCapture(U.pointerId)}catch{}}},_=U=>{const N=u.current;if(!N||N.id!==U.pointerId||N.fired)return;const b=U.clientX-N.x,z=U.clientY-N.y;if(!N.moved&&Math.abs(b)>6&&Math.abs(b)>Math.abs(z)&&(N.moved=!0),!N.moved)return;xt.hero.dragging=!0;const L=xt.hero.target,O=b<0?1:-1,F=L+O>=0&&L+O<or,C=Math.abs(b)/g();xt.hero.pull=Math.sign(b)*(F?C:Math.min(.6,C*.5)),F&&C>=1&&(N.fired=!0,xt.hero.dragging=!1,p(O))},S=U=>{const N=u.current;u.current=null,xt.hero.dragging=!1,!(!N||N.id!==U.pointerId)&&!N.moved&&!N.fired&&xt.hero.crunch.push({kind:"crunch",x:U.clientX,y:U.clientY,t:performance.now()})},T=Re.useRef(null),E=U=>{U.target.closest("a,button,.tear-zone")||(T.current={x:U.clientX,y:U.clientY,id:U.pointerId})},M=U=>{const N=T.current;if(T.current=null,!N||N.id!==U.pointerId)return;const b=U.clientX-N.x,z=U.clientY-N.y;Math.abs(b)>56&&Math.abs(b)>Math.abs(z)*1.3&&p(b<0?1:-1)},y=(U,N)=>{const b=N.getBoundingClientRect(),z=Zy(U,{x:b.left+b.width/2,y:b.top});d({k:z?U:-1,n:xt.box.slots.filter(L=>L>=0).length,key:performance.now()})};return q.jsx("section",{id:"pastries",ref:o,className:"hero","aria-label":"Four Glazer favourites",children:q.jsxs("div",{className:"hero-stick","data-stage":"hero",onPointerDown:E,onPointerUp:M,onPointerCancel:()=>T.current=null,children:[q.jsxs("h1",{className:"sr-only",children:[Xe.name,". ",Xe.line]}),q.jsx("img",{ref:l,className:"fb hero-fb",src:"media/whole-maple.webp",alt:"",loading:"lazy"}),q.jsx("div",{ref:i,className:"tear-zone","data-cursor":"tear",onPointerDown:m,onPointerMove:_,onPointerUp:S,onPointerCancel:S,"aria-hidden":!0}),q.jsxs("div",{ref:e,className:"hero-ui",style:{"--ink":je[0].ink,"--on":je[0].bg},children:[je.map((U,N)=>q.jsxs("div",{className:"hero-copy","data-k":N,"aria-hidden":"true",children:[q.jsxs("div",{className:"mono hero-meta fade",children:["N°",Vc(N+1)," ",q.jsx("i",{children:"·"})," ",Xe.full]}),q.jsx("h2",{className:"hero-name serif",children:U.name.split(" ").map((b,z)=>q.jsxs(Re.Fragment,{children:[z>0&&" ",q.jsx("span",{className:"word",style:{"--d":`${.04+z*.06}s`},children:q.jsx("span",{children:b})})]},z))}),q.jsx("p",{className:"hero-line fade",style:{"--d":"0.16s"},children:U.line}),q.jsx("p",{className:"hero-body fade",style:{"--d":"0.22s"},children:U.body}),q.jsxs("div",{className:"hero-buy fade",style:{"--d":"0.3s"},children:[q.jsxs("span",{className:"mono hero-specs",children:["Thu – Sun",q.jsx("br",{}),"7am – 1pm"]}),q.jsxs("button",{className:"pill solid",tabIndex:-1,onClick:b=>y(N,b.currentTarget),children:[q.jsx("span",{children:"Add to box"}),q.jsx(dr,{})]})]})]},U.id)),q.jsxs("div",{className:"hero-hint mono","aria-hidden":!0,children:[q.jsx("svg",{width:"22",height:"12",viewBox:"0 0 22 12",fill:"none",children:q.jsx("path",{d:"M6 1 1 6l5 5M16 1l5 5-5 5M1 6h20",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round"})}),"pull to tear · ",q.jsx("span",{className:"hint-click",children:"click"}),q.jsx("span",{className:"hint-tap",children:"tap"})," to crunch"]}),q.jsx("nav",{className:"hero-rail","aria-label":"Choose a donut",children:je.map((U,N)=>q.jsxs("button",{className:N===0?"cur":"",onClick:()=>v(N),"aria-label":`${Vc(N+1)} ${U.name}`,children:[q.jsx("img",{src:`media/whole-${U.id}-thumb.webp`,alt:"",draggable:!1}),q.jsx("span",{className:"mono",children:Vc(N+1)})]},U.id))}),q.jsxs("div",{className:"hero-pager",children:[q.jsxs("div",{className:"mono",children:["Donut ",q.jsx("span",{ref:s,children:"1"})," · ",or]}),q.jsxs("div",{className:"flex gap-2",children:[q.jsx("button",{className:"round",onClick:()=>p(-1),"aria-label":"Previous donut",children:q.jsx(dr,{dir:-1})}),q.jsx("button",{className:"round",onClick:()=>p(1),"aria-label":"Next donut",children:q.jsx(dr,{})})]})]}),h&&q.jsx("div",{className:"toast mono",role:"status",children:h.k>=0?q.jsxs(q.Fragment,{children:[je[h.k].name," is in your box ",q.jsxs("b",{children:[h.n," / 6"]})]}):q.jsx(q.Fragment,{children:"Your box is full. Close it below."})},h.key)]})]})})}function SC(){const o=Re.useRef(null),e=Re.useRef(null);Re.useEffect(()=>{const u=!window.matchMedia("(hover: hover)").matches;return Cs(()=>{const h=o.current;if(!h)return;const d=h.getBoundingClientRect();if(!(d.bottom<0||d.top>window.innerHeight)&&(e.current&&(e.current.style.transform=`translate3d(${(-d.top*.12).toFixed(1)}px, 0, 0)`),h.querySelectorAll(".card").forEach((v,p)=>v.classList.toggle("hot",xt.cards[p].hover>.35)),u)){let v=-1,p=1e9;h.querySelectorAll(".card").forEach((g,m)=>{const _=g.getBoundingClientRect(),S=Math.abs(_.top+_.height/2-window.innerHeight/2);S<p&&(p=S,v=m)}),xt.cards.forEach((g,m)=>{g.target=m===v&&p<window.innerHeight*.3?1:0,g.px=.5,g.py=.55})}})},[]);const i=u=>h=>{h.pointerType==="mouse"&&(xt.cards[u].target=1,s(u)(h))},s=u=>h=>{const d=h.currentTarget.getBoundingClientRect();xt.cards[u].px=(h.clientX-d.left)/d.width,xt.cards[u].py=(h.clientY-d.top)/d.height},l=u=>()=>xt.cards[u].target=0;return q.jsxs("section",{id:"carte",ref:o,className:"carte","aria-label":"The menu",children:[q.jsxs("div",{className:"carte-head",children:[q.jsx("div",{ref:e,className:"display carte-ghost","aria-hidden":!0,children:"THE MENU THE MENU THE MENU"}),q.jsx("h2",{className:"display carte-word",children:"The Menu"}),q.jsx("p",{className:"carte-sub serif",children:"four favourites from the reviews · full menu and prices on the ordering page"})]}),q.jsx("div",{className:"cards",children:je.map((u,h)=>q.jsxs("article",{className:"card","data-stage":"card","data-k":h,style:{"--c":u.bg,"--c2":u.bg2,"--ink":u.ink,"--fink":u.floodInk,"--fglow":u.floodInk==="#2a1708"?"rgba(255,248,230,0.55)":"rgba(20,8,2,0.5)"},onPointerEnter:i(h),onPointerMove:s(h),onPointerLeave:l(h),children:[q.jsx("img",{className:"fb card-fb",src:`media/whole-${u.id}.webp`,alt:"",loading:"lazy"}),q.jsxs("div",{className:"card-top mono",children:[q.jsxs("span",{children:["N°",Vc(h+1)]}),q.jsx("span",{children:"Glazer"})]}),q.jsxs("div",{className:"card-bottom",children:[q.jsx("h3",{className:"serif card-name",children:u.name}),q.jsx("p",{className:"card-menu",children:u.menu}),q.jsxs("div",{className:"card-row",children:[q.jsx("span",{className:"mono",children:u.line}),q.jsxs("button",{className:"card-add",onClick:d=>Zy(h,{x:d.clientX,y:d.clientY}),"aria-label":`Add ${u.name} to the box`,children:[q.jsx("span",{className:"display",children:"Box"}),q.jsx("span",{className:"plus","aria-hidden":!0,children:"+"})]})]})]})]},u.id))})]})}function MC(){const o=Re.useRef(null),e=Re.useRef(null);return Re.useEffect(()=>{const i=o.current,s=e.current,l=s.getContext("2d"),u=["media/flakes-gold.webp","media/flakes-crumb.webp"].map(w=>{const I=new Image;return I.src=w,I});let h=0,d=0,v=1,p=new Float32Array(0),g=new Float32Array(0),m=null;const _=[];let S=!1,T=0,E=performance.now(),M=!0;const y={x:-999,y:-999,vx:0,vy:0},U=()=>{v=Math.min(2,window.devicePixelRatio||1),h=i.clientWidth,d=i.clientHeight,s.width=Math.round(h*v),s.height=Math.round(d*v),s.style.width=`${h}px`,s.style.height=`${d}px`,m=document.createElement("canvas"),m.width=s.width,m.height=s.height;const w=m.getContext("2d");w.scale(v,v);let I=d*.9;const Q=rt=>`800 condensed ${rt}px "Bricolage Grotesque", "Arial Narrow", sans-serif`;w.font=Q(I);try{w.fontStretch="condensed",w.letterSpacing=`${(-.01*I).toFixed(1)}px`}catch{}const st=w.measureText(Xe.name);I=Math.min(I,I*h*.98/st.width),w.font=Q(I);const ft=w.measureText("H").actualBoundingBoxAscent||I*.7,Y=w.measureText(Xe.name).width;w.fillStyle=getComputedStyle(i).color||"#f6efe2",w.textBaseline="alphabetic",w.fillText(Xe.name,(h-Y)/2,d-(d-ft)*.12);const W=w.getImageData(0,0,m.width,m.height).data;p=new Float32Array(Math.ceil(h)).fill(d);for(let rt=0;rt<p.length;rt++){const Z=Math.min(m.width-1,Math.round(rt*v));for(let _t=0;_t<m.height;_t++)if(W[(_t*m.width+Z)*4+3]>128){p[rt]=_t/v;break}}g=new Float32Array(p),_.length=0,M=!0},N=()=>{g.set(p);for(const w of _){if(!w.rest)continue;const I=Math.max(0,Math.floor(w.x-w.s*.35)),Q=Math.min(g.length-1,Math.ceil(w.x+w.s*.35));for(let st=I;st<=Q;st++)g[st]=Math.min(g[st],w.y-w.s*.18)}M=!1},b=w=>g[Math.max(0,Math.min(g.length-1,Math.round(w)))]??d,z=w=>{const I=Math.min(.04,(w-E)/1e3);if(E=w,!S||!h)return;M&&N();const Q=_.reduce((ft,Y)=>ft+(Y.rest?1:0),0);if(!xt.reduced&&Q<520)for(T+=I*9;T>1;)T--,_.push({x:Math.random()*h,y:-30,vx:(Math.random()-.5)*20,vy:30+Math.random()*40,a:Math.random()*6.28,va:(Math.random()-.5)*4,s:13+Math.random()*15,cell:Math.floor(Math.random()*12),img:Math.random()<.25?1:0,rest:!1,t:0});let st=!1;for(let ft=_.length-1;ft>=0;ft--){const Y=_[ft],W=Y.x-y.x,rt=Y.y-y.y;if(W*W+rt*rt<2116&&Math.abs(y.vx)+Math.abs(y.vy)>40&&(Y.rest&&(st=!0),Y.rest=!1,Y.vx=y.vx*.6+W*2,Y.vy=Math.min(-60,y.vy*.4-120*Math.random()),Y.va=(Math.random()-.5)*14),Y.rest)continue;Y.vy+=260*I,Y.vx*=Math.exp(-I*1.5),Y.vx+=Math.sin(w*.0015+Y.cell)*8*I,Y.x+=Y.vx*I,Y.y+=Y.vy*I,Y.a+=Y.va*I;const _t=b(Y.x);if(Y.vy>0&&Y.y+Y.s*.2>=_t&&_t<d-2){const St=b(Y.x-Y.s*.6),Nt=b(Y.x+Y.s*.6);St-_t>Y.s*.5||Nt-_t>Y.s*.5?(Y.vx+=(St>Nt?-1:1)*60,Y.y=_t-Y.s*.2,Y.vy=0):(Y.y=_t-Y.s*.2,Y.rest=!0,Y.va=0,Y.a=(Math.random()-.5)*.6+(Y.cell%2?Math.PI:0),st=!0)}(Y.y>d+40||Y.x<-40||Y.x>h+40)&&_.splice(ft,1)}st&&(M=!0),y.vx*=.8,y.vy*=.8,l.setTransform(v,0,0,v,0,0),l.clearRect(0,0,h,d),m&&l.drawImage(m,0,0,h,d);for(const ft of _){const Y=u[ft.img];if(!Y.complete||!Y.naturalWidth)continue;const W=Y.naturalWidth;l.save(),l.translate(ft.x,ft.y),l.rotate(ft.a),l.drawImage(Y,0,ft.cell*W,W,W,-ft.s/2,-ft.s/2,ft.s,ft.s),l.restore()}},L=new ResizeObserver(U);L.observe(i),document.fonts.ready.then(U);const O=new IntersectionObserver(([w])=>S=w.isIntersecting);O.observe(i);const F=w=>{const I=i.getBoundingClientRect(),Q=w.clientX-I.left,st=w.clientY-I.top;y.vx=(Q-y.x)*30,y.vy=(st-y.y)*30,y.x=Q,y.y=st};i.addEventListener("pointermove",F),i.addEventListener("pointerleave",()=>y.x=y.y=-999);const C=Cs(z);return()=>{L.disconnect(),O.disconnect(),i.removeEventListener("pointermove",F),C()}},[]),q.jsx("div",{ref:o,className:"heap",children:q.jsx("canvas",{ref:e,"aria-hidden":!0})})}function EC(){return q.jsxs("footer",{id:"visit",className:"footer",children:[q.jsxs("div",{className:"ft-grid",children:[q.jsxs("div",{className:"ft-alert",children:[q.jsx("div",{className:"mono",children:"Order ahead"}),q.jsx("p",{className:"serif ft-big",children:Xe.line}),q.jsxs("div",{className:"ft-form",children:[q.jsxs("a",{className:"pill solid",href:fm,target:"_blank",rel:"noopener noreferrer",children:[q.jsx("span",{children:"Order now"}),q.jsx(dr,{})]}),q.jsx("a",{className:"pill ghost",href:`tel:${Xe.tel}`,children:q.jsxs("span",{children:["Call ",Xe.phone]})})]})]}),q.jsxs("div",{className:"ft-col",children:[q.jsx("div",{className:"mono",children:"Visit"}),q.jsx("p",{children:Xe.address}),X1.hours.map(([o,e])=>q.jsxs("div",{className:"ft-hour",children:[q.jsx("span",{children:o}),q.jsx("i",{}),q.jsx("span",{className:"mono",children:e})]},o))]}),q.jsxs("div",{className:"ft-col",children:[q.jsx("div",{className:"mono",children:"Get in touch"}),q.jsx("a",{href:`tel:${Xe.tel}`,className:"ft-link",children:Xe.phone}),q.jsx("a",{href:`mailto:${Xe.email}`,className:"ft-link",children:Xe.email}),q.jsx("a",{href:"https://glazerdonuts.com",target:"_blank",rel:"noopener noreferrer",className:"ft-link",children:"glazerdonuts.com"}),q.jsx("a",{href:"#top",className:"ft-link",onClick:o=>(o.preventDefault(),Yc("#top")),children:"Back to the top ↑"})]})]}),q.jsx("h2",{className:"sr-only",children:Xe.name}),q.jsx(MC,{}),q.jsxs("div",{className:"ft-base mono",children:[q.jsxs("span",{className:"flex items-center gap-2",children:[q.jsx(jy,{className:"h-3 w-auto"})," ",Xe.full," · concept site demo"]}),q.jsx("span",{children:"Brush the crumbs off the letters."})]})]})}const gp=[0,1,3,9,27],vo=ef(5),TC=Array.from({length:14},(o,e)=>({x:vo()*100,y:vo()*100,s:28+vo()*46,cell:Math.floor(vo()*12),crumb:e%3===0,depth:.4+vo()*1.4,rot:vo()*360}));function bC(){const o=Re.useRef(null),e=Re.useRef(null);return Re.useEffect(()=>Cs(()=>{const i=o.current;if(!i)return;const{p:s,rect:l,vh:u}=iy(i);l.bottom<-50||l.top>u+50||(i.querySelectorAll(".st-line").forEach((h,d)=>{const v=sn(s,.05+d*.03,.8+d*.03),p=gp[Math.min(gp.length-1,Math.floor(v*gp.length*.9999))];if(h.dataset.n===String(p))return;h.dataset.n=String(p);const g=h.getBoundingClientRect().height;h.style.setProperty("--bh",`${(g/(2*p+1)).toFixed(3)}px`),h.style.setProperty("--shift",p?`${(.035+.12/(p+1)).toFixed(3)}em`:"0em")}),i.querySelectorAll(".st-flake").forEach(h=>{const d=Number(h.dataset.depth);h.style.transform=`translate3d(0, ${((.5-s)*60*d).toFixed(1)}vh, 0) rotate(${(Number(h.dataset.rot)+s*220*d).toFixed(1)}deg)`}))}),[]),q.jsx("section",{ref:o,className:"statement","aria-label":"Freshly cut, freshly baked, freshly glazed",children:q.jsxs("div",{className:"st-stick",children:[q.jsx("div",{className:"st-flakes","aria-hidden":!0,children:TC.map((i,s)=>q.jsx("i",{className:"st-flake","data-depth":i.depth,"data-rot":i.rot,style:{left:`${i.x}%`,top:`${i.y}%`,width:i.s*i.depth,height:i.s*i.depth,backgroundImage:`url(media/flakes-${i.crumb?"crumb":"gold"}.webp)`,backgroundPosition:`0 ${(i.cell/11*100).toFixed(3)}%`,filter:i.depth<.8?"blur(2px)":i.depth>1.5?"blur(1.5px)":void 0}},s))}),q.jsx("div",{className:"st-text",children:q_.lines.map((i,s)=>q.jsxs("div",{className:"st-line display","data-n":"-1",children:[q.jsx("span",{className:"st-ink",children:i}),q.jsx("span",{className:"st-butter","aria-hidden":!0,children:i})]},s))}),q.jsxs("div",{className:"st-foot",children:[q.jsx("p",{className:"st-note",children:q_.note}),q.jsxs("div",{className:"st-count",children:[q.jsx("span",{ref:e,className:"display",children:"7–1"}),q.jsx("span",{className:"mono",children:"Thursday to Sunday"})]})]})]})})}function AC(){Re.useEffect(()=>{const o=document.documentElement.style;let e="";const i=(s,l)=>{const u=document.getElementById(s)?.getBoundingClientRect();return!!u&&u.top<=l&&u.bottom>l};return Cs(()=>{let l=Xe.ink,u=Xe.paper;if(i("pastries",34)){const d=je[Math.round(hn(xt.hero.pos,0,je.length-1))];[l,u]=[d.ink,d.bg]}else i("turns",34)?[l,u]=xt.turns.p>.89?["#fff3df","#2a1708"]:["#f6efe2","#1c0f08"]:i("cut",34)?[l,u]=xt.cut.p>.95?[Xe.ink,Xe.paper]:["#f6efe2","#1c0f08"]:i("oven",34)?[l,u]=["#f6efe2","#1a120c"]:i("visit",34)&&([l,u]=[Xe.paper,Xe.ink]);!Y_(u)&&!Y_(l)&&(u="#ffffff");const h=l+u;h!==e&&(e=h,o.setProperty("--nav-ink",l),o.setProperty("--nav-on",u))})},[])}function wC(){const[o,e]=Re.useState(0),[i,s]=Re.useState(!1);return AC(),Re.useEffect(()=>{const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches;xt.reduced=l,window.scrollTo(0,0);const u=rE(l);Hd(!0);const h=document.createElement("canvas");h.id="stage",h.setAttribute("aria-hidden","true"),document.body.appendChild(h);let d=!0,v=null;const p=()=>{d&&(e(1),s(!0),Hd(!1),uE(),v?.refreshTargets(),window.__tg={engine:v,state:xt})},g=m=>{d&&(console.warn("[glazer] WebGL stage unavailable, showing still images instead.",m),xt.glFailed=!0,document.documentElement.classList.add("gl-failed"),h.remove(),p())};try{performance.mark("tg-ctx"),v=new hC(h),performance.measure("tg-context","tg-ctx"),v.init(m=>d&&e(m)).then(p,g)}catch(m){g(m)}return()=>{d=!1,v?.dispose(),h.remove(),u(),Hd(!1)}},[]),q.jsxs(q.Fragment,{children:[q.jsx(gC,{progress:o,done:i}),q.jsx(_C,{}),q.jsx(vC,{}),q.jsx(mC,{}),q.jsxs("main",{id:"top",children:[q.jsx(yC,{}),q.jsx(bC,{}),q.jsx(xC,{}),q.jsx(SC,{})]}),q.jsx(EC,{})]})}"scrollRestoration"in history&&(history.scrollRestoration="manual");G1.createRoot(document.getElementById("root")).render(q.jsx(Re.StrictMode,{children:q.jsx(wC,{})}));
