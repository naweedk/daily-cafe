var yE=Object.defineProperty;var SE=(o,e,i)=>e in o?yE(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var ol=(o,e,i)=>SE(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))r(c);new MutationObserver(c=>{for(const f of c)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function i(c){const f={};return c.integrity&&(f.integrity=c.integrity),c.referrerPolicy&&(f.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?f.credentials="include":c.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function r(c){if(c.ep)return;c.ep=!0;const f=i(c);fetch(c.href,f)}})();var th={exports:{}},ll={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xv;function EE(){if(Xv)return ll;Xv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,c,f){var d=null;if(f!==void 0&&(d=""+f),c.key!==void 0&&(d=""+c.key),"key"in c){f={};for(var h in c)h!=="key"&&(f[h]=c[h])}else f=c;return c=f.ref,{$$typeof:o,type:r,key:d,ref:c!==void 0?c:null,props:f}}return ll.Fragment=e,ll.jsx=i,ll.jsxs=i,ll}var Yv;function ME(){return Yv||(Yv=1,th.exports=EE()),th.exports}var b=ME(),eh={exports:{}},ae={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qv;function TE(){if(qv)return ae;qv=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),E=Symbol.iterator;function T(N){return N===null||typeof N!="object"?null:(N=E&&N[E]||N["@@iterator"],typeof N=="function"?N:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S=Object.assign,y={};function F(N,K,gt){this.props=N,this.context=K,this.refs=y,this.updater=gt||R}F.prototype.isReactComponent={},F.prototype.setState=function(N,K){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,K,"setState")},F.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function P(){}P.prototype=F.prototype;function U(N,K,gt){this.props=N,this.context=K,this.refs=y,this.updater=gt||R}var X=U.prototype=new P;X.constructor=U,S(X,F.prototype),X.isPureReactComponent=!0;var B=Array.isArray;function z(){}var G={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function w(N,K,gt){var dt=gt.ref;return{$$typeof:o,type:N,key:K,ref:dt!==void 0?dt:null,props:gt}}function I(N,K){return w(N.type,K,N.props)}function $(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function nt(N){var K={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(gt){return K[gt]})}var ut=/\/+/g;function ct(N,K){return typeof N=="object"&&N!==null&&N.key!=null?nt(""+N.key):K.toString(36)}function k(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(z,z):(N.status="pending",N.then(function(K){N.status==="pending"&&(N.status="fulfilled",N.value=K)},function(K){N.status==="pending"&&(N.status="rejected",N.reason=K)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function it(N,K,gt,dt,bt){var jt=typeof N;(jt==="undefined"||jt==="boolean")&&(N=null);var Nt=!1;if(N===null)Nt=!0;else switch(jt){case"bigint":case"string":case"number":Nt=!0;break;case"object":switch(N.$$typeof){case o:case e:Nt=!0;break;case _:return Nt=N._init,it(Nt(N._payload),K,gt,dt,bt)}}if(Nt)return bt=bt(N),Nt=dt===""?"."+ct(N,0):dt,B(bt)?(gt="",Nt!=null&&(gt=Nt.replace(ut,"$&/")+"/"),it(bt,K,gt,"",function(re){return re})):bt!=null&&($(bt)&&(bt=I(bt,gt+(bt.key==null||N&&N.key===bt.key?"":(""+bt.key).replace(ut,"$&/")+"/")+Nt)),K.push(bt)),1;Nt=0;var Rt=dt===""?".":dt+":";if(B(N))for(var Bt=0;Bt<N.length;Bt++)dt=N[Bt],jt=Rt+ct(dt,Bt),Nt+=it(dt,K,gt,jt,bt);else if(Bt=T(N),typeof Bt=="function")for(N=Bt.call(N),Bt=0;!(dt=N.next()).done;)dt=dt.value,jt=Rt+ct(dt,Bt++),Nt+=it(dt,K,gt,jt,bt);else if(jt==="object"){if(typeof N.then=="function")return it(k(N),K,gt,dt,bt);throw K=String(N),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return Nt}function W(N,K,gt){if(N==null)return N;var dt=[],bt=0;return it(N,dt,"","",function(jt){return K.call(gt,jt,bt++)}),dt}function _t(N){if(N._status===-1){var K=N._result,gt=K();gt.then(function(dt){(N._status===0||N._status===-1)&&(N._status=1,N._result=dt,gt.status===void 0&&(gt.status="fulfilled",gt.value=dt))},function(dt){(N._status===0||N._status===-1)&&(N._status=2,N._result=dt,gt.status===void 0&&(gt.status="rejected",gt.reason=dt))}),N._status===-1&&(N._status=0,N._result=gt)}if(N._status===1)return N._result.default;throw N._result}var yt=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function It(N){var K=G.T,gt={};gt.types=K!==null?K.types:null,G.T=gt;try{var dt=N(),bt=G.S;bt!==null&&bt(gt,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(z,yt)}catch(jt){yt(jt)}finally{K!==null&&gt.types!==null&&(K.types=gt.types),G.T=K}}function Ht(N){var K=G.T;if(K!==null){var gt=K.types;gt===null?K.types=[N]:gt.indexOf(N)===-1&&gt.push(N)}else It(Ht.bind(null,N))}var Qt={map:W,forEach:function(N,K,gt){W(N,function(){K.apply(this,arguments)},gt)},count:function(N){var K=0;return W(N,function(){K++}),K},toArray:function(N){return W(N,function(K){return K})||[]},only:function(N){if(!$(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return ae.Activity=m,ae.Children=Qt,ae.Component=F,ae.Fragment=i,ae.Profiler=c,ae.PureComponent=U,ae.StrictMode=r,ae.Suspense=p,ae.ViewTransition=x,ae.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=G,ae.__COMPILER_RUNTIME={__proto__:null,c:function(N){return G.H.useMemoCache(N)}},ae.addTransitionType=Ht,ae.cache=function(N){return function(){return N.apply(null,arguments)}},ae.cacheSignal=function(){return null},ae.cloneElement=function(N,K,gt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var dt=S({},N.props),bt=N.key;if(K!=null)for(jt in K.key!==void 0&&(bt=""+K.key),K)!D.call(K,jt)||jt==="key"||jt==="__self"||jt==="__source"||jt==="ref"&&K.ref===void 0||(dt[jt]=K[jt]);var jt=arguments.length-2;if(jt===1)dt.children=gt;else if(1<jt){for(var Nt=Array(jt),Rt=0;Rt<jt;Rt++)Nt[Rt]=arguments[Rt+2];dt.children=Nt}return w(N.type,bt,dt)},ae.createContext=function(N){return N={$$typeof:d,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:f,_context:N},N},ae.createElement=function(N,K,gt){var dt,bt={},jt=null;if(K!=null)for(dt in K.key!==void 0&&(jt=""+K.key),K)D.call(K,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(bt[dt]=K[dt]);var Nt=arguments.length-2;if(Nt===1)bt.children=gt;else if(1<Nt){for(var Rt=Array(Nt),Bt=0;Bt<Nt;Bt++)Rt[Bt]=arguments[Bt+2];bt.children=Rt}if(N&&N.defaultProps)for(dt in Nt=N.defaultProps,Nt)bt[dt]===void 0&&(bt[dt]=Nt[dt]);return w(N,jt,bt)},ae.createRef=function(){return{current:null}},ae.forwardRef=function(N){return{$$typeof:h,render:N}},ae.isValidElement=$,ae.lazy=function(N){return{$$typeof:_,_payload:{_status:-1,_result:N},_init:_t}},ae.memo=function(N,K){return{$$typeof:v,type:N,compare:K===void 0?null:K}},ae.startTransition=It,ae.unstable_useCacheRefresh=function(){return G.H.useCacheRefresh()},ae.use=function(N){return G.H.use(N)},ae.useActionState=function(N,K,gt){return G.H.useActionState(N,K,gt)},ae.useCallback=function(N,K){return G.H.useCallback(N,K)},ae.useContext=function(N){return G.H.useContext(N)},ae.useDebugValue=function(){},ae.useDeferredValue=function(N,K){return G.H.useDeferredValue(N,K)},ae.useEffect=function(N,K){return G.H.useEffect(N,K)},ae.useEffectEvent=function(N){return G.H.useEffectEvent(N)},ae.useId=function(){return G.H.useId()},ae.useImperativeHandle=function(N,K,gt){return G.H.useImperativeHandle(N,K,gt)},ae.useInsertionEffect=function(N,K){return G.H.useInsertionEffect(N,K)},ae.useLayoutEffect=function(N,K){return G.H.useLayoutEffect(N,K)},ae.useMemo=function(N,K){return G.H.useMemo(N,K)},ae.useOptimistic=function(N,K){return G.H.useOptimistic(N,K)},ae.useReducer=function(N,K,gt){return G.H.useReducer(N,K,gt)},ae.useRef=function(N){return G.H.useRef(N)},ae.useState=function(N){return G.H.useState(N)},ae.useSyncExternalStore=function(N,K,gt){return G.H.useSyncExternalStore(N,K,gt)},ae.useTransition=function(){return G.H.useTransition()},ae.version="19.3.1",ae}var Wv;function Ap(){return Wv||(Wv=1,eh.exports=TE()),eh.exports}var we=Ap(),nh={exports:{}},cl={},ih={exports:{}},ah={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zv;function bE(){return Zv||(Zv=1,(function(o){function e(k,it){var W=k.length;k.push(it);t:for(;0<W;){var _t=W-1>>>1,yt=k[_t];if(0<c(yt,it))k[_t]=it,k[W]=yt,W=_t;else break t}}function i(k){return k.length===0?null:k[0]}function r(k){if(k.length===0)return null;var it=k[0],W=k.pop();if(W!==it){k[0]=W;t:for(var _t=0,yt=k.length,It=yt>>>1;_t<It;){var Ht=2*(_t+1)-1,Qt=k[Ht],N=Ht+1,K=k[N];if(0>c(Qt,W))N<yt&&0>c(K,Qt)?(k[_t]=K,k[N]=W,_t=N):(k[_t]=Qt,k[Ht]=W,_t=Ht);else if(N<yt&&0>c(K,W))k[_t]=K,k[N]=W,_t=N;else break t}}return it}function c(k,it){var W=k.sortIndex-it.sortIndex;return W!==0?W:k.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],v=[],_=1,m=null,x=3,E=!1,T=!1,R=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,F=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;function U(k){for(var it=i(v);it!==null;){if(it.callback===null)r(v);else if(it.startTime<=k)r(v),it.sortIndex=it.expirationTime,e(p,it);else break;it=i(v)}}function X(k){if(R=!1,U(k),!T)if(i(p)!==null)T=!0,B||(B=!0,$());else{var it=i(v);it!==null&&ct(X,it.startTime-k)}}var B=!1,z=-1,G=5,D=-1;function w(){return S?!0:!(o.unstable_now()-D<G)}function I(){if(S=!1,B){var k=o.unstable_now();D=k;var it=!0;try{t:{T=!1,R&&(R=!1,F(z),z=-1),E=!0;var W=x;try{e:{for(U(k),m=i(p);m!==null&&!(m.expirationTime>k&&w());){var _t=m.callback;if(typeof _t=="function"){m.callback=null,x=m.priorityLevel;var yt=_t(m.expirationTime<=k);if(k=o.unstable_now(),typeof yt=="function"){m.callback=yt,U(k),it=!0;break e}m===i(p)&&r(p),U(k)}else r(p);m=i(p)}if(m!==null)it=!0;else{var It=i(v);It!==null&&ct(X,It.startTime-k),it=!1}}break t}finally{m=null,x=W,E=!1}it=void 0}}finally{it?$():B=!1}}}var $;if(typeof P=="function")$=function(){P(I)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,ut=nt.port2;nt.port1.onmessage=I,$=function(){ut.postMessage(null)}}else $=function(){y(I,0)};function ct(k,it){z=y(function(){k(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(k){switch(x){case 1:case 2:case 3:var it=3;break;default:it=x}var W=x;x=it;try{return k()}finally{x=W}},o.unstable_requestPaint=function(){S=!0},o.unstable_runWithPriority=function(k,it){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var W=x;x=k;try{return it()}finally{x=W}},o.unstable_scheduleCallback=function(k,it,W){var _t=o.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?_t+W:_t):W=_t,k){case 1:var yt=-1;break;case 2:yt=250;break;case 5:yt=1073741823;break;case 4:yt=1e4;break;default:yt=5e3}return yt=W+yt,k={id:_++,callback:it,priorityLevel:k,startTime:W,expirationTime:yt,sortIndex:-1},W>_t?(k.sortIndex=W,e(v,k),i(p)===null&&k===i(v)&&(R?(F(z),z=-1):R=!0,ct(X,W-_t))):(k.sortIndex=yt,e(p,k),T||E||(T=!0,B||(B=!0,$()))),k},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(k){var it=x;return function(){var W=x;x=it;try{return k.apply(this,arguments)}finally{x=W}}}})(ah)),ah}var Kv;function AE(){return Kv||(Kv=1,ih.exports=bE()),ih.exports}var sh={exports:{}},Dn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qv;function RE(){if(Qv)return Dn;Qv=1;var o=Ap();function e(_){var m="https://react.dev/errors/"+_;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+_+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},c=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(_,m,x){var E=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:E==null?null:E===d?d:""+E,children:_,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(_,m){if(_==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Dn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Dn.browser=function(_){return{$$typeof:f,_reason:_}},Dn.createPortal=function(_,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return h(_,m,null,x)},Dn.flushSync=function(_){var m=p.T,x=r.p;try{if(p.T=null,r.p=2,_)return _()}finally{p.T=m,r.p=x,r.d.f()}},Dn.preconnect=function(_,m){typeof _=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,r.d.C(_,m))},Dn.prefetchDNS=function(_){typeof _=="string"&&r.d.D(_)},Dn.preinit=function(_,m){if(typeof _=="string"&&m&&typeof m.as=="string"){var x=m.as,E=v(x,m.crossOrigin),T=typeof m.integrity=="string"?m.integrity:void 0,R=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?r.d.S(_,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:E,integrity:T,fetchPriority:R}):x==="script"&&r.d.X(_,{crossOrigin:E,integrity:T,fetchPriority:R,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Dn.preinitModule=function(_,m){if(typeof _=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=v(m.as,m.crossOrigin);r.d.M(_,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&r.d.M(_)},Dn.preload=function(_,m){if(typeof _=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,E=v(x,m.crossOrigin);r.d.L(_,x,{crossOrigin:E,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Dn.preloadModule=function(_,m){if(typeof _=="string")if(m){var x=v(m.as,m.crossOrigin);r.d.m(_,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else r.d.m(_)},Dn.requestFormReset=function(_){r.d.r(_)},Dn.unstable_batchedUpdates=function(_,m){return _(m)},Dn.useFormState=function(_,m,x){return p.H.useFormState(_,m,x)},Dn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Dn.version="19.3.1",Dn}var Jv;function CE(){if(Jv)return sh.exports;Jv=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),sh.exports=RE(),sh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $v;function wE(){if($v)return cl;$v=1;var o=AE(),e=Ap(),i=CE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(r(188))}function v(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var l=a.return;if(l===null)break;var u=l.alternate;if(u===null){if(s=l.return,s!==null){a=s;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===a)return p(l),t;if(u===s)return p(l),n;u=u.sibling}throw Error(r(188))}if(a.return!==s.return)a=l,s=u;else{for(var g=!1,M=l.child;M;){if(M===a){g=!0,a=l,s=u;break}if(M===s){g=!0,s=l,a=u;break}M=M.sibling}if(!g){for(M=u.child;M;){if(M===a){g=!0,a=u,s=l;break}if(M===s){g=!0,s=u,a=l;break}M=M.sibling}if(!g)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function _(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=_(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,s,l,u){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,l,u)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,s,l,u))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function E(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=x(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,s))return!0;a=a.sibling}return!1}function S(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var y=null,F=null;function P(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function U(t,n,a){return t===a?(F=t,!1):t===n?(F!==null&&(y=t),!0):!1}function X(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function B(t,n,a){for(var s=0,l=t;l;l=a(l))s++;l=0;for(var u=n;u;u=a(u))l++;for(;0<s-l;)t=a(t),s--;for(;0<l-s;)n=a(n),l--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,G=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),w=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),$=Symbol.for("react.strict_mode"),nt=Symbol.for("react.profiler"),ut=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),_t=Symbol.for("react.memo"),yt=Symbol.for("react.lazy"),It=Symbol.for("react.activity"),Ht=Symbol.for("react.legacy_hidden"),Qt=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),K=Symbol.for("react.recoverable"),gt=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=gt&&t[gt]||t["@@iterator"],typeof t=="function"?t:null)}var bt=Symbol.for("react.client.reference");function jt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===bt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case I:return"Fragment";case nt:return"Profiler";case $:return"StrictMode";case it:return"Suspense";case W:return"SuspenseList";case It:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case w:return"Portal";case ct:return t.displayName||"Context";case ut:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case _t:return n=t.displayName||null,n!==null?n:jt(t.type)||"Memo";case yt:n=t._payload,t=t._init;try{return jt(t(n))}catch{}}return null}var Nt=Array.isArray,Rt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},V=[],dn=-1;function se(t){return{current:t}}function Jt(t){0>dn||(t.current=V[dn],V[dn]=null,dn--)}function Ct(t,n){dn++,V[dn]=t.current,t.current=n}var ye=se(null),Yt=se(null),L=se(null),A=se(null);function at(t,n){switch(Ct(L,n),Ct(Yt,t),Ct(ye,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?tv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=tv(n),t=ev(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Jt(ye),Ct(ye,t)}function vt(){Jt(ye),Jt(Yt),Jt(L)}function St(t){var n=t.memoizedState;n!==null&&(Pr._currentValue=n.memoizedState,Ct(A,t)),n=ye.current;var a=ev(n,t.type);n!==a&&(Ct(Yt,t),Ct(ye,a))}function mt(t){Yt.current===t&&(Jt(ye),Jt(Yt)),A.current===t&&(Jt(A),Pr._currentValue=re)}var qt,Lt;function Pt(t){if(qt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);qt=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qt+t+Lt}var ge=!1;function Mt(t,n){if(!t||ge)return"";ge=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(wt){var Y=wt}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(wt){Y=wt}pt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(wt){Y=wt}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(wt){if(wt&&Y&&typeof wt.stack=="string")return[wt.stack,Y.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=s.DetermineComponentFrameRoot(),g=u[0],M=u[1];if(g&&M){var O=g.split(`
`),Z=M.split(`
`);for(l=s=0;s<O.length&&!O[s].includes("DetermineComponentFrameRoot");)s++;for(;l<Z.length&&!Z[l].includes("DetermineComponentFrameRoot");)l++;if(s===O.length||l===Z.length)for(s=O.length-1,l=Z.length-1;1<=s&&0<=l&&O[s]!==Z[l];)l--;for(;1<=s&&0<=l;s--,l--)if(O[s]!==Z[l]){if(s!==1||l!==1)do if(s--,l--,0>l||O[s]!==Z[l]){var st=`
`+O[s].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=s&&0<=l);break}}}finally{ge=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Pt(a):""}function kt(t,n){switch(t.tag){case 26:case 27:case 5:return Pt(t.type);case 16:return Pt("Lazy");case 13:return t.child!==n&&n!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function te(t){try{var n="",a=null;do n+=kt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var ne=Object.prototype.hasOwnProperty,Vt=o.unstable_scheduleCallback,me=o.unstable_cancelCallback,le=o.unstable_shouldYield,Ie=o.unstable_requestPaint,j=o.unstable_now,Ot=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,zt=o.unstable_NormalPriority,Ft=o.unstable_LowPriority,oe=o.unstable_IdlePriority,Ze=o.log,vn=o.unstable_setDisableYieldValue,be=null,qe=null;function _n(t){if(typeof Ze=="function"&&vn(t),qe&&typeof qe.setStrictMode=="function")try{qe.setStrictMode(be,t)}catch{}}var Ln=Math.clz32?Math.clz32:go,Ml=Math.log,ea=Math.LN2;function go(t){return t>>>=0,t===0?32:31-(Ml(t)/ea|0)|0}var ps=256,ms=262144,na=4194304;function Pi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ia(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var l=0,u=t.suspendedLanes,g=t.pingedLanes;t=t.warmLanes;var M=s&134217727;return M!==0?(s=M&~u,s!==0?l=Pi(s):(g&=M,g!==0?l=Pi(g):a||(a=M&~t,a!==0&&(l=Pi(a))))):(M=s&~u,M!==0?l=Pi(M):g!==0?l=Pi(g):a||(a=s&~t,a!==0&&(l=Pi(a)))),l===0?0:n!==0&&n!==l&&(n&u)===0&&(u=l&-l,a=n&-n,u>=a||u===32&&(a&4194048)!==0)?n:l}function wa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function vo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Ln(a),l=1<<s;n|=t[s],a&=~l}return n}function Ru(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Tl(){var t=na;return na<<=1,(na&62914560)===0&&(na=4194304),t}function _o(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function gs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Cu(t,n,a,s,l,u){var g=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var M=t.entanglements,O=t.expirationTimes,Z=t.hiddenUpdates;for(a=g&~a;0<a;){var st=31-Ln(a),pt=1<<st;M[st]=0,O[st]=-1;var Y=Z[st];if(Y!==null)for(Z[st]=null,st=0;st<Y.length;st++){var et=Y[st];et!==null&&(et.lane&=-536870913)}a&=~pt}s!==0&&bl(t,s,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(g&~n))}function bl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Ln(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function C(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Ln(a),l=1<<s;l&n|t[s]&n&&(t[s]|=n),a&=~l}}function Q(t,n){var a=n&-n;return a=(a&42)!==0?1:rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function J(){var t=Bt.p;return t!==0?t:(t=window.event,t===void 0?32:Iv(t.type))}function Et(t,n){var a=Bt.p;try{return Bt.p=t,n()}finally{Bt.p=a}}var At=Math.random().toString(36).slice(2),Tt="__reactFiber$"+At,Dt="__reactProps$"+At,$t="__reactContainer$"+At,ie="__reactEvents$"+At,Kt="__reactListeners$"+At,Ae="__reactHandles$"+At,Ce="__reactResources$"+At,je="__reactMarker$"+At,Ge="__reactLoad$"+At;function ve(t){delete t[Tt],delete t[Dt],delete t[Kt],delete t[Ae]}function Wt(t){var n;if(n=t[Tt])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[Tt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=_v(t);t!==null;){if(a=t[Tt])return a;t=_v(t)}return n}t=a,a=t.parentNode}return null}function Ke(t){if(t=t[Tt]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Se(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function xn(t){var n=t[Ce];return n||(n=t[Ce]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function We(t){t[je]=!0}function On(t){t[Ge]=void 0}var Na=new Set,Ve={};function sn(t,n){hn(t,n),hn(t+"Capture",n)}function hn(t,n){for(Ve[t]=n,t=0;t<n.length;t++)Na.add(n[t])}var Tn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),bn={},$s={};function aa(t){return ne.call($s,t)?!0:ne.call(bn,t)?!1:Tn.test(t)?$s[t]=!0:(bn[t]=!0,!1)}var Ne=!1;function Hp(){var t=Ne;return Ne=!1,t}function Al(t,n,a){if(aa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Rl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function sa(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function ei(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Gp(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Hx(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var l=s.get,u=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(g){a=""+g,u.call(this,g)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(g){a=""+g},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function wu(t){if(!t._valueTracker){var n=Gp(t)?"checked":"value";t._valueTracker=Hx(t,n,""+t[n])}}function Vp(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Gp(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var Gx=/[\n"\\]/g;function di(t){return t.replace(Gx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Nu(t,n,a,s,l,u,g,M){t.name="",g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.type=g:t.removeAttribute("type"),n!=null?g==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ei(n)):t.value!==""+ei(n)&&(t.value=""+ei(n)):g!=="submit"&&g!=="reset"||t.removeAttribute("value"),n!=null?g==="number"&&t.value==n?Du(t,ei(t.value)):Du(t,ei(n)):a!=null?Du(t,ei(a)):s!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?t.name=""+ei(M):t.removeAttribute("name")}function kp(t,n,a,s,l,u,g,M){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),n!=null||a!=null){if(!(u!=="submit"&&u!=="reset"||n!=null)){wu(t);return}a=a!=null?""+ei(a):"",n=n!=null?""+ei(n):a,M||n===t.value||(t.value=n),t.defaultValue=n}s=s??l,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=M?t.checked:!!s,t.defaultChecked=!!s,g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"&&(t.name=g),wu(t)}function Du(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function tr(t,n,a,s){if(t=t.options,n){n={};for(var l=0;l<a.length;l++)n["$"+a[l]]=!0;for(a=0;a<t.length;a++)l=n.hasOwnProperty("$"+t[a].value),t[a].selected!==l&&(t[a].selected=l),l&&s&&(t[a].defaultSelected=!0)}else{for(a=""+ei(a),n=null,l=0;l<t.length;l++){if(t[l].value===a){t[l].selected=!0,s&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function jp(t,n,a){if(n!=null&&(n=""+ei(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ei(a):""}function Xp(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Nt(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=ei(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),wu(t)}function er(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Vx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Yp(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Vx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function qp(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Ne=!0);for(var l in n)s=n[l],n.hasOwnProperty(l)&&a[l]!==s&&(Yp(t,l,s),Ne=!0)}else for(var u in n)n.hasOwnProperty(u)&&Yp(t,u,n[u])}function Uu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),jx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cl(t){return jx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Fi(){}var Lu=null;function Ou(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var nr=null,ir=null;function Wp(t){var n=Ke(t);if(n&&(t=n.stateNode)){var a=t[Dt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Nu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var l=s[Dt]||null;if(!l)throw Error(r(90));Nu(s,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Vp(s)}break t;case"textarea":jp(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&tr(t,!!a.multiple,n,!1)}}}var zu=!1;function Zp(t,n,a){if(zu)return t(n,a);zu=!0;try{var s=t(n);return s}finally{if(zu=!1,(nr!==null||ir!==null)&&(Cc(),nr&&(n=nr,t=ir,ir=nr=null,Wp(n),t)))for(n=0;n<t.length;n++)Wp(t[n])}}function xo(t,n){var a=t.stateNode;if(a===null)return null;var s=a[Dt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pu=!1;if(ra)try{var yo={};Object.defineProperty(yo,"passive",{get:function(){Pu=!0}}),window.addEventListener("test",yo,yo),window.removeEventListener("test",yo,yo)}catch{Pu=!1}var Da=null,Fu=null,wl=null;function Kp(){if(wl)return wl;var t,n=Fu,a=n.length,s,l="value"in Da?Da.value:Da.textContent,u=l.length;for(t=0;t<a&&n[t]===l[t];t++);var g=a-t;for(s=1;s<=g&&n[a-s]===l[u-s];s++);return wl=l.slice(t,1<s?1-s:void 0)}function Nl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Dl(){return!0}function Qp(){return!1}function Gn(t){function n(a,s,l,u,g){this._reactName=a,this._targetInst=l,this.type=s,this.nativeEvent=u,this.target=g,this.currentTarget=null;for(var M in t)t.hasOwnProperty(M)&&(a=t[M],this[M]=a?a(u):u[M]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Dl:Qp,this.isPropagationStopped=Qp,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Dl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Dl)},persist:function(){},isPersistent:Dl}),n}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ul=Gn(Ua),So=z({},Ua,{view:0,detail:0}),Xx=Gn(So),Iu,Bu,Eo,Ll=z({},So,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Gu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Eo&&(Eo&&t.type==="mousemove"?(Iu=t.screenX-Eo.screenX,Bu=t.screenY-Eo.screenY):Bu=Iu=0,Eo=t),Iu)},movementY:function(t){return"movementY"in t?t.movementY:Bu}}),Jp=Gn(Ll),Yx=z({},Ll,{dataTransfer:0}),qx=Gn(Yx),Wx=z({},So,{relatedTarget:0}),Hu=Gn(Wx),Zx=z({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),Kx=Gn(Zx),Qx=z({},Ua,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Jx=Gn(Qx),$x=z({},Ua,{data:0}),$p=Gn($x),ty={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ey={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ny={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function iy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ny[t])?!!n[t]:!1}function Gu(){return iy}var ay=z({},So,{key:function(t){if(t.key){var n=ty[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Nl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ey[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Gu,charCode:function(t){return t.type==="keypress"?Nl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Nl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),sy=Gn(ay),ry=z({},Ll,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tm=Gn(ry),oy=z({},Ua,{submitter:0}),ly=Gn(oy),cy=z({},So,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Gu}),uy=Gn(cy),fy=z({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),dy=Gn(fy),hy=z({},Ll,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),py=Gn(hy),my=z({},Ua,{newState:0,oldState:0,source:0}),gy=Gn(my),vy=[9,13,27,32],Vu=ra&&"CompositionEvent"in window,Mo=null;ra&&"documentMode"in document&&(Mo=document.documentMode);var _y=ra&&"TextEvent"in window&&!Mo,em=ra&&(!Vu||Mo&&8<Mo&&11>=Mo),nm=" ",im=!1;function am(t,n){switch(t){case"keyup":return vy.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ar=!1;function xy(t,n){switch(t){case"compositionend":return sm(n);case"keypress":return n.which!==32?null:(im=!0,nm);case"textInput":return t=n.data,t===nm&&im?null:t;default:return null}}function yy(t,n){if(ar)return t==="compositionend"||!Vu&&am(t,n)?(t=Kp(),wl=Fu=Da=null,ar=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return em&&n.locale!=="ko"?null:n.data;default:return null}}var Sy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!Sy[t.type]:n==="textarea"}function om(t,n,a,s){nr?ir?ir.push(s):ir=[s]:nr=s,n=Oc(n,"onChange"),0<n.length&&(a=new Ul("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var To=null,bo=null;function Ey(t){W0(t,0)}function Ol(t){var n=Se(t);if(Vp(n))return t}function lm(t,n){if(t==="change")return n}var cm=!1;if(ra){var ku;if(ra){var ju="oninput"in document;if(!ju){var um=document.createElement("div");um.setAttribute("oninput","return;"),ju=typeof um.oninput=="function"}ku=ju}else ku=!1;cm=ku&&(!document.documentMode||9<document.documentMode)}function fm(){To&&(To.detachEvent("onpropertychange",dm),bo=To=null)}function dm(t){if(t.propertyName==="value"&&Ol(bo)){var n=[];om(n,bo,t,Ou(t)),Zp(Ey,n)}}function My(t,n,a){t==="focusin"?(fm(),To=n,bo=a,To.attachEvent("onpropertychange",dm)):t==="focusout"&&fm()}function Ty(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ol(bo)}function by(t,n){if(t==="click")return Ol(n)}function Ay(t,n){if(t==="input"||t==="change")return Ol(n)}function Ry(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ni=typeof Object.is=="function"?Object.is:Ry;function Ao(t,n){if(ni(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var l=a[s];if(!ne.call(n,l)||!ni(t[l],n[l]))return!1}return!0}function Xu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function hm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function pm(t,n){var a=hm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=hm(a)}}function mm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?mm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function gm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Xu(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=Xu(t.document)}return n}function Yu(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var Cy=ra&&"documentMode"in document&&11>=document.documentMode,sr=null,qu=null,Ro=null,Wu=!1;function vm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Wu||sr==null||sr!==Xu(s)||(s=sr,"selectionStart"in s&&Yu(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Ro&&Ao(Ro,s)||(Ro=s,s=Oc(qu,"onSelect"),0<s.length&&(n=new Ul("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=sr)))}function vs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var rr={animationend:vs("Animation","AnimationEnd"),animationiteration:vs("Animation","AnimationIteration"),animationstart:vs("Animation","AnimationStart"),transitionrun:vs("Transition","TransitionRun"),transitionstart:vs("Transition","TransitionStart"),transitioncancel:vs("Transition","TransitionCancel"),transitionend:vs("Transition","TransitionEnd")},Zu={},_m={};ra&&(_m=document.createElement("div").style,"AnimationEvent"in window||(delete rr.animationend.animation,delete rr.animationiteration.animation,delete rr.animationstart.animation),"TransitionEvent"in window||delete rr.transitionend.transition);function _s(t){if(Zu[t])return Zu[t];if(!rr[t])return t;var n=rr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in _m)return Zu[t]=n[a];return t}var xm=_s("animationend"),ym=_s("animationiteration"),Sm=_s("animationstart"),wy=_s("transitionrun"),Ny=_s("transitionstart"),Dy=_s("transitioncancel"),Em=_s("transitionend"),Mm=new Map,Ku="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ku.push("scrollEnd");function Mi(t,n){Mm.set(t,n),sn(n,[t])}var Uy=0;function oa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=Uy++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Tm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ar;if(a!==null)for(var s=0;s<a.length;s++){var l=t[a[s]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function la(t,n){return t=Tm(t),n=Tm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var zl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},hi=[],or=0,Qu=0;function Pl(){for(var t=or,n=Qu=or=0;n<t;){var a=hi[n];hi[n++]=null;var s=hi[n];hi[n++]=null;var l=hi[n];hi[n++]=null;var u=hi[n];if(hi[n++]=null,s!==null&&l!==null){var g=s.pending;g===null?l.next=l:(l.next=g.next,g.next=l),s.pending=l}u!==0&&bm(a,l,u)}}function Fl(t,n,a,s){hi[or++]=t,hi[or++]=n,hi[or++]=a,hi[or++]=s,Qu|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function Ju(t,n,a,s){return Fl(t,n,a,s),Il(t)}function xs(t,n){return Fl(t,null,null,n),Il(t)}function bm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var l=!1,u=t.return;u!==null;)u.childLanes|=a,s=u.alternate,s!==null&&(s.childLanes|=a),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&n!==null&&(l=31-Ln(a),t=u.hiddenUpdates,s=t[l],s===null?t[l]=[n]:s.push(n),n.lane=a|536870912),u):null}function Il(t){if(50<Zo)throw Zo=0,Rc=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var lr={};function Ly(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,n,a,s){return new Ly(t,n,a,s)}function $u(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ca(t,n){var a=t.alternate;return a===null?(a=qn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Am(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Bl(t,n,a,s,l,u){var g=0;if(s=t,typeof s=="function")$u(s)&&(g=1);else if(typeof s=="string")g=oE(t,a,ye.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case It:return t=qn(31,a,n,l),t.elementType=It,t.lanes=u,t;case I:return ys(a.children,l,u,n);case $:g=8,l|=24;break;case nt:return t=qn(12,a,n,l|2),t.elementType=nt,t.lanes=u,t;case it:return t=qn(13,a,n,l),t.elementType=it,t.lanes=u,t;case W:return t=qn(19,a,n,l),t.elementType=W,t.lanes=u,t;case Ht:case N:return t=l|32,t=qn(30,a,n,t),t.elementType=N,t.lanes=u,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ct:g=10;break t;case ut:g=9;break t;case k:g=11;break t;case _t:g=14;break t;case yt:g=16,s=null;break t}g=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=qn(g,a,n,l),n.elementType=t,n.type=s,n.lanes=u,n}function ys(t,n,a,s){return t=qn(7,t,s,n),t.lanes=a,t}function tf(t,n,a){return t=qn(6,t,null,n),t.lanes=a,t}function Rm(t){var n=qn(18,null,null,0);return n.stateNode=t,n}function ef(t,n,a){return n=qn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Cm=new WeakMap;function pi(t,n){if(typeof t=="object"&&t!==null){var a=Cm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:te(n)},Cm.set(t,n),n)}return{value:t,source:n,stack:te(n)}}var cr=[],ur=0,Hl=null,Co=0,mi=[],gi=0,La=null,Ii=1,Bi="";function ua(t,n){cr[ur++]=Co,cr[ur++]=Hl,Hl=t,Co=n}function wm(t,n,a){mi[gi++]=Ii,mi[gi++]=Bi,mi[gi++]=La,La=t;var s=Ii;t=Bi;var l=32-Ln(s)-1;s&=~(1<<l),a+=1;var u=32-Ln(n)+l;if(30<u){var g=l-l%5;u=(s&(1<<g)-1).toString(32),s>>=g,l-=g,Ii=1<<32-Ln(n)+l|a<<l|s,Bi=u+t}else Ii=1<<u|a<<l|s,Bi=t}function Gl(t){t.return!==null&&(ua(t,1),wm(t,1,0))}function nf(t){for(;t===Hl;)Hl=cr[--ur],cr[ur]=null,Co=cr[--ur],cr[ur]=null;for(;t===La;)La=mi[--gi],mi[gi]=null,Bi=mi[--gi],mi[gi]=null,Ii=mi[--gi],mi[gi]=null}function Nm(t,n){mi[gi++]=Ii,mi[gi++]=Bi,mi[gi++]=La,Ii=n.id,Bi=n.overflow,La=t}var yn=null,Xe=null,pe=!1,Oa=null,vi=!1,af=Error(r(519));function za(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw wo(pi(n,t)),af}function Dm(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Tt]=t,n[Dt]=s,a){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(a=0;a<Qo.length;a++)xe(Qo[a],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),kp(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),Xp(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||J0(n.textContent,a)?(s.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),s.onScroll!=null&&xe("scroll",n),s.onScrollEnd!=null&&xe("scrollend",n),s.onClick!=null&&(n.onclick=Fi),n=!0):n=!1,n||za(t,!0)}function Vl(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:yn=yn.return}}function fr(t){if(t!==yn)return!1;if(!pe)return Vl(t),pe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Od(t.type,t.memoizedProps)),a=!a),a&&Xe&&za(t),Vl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Xe=vv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Xe=vv(t)}else n===27?(n=Xe,Qa(t.type)?(t=kd,kd=null,Xe=t):Xe=n):Xe=yn?xi(t.stateNode.nextSibling):null;return!0}function Ss(){Xe=yn=null,pe=!1}function sf(){var t=Oa;return t!==null&&(Kn===null?Kn=t:Kn.push.apply(Kn,t),Oa=null),t}function wo(t){Oa===null?Oa=[t]:Oa.push(t)}var rf=se(null),Es=null,fa=null;function Pa(t,n,a){Ct(rf,n._currentValue),n._currentValue=a}function da(t){t._currentValue=rf.current,Jt(rf)}function kl(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function of(t,n,a,s){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var u=l.dependencies;if(u!==null){var g=l.child;u=u.firstContext;t:for(;u!==null;){var M=u;u=l;for(var O=0;O<n.length;O++)if(M.context===n[O]){u.lanes|=a,M=u.alternate,M!==null&&(M.lanes|=a),kl(u.return,a,t),s||(g=null);break t}u=M.next}}else if(l.tag===18){if(g=l.return,g===null)throw Error(r(341));g.lanes|=a,u=g.alternate,u!==null&&(u.lanes|=a),kl(g,a,t),g=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=a,g=l.alternate,g!==null&&(g.lanes|=a),kl(l.return,a,t),g=l.child,g=g!==null?g.sibling:null):g=l.child;if(g!==null)g.return=l;else for(g=l;g!==null;){if(g===t){g=null;break}if(l=g.sibling,l!==null){l.return=g.return,g=l;break}g=g.return}l=g}}function Ms(t,n,a,s){t=null;for(var l=n,u=!1;l!==null;){if(!u){if((l.flags&524288)!==0)u=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var g=l.alternate;if(g===null)throw Error(r(387));if(g=g.memoizedProps,g!==null){var M=l.type;ni(l.pendingProps.value,g.value)||(t!==null?t.push(M):t=[M])}}else if(l===A.current){if(g=l.alternate,g===null)throw Error(r(387));g.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Pr):t=[Pr])}l=l.return}return t!==null&&of(n,t,a,s),n.flags|=262144,t!==null}function jl(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ts(t){Es=t,fa=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function An(t){return Um(Es,t)}function Xl(t,n){return Es===null&&Ts(t),Um(t,n)}function Um(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},fa===null){if(t===null)throw Error(r(308));fa=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else fa=fa.next=n;return a}var Oy=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},zy=o.unstable_scheduleCallback,Py=o.unstable_NormalPriority,rn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function lf(){return{controller:new Oy,data:new Map,refCount:0}}function No(t){t.refCount--,t.refCount===0&&zy(Py,function(){t.controller.abort()})}function Lm(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Do=null;function Fy(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Uo=null,cf=0,bs=0,dr=null;function Iy(t,n){if(Uo===null){var a=Uo=[];cf=0,bs=bd(),dr={status:"pending",value:void 0,then:function(s){a.push(s)}}}return cf++,n.then(Om,Om),n}function Om(){if(--cf===0&&(Do=null,Uo!==null)){dr!==null&&(dr.status="fulfilled");var t=Uo;Uo=null,bs=0,dr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function By(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var l=0;l<a.length;l++)(0,a[l])(n)},function(l){for(s.status="rejected",s.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),s}var zm=Rt.S;Rt.S=function(t,n){if(R0=j(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&Iy(t,n),Do!==null)for(var a=Nr;a!==null;)Lm(a,Do),a=a.next;if(a=t.types,a!==null){for(var s=Nr;s!==null;)Lm(s,a),s=s.next;if(bs!==0){s=Do,s===null&&(s=Do=[]);for(var l=0;l<a.length;l++){var u=a[l];s.indexOf(u)===-1&&s.push(u)}}}zm!==null&&zm(t,n)};var As=se(null);function uf(){var t=As.current;return t!==null?t:ke.pooledCache}function Yl(t,n){n===null?Ct(As,As.current):Ct(As,n.pool)}function Pm(){var t=uf();return t===null?null:{parent:rn._currentValue,pool:t}}var hr=Error(r(460)),ff=Error(r(474)),ql=Error(r(542)),Wl={then:function(){}};function Fm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Im(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Fi,Fi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hm(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Fi,Fi);else{if(t=ke,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=s}},function(s){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,Hm(t),t}throw Cs=n,hr}}function Rs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cs=a,hr):a}}var Cs=null;function Bm(){if(Cs===null)throw Error(r(459));var t=Cs;return Cs=null,t}function Hm(t){if(t===hr||t===ql)throw Error(r(483))}var pr=null,Lo=0;function Zl(t){var n=Lo;return Lo+=1,pr===null&&(pr=[]),Im(pr,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Kl(t,n){throw n.$$typeof===G?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function Gm(t){function n(q,H){if(t){var tt=q.deletions;tt===null?(q.deletions=[H],q.flags|=16):tt.push(H)}}function a(q,H){if(!t)return null;for(;H!==null;)n(q,H),H=H.sibling;return null}function s(q){for(var H=new Map;q!==null;)q.key===null?H.set(q.index,q):H.set(q.key,q),q=q.sibling;return H}function l(q,H){return q=ca(q,H),q.index=0,q.sibling=null,q}function u(q,H,tt){return q.index=tt,t?(tt=q.alternate,tt!==null?(tt=tt.index,tt<H?(q.flags|=2,H):tt):(q.flags|=134217730,H)):(q.flags|=1048576,H)}function g(q){return t&&q.alternate===null&&(q.flags|=134217730),q}function M(q,H,tt,ht){return H===null||H.tag!==6?(H=tf(tt,q.mode,ht),H.return=q,H):(H=l(H,tt),H.return=q,H)}function O(q,H,tt,ht){var Gt=tt.type;return Gt===I?(q=st(q,H,tt.props.children,ht,tt.key),Fa(q,tt),q):H!==null&&(H.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===yt&&Rs(Gt)===H.type)?(H=l(H,tt.props),Fa(H,tt),H.return=q,H):(H=Bl(tt.type,tt.key,tt.props,null,q.mode,ht),Fa(H,tt),H.return=q,H)}function Z(q,H,tt,ht){return H===null||H.tag!==4||H.stateNode.containerInfo!==tt.containerInfo||H.stateNode.implementation!==tt.implementation?(H=ef(tt,q.mode,ht),H.return=q,H):(H=l(H,tt.children||[]),H.return=q,H)}function st(q,H,tt,ht,Gt){return H===null||H.tag!==7?(H=ys(tt,q.mode,ht,Gt),H.return=q,H):(H=l(H,tt),H.return=q,H)}function pt(q,H,tt){if(typeof H=="string"&&H!==""||typeof H=="number"||typeof H=="bigint")return H=tf(""+H,q.mode,tt),H.return=q,H;if(typeof H=="object"&&H!==null){switch(H.$$typeof){case D:return tt=Bl(H.type,H.key,H.props,null,q.mode,tt),Fa(tt,H),tt.return=q,tt;case w:return H=ef(H,q.mode,tt),H.return=q,H;case yt:return H=Rs(H),pt(q,H,tt)}if(Nt(H)||dt(H))return H=ys(H,q.mode,tt,null),H.return=q,H;if(typeof H.then=="function")return pt(q,Zl(H),tt);if(H.$$typeof===ct)return pt(q,Xl(q,H),tt);Kl(q,H)}return null}function Y(q,H,tt,ht){var Gt=H!==null?H.key:null;if(typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint")return Gt!==null?null:M(q,H,""+tt,ht);if(typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case D:return tt.key===Gt?O(q,H,tt,ht):null;case w:return tt.key===Gt?Z(q,H,tt,ht):null;case yt:return tt=Rs(tt),Y(q,H,tt,ht)}if(Nt(tt)||dt(tt))return Gt!==null?null:st(q,H,tt,ht,null);if(typeof tt.then=="function")return Y(q,H,Zl(tt),ht);if(tt.$$typeof===ct)return Y(q,H,Xl(q,tt),ht);Kl(q,tt)}return null}function et(q,H,tt,ht,Gt){if(typeof ht=="string"&&ht!==""||typeof ht=="number"||typeof ht=="bigint")return q=q.get(tt)||null,M(H,q,""+ht,Gt);if(typeof ht=="object"&&ht!==null){switch(ht.$$typeof){case D:return q=q.get(ht.key===null?tt:ht.key)||null,O(H,q,ht,Gt);case w:return q=q.get(ht.key===null?tt:ht.key)||null,Z(H,q,ht,Gt);case yt:return ht=Rs(ht),et(q,H,tt,ht,Gt)}if(Nt(ht)||dt(ht))return q=q.get(tt)||null,st(H,q,ht,Gt,null);if(typeof ht.then=="function")return et(q,H,tt,Zl(ht),Gt);if(ht.$$typeof===ct)return et(q,H,tt,Xl(H,ht),Gt);Kl(H,ht)}return null}function wt(q,H,tt,ht){for(var Gt=null,Me=null,Zt=H,ee=H=0,cn=null;Zt!==null&&ee<tt.length;ee++){Zt.index>ee?(cn=Zt,Zt=null):cn=Zt.sibling;var Re=Y(q,Zt,tt[ee],ht);if(Re===null){Zt===null&&(Zt=cn);break}t&&Zt&&Re.alternate===null&&n(q,Zt),H=u(Re,H,ee),Me===null?Gt=Re:Me.sibling=Re,Me=Re,Zt=cn}if(ee===tt.length)return a(q,Zt),pe&&ua(q,ee),Gt;if(Zt===null){for(;ee<tt.length;ee++)Zt=pt(q,tt[ee],ht),Zt!==null&&(H=u(Zt,H,ee),Me===null?Gt=Zt:Me.sibling=Zt,Me=Zt);return pe&&ua(q,ee),Gt}for(Zt=s(Zt);ee<tt.length;ee++)cn=et(Zt,q,ee,tt[ee],ht),cn!==null&&(t&&(Re=cn.alternate,Re!==null&&Zt.delete(Re.key===null?ee:Re.key)),H=u(cn,H,ee),Me===null?Gt=cn:Me.sibling=cn,Me=cn);return t&&Zt.forEach(function(ns){return n(q,ns)}),pe&&ua(q,ee),Gt}function Xt(q,H,tt,ht){if(tt==null)throw Error(r(151));for(var Gt=null,Me=null,Zt=H,ee=H=0,cn=null,Re=tt.next();Zt!==null&&!Re.done;ee++,Re=tt.next()){Zt.index>ee?(cn=Zt,Zt=null):cn=Zt.sibling;var ns=Y(q,Zt,Re.value,ht);if(ns===null){Zt===null&&(Zt=cn);break}t&&Zt&&ns.alternate===null&&n(q,Zt),H=u(ns,H,ee),Me===null?Gt=ns:Me.sibling=ns,Me=ns,Zt=cn}if(Re.done)return a(q,Zt),pe&&ua(q,ee),Gt;if(Zt===null){for(;!Re.done;ee++,Re=tt.next())Re=pt(q,Re.value,ht),Re!==null&&(H=u(Re,H,ee),Me===null?Gt=Re:Me.sibling=Re,Me=Re);return pe&&ua(q,ee),Gt}for(Zt=s(Zt);!Re.done;ee++,Re=tt.next())Re=et(Zt,q,ee,Re.value,ht),Re!==null&&(t&&(cn=Re.alternate,cn!==null&&Zt.delete(cn.key===null?ee:cn.key)),H=u(Re,H,ee),Me===null?Gt=Re:Me.sibling=Re,Me=Re);return t&&Zt.forEach(function(xE){return n(q,xE)}),pe&&ua(q,ee),Gt}function ue(q,H,tt,ht){if(typeof tt=="object"&&tt!==null&&tt.type===I&&tt.key===null&&tt.props.ref===void 0&&(tt=tt.props.children),typeof tt=="object"&&tt!==null){switch(tt.$$typeof){case D:t:{for(var Gt=tt.key;H!==null;){if(H.key===Gt){if(Gt=tt.type,Gt===I){if(H.tag===7){a(q,H.sibling),ht=l(H,tt.props.children),Fa(ht,tt),ht.return=q,q=ht;break t}}else if(H.elementType===Gt||typeof Gt=="object"&&Gt!==null&&Gt.$$typeof===yt&&Rs(Gt)===H.type){a(q,H.sibling),ht=l(H,tt.props),Fa(ht,tt),ht.return=q,q=ht;break t}a(q,H);break}else n(q,H);H=H.sibling}tt.type===I?(ht=ys(tt.props.children,q.mode,ht,tt.key),Fa(ht,tt),ht.return=q,q=ht):(ht=Bl(tt.type,tt.key,tt.props,null,q.mode,ht),Fa(ht,tt),ht.return=q,q=ht)}return g(q);case w:t:{for(Gt=tt.key;H!==null;){if(H.key===Gt)if(H.tag===4&&H.stateNode.containerInfo===tt.containerInfo&&H.stateNode.implementation===tt.implementation){a(q,H.sibling),ht=l(H,tt.children||[]),ht.return=q,q=ht;break t}else{a(q,H);break}else n(q,H);H=H.sibling}ht=ef(tt,q.mode,ht),ht.return=q,q=ht}return g(q);case yt:return tt=Rs(tt),ue(q,H,tt,ht)}if(Nt(tt))return wt(q,H,tt,ht);if(dt(tt)){if(Gt=dt(tt),typeof Gt!="function")throw Error(r(150));return tt=Gt.call(tt),Xt(q,H,tt,ht)}if(typeof tt.then=="function")return ue(q,H,Zl(tt),ht);if(tt.$$typeof===ct)return ue(q,H,Xl(q,tt),ht);Kl(q,tt)}return typeof tt=="string"&&tt!==""||typeof tt=="number"||typeof tt=="bigint"?(tt=""+tt,H!==null&&H.tag===6?(a(q,H.sibling),ht=l(H,tt),ht.return=q,q=ht):(a(q,H),ht=tf(tt,q.mode,ht),ht.return=q,q=ht),g(q)):a(q,H)}return function(q,H,tt,ht){try{Lo=0;var Gt=ue(q,H,tt,ht);return pr=null,Gt}catch(Zt){if(Zt===hr||Zt===ql)throw Zt;var Me=qn(29,Zt,null,q.mode);return Me.lanes=ht,Me.return=q,Me}finally{}}}var ws=Gm(!0),Vm=Gm(!1),Ia=!1;function df(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ba(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ha(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Le&2)!==0){var l=s.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),s.pending=n,n=Il(t),bm(t,null,a),n}return Fl(t,s,n,a),Il(t)}function Oo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,C(t,a)}}function pf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var l=null,u=null;if(a=a.firstBaseUpdate,a!==null){do{var g={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};u===null?l=u=g:u=u.next=g,a=a.next}while(a!==null);u===null?l=u=n:u=u.next=n}else l=u=n;a={baseState:s.baseState,firstBaseUpdate:l,lastBaseUpdate:u,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var mf=!1;function zo(){if(mf){var t=dr;if(t!==null)throw t}}function Po(t,n,a,s){mf=!1;var l=t.updateQueue;Ia=!1;var u=l.firstBaseUpdate,g=l.lastBaseUpdate,M=l.shared.pending;if(M!==null){l.shared.pending=null;var O=M,Z=O.next;O.next=null,g===null?u=Z:g.next=Z,g=O;var st=t.alternate;st!==null&&(st=st.updateQueue,M=st.lastBaseUpdate,M!==g&&(M===null?st.firstBaseUpdate=Z:M.next=Z,st.lastBaseUpdate=O))}if(u!==null){var pt=l.baseState;g=0,st=Z=O=null,M=u;do{var Y=M.lane&-536870913,et=Y!==M.lane;if(et?(Ee&Y)===Y:(s&Y)===Y){Y!==0&&Y===bs&&(mf=!0),st!==null&&(st=st.next={lane:0,tag:M.tag,payload:M.payload,callback:null,next:null});t:{var wt=t,Xt=M;Y=n;var ue=a;switch(Xt.tag){case 1:if(wt=Xt.payload,typeof wt=="function"){pt=wt.call(ue,pt,Y);break t}pt=wt;break t;case 3:wt.flags=wt.flags&-65537|128;case 0:if(wt=Xt.payload,Y=typeof wt=="function"?wt.call(ue,pt,Y):wt,Y==null)break t;pt=z({},pt,Y);break t;case 2:Ia=!0}}Y=M.callback,Y!==null&&(t.flags|=64,et&&(t.flags|=8192),et=l.callbacks,et===null?l.callbacks=[Y]:et.push(Y))}else et={lane:Y,tag:M.tag,payload:M.payload,callback:M.callback,next:null},st===null?(Z=st=et,O=pt):st=st.next=et,g|=Y;if(M=M.next,M===null){if(M=l.shared.pending,M===null)break;et=M,M=et.next,et.next=null,l.lastBaseUpdate=et,l.shared.pending=null}}while(!0);st===null&&(O=pt),l.baseState=O,l.firstBaseUpdate=Z,l.lastBaseUpdate=st,u===null&&(l.shared.lanes=0),qa|=g,t.lanes=g,t.memoizedState=pt}}function km(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function jm(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)km(a[t],n)}var Ga=se(null),Ql=se(0);function Xm(t,n){t=va,Ct(Ql,t),Ct(Ga,n),va=t|n.baseLanes}function gf(){Ct(Ql,va),Ct(Ga,Ga.current)}function vf(){va=Ql.current,Jt(Ga),Jt(Ql)}var Rn=se(null),zn=null;function Va(t){var n=t.alternate;Ct(Cn,Cn.current&1),Ct(Rn,t),zn===null&&(n===null||Ga.current!==null||n.memoizedState!==null)&&(zn=t)}function _f(t){Ct(Cn,Cn.current),Ct(Rn,t),zn===null&&(zn=t)}function Ym(t){t.tag===22?(Ct(Cn,Cn.current),Ct(Rn,t),zn===null&&(zn=t)):ka()}function ka(){Ct(Cn,Cn.current),Ct(Rn,Rn.current)}function ii(t){Jt(Rn),zn===t&&(zn=null),Jt(Cn)}var Cn=se(0);function Fo(t,n){Ct(Rn,Rn.current),Ct(Cn,n)}function xf(t){Jt(Cn),Jt(Rn),zn===t&&(zn=null)}function Jl(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Gd(a)||Vd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ha=0,ce=null,Be=null,on=null,$l=!1,mr=!1,Ns=!1,tc=0,Io=0,gr=null,Hy=0;function $e(){throw Error(r(321))}function yf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ni(t[a],n[a]))return!1;return!0}function Sf(t,n,a,s,l,u){return ha=u,ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Rt.H=t===null||t.memoizedState===null?wg:Ng,Ns=!1,u=a(s,l),Ns=!1,mr&&(u=Wm(n,a,s,l)),qm(t),u}function qm(t){Rt.H=oc;var n=Be!==null&&Be.next!==null;if(ha=0,on=Be=ce=null,$l=!1,Io=0,gr=null,n)throw Error(r(300));t===null||ln||(t=t.dependencies,t!==null&&jl(t)&&(ln=!0))}function Wm(t,n,a,s){ce=t;var l=0;do{if(mr&&(gr=null),Io=0,mr=!1,25<=l)throw Error(r(301));if(l+=1,on=Be=null,t.updateQueue!=null){var u=t.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}Rt.H=Wy,u=n(a,s)}while(mr);return u}function Gy(){var t=Rt.H,n=t.useState()[0];return n=typeof n.then=="function"?Bo(n):n,t=t.useState()[0],(Be!==null?Be.memoizedState:null)!==t&&(ce.flags|=1024),n}function Ef(){var t=tc!==0;return tc=0,t}function Mf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Tf(t){if($l){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}$l=!1}ha=0,on=Be=ce=null,mr=!1,Io=tc=0,gr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?ce.memoizedState=on=t:on=on.next=t,on}function an(){if(Be===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=Be.next;var n=on===null?ce.memoizedState:on.next;if(n!==null)on=n,Be=t;else{if(t===null)throw ce.alternate===null?Error(r(467)):Error(r(310));Be=t,t={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},on===null?ce.memoizedState=on=t:on=on.next=t}return on}function ec(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bo(t){var n=Io;return Io+=1,gr===null&&(gr=[]),t=Im(gr,t,n),n=ce,(on===null?n.memoizedState:on.next)===null&&(n=n.alternate,Rt.H=n===null||n.memoizedState===null?wg:Ng),t}function nc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Bo(t);if(t.$$typeof===K)return;if(t.$$typeof===ct)return An(t)}throw Error(r(438,String(t)))}function bf(t){var n=null,a=ce.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=ce.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ec(),ce.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=Qt;return n.index++,a}function pa(t,n){return typeof n=="function"?n(t):n}function ic(t){var n=an();return Af(n,Be,t)}function Af(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var l=t.baseQueue,u=s.pending;if(u!==null){if(l!==null){var g=l.next;l.next=u.next,u.next=g}n.baseQueue=l=u,s.pending=null}if(u=t.baseState,l===null)t.memoizedState=u;else{n=l.next;var M=g=null,O=null,Z=n,st=!1;do{var pt=Z.lane&-536870913;if(pt!==Z.lane?(Ee&pt)===pt:(ha&pt)===pt){var Y=Z.revertLane;if(Y===0)O!==null&&(O=O.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),pt===bs&&(st=!0);else if((ha&Y)===Y){Z=Z.next,Y===bs&&(st=!0);continue}else pt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},O===null?(M=O=pt,g=u):O=O.next=pt,ce.lanes|=Y,qa|=Y;pt=Z.action,Ns&&a(u,pt),u=Z.hasEagerState?Z.eagerState:a(u,pt)}else Y={lane:pt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},O===null?(M=O=Y,g=u):O=O.next=Y,ce.lanes|=pt,qa|=pt;Z=Z.next}while(Z!==null&&Z!==n);if(O===null?g=u:O.next=M,!ni(u,t.memoizedState)&&(ln=!0,st&&(a=dr,a!==null)))throw a;t.memoizedState=u,t.baseState=g,t.baseQueue=O,s.lastRenderedState=u}return l===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Rf(t){var n=an(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,l=a.pending,u=n.memoizedState;if(l!==null){a.pending=null;var g=l=l.next;do u=t(u,g.action),g=g.next;while(g!==l);ni(u,n.memoizedState)||(ln=!0),n.memoizedState=u,n.baseQueue===null&&(n.baseState=u),a.lastRenderedState=u}return[u,s]}function Zm(t,n,a){var s=ce,l=an(),u=pe;if(u){if(a===void 0)throw Error(r(407));a=a()}else a=n();var g=!ni((Be||l).memoizedState,a);if(g&&(l.memoizedState=a,ln=!0),l=l.queue,Nf(Jm.bind(null,s,l,t),[t]),t=l.getSnapshot!==n||g||on!==null&&(on.memoizedState.tag&1)!==0,vr(t?9:8,{destroy:void 0},Qm.bind(null,s,l,a,n),null),t){if(s.flags|=2048,ke===null)throw Error(r(349));u||(ha&127)!==0||Km(s,n,a)}return a}function Km(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ce.updateQueue,n===null?(n=ec(),ce.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function Qm(t,n,a,s){n.value=a,n.getSnapshot=s,$m(n)&&tg(t)}function Jm(t,n,a){return a(function(){$m(n)&&tg(t)})}function $m(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ni(t,a)}catch{return!0}}function tg(t){var n=xs(t,2);n!==null&&Qn(n,t,2)}function Cf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Ns){_n(!0);try{a()}finally{_n(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:t},n}function eg(t,n,a,s){return t.baseState=a,Af(t,Be,typeof s=="function"?s:pa)}function Vy(t,n,a,s,l){if(rc(t))throw Error(r(485));if(t=n.action,t!==null){var u={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(g){u.listeners.push(g)}};Rt.T!==null?a(!0):u.isTransition=!1,s(u),a=n.pending,a===null?(u.next=n.pending=u,ng(n,u)):(u.next=a.next,n.pending=a.next=u)}}function ng(t,n){var a=n.action,s=n.payload,l=t.state;if(n.isTransition){var u=Rt.T,g={};g.types=u!==null?u.types:null,Rt.T=g;try{var M=a(l,s),O=Rt.S;O!==null&&O(g,M),ig(t,n,M)}catch(Z){wf(t,n,Z)}finally{u!==null&&g.types!==null&&(u.types=g.types),Rt.T=u}}else try{u=a(l,s),ig(t,n,u)}catch(Z){wf(t,n,Z)}}function ig(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){ag(t,n,s)},function(s){return wf(t,n,s)}):ag(t,n,a)}function ag(t,n,a){n.status="fulfilled",n.value=a,sg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,ng(t,a)))}function wf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,sg(n),n=n.next;while(n!==s)}t.action=null}function sg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function rg(t,n){return n}function og(t,n){if(pe){var a=ke.formState;if(a!==null){t:{var s=ce;if(pe){if(Xe){e:{for(var l=Xe,u=vi;l.nodeType!==8;){if(!u){l=null;break e}if(l=xi(l.nextSibling),l===null){l=null;break e}}u=l.data,l=u==="F!"||u==="F"?l:null}if(l){Xe=xi(l.nextSibling),s=l.data==="F!";break t}}za(s)}s=!1}s&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rg,lastRenderedState:n},a.queue=s,a=Ag.bind(null,ce,s),s.dispatch=a,s=Cf(!1),u=zf.bind(null,ce,!1,s.queue),s=Vn(),l={state:n,dispatch:null,action:t,pending:null},s.queue=l,a=Vy.bind(null,ce,l,u,a),l.dispatch=a,s.memoizedState=t,[n,a,!1]}function lg(t){var n=an();return cg(n,Be,t)}function cg(t,n,a){if(n=Af(t,n,rg)[0],t=ic(pa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Bo(n)}catch(g){throw g===hr?ql:g}else s=n;n=an();var l=n.queue,u=l.dispatch;return a!==n.memoizedState&&(ce.flags|=2048,vr(9,{destroy:void 0},ky.bind(null,l,a),null)),[s,u,t]}function ky(t,n){t.action=n}function ug(t){var n=an(),a=Be;if(a!==null)return cg(n,a,t);an(),n=n.memoizedState,a=an();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function vr(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=ce.updateQueue,n===null&&(n=ec(),ce.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function fg(){return an().memoizedState}function ac(t,n,a,s){var l=Vn();ce.flags|=t,l.memoizedState=vr(1|n,{destroy:void 0},a,s===void 0?null:s)}function sc(t,n,a,s){var l=an();s=s===void 0?null:s;var u=l.memoizedState.inst;Be!==null&&s!==null&&yf(s,Be.memoizedState.deps)?l.memoizedState=vr(n,u,a,s):(ce.flags|=t,l.memoizedState=vr(1|n,u,a,s))}function dg(t,n){ac(8390656,8,t,n)}function Nf(t,n){sc(2048,8,t,n)}function jy(t){ce.flags|=4;var n=ce.updateQueue;if(n===null)n=ec(),ce.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function hg(t){var n=an().memoizedState;return jy({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function pg(t,n){return sc(4,2,t,n)}function mg(t,n){return sc(4,4,t,n)}function gg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function vg(t,n,a){a=a!=null?a.concat([t]):null,sc(4,4,gg.bind(null,n,t),a)}function Df(){}function _g(t,n){var a=an();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&yf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function xg(t,n){var a=an();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&yf(n,s[1]))return s[0];if(s=t(),Ns){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[s,n],s}function Uf(t,n,a){return a===void 0||(ha&1073741824)!==0&&(Ee&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=w0(),ce.lanes|=t,qa|=t,a)}function yg(t,n,a,s){return ni(a,n)?a:Ga.current!==null?(t=Uf(t,a,s),ni(t,n)||(ln=!0),t):(ha&106)===0||(ha&1073741824)!==0&&(Ee&261930)===0?(ln=!0,t.memoizedState=a):(t=w0(),ce.lanes|=t,qa|=t,n)}function Sg(t,n,a,s,l){var u=Bt.p;Bt.p=u!==0&&8>u?u:8;var g=Rt.T,M={};M.types=g!==null?g.types:null,Rt.T=M,zf(t,!1,n,a);try{var O=l(),Z=Rt.S;if(Z!==null&&Z(M,O),O!==null&&typeof O=="object"&&typeof O.then=="function"){var st=By(O,s);Ho(t,n,st,oi(t))}else Ho(t,n,s,oi(t))}catch(pt){Ho(t,n,{then:function(){},status:"rejected",reason:pt},oi())}finally{Bt.p=u,g!==null&&M.types!==null&&(g.types=M.types),Rt.T=g}}function Xy(){}function Lf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var l=Eg(t).queue;Sg(t,l,n,re,a===null?Xy:function(){return Mg(t),a(s)})}function Eg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:pa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Mg(t){var n=Eg(t);n.next===null&&(n=t.alternate.memoizedState),Ho(t,n.next.queue,{},oi())}function Of(){return An(Pr)}function Tg(){return an().memoizedState}function bg(){return an().memoizedState}function Yy(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=oi();t=Ba(a);var s=Ha(n,t,a);s!==null&&(Qn(s,n,a),Oo(s,n,a)),n={cache:lf()},t.payload=n;return}n=n.return}}function qy(t,n,a){var s=oi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},rc(t)?Rg(n,a):(a=Ju(t,n,a,s),a!==null&&(Qn(a,t,s),Cg(a,n,s)))}function Ag(t,n,a){var s=oi();Ho(t,n,a,s)}function Ho(t,n,a,s){var l={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(rc(t))Rg(n,l);else{var u=t.alternate;if(t.lanes===0&&(u===null||u.lanes===0)&&(u=n.lastRenderedReducer,u!==null))try{var g=n.lastRenderedState,M=u(g,a);if(l.hasEagerState=!0,l.eagerState=M,ni(M,g))return Fl(t,n,l,0),ke===null&&Pl(),!1}catch{}finally{}if(a=Ju(t,n,l,s),a!==null)return Qn(a,t,s),Cg(a,n,s),!0}return!1}function zf(t,n,a,s){if(s={lane:2,revertLane:bd(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},rc(t)){if(n)throw Error(r(479))}else n=Ju(t,a,s,2),n!==null&&Qn(n,t,2)}function rc(t){var n=t.alternate;return t===ce||n!==null&&n===ce}function Rg(t,n){mr=$l=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Cg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,C(t,a)}}var oc={readContext:An,use:nc,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e,useEffectEvent:$e},wg={readContext:An,use:nc,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:An,useEffect:dg,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,ac(4194308,4,gg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return ac(4194308,4,t,n)},useInsertionEffect:function(t,n){ac(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var s=t();if(Ns){_n(!0);try{t()}finally{_n(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Vn();if(a!==void 0){var l=a(n);if(Ns){_n(!0);try{a(n)}finally{_n(!1)}}}else l=n;return s.memoizedState=s.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},s.queue=t,t=t.dispatch=qy.bind(null,ce,t),[s.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=Cf(t);var n=t.queue,a=Ag.bind(null,ce,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Df,useDeferredValue:function(t,n){var a=Vn();return Uf(a,t,n)},useTransition:function(){var t=Cf(!1);return t=Sg.bind(null,ce,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=ce,l=Vn();if(pe){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),ke===null)throw Error(r(349));(Ee&127)!==0||Km(s,n,a)}l.memoizedState=a;var u={value:a,getSnapshot:n};return l.queue=u,dg(Jm.bind(null,s,u,t),[t]),s.flags|=2048,vr(9,{destroy:void 0},Qm.bind(null,s,u,a,n),null),a},useId:function(){var t=Vn(),n=ke.identifierPrefix;if(pe){var a=Bi,s=Ii;a=(s&~(1<<32-Ln(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=tc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=Hy++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Of,useFormState:og,useActionState:og,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=zf.bind(null,ce,!0,a),a.dispatch=n,[t,n]},useMemoCache:bf,useCacheRefresh:function(){return Vn().memoizedState=Yy.bind(null,ce)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Le&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Ng={readContext:An,use:nc,useCallback:_g,useContext:An,useEffect:Nf,useImperativeHandle:vg,useInsertionEffect:pg,useLayoutEffect:mg,useMemo:xg,useReducer:ic,useRef:fg,useState:function(){return ic(pa)},useDebugValue:Df,useDeferredValue:function(t,n){var a=an();return yg(a,Be.memoizedState,t,n)},useTransition:function(){var t=ic(pa)[0],n=an().memoizedState;return[typeof t=="boolean"?t:Bo(t),n]},useSyncExternalStore:Zm,useId:Tg,useHostTransitionStatus:Of,useFormState:lg,useActionState:lg,useOptimistic:function(t,n){var a=an();return eg(a,Be,t,n)},useMemoCache:bf,useCacheRefresh:bg,useEffectEvent:hg},Wy={readContext:An,use:nc,useCallback:_g,useContext:An,useEffect:Nf,useImperativeHandle:vg,useInsertionEffect:pg,useLayoutEffect:mg,useMemo:xg,useReducer:Rf,useRef:fg,useState:function(){return Rf(pa)},useDebugValue:Df,useDeferredValue:function(t,n){var a=an();return Be===null?Uf(a,t,n):yg(a,Be.memoizedState,t,n)},useTransition:function(){var t=Rf(pa)[0],n=an().memoizedState;return[typeof t=="boolean"?t:Bo(t),n]},useSyncExternalStore:Zm,useId:Tg,useHostTransitionStatus:Of,useFormState:ug,useActionState:ug,useOptimistic:function(t,n){var a=an();return Be!==null?eg(a,Be,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:bf,useCacheRefresh:bg,useEffectEvent:hg};function Pf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Ff={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Ba(s);l.payload=n,a!=null&&(l.callback=a),n=Ha(t,l,s),n!==null&&(Qn(n,t,s),Oo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=oi(),l=Ba(s);l.tag=1,l.payload=n,a!=null&&(l.callback=a),n=Ha(t,l,s),n!==null&&(Qn(n,t,s),Oo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=oi(),s=Ba(a);s.tag=2,n!=null&&(s.callback=n),n=Ha(t,s,a),n!==null&&(Qn(n,t,a),Oo(n,t,a))}};function Dg(t,n,a,s,l,u,g){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,u,g):n.prototype&&n.prototype.isPureReactComponent?!Ao(a,s)||!Ao(l,u):!0}function Ug(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Ff.enqueueReplaceState(n,n.state,null)}function Ds(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var l in t)a[l]===void 0&&(a[l]=t[l])}return a}function Lg(t){zl(t)}function Og(t){console.error(t)}function zg(t){zl(t)}function lc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function Pg(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function If(t,n,a){return a=Ba(a),a.tag=3,a.payload={element:null},a.callback=function(){lc(t,n)},a}function Fg(t){return t=Ba(t),t.tag=3,t}function Ig(t,n,a,s){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var u=s.value;t.payload=function(){return l(u)},t.callback=function(){Pg(n,a,s)}}var g=a.stateNode;g!==null&&typeof g.componentDidCatch=="function"&&(t.callback=function(){Pg(n,a,s),typeof l!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var M=s.stack;this.componentDidCatch(s.value,{componentStack:M!==null?M:""})})}function Zy(t,n,a,s,l){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Ms(n,a,l,!0),a=Rn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return zn===null?wc():a.alternate===null&&tn===0&&(tn=3),a.flags&=-257,a.flags|=65536,a.lanes=l,s===Wl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ed(t,s,l)),!1;case 22:return a.flags|=65536,s===Wl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ed(t,s,l)),!1}throw Error(r(435,a.tag))}return Ed(t,s,l),wc(),!1}if(pe)return n=Rn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,s!==af&&(t=Error(r(422),{cause:s}),wo(pi(t,a)))):(s!==af&&(n=Error(r(423),{cause:s}),wo(pi(n,a))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,s=pi(s,a),l=If(t.stateNode,s,l),pf(t,l),tn!==4&&(tn=2)),!1;var u=Error(r(520),{cause:s});if(u=pi(u,a),Wo===null?Wo=[u]:Wo.push(u),tn!==4&&(tn=2),n===null)return!0;s=pi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=l&-l,a.lanes|=t,t=If(a.stateNode,s,t),pf(a,t),!1;case 1:if(n=a.type,u=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Wa===null||!Wa.has(u))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Fg(l),Ig(l,t,a,s),pf(a,l),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Bf=Error(r(461)),ln=!1;function pn(t,n,a,s){n.child=t===null?Vm(n,null,a,s):ws(n,t.child,a,s)}function Bg(t,n,a,s,l){a=a.render;var u=n.ref;if("ref"in s){var g={};for(var M in s)M!=="ref"&&(g[M]=s[M])}else g=s;return Ts(n),s=Sf(t,n,a,g,u,l),M=Ef(),t!==null&&!ln?(Mf(t,n,l),ma(t,n,l)):(pe&&M&&Gl(n),n.flags|=1,pn(t,n,s,l),n.child)}function Hg(t,n,a,s,l){if(t===null){var u=a.type;return typeof u=="function"&&!$u(u)&&u.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=u,Gg(t,n,u,s,l)):(t=Bl(a.type,null,s,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(u=t.child,!qf(t,l)){var g=u.memoizedProps;if(a=a.compare,a=a!==null?a:Ao,a(g,s)&&t.ref===n.ref)return ma(t,n,l)}return n.flags|=1,t=ca(u,s),t.ref=n.ref,t.return=n,n.child=t}function Gg(t,n,a,s,l){if(t!==null){var u=t.memoizedProps;if(Ao(u,s)&&t.ref===n.ref)if(ln=!1,n.pendingProps=s=u,qf(t,l))(t.flags&131072)!==0&&(ln=!0);else return n.lanes=t.lanes,ma(t,n,l)}return Hf(t,n,a,s,l)}function Vg(t,n,a,s){var l=s.children,u=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(u=u!==null?u.baseLanes|a:a,t!==null){for(s=n.child=t.child,l=0;s!==null;)l=l|s.lanes|s.childLanes,s=s.sibling;s=l&~u}else s=0,n.child=null;return kg(t,n,u,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Yl(n,u!==null?u.cachePool:null),u!==null?Xm(n,u):gf(),Ym(n);else return s=n.lanes=536870912,kg(t,n,u!==null?u.baseLanes|a:a,a,s)}else u!==null?(Yl(n,u.cachePool),Xm(n,u),ka(),n.memoizedState=null):(t!==null&&Yl(n,null),gf(),ka());return pn(t,n,l,a),n.child}function Go(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function kg(t,n,a,s,l){var u=uf();return u=u===null?null:{parent:rn._currentValue,pool:u},n.memoizedState={baseLanes:a,cachePool:u},t!==null&&Yl(n,null),gf(),Ym(n),t!==null&&Ms(t,n,s,!0),n.childLanes=l,null}function cc(t,n){return n=uc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function jg(t,n,a){return ws(n,t.child,null,a),t=cc(n,n.pendingProps),t.flags|=2,ii(n),n.memoizedState=null,t}function Ky(t,n,a){var s=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(pe){if(s.mode==="hidden")return t=cc(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Go(null,t);if(_f(n),(t=Xe)?(t=gv(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Rm(t),a.return=n,n.child=a,yn=n,Xe=null)):t=null,t===null)throw za(n);return n.lanes=536870912,null}return cc(n,s)}var u=t.memoizedState;if(u!==null){var g=u.dehydrated;if(_f(n),l)if(n.flags&256)n.flags&=-257,n=jg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(ln||Ms(t,n,a,!1),l=(a&t.childLanes)!==0,ln||l){if(Ga.current===null){if(s=ke,s!==null&&(g=Q(s,a),g!==0&&g!==u.retryLane))throw u.retryLane=g,xs(t,g),Qn(s,t,g),Bf;wc()}n=jg(t,n,a)}else t=u.treeContext,Xe=xi(g.nextSibling),yn=n,pe=!0,Oa=null,vi=!1,t!==null&&Nm(n,t),n=cc(n,s),n.flags|=134221824;return n}return t=ca(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function _r(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Hf(t,n,a,s,l){return Ts(n),a=Sf(t,n,a,s,void 0,l),s=Ef(),t!==null&&!ln?(Mf(t,n,l),ma(t,n,l)):(pe&&s&&Gl(n),n.flags|=1,pn(t,n,a,l),n.child)}function Xg(t,n,a,s,l,u){return Ts(n),n.updateQueue=null,a=Wm(n,s,a,l),qm(t),s=Ef(),t!==null&&!ln?(Mf(t,n,u),ma(t,n,u)):(pe&&s&&Gl(n),n.flags|=1,pn(t,n,a,u),n.child)}function Yg(t,n,a,s,l){if(Ts(n),n.stateNode===null){var u=lr,g=a.contextType;typeof g=="object"&&g!==null&&(u=An(g)),u=new a(s,u),n.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Ff,n.stateNode=u,u._reactInternals=n,u=n.stateNode,u.props=s,u.state=n.memoizedState,u.refs={},df(n),g=a.contextType,u.context=typeof g=="object"&&g!==null?An(g):lr,u.state=n.memoizedState,g=a.getDerivedStateFromProps,typeof g=="function"&&(Pf(n,a,g,s),u.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(g=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),g!==u.state&&Ff.enqueueReplaceState(u,u.state,null),Po(n,s,u,l),zo(),u.state=n.memoizedState),typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){u=n.stateNode;var M=n.memoizedProps,O=Ds(a,M);u.props=O;var Z=u.context,st=a.contextType;g=lr,typeof st=="object"&&st!==null&&(g=An(st));var pt=a.getDerivedStateFromProps;st=typeof pt=="function"||typeof u.getSnapshotBeforeUpdate=="function",M=n.pendingProps!==M,st||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(M||Z!==g)&&Ug(n,u,s,g),Ia=!1;var Y=n.memoizedState;u.state=Y,Po(n,s,u,l),zo(),Z=n.memoizedState,M||Y!==Z||Ia?(typeof pt=="function"&&(Pf(n,a,pt,s),Z=n.memoizedState),(O=Ia||Dg(n,a,O,s,Y,Z,g))?(st||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(n.flags|=4194308)):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Z),u.props=s,u.state=Z,u.context=g,s=O):(typeof u.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{u=n.stateNode,hf(t,n),g=n.memoizedProps,st=Ds(a,g),u.props=st,pt=n.pendingProps,Y=u.context,Z=a.contextType,O=lr,typeof Z=="object"&&Z!==null&&(O=An(Z)),M=a.getDerivedStateFromProps,(Z=typeof M=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(g!==pt||Y!==O)&&Ug(n,u,s,O),Ia=!1,Y=n.memoizedState,u.state=Y,Po(n,s,u,l),zo();var et=n.memoizedState;g!==pt||Y!==et||Ia||t!==null&&t.dependencies!==null&&jl(t.dependencies)?(typeof M=="function"&&(Pf(n,a,M,s),et=n.memoizedState),(st=Ia||Dg(n,a,st,s,Y,et,O)||t!==null&&t.dependencies!==null&&jl(t.dependencies))?(Z||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(s,et,O),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(s,et,O)),typeof u.componentDidUpdate=="function"&&(n.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=et),u.props=s,u.state=et,u.context=O,s=st):(typeof u.componentDidUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||g===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),s=!1)}return u=s,_r(t,n),s=(n.flags&128)!==0,u||s?(u=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:u.render(),n.flags|=1,t!==null&&s?(n.child=ws(n,t.child,null,l),n.child=ws(n,null,a,l)):pn(t,n,a,l),n.memoizedState=u.state,t=n.child):t=ma(t,n,l),t}function qg(t,n,a,s){return Ss(),n.flags|=256,pn(t,n,a,s),n.child}var Gf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Vf(t){return{baseLanes:t,cachePool:Pm()}}function kf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=ri),t}function Wg(t,n,a){var s=n.pendingProps,l=!1,u=(n.flags&128)!==0,g;if((g=u)||(g=t!==null&&t.memoizedState===null?!1:(Cn.current&2)!==0),g&&(l=!0,n.flags&=-129),g=(n.flags&32)!==0,n.flags&=-33,t===null){if(pe){if(l?Va(n):ka(),(t=Xe)?(t=gv(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Ii,overflow:Bi}:null,retryLane:536870912,hydrationErrors:null},a=Rm(t),a.return=n,n.child=a,yn=n,Xe=null)):t=null,t===null)throw za(n);return Vd(t)?n.lanes=32:n.lanes=536870912,null}return u=s.children,s=s.fallback,l?(ka(),l=n.mode,u=uc({mode:"hidden",children:u},l),s=ys(s,l,a,null),u.return=n,s.return=n,u.sibling=s,n.child=u,s=n.child,s.memoizedState=Vf(a),s.childLanes=kf(t,g,a),n.memoizedState=Gf,Go(null,s)):(Va(n),jf(n,u))}var M=t.memoizedState;if(M!==null){var O=M.dehydrated;if(O!==null)return Qy(t,n,u,g,s,O,M,a)}return l?(ka(),l=s.fallback,u=n.mode,M=t.child,O=M.sibling,s=ca(M,{mode:"hidden",children:s.children}),s.subtreeFlags=M.subtreeFlags&1206910976,O!==null?l=ca(O,l):(l=ys(l,u,a,null),l.flags|=2),l.return=n,s.return=n,s.sibling=l,n.child=s,Go(null,s),s=n.child,l=t.child.memoizedState,l===null?l=Vf(a):(u=l.cachePool,u!==null?(M=rn._currentValue,u=u.parent!==M?{parent:M,pool:M}:u):u=Pm(),l={baseLanes:l.baseLanes|a,cachePool:u}),s.memoizedState=l,s.childLanes=kf(t,g,a),n.memoizedState=Gf,Go(t.child,s)):(Va(n),a=t.child,t=a.sibling,a=ca(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(g=n.deletions,g===null?(n.deletions=[t],n.flags|=16):g.push(t)),n.child=a,n.memoizedState=null,a)}function jf(t,n){return n=uc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function uc(t,n){return t=qn(22,t,null,n),t.lanes=0,t}function fc(t,n,a){return ws(n,t.child,null,a),t=jf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function Qy(t,n,a,s,l,u,g,M){if(a)return n.flags&256?(Va(n),n.flags&=-257,fc(t,n,M)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),u=l.fallback,g=n.mode,l=uc({mode:"visible",children:l.children},g),u=ys(u,g,M,null),u.flags|=2,l.return=n,u.return=n,l.sibling=u,n.child=l,ws(n,t.child,null,M),l=n.child,l.memoizedState=Vf(M),l.childLanes=kf(t,s,M),n.memoizedState=Gf,Go(null,l));if(Va(n),Vd(u)){if(s=u.nextSibling&&u.nextSibling.dataset,s)var O=s.dgst;return s=O,s!==""&&(l=Error(r(419)),l.stack="",l.digest=s,wo({value:l,source:null,stack:null})),fc(t,n,M)}if(ln||Ms(t,n,M,!1),s=(M&t.childLanes)!==0,ln||s){if(Ga.current!==null)return fc(t,n,M);if(s=ke,s!==null&&(l=Q(s,M),l!==0&&l!==g.retryLane))throw g.retryLane=l,xs(t,l),Qn(s,t,l),Bf;return Gd(u)||wc(),fc(t,n,M)}return Gd(u)?(n.flags|=192,n.child=t.child,null):(t=g.treeContext,Xe=xi(u.nextSibling),yn=n,pe=!0,Oa=null,vi=!1,t!==null&&Nm(n,t),n=jf(n,l.children),n.flags|=134221824,n)}function Zg(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),kl(t.return,n,a)}function Kg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&Jl(a)===null&&(n=t),t=t.sibling}return n}function dc(t,n,a,s,l,u){var g=t.memoizedState;g===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:l,treeForkCount:u}:(g.isBackwards=n,g.rendering=null,g.renderingStartTime=0,g.last=s,g.tail=a,g.tailMode=l,g.treeForkCount=u)}function Xf(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function Yf(t,n,a){var s=n.pendingProps,l=s.revealOrder,u=s.tail;s=s.children;var g=Cn.current;if(n.flags&128)return Fo(n,g),null;var M=(g&2)!==0;if(M?(g=g&1|2,n.flags|=128):g&=1,Fo(n,g),l==="backwards"&&t!==null?(Xf(t),pn(t,n,s,a),Xf(t)):pn(t,n,s,a),s=pe?Co:0,!M&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Zg(t,a,n);else if(t.tag===19)Zg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":a=Kg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null,Xf(n)),dc(n,!0,l,null,u,s);break;case"unstable_legacy-backwards":for(a=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Jl(t)===null){n.child=l;break}t=l.sibling,l.sibling=a,a=l,l=t}dc(n,!0,a,null,u,s);break;case"together":dc(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=Kg(n.child),a===null?(l=n.child,n.child=null):(l=a.sibling,a.sibling=null),dc(n,!1,l,a,u,s)}return n.child}function Qg(t,n,a){var s=n.pendingProps;return Pa(n,n.type,s.value),pn(t,n,s.children,a),n.child}function ma(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),qa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ms(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ca(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ca(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function qf(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&jl(t)))}function Jy(t,n,a){switch(n.tag){case 3:at(n,n.stateNode.containerInfo),Pa(n,rn,t.memoizedState.cache),Ss();break;case 27:case 5:St(n);break;case 4:at(n,n.stateNode.containerInfo);break;case 10:Pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,_f(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return Va(n),n.flags|=128,null;s=Ms(t,n,a,!1);var l=n.child.childLanes;return s||(a&l)!==0?Wg(t,n,a):(Va(n),t=ma(t,n,a),t!==null?t.sibling:null)}Va(n);break;case 19:if(n.flags&128)return Yf(t,n,a);if(l=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Ms(t,n,a,!1),s=(a&n.childLanes)!==0),l){if(s)return Yf(t,n,a);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Fo(n,Cn.current),s)break;return null;case 22:return n.lanes=0,Vg(t,n,a,n.pendingProps);case 24:Pa(n,rn,t.memoizedState.cache)}return ma(t,n,a)}function Jg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)ln=!0;else{if(!qf(t,a)&&(n.flags&128)===0)return ln=!1,Jy(t,n,a);ln=(t.flags&131072)!==0}else ln=!1,pe&&(n.flags&1048576)!==0&&wm(n,Co,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Rs(n.elementType),n.type=t,typeof t=="function")$u(t)?(s=Ds(t,s),n.tag=1,n=Yg(null,n,t,s,a)):(n.tag=0,n=Hf(null,n,t,s,a));else{if(t!=null){var l=t.$$typeof;if(l===k){n.tag=11,n=Bg(null,n,t,s,a);break t}else if(l===_t){n.tag=14,n=Hg(null,n,t,s,a);break t}else if(l===ct){n.tag=10,n.type=t,n=Qg(null,n,a);break t}}throw n=jt(t)||t,Error(r(306,n,""))}}return n;case 0:return Hf(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,l=Ds(s,n.pendingProps),Yg(t,n,s,l,a);case 3:t:{if(at(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var u=n.memoizedState;l=u.element,hf(t,n),Po(n,s,null,a);var g=n.memoizedState;if(s=g.cache,Pa(n,rn,s),s!==u.cache&&of(n,[rn],a,!0),zo(),s=g.element,u.isDehydrated)if(u={element:s,isDehydrated:!1,cache:g.cache},n.updateQueue.baseState=u,n.memoizedState=u,n.flags&256){n=qg(t,n,s,a);break t}else if(s!==l){l=pi(Error(r(424)),n),wo(l),n=qg(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Xe=xi(t.firstChild),yn=n,pe=!0,Oa=null,vi=!0,a=Vm(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ss(),s===l){n=ma(t,n,a);break t}pn(t,n,s,a)}n=n.child}return n;case 26:return _r(t,n),t===null?(a=Mv(n.type,null,n.pendingProps,null))?n.memoizedState=a:pe||(n.stateNode=nv(n.type,n.pendingProps,L.current,n)):n.memoizedState=Mv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return St(n),t===null&&pe&&(s=n.stateNode=xv(n.type,n.pendingProps,L.current),yn=n,vi=!0,l=Xe,Qa(n.type)?(kd=l,Xe=xi(s.firstChild)):Xe=l),pn(t,n,n.pendingProps.children,a),_r(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&pe&&((l=s=Xe)&&(s=YS(s,n.type,n.pendingProps,vi),s!==null?(n.stateNode=s,yn=n,Xe=xi(s.firstChild),vi=!1,l=!0):l=!1),l||za(n)),St(n),l=n.type,u=n.pendingProps,g=t!==null?t.memoizedProps:null,s=u.children,Od(l,u)?s=null:g!==null&&Od(l,g)&&(n.flags|=32),n.memoizedState!==null&&(l=Sf(t,n,Gy,null,null,a),Pr._currentValue=l),_r(t,n),pn(t,n,s,a),n.child;case 6:return t===null&&pe&&((t=a=Xe)&&(a=qS(a,n.pendingProps,vi),a!==null?(n.stateNode=a,yn=n,Xe=null,t=!0):t=!1),t||za(n)),null;case 13:return Wg(t,n,a);case 4:return at(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=ws(n,null,s,a):pn(t,n,s,a),n.child;case 11:return Bg(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,_r(t,n),pn(t,n,s,a),n.child;case 8:return pn(t,n,n.pendingProps.children,a),n.child;case 12:return pn(t,n,n.pendingProps.children,a),n.child;case 10:return Qg(t,n,a);case 9:return l=n.type._context,s=n.pendingProps.children,Ts(n),l=An(l),s=s(l),n.flags|=1,pn(t,n,s,a),n.child;case 14:return Hg(t,n,n.type,n.pendingProps,a);case 15:return Gg(t,n,n.type,n.pendingProps,a);case 19:return Yf(t,n,a);case 31:return Ky(t,n,a);case 22:return Vg(t,n,a,n.pendingProps);case 24:return Ts(n),s=An(rn),t===null?(l=uf(),l===null&&(l=ke,u=lf(),l.pooledCache=u,u.refCount++,u!==null&&(l.pooledCacheLanes|=a),l=u),n.memoizedState={parent:s,cache:l},df(n),Pa(n,rn,l)):((t.lanes&a)!==0&&(hf(t,n),Po(n,null,null,a),zo()),l=t.memoizedState,u=n.memoizedState,l.parent!==s?(l={parent:s,cache:s},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),Pa(n,rn,s)):(s=u.cache,Pa(n,rn,s),s!==l.cache&&of(n,[rn],a,!0))),pn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:pe&&Gl(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:_r(t,n),pn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function ga(t){t.flags|=4}function Wf(t,n,a,s,l){var u;if((u=(t.mode&32)!==0)&&(u=a===null?Rv(n,s):Rv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),u){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(L0())t.flags|=8192;else throw Cs=Wl,ff}else t.flags&=-16777217}function $g(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Cv(n))if(L0())t.flags|=8192;else throw Cs=Wl,ff}function hc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Tl():536870912,t.lanes|=n,Mr|=n)}function Vo(t,n){if(!pe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ye(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags&1206910976,s|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)a|=l.lanes|l.childLanes,s|=l.subtreeFlags,s|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function $y(t,n,a){var s=n.pendingProps;switch(nf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ye(n),null;case 1:return Ye(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),da(rn),vt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(fr(n)?ga(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,sf())),Ye(n),null;case 26:var l=n.type,u=n.memoizedState;return t===null?(ga(n),u!==null?(Ye(n),$g(n,u)):(Ye(n),Wf(n,l,null,s,a))):u?u!==t.memoizedState?(ga(n),Ye(n),$g(n,u)):(Ye(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&ga(n),Ye(n),Wf(n,l,t,s,a)),null;case 27:if(mt(n),a=L.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ga(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ye(n),n.subtreeFlags&=-33554433,null}t=ye.current,fr(n)?Dm(n):(t=xv(l,s,a),n.stateNode=t,ga(n))}return Ye(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&ga(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return Ye(n),n.subtreeFlags&=-33554433,null}if(u=ye.current,fr(n))Dm(n);else{var g=$o(L.current);switch(u){case 1:u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":u=g.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":u=g.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":u=g.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof s.is=="string"?g.createElement("select",{is:s.is}):g.createElement("select"),s.multiple?u.multiple=!0:s.size&&(u.size=s.size);break;default:u=typeof s.is=="string"?g.createElement(l,{is:s.is}):g.createElement(l)}}u[Tt]=n,u[Dt]=s;t:for(g=n.child;g!==null;){if(g.tag===5||g.tag===6)u.appendChild(g.stateNode);else if(g.tag!==4&&g.tag!==27&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===n)break t;for(;g.sibling===null;){if(g.return===null||g.return===n)break t;g=g.return}g.sibling.return=g.return,g=g.sibling}n.stateNode=u;t:switch(Nn(u,l,s),l){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ga(n)}}return Ye(n),n.subtreeFlags&=-33554433,Wf(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&ga(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=L.current,fr(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,l=yn,l!==null)switch(l.tag){case 27:case 5:s=l.memoizedProps}t[Tt]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||J0(t.nodeValue,a)),t||za(n,!0)}else t=$o(t).createTextNode(s),t[Tt]=n,n.stateNode=t}return Ye(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=fr(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Tt]=n}else Ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),t=!1}else a=sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ii(n),n):(ii(n),null);if((n.flags&128)!==0)throw Error(r(558))}return Ye(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=fr(n),s!==null&&s.dehydrated!==null){if(t===null){if(!l)throw Error(r(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(r(317));l[Tt]=n}else Ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ye(n),l=!1}else l=sf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(ii(n),n):(ii(n),null)}return ii(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,l=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(l=s.alternate.memoizedState.cachePool.pool),u=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(u=s.memoizedState.cachePool.pool),u!==l&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),hc(n,n.updateQueue),Ye(n),null);case 4:return vt(),t===null&&wd(n.stateNode.containerInfo),n.flags|=67108864,Ye(n),null;case 10:return da(n.type),Ye(n),null;case 19:if(xf(n),s=n.memoizedState,s===null)return Ye(n),null;if(l=(n.flags&128)!==0,u=s.rendering,u===null)if(l)Vo(s,!1);else{if(tn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(u=Jl(t),u!==null){for(n.flags|=128,Vo(s,!1),t=u.updateQueue,n.updateQueue=t,hc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Am(a,t),a=a.sibling;return Fo(n,Cn.current&1|2),pe&&ua(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&j()>bc&&(n.flags|=128,l=!0,Vo(s,!1),n.lanes=4194304)}else{if(!l)if(t=Jl(u),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,hc(n,t),Vo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!u.alternate&&!pe)return Ye(n),null}else 2*j()-s.renderingStartTime>bc&&a!==536870912&&(n.flags|=128,l=!0,Vo(s,!1),n.lanes=4194304);s.isBackwards?(u.sibling=n.child,n.child=u):(t=s.last,t!==null?t.sibling=u:n.child=u,s.last=u)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=j(),t.sibling=null,u=Cn.current,u=l?u&1|2:u&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||pe?Fo(n,u):(a=u,Ct(Rn,n),Ct(Cn,a),zn===null&&(zn=n)),pe&&ua(n,s.treeForkCount),t}return Ye(n),null;case 22:case 23:return ii(n),vf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&(Ye(n),n.subtreeFlags&6&&(n.flags|=8192)):Ye(n),a=n.updateQueue,a!==null&&hc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&Jt(As),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),da(rn),Ye(n),null;case 25:return null;case 30:return n.flags|=33554432,Ye(n),null}throw Error(r(156,n.tag))}function tS(t,n){switch(nf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return da(rn),vt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ii(n),n.alternate===null)throw Error(r(340));Ss()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ii(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Ss()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return xf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return vt(),null;case 10:return da(n.type),null;case 22:case 23:return ii(n),vf(),t!==null&&Jt(As),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return da(rn),null;case 25:return null;default:return null}}function t0(t,n){switch(nf(n),n.tag){case 3:da(rn),vt();break;case 26:case 27:case 5:mt(n);break;case 4:vt();break;case 31:n.memoizedState!==null&&ii(n);break;case 13:ii(n);break;case 19:xf(n);break;case 10:da(n.type);break;case 22:case 23:ii(n),vf(),t!==null&&Jt(As);break;case 24:da(rn)}}function ko(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var l=s.next;a=l;do{if((a.tag&t)===t){s=void 0;var u=a.create,g=a.inst;s=u(),g.destroy=s}a=a.next}while(a!==l)}}catch(M){Pe(n,n.return,M)}}function ja(t,n,a){try{var s=n.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var u=l.next;s=u;do{if((s.tag&t)===t){var g=s.inst,M=g.destroy;if(M!==void 0){g.destroy=void 0,l=n;var O=a,Z=M;try{Z()}catch(st){Pe(l,O,st)}}}s=s.next}while(s!==u)}}catch(st){Pe(n,n.return,st)}}function e0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{jm(n,a)}catch(s){Pe(t,t.return,s)}}}function n0(t,n,a){a.props=Ds(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){Pe(t,n,s)}}function Hi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var l=t.stateNode,u=oa(t.memoizedProps,l);(l.ref===null||l.ref.name!==u)&&(l.ref=cv(u)),s=l.ref;break;case 7:if(t.stateNode===null){var g=new li(t);m(t.child,!1,jS,g,void 0,void 0),t.stateNode=g}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(M){Pe(t,n,M)}}function wn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(l){Pe(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Pe(t,n,l)}else a.current=null}function pc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)mv(t.stateNode,n[a])}function i0(t){for(var n=t.return;n!==null&&(Kf(n)&&mv(t.stateNode,n.stateNode),!Zf(n));)n=n.return}function jo(t){for(var n=t.return;n!==null&&(Kf(n)&&XS(t.stateNode,n.stateNode),!Zf(n));)n=n.return}function Zf(t){return t.tag===5||t.tag===3||t.tag===27}function Kf(t){return t&&t.tag===7&&t.stateNode!==null}function Qf(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(l){Pe(t,t.return,l)}}function Jf(t,n,a){try{var s=t.stateNode;AS(s,t.type,a,n),s[Dt]=n}catch(l){Pe(t,t.return,l)}}function a0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qa(t.type)||t.tag===4}function $f(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||a0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function td(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(l,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(l),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Fi)),pc(t,s),Ne=!0;else if(l!==4&&(l===27&&(pc(t,s),s=null,Qa(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(td(t,n,a,s),t=t.sibling;t!==null;)td(t,n,a,s),t=t.sibling}function mc(t,n,a,s){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?a.insertBefore(l,n):a.appendChild(l),pc(t,s),Ne=!0;else if(l!==4&&(l===27&&(pc(t,s),s=null,Qa(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(mc(t,n,a,s),t=t.sibling;t!==null;)mc(t,n,a,s),t=t.sibling}function s0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Nn(n,s,a),n[Tt]=t,n[Dt]=a}catch(u){Pe(t,t.return,u)}}var gc=!1,ai=null;function r0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(gc=!0)}var Gi=null;function o0(){var t=Gi;return Gi=null,t}var Wn=0;function xr(t,n,a,s,l){return Wn=0,l0(t.child,n,a,s,l)}function l0(t,n,a,s,l){for(var u=!1;t!==null;){if(t.tag===5){var g=t.stateNode;if(s!==null){var M=Fd(g);s.push(M),M.view&&(u=!0)}else u||Fd(g).view&&(u=!0);gc=!0,ov(g,Wn===0?n:n+"_"+Wn,a),Wn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||l0(t.child,n,a,s,l)&&(u=!0));t=t.sibling}return u}function Vi(t,n){for(;t!==null;)t.tag===5?lv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function vc(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(vc(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=la(n.default,n.share),n!=="none"&&(xr(t,a,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function ed(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,l=oa(s,a),u=la(s.default,a.paired?s.share:s.enter);u!=="none"?xr(t,l,u,null,!1)?(vc(t),a.paired||n||Rr(t,s.onEnter)):Vi(t.child,!1):vc(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ed(t,n),t=t.sibling;else vc(t)}function nd(t){if(ai!==null&&ai.size!==0){var n=ai;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var l=n.get(s);if(l!==void 0){var u=la(a.default,a.share);if(u!=="none"&&(xr(t,s,u,null,!1)?(u=t.stateNode,l.paired=u,u.paired=l,Rr(t,a.onShare)):Vi(t.child,!1)),n.delete(s),n.size===0)break}}}nd(t)}t=t.sibling}}}function id(t){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode),s=ai!==null?ai.get(a):void 0,l=la(n.default,s!==void 0?n.share:n.exit);l!=="none"&&(xr(t,a,l,null,!1)?s!==void 0?(l=t.stateNode,s.paired=l,l.paired=s,ai.delete(a),Rr(t,n.onShare)):Rr(t,n.onExit):Vi(t.child,!1)),ai!==null&&nd(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)id(t),t=t.sibling;else ai!==null&&nd(t)}function c0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=oa(n,t.stateNode);n=la(n.default,n.update),t.flags&=-5,n!=="none"&&xr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&c0(t);t=t.sibling}}function ad(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}ad(t)}t=t.sibling}}function _c(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),ad(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_c(t),t=t.sibling;else ad(t)}function u0(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&u0(t),t=t.sibling}function sd(t,n,a,s,l,u,g){for(var M=!1;n!==null;){if(n.tag===5){var O=n.stateNode;if(u!==null&&Wn<u.length){var Z=u[Wn],st=Fd(O);(Z.view||st.view)&&(M=!0);var pt;if(pt=(t.flags&4)===0)if(st.clip)pt=!0;else{pt=Z.rect;var Y=st.rect;pt=pt.y!==Y.y||pt.x!==Y.x||pt.height!==Y.height||pt.width!==Y.width}pt&&(t.flags|=4),st.abs?st=!Z.abs:(Z=Z.rect,st=st.rect,st=Z.height!==st.height||Z.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&ov(O,Wn===0?a:a+"_"+Wn,l),M&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(O,Wn===0?s:s+"_"+Wn,n.memoizedProps)),Wn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&g?t.flags|=n.flags&32:sd(t,n.child,a,s,l,u,g)&&(M=!0));n=n.sibling}return M}function f0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,l=oa(a,s),u=la(a.default,a.update),g;g=t.memoizedState,t.memoizedState=null,s=t;var M=t.child;Wn=0,l=sd(s,M,l,l,u,g,!1),(t.flags&4)!==0&&l&&Rr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&f0(t);t=t.sibling}}var Sn=!1,Oe=!1,ki=!1,rd=!1,d0=typeof WeakSet=="function"?WeakSet:Set,En=null,ji=!1,Xo=!1,xc=!1,od=!1;function eS(t,n,a){if(t=t.containerInfo,Ud=Fr,t=gm(t),Yu(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var u=l.anchorOffset,g=l.focusNode;l=l.focusOffset;try{s.nodeType,g.nodeType}catch{s=null;break t}var M=0,O=-1,Z=-1,st=0,pt=0,Y=t,et=null;e:for(;;){for(var wt;Y!==s||u!==0&&Y.nodeType!==3||(O=M+u),Y!==g||l!==0&&Y.nodeType!==3||(Z=M+l),Y.nodeType===3&&(M+=Y.nodeValue.length),(wt=Y.firstChild)!==null;)et=Y,Y=wt;for(;;){if(Y===t)break e;if(et===s&&++st===u&&(O=M),et===g&&++pt===l&&(Z=M),(wt=Y.nextSibling)!==null)break;Y=et,et=Y.parentNode}Y=wt}s=O===-1||Z===-1?null:{start:O,end:Z}}else s=null}s=s||{start:0,end:0}}else s=null;for(Ld={focusedElem:t,selectionRange:s},Fr=!1,a=(a&335544064)===a,En=n,n=a?9270:1024;En!==null;){if(t=En,a&&(s=t.deletions,s!==null))for(u=0;u<s.length;u++)a&&id(s[u]);if(t.alternate===null&&(t.flags&2)!==0)a&&r0(t),yc(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&id(s),yc(a);continue}else if(s!==null&&s.memoizedState!==null){a&&r0(t),yc(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,En=s):(a&&c0(t),yc(a))}}ai=null}function yc(t){for(;En!==null;){var n=En,a=t,s=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&s!==null){a=void 0,l=s.memoizedProps,s=s.memoizedState;var u=n.stateNode;try{var g=Ds(n.type,l);a=u.getSnapshotBeforeUpdate(g,s),u.__reactInternalSnapshotBeforeUpdate=a}catch(M){Pe(n,n.return,M)}}break;case 3:if((l&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)Hd(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Hd(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=oa(s.memoizedProps,s.stateNode),l=n.memoizedProps,l=la(l.default,l.update),l!=="none"&&xr(s,a,l,s.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,En=s;break}En=n.return}}function h0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Xi(t,a),s&4&&ko(5,a);break;case 1:if(Xi(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(g){Pe(a,a.return,g)}else{var l=Ds(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(g){Pe(a,a.return,g)}}s&64&&e0(a),s&512&&Hi(a,a.return);break;case 3:if(Xi(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{jm(t,n)}catch(g){Pe(a,a.return,g)}}break;case 27:n===null&&s&4&&s0(a);case 26:case 5:Xi(t,a),n===null&&s&4&&Qf(a),s&512&&Hi(a,a.return);break;case 12:Xi(t,a);break;case 31:Xi(t,a),s&4&&v0(t,a);break;case 13:Xi(t,a),s&4&&_0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=hS.bind(null,a),WS(t,a))));break;case 22:if(s=a.memoizedState!==null||Sn,!s){var u=n!==null&&n.memoizedState!==null||Oe;n=Sn,l=Oe,Sn=s,(Oe=u)&&!l?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Ai(t,a,s)):Xi(t,a),Sn=n,Oe=l}break;case 30:Xi(t,a),s&512&&Hi(a,a.return);break;case 7:s&512&&Hi(a,a.return);default:Xi(t,a)}}function ld(t,n){for(t=t.child;t!==null;)p0(t,n),t=t.sibling}function p0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var l=t.stateNode,u=t.memoizedProps.style,g=u!=null&&u.hasOwnProperty("display")?u.display:null;l.style.display=g==null||typeof g=="boolean"?"":(""+g).trim()}}catch(O){Pe(t,t.return,O)}cd(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ne=!0}catch(O){Pe(t,t.return,O)}break;case 18:try{var M=t.stateNode;n?rv(M,!0):rv(t.stateNode,!1)}catch(O){Pe(t,t.return,O)}break;case 22:case 23:t.memoizedState===null&&ld(t,n);break;default:ld(t,n)}}function cd(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:p0(a,s);break t;case 22:a.memoizedState===null&&cd(a,s);break t;default:cd(a,s)}}t=t.sibling}}function m0(t){var n=t.alternate;n!==null&&(t.alternate=null,m0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ve(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qe=null,Zn=!1;function Ti(t,n,a){for(a=a.child;a!==null;)g0(t,n,a),a=a.sibling}function g0(t,n,a){if(qe&&typeof qe.onCommitFiberUnmount=="function")try{qe.onCommitFiberUnmount(be,a)}catch{}switch(a.tag){case 26:Oe||wn(a,n),Ti(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Oe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Oe||wn(a,n),jo(a);var s=Qe,l=Zn;Qa(a.type)&&(Qe=a.stateNode,Zn=!1),Ti(t,n,a),yv(a.stateNode,a.type,a.memoizedProps),Qe=s,Zn=l;break;case 5:Oe||wn(a,n),jo(a);case 6:if(a.tag===6&&jo(a),s=Qe,l=Zn,Qe=null,Ti(t,n,a),Qe=s,Zn=l,Qe!==null)if(Zn)try{(Qe.nodeType===9?Qe.body:Qe.nodeName==="HTML"?Qe.ownerDocument.body:Qe).removeChild(a.stateNode),Ne=!0}catch(u){Pe(a,n,u)}else try{Qe.removeChild(a.stateNode),Ne=!0}catch(u){Pe(a,n,u)}break;case 18:Qe!==null&&(Zn?(t=Qe,sv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ir(t)):sv(Qe,a.stateNode));break;case 4:s=Qe,l=Zn,Qe=a.stateNode.containerInfo,Zn=!0,Ti(t,n,a),Qe=s,Zn=l;break;case 0:case 11:case 14:case 15:ja(2,a,n),Oe||ja(4,a,n),Ti(t,n,a);break;case 1:Oe||(wn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&n0(a,n,s)),Ti(t,n,a);break;case 21:Ti(t,n,a);break;case 22:Oe=(s=Oe)||a.memoizedState!==null,Ti(t,n,a),Oe=s;break;case 30:wn(a,n),Ti(t,n,a);break;case 7:Oe||wn(a,n),Ti(t,n,a);break;default:Ti(t,n,a)}}function v0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ir(t)}catch(a){Pe(n,n.return,a)}}}function _0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ir(t)}catch(a){Pe(n,n.return,a)}}function nS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new d0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new d0),n;default:throw Error(r(435,t.tag))}}function Sc(t,n){var a=nS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var l=pS.bind(null,t,s);s.then(l,l)}})}function kn(t,n,a){var s=n.deletions;if(s!==null)for(var l=0;l<s.length;l++){var u=s[l],g=t,M=n,O=M;t:for(;O!==null;){switch(O.tag){case 27:if(Qa(O.type)){Qe=O.stateNode,Zn=!1;break t}break;case 5:Qe=O.stateNode,Zn=!1;break t;case 3:case 4:Qe=O.stateNode.containerInfo,Zn=!0;break t}O=O.return}if(Qe===null)throw Error(r(160));g0(g,M,u),Qe=null,Zn=!1,g=u.alternate,g!==null&&(g.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)x0(n,t,a),n=n.sibling}var bi=null;function x0(t,n,a){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var u=0;u<s.length;u++){var g=s[u];g.ref.impl=g.nextImpl}kn(n,t,a),jn(t),l&4&&(ja(3,t,t.return),ko(3,t),ja(5,t,t.return));break;case 1:kn(n,t,a),jn(t),l&512&&(Oe||s===null||wn(s,s.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(u=bi,kn(n,t,a),jn(t),l&512&&(Oe||s===null||wn(s,s.return)),l&4)if(l=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Sn)t.stateNode=nv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,l=u.ownerDocument||u;e:switch(n){case"title":s=l.getElementsByTagName("title")[0],(!s||s[je]||s[Tt]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=l.createElement(n),l.head.insertBefore(s,l.querySelector("head > title"))),Nn(s,n,a),s[Tt]=t,We(s),n=s;break t;case"link":if(u=Av("link","href",l).get(n+(a.href||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(g,1);break e}}s=l.createElement(n),Nn(s,n,a),l.head.appendChild(s);break;case"meta":if(u=Av("meta","content",l).get(n+(a.content||""))){for(g=0;g<u.length;g++)if(s=u[g],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(g,1);break e}}s=l.createElement(n),Nn(s,n,a),l.head.appendChild(s);break;default:throw Error(r(468,n))}s[Tt]=t,We(s),n=s}t.stateNode=n}else Sn||qd(u,t.type,t.stateNode);else t.stateNode=bv(u,a,t.memoizedProps);else l!==a?(l===null?(n=s.stateNode,n===null||Oe||n.parentNode.removeChild(n)):l.count--,a===null?Sn||qd(u,t.type,t.stateNode):bv(u,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Jf(t,t.memoizedProps,s.memoizedProps);break;case 27:kn(n,t,a),jn(t),l&512&&(Oe||s===null||wn(s,s.return)),s!==null&&l&4&&Jf(t,t.memoizedProps,s.memoizedProps);break;case 5:if(u=ki,ki=!1,kn(n,t,a),ki=u,jn(t),l&512&&(Oe||s===null||wn(s,s.return)),t.flags&32){n=t.stateNode;try{er(n,""),Ne=!0}catch(st){Pe(t,t.return,st)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Jf(t,n,s!==null?s.memoizedProps:n)),l&1024&&(rd=!0);break;case 6:if(kn(n,t,a),jn(t),l&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ne=!0}catch(st){Pe(t,t.return,st)}}break;case 3:if(Ne=!1,Pc=null,u=bi,bi=tl(n.containerInfo),kn(n,t,a),bi=u,jn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Ir(n.containerInfo)}catch(st){Pe(t,t.return,st)}rd&&(rd=!1,y0(t)),Ne=!1;break;case 4:l=ki,ki=Sn,s=Hp(),u=bi,bi=tl(t.stateNode.containerInfo),kn(n,t,a),jn(t),bi=u,Ne&&Xo&&(xc=!0),Ne=s,ki=l;break;case 12:kn(n,t,a),jn(t);break;case 31:kn(n,t,a),jn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Sc(t,n)));break;case 13:kn(n,t,a),jn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Tc=j()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Sc(t,n)));break;case 22:u=t.memoizedState!==null,g=s!==null&&s.memoizedState!==null;var M=Sn,O=Oe,Z=ki;Sn=M||u,ki=Z||u,Oe=O||g,kn(n,t,a),Oe=O,ki=Z,Sn=M,jn(t),l&8192&&(n=t.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,!u||s===null||g||Sn||Oe||(n=g||Oe,a=Sn,s=Oe,Sn=u||Sn,Oe=n,Xa(t,2),Sn=a,Oe=s),!u&&ki||ld(t,u)),l&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Sc(t,a))));break;case 19:kn(n,t,a),jn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Sc(t,n)));break;case 30:l&512&&(Oe||s===null||wn(s,s.return)),l=Hp(),u=Xo,g=(a&335544064)===a,M=t.memoizedProps,Xo=g&&la(M.default,M.update)!=="none",kn(n,t,a),jn(t),g&&s!==null&&Ne&&(t.flags|=4),Xo=u,Ne=l;break;case 21:break;case 7:l&512&&(Oe||s===null||wn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:kn(n,t,a),jn(t)}}function jn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(a0(s)){a=s;break}s=s.return}s=null;for(var l=t.return;l!==null;){if(Kf(l)){var u=l.stateNode;s===null?s=[u]:s.push(u)}if(Zf(l))break;l=l.return}var g=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var M=a.stateNode,O=$f(t);mc(t,O,M,g);break;case 5:var Z=a.stateNode;a.flags&32&&(er(Z,""),a.flags&=-33);var st=$f(t);mc(t,st,Z,g);break;case 3:case 4:var pt=a.stateNode.containerInfo,Y=$f(t);td(t,Y,pt,g);break;default:throw Error(r(161))}}catch(et){Pe(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function y0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;y0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Fr=!0,n.reset(),Fr=!1),t=t.sibling}}function yr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)S0(n,t),n=n.sibling;else f0(n)}function S0(t,n){var a=t.alternate;if(a===null)ed(t,!1);else switch(t.tag){case 3:if(od=ji=!1,o0(),yr(n,t),!ji&&!xc){if(t=Gi,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var l=t[s+1];lv(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),od=!0}Gi=null;break;case 5:yr(n,t);break;case 4:s=ji,ji=!1,yr(n,t),ji&&(xc=!0),ji=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?ed(t,!1):yr(n,t));break;case 30:s=ji,l=o0(),ji=!1,yr(n,t),ji&&(t.flags|=4);var u=t.memoizedProps,g=t.stateNode;n=oa(u,g),g=oa(a.memoizedProps,g);var M=la(u.default,u.update);M==="none"?n=!1:(u=a.memoizedState,a.memoizedState=null,a=t.child,Wn=0,n=sd(t,a,n,g,M,u,!0),Wn!==(u===null?0:u.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Rr(t,t.memoizedProps.onUpdate),Gi=l):l!==null&&(l.push.apply(l,Gi),Gi=l),ji=(t.flags&32)!==0?!0:s;break;default:yr(n,t)}}function Xi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)h0(t,n.alternate,n),n=n.sibling}function Xa(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:ja(4,a,a.return),Xa(a,s);break;case 1:wn(a,a.return);var l=a.stateNode;typeof l.componentWillUnmount=="function"&&n0(a,a.return,l),Xa(a,s);break;case 27:(s&2)!==0&&yv(a.stateNode,a.type,a.memoizedProps);case 5:wn(a,a.return),a.tag!==5&&a.tag!==27||jo(a),Xa(a,s);break;case 6:jo(a);break;case 26:wn(a,a.return),l=a.stateNode,a.memoizedState!==null||l===null||Oe||l.parentNode.removeChild(l),Xa(a,s);break;case 22:a.memoizedState===null&&Xa(a,s);break;case 30:wn(a,a.return),Xa(a,s);break;case 7:wn(a,a.return);default:Xa(a,s)}t=t.sibling}}function Ai(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,l=t,u=n,g=u.flags,M=(a&1)!==0;switch(u.tag){case 0:case 11:case 15:Ai(l,u,a),ko(4,u);break;case 1:if(Ai(l,u,a),s=u,l=s.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Pe(s,s.return,st)}if(s=u,l=s.updateQueue,l!==null){var O=s.stateNode;try{var Z=l.shared.hiddenCallbacks;if(Z!==null)for(l.shared.hiddenCallbacks=null,l=0;l<Z.length;l++)km(Z[l],O)}catch(st){Pe(s,s.return,st)}}M&&g&64&&e0(u),Hi(u,u.return);break;case 27:(a&2)!==0&&s0(u);case 5:u.tag!==5&&u.tag!==27||i0(u),Ai(l,u,a),M&&s===null&&g&4&&Qf(u),Hi(u,u.return);break;case 6:i0(u);break;case 26:O=u.stateNode,u.memoizedState!==null||O===null||Sn||qd(tl(O.ownerDocument),u.type,O),Ai(l,u,a),M&&s===null&&g&4&&Qf(u),Hi(u,u.return);break;case 12:Ai(l,u,a);break;case 31:Ai(l,u,a),M&&g&4&&v0(l,u);break;case 13:Ai(l,u,a),M&&g&4&&_0(l,u);break;case 22:u.memoizedState===null&&Ai(l,u,a),Hi(u,u.return);break;case 30:Ai(l,u,a),Hi(u,u.return);break;case 7:Hi(u,u.return);default:Ai(l,u,a)}n=n.sibling}}function ud(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&No(a))}function fd(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&No(t))}function _i(t,n,a,s){var l=(a&335544064)===a;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)E0(t,n,a,s),n=n.sibling;else l&&u0(n)}function E0(t,n,a,s){var l=(a&335544064)===a;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&_c(n);var u=n.flags;switch(n.tag){case 0:case 11:case 15:_i(t,n,a,s),u&2048&&ko(9,n);break;case 1:_i(t,n,a,s);break;case 3:_i(t,n,a,s),l&&od&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),u&2048&&(u=null,n.alternate!==null&&(u=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==u&&(n.refCount++,u!=null&&No(u)));break;case 12:if(u&2048){_i(t,n,a,s),u=n.stateNode;try{var g=n.memoizedProps,M=g.id,O=g.onPostCommit;typeof O=="function"&&O(M,n.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(Z){Pe(n,n.return,Z)}}else _i(t,n,a,s);break;case 31:_i(t,n,a,s);break;case 13:_i(t,n,a,s);break;case 23:break;case 22:g=n.stateNode,M=n.alternate,n.memoizedState!==null?(l&&M!==null&&M.memoizedState===null&&_c(M),g._visibility&2?_i(t,n,a,s):Yo(t,n)):(l&&M!==null&&M.memoizedState!==null&&_c(n),g._visibility&2?_i(t,n,a,s):(g._visibility|=2,Sr(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),u&2048&&ud(M,n);break;case 24:_i(t,n,a,s),u&2048&&fd(n.alternate,n);break;case 30:l&&(u=n.alternate,u!==null&&(Vi(u.child,!0),Vi(n.child,!0))),_i(t,n,a,s);break;default:_i(t,n,a,s)}}function Sr(t,n,a,s,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var u=t,g=n,M=a,O=s,Z=g.flags;switch(g.tag){case 0:case 11:case 15:Sr(u,g,M,O,l),ko(8,g);break;case 23:break;case 22:var st=g.stateNode;g.memoizedState!==null?st._visibility&2?Sr(u,g,M,O,l):Yo(u,g):(st._visibility|=2,Sr(u,g,M,O,l)),l&&Z&2048&&ud(g.alternate,g);break;case 24:Sr(u,g,M,O,l),l&&Z&2048&&fd(g.alternate,g);break;default:Sr(u,g,M,O,l)}n=n.sibling}}function Yo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,l=s.flags;switch(s.tag){case 22:Yo(a,s),l&2048&&ud(s.alternate,s);break;case 24:Yo(a,s),l&2048&&fd(s.alternate,s);break;default:Yo(a,s)}n=n.sibling}}var Us=8192;function Ls(t,n,a){if(t.subtreeFlags&Us)for(t=t.child;t!==null;)M0(t,n,a),t=t.sibling}function M0(t,n,a){switch(t.tag){case 26:Ls(t,n,a),t.flags&Us&&(t.memoizedState!==null?lE(a,bi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Nv(a,t)));break;case 5:Ls(t,n,a),t.flags&Us&&(t=t.stateNode,(n&335544128)===n&&Nv(a,t));break;case 3:case 4:var s=bi;bi=tl(t.stateNode.containerInfo),Ls(t,n,a),bi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Us,Us=16777216,Ls(t,n,a),Us=s):Ls(t,n,a));break;case 30:if((t.flags&Us)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var l=t.stateNode;l.paired=null,ai===null&&(ai=new Map),ai.set(s,l)}Ls(t,n,a);break;default:Ls(t,n,a)}}function T0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function qo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,A0(s,t)}T0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)b0(t),t=t.sibling}function b0(t){switch(t.tag){case 0:case 11:case 15:qo(t),t.flags&2048&&ja(9,t,t.return);break;case 3:qo(t);break;case 12:qo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Ec(t)):qo(t);break;default:qo(t)}}function Ec(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];En=s,A0(s,t)}T0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ja(8,n,n.return),Ec(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Ec(n));break;default:Ec(n)}t=t.sibling}}function A0(t,n){for(;En!==null;){var a=En;switch(a.tag){case 0:case 11:case 15:ja(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:No(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,En=s;else t:for(a=t;En!==null;){s=En;var l=s.sibling,u=s.return;if(m0(s),s===a){En=null;break t}if(l!==null){l.return=u,En=l;break t}En=u}}}var iS={getCacheForType:function(t){var n=An(rn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return An(rn).controller.signal}},aS=typeof WeakMap=="function"?WeakMap:Map,Le=0,ke=null,_e=null,Ee=0,ze=0,si=null,Ya=!1,Er=!1,dd=!1,va=0,tn=0,qa=0,Os=0,Mc=0,ri=0,Mr=0,Wo=null,Kn=null,hd=!1,Tc=0,R0=0,bc=1/0,Ac=null,Wa=null,Je=0,Ri=null,zs=null,Yi=0,pd=0,md=null,C0=null,Tr=null,br=null,Ar=null,Zo=0,Rc=null;function oi(){return(Le&2)!==0&&Ee!==0?Ee&-Ee:Rt.T!==null?bd():J()}function w0(){if(ri===0)if((Ee&536870912)===0||pe){var t=ms;ms<<=1,(ms&3932160)===0&&(ms=262144),ri=t}else ri=536870912;return t=Rn.current,t!==null&&(t.flags|=32),ri}function Rr(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=cv(oa(t.memoizedProps,a))),br===null&&(br=[]),br.push(n.bind(null,s))}}function Qn(t,n,a){(t===ke&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(Cr(t,0),Za(t,Ee,ri,!1)),gs(t,a),((Le&2)===0||t!==ke)&&(t===ke&&((Le&2)===0&&(Os|=a),tn===4&&Za(t,Ee,ri,!1)),qi(t))}function N0(t,n,a){if((Le&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||wa(t,n),l=s?oS(t,n):vd(t,n,!0),u=s;do{if(l===0){Er&&!s&&Za(t,n,0,!1);break}else{if(a=t.current.alternate,u&&!sS(a)){l=vd(t,n,!1),u=!1;continue}if(l===2){if(u=n,t.errorRecoveryDisabledLanes&u)var g=0;else g=t.pendingLanes&-536870913,g=g!==0?g:g&536870912?536870912:0;if(g!==0){n=g;t:{var M=t;l=Wo;var O=M.current.memoizedState.isDehydrated;if(O&&(Cr(M,g).flags|=256),g=vd(M,g,!1),g!==2&&g!==6){if(dd&&!O){M.errorRecoveryDisabledLanes|=u,Os|=u,l=4;break t}u=Kn,Kn=l,u!==null&&(Kn===null?Kn=u:Kn.push.apply(Kn,u))}l=g}if(u=!1,l!==2)continue}}if(l===1){Cr(t,0),Za(t,n,0,!0);break}t:{switch(s=t,u=l,u){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Za(s,n,ri,!Ya);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(l=Tc+300-j(),10<l)){if(Za(s,n,ri,!Ya),ia(s,0,!0)!==0)break t;Yi=n,s.timeoutHandle=Pd(D0.bind(null,s,a,Kn,Ac,hd,n,ri,Os,Mr,Ya,u,"Throttled",-0,0),l);break t}D0(s,a,Kn,Ac,hd,n,ri,Os,Mr,Ya,u,null,-0,0)}}break}while(!0);qi(t)}function D0(t,n,a,s,l,u,g,M,O,Z,st,pt,Y,et){t.timeoutHandle=-1;var wt=n.subtreeFlags,Xt=(u&335544064)===u;if(pt=null,(Xt||wt&8192||(wt&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Fi},ai=null,M0(n,u,pt),Xt&&(wt=pt,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(wt.count++,wt.waitingForViewTransition=!0,wt=il.bind(wt),Xt.finished.then(wt,wt))),wt=(u&62914560)===u?Tc-j():(u&4194048)===u?R0-j():0,wt=cE(pt,wt),wt!==null)){Yi=u,t.cancelPendingCommit=wt(B0.bind(null,t,n,u,a,s,l,g,M,O,Z,st,pt,null,Y,et)),Za(t,u,g,!Z);return}B0(t,n,u,a,s,l,g,M,O,Z,st,pt)}function sS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var l=a[s],u=l.getSnapshot;l=l.value;try{if(!ni(u(),l))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Za(t,n,a,s){n=vo(t,n),n&=~Mc,n&=~Os,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var l=n;0<l;){var u=31-Ln(l),g=1<<u;s[u]=-1,l&=~g}a!==0&&bl(t,a,n)}function Cc(){return(Le&6)===0?(Ko(0),!1):!0}function gd(){if(_e!==null){if(ze===0)var t=_e.return;else t=_e,fa=Es=null,Tf(t),pr=null,Lo=0,t=_e;for(;t!==null;)t0(t.alternate,t),t=t.return;_e=null}}function Cr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,wS(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,gd(),ke=t,_e=a=ca(t.current,null),Ee=n,ze=0,si=null,Ya=!1,Er=wa(t,n),dd=!1,Mr=ri=Mc=Os=qa=tn=0,Kn=Wo=null,hd=!1,va=vo(t,n),Pl(),a}function U0(t,n){ce=null,Rt.H=oc,n===hr||n===ql?(n=Bm(),ze=3):n===ff?(n=Bm(),ze=4):ze=n===Bf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,si=n,_e===null&&(tn=1,lc(t,pi(n,t.current)))}function L0(){var t=Rn.current;return t===null?!0:(Ee&4194048)===Ee?zn===null:(Ee&62914560)===Ee||(Ee&536870912)!==0?t===zn:!1}function O0(){var t=Rt.H;return Rt.H=oc,t===null?oc:t}function z0(){var t=Rt.A;return Rt.A=iS,t}function wc(){tn=4,Ya||(Ee&4194048)!==Ee&&Rn.current!==null||(Er=!0),(qa&134217727)===0&&(Os&134217727)===0||ke===null||Za(ke,Ee,ri,!1)}function vd(t,n,a){var s=Le;Le|=2;var l=O0(),u=z0();(ke!==t||Ee!==n)&&(Ac=null,Cr(t,n)),n=!1;var g=tn;t:do try{if(ze!==0&&_e!==null){var M=_e,O=si;switch(ze){case 8:gd(),g=6;break t;case 3:case 2:case 9:case 6:Rn.current===null&&(n=!0);var Z=ze;if(ze=0,si=null,wr(t,M,O,Z),a&&Er){g=0;break t}break;default:Z=ze,ze=0,si=null,wr(t,M,O,Z)}}rS(),g=tn;break}catch(st){U0(t,st)}while(!0);return n&&t.shellSuspendCounter++,fa=Es=null,Le=s,Rt.H=l,Rt.A=u,_e===null&&(ke=null,Ee=0,Pl()),g}function rS(){for(;_e!==null;)P0(_e)}function oS(t,n){var a=Le;Le|=2;var s=O0(),l=z0();ke!==t||Ee!==n?(Ac=null,bc=j()+500,Cr(t,n)):Er=wa(t,n);t:do try{if(ze!==0&&_e!==null){n=_e;var u=si;e:switch(ze){case 1:ze=0,si=null,wr(t,n,u,1);break;case 2:case 9:if(Fm(u)){ze=0,si=null,F0(n);break}n=function(){ze!==2&&ze!==9||ke!==t||(ze=7),qi(t)},u.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:Fm(u)?(ze=0,si=null,F0(n)):(ze=0,si=null,wr(t,n,u,7));break;case 5:var g=null;switch(_e.tag){case 26:g=_e.memoizedState;case 5:case 27:var M=_e;if(g?Cv(g):M.stateNode.complete){ze=0,si=null;var O=M.sibling;if(O!==null)_e=O;else{var Z=M.return;Z!==null?(_e=Z,Nc(Z)):_e=null}break e}}ze=0,si=null,wr(t,n,u,5);break;case 6:ze=0,si=null,wr(t,n,u,6);break;case 8:gd(),tn=6;break t;default:throw Error(r(462))}}lS();break}catch(st){U0(t,st)}while(!0);return fa=Es=null,Rt.H=s,Rt.A=l,Le=a,_e!==null?0:(ke=null,Ee=0,Pl(),tn)}function lS(){for(;_e!==null&&!le();)P0(_e)}function P0(t){var n=Jg(t.alternate,t,va);t.memoizedProps=t.pendingProps,n===null?Nc(t):_e=n}function F0(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=Xg(a,n,n.pendingProps,n.type,void 0,Ee);break;case 11:n=Xg(a,n,n.pendingProps,n.type.render,n.ref,Ee);break;case 5:Tf(n);var s=n;s===yn&&(pe?(Vl(s),s.tag===5&&s.stateNode!=null&&(Xe=s.stateNode)):(Vl(s),pe=!0));default:t0(a,n),n=_e=Am(n,va),n=Jg(a,n,va)}t.memoizedProps=t.pendingProps,n===null?Nc(t):_e=n}function wr(t,n,a,s){fa=Es=null,Tf(n),pr=null,Lo=0;var l=n.return;try{if(Zy(t,l,n,a,Ee)){tn=1,lc(t,pi(a,t.current)),_e=null;return}}catch(u){if(l!==null)throw _e=l,u;tn=1,lc(t,pi(a,t.current)),_e=null;return}n.flags&32768?(pe||s===1?t=!0:Er||(Ee&536870912)!==0?t=!1:(Ya=t=!0,(s===2||s===9||s===3||s===6)&&(s=Rn.current,s!==null&&s.tag===13&&(s.flags|=16384))),I0(n,t)):Nc(n)}function Nc(t){var n=t;do{if((n.flags&32768)!==0){I0(n,Ya);return}t=n.return;var a=$y(n.alternate,n,va);if(a!==null){_e=a;return}if(n=n.sibling,n!==null){_e=n;return}_e=n=t}while(n!==null);tn===0&&(tn=5)}function I0(t,n){do{var a=tS(t.alternate,t);if(a!==null){a.flags&=32767,_e=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){_e=t;return}_e=t=a}while(t!==null);tn=6,_e=null}function B0(t,n,a,s,l,u,g,M,O,Z,st,pt){t.cancelPendingCommit=null;do Dc();while(Je!==0);if((Le&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===ke&&(_e=ke=null,Ee=0),zs=n,Ri=t,Yi=a,md=l,C0=s,cS(t,n,a,g,M,O,pt)}}function cS(t,n,a,s,l,u,g){var M=n.lanes|n.childLanes;if(pd=M,M|=Qu,Cu(t,a,M,s,l,u),br=null,(a&335544064)===a?(Ar=Fy(t),s=10262):(Ar=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,mS(zt,function(){return Sd(),null})):(t.callbackNode=null,t.callbackPriority=0),gc=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=Rt.T,Rt.T=null,l=Bt.p,Bt.p=2,u=Le,Le|=4;try{eS(t,n,a)}finally{Le=u,Bt.p=l,Rt.T=s}}Je=1,gc?Tr=zS(g,t.containerInfo,Ar,_d,xd,fS,yd,Sd,uS):(_d(),xd(),yd())}function uS(t){if(Je!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function fS(){Je===3&&(Je=0,S0(zs,Ri),Je=4)}function _d(){if(Je===1){Je=0;var t=Ri,n=zs,a=Yi,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=Rt.T,Rt.T=null;var l=Bt.p;Bt.p=2;var u=Le;Le|=4;try{Xo=xc=!1,x0(n,t,a),a=Ld;var g=gm(t.containerInfo),M=a.focusedElem,O=a.selectionRange;if(g!==M&&M&&M.ownerDocument&&mm(M.ownerDocument.documentElement,M)){if(O!==null&&Yu(M)){var Z=O.start,st=O.end;if(st===void 0&&(st=Z),"selectionStart"in M)M.selectionStart=Z,M.selectionEnd=Math.min(st,M.value.length);else{var pt=M.ownerDocument||document,Y=pt&&pt.defaultView||window;if(Y.getSelection){var et=Y.getSelection(),wt=M.textContent.length,Xt=Math.min(O.start,wt),ue=O.end===void 0?Xt:Math.min(O.end,wt);!et.extend&&Xt>ue&&(g=ue,ue=Xt,Xt=g);var q=pm(M,Xt),H=pm(M,ue);if(q&&H&&(et.rangeCount!==1||et.anchorNode!==q.node||et.anchorOffset!==q.offset||et.focusNode!==H.node||et.focusOffset!==H.offset)){var tt=pt.createRange();tt.setStart(q.node,q.offset),et.removeAllRanges(),Xt>ue?(et.addRange(tt),et.extend(H.node,H.offset)):(tt.setEnd(H.node,H.offset),et.addRange(tt))}}}}for(pt=[],et=M;et=et.parentNode;)et.nodeType===1&&pt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof M.focus=="function"&&M.focus(),M=0;M<pt.length;M++){var ht=pt[M];ht.element.scrollLeft=ht.left,ht.element.scrollTop=ht.top}}Fr=!!Ud,Ld=Ud=null}finally{Le=u,Bt.p=l,Rt.T=s}}t.current=n,Je=2}}function xd(){if(Je===2){Je=0;var t=Ri,n=zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Rt.T,Rt.T=null;var s=Bt.p;Bt.p=2;var l=Le;Le|=4;try{h0(t,n.alternate,n)}finally{Le=l,Bt.p=s,Rt.T=a}}Je=3}}function yd(){if(Je===4||Je===3){Je=0;var t=Tr;Tr=null,Ie();var n=Ri,a=zs,s=Yi,l=C0,u=(s&335544064)===s?10262:10256;if((a.subtreeFlags&u)!==0||(a.flags&u)!==0?Je=5:(Je=0,zs=Ri=null,H0(n,n.pendingLanes)),u=n.pendingLanes,u===0&&(Wa=null),lt(s),a=a.stateNode,qe&&typeof qe.onCommitFiberRoot=="function")try{qe.onCommitFiberRoot(be,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=Rt.T,u=Bt.p,Bt.p=2,Rt.T=null;try{for(var g=n.onRecoverableError,M=0;M<l.length;M++){var O=l[M];g(O.value,{componentStack:O.stack})}}finally{Rt.T=a,Bt.p=u}}if(l=br,g=Ar,Ar=null,l!==null&&(br=null,g===null&&(g=[]),t!==null))for(O=0;O<l.length;O++)a=(0,l[O])(g),a!==void 0&&t.finished.finally(a);(Yi&3)!==0&&Dc(),qi(n),u=n.pendingLanes,(s&261930)!==0&&(u&42)!==0?n===Rc?Zo++:(Zo=0,Rc=n):(Zo=0,Rc=null),Ko(0)}}function H0(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,No(n)))}function Dc(){return Tr!==null&&(Tr.skipTransition(),Tr=null),_d(),xd(),yd(),Sd()}function Sd(){if(Je!==5)return!1;var t=Ri,n=pd;pd=0;var a=lt(Yi),s=Rt.T,l=Bt.p;try{Bt.p=32>a?32:a,Rt.T=null,a=md,md=null;var u=Ri,g=Yi;if(Je=0,zs=Ri=null,Yi=0,(Le&6)!==0)throw Error(r(331));var M=Le;if(Le|=4,b0(u.current),E0(u,u.current,g,a),Le=M,Ko(0,!1),qe&&typeof qe.onPostCommitFiberRoot=="function")try{qe.onPostCommitFiberRoot(be,u)}catch{}return!0}finally{Bt.p=l,Rt.T=s,H0(t,n)}}function G0(t,n,a){n=pi(a,n),n=If(t.stateNode,n,2),t=Ha(t,n,2),t!==null&&(gs(t,2),qi(t))}function Pe(t,n,a){if(t.tag===3)G0(t,t,a);else for(;n!==null;){if(n.tag===3){G0(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Wa===null||!Wa.has(s))){t=pi(a,t),a=Fg(2),s=Ha(n,a,2),s!==null&&(Ig(a,s,n,t),gs(s,2),qi(s));break}}n=n.return}}function Ed(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new aS;var l=new Set;s.set(n,l)}else l=s.get(n),l===void 0&&(l=new Set,s.set(n,l));l.has(a)||(dd=!0,l.add(a),t=dS.bind(null,t,n,a),n.then(t,t))}function dS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,ke===t&&(Ee&a)===a&&((tn===4||tn===3&&(Ee&62914560)===Ee&&300>j()-Tc)&&(Le&2)===0?Cr(t,0):Mc|=a,Mr===Ee&&(Mr=0)),qi(t)}function V0(t,n){n===0&&(n=Tl()),t=xs(t,n),t!==null&&(gs(t,n),qi(t))}function hS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),V0(t,a)}function pS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,l=t.memoizedState;l!==null&&(a=l.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),V0(t,a)}function mS(t,n){return Vt(t,n)}var Nr=null,Dr=null,Md=!1,Uc=!1,Td=!1,Ka=0;function qi(t){t!==Dr&&t.next===null&&(Dr===null?Nr=Dr=t:Dr=Dr.next=t),Uc=!0,Md||(Md=!0,vS())}function Ko(t,n){if(!Td&&Uc){Td=!0;do for(var a=!1,s=Nr;s!==null;){if(t!==0){var l=s.pendingLanes;if(l===0)var u=0;else{var g=s.suspendedLanes,M=s.pingedLanes;u=(1<<31-Ln(42|t)+1)-1,u&=l&~(g&~M),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(a=!0,Y0(s,u))}else u=Ee,u=ia(s,s===ke?u:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(u&3)===0||wa(s,u)||(a=!0,Y0(s,u));s=s.next}while(a);Td=!1}}function gS(){k0()}function k0(){Uc=Md=!1;var t=0;Ka!==0&&CS()&&(t=Ka);for(var n=j(),a=null,s=Nr;s!==null;){var l=s.next,u=j0(s,n);u===0?(s.next=null,a===null?Nr=l:a.next=l,l===null&&(Dr=a)):(a=s,(t!==0||(u&3)!==0)&&(Uc=!0)),s=l}Je!==0&&Je!==5||Ko(t),Ka!==0&&(Ka=0)}function j0(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,l=t.expirationTimes,u=t.pendingLanes&-62914561;0<u;){var g=31-Ln(u),M=1<<g,O=l[g];O===-1?((M&a)===0||(M&s)!==0)&&(l[g]=Ru(M,n)):O<=n&&(t.expiredLanes|=M),u&=~M}if(n=ke,a=Ee,a=ia(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&me(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||wa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&me(s),lt(a)){case 2:case 8:a=xt;break;case 32:a=zt;break;case 268435456:a=oe;break;default:a=zt}return s=X0.bind(null,t),a=Vt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&me(s),t.callbackPriority=2,t.callbackNode=null,2}function X0(t,n){if(Je!==0&&Je!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Dc()&&t.callbackNode!==a)return null;var s=Ee;return s=ia(t,t===ke?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(N0(t,s,n),j0(t,j()),t.callbackNode!=null&&t.callbackNode===a?X0.bind(null,t):null)}function Y0(t,n){if(Dc())return null;N0(t,n,!0)}function vS(){NS(function(){(Le&6)!==0?Vt(ft,gS):k0()})}function bd(){if(Ka===0){var t=bs;t===0&&(t=ps,ps<<=1,(ps&261888)===0&&(ps=256)),Ka=t}return Ka}function q0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Cl(t)}function _S(t,n,a,s,l){if(n==="submit"&&a&&a.stateNode===l){var u=q0((l[Dt]||null).action),g=s.submitter;g&&(n=(n=g[Dt]||null)?q0(n.formAction):g.getAttribute("formAction"),n!==null&&(u=n,g=null));var M=new Ul("action","action",null,s,l);t.push({event:M,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Ka!==0){var O=new FormData(l,g);Lf(a,{pending:!0,data:O,method:l.method,action:u},null,O)}}else typeof u=="function"&&(M.preventDefault(),O=new FormData(l,g),Lf(a,{pending:!0,data:O,method:l.method,action:u},u,O))},currentTarget:l}]})}}for(var Ad=0;Ad<Ku.length;Ad++){var Rd=Ku[Ad],xS=Rd.toLowerCase(),yS=Rd[0].toUpperCase()+Rd.slice(1);Mi(xS,"on"+yS)}Mi(xm,"onAnimationEnd"),Mi(ym,"onAnimationIteration"),Mi(Sm,"onAnimationStart"),Mi("dblclick","onDoubleClick"),Mi("focusin","onFocus"),Mi("focusout","onBlur"),Mi(wy,"onTransitionRun"),Mi(Ny,"onTransitionStart"),Mi(Dy,"onTransitionCancel"),Mi(Em,"onTransitionEnd"),hn("onMouseEnter",["mouseout","mouseover"]),hn("onMouseLeave",["mouseout","mouseover"]),hn("onPointerEnter",["pointerout","pointerover"]),hn("onPointerLeave",["pointerout","pointerover"]),sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),SS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Qo));function W0(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],l=s.event;s=s.listeners;t:{var u=void 0;if(n)for(var g=s.length-1;0<=g;g--){var M=s[g],O=M.instance,Z=M.currentTarget;if(M=M.listener,O!==u&&l.isPropagationStopped())break t;u=M,l.currentTarget=Z;try{u(l)}catch(st){zl(st)}l.currentTarget=null,u=O}else for(g=0;g<s.length;g++){if(M=s[g],O=M.instance,Z=M.currentTarget,M=M.listener,O!==u&&l.isPropagationStopped())break t;u=M,l.currentTarget=Z;try{u(l)}catch(st){zl(st)}l.currentTarget=null,u=O}}}}function xe(t,n){var a=n[ie];a===void 0&&(a=n[ie]=new Set);var s=t+"__bubble";a.has(s)||(Z0(n,t,2,!1),a.add(s))}function Cd(t,n,a){var s=0;n&&(s|=4),Z0(a,t,s,n)}var Lc="_reactListening"+Math.random().toString(36).slice(2);function wd(t){if(!t[Lc]){t[Lc]=!0,Na.forEach(function(a){a!=="selectionchange"&&(SS.has(a)||Cd(a,!1,t),Cd(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Lc]||(n[Lc]=!0,Cd("selectionchange",!1,n))}}function Z0(t,n,a,s){switch(Iv(n)){case 2:var l=hE;break;case 8:l=pE;break;default:l=Zd}a=l.bind(null,n,a,t),l=void 0,!Pu||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),s?l!==void 0?t.addEventListener(n,a,{capture:!0,passive:l}):t.addEventListener(n,a,!0):l!==void 0?t.addEventListener(n,a,{passive:l}):t.addEventListener(n,a,!1)}function Nd(t,n,a,s,l){var u=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var g=s.tag;if(g===3||g===4){var M=s.stateNode.containerInfo;if(M===l)break;if(g===4)for(g=s.return;g!==null;){var O=g.tag;if((O===3||O===4)&&g.stateNode.containerInfo===l)return;g=g.return}for(;M!==null;){if(g=Wt(M),g===null)return;if(O=g.tag,O===5||O===6||O===26||O===27){s=u=g;continue t}M=M.parentNode}}s=s.return}Zp(function(){var Z=u,st=Ou(a),pt=[];t:{var Y=Mm.get(t);if(Y!==void 0){var et=Ul,wt=t;switch(t){case"keypress":if(Nl(a)===0)break t;case"keydown":case"keyup":et=sy;break;case"focusin":wt="focus",et=Hu;break;case"focusout":wt="blur",et=Hu;break;case"beforeblur":case"afterblur":et=Hu;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Jp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=qx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=uy;break;case xm:case ym:case Sm:et=Kx;break;case Em:et=dy;break;case"scroll":case"scrollend":et=Xx;break;case"wheel":et=py;break;case"copy":case"cut":case"paste":et=Jx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=tm;break;case"submit":et=ly;break;case"toggle":case"beforetoggle":et=gy}var Xt=(n&4)!==0,ue=!Xt&&(t==="scroll"||t==="scrollend"),q=Xt?Y!==null?Y+"Capture":null:Y;Xt=[];for(var H=Z,tt;H!==null;){var ht=H;if(tt=ht.stateNode,ht=ht.tag,ht!==5&&ht!==26&&ht!==27||tt===null||q===null||(ht=xo(H,q),ht!=null&&Xt.push(Jo(H,ht,tt))),ue)break;H=H.return}0<Xt.length&&(Y=new et(Y,wt,null,a,st),pt.push({event:Y,listeners:Xt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",et&&a!==Lu&&(wt=a.relatedTarget||a.fromElement)&&(Wt(wt)||wt[$t]))break t;(Y||et)&&(wt=st.window===st?st:(et=st.ownerDocument)?et.defaultView||et.parentWindow:window,Y?(et=a.relatedTarget||a.toElement,Y=Z,et=et?Wt(et):null,et!==null&&(ue=f(et),Xt=et.tag,et!==ue||Xt!==5&&Xt!==27&&Xt!==6)&&(et=null)):(Y=null,et=Z),Y!==et&&(Xt=Jp,ht="onMouseLeave",q="onMouseEnter",H="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=tm,ht="onPointerLeave",q="onPointerEnter",H="pointer"),ue=Y==null?wt:Se(Y),tt=et==null?wt:Se(et),wt=new Xt(ht,H+"leave",Y,a,st),wt.target=ue,wt.relatedTarget=tt,ht=null,Wt(st)===Z&&(Xt=new Xt(q,H+"enter",et,a,st),Xt.target=tt,Xt.relatedTarget=ue,ht=Xt),ue=ht,Xt=Y&&et?B(Y,et,ES):null,Y!==null&&K0(pt,wt,Y,Xt,!1),et!==null&&ue!==null&&K0(pt,ue,et,Xt,!0)))}t:{if(Y=Z?Se(Z):window,et=Y.nodeName&&Y.nodeName.toLowerCase(),et==="select"||et==="input"&&Y.type==="file")var Gt=lm;else if(rm(Y))if(cm)Gt=Ay;else{Gt=Ty;var Me=My}else et=Y.nodeName,!et||et.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?Z&&Uu(Z.elementType)&&(Gt=lm):Gt=by;if(Gt&&(Gt=Gt(t,Z))){om(pt,Gt,a,st);break t}Me&&Me(t,Y,Z)}switch(Me=Z?Se(Z):window,t){case"focusin":(rm(Me)||Me.contentEditable==="true")&&(sr=Me,qu=Z,Ro=null);break;case"focusout":Ro=qu=sr=null;break;case"mousedown":Wu=!0;break;case"contextmenu":case"mouseup":case"dragend":Wu=!1,vm(pt,a,st);break;case"selectionchange":if(Cy)break;case"keydown":case"keyup":vm(pt,a,st)}var Zt;if(Vu)t:{switch(t){case"compositionstart":var ee="onCompositionStart";break t;case"compositionend":ee="onCompositionEnd";break t;case"compositionupdate":ee="onCompositionUpdate";break t}ee=void 0}else ar?am(t,a)&&(ee="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ee="onCompositionStart");ee&&(em&&a.locale!=="ko"&&(ar||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&ar&&(Zt=Kp()):(Da=st,Fu="value"in Da?Da.value:Da.textContent,ar=!0)),Me=Oc(Z,ee),0<Me.length&&(ee=new $p(ee,t,null,a,st),pt.push({event:ee,listeners:Me}),Zt?ee.data=Zt:(Zt=sm(a),Zt!==null&&(ee.data=Zt)))),(Zt=_y?xy(t,a):yy(t,a))&&(ee=Oc(Z,"onBeforeInput"),0<ee.length&&(Me=new $p("onBeforeInput","beforeinput",null,a,st),pt.push({event:Me,listeners:ee}),Me.data=Zt)),_S(pt,t,Z,a,st)}W0(pt,n)})}function Jo(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Oc(t,n){for(var a=n+"Capture",s=[];t!==null;){var l=t,u=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||u===null||(l=xo(t,a),l!=null&&s.unshift(Jo(t,l,u)),l=xo(t,n),l!=null&&s.push(Jo(t,l,u))),t.tag===3)return s;t=t.return}return[]}function ES(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function K0(t,n,a,s,l){for(var u=n._reactName,g=[];a!==null&&a!==s;){var M=a,O=M.alternate,Z=M.stateNode;if(M=M.tag,O!==null&&O===s)break;M!==5&&M!==26&&M!==27||Z===null||(O=Z,l?(Z=xo(a,u),Z!=null&&g.unshift(Jo(a,Z,O))):l||(Z=xo(a,u),Z!=null&&g.push(Jo(a,Z,O)))),a=a.return}g.length!==0&&t.push({event:n,listeners:g})}var MS=/\r\n?/g,TS=/\u0000|\uFFFD/g;function Q0(t){return(typeof t=="string"?t:""+t).replace(MS,`
`).replace(TS,"")}function J0(t,n){return n=Q0(n),Q0(t)===n}function Fe(t,n,a,s,l,u){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||er(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&er(t,""+s);else return;break;case"className":Rl(t,"class",s);break;case"tabIndex":Rl(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Rl(t,a,s);break;case"style":qp(t,s,u);return;case"data":if(n!=="object"){Rl(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Cl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",l.name,l,null),Fe(t,n,"formEncType",l.formEncType,l,null),Fe(t,n,"formMethod",l.formMethod,l,null),Fe(t,n,"formTarget",l.formTarget,l,null)):(Fe(t,n,"encType",l.encType,l,null),Fe(t,n,"method",l.method,l,null),Fe(t,n,"target",l.target,l,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Cl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Fi);return;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Cl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":xe("beforetoggle",t),xe("toggle",t),Al(t,"popover",s);break;case"xlinkActuate":sa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":sa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":sa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":sa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":sa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":sa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":sa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":sa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":sa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Al(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=kx.get(a)||a,Al(t,a,s);else return}Ne=!0}function Dd(t,n,a,s,l,u){switch(a){case"style":qp(t,s,u);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(l.children!=null)throw Error(r(60));(u!=null?u.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")er(t,s);else if(typeof s=="number"||typeof s=="bigint")er(t,""+s);else return;break;case"onScroll":s!=null&&xe("scroll",t);return;case"onScrollEnd":s!=null&&xe("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Fi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ve.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),u=a.slice(2,l?a.length-7:void 0),n=t[Dt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(u,n,l),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(u,s,l);break t}Ne=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Al(t,a,s)}return}Ne=!0}function Nn(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var s=!1,l=!1,u;for(u in a)if(a.hasOwnProperty(u)){var g=a[u];if(g!=null)switch(u){case"src":s=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,u,g,a,null)}}l&&Fe(t,n,"srcSet",a.srcSet,a,null),s&&Fe(t,n,"src",a.src,a,null);return;case"input":xe("invalid",t);var M=u=g=l=null,O=null,Z=null;for(s in a)if(a.hasOwnProperty(s)){var st=a[s];if(st!=null)switch(s){case"name":l=st;break;case"type":g=st;break;case"checked":O=st;break;case"defaultChecked":Z=st;break;case"value":u=st;break;case"defaultValue":M=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(r(137,n));break;default:Fe(t,n,s,st,a,null)}}kp(t,u,M,O,Z,g,l,!1);return;case"select":xe("invalid",t),s=g=u=null;for(l in a)if(a.hasOwnProperty(l)&&(M=a[l],M!=null))switch(l){case"value":u=M;break;case"defaultValue":g=M;break;case"multiple":s=M;default:Fe(t,n,l,M,a,null)}n=u,a=g,t.multiple=!!s,n!=null?tr(t,!!s,n,!1):a!=null&&tr(t,!!s,a,!0);return;case"textarea":xe("invalid",t),u=l=s=null;for(g in a)if(a.hasOwnProperty(g)&&(M=a[g],M!=null))switch(g){case"value":s=M;break;case"defaultValue":l=M;break;case"children":u=M;break;case"dangerouslySetInnerHTML":if(M!=null)throw Error(r(91));break;default:Fe(t,n,g,M,a,null)}Xp(t,s,l,u);return;case"option":for(O in a)if(a.hasOwnProperty(O)&&(s=a[O],s!=null))switch(O){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:Fe(t,n,O,s,a,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(s=0;s<Qo.length;s++)xe(Qo[s],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(s=a[Z],s!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:Fe(t,n,Z,s,a,null)}return;default:if(Uu(n)){for(st in a)a.hasOwnProperty(st)&&(s=a[st],s!==void 0&&Dd(t,n,st,s,a,void 0));return}}for(M in a)a.hasOwnProperty(M)&&(s=a[M],s!=null&&Fe(t,n,M,s,a,null))}var bS={};function AS(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,u=null,g=null,M=null,O=null,Z=null,st=null;for(et in a){var pt=a[et];if(a.hasOwnProperty(et)&&pt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":O=pt;default:s.hasOwnProperty(et)||Fe(t,n,et,null,s,pt)}}for(var Y in s){var et=s[Y];if(pt=a[Y],s.hasOwnProperty(Y)&&(et!=null||pt!=null))switch(Y){case"type":et!==pt&&(Ne=!0),u=et;break;case"name":et!==pt&&(Ne=!0),l=et;break;case"checked":et!==pt&&(Ne=!0),Z=et;break;case"defaultChecked":et!==pt&&(Ne=!0),st=et;break;case"value":et!==pt&&(Ne=!0),g=et;break;case"defaultValue":et!==pt&&(Ne=!0),M=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(r(137,n));break;default:et!==pt&&Fe(t,n,Y,et,s,pt)}}Nu(t,g,M,O,Z,st,u,l);return;case"select":et=g=M=Y=null;for(u in a)if(O=a[u],a.hasOwnProperty(u)&&O!=null)switch(u){case"value":break;case"multiple":et=O;default:s.hasOwnProperty(u)||Fe(t,n,u,null,s,O)}for(l in s)if(u=s[l],O=a[l],s.hasOwnProperty(l)&&(u!=null||O!=null))switch(l){case"value":u!==O&&(Ne=!0),Y=u;break;case"defaultValue":u!==O&&(Ne=!0),M=u;break;case"multiple":u!==O&&(Ne=!0),g=u;default:u!==O&&Fe(t,n,l,u,s,O)}n=M,a=g,s=et,Y!=null?tr(t,!!a,Y,!1):!!s!=!!a&&(n!=null?tr(t,!!a,n,!0):tr(t,!!a,a?[]:"",!1));return;case"textarea":et=Y=null;for(M in a)if(l=a[M],a.hasOwnProperty(M)&&l!=null&&!s.hasOwnProperty(M))switch(M){case"value":break;case"children":break;default:Fe(t,n,M,null,s,l)}for(g in s)if(l=s[g],u=a[g],s.hasOwnProperty(g)&&(l!=null||u!=null))switch(g){case"value":l!==u&&(Ne=!0),Y=l;break;case"defaultValue":l!==u&&(Ne=!0),et=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(r(91));break;default:l!==u&&Fe(t,n,g,l,s,u)}jp(t,Y,et);return;case"option":for(var wt in a)if(Y=a[wt],a.hasOwnProperty(wt)&&Y!=null&&!s.hasOwnProperty(wt))switch(wt){case"selected":t.selected=!1;break;default:Fe(t,n,wt,null,s,Y)}for(O in s)if(Y=s[O],et=a[O],s.hasOwnProperty(O)&&Y!==et&&(Y!=null||et!=null))switch(O){case"selected":Y!==et&&(Ne=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:Fe(t,n,O,Y,s,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in a)Y=a[Xt],a.hasOwnProperty(Xt)&&Y!=null&&!s.hasOwnProperty(Xt)&&Fe(t,n,Xt,null,s,Y);for(Z in s)if(Y=s[Z],et=a[Z],s.hasOwnProperty(Z)&&Y!==et&&(Y!=null||et!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(r(137,n));break;default:Fe(t,n,Z,Y,s,et)}return;default:if(Uu(n)){for(var ue in a)Y=a[ue],a.hasOwnProperty(ue)&&Y!==void 0&&!s.hasOwnProperty(ue)&&Dd(t,n,ue,void 0,s,Y);for(st in s)Y=s[st],et=a[st],!s.hasOwnProperty(st)||Y===et||Y===void 0&&et===void 0||Dd(t,n,st,Y,s,et);return}}for(var q in a)Y=a[q],a.hasOwnProperty(q)&&Y!=null&&!s.hasOwnProperty(q)&&Fe(t,n,q,null,s,Y);for(pt in s)Y=s[pt],et=a[pt],!s.hasOwnProperty(pt)||Y===et||Y==null&&et==null||Fe(t,n,pt,Y,s,et)}function $0(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function RS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var l=a[s],u=l.transferSize,g=l.initiatorType,M=l.duration;if(u&&M&&$0(g)){for(g=0,M=l.responseEnd,s+=1;s<a.length;s++){var O=a[s],Z=O.startTime;if(Z>M)break;var st=O.transferSize,pt=O.initiatorType;st&&$0(pt)&&(O=O.responseEnd,g+=st*(O<M?1:(M-Z)/(O-Z)))}if(--s,n+=8*(u+g)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ud=null,Ld=null;function $o(t){return t.nodeType===9?t:t.ownerDocument}function tv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ev(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function nv(t,n,a,s){return a=$o(a).createElement(t),a[Tt]=s,a[Dt]=n,Nn(a,t,n),We(a),a}function Od(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var zd=null;function CS(){var t=window.event;return t&&t.type==="popstate"?t===zd?!1:(zd=t,!0):(zd=null,!1)}var Pd=typeof setTimeout=="function"?setTimeout:void 0,wS=typeof clearTimeout=="function"?clearTimeout:void 0,iv=typeof Promise=="function"?Promise:void 0,av=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pd,NS=typeof queueMicrotask=="function"?queueMicrotask:typeof iv<"u"?function(t){return iv.resolve(null).then(t).catch(DS)}:Pd;function DS(t){setTimeout(function(){throw t})}function Qa(t){return t==="head"}function sv(t,n){var a=n,s=0;do{var l=a.nextSibling;if(t.removeChild(a),l&&l.nodeType===8)if(a=l.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(l),Ir(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")jd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,jd(a);for(var u=a.firstChild;u;){var g=u.nextSibling,M=u.nodeName;u[je]||M==="SCRIPT"||M==="STYLE"||M==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=g}}else a==="body"&&jd(t.ownerDocument.body);a=l}while(a);Ir(n)}function rv(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function ov(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var l=s=0;l<n.length;l++){var u=n[l];0<u.width&&0<u.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function lv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function US(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Fd(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return US(n,a,t)}function LS(t){return t.documentElement.clientHeight}function OS(t){this.addEventListener("load",t),this.addEventListener("error",t)}function zS(t,n,a,s,l,u,g,M,O){var Z=n.nodeType===9?n:n.ownerDocument;try{var st=Z.startViewTransition({update:function(){var Y=Z.defaultView,et=Y.navigation&&Y.navigation.transition,wt=Z.fonts.status;s();var Xt=[];if(wt==="loaded"&&(LS(Z),Z.fonts.status==="loading"&&Xt.push(Z.fonts.ready)),wt=Xt.length,t!==null)for(var ue=t.suspenseyImages,q=0,H=0;H<ue.length;H++){var tt=ue[H];if(!tt.complete){var ht=tt.getBoundingClientRect();if(0<ht.bottom&&0<ht.right&&ht.top<Y.innerHeight&&ht.left<Y.innerWidth){if(q+=wv(tt),q>Fc){Xt.length=wt;break}tt=new Promise(OS.bind(tt)),Xt.push(tt)}}}if(0<Xt.length)return Y=Promise.race([Promise.all(Xt),new Promise(function(Gt){return setTimeout(Gt,500)})]).then(l,l),(et?Promise.allSettled([et.finished,Y]):Y).then(u,u);if(l(),et)return et.finished.then(u,u);u()},types:a});Z.__reactViewTransition=st;var pt=[];return st.ready.then(function(){for(var Y=Z.documentElement.getAnimations({subtree:!0}),et=0;et<Y.length;et++){var wt=Y[et],Xt=wt.effect,ue=Xt.pseudoElement;if(ue!=null&&ue.startsWith("::view-transition")){pt.push(wt),wt=Xt.getKeyframes();for(var q=ue=void 0,H=!0,tt=0;tt<wt.length;tt++){var ht=wt[tt],Gt=ht.width;if(ue===void 0)ue=Gt;else if(ue!==Gt){H=!1;break}if(Gt=ht.height,q===void 0)q=Gt;else if(q!==Gt){H=!1;break}delete ht.width,delete ht.height,ht.transform==="none"&&delete ht.transform}H&&ue!==void 0&&q!==void 0&&(Xt.setKeyframes(wt),H=getComputedStyle(Xt.target,Xt.pseudoElement),H.width!==ue||H.height!==q)&&(H=wt[0],H.width=ue,H.height=q,H=wt[wt.length-1],H.width=ue,H.height=q,Xt.setKeyframes(wt))}}g()},function(Y){Z.__reactViewTransition===st&&(Z.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&O(Y)}finally{s(),l(),g()}}),st.finished.finally(function(){for(var Y=0;Y<pt.length;Y++)pt[Y].cancel();Z.__reactViewTransition===st&&(Z.__reactViewTransition=null),M()}),st}catch{return s(),l(),g(),null}}function Ps(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Ps.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Ps.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],l=0;l<a.length;l++){var u=a[l].effect;u!==null&&u.target===t&&u.pseudoElement===n&&s.push(a[l])}return s},Ps.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function cv(t){return{name:t,group:new Ps("group",t),imagePair:new Ps("image-pair",t),old:new Ps("old",t),new:new Ps("new",t)}}function li(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}li.prototype.addEventListener=function(t,n,a){var s=null,l=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(fv(u,t,n,a)===-1){var g=this,M=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(M=function(O){g.removeEventListener(t,n,a),typeof n=="function"?n.call(this,O):n.handleEvent(O)}),s!==null&&(l=g.removeEventListener.bind(g,t,n,a),s.addEventListener("abort",l,{once:!0}),l=s.removeEventListener.bind(s,"abort",l)),s=Ur(a),u.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:M,cleanup:l}),m(this._fragmentFiber.child,!1,PS,t,M,s)}this._eventListeners=u}};function PS(t,n,a,s){return S(t).addEventListener(n,a,s),!1}li.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=fv(s,t,n,a),n!==-1)){var l=s[n];a=l.attachedListener;var u=l.cleanup;l=Ur(l.optionsOrUseCapture),m(this._fragmentFiber.child,!1,FS,t,a,l),s.splice(n,1),u!==null&&u()}};function FS(t,n,a,s){return S(t).removeEventListener(n,a,s),!1}function Ur(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function uv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function fv(t,n,a,s){if(t.length===0)return-1;s=uv(s);for(var l=0;l<t.length;l++){var u=t[l];if(u.type===n&&u.listener===a&&uv(u.optionsOrUseCapture)===s)return l}return-1}li.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=S(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var l=0;l<a.length;l++){var u=a[l];s.addEventListener(u.type,u.attachedListener,Ur(u.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(l=0;l<a.length;l++)u=a[l],s.removeEventListener(u.type,u.attachedListener,Ur(u.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},li.prototype.focus=function(t){m(this._fragmentFiber.child,!0,dv,t,void 0,void 0)};function dv(t,n){return t.tag===6?!1:(t=S(t),ZS(t,n))}li.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Id,n,void 0,void 0);for(var a=n.length-1;0<=a&&!dv(n[a],t);a--);};function Id(t,n){return n.push(t),!1}li.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=S(t),t=$o(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,IS,t,void 0,void 0))};function IS(t,n){return t.tag===6?!1:(t=S(t),t===n||t.contains(n)?(n.blur(),!0):!1)}li.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,BS,t,void 0,void 0)};function BS(t,n){return t.tag===6||(t=S(t),n.observe(t)),!1}li.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,HS,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var s=Ci[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Ci[n++]=s}Ci.length=n}};function HS(t,n){return t.tag===6||(t=S(t),n.unobserve(t)),!1}var Ci=[],Bd=!1;function GS(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),Bd||(Bd=!0,KS(function(){Bd=!1;var s=Ci;Ci=[];for(var l=0;l<s.length;l++){var u=s[l];u.observer.unobserve(u.instance)}}))}li.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,VS,t,void 0,void 0),t};function VS(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=S(t),n.push.apply(n,t.getClientRects());return!1}li.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:S(n).getRootNode(t)},li.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Id,a,void 0,void 0);var s=S(n);if(a.length===0){if(a=s,E(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var l=s=a.compareDocumentPosition(t);return a===t?l=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=S(a).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=S(a[0]),l=S(a[a.length-1]);var u=E(this._fragmentFiber)?n.parentElement:s;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=u.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var g=n.compareDocumentPosition(t),M=l.compareDocumentPosition(t),O=g&Node.DOCUMENT_POSITION_CONTAINED_BY||M&Node.DOCUMENT_POSITION_CONTAINED_BY;return M=s&&u&&g&Node.DOCUMENT_POSITION_FOLLOWING&&M&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||u&&l===t||O||M?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!u&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:g,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||kS(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function kS(t,n,a,s,l){var u=Wt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!u)t:{for(;u!==null;){if(u.tag===7&&(u===n||u.alternate===n)){a=!0;break t}u=u.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=l.ownerDocument,l===u||l===u.documentElement||l===u.body;t:{for(u=n,n=x(n);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==n&&u.alternate!==n)){u=!0;break t}u=u.return}u=!1}return u}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!u)&&!(n=u===a)&&(n=B(a,u,X),n===null?n=!1:(m(n,!0,P,u,a),u=y,y=null,n=u!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!u)&&!(n=u===s)&&(n=B(s,u,X),n===null?n=!1:(m(n,!0,U,u,s),u=y,F=y=null,n=u!==null)),n):!1}function hv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}li.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];m(this._fragmentFiber.child,!1,Id,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||x(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=S(s),hv(t,a);return}if(s=S(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var l=n[s];l.tag===6?(l=S(l),hv(l,a)):S(l).scrollIntoView(t),s+=a?-1:1}};function jS(t,n){return t=S(t),pv(t,n),!1}function pv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function mv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.addEventListener(l.type,l.attachedListener,Ur(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){for(var g=0,M=0;M<Ci.length;M++){var O=Ci[M];(O.fragmentInstance!==n||O.observer!==u||O.instance!==t)&&(Ci[g++]=O)}Ci.length=g,u.observe(t)}),pv(t,n))}function XS(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var l=a[s];t.removeEventListener(l.type,l.attachedListener,Ur(l.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(u){typeof u.rootMargin=="string"?GS(n,u,t):u.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Hd(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Hd(a),ve(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function YS(t,n,a,s){for(;t.nodeType===1;){var l=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[je])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(u=t.getAttribute("rel"),u==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(u!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(u=t.getAttribute("src"),(u!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&u&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var u=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===u)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function qS(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function gv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=xi(t.nextSibling),t===null))return null;return t}function Gd(t){return t.data==="$?"||t.data==="$~"}function Vd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function WS(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var kd=null;function vv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function _v(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function ZS(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function KS(t){av(function(){av(function(n){return t(n)})})}function xv(t,n,a){switch(n=$o(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function yv(t,n,a){for(var s in a){var l=a[s];a.hasOwnProperty(s)&&l!=null&&Fe(t,n,s,null,bS,l)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Fi&&(t.onclick=null),ve(t)}function jd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ve(t)}var yi=new Map,Sv=new Set;function tl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var _a=Bt.d;Bt.d={f:QS,r:JS,D:$S,C:tE,L:eE,m:nE,X:aE,S:iE,M:sE};function QS(){var t=_a.f(),n=Cc();return t||n}function JS(t){var n=Ke(t);n!==null&&n.tag===5&&n.type==="form"?Mg(n):_a.r(t)}var Lr=typeof document>"u"?null:document;function Ev(t,n,a){var s=Lr;if(s&&typeof n=="string"&&n){var l=di(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),Sv.has(l)||(Sv.add(l),t={rel:t,crossOrigin:a,href:n},s.querySelector(l)===null&&(n=s.createElement("link"),Nn(n,"link",t),We(n),s.head.appendChild(n)))}}function $S(t){_a.D(t),Ev("dns-prefetch",t,null)}function tE(t,n){_a.C(t,n),Ev("preconnect",t,n)}function eE(t,n,a){_a.L(t,n,a);var s=Lr;if(s&&t&&n){var l='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+di(a.imageSizes)+'"]')):l+='[href="'+di(t)+'"]';var u=l;switch(n){case"style":u=Or(t);break;case"script":u=zr(t)}if(!(yi.has(u)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),yi.set(u,t),s.querySelector(l)!==null||n==="style"&&s.querySelector(el(u))||n==="script"&&s.querySelector(nl(u))))){var g=s.createElement("link");Nn(g,"link",t),n==="style"&&(g[Ge]=!0,g.onload=g.onerror=function(){On(g)}),We(g),s.head.appendChild(g)}}}function nE(t,n){_a.m(t,n);var a=Lr;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+di(s)+'"][href="'+di(t)+'"]',u=l;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=zr(t)}if(!yi.has(u)&&(t=z({rel:"modulepreload",href:t},n),yi.set(u,t),a.querySelector(l)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(nl(u)))return}s=a.createElement("link"),Nn(s,"link",t),We(s),a.head.appendChild(s)}}}function iE(t,n,a){_a.S(t,n,a);var s=Lr;if(s&&t){var l=xn(s).hoistableStyles,u=Or(t);n=n||"default";var g=l.get(u);if(!g){var M={loading:0,preload:null};if(g=s.querySelector(el(u)))M.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=yi.get(u))&&Xd(t,a);var O=g=s.createElement("link");We(O),Nn(O,"link",t),O._p=new Promise(function(Z,st){O.onload=Z,O.onerror=st}),O.addEventListener("load",function(){M.loading|=1}),O.addEventListener("error",function(){M.loading|=2}),M.loading|=4,zc(g,n,s)}g={type:"stylesheet",instance:g,count:1,state:M},l.set(u,g)}}}function aE(t,n){_a.X(t,n);var a=Lr;if(a&&t){var s=xn(a).hoistableScripts,l=zr(t),u=s.get(l);u||(u=a.querySelector(nl(l)),u||(t=z({src:t,async:!0},n),(n=yi.get(l))&&Yd(t,n),u=a.createElement("script"),We(u),Nn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function sE(t,n){_a.M(t,n);var a=Lr;if(a&&t){var s=xn(a).hoistableScripts,l=zr(t),u=s.get(l);u||(u=a.querySelector(nl(l)),u||(t=z({src:t,async:!0,type:"module"},n),(n=yi.get(l))&&Yd(t,n),u=a.createElement("script"),We(u),Nn(u,"link",t),a.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},s.set(l,u))}}function Mv(t,n,a,s){var l=(l=L.current)?tl(l):null;if(!l)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Or(a.href),n=xn(l).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Or(a.href);var u=xn(l).hoistableStyles,g=u.get(t);if(g||(l=l.ownerDocument||l,g={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(t,g),(u=l.querySelector(el(t)))?u._p||(g.instance=u,g.state.loading=5):(u=yi.get(t),u||(u={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},yi.set(t,u)),rE(l,t,u,g.state))),n&&s===null)throw Error(r(528,""));return g}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zr(a),n=xn(l).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Or(t){return'href="'+di(t)+'"'}function el(t){return'link[rel="stylesheet"]['+t+"]"}function Tv(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function rE(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ge]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ge]=!0,n.onload=n.onerror=On.bind(null,n),Nn(n,"link",a),We(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function zr(t){return'[src="'+di(t)+'"]'}function nl(t){return"script[async]"+t}function bv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(s)return n.instance=s,We(s),s;var l=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),We(s),Nn(s,"style",l),zc(s,a.precedence,t),n.instance=s;case"stylesheet":l=Or(a.href);var u=t.querySelector(el(l));if(u)return n.state.loading|=4,n.instance=u,We(u),u;s=Tv(a),(l=yi.get(l))&&Xd(s,l),u=(t.ownerDocument||t).createElement("link"),We(u);var g=u;return g._p=new Promise(function(M,O){g.onload=M,g.onerror=O}),Nn(u,"link",s),n.state.loading|=4,zc(u,a.precedence,t),n.instance=u;case"script":return u=zr(a.src),(l=t.querySelector(nl(u)))?(n.instance=l,We(l),l):(s=a,(l=yi.get(u))&&(s=z({},a),Yd(s,l)),t=t.ownerDocument||t,l=t.createElement("script"),We(l),Nn(l,"link",s),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,zc(s,a.precedence,t));return n.instance}function zc(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=s.length?s[s.length-1]:null,u=l,g=0;g<s.length;g++){var M=s[g];if(M.dataset.precedence===n)u=M;else if(u!==l)break}u?u.parentNode.insertBefore(t,u.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function Xd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Yd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Pc=null;function Av(t,n,a){if(Pc===null){var s=new Map,l=Pc=new Map;l.set(a,s)}else l=Pc,s=l.get(a),s||(s=new Map,l.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),l=0;l<a.length;l++){var u=a[l];if(!(u[je]||u[Tt]||t==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var g=u.getAttribute(n)||"";g=t+g;var M=s.get(g);M?M.push(u):s.set(g,[u])}}return s}function qd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function oE(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Rv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Cv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function wv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Nv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=wv(n),t.suspenseyImages.push(n)),t=uE.bind(t),n.decode().then(t,t))}function lE(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var l=Or(s.href),u=n.querySelector(el(l));if(u){n=u._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=il.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=u,We(u);return}u=n.ownerDocument||n,s=Tv(s),(l=yi.get(l))&&Xd(s,l),u=u.createElement("link"),We(u);var g=u;g._p=new Promise(function(M,O){g.onload=M,g.onerror=O}),Nn(u,"link",s),a.instance=u}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=il.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Fc=0;function cE(t,n){return t.stylesheets&&t.count===0&&Bc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&Bc(t,t.stylesheets),t.unsuspend){var u=t.unsuspend;t.unsuspend=null,u()}},6e4+n);0<t.imgBytes&&Fc===0&&(Fc=62500*RS());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Bc(t,t.stylesheets),t.unsuspend)){var u=t.unsuspend;t.unsuspend=null,u()}},(t.imgBytes>Fc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(l)}}:null}function Dv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Bc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function il(){this.count--,Dv(this)}function uE(){this.imgCount--,Dv(this)}var Ic=null;function Bc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ic=new Map,n.forEach(fE,t),Ic=null,il.call(t))}function fE(t,n){if(!(n.state.loading&4)){var a=Ic.get(t);if(a)var s=a.get(null);else{a=new Map,Ic.set(t,a);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<l.length;u++){var g=l[u];(g.nodeName==="LINK"||g.getAttribute("media")!=="not all")&&(a.set(g.dataset.precedence,g),s=g)}s&&a.set(null,s)}l=n.instance,g=l.getAttribute("data-precedence"),u=a.get(g)||s,u===s&&a.set(null,l),a.set(g,l),this.count++,s=il.bind(this),l.addEventListener("load",s),l.addEventListener("error",s),u?u.parentNode.insertBefore(l,u.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var Pr={$$typeof:ct,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function dE(t,n,a,s,l,u,g,M,O){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_o(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_o(0),this.hiddenUpdates=_o(null),this.identifierPrefix=s,this.onUncaughtError=l,this.onCaughtError=u,this.onRecoverableError=g,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=O,this.transitionTypes=null,this.incompleteTransitions=new Map}function Uv(t,n,a,s,l,u,g,M,O,Z,st,pt){return t=new dE(t,n,a,g,O,Z,st,pt,M),n=1,u===!0&&(n|=24),u=qn(3,null,null,n),t.current=u,u.stateNode=t,n=lf(),n.refCount++,t.pooledCache=n,n.refCount++,u.memoizedState={element:s,isDehydrated:a,cache:n},df(u),t}function Lv(t){return t?(t=lr,t):lr}function Ov(t,n,a,s,l,u){l=Lv(l),s.context===null?s.context=l:s.pendingContext=l,s=Ba(n),s.payload={element:a},u=u===void 0?null:u,u!==null&&(s.callback=u),a=Ha(t,s,n),a!==null&&(Qn(a,t,n),Oo(a,t,n))}function zv(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function Wd(t,n){zv(t,n),(t=t.alternate)&&zv(t,n)}function Pv(t){if(t.tag===13||t.tag===31){var n=xs(t,67108864);n!==null&&Qn(n,t,67108864),Wd(t,67108864)}}function Fv(t){if(t.tag===13||t.tag===31){var n=oi();n=rt(n);var a=xs(t,n);a!==null&&Qn(a,t,n),Wd(t,n)}}var Fr=!0;function hE(t,n,a,s){var l=Rt.T;Rt.T=null;var u=Bt.p;try{Bt.p=2,Zd(t,n,a,s)}finally{Bt.p=u,Rt.T=l}}function pE(t,n,a,s){var l=Rt.T;Rt.T=null;var u=Bt.p;try{Bt.p=8,Zd(t,n,a,s)}finally{Bt.p=u,Rt.T=l}}function Zd(t,n,a,s){if(Fr){var l=Kd(s);if(l===null)Nd(t,n,s,Hc,a),Bv(t,s);else if(gE(l,t,n,a,s))s.stopPropagation();else if(Bv(t,s),n&4&&-1<mE.indexOf(t)){for(;l!==null;){var u=Ke(l);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var g=Pi(u.pendingLanes);if(g!==0){var M=u;for(M.pendingLanes|=2,M.entangledLanes|=2;g;){var O=1<<31-Ln(g);M.entanglements[1]|=O,g&=~O}qi(u),(Le&6)===0&&(bc=j()+500,Ko(0))}}break;case 31:case 13:M=xs(u,2),M!==null&&Qn(M,u,2),Cc(),Wd(u,2)}if(u=Kd(s),u===null&&Nd(t,n,s,Hc,a),u===l)break;l=u}l!==null&&s.stopPropagation()}else Nd(t,n,s,null,a)}}function Kd(t){return t=Ou(t),Qd(t)}var Hc=null;function Qd(t){if(Hc=null,t=Wt(t),t!==null){var n=f(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=d(n),t!==null)return t;t=null}else if(a===31){if(t=h(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Hc=t,null}function Iv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ot()){case ft:return 2;case xt:return 8;case zt:case Ft:return 32;case oe:return 268435456;default:return 32}default:return 32}}var Jd=!1,Ja=null,$a=null,ts=null,al=new Map,sl=new Map,es=[],mE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Bv(t,n){switch(t){case"focusin":case"focusout":Ja=null;break;case"dragenter":case"dragleave":$a=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":al.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":sl.delete(n.pointerId)}}function rl(t,n,a,s,l,u){return t===null||t.nativeEvent!==u?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:u,targetContainers:[l]},n!==null&&(n=Ke(n),n!==null&&Pv(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function gE(t,n,a,s,l){switch(n){case"focusin":return Ja=rl(Ja,t,n,a,s,l),!0;case"dragenter":return $a=rl($a,t,n,a,s,l),!0;case"mouseover":return ts=rl(ts,t,n,a,s,l),!0;case"pointerover":var u=l.pointerId;return al.set(u,rl(al.get(u)||null,t,n,a,s,l)),!0;case"gotpointercapture":return u=l.pointerId,sl.set(u,rl(sl.get(u)||null,t,n,a,s,l)),!0}return!1}function Hv(t){var n=Wt(t.target);if(n!==null){var a=f(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){t.blockedOn=n,Et(t.priority,function(){Fv(a)});return}}else if(n===31){if(n=h(a),n!==null){t.blockedOn=n,Et(t.priority,function(){Fv(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Gc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=Kd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Lu=s,a.target.dispatchEvent(s),Lu=null}else return n=Ke(a),n!==null&&Pv(n),t.blockedOn=a,!1;n.shift()}return!0}function Gv(t,n,a){Gc(t)&&a.delete(n)}function vE(){Jd=!1,Ja!==null&&Gc(Ja)&&(Ja=null),$a!==null&&Gc($a)&&($a=null),ts!==null&&Gc(ts)&&(ts=null),al.forEach(Gv),sl.forEach(Gv)}function Vc(t,n){t.blockedOn===n&&(t.blockedOn=null,Jd||(Jd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,vE)))}var kc=null;function Vv(t){kc!==t&&(kc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){kc===t&&(kc=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],l=t[n+2];if(typeof s!="function"){if(Qd(s||a)===null)continue;break}var u=Ke(a);u!==null&&(t.splice(n,3),n-=3,Lf(u,{pending:!0,data:l,method:a.method,action:s},s,l))}}))}function Ir(t){function n(O){return Vc(O,t)}Ja!==null&&Vc(Ja,t),$a!==null&&Vc($a,t),ts!==null&&Vc(ts,t),al.forEach(n),sl.forEach(n);for(var a=0;a<es.length;a++){var s=es[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<es.length&&(a=es[0],a.blockedOn===null);)Hv(a),a.blockedOn===null&&es.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var l=a[s],u=a[s+1],g=l[Dt]||null;if(typeof u=="function")g||Vv(a);else if(g){var M=null;if(u&&u.hasAttribute("formAction")){if(l=u,g=u[Dt]||null)M=g.formAction;else if(Qd(l)!==null)continue}else M=g.action;typeof M=="function"?a[s+1]=M:(a.splice(s,3),s-=3),Vv(a)}}}function kv(){function t(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(g){return l=g})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function $d(t){this._internalRoot=t}jc.prototype.render=$d.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=oi();Ov(a,s,t,n,null,null)},jc.prototype.unmount=$d.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;Ov(t.current,2,null,t,null,null),Cc(),n[$t]=null}};function jc(t){this._internalRoot=t}jc.prototype.unstable_scheduleHydration=function(t){if(t){var n=J();t={blockedOn:null,target:t,priority:n};for(var a=0;a<es.length&&n!==0&&n<es[a].priority;a++);es.splice(a,0,t),a===0&&Hv(t)}};var jv=e.version;if(jv!=="19.3.1")throw Error(r(527,jv,"19.3.1"));Bt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=v(n),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var _E={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Rt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xc.isDisabled&&Xc.supportsFiber)try{be=Xc.inject(_E),qe=Xc}catch{}}return cl.createRoot=function(t,n){if(!c(t))throw Error(r(299));var a=!1,s="",l=Lg,u=Og,g=zg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(g=n.onRecoverableError)),n=Uv(t,1,!1,null,null,a,s,null,l,u,g,kv),t[$t]=n.current,wd(t),new $d(n)},cl.hydrateRoot=function(t,n,a){if(!c(t))throw Error(r(299));var s=!1,l="",u=Lg,g=Og,M=zg,O=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(g=a.onCaughtError),a.onRecoverableError!==void 0&&(M=a.onRecoverableError),a.formState!==void 0&&(O=a.formState)),n=Uv(t,1,!0,n,a??null,s,l,O,u,g,M,kv),n.context=Lv(null),a=n.current,s=oi(),s=rt(s),l=Ba(s),l.callback=null,Ha(a,l,s),a=s,n.current.lanes=a,gs(n,a),qi(n),t[$t]=n.current,wd(t),new jc(n)},cl.version="19.3.1",cl}var t_;function NE(){if(t_)return nh.exports;t_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),nh.exports=wE(),nh.exports}var DE=NE();function UE(){const o=we.useRef(null);return we.useEffect(()=>{if(typeof window>"u"||!window.matchMedia("(pointer: fine)").matches)return;const e=o.current;if(!e)return;document.documentElement.classList.add("has-custom-cursor");let i=-100,r=-100,c=!1,f=!1,d=!1;const h=()=>{const E=d?.86:f?1.16:1,T=f?-2:7;e.style.opacity=c?"1":"0",e.style.transform=`translate3d(${i-10}px, ${r-8}px, 0) rotate(${T}deg) scale(${E})`},p=E=>{i=E.clientX,r=E.clientY,c=!0,h()},v=E=>{const T=E.target,R=!!(T!=null&&T.closest('a[href], button, [role="button"], input, select, textarea, [data-cursor="pointer"]'));R!==f&&(f=R,e.dataset.state=R?"pointer":"arrow",h())},_=()=>{d=!0,h()},m=()=>{d=!1,h()},x=()=>{c=!1,h()};return document.addEventListener("pointermove",p,{passive:!0}),document.addEventListener("pointerover",v,{passive:!0}),document.addEventListener("pointerdown",_,{passive:!0}),document.addEventListener("pointerup",m,{passive:!0}),document.addEventListener("pointerleave",x),()=>{document.documentElement.classList.remove("has-custom-cursor"),document.removeEventListener("pointermove",p),document.removeEventListener("pointerover",v),document.removeEventListener("pointerdown",_),document.removeEventListener("pointerup",m),document.removeEventListener("pointerleave",x)}},[]),b.jsx("div",{ref:o,"aria-hidden":"true",className:"custom-cursor opacity-0 transition-transform duration-150 ease-out",children:b.jsx("svg",{width:"36",height:"38",viewBox:"0 0 36 38",fill:"none",children:b.jsx("path",{d:"M5 4L14 31L18.5 21L29 17.5L5 4Z",fill:"#FFF6E8",stroke:"#231109",strokeWidth:"2.6",strokeLinejoin:"round"})})})}/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tx=(...o)=>o.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OE=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,r)=>r?r.toUpperCase():i.toLowerCase());/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e_=o=>{const e=OE(o);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var zE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PE=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FE=we.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:c="",children:f,iconNode:d,...h},p)=>we.createElement("svg",{ref:p,...zE,width:e,height:e,stroke:o,strokeWidth:r?Number(i)*24/Number(e):i,className:tx("lucide",c),...!f&&!PE(h)&&{"aria-hidden":"true"},...h},[...d.map(([v,_])=>we.createElement(v,_)),...Array.isArray(f)?f:[f]]));/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ei=(o,e)=>{const i=we.forwardRef(({className:r,...c},f)=>we.createElement(FE,{ref:f,iconNode:e,className:tx(`lucide-${LE(e_(o))}`,`lucide-${o}`,r),...c}));return i.displayName=e_(o),i};/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IE=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],BE=Ei("arrow-left",IE);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],GE=Ei("arrow-right",HE);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VE=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],ex=Ei("arrow-up-right",VE);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],jE=Ei("check",kE);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6l4 2",key:"mmk7yg"}]],YE=Ei("clock",XE);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qE=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],WE=Ei("map-pin",qE);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZE=[["path",{d:"M5 12h14",key:"1ays0h"}]],KE=Ei("minus",ZE);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QE=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],JE=Ei("plus",QE);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $E=[["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}],["path",{d:"M3.103 6.034h17.794",key:"awc11p"}],["path",{d:"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",key:"o988cm"}]],Ih=Ei("shopping-bag",$E);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tM=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],eM=Ei("volume-2",tM);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],iM=Ei("volume-x",nM);/**
 * @license lucide-react v0.577.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aM=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Rp=Ei("x",aM);class sM{constructor(){ol(this,"ctx",null);ol(this,"enabled",!1);ol(this,"ambientGain",null);ol(this,"ambientTimer",null)}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}isEnabled(){return this.enabled}toggle(){return this.enabled=!this.enabled,this.ensureContext()?(this.enabled?(this.startAmbient(),this.playClink(660)):this.stopAmbient(),this.enabled):this.enabled}startAmbient(){const e=this.ctx;if(!e)return;const i=e.sampleRate*2,r=e.createBuffer(1,i,e.sampleRate),c=r.getChannelData(0);let f=0;for(let m=0;m<i;m++){const x=Math.random()*2-1;f=(f+.03*x)/1.03,c[m]=f*.55}const d=e.createBufferSource();d.buffer=r,d.loop=!0;const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=460,h.Q.value=.7;const p=e.createGain();p.gain.setValueAtTime(.001,e.currentTime),p.gain.exponentialRampToValueAtTime(.055,e.currentTime+.6),d.connect(h),h.connect(p),p.connect(e.destination),d.start(),this.ambientGain=p;const v=[329.63,392,493.88,587.33];let _=0;this.ambientTimer=window.setInterval(()=>{!this.enabled||!this.ctx||(this.playWarmNote(v[_%v.length]),_++)},3200)}stopAmbient(){if(this.ambientTimer!==null&&(clearInterval(this.ambientTimer),this.ambientTimer=null),this.ambientGain&&this.ctx)try{this.ambientGain.gain.exponentialRampToValueAtTime(1e-4,this.ctx.currentTime+.2)}catch{}this.ambientGain=null}playWarmNote(e){const i=this.ctx;if(!i)return;const r=i.createOscillator(),c=i.createGain();r.type="triangle",r.frequency.setValueAtTime(e,i.currentTime),c.gain.setValueAtTime(1e-4,i.currentTime),c.gain.exponentialRampToValueAtTime(.018,i.currentTime+.15),c.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+1.8),r.connect(c),c.connect(i.destination),r.start(),r.stop(i.currentTime+1.85)}playPaperPeel(){if(!this.enabled)return;const e=this.ensureContext();if(!e)return;const i=Math.floor(e.sampleRate*.11),r=e.createBuffer(1,i,e.sampleRate),c=r.getChannelData(0);for(let p=0;p<i;p++)c[p]=(Math.random()*2-1)*Math.sin(p/i*Math.PI);const f=e.createBufferSource();f.buffer=r;const d=e.createBiquadFilter();d.type="highpass",d.frequency.value=1800;const h=e.createGain();h.gain.value=.08,f.connect(d),d.connect(h),h.connect(e.destination),f.start()}playClink(e=780){if(!this.enabled)return;const i=this.ensureContext();if(!i)return;const r=i.createOscillator(),c=i.createGain();r.type="sine",r.frequency.setValueAtTime(e,i.currentTime),r.frequency.exponentialRampToValueAtTime(e*1.12,i.currentTime+.05),c.gain.setValueAtTime(.001,i.currentTime),c.gain.exponentialRampToValueAtTime(.075,i.currentTime+.01),c.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+.22),r.connect(c),c.connect(i.destination),r.start(),r.stop(i.currentTime+.24)}}const In=new sM,rM=[{label:"ABOUT",href:"#story",thumb:"/images/cafe-gouache-card.jpg"},{label:"OUR MENU",href:"#menu-slider",thumb:"/images/cafe-matcha.jpg"},{label:"RITUALS",href:"#giant-rituals",thumb:"/images/cafe-pastry.jpg"},{label:"VISIT BAR",href:"#visit",thumb:"/images/cafe-cortado.jpg",action:"visit"}];function oM({bagCount:o,onOpenBag:e,onOpenVisit:i}){const[r,c]=we.useState(!1),[f,d]=we.useState(0),h=()=>{In.playPaperPeel(),c(v=>!v)},p=v=>{In.playClink(740),c(!1),v.action==="visit"&&i()};return b.jsxs("div",{className:"fixed right-4 top-0 z-50 flex flex-col items-end sm:right-7",children:[b.jsx("nav",{"aria-label":"Main Navigation","data-open":r?"true":"false",className:`relative overflow-hidden bg-[#FFF8EE] text-[#231109] shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${r?"w-[272px] sm:w-[320px] max-h-[420px] border-x-2 border-b-2 border-[#231109]/15":"w-[116px] max-h-0 border-0"}`,style:{borderBottomLeftRadius:r?"10px":"0px",borderBottomRightRadius:r?"10px":"0px"},children:b.jsxs("div",{className:"px-5 pt-4 pb-6",children:[b.jsxs("div",{className:"mb-2 flex items-center justify-between text-[11px] font-bold tracking-widest text-[#231109]/55",children:[b.jsx("span",{children:"DAILY POUR™ ROASTERY"}),b.jsx("span",{children:"EST. 06:30"})]}),b.jsx("ul",{className:"divide-y divide-dotted divide-[#231109]/35",children:rM.map((v,_)=>b.jsx("li",{children:b.jsxs("a",{href:v.href,onMouseEnter:()=>d(_),onClick:m=>{v.action==="visit"&&m.preventDefault(),p(v)},className:"group flex items-center justify-between py-3 text-[#231109] transition-colors hover:text-[#FF7A3D]",children:[b.jsxs("div",{className:"flex items-center gap-3",children:[b.jsx("span",{className:`h-9 w-9 overflow-hidden rounded-lg border border-[#231109]/15 transition-all duration-300 ${f===_?"scale-100 opacity-100 rotate-[-4deg]":"scale-75 opacity-60 rotate-3"}`,children:b.jsx("img",{src:v.thumb,alt:"",className:"h-full w-full object-cover"})}),b.jsx("span",{className:"font-heading text-[26px] font-extrabold tracking-tight leading-none",children:v.label})]}),b.jsx("span",{className:"grid h-6 w-6 place-items-center rounded-full bg-[#7AC73E] text-[#1E4205] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#FF7A3D] group-hover:text-white",children:b.jsx(ex,{className:"h-3.5 w-3.5 stroke-[2.6]"})})]})},v.label))}),b.jsxs("button",{type:"button",onClick:()=>{c(!1),e()},className:"mt-3 flex w-full items-center justify-between rounded-lg bg-[#231109] px-3.5 py-2.5 text-xs font-bold tracking-wide text-[#FFF6E8] transition hover:bg-[#3A1D10]",children:[b.jsxs("span",{className:"flex items-center gap-2",children:[b.jsx(Ih,{className:"h-3.5 w-3.5 text-[#FF7A3D]"}),"PICKUP TRAY"]}),b.jsx("span",{className:"rounded-full bg-[#FF7A3D] px-2 py-0.5 text-[11px] font-extrabold text-[#231109]",children:o})]})]})}),b.jsxs("div",{className:"flex items-start gap-2",children:[o>0&&!r&&b.jsxs("button",{type:"button",onClick:()=>{In.playClink(820),e()},className:"mt-2.5 flex items-center gap-1.5 rounded-full border-2 border-[#231109] bg-[#FFF8EE] px-3 py-1.5 text-xs font-extrabold tracking-tight text-[#231109] shadow-md transition hover:scale-105",children:[b.jsx(Ih,{className:"h-3.5 w-3.5 text-[#FF7A3D]"}),b.jsxs("span",{children:["TRAY (",o,")"]})]}),b.jsxs("button",{type:"button",onClick:h,"aria-expanded":r,className:"menu-tab pull-tab-notch relative flex h-[58px] w-[112px] flex-col items-center justify-start bg-[#FFF8EE] px-3 pt-2.5 text-[#231109] shadow-lg transition-transform duration-300 hover:translate-y-1",children:[b.jsx("span",{className:"dotted-h mb-1.5 w-full text-[#231109]"}),b.jsx("span",{className:"font-heading text-[17px] font-extrabold tracking-wide leading-none",children:r?"CLOSE ME":"PULL ME"})]})]})]})}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cp="174",lM=0,n_=1,cM=2,nx=1,uM=2,Ta=3,ds=0,ti=1,Zi=2,us=0,to=1,i_=2,a_=3,s_=4,fM=5,Ys=100,dM=101,hM=102,pM=103,mM=104,gM=200,vM=201,_M=202,xM=203,Bh=204,Hh=205,yM=206,SM=207,EM=208,MM=209,TM=210,bM=211,AM=212,RM=213,CM=214,Gh=0,Vh=1,kh=2,ao=3,jh=4,Xh=5,Yh=6,qh=7,ix=0,wM=1,NM=2,fs=0,DM=1,UM=2,LM=3,wp=4,OM=5,zM=6,PM=7,ax=300,so=301,ro=302,Wh=303,Zh=304,Mu=306,Kh=1e3,Ws=1001,Qh=1002,zi=1003,FM=1004,Yc=1005,Ki=1006,rh=1007,Zs=1008,Ca=1009,sx=1010,rx=1011,vl=1012,Np=1013,Qs=1014,ba=1015,_l=1016,Dp=1017,Up=1018,oo=1020,ox=35902,lx=1021,cx=1022,Oi=1023,ux=1024,fx=1025,eo=1026,lo=1027,dx=1028,Lp=1029,hx=1030,Op=1031,zp=1033,hu=33776,pu=33777,mu=33778,gu=33779,Jh=35840,$h=35841,tp=35842,ep=35843,np=36196,ip=37492,ap=37496,sp=37808,rp=37809,op=37810,lp=37811,cp=37812,up=37813,fp=37814,dp=37815,hp=37816,pp=37817,mp=37818,gp=37819,vp=37820,_p=37821,vu=36492,xp=36494,yp=36495,px=36283,Sp=36284,Ep=36285,Mp=36286,IM=3200,BM=3201,mx=0,HM=1,cs="",$n="srgb",co="srgb-linear",xu="linear",He="srgb",Br=7680,r_=519,GM=512,VM=513,kM=514,gx=515,jM=516,XM=517,YM=518,qM=519,o_=35044,l_="300 es",Aa=2e3,yu=2001;class ho{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const c=r[e];if(c!==void 0){const f=c.indexOf(i);f!==-1&&c.splice(f,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const c=r.slice(0);for(let f=0,d=c.length;f<d;f++)c[f].call(this,e);e.target=null}}}const Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oh=Math.PI/180,Tp=180/Math.PI;function xl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Pn[o&255]+Pn[o>>8&255]+Pn[o>>16&255]+Pn[o>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[i&63|128]+Pn[i>>8&255]+"-"+Pn[i>>16&255]+Pn[i>>24&255]+Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]).toLowerCase()}function Te(o,e,i){return Math.max(e,Math.min(i,o))}function WM(o,e){return(o%e+e)%e}function lh(o,e,i){return(1-i)*o+i*e}function ul(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Jn(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Ue{constructor(e=0,i=0){Ue.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6],this.y=c[1]*i+c[4]*r+c[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),c=Math.sin(i),f=this.x-e.x,d=this.y-e.y;return this.x=f*r-d*c+e.x,this.y=f*c+d*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class fe{constructor(e,i,r,c,f,d,h,p,v){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,d,h,p,v)}set(e,i,r,c,f,d,h,p,v){const _=this.elements;return _[0]=e,_[1]=c,_[2]=h,_[3]=i,_[4]=f,_[5]=p,_[6]=r,_[7]=d,_[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,d=r[0],h=r[3],p=r[6],v=r[1],_=r[4],m=r[7],x=r[2],E=r[5],T=r[8],R=c[0],S=c[3],y=c[6],F=c[1],P=c[4],U=c[7],X=c[2],B=c[5],z=c[8];return f[0]=d*R+h*F+p*X,f[3]=d*S+h*P+p*B,f[6]=d*y+h*U+p*z,f[1]=v*R+_*F+m*X,f[4]=v*S+_*P+m*B,f[7]=v*y+_*U+m*z,f[2]=x*R+E*F+T*X,f[5]=x*S+E*P+T*B,f[8]=x*y+E*U+T*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],d=e[4],h=e[5],p=e[6],v=e[7],_=e[8];return i*d*_-i*h*v-r*f*_+r*h*p+c*f*v-c*d*p}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],d=e[4],h=e[5],p=e[6],v=e[7],_=e[8],m=_*d-h*v,x=h*p-_*f,E=v*f-d*p,T=i*m+r*x+c*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=m*R,e[1]=(c*v-_*r)*R,e[2]=(h*r-c*d)*R,e[3]=x*R,e[4]=(_*i-c*p)*R,e[5]=(c*f-h*i)*R,e[6]=E*R,e[7]=(r*p-v*i)*R,e[8]=(d*i-r*f)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,c,f,d,h){const p=Math.cos(f),v=Math.sin(f);return this.set(r*p,r*v,-r*(p*d+v*h)+d+e,-c*v,c*p,-c*(-v*d+p*h)+h+i,0,0,1),this}scale(e,i){return this.premultiply(ch.makeScale(e,i)),this}rotate(e){return this.premultiply(ch.makeRotation(-e)),this}translate(e,i){return this.premultiply(ch.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<9;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ch=new fe;function vx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Su(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ZM(){const o=Su("canvas");return o.style.display="block",o}const c_={};function ks(o){o in c_||(c_[o]=!0,console.warn(o))}function KM(o,e,i){return new Promise(function(r,c){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:c();break;case o.TIMEOUT_EXPIRED:setTimeout(f,i);break;default:r()}}setTimeout(f,i)})}function QM(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function JM(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const u_=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),f_=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $M(){const o={enabled:!0,workingColorSpace:co,spaces:{},convert:function(c,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===He&&(c.r=Ra(c.r),c.g=Ra(c.g),c.b=Ra(c.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(c.applyMatrix3(this.spaces[f].toXYZ),c.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===He&&(c.r=no(c.r),c.g=no(c.g),c.b=no(c.b))),c},fromWorkingColorSpace:function(c,f){return this.convert(c,this.workingColorSpace,f)},toWorkingColorSpace:function(c,f){return this.convert(c,f,this.workingColorSpace)},getPrimaries:function(c){return this.spaces[c].primaries},getTransfer:function(c){return c===cs?xu:this.spaces[c].transfer},getLuminanceCoefficients:function(c,f=this.workingColorSpace){return c.fromArray(this.spaces[f].luminanceCoefficients)},define:function(c){Object.assign(this.spaces,c)},_getMatrix:function(c,f,d){return c.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(c){return this.spaces[c].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(c=this.workingColorSpace){return this.spaces[c].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[co]:{primaries:e,whitePoint:r,transfer:xu,toXYZ:u_,fromXYZ:f_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:e,whitePoint:r,transfer:He,toXYZ:u_,fromXYZ:f_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),o}const De=$M();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function no(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Hr;class t1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hr===void 0&&(Hr=Su("canvas")),Hr.width=e.width,Hr.height=e.height;const r=Hr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hr}return i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Su("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const c=r.getImageData(0,0,e.width,e.height),f=c.data;for(let d=0;d<f.length;d++)f[d]=Ra(f[d]/255)*255;return r.putImageData(c,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Ra(i[r]/255)*255):i[r]=Ra(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let e1=0;class Pp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=xl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},c=this.data;if(c!==null){let f;if(Array.isArray(c)){f=[];for(let d=0,h=c.length;d<h;d++)c[d].isDataTexture?f.push(uh(c[d].image)):f.push(uh(c[d]))}else f=uh(c);r.url=f}return i||(e.images[this.uuid]=r),r}}function uh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?t1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let n1=0;class Yn extends ho{constructor(e=Yn.DEFAULT_IMAGE,i=Yn.DEFAULT_MAPPING,r=Ws,c=Ws,f=Ki,d=Zs,h=Oi,p=Ca,v=Yn.DEFAULT_ANISOTROPY,_=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=xl(),this.name="",this.source=new Pp(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=c,this.magFilter=f,this.minFilter=d,this.anisotropy=v,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ax)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Kh:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case Qh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Kh:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case Qh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=ax;Yn.DEFAULT_ANISOTROPY=1;class en{constructor(e=0,i=0,r=0,c=1){en.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=c}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,c){return this.x=e,this.y=i,this.z=r,this.w=c,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=this.w,d=e.elements;return this.x=d[0]*i+d[4]*r+d[8]*c+d[12]*f,this.y=d[1]*i+d[5]*r+d[9]*c+d[13]*f,this.z=d[2]*i+d[6]*r+d[10]*c+d[14]*f,this.w=d[3]*i+d[7]*r+d[11]*c+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,c,f;const p=e.elements,v=p[0],_=p[4],m=p[8],x=p[1],E=p[5],T=p[9],R=p[2],S=p[6],y=p[10];if(Math.abs(_-x)<.01&&Math.abs(m-R)<.01&&Math.abs(T-S)<.01){if(Math.abs(_+x)<.1&&Math.abs(m+R)<.1&&Math.abs(T+S)<.1&&Math.abs(v+E+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const P=(v+1)/2,U=(E+1)/2,X=(y+1)/2,B=(_+x)/4,z=(m+R)/4,G=(T+S)/4;return P>U&&P>X?P<.01?(r=0,c=.707106781,f=.707106781):(r=Math.sqrt(P),c=B/r,f=z/r):U>X?U<.01?(r=.707106781,c=0,f=.707106781):(c=Math.sqrt(U),r=B/c,f=G/c):X<.01?(r=.707106781,c=.707106781,f=0):(f=Math.sqrt(X),r=z/f,c=G/f),this.set(r,c,f,i),this}let F=Math.sqrt((S-T)*(S-T)+(m-R)*(m-R)+(x-_)*(x-_));return Math.abs(F)<.001&&(F=1),this.x=(S-T)/F,this.y=(m-R)/F,this.z=(x-_)/F,this.w=Math.acos((v+E+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this.w=Te(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this.w=Te(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i1 extends ho{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new en(0,0,e,i),this.scissorTest=!1,this.viewport=new en(0,0,e,i);const c={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const f=new Yn(c,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);f.flipY=!1,f.generateMipmaps=r.generateMipmaps,f.internalFormat=r.internalFormat,this.textures=[];const d=r.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let c=0,f=this.textures.length;c<f;c++)this.textures[c].image.width=e,this.textures[c].image.height=i,this.textures[c].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const c=Object.assign({},e.textures[i].image);this.textures[i].source=new Pp(c)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Js extends i1{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class _x extends Yn{constructor(e=null,i=1,r=1,c=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class a1 extends Yn{constructor(e=null,i=1,r=1,c=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:c},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yl{constructor(e=0,i=0,r=0,c=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=c}static slerpFlat(e,i,r,c,f,d,h){let p=r[c+0],v=r[c+1],_=r[c+2],m=r[c+3];const x=f[d+0],E=f[d+1],T=f[d+2],R=f[d+3];if(h===0){e[i+0]=p,e[i+1]=v,e[i+2]=_,e[i+3]=m;return}if(h===1){e[i+0]=x,e[i+1]=E,e[i+2]=T,e[i+3]=R;return}if(m!==R||p!==x||v!==E||_!==T){let S=1-h;const y=p*x+v*E+_*T+m*R,F=y>=0?1:-1,P=1-y*y;if(P>Number.EPSILON){const X=Math.sqrt(P),B=Math.atan2(X,y*F);S=Math.sin(S*B)/X,h=Math.sin(h*B)/X}const U=h*F;if(p=p*S+x*U,v=v*S+E*U,_=_*S+T*U,m=m*S+R*U,S===1-h){const X=1/Math.sqrt(p*p+v*v+_*_+m*m);p*=X,v*=X,_*=X,m*=X}}e[i]=p,e[i+1]=v,e[i+2]=_,e[i+3]=m}static multiplyQuaternionsFlat(e,i,r,c,f,d){const h=r[c],p=r[c+1],v=r[c+2],_=r[c+3],m=f[d],x=f[d+1],E=f[d+2],T=f[d+3];return e[i]=h*T+_*m+p*E-v*x,e[i+1]=p*T+_*x+v*m-h*E,e[i+2]=v*T+_*E+h*x-p*m,e[i+3]=_*T-h*m-p*x-v*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,c){return this._x=e,this._y=i,this._z=r,this._w=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,c=e._y,f=e._z,d=e._order,h=Math.cos,p=Math.sin,v=h(r/2),_=h(c/2),m=h(f/2),x=p(r/2),E=p(c/2),T=p(f/2);switch(d){case"XYZ":this._x=x*_*m+v*E*T,this._y=v*E*m-x*_*T,this._z=v*_*T+x*E*m,this._w=v*_*m-x*E*T;break;case"YXZ":this._x=x*_*m+v*E*T,this._y=v*E*m-x*_*T,this._z=v*_*T-x*E*m,this._w=v*_*m+x*E*T;break;case"ZXY":this._x=x*_*m-v*E*T,this._y=v*E*m+x*_*T,this._z=v*_*T+x*E*m,this._w=v*_*m-x*E*T;break;case"ZYX":this._x=x*_*m-v*E*T,this._y=v*E*m+x*_*T,this._z=v*_*T-x*E*m,this._w=v*_*m+x*E*T;break;case"YZX":this._x=x*_*m+v*E*T,this._y=v*E*m+x*_*T,this._z=v*_*T-x*E*m,this._w=v*_*m-x*E*T;break;case"XZY":this._x=x*_*m-v*E*T,this._y=v*E*m-x*_*T,this._z=v*_*T+x*E*m,this._w=v*_*m+x*E*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,c=Math.sin(r);return this._x=e.x*c,this._y=e.y*c,this._z=e.z*c,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],c=i[4],f=i[8],d=i[1],h=i[5],p=i[9],v=i[2],_=i[6],m=i[10],x=r+h+m;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(_-p)*E,this._y=(f-v)*E,this._z=(d-c)*E}else if(r>h&&r>m){const E=2*Math.sqrt(1+r-h-m);this._w=(_-p)/E,this._x=.25*E,this._y=(c+d)/E,this._z=(f+v)/E}else if(h>m){const E=2*Math.sqrt(1+h-r-m);this._w=(f-v)/E,this._x=(c+d)/E,this._y=.25*E,this._z=(p+_)/E}else{const E=2*Math.sqrt(1+m-r-h);this._w=(d-c)/E,this._x=(f+v)/E,this._y=(p+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const c=Math.min(1,i/r);return this.slerp(e,c),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,c=e._y,f=e._z,d=e._w,h=i._x,p=i._y,v=i._z,_=i._w;return this._x=r*_+d*h+c*v-f*p,this._y=c*_+d*p+f*h-r*v,this._z=f*_+d*v+r*p-c*h,this._w=d*_-r*h-c*p-f*v,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,c=this._y,f=this._z,d=this._w;let h=d*e._w+r*e._x+c*e._y+f*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=d,this._x=r,this._y=c,this._z=f,this;const p=1-h*h;if(p<=Number.EPSILON){const E=1-i;return this._w=E*d+i*this._w,this._x=E*r+i*this._x,this._y=E*c+i*this._y,this._z=E*f+i*this._z,this.normalize(),this}const v=Math.sqrt(p),_=Math.atan2(v,h),m=Math.sin((1-i)*_)/v,x=Math.sin(i*_)/v;return this._w=d*m+this._w*x,this._x=r*m+this._x*x,this._y=c*m+this._y*x,this._z=f*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),c=Math.sqrt(1-r),f=Math.sqrt(r);return this.set(c*Math.sin(e),c*Math.cos(e),f*Math.sin(i),f*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ot{constructor(e=0,i=0,r=0){ot.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(d_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(d_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[3]*r+f[6]*c,this.y=f[1]*i+f[4]*r+f[7]*c,this.z=f[2]*i+f[5]*r+f[8]*c,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,c=this.z,f=e.elements,d=1/(f[3]*i+f[7]*r+f[11]*c+f[15]);return this.x=(f[0]*i+f[4]*r+f[8]*c+f[12])*d,this.y=(f[1]*i+f[5]*r+f[9]*c+f[13])*d,this.z=(f[2]*i+f[6]*r+f[10]*c+f[14])*d,this}applyQuaternion(e){const i=this.x,r=this.y,c=this.z,f=e.x,d=e.y,h=e.z,p=e.w,v=2*(d*c-h*r),_=2*(h*i-f*c),m=2*(f*r-d*i);return this.x=i+p*v+d*m-h*_,this.y=r+p*_+h*v-f*m,this.z=c+p*m+f*_-d*v,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,c=this.z,f=e.elements;return this.x=f[0]*i+f[4]*r+f[8]*c,this.y=f[1]*i+f[5]*r+f[9]*c,this.z=f[2]*i+f[6]*r+f[10]*c,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,c=e.y,f=e.z,d=i.x,h=i.y,p=i.z;return this.x=c*p-f*h,this.y=f*d-r*p,this.z=r*h-c*d,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return fh.copy(this).projectOnVector(e),this.sub(fh)}reflect(e){return this.sub(fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,c=this.z-e.z;return i*i+r*r+c*c}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const c=Math.sin(i)*e;return this.x=c*Math.sin(r),this.y=Math.cos(i)*e,this.z=c*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),c=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=c,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fh=new ot,d_=new yl;class Sl{constructor(e=new ot(1/0,1/0,1/0),i=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(wi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(wi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=wi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const f=r.getAttribute("position");if(i===!0&&f!==void 0&&e.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,wi):wi.fromBufferAttribute(f,d),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),qc.copy(r.boundingBox)),qc.applyMatrix4(e.matrixWorld),this.union(qc)}const c=e.children;for(let f=0,d=c.length;f<d;f++)this.expandByObject(c[f],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fl),Wc.subVectors(this.max,fl),Gr.subVectors(e.a,fl),Vr.subVectors(e.b,fl),kr.subVectors(e.c,fl),is.subVectors(Vr,Gr),as.subVectors(kr,Vr),Fs.subVectors(Gr,kr);let i=[0,-is.z,is.y,0,-as.z,as.y,0,-Fs.z,Fs.y,is.z,0,-is.x,as.z,0,-as.x,Fs.z,0,-Fs.x,-is.y,is.x,0,-as.y,as.x,0,-Fs.y,Fs.x,0];return!dh(i,Gr,Vr,kr,Wc)||(i=[1,0,0,0,1,0,0,0,1],!dh(i,Gr,Vr,kr,Wc))?!1:(Zc.crossVectors(is,as),i=[Zc.x,Zc.y,Zc.z],dh(i,Gr,Vr,kr,Wc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xa=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],wi=new ot,qc=new Sl,Gr=new ot,Vr=new ot,kr=new ot,is=new ot,as=new ot,Fs=new ot,fl=new ot,Wc=new ot,Zc=new ot,Is=new ot;function dh(o,e,i,r,c){for(let f=0,d=o.length-3;f<=d;f+=3){Is.fromArray(o,f);const h=c.x*Math.abs(Is.x)+c.y*Math.abs(Is.y)+c.z*Math.abs(Is.z),p=e.dot(Is),v=i.dot(Is),_=r.dot(Is);if(Math.max(-Math.max(p,v,_),Math.min(p,v,_))>h)return!1}return!0}const s1=new Sl,dl=new ot,hh=new ot;class Fp{constructor(e=new ot,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):s1.setFromPoints(e).getCenter(r);let c=0;for(let f=0,d=e.length;f<d;f++)c=Math.max(c,r.distanceToSquared(e[f]));return this.radius=Math.sqrt(c),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dl.subVectors(e,this.center);const i=dl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),c=(r-this.radius)*.5;this.center.addScaledVector(dl,c/r),this.radius+=c}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dl.copy(e.center).add(hh)),this.expandByPoint(dl.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ya=new ot,ph=new ot,Kc=new ot,ss=new ot,mh=new ot,Qc=new ot,gh=new ot;class r1{constructor(e=new ot,i=new ot(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ya)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=ya.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(ya.copy(this.origin).addScaledVector(this.direction,i),ya.distanceToSquared(e))}distanceSqToSegment(e,i,r,c){ph.copy(e).add(i).multiplyScalar(.5),Kc.copy(i).sub(e).normalize(),ss.copy(this.origin).sub(ph);const f=e.distanceTo(i)*.5,d=-this.direction.dot(Kc),h=ss.dot(this.direction),p=-ss.dot(Kc),v=ss.lengthSq(),_=Math.abs(1-d*d);let m,x,E,T;if(_>0)if(m=d*p-h,x=d*h-p,T=f*_,m>=0)if(x>=-T)if(x<=T){const R=1/_;m*=R,x*=R,E=m*(m+d*x+2*h)+x*(d*m+x+2*p)+v}else x=f,m=Math.max(0,-(d*x+h)),E=-m*m+x*(x+2*p)+v;else x=-f,m=Math.max(0,-(d*x+h)),E=-m*m+x*(x+2*p)+v;else x<=-T?(m=Math.max(0,-(-d*f+h)),x=m>0?-f:Math.min(Math.max(-f,-p),f),E=-m*m+x*(x+2*p)+v):x<=T?(m=0,x=Math.min(Math.max(-f,-p),f),E=x*(x+2*p)+v):(m=Math.max(0,-(d*f+h)),x=m>0?f:Math.min(Math.max(-f,-p),f),E=-m*m+x*(x+2*p)+v);else x=d>0?-f:f,m=Math.max(0,-(d*x+h)),E=-m*m+x*(x+2*p)+v;return r&&r.copy(this.origin).addScaledVector(this.direction,m),c&&c.copy(ph).addScaledVector(Kc,x),E}intersectSphere(e,i){ya.subVectors(e.center,this.origin);const r=ya.dot(this.direction),c=ya.dot(ya)-r*r,f=e.radius*e.radius;if(c>f)return null;const d=Math.sqrt(f-c),h=r-d,p=r+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,c,f,d,h,p;const v=1/this.direction.x,_=1/this.direction.y,m=1/this.direction.z,x=this.origin;return v>=0?(r=(e.min.x-x.x)*v,c=(e.max.x-x.x)*v):(r=(e.max.x-x.x)*v,c=(e.min.x-x.x)*v),_>=0?(f=(e.min.y-x.y)*_,d=(e.max.y-x.y)*_):(f=(e.max.y-x.y)*_,d=(e.min.y-x.y)*_),r>d||f>c||((f>r||isNaN(r))&&(r=f),(d<c||isNaN(c))&&(c=d),m>=0?(h=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(h=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),r>p||h>c)||((h>r||r!==r)&&(r=h),(p<c||c!==c)&&(c=p),c<0)?null:this.at(r>=0?r:c,i)}intersectsBox(e){return this.intersectBox(e,ya)!==null}intersectTriangle(e,i,r,c,f){mh.subVectors(i,e),Qc.subVectors(r,e),gh.crossVectors(mh,Qc);let d=this.direction.dot(gh),h;if(d>0){if(c)return null;h=1}else if(d<0)h=-1,d=-d;else return null;ss.subVectors(this.origin,e);const p=h*this.direction.dot(Qc.crossVectors(ss,Qc));if(p<0)return null;const v=h*this.direction.dot(mh.cross(ss));if(v<0||p+v>d)return null;const _=-h*ss.dot(gh);return _<0?null:this.at(_/d,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,i,r,c,f,d,h,p,v,_,m,x,E,T,R,S){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,c,f,d,h,p,v,_,m,x,E,T,R,S)}set(e,i,r,c,f,d,h,p,v,_,m,x,E,T,R,S){const y=this.elements;return y[0]=e,y[4]=i,y[8]=r,y[12]=c,y[1]=f,y[5]=d,y[9]=h,y[13]=p,y[2]=v,y[6]=_,y[10]=m,y[14]=x,y[3]=E,y[7]=T,y[11]=R,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,c=1/jr.setFromMatrixColumn(e,0).length(),f=1/jr.setFromMatrixColumn(e,1).length(),d=1/jr.setFromMatrixColumn(e,2).length();return i[0]=r[0]*c,i[1]=r[1]*c,i[2]=r[2]*c,i[3]=0,i[4]=r[4]*f,i[5]=r[5]*f,i[6]=r[6]*f,i[7]=0,i[8]=r[8]*d,i[9]=r[9]*d,i[10]=r[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,c=e.y,f=e.z,d=Math.cos(r),h=Math.sin(r),p=Math.cos(c),v=Math.sin(c),_=Math.cos(f),m=Math.sin(f);if(e.order==="XYZ"){const x=d*_,E=d*m,T=h*_,R=h*m;i[0]=p*_,i[4]=-p*m,i[8]=v,i[1]=E+T*v,i[5]=x-R*v,i[9]=-h*p,i[2]=R-x*v,i[6]=T+E*v,i[10]=d*p}else if(e.order==="YXZ"){const x=p*_,E=p*m,T=v*_,R=v*m;i[0]=x+R*h,i[4]=T*h-E,i[8]=d*v,i[1]=d*m,i[5]=d*_,i[9]=-h,i[2]=E*h-T,i[6]=R+x*h,i[10]=d*p}else if(e.order==="ZXY"){const x=p*_,E=p*m,T=v*_,R=v*m;i[0]=x-R*h,i[4]=-d*m,i[8]=T+E*h,i[1]=E+T*h,i[5]=d*_,i[9]=R-x*h,i[2]=-d*v,i[6]=h,i[10]=d*p}else if(e.order==="ZYX"){const x=d*_,E=d*m,T=h*_,R=h*m;i[0]=p*_,i[4]=T*v-E,i[8]=x*v+R,i[1]=p*m,i[5]=R*v+x,i[9]=E*v-T,i[2]=-v,i[6]=h*p,i[10]=d*p}else if(e.order==="YZX"){const x=d*p,E=d*v,T=h*p,R=h*v;i[0]=p*_,i[4]=R-x*m,i[8]=T*m+E,i[1]=m,i[5]=d*_,i[9]=-h*_,i[2]=-v*_,i[6]=E*m+T,i[10]=x-R*m}else if(e.order==="XZY"){const x=d*p,E=d*v,T=h*p,R=h*v;i[0]=p*_,i[4]=-m,i[8]=v*_,i[1]=x*m+R,i[5]=d*_,i[9]=E*m-T,i[2]=T*m-E,i[6]=h*_,i[10]=R*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o1,e,l1)}lookAt(e,i,r){const c=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),rs.crossVectors(r,ci),rs.lengthSq()===0&&(Math.abs(r.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),rs.crossVectors(r,ci)),rs.normalize(),Jc.crossVectors(ci,rs),c[0]=rs.x,c[4]=Jc.x,c[8]=ci.x,c[1]=rs.y,c[5]=Jc.y,c[9]=ci.y,c[2]=rs.z,c[6]=Jc.z,c[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,c=i.elements,f=this.elements,d=r[0],h=r[4],p=r[8],v=r[12],_=r[1],m=r[5],x=r[9],E=r[13],T=r[2],R=r[6],S=r[10],y=r[14],F=r[3],P=r[7],U=r[11],X=r[15],B=c[0],z=c[4],G=c[8],D=c[12],w=c[1],I=c[5],$=c[9],nt=c[13],ut=c[2],ct=c[6],k=c[10],it=c[14],W=c[3],_t=c[7],yt=c[11],It=c[15];return f[0]=d*B+h*w+p*ut+v*W,f[4]=d*z+h*I+p*ct+v*_t,f[8]=d*G+h*$+p*k+v*yt,f[12]=d*D+h*nt+p*it+v*It,f[1]=_*B+m*w+x*ut+E*W,f[5]=_*z+m*I+x*ct+E*_t,f[9]=_*G+m*$+x*k+E*yt,f[13]=_*D+m*nt+x*it+E*It,f[2]=T*B+R*w+S*ut+y*W,f[6]=T*z+R*I+S*ct+y*_t,f[10]=T*G+R*$+S*k+y*yt,f[14]=T*D+R*nt+S*it+y*It,f[3]=F*B+P*w+U*ut+X*W,f[7]=F*z+P*I+U*ct+X*_t,f[11]=F*G+P*$+U*k+X*yt,f[15]=F*D+P*nt+U*it+X*It,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],c=e[8],f=e[12],d=e[1],h=e[5],p=e[9],v=e[13],_=e[2],m=e[6],x=e[10],E=e[14],T=e[3],R=e[7],S=e[11],y=e[15];return T*(+f*p*m-c*v*m-f*h*x+r*v*x+c*h*E-r*p*E)+R*(+i*p*E-i*v*x+f*d*x-c*d*E+c*v*_-f*p*_)+S*(+i*v*m-i*h*E-f*d*m+r*d*E+f*h*_-r*v*_)+y*(-c*h*_-i*p*m+i*h*x+c*d*m-r*d*x+r*p*_)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const c=this.elements;return e.isVector3?(c[12]=e.x,c[13]=e.y,c[14]=e.z):(c[12]=e,c[13]=i,c[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],c=e[2],f=e[3],d=e[4],h=e[5],p=e[6],v=e[7],_=e[8],m=e[9],x=e[10],E=e[11],T=e[12],R=e[13],S=e[14],y=e[15],F=m*S*v-R*x*v+R*p*E-h*S*E-m*p*y+h*x*y,P=T*x*v-_*S*v-T*p*E+d*S*E+_*p*y-d*x*y,U=_*R*v-T*m*v+T*h*E-d*R*E-_*h*y+d*m*y,X=T*m*p-_*R*p-T*h*x+d*R*x+_*h*S-d*m*S,B=i*F+r*P+c*U+f*X;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/B;return e[0]=F*z,e[1]=(R*x*f-m*S*f-R*c*E+r*S*E+m*c*y-r*x*y)*z,e[2]=(h*S*f-R*p*f+R*c*v-r*S*v-h*c*y+r*p*y)*z,e[3]=(m*p*f-h*x*f-m*c*v+r*x*v+h*c*E-r*p*E)*z,e[4]=P*z,e[5]=(_*S*f-T*x*f+T*c*E-i*S*E-_*c*y+i*x*y)*z,e[6]=(T*p*f-d*S*f-T*c*v+i*S*v+d*c*y-i*p*y)*z,e[7]=(d*x*f-_*p*f+_*c*v-i*x*v-d*c*E+i*p*E)*z,e[8]=U*z,e[9]=(T*m*f-_*R*f-T*r*E+i*R*E+_*r*y-i*m*y)*z,e[10]=(d*R*f-T*h*f+T*r*v-i*R*v-d*r*y+i*h*y)*z,e[11]=(_*h*f-d*m*f-_*r*v+i*m*v+d*r*E-i*h*E)*z,e[12]=X*z,e[13]=(_*R*c-T*m*c+T*r*x-i*R*x-_*r*S+i*m*S)*z,e[14]=(T*h*c-d*R*c-T*r*p+i*R*p+d*r*S-i*h*S)*z,e[15]=(d*m*c-_*h*c+_*r*p-i*m*p-d*r*x+i*h*x)*z,this}scale(e){const i=this.elements,r=e.x,c=e.y,f=e.z;return i[0]*=r,i[4]*=c,i[8]*=f,i[1]*=r,i[5]*=c,i[9]*=f,i[2]*=r,i[6]*=c,i[10]*=f,i[3]*=r,i[7]*=c,i[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],c=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,c))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),c=Math.sin(i),f=1-r,d=e.x,h=e.y,p=e.z,v=f*d,_=f*h;return this.set(v*d+r,v*h-c*p,v*p+c*h,0,v*h+c*p,_*h+r,_*p-c*d,0,v*p-c*h,_*p+c*d,f*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,c,f,d){return this.set(1,r,f,0,e,1,d,0,i,c,1,0,0,0,0,1),this}compose(e,i,r){const c=this.elements,f=i._x,d=i._y,h=i._z,p=i._w,v=f+f,_=d+d,m=h+h,x=f*v,E=f*_,T=f*m,R=d*_,S=d*m,y=h*m,F=p*v,P=p*_,U=p*m,X=r.x,B=r.y,z=r.z;return c[0]=(1-(R+y))*X,c[1]=(E+U)*X,c[2]=(T-P)*X,c[3]=0,c[4]=(E-U)*B,c[5]=(1-(x+y))*B,c[6]=(S+F)*B,c[7]=0,c[8]=(T+P)*z,c[9]=(S-F)*z,c[10]=(1-(x+R))*z,c[11]=0,c[12]=e.x,c[13]=e.y,c[14]=e.z,c[15]=1,this}decompose(e,i,r){const c=this.elements;let f=jr.set(c[0],c[1],c[2]).length();const d=jr.set(c[4],c[5],c[6]).length(),h=jr.set(c[8],c[9],c[10]).length();this.determinant()<0&&(f=-f),e.x=c[12],e.y=c[13],e.z=c[14],Ni.copy(this);const v=1/f,_=1/d,m=1/h;return Ni.elements[0]*=v,Ni.elements[1]*=v,Ni.elements[2]*=v,Ni.elements[4]*=_,Ni.elements[5]*=_,Ni.elements[6]*=_,Ni.elements[8]*=m,Ni.elements[9]*=m,Ni.elements[10]*=m,i.setFromRotationMatrix(Ni),r.x=f,r.y=d,r.z=h,this}makePerspective(e,i,r,c,f,d,h=Aa){const p=this.elements,v=2*f/(i-e),_=2*f/(r-c),m=(i+e)/(i-e),x=(r+c)/(r-c);let E,T;if(h===Aa)E=-(d+f)/(d-f),T=-2*d*f/(d-f);else if(h===yu)E=-d/(d-f),T=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=v,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=_,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,c,f,d,h=Aa){const p=this.elements,v=1/(i-e),_=1/(r-c),m=1/(d-f),x=(i+e)*v,E=(r+c)*_;let T,R;if(h===Aa)T=(d+f)*m,R=-2*m;else if(h===yu)T=f*m,R=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*v,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*_,p[9]=0,p[13]=-E,p[2]=0,p[6]=0,p[10]=R,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let c=0;c<16;c++)if(i[c]!==r[c])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const jr=new ot,Ni=new nn,o1=new ot(0,0,0),l1=new ot(1,1,1),rs=new ot,Jc=new ot,ci=new ot,h_=new nn,p_=new yl;class $i{constructor(e=0,i=0,r=0,c=$i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=c}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,c=this._order){return this._x=e,this._y=i,this._z=r,this._order=c,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const c=e.elements,f=c[0],d=c[4],h=c[8],p=c[1],v=c[5],_=c[9],m=c[2],x=c[6],E=c[10];switch(i){case"XYZ":this._y=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,v),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(h,E),this._z=Math.atan2(p,v)):(this._y=Math.atan2(-m,f),this._z=0);break;case"ZXY":this._x=Math.asin(Te(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,E),this._z=Math.atan2(-d,v)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Te(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,v));break;case"YZX":this._z=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,v),this._y=Math.atan2(-m,f)):(this._x=0,this._y=Math.atan2(h,E));break;case"XZY":this._z=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,v),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-_,E),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return h_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(h_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return p_.setFromEuler(this),this.setFromQuaternion(p_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$i.DEFAULT_ORDER="XYZ";class xx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let c1=0;const m_=new ot,Xr=new yl,Sa=new nn,$c=new ot,hl=new ot,u1=new ot,f1=new yl,g_=new ot(1,0,0),v_=new ot(0,1,0),__=new ot(0,0,1),x_={type:"added"},d1={type:"removed"},Yr={type:"childadded",child:null},vh={type:"childremoved",child:null};class Bn extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=xl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bn.DEFAULT_UP.clone();const e=new ot,i=new $i,r=new yl,c=new ot(1,1,1);function f(){r.setFromEuler(i,!1)}function d(){i.setFromQuaternion(r,void 0,!1)}i._onChange(f),r._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:c},modelViewMatrix:{value:new nn},normalMatrix:{value:new fe}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=Bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Xr.setFromAxisAngle(e,i),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,i){return Xr.setFromAxisAngle(e,i),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(g_,e)}rotateY(e){return this.rotateOnAxis(v_,e)}rotateZ(e){return this.rotateOnAxis(__,e)}translateOnAxis(e,i){return m_.copy(e).applyQuaternion(this.quaternion),this.position.add(m_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(g_,e)}translateY(e){return this.translateOnAxis(v_,e)}translateZ(e){return this.translateOnAxis(__,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?$c.copy(e):$c.set(e,i,r);const c=this.parent;this.updateWorldMatrix(!0,!1),hl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(hl,$c,this.up):Sa.lookAt($c,hl,this.up),this.quaternion.setFromRotationMatrix(Sa),c&&(Sa.extractRotation(c.matrixWorld),Xr.setFromRotationMatrix(Sa),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(x_),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(d1),vh.child=e,this.dispatchEvent(vh),vh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(x_),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,c=this.children.length;r<c;r++){const d=this.children[r].getObjectByProperty(e,i);if(d!==void 0)return d}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,e,u1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hl,f1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,c=i.length;r<c;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const c=this.children;for(let f=0,d=c.length;f<d;f++)c[f].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const c={};c.uuid=this.uuid,c.type=this.type,this.name!==""&&(c.name=this.name),this.castShadow===!0&&(c.castShadow=!0),this.receiveShadow===!0&&(c.receiveShadow=!0),this.visible===!1&&(c.visible=!1),this.frustumCulled===!1&&(c.frustumCulled=!1),this.renderOrder!==0&&(c.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(c.userData=this.userData),c.layers=this.layers.mask,c.matrix=this.matrix.toArray(),c.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(c.matrixAutoUpdate=!1),this.isInstancedMesh&&(c.type="InstancedMesh",c.count=this.count,c.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(c.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(c.type="BatchedMesh",c.perObjectFrustumCulled=this.perObjectFrustumCulled,c.sortObjects=this.sortObjects,c.drawRanges=this._drawRanges,c.reservedRanges=this._reservedRanges,c.visibility=this._visibility,c.active=this._active,c.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),c.maxInstanceCount=this._maxInstanceCount,c.maxVertexCount=this._maxVertexCount,c.maxIndexCount=this._maxIndexCount,c.geometryInitialized=this._geometryInitialized,c.geometryCount=this._geometryCount,c.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(c.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(c.boundingSphere={center:c.boundingSphere.center.toArray(),radius:c.boundingSphere.radius}),this.boundingBox!==null&&(c.boundingBox={min:c.boundingBox.min.toArray(),max:c.boundingBox.max.toArray()}));function f(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?c.background=this.background.toJSON():this.background.isTexture&&(c.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(c.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){c.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let v=0,_=p.length;v<_;v++){const m=p[v];f(e.shapes,m)}else f(e.shapes,p)}}if(this.isSkinnedMesh&&(c.bindMode=this.bindMode,c.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),c.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,v=this.material.length;p<v;p++)h.push(f(e.materials,this.material[p]));c.material=h}else c.material=f(e.materials,this.material);if(this.children.length>0){c.children=[];for(let h=0;h<this.children.length;h++)c.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){c.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];c.animations.push(f(e.animations,p))}}if(i){const h=d(e.geometries),p=d(e.materials),v=d(e.textures),_=d(e.images),m=d(e.shapes),x=d(e.skeletons),E=d(e.animations),T=d(e.nodes);h.length>0&&(r.geometries=h),p.length>0&&(r.materials=p),v.length>0&&(r.textures=v),_.length>0&&(r.images=_),m.length>0&&(r.shapes=m),x.length>0&&(r.skeletons=x),E.length>0&&(r.animations=E),T.length>0&&(r.nodes=T)}return r.object=c,r;function d(h){const p=[];for(const v in h){const _=h[v];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const c=e.children[r];this.add(c.clone())}return this}}Bn.DEFAULT_UP=new ot(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Di=new ot,Ea=new ot,_h=new ot,Ma=new ot,qr=new ot,Wr=new ot,y_=new ot,xh=new ot,yh=new ot,Sh=new ot,Eh=new en,Mh=new en,Th=new en;class Ui{constructor(e=new ot,i=new ot,r=new ot){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,c){c.subVectors(r,i),Di.subVectors(e,i),c.cross(Di);const f=c.lengthSq();return f>0?c.multiplyScalar(1/Math.sqrt(f)):c.set(0,0,0)}static getBarycoord(e,i,r,c,f){Di.subVectors(c,i),Ea.subVectors(r,i),_h.subVectors(e,i);const d=Di.dot(Di),h=Di.dot(Ea),p=Di.dot(_h),v=Ea.dot(Ea),_=Ea.dot(_h),m=d*v-h*h;if(m===0)return f.set(0,0,0),null;const x=1/m,E=(v*p-h*_)*x,T=(d*_-h*p)*x;return f.set(1-E-T,T,E)}static containsPoint(e,i,r,c){return this.getBarycoord(e,i,r,c,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,r,c,f,d,h,p){return this.getBarycoord(e,i,r,c,Ma)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,Ma.x),p.addScaledVector(d,Ma.y),p.addScaledVector(h,Ma.z),p)}static getInterpolatedAttribute(e,i,r,c,f,d){return Eh.setScalar(0),Mh.setScalar(0),Th.setScalar(0),Eh.fromBufferAttribute(e,i),Mh.fromBufferAttribute(e,r),Th.fromBufferAttribute(e,c),d.setScalar(0),d.addScaledVector(Eh,f.x),d.addScaledVector(Mh,f.y),d.addScaledVector(Th,f.z),d}static isFrontFacing(e,i,r,c){return Di.subVectors(r,i),Ea.subVectors(e,i),Di.cross(Ea).dot(c)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,c){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[c]),this}setFromAttributeAndIndices(e,i,r,c){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,c),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),Di.cross(Ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Ui.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,c,f){return Ui.getInterpolation(e,this.a,this.b,this.c,i,r,c,f)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,c=this.b,f=this.c;let d,h;qr.subVectors(c,r),Wr.subVectors(f,r),xh.subVectors(e,r);const p=qr.dot(xh),v=Wr.dot(xh);if(p<=0&&v<=0)return i.copy(r);yh.subVectors(e,c);const _=qr.dot(yh),m=Wr.dot(yh);if(_>=0&&m<=_)return i.copy(c);const x=p*m-_*v;if(x<=0&&p>=0&&_<=0)return d=p/(p-_),i.copy(r).addScaledVector(qr,d);Sh.subVectors(e,f);const E=qr.dot(Sh),T=Wr.dot(Sh);if(T>=0&&E<=T)return i.copy(f);const R=E*v-p*T;if(R<=0&&v>=0&&T<=0)return h=v/(v-T),i.copy(r).addScaledVector(Wr,h);const S=_*T-E*m;if(S<=0&&m-_>=0&&E-T>=0)return y_.subVectors(f,c),h=(m-_)/(m-_+(E-T)),i.copy(c).addScaledVector(y_,h);const y=1/(S+R+x);return d=R*y,h=x*y,i.copy(r).addScaledVector(qr,d).addScaledVector(Wr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const yx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},tu={h:0,s:0,l:0};function bh(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class de{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const c=e;c&&c.isColor?this.copy(c):typeof c=="number"?this.setHex(c):typeof c=="string"&&this.setStyle(c)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,De.toWorkingColorSpace(this,i),this}setRGB(e,i,r,c=De.workingColorSpace){return this.r=e,this.g=i,this.b=r,De.toWorkingColorSpace(this,c),this}setHSL(e,i,r,c=De.workingColorSpace){if(e=WM(e,1),i=Te(i,0,1),r=Te(r,0,1),i===0)this.r=this.g=this.b=r;else{const f=r<=.5?r*(1+i):r+i-r*i,d=2*r-f;this.r=bh(d,f,e+1/3),this.g=bh(d,f,e),this.b=bh(d,f,e-1/3)}return De.toWorkingColorSpace(this,c),this}setStyle(e,i=$n){function r(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let c;if(c=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=c[1],h=c[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,i);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,i);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(c=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=c[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(f,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=$n){const r=yx[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=no(e.r),this.g=no(e.g),this.b=no(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return De.fromWorkingColorSpace(Fn.copy(this),e),Math.round(Te(Fn.r*255,0,255))*65536+Math.round(Te(Fn.g*255,0,255))*256+Math.round(Te(Fn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=De.workingColorSpace){De.fromWorkingColorSpace(Fn.copy(this),i);const r=Fn.r,c=Fn.g,f=Fn.b,d=Math.max(r,c,f),h=Math.min(r,c,f);let p,v;const _=(h+d)/2;if(h===d)p=0,v=0;else{const m=d-h;switch(v=_<=.5?m/(d+h):m/(2-d-h),d){case r:p=(c-f)/m+(c<f?6:0);break;case c:p=(f-r)/m+2;break;case f:p=(r-c)/m+4;break}p/=6}return e.h=p,e.s=v,e.l=_,e}getRGB(e,i=De.workingColorSpace){return De.fromWorkingColorSpace(Fn.copy(this),i),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=$n){De.fromWorkingColorSpace(Fn.copy(this),e);const i=Fn.r,r=Fn.g,c=Fn.b;return e!==$n?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${c.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(c*255)})`}offsetHSL(e,i,r){return this.getHSL(os),this.setHSL(os.h+e,os.s+i,os.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(os),e.getHSL(tu);const r=lh(os.h,tu.h,i),c=lh(os.s,tu.s,i),f=lh(os.l,tu.l,i);return this.setHSL(r,c,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,c=this.b,f=e.elements;return this.r=f[0]*i+f[3]*r+f[6]*c,this.g=f[1]*i+f[4]*r+f[7]*c,this.b=f[2]*i+f[5]*r+f[8]*c,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fn=new de;de.NAMES=yx;let h1=0;class El extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=xl(),this.name="",this.type="Material",this.blending=to,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=Hh,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=r_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Br,this.stencilZFail=Br,this.stencilZPass=Br,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const c=this[i];if(c===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}c&&c.isColor?c.set(r):c&&c.isVector3&&r&&r.isVector3?c.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==to&&(r.blending=this.blending),this.side!==ds&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Bh&&(r.blendSrc=this.blendSrc),this.blendDst!==Hh&&(r.blendDst=this.blendDst),this.blendEquation!==Ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==r_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Br&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Br&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Br&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function c(f){const d=[];for(const h in f){const p=f[h];delete p.metadata,d.push(p)}return d}if(i){const f=c(e.textures),d=c(e.images);f.length>0&&(r.textures=f),d.length>0&&(r.images=d)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const c=i.length;r=new Array(c);for(let f=0;f!==c;++f)r[f]=i[f].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Sx extends El{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=ix,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const un=new ot,eu=new Ue;let p1=0;class Ji{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=o_,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let c=0,f=this.itemSize;c<f;c++)this.array[e+c]=i.array[r+c];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)eu.fromBufferAttribute(this,i),eu.applyMatrix3(e),this.setXY(i,eu.x,eu.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.applyMatrix3(e),this.setXYZ(i,un.x,un.y,un.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.applyMatrix4(e),this.setXYZ(i,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.applyNormalMatrix(e),this.setXYZ(i,un.x,un.y,un.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)un.fromBufferAttribute(this,i),un.transformDirection(e),this.setXYZ(i,un.x,un.y,un.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=ul(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=Jn(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=ul(i,this.array)),i}setX(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=ul(i,this.array)),i}setY(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=ul(i,this.array)),i}setZ(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=ul(i,this.array)),i}setW(e,i){return this.normalized&&(i=Jn(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,c){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this}setXYZW(e,i,r,c,f){return e*=this.itemSize,this.normalized&&(i=Jn(i,this.array),r=Jn(r,this.array),c=Jn(c,this.array),f=Jn(f,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=c,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==o_&&(e.usage=this.usage),e}}class Ex extends Ji{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class Mx extends Ji{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Hn extends Ji{constructor(e,i,r){super(new Float32Array(e),i,r)}}let m1=0;const Si=new nn,Ah=new Bn,Zr=new ot,ui=new Sl,pl=new Sl,Mn=new ot;class ta extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=xl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vx(e)?Mx:Ex)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const f=new fe().getNormalMatrix(e);r.applyNormalMatrix(f),r.needsUpdate=!0}const c=this.attributes.tangent;return c!==void 0&&(c.transformDirection(e),c.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,i,r){return Si.makeTranslation(e,i,r),this.applyMatrix4(Si),this}scale(e,i,r){return Si.makeScale(e,i,r),this.applyMatrix4(Si),this}lookAt(e){return Ah.lookAt(e),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let c=0,f=e.length;c<f;c++){const d=e[c];r.push(d.x,d.y,d.z||0)}this.setAttribute("position",new Hn(r,3))}else{const r=Math.min(e.length,i.count);for(let c=0;c<r;c++){const f=e[c];i.setXYZ(c,f.x,f.y,f.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,c=i.length;r<c;r++){const f=i[r];ui.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(e){const r=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),i)for(let f=0,d=i.length;f<d;f++){const h=i[f];pl.setFromBufferAttribute(h),this.morphTargetsRelative?(Mn.addVectors(ui.min,pl.min),ui.expandByPoint(Mn),Mn.addVectors(ui.max,pl.max),ui.expandByPoint(Mn)):(ui.expandByPoint(pl.min),ui.expandByPoint(pl.max))}ui.getCenter(r);let c=0;for(let f=0,d=e.count;f<d;f++)Mn.fromBufferAttribute(e,f),c=Math.max(c,r.distanceToSquared(Mn));if(i)for(let f=0,d=i.length;f<d;f++){const h=i[f],p=this.morphTargetsRelative;for(let v=0,_=h.count;v<_;v++)Mn.fromBufferAttribute(h,v),p&&(Zr.fromBufferAttribute(e,v),Mn.add(Zr)),c=Math.max(c,r.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(c),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,c=i.normal,f=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ji(new Float32Array(4*r.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let G=0;G<r.count;G++)h[G]=new ot,p[G]=new ot;const v=new ot,_=new ot,m=new ot,x=new Ue,E=new Ue,T=new Ue,R=new ot,S=new ot;function y(G,D,w){v.fromBufferAttribute(r,G),_.fromBufferAttribute(r,D),m.fromBufferAttribute(r,w),x.fromBufferAttribute(f,G),E.fromBufferAttribute(f,D),T.fromBufferAttribute(f,w),_.sub(v),m.sub(v),E.sub(x),T.sub(x);const I=1/(E.x*T.y-T.x*E.y);isFinite(I)&&(R.copy(_).multiplyScalar(T.y).addScaledVector(m,-E.y).multiplyScalar(I),S.copy(m).multiplyScalar(E.x).addScaledVector(_,-T.x).multiplyScalar(I),h[G].add(R),h[D].add(R),h[w].add(R),p[G].add(S),p[D].add(S),p[w].add(S))}let F=this.groups;F.length===0&&(F=[{start:0,count:e.count}]);for(let G=0,D=F.length;G<D;++G){const w=F[G],I=w.start,$=w.count;for(let nt=I,ut=I+$;nt<ut;nt+=3)y(e.getX(nt+0),e.getX(nt+1),e.getX(nt+2))}const P=new ot,U=new ot,X=new ot,B=new ot;function z(G){X.fromBufferAttribute(c,G),B.copy(X);const D=h[G];P.copy(D),P.sub(X.multiplyScalar(X.dot(D))).normalize(),U.crossVectors(B,D);const I=U.dot(p[G])<0?-1:1;d.setXYZW(G,P.x,P.y,P.z,I)}for(let G=0,D=F.length;G<D;++G){const w=F[G],I=w.start,$=w.count;for(let nt=I,ut=I+$;nt<ut;nt+=3)z(e.getX(nt+0)),z(e.getX(nt+1)),z(e.getX(nt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Ji(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let x=0,E=r.count;x<E;x++)r.setXYZ(x,0,0,0);const c=new ot,f=new ot,d=new ot,h=new ot,p=new ot,v=new ot,_=new ot,m=new ot;if(e)for(let x=0,E=e.count;x<E;x+=3){const T=e.getX(x+0),R=e.getX(x+1),S=e.getX(x+2);c.fromBufferAttribute(i,T),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,S),_.subVectors(d,f),m.subVectors(c,f),_.cross(m),h.fromBufferAttribute(r,T),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,S),h.add(_),p.add(_),v.add(_),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(R,p.x,p.y,p.z),r.setXYZ(S,v.x,v.y,v.z)}else for(let x=0,E=i.count;x<E;x+=3)c.fromBufferAttribute(i,x+0),f.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),_.subVectors(d,f),m.subVectors(c,f),_.cross(m),r.setXYZ(x+0,_.x,_.y,_.z),r.setXYZ(x+1,_.x,_.y,_.z),r.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Mn.fromBufferAttribute(e,i),Mn.normalize(),e.setXYZ(i,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(h,p){const v=h.array,_=h.itemSize,m=h.normalized,x=new v.constructor(p.length*_);let E=0,T=0;for(let R=0,S=p.length;R<S;R++){h.isInterleavedBufferAttribute?E=p[R]*h.data.stride+h.offset:E=p[R]*_;for(let y=0;y<_;y++)x[T++]=v[E++]}return new Ji(x,_,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new ta,r=this.index.array,c=this.attributes;for(const h in c){const p=c[h],v=e(p,r);i.setAttribute(h,v)}const f=this.morphAttributes;for(const h in f){const p=[],v=f[h];for(let _=0,m=v.length;_<m;_++){const x=v[_],E=e(x,r);p.push(E)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const v=d[h];i.addGroup(v.start,v.count,v.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const v in p)p[v]!==void 0&&(e[v]=p[v]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const v=r[p];e.data.attributes[p]=v.toJSON(e.data)}const c={};let f=!1;for(const p in this.morphAttributes){const v=this.morphAttributes[p],_=[];for(let m=0,x=v.length;m<x;m++){const E=v[m];_.push(E.toJSON(e.data))}_.length>0&&(c[p]=_,f=!0)}f&&(e.data.morphAttributes=c,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(i));const c=e.attributes;for(const v in c){const _=c[v];this.setAttribute(v,_.clone(i))}const f=e.morphAttributes;for(const v in f){const _=[],m=f[v];for(let x=0,E=m.length;x<E;x++)_.push(m[x].clone(i));this.morphAttributes[v]=_}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let v=0,_=d.length;v<_;v++){const m=d[v];this.addGroup(m.start,m.count,m.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const S_=new nn,Bs=new r1,nu=new Fp,E_=new ot,iu=new ot,au=new ot,su=new ot,Rh=new ot,ru=new ot,M_=new ot,ou=new ot;class fn extends Bn{constructor(e=new ta,i=new Sx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const c=i[r[0]];if(c!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=c.length;f<d;f++){const h=c[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,i){const r=this.geometry,c=r.attributes.position,f=r.morphAttributes.position,d=r.morphTargetsRelative;i.fromBufferAttribute(c,e);const h=this.morphTargetInfluences;if(f&&h){ru.set(0,0,0);for(let p=0,v=f.length;p<v;p++){const _=h[p],m=f[p];_!==0&&(Rh.fromBufferAttribute(m,e),d?ru.addScaledVector(Rh,_):ru.addScaledVector(Rh.sub(i),_))}i.add(ru)}return i}raycast(e,i){const r=this.geometry,c=this.material,f=this.matrixWorld;c!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),nu.copy(r.boundingSphere),nu.applyMatrix4(f),Bs.copy(e.ray).recast(e.near),!(nu.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(nu,E_)===null||Bs.origin.distanceToSquared(E_)>(e.far-e.near)**2))&&(S_.copy(f).invert(),Bs.copy(e.ray).applyMatrix4(S_),!(r.boundingBox!==null&&Bs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Bs)))}_computeIntersections(e,i,r){let c;const f=this.geometry,d=this.material,h=f.index,p=f.attributes.position,v=f.attributes.uv,_=f.attributes.uv1,m=f.attributes.normal,x=f.groups,E=f.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,R=x.length;T<R;T++){const S=x[T],y=d[S.materialIndex],F=Math.max(S.start,E.start),P=Math.min(h.count,Math.min(S.start+S.count,E.start+E.count));for(let U=F,X=P;U<X;U+=3){const B=h.getX(U),z=h.getX(U+1),G=h.getX(U+2);c=lu(this,y,e,r,v,_,m,B,z,G),c&&(c.faceIndex=Math.floor(U/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const T=Math.max(0,E.start),R=Math.min(h.count,E.start+E.count);for(let S=T,y=R;S<y;S+=3){const F=h.getX(S),P=h.getX(S+1),U=h.getX(S+2);c=lu(this,d,e,r,v,_,m,F,P,U),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}else if(p!==void 0)if(Array.isArray(d))for(let T=0,R=x.length;T<R;T++){const S=x[T],y=d[S.materialIndex],F=Math.max(S.start,E.start),P=Math.min(p.count,Math.min(S.start+S.count,E.start+E.count));for(let U=F,X=P;U<X;U+=3){const B=U,z=U+1,G=U+2;c=lu(this,y,e,r,v,_,m,B,z,G),c&&(c.faceIndex=Math.floor(U/3),c.face.materialIndex=S.materialIndex,i.push(c))}}else{const T=Math.max(0,E.start),R=Math.min(p.count,E.start+E.count);for(let S=T,y=R;S<y;S+=3){const F=S,P=S+1,U=S+2;c=lu(this,d,e,r,v,_,m,F,P,U),c&&(c.faceIndex=Math.floor(S/3),i.push(c))}}}}function g1(o,e,i,r,c,f,d,h){let p;if(e.side===ti?p=r.intersectTriangle(d,f,c,!0,h):p=r.intersectTriangle(c,f,d,e.side===ds,h),p===null)return null;ou.copy(h),ou.applyMatrix4(o.matrixWorld);const v=i.ray.origin.distanceTo(ou);return v<i.near||v>i.far?null:{distance:v,point:ou.clone(),object:o}}function lu(o,e,i,r,c,f,d,h,p,v){o.getVertexPosition(h,iu),o.getVertexPosition(p,au),o.getVertexPosition(v,su);const _=g1(o,e,i,r,iu,au,su,M_);if(_){const m=new ot;Ui.getBarycoord(M_,iu,au,su,m),c&&(_.uv=Ui.getInterpolatedAttribute(c,h,p,v,m,new Ue)),f&&(_.uv1=Ui.getInterpolatedAttribute(f,h,p,v,m,new Ue)),d&&(_.normal=Ui.getInterpolatedAttribute(d,h,p,v,m,new ot),_.normal.dot(r.direction)>0&&_.normal.multiplyScalar(-1));const x={a:h,b:p,c:v,normal:new ot,materialIndex:0};Ui.getNormal(iu,au,su,x.normal),_.face=x,_.barycoord=m}return _}class po extends ta{constructor(e=1,i=1,r=1,c=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:c,heightSegments:f,depthSegments:d};const h=this;c=Math.floor(c),f=Math.floor(f),d=Math.floor(d);const p=[],v=[],_=[],m=[];let x=0,E=0;T("z","y","x",-1,-1,r,i,e,d,f,0),T("z","y","x",1,-1,r,i,-e,d,f,1),T("x","z","y",1,1,e,r,i,c,d,2),T("x","z","y",1,-1,e,r,-i,c,d,3),T("x","y","z",1,-1,e,i,r,c,f,4),T("x","y","z",-1,-1,e,i,-r,c,f,5),this.setIndex(p),this.setAttribute("position",new Hn(v,3)),this.setAttribute("normal",new Hn(_,3)),this.setAttribute("uv",new Hn(m,2));function T(R,S,y,F,P,U,X,B,z,G,D){const w=U/z,I=X/G,$=U/2,nt=X/2,ut=B/2,ct=z+1,k=G+1;let it=0,W=0;const _t=new ot;for(let yt=0;yt<k;yt++){const It=yt*I-nt;for(let Ht=0;Ht<ct;Ht++){const Qt=Ht*w-$;_t[R]=Qt*F,_t[S]=It*P,_t[y]=ut,v.push(_t.x,_t.y,_t.z),_t[R]=0,_t[S]=0,_t[y]=B>0?1:-1,_.push(_t.x,_t.y,_t.z),m.push(Ht/z),m.push(1-yt/G),it+=1}}for(let yt=0;yt<G;yt++)for(let It=0;It<z;It++){const Ht=x+It+ct*yt,Qt=x+It+ct*(yt+1),N=x+(It+1)+ct*(yt+1),K=x+(It+1)+ct*yt;p.push(Ht,Qt,K),p.push(Qt,N,K),W+=6}h.addGroup(E,W,D),E+=W,x+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function uo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const c=o[i][r];c&&(c.isColor||c.isMatrix3||c.isMatrix4||c.isVector2||c.isVector3||c.isVector4||c.isTexture||c.isQuaternion)?c.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=c.clone():Array.isArray(c)?e[i][r]=c.slice():e[i][r]=c}}return e}function Xn(o){const e={};for(let i=0;i<o.length;i++){const r=uo(o[i]);for(const c in r)e[c]=r[c]}return e}function v1(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function Tx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:De.workingColorSpace}const _1={clone:uo,merge:Xn};var x1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hs extends El{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x1,this.fragmentShader=y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=v1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const c in this.uniforms){const d=this.uniforms[c].value;d&&d.isTexture?i.uniforms[c]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?i.uniforms[c]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[c]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[c]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[c]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[c]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[c]={type:"m4",value:d.toArray()}:i.uniforms[c]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const c in this.extensions)this.extensions[c]===!0&&(r[c]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class bx extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Aa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new ot,T_=new Ue,b_=new Ue;class fi extends bx{constructor(e=50,i=1,r=.1,c=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=c,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Tp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tp*2*Math.atan(Math.tan(oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,i){return this.getViewBounds(e,T_,b_),i.subVectors(b_,T_)}setViewOffset(e,i,r,c,f,d){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(oh*.5*this.fov)/this.zoom,r=2*i,c=this.aspect*r,f=-.5*c;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,v=d.fullHeight;f+=d.offsetX*c/p,i-=d.offsetY*r/v,c*=d.width/p,r*=d.height/v}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+c,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Kr=-90,Qr=1;class S1 extends Bn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const c=new fi(Kr,Qr,e,i);c.layers=this.layers,this.add(c);const f=new fi(Kr,Qr,e,i);f.layers=this.layers,this.add(f);const d=new fi(Kr,Qr,e,i);d.layers=this.layers,this.add(d);const h=new fi(Kr,Qr,e,i);h.layers=this.layers,this.add(h);const p=new fi(Kr,Qr,e,i);p.layers=this.layers,this.add(p);const v=new fi(Kr,Qr,e,i);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,c,f,d,h,p]=i;for(const v of i)this.remove(v);if(e===Aa)r.up.set(0,1,0),r.lookAt(1,0,0),c.up.set(0,1,0),c.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===yu)r.up.set(0,-1,0),r.lookAt(-1,0,0),c.up.set(0,-1,0),c.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const v of i)this.add(v),v.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:c}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,p,v,_]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,c),e.render(i,f),e.setRenderTarget(r,1,c),e.render(i,d),e.setRenderTarget(r,2,c),e.render(i,h),e.setRenderTarget(r,3,c),e.render(i,p),e.setRenderTarget(r,4,c),e.render(i,v),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,c),e.render(i,_),e.setRenderTarget(m,x,E),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Ax extends Yn{constructor(e,i,r,c,f,d,h,p,v,_){e=e!==void 0?e:[],i=i!==void 0?i:so,super(e,i,r,c,f,d,h,p,v,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class E1 extends Js{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},c=[r,r,r,r,r,r];this.texture=new Ax(c,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ki}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},c=new po(5,5,5),f=new hs({name:"CubemapFromEquirect",uniforms:uo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:us});f.uniforms.tEquirect.value=i;const d=new fn(c,f),h=i.minFilter;return i.minFilter===Zs&&(i.minFilter=Ki),new S1(1,10,this).update(e,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,i,r,c){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(i,r,c);e.setRenderTarget(f)}}class Ks extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const M1={type:"move"};class Ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let c=null,f=null,d=null;const h=this._targetRay,p=this._grip,v=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(v&&e.hand){d=!0;for(const R of e.hand.values()){const S=i.getJointPose(R,r),y=this._getHandJoint(v,R);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const _=v.joints["index-finger-tip"],m=v.joints["thumb-tip"],x=_.position.distanceTo(m.position),E=.02,T=.005;v.inputState.pinching&&x>E+T?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!v.inputState.pinching&&x<=E-T&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(f=i.getPose(e.gripSpace,r),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(c=i.getPose(e.targetRaySpace,r),c===null&&f!==null&&(c=f),c!==null&&(h.matrix.fromArray(c.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,c.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(c.linearVelocity)):h.hasLinearVelocity=!1,c.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(c.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(M1)))}return h!==null&&(h.visible=c!==null),p!==null&&(p.visible=f!==null),v!==null&&(v.visible=d!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new Ks;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class Rx extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const wh=new ot,T1=new ot,b1=new fe;class js{constructor(e=new ot(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,c){return this.normal.set(e,i,r),this.constant=c,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const c=wh.subVectors(r,i).cross(T1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(c,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(wh),c=this.normal.dot(r);if(c===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const f=-(e.start.dot(this.normal)+this.constant)/c;return f<0||f>1?null:i.copy(e.start).addScaledVector(r,f)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||b1.getNormalMatrix(e),c=this.coplanarPoint(wh).applyMatrix4(e),f=this.normal.applyMatrix3(r).normalize();return this.constant=-c.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hs=new Fp,cu=new ot;class Ip{constructor(e=new js,i=new js,r=new js,c=new js,f=new js,d=new js){this.planes=[e,i,r,c,f,d]}set(e,i,r,c,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(i),h[2].copy(r),h[3].copy(c),h[4].copy(f),h[5].copy(d),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Aa){const r=this.planes,c=e.elements,f=c[0],d=c[1],h=c[2],p=c[3],v=c[4],_=c[5],m=c[6],x=c[7],E=c[8],T=c[9],R=c[10],S=c[11],y=c[12],F=c[13],P=c[14],U=c[15];if(r[0].setComponents(p-f,x-v,S-E,U-y).normalize(),r[1].setComponents(p+f,x+v,S+E,U+y).normalize(),r[2].setComponents(p+d,x+_,S+T,U+F).normalize(),r[3].setComponents(p-d,x-_,S-T,U-F).normalize(),r[4].setComponents(p-h,x-m,S-R,U-P).normalize(),i===Aa)r[5].setComponents(p+h,x+m,S+R,U+P).normalize();else if(i===yu)r[5].setComponents(h,m,R,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){return Hs.center.set(0,0,0),Hs.radius=.7071067811865476,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){const i=this.planes,r=e.center,c=-e.radius;for(let f=0;f<6;f++)if(i[f].distanceToPoint(r)<c)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const c=i[r];if(cu.x=c.normal.x>0?e.max.x:e.min.x,cu.y=c.normal.y>0?e.max.y:e.min.y,cu.z=c.normal.z>0?e.max.z:e.min.z,c.distanceToPoint(cu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cx extends Yn{constructor(e,i,r,c,f,d,h,p,v){super(e,i,r,c,f,d,h,p,v),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wx extends Yn{constructor(e,i,r,c,f,d,h,p,v,_=eo){if(_!==eo&&_!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&_===eo&&(r=Qs),r===void 0&&_===lo&&(r=oo),super(null,c,f,d,h,p,_,r,v),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=h!==void 0?h:zi,this.minFilter=p!==void 0?p:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class io extends ta{constructor(e=1,i=1,r=1,c=32,f=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:r,radialSegments:c,heightSegments:f,openEnded:d,thetaStart:h,thetaLength:p};const v=this;c=Math.floor(c),f=Math.floor(f);const _=[],m=[],x=[],E=[];let T=0;const R=[],S=r/2;let y=0;F(),d===!1&&(e>0&&P(!0),i>0&&P(!1)),this.setIndex(_),this.setAttribute("position",new Hn(m,3)),this.setAttribute("normal",new Hn(x,3)),this.setAttribute("uv",new Hn(E,2));function F(){const U=new ot,X=new ot;let B=0;const z=(i-e)/r;for(let G=0;G<=f;G++){const D=[],w=G/f,I=w*(i-e)+e;for(let $=0;$<=c;$++){const nt=$/c,ut=nt*p+h,ct=Math.sin(ut),k=Math.cos(ut);X.x=I*ct,X.y=-w*r+S,X.z=I*k,m.push(X.x,X.y,X.z),U.set(ct,z,k).normalize(),x.push(U.x,U.y,U.z),E.push(nt,1-w),D.push(T++)}R.push(D)}for(let G=0;G<c;G++)for(let D=0;D<f;D++){const w=R[D][G],I=R[D+1][G],$=R[D+1][G+1],nt=R[D][G+1];(e>0||D!==0)&&(_.push(w,I,nt),B+=3),(i>0||D!==f-1)&&(_.push(I,$,nt),B+=3)}v.addGroup(y,B,0),y+=B}function P(U){const X=T,B=new Ue,z=new ot;let G=0;const D=U===!0?e:i,w=U===!0?1:-1;for(let $=1;$<=c;$++)m.push(0,S*w,0),x.push(0,w,0),E.push(.5,.5),T++;const I=T;for(let $=0;$<=c;$++){const ut=$/c*p+h,ct=Math.cos(ut),k=Math.sin(ut);z.x=D*k,z.y=S*w,z.z=D*ct,m.push(z.x,z.y,z.z),x.push(0,w,0),B.x=ct*.5+.5,B.y=k*.5*w+.5,E.push(B.x,B.y),T++}for(let $=0;$<c;$++){const nt=X+$,ut=I+$;U===!0?_.push(ut,ut+1,nt):_.push(ut+1,ut,nt),G+=3}v.addGroup(y,G,U===!0?1:2),y+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tu extends ta{constructor(e=1,i=1,r=1,c=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:c};const f=e/2,d=i/2,h=Math.floor(r),p=Math.floor(c),v=h+1,_=p+1,m=e/h,x=i/p,E=[],T=[],R=[],S=[];for(let y=0;y<_;y++){const F=y*x-d;for(let P=0;P<v;P++){const U=P*m-f;T.push(U,-F,0),R.push(0,0,1),S.push(P/h),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let F=0;F<h;F++){const P=F+v*y,U=F+v*(y+1),X=F+1+v*(y+1),B=F+1+v*y;E.push(P,U,B),E.push(U,X,B)}this.setIndex(E),this.setAttribute("position",new Hn(T,3)),this.setAttribute("normal",new Hn(R,3)),this.setAttribute("uv",new Hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.width,e.height,e.widthSegments,e.heightSegments)}}class bu extends ta{constructor(e=1,i=32,r=16,c=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:r,phiStart:c,phiLength:f,thetaStart:d,thetaLength:h},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));const p=Math.min(d+h,Math.PI);let v=0;const _=[],m=new ot,x=new ot,E=[],T=[],R=[],S=[];for(let y=0;y<=r;y++){const F=[],P=y/r;let U=0;y===0&&d===0?U=.5/i:y===r&&p===Math.PI&&(U=-.5/i);for(let X=0;X<=i;X++){const B=X/i;m.x=-e*Math.cos(c+B*f)*Math.sin(d+P*h),m.y=e*Math.cos(d+P*h),m.z=e*Math.sin(c+B*f)*Math.sin(d+P*h),T.push(m.x,m.y,m.z),x.copy(m).normalize(),R.push(x.x,x.y,x.z),S.push(B+U,1-P),F.push(v++)}_.push(F)}for(let y=0;y<r;y++)for(let F=0;F<i;F++){const P=_[y][F+1],U=_[y][F],X=_[y+1][F],B=_[y+1][F+1];(y!==0||d>0)&&E.push(P,U,B),(y!==r-1||p<Math.PI)&&E.push(U,X,B)}this.setIndex(E),this.setAttribute("position",new Hn(T,3)),this.setAttribute("normal",new Hn(R,3)),this.setAttribute("uv",new Hn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class fo extends ta{constructor(e=1,i=.4,r=12,c=48,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:i,radialSegments:r,tubularSegments:c,arc:f},r=Math.floor(r),c=Math.floor(c);const d=[],h=[],p=[],v=[],_=new ot,m=new ot,x=new ot;for(let E=0;E<=r;E++)for(let T=0;T<=c;T++){const R=T/c*f,S=E/r*Math.PI*2;m.x=(e+i*Math.cos(S))*Math.cos(R),m.y=(e+i*Math.cos(S))*Math.sin(R),m.z=i*Math.sin(S),h.push(m.x,m.y,m.z),_.x=e*Math.cos(R),_.y=e*Math.sin(R),x.subVectors(m,_).normalize(),p.push(x.x,x.y,x.z),v.push(T/c),v.push(E/r)}for(let E=1;E<=r;E++)for(let T=1;T<=c;T++){const R=(c+1)*E+T-1,S=(c+1)*(E-1)+T-1,y=(c+1)*(E-1)+T,F=(c+1)*E+T;d.push(R,S,F),d.push(S,y,F)}this.setIndex(d),this.setAttribute("position",new Hn(h,3)),this.setAttribute("normal",new Hn(p,3)),this.setAttribute("uv",new Hn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Li extends El{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mx,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ml extends Li{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class A1 extends El{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=IM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class R1 extends El{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Nx extends Bn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Nh=new nn,A_=new ot,R_=new ot;class C1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ip,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;A_.setFromMatrixPosition(e.matrixWorld),i.position.copy(A_),R_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(R_),i.updateMatrixWorld(),Nh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Dx extends bx{constructor(e=-1,i=1,r=1,c=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=c,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,c,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=c,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,c=(this.top+this.bottom)/2;let f=r-e,d=r+e,h=c+i,p=c-i;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=v*this.view.offsetX,d=f+v*this.view.width,h-=_*this.view.offsetY,p=h-_*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class w1 extends C1{constructor(){super(new Dx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eu extends Nx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new w1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ux extends Nx{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class N1 extends fi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Lx{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=C_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=C_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function C_(){return performance.now()}function w_(o,e,i,r){const c=D1(r);switch(i){case lx:return o*e;case ux:return o*e;case fx:return o*e*2;case dx:return o*e/c.components*c.byteLength;case Lp:return o*e/c.components*c.byteLength;case hx:return o*e*2/c.components*c.byteLength;case Op:return o*e*2/c.components*c.byteLength;case cx:return o*e*3/c.components*c.byteLength;case Oi:return o*e*4/c.components*c.byteLength;case zp:return o*e*4/c.components*c.byteLength;case hu:case pu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case mu:case gu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case $h:case ep:return Math.max(o,16)*Math.max(e,8)/4;case Jh:case tp:return Math.max(o,8)*Math.max(e,8)/2;case np:case ip:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case op:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case lp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case cp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case up:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case fp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case dp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case hp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case pp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case gp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case vp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case _p:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case vu:case xp:case yp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case px:case Sp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ep:case Mp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function D1(o){switch(o){case Ca:case sx:return{byteLength:1,components:1};case vl:case rx:case _l:return{byteLength:2,components:1};case Dp:case Up:return{byteLength:2,components:4};case Qs:case Np:case ba:return{byteLength:4,components:1};case ox:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ox(){let o=null,e=!1,i=null,r=null;function c(f,d){i(f,d),r=o.requestAnimationFrame(c)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(c),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(f){i=f},setContext:function(f){o=f}}}function U1(o){const e=new WeakMap;function i(h,p){const v=h.array,_=h.usage,m=v.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,v,_),h.onUploadCallback();let E;if(v instanceof Float32Array)E=o.FLOAT;else if(v instanceof Uint16Array)h.isFloat16BufferAttribute?E=o.HALF_FLOAT:E=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)E=o.SHORT;else if(v instanceof Uint32Array)E=o.UNSIGNED_INT;else if(v instanceof Int32Array)E=o.INT;else if(v instanceof Int8Array)E=o.BYTE;else if(v instanceof Uint8Array)E=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)E=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:x,type:E,bytesPerElement:v.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,p,v){const _=p.array,m=p.updateRanges;if(o.bindBuffer(v,h),m.length===0)o.bufferSubData(v,0,_);else{m.sort((E,T)=>E.start-T.start);let x=0;for(let E=1;E<m.length;E++){const T=m[x],R=m[E];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++x,m[x]=R)}m.length=x+1;for(let E=0,T=m.length;E<T;E++){const R=m[E];o.bufferSubData(v,R.start*_.BYTES_PER_ELEMENT,_,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function c(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(o.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const _=e.get(h);(!_||_.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const v=e.get(h);if(v===void 0)e.set(h,i(h,p));else if(v.version<h.version){if(v.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(v.buffer,h,p),v.version=h.version}}return{get:c,remove:f,update:d}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O1=`#ifdef USE_ALPHAHASH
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
#endif`,z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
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
#endif`,H1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G1=`#ifdef USE_BATCHING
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
#endif`,V1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Y1=`#ifdef USE_IRIDESCENCE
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
#endif`,q1=`#ifdef USE_BUMPMAP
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,nT=`#define PI 3.141592653589793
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
} // validated`,iT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,aT=`vec3 transformedNormal = objectNormal;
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
#endif`,sT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,oT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cT="gl_FragColor = linearToOutputTexel( gl_FragColor );",uT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fT=`#ifdef USE_ENVMAP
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
#endif`,dT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hT=`#ifdef USE_ENVMAP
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
#endif`,pT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mT=`#ifdef USE_ENVMAP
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
#endif`,gT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_T=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yT=`#ifdef USE_GRADIENTMAP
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
}`,ST=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ET=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,MT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,TT=`uniform bool receiveShadow;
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
#endif`,bT=`#ifdef USE_ENVMAP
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
#endif`,AT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,RT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,NT=`PhysicalMaterial material;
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
#endif`,DT=`struct PhysicalMaterial {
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
}`,UT=`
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
#endif`,LT=`#if defined( RE_IndirectDiffuse )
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
#endif`,OT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,HT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,GT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,VT=`#if defined( USE_POINTS_UV )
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
#endif`,kT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WT=`#ifdef USE_MORPHTARGETS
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
#endif`,ZT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,QT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$T=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eb=`#ifdef USE_NORMALMAP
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
#endif`,nb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ab=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ob=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ub=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,db=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vb=`float getShadowMask() {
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
}`,_b=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xb=`#ifdef USE_SKINNING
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
#endif`,yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sb=`#ifdef USE_SKINNING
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
#endif`,Eb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ab=`#ifdef USE_TRANSMISSION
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
#endif`,Rb=`#ifdef USE_TRANSMISSION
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
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Db=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ub=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lb=`uniform sampler2D t2D;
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
}`,Ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`#include <common>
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
}`,Bb=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Hb=`#define DISTANCE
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
}`,Gb=`#define DISTANCE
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
}`,Vb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jb=`uniform float scale;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,Yb=`#include <common>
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
}`,qb=`uniform vec3 diffuse;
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
}`,Wb=`#define LAMBERT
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
}`,Zb=`#define LAMBERT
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
}`,Kb=`#define MATCAP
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
}`,Qb=`#define MATCAP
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
}`,Jb=`#define NORMAL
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
}`,$b=`#define NORMAL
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
}`,tA=`#define PHONG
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
}`,eA=`#define PHONG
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
}`,nA=`#define STANDARD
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
}`,iA=`#define STANDARD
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
}`,aA=`#define TOON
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
}`,sA=`#define TOON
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
}`,rA=`uniform float size;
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
}`,oA=`uniform vec3 diffuse;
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
}`,lA=`#include <common>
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
}`,cA=`uniform vec3 color;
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
}`,uA=`uniform float rotation;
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
}`,fA=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:L1,alphahash_pars_fragment:O1,alphamap_fragment:z1,alphamap_pars_fragment:P1,alphatest_fragment:F1,alphatest_pars_fragment:I1,aomap_fragment:B1,aomap_pars_fragment:H1,batching_pars_vertex:G1,batching_vertex:V1,begin_vertex:k1,beginnormal_vertex:j1,bsdfs:X1,iridescence_fragment:Y1,bumpmap_pars_fragment:q1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:Q1,color_fragment:J1,color_pars_fragment:$1,color_pars_vertex:tT,color_vertex:eT,common:nT,cube_uv_reflection_fragment:iT,defaultnormal_vertex:aT,displacementmap_pars_vertex:sT,displacementmap_vertex:rT,emissivemap_fragment:oT,emissivemap_pars_fragment:lT,colorspace_fragment:cT,colorspace_pars_fragment:uT,envmap_fragment:fT,envmap_common_pars_fragment:dT,envmap_pars_fragment:hT,envmap_pars_vertex:pT,envmap_physical_pars_fragment:bT,envmap_vertex:mT,fog_vertex:gT,fog_pars_vertex:vT,fog_fragment:_T,fog_pars_fragment:xT,gradientmap_pars_fragment:yT,lightmap_pars_fragment:ST,lights_lambert_fragment:ET,lights_lambert_pars_fragment:MT,lights_pars_begin:TT,lights_toon_fragment:AT,lights_toon_pars_fragment:RT,lights_phong_fragment:CT,lights_phong_pars_fragment:wT,lights_physical_fragment:NT,lights_physical_pars_fragment:DT,lights_fragment_begin:UT,lights_fragment_maps:LT,lights_fragment_end:OT,logdepthbuf_fragment:zT,logdepthbuf_pars_fragment:PT,logdepthbuf_pars_vertex:FT,logdepthbuf_vertex:IT,map_fragment:BT,map_pars_fragment:HT,map_particle_fragment:GT,map_particle_pars_fragment:VT,metalnessmap_fragment:kT,metalnessmap_pars_fragment:jT,morphinstance_vertex:XT,morphcolor_vertex:YT,morphnormal_vertex:qT,morphtarget_pars_vertex:WT,morphtarget_vertex:ZT,normal_fragment_begin:KT,normal_fragment_maps:QT,normal_pars_fragment:JT,normal_pars_vertex:$T,normal_vertex:tb,normalmap_pars_fragment:eb,clearcoat_normal_fragment_begin:nb,clearcoat_normal_fragment_maps:ib,clearcoat_pars_fragment:ab,iridescence_pars_fragment:sb,opaque_fragment:rb,packing:ob,premultiplied_alpha_fragment:lb,project_vertex:cb,dithering_fragment:ub,dithering_pars_fragment:fb,roughnessmap_fragment:db,roughnessmap_pars_fragment:hb,shadowmap_pars_fragment:pb,shadowmap_pars_vertex:mb,shadowmap_vertex:gb,shadowmask_pars_fragment:vb,skinbase_vertex:_b,skinning_pars_vertex:xb,skinning_vertex:yb,skinnormal_vertex:Sb,specularmap_fragment:Eb,specularmap_pars_fragment:Mb,tonemapping_fragment:Tb,tonemapping_pars_fragment:bb,transmission_fragment:Ab,transmission_pars_fragment:Rb,uv_pars_fragment:Cb,uv_pars_vertex:wb,uv_vertex:Nb,worldpos_vertex:Db,background_vert:Ub,background_frag:Lb,backgroundCube_vert:Ob,backgroundCube_frag:zb,cube_vert:Pb,cube_frag:Fb,depth_vert:Ib,depth_frag:Bb,distanceRGBA_vert:Hb,distanceRGBA_frag:Gb,equirect_vert:Vb,equirect_frag:kb,linedashed_vert:jb,linedashed_frag:Xb,meshbasic_vert:Yb,meshbasic_frag:qb,meshlambert_vert:Wb,meshlambert_frag:Zb,meshmatcap_vert:Kb,meshmatcap_frag:Qb,meshnormal_vert:Jb,meshnormal_frag:$b,meshphong_vert:tA,meshphong_frag:eA,meshphysical_vert:nA,meshphysical_frag:iA,meshtoon_vert:aA,meshtoon_frag:sA,points_vert:rA,points_frag:oA,shadow_vert:lA,shadow_frag:cA,sprite_vert:uA,sprite_frag:fA},Ut={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},Wi={basic:{uniforms:Xn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Xn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Xn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Xn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Xn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Xn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Xn([Ut.points,Ut.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Xn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Xn([Ut.common,Ut.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Xn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Xn([Ut.sprite,Ut.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Xn([Ut.common,Ut.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Xn([Ut.lights,Ut.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Wi.physical={uniforms:Xn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const uu={r:0,b:0,g:0},Gs=new $i,dA=new nn;function hA(o,e,i,r,c,f,d){const h=new de(0);let p=f===!0?0:1,v,_,m=null,x=0,E=null;function T(P){let U=P.isScene===!0?P.background:null;return U&&U.isTexture&&(U=(P.backgroundBlurriness>0?i:e).get(U)),U}function R(P){let U=!1;const X=T(P);X===null?y(h,p):X&&X.isColor&&(y(X,1),U=!0);const B=o.xr.getEnvironmentBlendMode();B==="additive"?r.buffers.color.setClear(0,0,0,1,d):B==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,d),(o.autoClear||U)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function S(P,U){const X=T(U);X&&(X.isCubeTexture||X.mapping===Mu)?(_===void 0&&(_=new fn(new po(1,1,1),new hs({name:"BackgroundCubeMaterial",uniforms:uo(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(B,z,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),c.update(_)),Gs.copy(U.backgroundRotation),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,X.isCubeTexture&&X.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),_.material.uniforms.envMap.value=X,_.material.uniforms.flipEnvMap.value=X.isCubeTexture&&X.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(dA.makeRotationFromEuler(Gs)),_.material.toneMapped=De.getTransfer(X.colorSpace)!==He,(m!==X||x!==X.version||E!==o.toneMapping)&&(_.material.needsUpdate=!0,m=X,x=X.version,E=o.toneMapping),_.layers.enableAll(),P.unshift(_,_.geometry,_.material,0,0,null)):X&&X.isTexture&&(v===void 0&&(v=new fn(new Tu(2,2),new hs({name:"BackgroundMaterial",uniforms:uo(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),c.update(v)),v.material.uniforms.t2D.value=X,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.toneMapped=De.getTransfer(X.colorSpace)!==He,X.matrixAutoUpdate===!0&&X.updateMatrix(),v.material.uniforms.uvTransform.value.copy(X.matrix),(m!==X||x!==X.version||E!==o.toneMapping)&&(v.material.needsUpdate=!0,m=X,x=X.version,E=o.toneMapping),v.layers.enableAll(),P.unshift(v,v.geometry,v.material,0,0,null))}function y(P,U){P.getRGB(uu,Tx(o)),r.buffers.color.setClear(uu.r,uu.g,uu.b,U,d)}function F(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0)}return{getClearColor:function(){return h},setClearColor:function(P,U=1){h.set(P),p=U,y(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(P){p=P,y(h,p)},render:R,addToRenderList:S,dispose:F}}function pA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},c=x(null);let f=c,d=!1;function h(w,I,$,nt,ut){let ct=!1;const k=m(nt,$,I);f!==k&&(f=k,v(f.object)),ct=E(w,nt,$,ut),ct&&T(w,nt,$,ut),ut!==null&&e.update(ut,o.ELEMENT_ARRAY_BUFFER),(ct||d)&&(d=!1,U(w,I,$,nt),ut!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ut).buffer))}function p(){return o.createVertexArray()}function v(w){return o.bindVertexArray(w)}function _(w){return o.deleteVertexArray(w)}function m(w,I,$){const nt=$.wireframe===!0;let ut=r[w.id];ut===void 0&&(ut={},r[w.id]=ut);let ct=ut[I.id];ct===void 0&&(ct={},ut[I.id]=ct);let k=ct[nt];return k===void 0&&(k=x(p()),ct[nt]=k),k}function x(w){const I=[],$=[],nt=[];for(let ut=0;ut<i;ut++)I[ut]=0,$[ut]=0,nt[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:$,attributeDivisors:nt,object:w,attributes:{},index:null}}function E(w,I,$,nt){const ut=f.attributes,ct=I.attributes;let k=0;const it=$.getAttributes();for(const W in it)if(it[W].location>=0){const yt=ut[W];let It=ct[W];if(It===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(It=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(It=w.instanceColor)),yt===void 0||yt.attribute!==It||It&&yt.data!==It.data)return!0;k++}return f.attributesNum!==k||f.index!==nt}function T(w,I,$,nt){const ut={},ct=I.attributes;let k=0;const it=$.getAttributes();for(const W in it)if(it[W].location>=0){let yt=ct[W];yt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(yt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(yt=w.instanceColor));const It={};It.attribute=yt,yt&&yt.data&&(It.data=yt.data),ut[W]=It,k++}f.attributes=ut,f.attributesNum=k,f.index=nt}function R(){const w=f.newAttributes;for(let I=0,$=w.length;I<$;I++)w[I]=0}function S(w){y(w,0)}function y(w,I){const $=f.newAttributes,nt=f.enabledAttributes,ut=f.attributeDivisors;$[w]=1,nt[w]===0&&(o.enableVertexAttribArray(w),nt[w]=1),ut[w]!==I&&(o.vertexAttribDivisor(w,I),ut[w]=I)}function F(){const w=f.newAttributes,I=f.enabledAttributes;for(let $=0,nt=I.length;$<nt;$++)I[$]!==w[$]&&(o.disableVertexAttribArray($),I[$]=0)}function P(w,I,$,nt,ut,ct,k){k===!0?o.vertexAttribIPointer(w,I,$,ut,ct):o.vertexAttribPointer(w,I,$,nt,ut,ct)}function U(w,I,$,nt){R();const ut=nt.attributes,ct=$.getAttributes(),k=I.defaultAttributeValues;for(const it in ct){const W=ct[it];if(W.location>=0){let _t=ut[it];if(_t===void 0&&(it==="instanceMatrix"&&w.instanceMatrix&&(_t=w.instanceMatrix),it==="instanceColor"&&w.instanceColor&&(_t=w.instanceColor)),_t!==void 0){const yt=_t.normalized,It=_t.itemSize,Ht=e.get(_t);if(Ht===void 0)continue;const Qt=Ht.buffer,N=Ht.type,K=Ht.bytesPerElement,gt=N===o.INT||N===o.UNSIGNED_INT||_t.gpuType===Np;if(_t.isInterleavedBufferAttribute){const dt=_t.data,bt=dt.stride,jt=_t.offset;if(dt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<W.locationSize;Nt++)y(W.location+Nt,dt.meshPerAttribute);w.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)S(W.location+Nt);o.bindBuffer(o.ARRAY_BUFFER,Qt);for(let Nt=0;Nt<W.locationSize;Nt++)P(W.location+Nt,It/W.locationSize,N,yt,bt*K,(jt+It/W.locationSize*Nt)*K,gt)}else{if(_t.isInstancedBufferAttribute){for(let dt=0;dt<W.locationSize;dt++)y(W.location+dt,_t.meshPerAttribute);w.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let dt=0;dt<W.locationSize;dt++)S(W.location+dt);o.bindBuffer(o.ARRAY_BUFFER,Qt);for(let dt=0;dt<W.locationSize;dt++)P(W.location+dt,It/W.locationSize,N,yt,It*K,It/W.locationSize*dt*K,gt)}}else if(k!==void 0){const yt=k[it];if(yt!==void 0)switch(yt.length){case 2:o.vertexAttrib2fv(W.location,yt);break;case 3:o.vertexAttrib3fv(W.location,yt);break;case 4:o.vertexAttrib4fv(W.location,yt);break;default:o.vertexAttrib1fv(W.location,yt)}}}}F()}function X(){G();for(const w in r){const I=r[w];for(const $ in I){const nt=I[$];for(const ut in nt)_(nt[ut].object),delete nt[ut];delete I[$]}delete r[w]}}function B(w){if(r[w.id]===void 0)return;const I=r[w.id];for(const $ in I){const nt=I[$];for(const ut in nt)_(nt[ut].object),delete nt[ut];delete I[$]}delete r[w.id]}function z(w){for(const I in r){const $=r[I];if($[w.id]===void 0)continue;const nt=$[w.id];for(const ut in nt)_(nt[ut].object),delete nt[ut];delete $[w.id]}}function G(){D(),d=!0,f!==c&&(f=c,v(f.object))}function D(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:h,reset:G,resetDefaultState:D,dispose:X,releaseStatesOfGeometry:B,releaseStatesOfProgram:z,initAttributes:R,enableAttribute:S,disableUnusedAttributes:F}}function mA(o,e,i){let r;function c(v){r=v}function f(v,_){o.drawArrays(r,v,_),i.update(_,r,1)}function d(v,_,m){m!==0&&(o.drawArraysInstanced(r,v,_,m),i.update(_,r,m))}function h(v,_,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,v,0,_,0,m);let E=0;for(let T=0;T<m;T++)E+=_[T];i.update(E,r,1)}function p(v,_,m,x){if(m===0)return;const E=e.get("WEBGL_multi_draw");if(E===null)for(let T=0;T<v.length;T++)d(v[T],_[T],x[T]);else{E.multiDrawArraysInstancedWEBGL(r,v,0,_,0,x,0,m);let T=0;for(let R=0;R<m;R++)T+=_[R]*x[R];i.update(T,r,1)}}this.setMode=c,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function gA(o,e,i,r){let c;function f(){if(c!==void 0)return c;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");c=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else c=0;return c}function d(z){return!(z!==Oi&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const G=z===_l&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Ca&&r.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ba&&!G)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=i.precision!==void 0?i.precision:"highp";const _=p(v);_!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",_,"instead."),v=_);const m=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),E=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),S=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),F=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),P=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),X=T>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:v,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:E,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:F,maxVaryings:P,maxFragmentUniforms:U,vertexTextures:X,maxSamples:B}}function vA(o){const e=this;let i=null,r=0,c=!1,f=!1;const d=new js,h=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const E=m.length!==0||x||r!==0||c;return c=x,r=m.length,E},this.beginShadows=function(){f=!0,_(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(m,x){i=_(m,x,0)},this.setState=function(m,x,E){const T=m.clippingPlanes,R=m.clipIntersection,S=m.clipShadows,y=o.get(m);if(!c||T===null||T.length===0||f&&!S)f?_(null):v();else{const F=f?0:r,P=F*4;let U=y.clippingState||null;p.value=U,U=_(T,x,P,E);for(let X=0;X!==P;++X)U[X]=i[X];y.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=F}};function v(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function _(m,x,E,T){const R=m!==null?m.length:0;let S=null;if(R!==0){if(S=p.value,T!==!0||S===null){const y=E+R*4,F=x.matrixWorldInverse;h.getNormalMatrix(F),(S===null||S.length<y)&&(S=new Float32Array(y));for(let P=0,U=E;P!==R;++P,U+=4)d.copy(m[P]).applyMatrix4(F,h),d.normal.toArray(S,U),S[U+3]=d.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,S}}function _A(o){let e=new WeakMap;function i(d,h){return h===Wh?d.mapping=so:h===Zh&&(d.mapping=ro),d}function r(d){if(d&&d.isTexture){const h=d.mapping;if(h===Wh||h===Zh)if(e.has(d)){const p=e.get(d).texture;return i(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const v=new E1(p.height);return v.fromEquirectangularTexture(o,d),e.set(d,v),d.addEventListener("dispose",c),i(v.texture,d.mapping)}else return null}}return d}function c(d){const h=d.target;h.removeEventListener("dispose",c);const p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function f(){e=new WeakMap}return{get:r,dispose:f}}const $r=4,N_=[.125,.215,.35,.446,.526,.582],qs=20,Dh=new Dx,D_=new de;let Uh=null,Lh=0,Oh=0,zh=!1;const Xs=(1+Math.sqrt(5))/2,Jr=1/Xs,U_=[new ot(-Xs,Jr,0),new ot(Xs,Jr,0),new ot(-Jr,0,Xs),new ot(Jr,0,Xs),new ot(0,Xs,-Jr),new ot(0,Xs,Jr),new ot(-1,1,-1),new ot(1,1,-1),new ot(-1,1,1),new ot(1,1,1)],xA=new ot;class L_{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,c=100,f={}){const{size:d=256,position:h=xA}=f;Uh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(d);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,c,p,h),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uh,Lh,Oh),this._renderer.xr.enabled=zh,e.scissorTest=!1,fu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===so||e.mapping===ro?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uh=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),zh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:_l,format:Oi,colorSpace:co,depthBuffer:!1},c=O_(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O_(e,i,r);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yA(f)),this._blurMaterial=SA(f,e,i)}return c}_compileMaterial(e){const i=new fn(this._lodPlanes[0],e);this._renderer.compile(i,Dh)}_sceneToCubeUV(e,i,r,c,f){const p=new fi(90,1,i,r),v=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],m=this._renderer,x=m.autoClear,E=m.toneMapping;m.getClearColor(D_),m.toneMapping=fs,m.autoClear=!1;const T=new Sx({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),R=new fn(new po,T);let S=!1;const y=e.background;y?y.isColor&&(T.color.copy(y),e.background=null,S=!0):(T.color.copy(D_),S=!0);for(let F=0;F<6;F++){const P=F%3;P===0?(p.up.set(0,v[F],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x+_[F],f.y,f.z)):P===1?(p.up.set(0,0,v[F]),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y+_[F],f.z)):(p.up.set(0,v[F],0),p.position.set(f.x,f.y,f.z),p.lookAt(f.x,f.y,f.z+_[F]));const U=this._cubeSize;fu(c,P*U,F>2?U:0,U,U),m.setRenderTarget(c),S&&m.render(R,p),m.render(e,p)}R.geometry.dispose(),R.material.dispose(),m.toneMapping=E,m.autoClear=x,e.background=y}_textureToCubeUV(e,i){const r=this._renderer,c=e.mapping===so||e.mapping===ro;c?(this._cubemapMaterial===null&&(this._cubemapMaterial=P_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=z_());const f=c?this._cubemapMaterial:this._equirectMaterial,d=new fn(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=e;const p=this._cubeSize;fu(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(d,Dh)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const c=this._lodPlanes.length;for(let f=1;f<c;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=U_[(c-f-1)%U_.length];this._blur(e,f-1,f,d,h)}i.autoClear=r}_blur(e,i,r,c,f){const d=this._pingPongRenderTarget;this._halfBlur(e,d,i,r,c,"latitudinal",f),this._halfBlur(d,e,r,r,c,"longitudinal",f)}_halfBlur(e,i,r,c,f,d,h){const p=this._renderer,v=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const _=3,m=new fn(this._lodPlanes[c],v),x=v.uniforms,E=this._sizeLods[r]-1,T=isFinite(f)?Math.PI/(2*E):2*Math.PI/(2*qs-1),R=f/T,S=isFinite(f)?1+Math.floor(_*R):qs;S>qs&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${qs}`);const y=[];let F=0;for(let z=0;z<qs;++z){const G=z/R,D=Math.exp(-G*G/2);y.push(D),z===0?F+=D:z<S&&(F+=2*D)}for(let z=0;z<y.length;z++)y[z]=y[z]/F;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=y,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:P}=this;x.dTheta.value=T,x.mipInt.value=P-r;const U=this._sizeLods[c],X=3*U*(c>P-$r?c-P+$r:0),B=4*(this._cubeSize-U);fu(i,X,B,3*U,2*U),p.setRenderTarget(i),p.render(m,Dh)}}function yA(o){const e=[],i=[],r=[];let c=o;const f=o-$r+1+N_.length;for(let d=0;d<f;d++){const h=Math.pow(2,c);i.push(h);let p=1/h;d>o-$r?p=N_[d-o+$r-1]:d===0&&(p=0),r.push(p);const v=1/(h-2),_=-v,m=1+v,x=[_,_,m,_,m,m,_,_,m,m,_,m],E=6,T=6,R=3,S=2,y=1,F=new Float32Array(R*T*E),P=new Float32Array(S*T*E),U=new Float32Array(y*T*E);for(let B=0;B<E;B++){const z=B%3*2/3-1,G=B>2?0:-1,D=[z,G,0,z+2/3,G,0,z+2/3,G+1,0,z,G,0,z+2/3,G+1,0,z,G+1,0];F.set(D,R*T*B),P.set(x,S*T*B);const w=[B,B,B,B,B,B];U.set(w,y*T*B)}const X=new ta;X.setAttribute("position",new Ji(F,R)),X.setAttribute("uv",new Ji(P,S)),X.setAttribute("faceIndex",new Ji(U,y)),e.push(X),c>$r&&c--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function O_(o,e,i){const r=new Js(o,e,i);return r.texture.mapping=Mu,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function fu(o,e,i,r,c){o.viewport.set(e,i,r,c),o.scissor.set(e,i,r,c)}function SA(o,e,i){const r=new Float32Array(qs),c=new ot(0,1,0);return new hs({name:"SphericalGaussianBlur",defines:{n:qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Bp(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function z_(){return new hs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bp(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function P_(){return new hs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function Bp(){return`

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
	`}function EA(o){let e=new WeakMap,i=null;function r(h){if(h&&h.isTexture){const p=h.mapping,v=p===Wh||p===Zh,_=p===so||p===ro;if(v||_){let m=e.get(h);const x=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new L_(o)),m=v?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{const E=h.image;return v&&E&&E.height>0||_&&E&&c(E)?(i===null&&(i=new L_(o)),m=v?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function c(h){let p=0;const v=6;for(let _=0;_<v;_++)h[_]!==void 0&&p++;return p===v}function f(h){const p=h.target;p.removeEventListener("dispose",f);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function MA(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let c;switch(r){case"WEBGL_depth_texture":c=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":c=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":c=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":c=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:c=o.getExtension(r)}return e[r]=c,c}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const c=i(r);return c===null&&ks("THREE.WebGLRenderer: "+r+" extension not supported."),c}}}function TA(o,e,i,r){const c={},f=new WeakMap;function d(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);x.removeEventListener("dispose",d),delete c[x.id];const E=f.get(x);E&&(e.remove(E),f.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function h(m,x){return c[x.id]===!0||(x.addEventListener("dispose",d),c[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const E in x)e.update(x[E],o.ARRAY_BUFFER)}function v(m){const x=[],E=m.index,T=m.attributes.position;let R=0;if(E!==null){const F=E.array;R=E.version;for(let P=0,U=F.length;P<U;P+=3){const X=F[P+0],B=F[P+1],z=F[P+2];x.push(X,B,B,z,z,X)}}else if(T!==void 0){const F=T.array;R=T.version;for(let P=0,U=F.length/3-1;P<U;P+=3){const X=P+0,B=P+1,z=P+2;x.push(X,B,B,z,z,X)}}else return;const S=new(vx(x)?Mx:Ex)(x,1);S.version=R;const y=f.get(m);y&&e.remove(y),f.set(m,S)}function _(m){const x=f.get(m);if(x){const E=m.index;E!==null&&x.version<E.version&&v(m)}else v(m);return f.get(m)}return{get:h,update:p,getWireframeAttribute:_}}function bA(o,e,i){let r;function c(x){r=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function p(x,E){o.drawElements(r,E,f,x*d),i.update(E,r,1)}function v(x,E,T){T!==0&&(o.drawElementsInstanced(r,E,f,x*d,T),i.update(E,r,T))}function _(x,E,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,E,0,f,x,0,T);let S=0;for(let y=0;y<T;y++)S+=E[y];i.update(S,r,1)}function m(x,E,T,R){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<x.length;y++)v(x[y]/d,E[y],R[y]);else{S.multiDrawElementsInstancedWEBGL(r,E,0,f,x,0,R,0,T);let y=0;for(let F=0;F<T;F++)y+=E[F]*R[F];i.update(y,r,1)}}this.setMode=c,this.setIndex=h,this.render=p,this.renderInstances=v,this.renderMultiDraw=_,this.renderMultiDrawInstances=m}function AA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(f,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(f/3);break;case o.LINES:i.lines+=h*(f/2);break;case o.LINE_STRIP:i.lines+=h*(f-1);break;case o.LINE_LOOP:i.lines+=h*f;break;case o.POINTS:i.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function c(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:c,update:r}}function RA(o,e,i){const r=new WeakMap,c=new en;function f(d,h,p){const v=d.morphTargetInfluences,_=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,m=_!==void 0?_.length:0;let x=r.get(h);if(x===void 0||x.count!==m){let w=function(){G.dispose(),r.delete(h),h.removeEventListener("dispose",w)};var E=w;x!==void 0&&x.texture.dispose();const T=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],F=h.morphAttributes.normal||[],P=h.morphAttributes.color||[];let U=0;T===!0&&(U=1),R===!0&&(U=2),S===!0&&(U=3);let X=h.attributes.position.count*U,B=1;X>e.maxTextureSize&&(B=Math.ceil(X/e.maxTextureSize),X=e.maxTextureSize);const z=new Float32Array(X*B*4*m),G=new _x(z,X,B,m);G.type=ba,G.needsUpdate=!0;const D=U*4;for(let I=0;I<m;I++){const $=y[I],nt=F[I],ut=P[I],ct=X*B*4*I;for(let k=0;k<$.count;k++){const it=k*D;T===!0&&(c.fromBufferAttribute($,k),z[ct+it+0]=c.x,z[ct+it+1]=c.y,z[ct+it+2]=c.z,z[ct+it+3]=0),R===!0&&(c.fromBufferAttribute(nt,k),z[ct+it+4]=c.x,z[ct+it+5]=c.y,z[ct+it+6]=c.z,z[ct+it+7]=0),S===!0&&(c.fromBufferAttribute(ut,k),z[ct+it+8]=c.x,z[ct+it+9]=c.y,z[ct+it+10]=c.z,z[ct+it+11]=ut.itemSize===4?c.w:1)}}x={count:m,texture:G,size:new Ue(X,B)},r.set(h,x),h.addEventListener("dispose",w)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let S=0;S<v.length;S++)T+=v[S];const R=h.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",v)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function CA(o,e,i,r){let c=new WeakMap;function f(p){const v=r.render.frame,_=p.geometry,m=e.get(p,_);if(c.get(m)!==v&&(e.update(m),c.set(m,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),c.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),c.set(p,v))),p.isSkinnedMesh){const x=p.skeleton;c.get(x)!==v&&(x.update(),c.set(x,v))}return m}function d(){c=new WeakMap}function h(p){const v=p.target;v.removeEventListener("dispose",h),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:f,dispose:d}}const zx=new Yn,F_=new wx(1,1),Px=new _x,Fx=new a1,Ix=new Ax,I_=[],B_=[],H_=new Float32Array(16),G_=new Float32Array(9),V_=new Float32Array(4);function mo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const c=e*i;let f=I_[c];if(f===void 0&&(f=new Float32Array(c),I_[c]=f),e!==0){r.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=i,o[d].toArray(f,h)}return f}function mn(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function gn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function Au(o,e){let i=B_[e];i===void 0&&(i=new Int32Array(e),B_[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function wA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function NA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2fv(this.addr,e),gn(i,e)}}function DA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(mn(i,e))return;o.uniform3fv(this.addr,e),gn(i,e)}}function UA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4fv(this.addr,e),gn(i,e)}}function LA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;V_.set(r),o.uniformMatrix2fv(this.addr,!1,V_),gn(i,r)}}function OA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;G_.set(r),o.uniformMatrix3fv(this.addr,!1,G_),gn(i,r)}}function zA(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(mn(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),gn(i,e)}else{if(mn(i,r))return;H_.set(r),o.uniformMatrix4fv(this.addr,!1,H_),gn(i,r)}}function PA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function FA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2iv(this.addr,e),gn(i,e)}}function IA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3iv(this.addr,e),gn(i,e)}}function BA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4iv(this.addr,e),gn(i,e)}}function HA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function GA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(mn(i,e))return;o.uniform2uiv(this.addr,e),gn(i,e)}}function VA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(mn(i,e))return;o.uniform3uiv(this.addr,e),gn(i,e)}}function kA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(mn(i,e))return;o.uniform4uiv(this.addr,e),gn(i,e)}}function jA(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c);let f;this.type===o.SAMPLER_2D_SHADOW?(F_.compareFunction=gx,f=F_):f=zx,i.setTexture2D(e||f,c)}function XA(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture3D(e||Fx,c)}function YA(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTextureCube(e||Ix,c)}function qA(o,e,i){const r=this.cache,c=i.allocateTextureUnit();r[0]!==c&&(o.uniform1i(this.addr,c),r[0]=c),i.setTexture2DArray(e||Px,c)}function WA(o){switch(o){case 5126:return wA;case 35664:return NA;case 35665:return DA;case 35666:return UA;case 35674:return LA;case 35675:return OA;case 35676:return zA;case 5124:case 35670:return PA;case 35667:case 35671:return FA;case 35668:case 35672:return IA;case 35669:case 35673:return BA;case 5125:return HA;case 36294:return GA;case 36295:return VA;case 36296:return kA;case 35678:case 36198:case 36298:case 36306:case 35682:return jA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return YA;case 36289:case 36303:case 36311:case 36292:return qA}}function ZA(o,e){o.uniform1fv(this.addr,e)}function KA(o,e){const i=mo(e,this.size,2);o.uniform2fv(this.addr,i)}function QA(o,e){const i=mo(e,this.size,3);o.uniform3fv(this.addr,i)}function JA(o,e){const i=mo(e,this.size,4);o.uniform4fv(this.addr,i)}function $A(o,e){const i=mo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function t2(o,e){const i=mo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function e2(o,e){const i=mo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function n2(o,e){o.uniform1iv(this.addr,e)}function i2(o,e){o.uniform2iv(this.addr,e)}function a2(o,e){o.uniform3iv(this.addr,e)}function s2(o,e){o.uniform4iv(this.addr,e)}function r2(o,e){o.uniform1uiv(this.addr,e)}function o2(o,e){o.uniform2uiv(this.addr,e)}function l2(o,e){o.uniform3uiv(this.addr,e)}function c2(o,e){o.uniform4uiv(this.addr,e)}function u2(o,e,i){const r=this.cache,c=e.length,f=Au(i,c);mn(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let d=0;d!==c;++d)i.setTexture2D(e[d]||zx,f[d])}function f2(o,e,i){const r=this.cache,c=e.length,f=Au(i,c);mn(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let d=0;d!==c;++d)i.setTexture3D(e[d]||Fx,f[d])}function d2(o,e,i){const r=this.cache,c=e.length,f=Au(i,c);mn(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let d=0;d!==c;++d)i.setTextureCube(e[d]||Ix,f[d])}function h2(o,e,i){const r=this.cache,c=e.length,f=Au(i,c);mn(r,f)||(o.uniform1iv(this.addr,f),gn(r,f));for(let d=0;d!==c;++d)i.setTexture2DArray(e[d]||Px,f[d])}function p2(o){switch(o){case 5126:return ZA;case 35664:return KA;case 35665:return QA;case 35666:return JA;case 35674:return $A;case 35675:return t2;case 35676:return e2;case 5124:case 35670:return n2;case 35667:case 35671:return i2;case 35668:case 35672:return a2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return o2;case 36295:return l2;case 36296:return c2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return h2}}class m2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=WA(i.type)}}class g2{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=p2(i.type)}}class v2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const c=this.seq;for(let f=0,d=c.length;f!==d;++f){const h=c[f];h.setValue(e,i[h.id],r)}}}const Ph=/(\w+)(\])?(\[|\.)?/g;function k_(o,e){o.seq.push(e),o.map[e.id]=e}function _2(o,e,i){const r=o.name,c=r.length;for(Ph.lastIndex=0;;){const f=Ph.exec(r),d=Ph.lastIndex;let h=f[1];const p=f[2]==="]",v=f[3];if(p&&(h=h|0),v===void 0||v==="["&&d+2===c){k_(i,v===void 0?new m2(h,o,e):new g2(h,o,e));break}else{let m=i.map[h];m===void 0&&(m=new v2(h),k_(i,m)),i=m}}}class _u{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const f=e.getActiveUniform(i,c),d=e.getUniformLocation(i,f.name);_2(f,d,this)}}setValue(e,i,r,c){const f=this.map[i];f!==void 0&&f.setValue(e,r,c)}setOptional(e,i,r){const c=i[r];c!==void 0&&this.setValue(e,r,c)}static upload(e,i,r,c){for(let f=0,d=i.length;f!==d;++f){const h=i[f],p=r[h.id];p.needsUpdate!==!1&&h.setValue(e,p.value,c)}}static seqWithValue(e,i){const r=[];for(let c=0,f=e.length;c!==f;++c){const d=e[c];d.id in i&&r.push(d)}return r}}function j_(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const x2=37297;let y2=0;function S2(o,e){const i=o.split(`
`),r=[],c=Math.max(e-6,0),f=Math.min(e+6,i.length);for(let d=c;d<f;d++){const h=d+1;r.push(`${h===e?">":" "} ${h}: ${i[d]}`)}return r.join(`
`)}const X_=new fe;function E2(o){De._getMatrix(X_,De.workingColorSpace,o);const e=`mat3( ${X_.elements.map(i=>i.toFixed(4))} )`;switch(De.getTransfer(o)){case xu:return[e,"LinearTransferOETF"];case He:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Y_(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),c=o.getShaderInfoLog(e).trim();if(r&&c==="")return"";const f=/ERROR: 0:(\d+)/.exec(c);if(f){const d=parseInt(f[1]);return i.toUpperCase()+`

`+c+`

`+S2(o.getShaderSource(e),d)}else return c}function M2(o,e){const i=E2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function T2(o,e){let i;switch(e){case DM:i="Linear";break;case UM:i="Reinhard";break;case LM:i="Cineon";break;case wp:i="ACESFilmic";break;case zM:i="AgX";break;case PM:i="Neutral";break;case OM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const du=new ot;function b2(){De.getLuminanceCoefficients(du);const o=du.x.toFixed(4),e=du.y.toFixed(4),i=du.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function R2(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function C2(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let c=0;c<r;c++){const f=o.getActiveAttrib(e,c),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),i[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return i}function gl(o){return o!==""}function q_(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function W_(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const w2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bp(o){return o.replace(w2,D2)}const N2=new Map;function D2(o,e){let i=he[e];if(i===void 0){const r=N2.get(e);if(r!==void 0)i=he[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return bp(i)}const U2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z_(o){return o.replace(U2,L2)}function L2(o,e,i,r){let c="";for(let f=parseInt(e);f<parseInt(i);f++)c+=r.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return c}function K_(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function O2(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===nx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===uM?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function z2(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case so:case ro:e="ENVMAP_TYPE_CUBE";break;case Mu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function P2(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ro:e="ENVMAP_MODE_REFRACTION";break}return e}function F2(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case ix:e="ENVMAP_BLENDING_MULTIPLY";break;case wM:e="ENVMAP_BLENDING_MIX";break;case NM:e="ENVMAP_BLENDING_ADD";break}return e}function I2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function B2(o,e,i,r){const c=o.getContext(),f=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=O2(i),v=z2(i),_=P2(i),m=F2(i),x=I2(i),E=A2(i),T=R2(f),R=c.createProgram();let S,y,F=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(S=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(gl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(gl).join(`
`),y.length>0&&(y+=`
`)):(S=[K_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+_:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),y=[K_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==fs?"#define TONE_MAPPING":"",i.toneMapping!==fs?he.tonemapping_pars_fragment:"",i.toneMapping!==fs?T2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,M2("linearToOutputTexel",i.outputColorSpace),b2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(gl).join(`
`)),d=bp(d),d=q_(d,i),d=W_(d,i),h=bp(h),h=q_(h,i),h=W_(h,i),d=Z_(d),h=Z_(h),i.isRawShaderMaterial!==!0&&(F=`#version 300 es
`,S=[E,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",i.glslVersion===l_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===l_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const P=F+S+d,U=F+y+h,X=j_(c,c.VERTEX_SHADER,P),B=j_(c,c.FRAGMENT_SHADER,U);c.attachShader(R,X),c.attachShader(R,B),i.index0AttributeName!==void 0?c.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&c.bindAttribLocation(R,0,"position"),c.linkProgram(R);function z(I){if(o.debug.checkShaderErrors){const $=c.getProgramInfoLog(R).trim(),nt=c.getShaderInfoLog(X).trim(),ut=c.getShaderInfoLog(B).trim();let ct=!0,k=!0;if(c.getProgramParameter(R,c.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(c,R,X,B);else{const it=Y_(c,X,"vertex"),W=Y_(c,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+c.getError()+" - VALIDATE_STATUS "+c.getProgramParameter(R,c.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+it+`
`+W)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(nt===""||ut==="")&&(k=!1);k&&(I.diagnostics={runnable:ct,programLog:$,vertexShader:{log:nt,prefix:S},fragmentShader:{log:ut,prefix:y}})}c.deleteShader(X),c.deleteShader(B),G=new _u(c,R),D=C2(c,R)}let G;this.getUniforms=function(){return G===void 0&&z(this),G};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=c.getProgramParameter(R,x2)),w},this.destroy=function(){r.releaseStatesOfProgram(this),c.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=y2++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=X,this.fragmentShader=B,this}let H2=0;class G2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,c=this._getShaderStage(i),f=this._getShaderStage(r),d=this._getShaderCacheForMaterial(e);return d.has(c)===!1&&(d.add(c),c.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new V2(e),i.set(e,r)),r}}class V2{constructor(e){this.id=H2++,this.code=e,this.usedTimes=0}}function k2(o,e,i,r,c,f,d){const h=new xx,p=new G2,v=new Set,_=[],m=c.logarithmicDepthBuffer,x=c.vertexTextures;let E=c.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(D){return v.add(D),D===0?"uv":`uv${D}`}function S(D,w,I,$,nt){const ut=$.fog,ct=nt.geometry,k=D.isMeshStandardMaterial?$.environment:null,it=(D.isMeshStandardMaterial?i:e).get(D.envMap||k),W=it&&it.mapping===Mu?it.image.height:null,_t=T[D.type];D.precision!==null&&(E=c.getMaxPrecision(D.precision),E!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",E,"instead."));const yt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,It=yt!==void 0?yt.length:0;let Ht=0;ct.morphAttributes.position!==void 0&&(Ht=1),ct.morphAttributes.normal!==void 0&&(Ht=2),ct.morphAttributes.color!==void 0&&(Ht=3);let Qt,N,K,gt;if(_t){const be=Wi[_t];Qt=be.vertexShader,N=be.fragmentShader}else Qt=D.vertexShader,N=D.fragmentShader,p.update(D),K=p.getVertexShaderID(D),gt=p.getFragmentShaderID(D);const dt=o.getRenderTarget(),bt=o.state.buffers.depth.getReversed(),jt=nt.isInstancedMesh===!0,Nt=nt.isBatchedMesh===!0,Rt=!!D.map,Bt=!!D.matcap,re=!!it,V=!!D.aoMap,dn=!!D.lightMap,se=!!D.bumpMap,Jt=!!D.normalMap,Ct=!!D.displacementMap,ye=!!D.emissiveMap,Yt=!!D.metalnessMap,L=!!D.roughnessMap,A=D.anisotropy>0,at=D.clearcoat>0,vt=D.dispersion>0,St=D.iridescence>0,mt=D.sheen>0,qt=D.transmission>0,Lt=A&&!!D.anisotropyMap,Pt=at&&!!D.clearcoatMap,ge=at&&!!D.clearcoatNormalMap,Mt=at&&!!D.clearcoatRoughnessMap,kt=St&&!!D.iridescenceMap,te=St&&!!D.iridescenceThicknessMap,ne=mt&&!!D.sheenColorMap,Vt=mt&&!!D.sheenRoughnessMap,me=!!D.specularMap,le=!!D.specularColorMap,Ie=!!D.specularIntensityMap,j=qt&&!!D.transmissionMap,Ot=qt&&!!D.thicknessMap,ft=!!D.gradientMap,xt=!!D.alphaMap,zt=D.alphaTest>0,Ft=!!D.alphaHash,oe=!!D.extensions;let Ze=fs;D.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ze=o.toneMapping);const vn={shaderID:_t,shaderType:D.type,shaderName:D.name,vertexShader:Qt,fragmentShader:N,defines:D.defines,customVertexShaderID:K,customFragmentShaderID:gt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:E,batching:Nt,batchingColor:Nt&&nt._colorsTexture!==null,instancing:jt,instancingColor:jt&&nt.instanceColor!==null,instancingMorph:jt&&nt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:co,alphaToCoverage:!!D.alphaToCoverage,map:Rt,matcap:Bt,envMap:re,envMapMode:re&&it.mapping,envMapCubeUVHeight:W,aoMap:V,lightMap:dn,bumpMap:se,normalMap:Jt,displacementMap:x&&Ct,emissiveMap:ye,normalMapObjectSpace:Jt&&D.normalMapType===HM,normalMapTangentSpace:Jt&&D.normalMapType===mx,metalnessMap:Yt,roughnessMap:L,anisotropy:A,anisotropyMap:Lt,clearcoat:at,clearcoatMap:Pt,clearcoatNormalMap:ge,clearcoatRoughnessMap:Mt,dispersion:vt,iridescence:St,iridescenceMap:kt,iridescenceThicknessMap:te,sheen:mt,sheenColorMap:ne,sheenRoughnessMap:Vt,specularMap:me,specularColorMap:le,specularIntensityMap:Ie,transmission:qt,transmissionMap:j,thicknessMap:Ot,gradientMap:ft,opaque:D.transparent===!1&&D.blending===to&&D.alphaToCoverage===!1,alphaMap:xt,alphaTest:zt,alphaHash:Ft,combine:D.combine,mapUv:Rt&&R(D.map.channel),aoMapUv:V&&R(D.aoMap.channel),lightMapUv:dn&&R(D.lightMap.channel),bumpMapUv:se&&R(D.bumpMap.channel),normalMapUv:Jt&&R(D.normalMap.channel),displacementMapUv:Ct&&R(D.displacementMap.channel),emissiveMapUv:ye&&R(D.emissiveMap.channel),metalnessMapUv:Yt&&R(D.metalnessMap.channel),roughnessMapUv:L&&R(D.roughnessMap.channel),anisotropyMapUv:Lt&&R(D.anisotropyMap.channel),clearcoatMapUv:Pt&&R(D.clearcoatMap.channel),clearcoatNormalMapUv:ge&&R(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&R(D.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&R(D.iridescenceMap.channel),iridescenceThicknessMapUv:te&&R(D.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&R(D.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&R(D.sheenRoughnessMap.channel),specularMapUv:me&&R(D.specularMap.channel),specularColorMapUv:le&&R(D.specularColorMap.channel),specularIntensityMapUv:Ie&&R(D.specularIntensityMap.channel),transmissionMapUv:j&&R(D.transmissionMap.channel),thicknessMapUv:Ot&&R(D.thicknessMap.channel),alphaMapUv:xt&&R(D.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Jt||A),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:nt.isPoints===!0&&!!ct.attributes.uv&&(Rt||xt),fog:!!ut,useFog:D.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:bt,skinning:nt.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Ht,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&I.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Rt&&D.map.isVideoTexture===!0&&De.getTransfer(D.map.colorSpace)===He,decodeVideoTextureEmissive:ye&&D.emissiveMap.isVideoTexture===!0&&De.getTransfer(D.emissiveMap.colorSpace)===He,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Zi,flipSided:D.side===ti,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:oe&&D.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&D.extensions.multiDraw===!0||Nt)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return vn.vertexUv1s=v.has(1),vn.vertexUv2s=v.has(2),vn.vertexUv3s=v.has(3),v.clear(),vn}function y(D){const w=[];if(D.shaderID?w.push(D.shaderID):(w.push(D.customVertexShaderID),w.push(D.customFragmentShaderID)),D.defines!==void 0)for(const I in D.defines)w.push(I),w.push(D.defines[I]);return D.isRawShaderMaterial===!1&&(F(w,D),P(w,D),w.push(o.outputColorSpace)),w.push(D.customProgramCacheKey),w.join()}function F(D,w){D.push(w.precision),D.push(w.outputColorSpace),D.push(w.envMapMode),D.push(w.envMapCubeUVHeight),D.push(w.mapUv),D.push(w.alphaMapUv),D.push(w.lightMapUv),D.push(w.aoMapUv),D.push(w.bumpMapUv),D.push(w.normalMapUv),D.push(w.displacementMapUv),D.push(w.emissiveMapUv),D.push(w.metalnessMapUv),D.push(w.roughnessMapUv),D.push(w.anisotropyMapUv),D.push(w.clearcoatMapUv),D.push(w.clearcoatNormalMapUv),D.push(w.clearcoatRoughnessMapUv),D.push(w.iridescenceMapUv),D.push(w.iridescenceThicknessMapUv),D.push(w.sheenColorMapUv),D.push(w.sheenRoughnessMapUv),D.push(w.specularMapUv),D.push(w.specularColorMapUv),D.push(w.specularIntensityMapUv),D.push(w.transmissionMapUv),D.push(w.thicknessMapUv),D.push(w.combine),D.push(w.fogExp2),D.push(w.sizeAttenuation),D.push(w.morphTargetsCount),D.push(w.morphAttributeCount),D.push(w.numDirLights),D.push(w.numPointLights),D.push(w.numSpotLights),D.push(w.numSpotLightMaps),D.push(w.numHemiLights),D.push(w.numRectAreaLights),D.push(w.numDirLightShadows),D.push(w.numPointLightShadows),D.push(w.numSpotLightShadows),D.push(w.numSpotLightShadowsWithMaps),D.push(w.numLightProbes),D.push(w.shadowMapType),D.push(w.toneMapping),D.push(w.numClippingPlanes),D.push(w.numClipIntersection),D.push(w.depthPacking)}function P(D,w){h.disableAll(),w.supportsVertexTextures&&h.enable(0),w.instancing&&h.enable(1),w.instancingColor&&h.enable(2),w.instancingMorph&&h.enable(3),w.matcap&&h.enable(4),w.envMap&&h.enable(5),w.normalMapObjectSpace&&h.enable(6),w.normalMapTangentSpace&&h.enable(7),w.clearcoat&&h.enable(8),w.iridescence&&h.enable(9),w.alphaTest&&h.enable(10),w.vertexColors&&h.enable(11),w.vertexAlphas&&h.enable(12),w.vertexUv1s&&h.enable(13),w.vertexUv2s&&h.enable(14),w.vertexUv3s&&h.enable(15),w.vertexTangents&&h.enable(16),w.anisotropy&&h.enable(17),w.alphaHash&&h.enable(18),w.batching&&h.enable(19),w.dispersion&&h.enable(20),w.batchingColor&&h.enable(21),D.push(h.mask),h.disableAll(),w.fog&&h.enable(0),w.useFog&&h.enable(1),w.flatShading&&h.enable(2),w.logarithmicDepthBuffer&&h.enable(3),w.reverseDepthBuffer&&h.enable(4),w.skinning&&h.enable(5),w.morphTargets&&h.enable(6),w.morphNormals&&h.enable(7),w.morphColors&&h.enable(8),w.premultipliedAlpha&&h.enable(9),w.shadowMapEnabled&&h.enable(10),w.doubleSided&&h.enable(11),w.flipSided&&h.enable(12),w.useDepthPacking&&h.enable(13),w.dithering&&h.enable(14),w.transmission&&h.enable(15),w.sheen&&h.enable(16),w.opaque&&h.enable(17),w.pointsUvs&&h.enable(18),w.decodeVideoTexture&&h.enable(19),w.decodeVideoTextureEmissive&&h.enable(20),w.alphaToCoverage&&h.enable(21),D.push(h.mask)}function U(D){const w=T[D.type];let I;if(w){const $=Wi[w];I=_1.clone($.uniforms)}else I=D.uniforms;return I}function X(D,w){let I;for(let $=0,nt=_.length;$<nt;$++){const ut=_[$];if(ut.cacheKey===w){I=ut,++I.usedTimes;break}}return I===void 0&&(I=new B2(o,w,D,f),_.push(I)),I}function B(D){if(--D.usedTimes===0){const w=_.indexOf(D);_[w]=_[_.length-1],_.pop(),D.destroy()}}function z(D){p.remove(D)}function G(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:U,acquireProgram:X,releaseProgram:B,releaseShaderCache:z,programs:_,dispose:G}}function j2(){let o=new WeakMap;function e(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function r(d){o.delete(d)}function c(d,h,p){o.get(d)[h]=p}function f(){o=new WeakMap}return{has:e,get:i,remove:r,update:c,dispose:f}}function X2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Q_(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function J_(){const o=[];let e=0;const i=[],r=[],c=[];function f(){e=0,i.length=0,r.length=0,c.length=0}function d(m,x,E,T,R,S){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:x,material:E,groupOrder:T,renderOrder:m.renderOrder,z:R,group:S},o[e]=y):(y.id=m.id,y.object=m,y.geometry=x,y.material=E,y.groupOrder=T,y.renderOrder=m.renderOrder,y.z=R,y.group=S),e++,y}function h(m,x,E,T,R,S){const y=d(m,x,E,T,R,S);E.transmission>0?r.push(y):E.transparent===!0?c.push(y):i.push(y)}function p(m,x,E,T,R,S){const y=d(m,x,E,T,R,S);E.transmission>0?r.unshift(y):E.transparent===!0?c.unshift(y):i.unshift(y)}function v(m,x){i.length>1&&i.sort(m||X2),r.length>1&&r.sort(x||Q_),c.length>1&&c.sort(x||Q_)}function _(){for(let m=e,x=o.length;m<x;m++){const E=o[m];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:i,transmissive:r,transparent:c,init:f,push:h,unshift:p,finish:_,sort:v}}function Y2(){let o=new WeakMap;function e(r,c){const f=o.get(r);let d;return f===void 0?(d=new J_,o.set(r,[d])):c>=f.length?(d=new J_,f.push(d)):d=f[c],d}function i(){o=new WeakMap}return{get:e,dispose:i}}function q2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new ot,color:new de};break;case"SpotLight":i={position:new ot,direction:new ot,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ot,color:new de,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ot,skyColor:new de,groundColor:new de};break;case"RectAreaLight":i={color:new de,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return o[e.id]=i,i}}}function W2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let Z2=0;function K2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Q2(o){const e=new q2,i=W2(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)r.probe.push(new ot);const c=new ot,f=new nn,d=new nn;function h(v){let _=0,m=0,x=0;for(let D=0;D<9;D++)r.probe[D].set(0,0,0);let E=0,T=0,R=0,S=0,y=0,F=0,P=0,U=0,X=0,B=0,z=0;v.sort(K2);for(let D=0,w=v.length;D<w;D++){const I=v[D],$=I.color,nt=I.intensity,ut=I.distance,ct=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)_+=$.r*nt,m+=$.g*nt,x+=$.b*nt;else if(I.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(I.sh.coefficients[k],nt);z++}else if(I.isDirectionalLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const it=I.shadow,W=i.get(I);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,r.directionalShadow[E]=W,r.directionalShadowMap[E]=ct,r.directionalShadowMatrix[E]=I.shadow.matrix,F++}r.directional[E]=k,E++}else if(I.isSpotLight){const k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy($).multiplyScalar(nt),k.distance=ut,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,r.spot[R]=k;const it=I.shadow;if(I.map&&(r.spotLightMap[X]=I.map,X++,it.updateMatrices(I),I.castShadow&&B++),r.spotLightMatrix[R]=it.matrix,I.castShadow){const W=i.get(I);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,r.spotShadow[R]=W,r.spotShadowMap[R]=ct,U++}R++}else if(I.isRectAreaLight){const k=e.get(I);k.color.copy($).multiplyScalar(nt),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),r.rectArea[S]=k,S++}else if(I.isPointLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){const it=I.shadow,W=i.get(I);W.shadowIntensity=it.intensity,W.shadowBias=it.bias,W.shadowNormalBias=it.normalBias,W.shadowRadius=it.radius,W.shadowMapSize=it.mapSize,W.shadowCameraNear=it.camera.near,W.shadowCameraFar=it.camera.far,r.pointShadow[T]=W,r.pointShadowMap[T]=ct,r.pointShadowMatrix[T]=I.shadow.matrix,P++}r.point[T]=k,T++}else if(I.isHemisphereLight){const k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(nt),k.groundColor.copy(I.groundColor).multiplyScalar(nt),r.hemi[y]=k,y++}}S>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ut.LTC_FLOAT_1,r.rectAreaLTC2=Ut.LTC_FLOAT_2):(r.rectAreaLTC1=Ut.LTC_HALF_1,r.rectAreaLTC2=Ut.LTC_HALF_2)),r.ambient[0]=_,r.ambient[1]=m,r.ambient[2]=x;const G=r.hash;(G.directionalLength!==E||G.pointLength!==T||G.spotLength!==R||G.rectAreaLength!==S||G.hemiLength!==y||G.numDirectionalShadows!==F||G.numPointShadows!==P||G.numSpotShadows!==U||G.numSpotMaps!==X||G.numLightProbes!==z)&&(r.directional.length=E,r.spot.length=R,r.rectArea.length=S,r.point.length=T,r.hemi.length=y,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.pointShadow.length=P,r.pointShadowMap.length=P,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=F,r.pointShadowMatrix.length=P,r.spotLightMatrix.length=U+X-B,r.spotLightMap.length=X,r.numSpotLightShadowsWithMaps=B,r.numLightProbes=z,G.directionalLength=E,G.pointLength=T,G.spotLength=R,G.rectAreaLength=S,G.hemiLength=y,G.numDirectionalShadows=F,G.numPointShadows=P,G.numSpotShadows=U,G.numSpotMaps=X,G.numLightProbes=z,r.version=Z2++)}function p(v,_){let m=0,x=0,E=0,T=0,R=0;const S=_.matrixWorldInverse;for(let y=0,F=v.length;y<F;y++){const P=v[y];if(P.isDirectionalLight){const U=r.directional[m];U.direction.setFromMatrixPosition(P.matrixWorld),c.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(c),U.direction.transformDirection(S),m++}else if(P.isSpotLight){const U=r.spot[E];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),U.direction.setFromMatrixPosition(P.matrixWorld),c.setFromMatrixPosition(P.target.matrixWorld),U.direction.sub(c),U.direction.transformDirection(S),E++}else if(P.isRectAreaLight){const U=r.rectArea[T];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),d.identity(),f.copy(P.matrixWorld),f.premultiply(S),d.extractRotation(f),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),U.halfWidth.applyMatrix4(d),U.halfHeight.applyMatrix4(d),T++}else if(P.isPointLight){const U=r.point[x];U.position.setFromMatrixPosition(P.matrixWorld),U.position.applyMatrix4(S),x++}else if(P.isHemisphereLight){const U=r.hemi[R];U.direction.setFromMatrixPosition(P.matrixWorld),U.direction.transformDirection(S),R++}}}return{setup:h,setupView:p,state:r}}function $_(o){const e=new Q2(o),i=[],r=[];function c(_){v.camera=_,i.length=0,r.length=0}function f(_){i.push(_)}function d(_){r.push(_)}function h(){e.setup(i)}function p(_){e.setupView(i,_)}const v={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:c,state:v,setupLights:h,setupLightsView:p,pushLight:f,pushShadow:d}}function J2(o){let e=new WeakMap;function i(c,f=0){const d=e.get(c);let h;return d===void 0?(h=new $_(o),e.set(c,[h])):f>=d.length?(h=new $_(o),d.push(h)):h=d[f],h}function r(){e=new WeakMap}return{get:i,dispose:r}}const $2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tR=`uniform sampler2D shadow_pass;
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
}`;function eR(o,e,i){let r=new Ip;const c=new Ue,f=new Ue,d=new en,h=new A1({depthPacking:BM}),p=new R1,v={},_=i.maxTextureSize,m={[ds]:ti,[ti]:ds,[Zi]:Zi},x=new hs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:$2,fragmentShader:tR}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const T=new ta;T.setAttribute("position",new Ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new fn(T,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nx;let y=this.type;this.render=function(B,z,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||B.length===0)return;const D=o.getRenderTarget(),w=o.getActiveCubeFace(),I=o.getActiveMipmapLevel(),$=o.state;$.setBlending(us),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const nt=y!==Ta&&this.type===Ta,ut=y===Ta&&this.type!==Ta;for(let ct=0,k=B.length;ct<k;ct++){const it=B[ct],W=it.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;c.copy(W.mapSize);const _t=W.getFrameExtents();if(c.multiply(_t),f.copy(W.mapSize),(c.x>_||c.y>_)&&(c.x>_&&(f.x=Math.floor(_/_t.x),c.x=f.x*_t.x,W.mapSize.x=f.x),c.y>_&&(f.y=Math.floor(_/_t.y),c.y=f.y*_t.y,W.mapSize.y=f.y)),W.map===null||nt===!0||ut===!0){const It=this.type!==Ta?{minFilter:zi,magFilter:zi}:{};W.map!==null&&W.map.dispose(),W.map=new Js(c.x,c.y,It),W.map.texture.name=it.name+".shadowMap",W.camera.updateProjectionMatrix()}o.setRenderTarget(W.map),o.clear();const yt=W.getViewportCount();for(let It=0;It<yt;It++){const Ht=W.getViewport(It);d.set(f.x*Ht.x,f.y*Ht.y,f.x*Ht.z,f.y*Ht.w),$.viewport(d),W.updateMatrices(it,It),r=W.getFrustum(),U(z,G,W.camera,it,this.type)}W.isPointLightShadow!==!0&&this.type===Ta&&F(W,G),W.needsUpdate=!1}y=this.type,S.needsUpdate=!1,o.setRenderTarget(D,w,I)};function F(B,z){const G=e.update(R);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,E.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new Js(c.x,c.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(z,null,G,x,R,null),E.uniforms.shadow_pass.value=B.mapPass.texture,E.uniforms.resolution.value=B.mapSize,E.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(z,null,G,E,R,null)}function P(B,z,G,D){let w=null;const I=G.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(I!==void 0)w=I;else if(w=G.isPointLight===!0?p:h,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const $=w.uuid,nt=z.uuid;let ut=v[$];ut===void 0&&(ut={},v[$]=ut);let ct=ut[nt];ct===void 0&&(ct=w.clone(),ut[nt]=ct,z.addEventListener("dispose",X)),w=ct}if(w.visible=z.visible,w.wireframe=z.wireframe,D===Ta?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:m[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,G.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const $=o.properties.get(w);$.light=G}return w}function U(B,z,G,D,w){if(B.visible===!1)return;if(B.layers.test(z.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&w===Ta)&&(!B.frustumCulled||r.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,B.matrixWorld);const nt=e.update(B),ut=B.material;if(Array.isArray(ut)){const ct=nt.groups;for(let k=0,it=ct.length;k<it;k++){const W=ct[k],_t=ut[W.materialIndex];if(_t&&_t.visible){const yt=P(B,_t,D,w);B.onBeforeShadow(o,B,z,G,nt,yt,W),o.renderBufferDirect(G,null,nt,yt,B,W),B.onAfterShadow(o,B,z,G,nt,yt,W)}}}else if(ut.visible){const ct=P(B,ut,D,w);B.onBeforeShadow(o,B,z,G,nt,ct,null),o.renderBufferDirect(G,null,nt,ct,B,null),B.onAfterShadow(o,B,z,G,nt,ct,null)}}const $=B.children;for(let nt=0,ut=$.length;nt<ut;nt++)U($[nt],z,G,D,w)}function X(B){B.target.removeEventListener("dispose",X);for(const G in v){const D=v[G],w=B.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}const nR={[Gh]:Vh,[kh]:Yh,[jh]:qh,[ao]:Xh,[Vh]:Gh,[Yh]:kh,[qh]:jh,[Xh]:ao};function iR(o,e){function i(){let j=!1;const Ot=new en;let ft=null;const xt=new en(0,0,0,0);return{setMask:function(zt){ft!==zt&&!j&&(o.colorMask(zt,zt,zt,zt),ft=zt)},setLocked:function(zt){j=zt},setClear:function(zt,Ft,oe,Ze,vn){vn===!0&&(zt*=Ze,Ft*=Ze,oe*=Ze),Ot.set(zt,Ft,oe,Ze),xt.equals(Ot)===!1&&(o.clearColor(zt,Ft,oe,Ze),xt.copy(Ot))},reset:function(){j=!1,ft=null,xt.set(-1,0,0,0)}}}function r(){let j=!1,Ot=!1,ft=null,xt=null,zt=null;return{setReversed:function(Ft){if(Ot!==Ft){const oe=e.get("EXT_clip_control");Ot?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const Ze=zt;zt=null,this.setClear(Ze)}Ot=Ft},getReversed:function(){return Ot},setTest:function(Ft){Ft?dt(o.DEPTH_TEST):bt(o.DEPTH_TEST)},setMask:function(Ft){ft!==Ft&&!j&&(o.depthMask(Ft),ft=Ft)},setFunc:function(Ft){if(Ot&&(Ft=nR[Ft]),xt!==Ft){switch(Ft){case Gh:o.depthFunc(o.NEVER);break;case Vh:o.depthFunc(o.ALWAYS);break;case kh:o.depthFunc(o.LESS);break;case ao:o.depthFunc(o.LEQUAL);break;case jh:o.depthFunc(o.EQUAL);break;case Xh:o.depthFunc(o.GEQUAL);break;case Yh:o.depthFunc(o.GREATER);break;case qh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=Ft}},setLocked:function(Ft){j=Ft},setClear:function(Ft){zt!==Ft&&(Ot&&(Ft=1-Ft),o.clearDepth(Ft),zt=Ft)},reset:function(){j=!1,ft=null,xt=null,zt=null,Ot=!1}}}function c(){let j=!1,Ot=null,ft=null,xt=null,zt=null,Ft=null,oe=null,Ze=null,vn=null;return{setTest:function(be){j||(be?dt(o.STENCIL_TEST):bt(o.STENCIL_TEST))},setMask:function(be){Ot!==be&&!j&&(o.stencilMask(be),Ot=be)},setFunc:function(be,qe,_n){(ft!==be||xt!==qe||zt!==_n)&&(o.stencilFunc(be,qe,_n),ft=be,xt=qe,zt=_n)},setOp:function(be,qe,_n){(Ft!==be||oe!==qe||Ze!==_n)&&(o.stencilOp(be,qe,_n),Ft=be,oe=qe,Ze=_n)},setLocked:function(be){j=be},setClear:function(be){vn!==be&&(o.clearStencil(be),vn=be)},reset:function(){j=!1,Ot=null,ft=null,xt=null,zt=null,Ft=null,oe=null,Ze=null,vn=null}}}const f=new i,d=new r,h=new c,p=new WeakMap,v=new WeakMap;let _={},m={},x=new WeakMap,E=[],T=null,R=!1,S=null,y=null,F=null,P=null,U=null,X=null,B=null,z=new de(0,0,0),G=0,D=!1,w=null,I=null,$=null,nt=null,ut=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,it=0;const W=o.getParameter(o.VERSION);W.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=it>=1):W.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=it>=2);let _t=null,yt={};const It=o.getParameter(o.SCISSOR_BOX),Ht=o.getParameter(o.VIEWPORT),Qt=new en().fromArray(It),N=new en().fromArray(Ht);function K(j,Ot,ft,xt){const zt=new Uint8Array(4),Ft=o.createTexture();o.bindTexture(j,Ft),o.texParameteri(j,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(j,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ft;oe++)j===o.TEXTURE_3D||j===o.TEXTURE_2D_ARRAY?o.texImage3D(Ot,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,zt):o.texImage2D(Ot+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,zt);return Ft}const gt={};gt[o.TEXTURE_2D]=K(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=K(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=K(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=K(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),dt(o.DEPTH_TEST),d.setFunc(ao),se(!1),Jt(n_),dt(o.CULL_FACE),V(us);function dt(j){_[j]!==!0&&(o.enable(j),_[j]=!0)}function bt(j){_[j]!==!1&&(o.disable(j),_[j]=!1)}function jt(j,Ot){return m[j]!==Ot?(o.bindFramebuffer(j,Ot),m[j]=Ot,j===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Ot),j===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Ot),!0):!1}function Nt(j,Ot){let ft=E,xt=!1;if(j){ft=x.get(Ot),ft===void 0&&(ft=[],x.set(Ot,ft));const zt=j.textures;if(ft.length!==zt.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Ft=0,oe=zt.length;Ft<oe;Ft++)ft[Ft]=o.COLOR_ATTACHMENT0+Ft;ft.length=zt.length,xt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,xt=!0);xt&&o.drawBuffers(ft)}function Rt(j){return T!==j?(o.useProgram(j),T=j,!0):!1}const Bt={[Ys]:o.FUNC_ADD,[dM]:o.FUNC_SUBTRACT,[hM]:o.FUNC_REVERSE_SUBTRACT};Bt[pM]=o.MIN,Bt[mM]=o.MAX;const re={[gM]:o.ZERO,[vM]:o.ONE,[_M]:o.SRC_COLOR,[Bh]:o.SRC_ALPHA,[TM]:o.SRC_ALPHA_SATURATE,[EM]:o.DST_COLOR,[yM]:o.DST_ALPHA,[xM]:o.ONE_MINUS_SRC_COLOR,[Hh]:o.ONE_MINUS_SRC_ALPHA,[MM]:o.ONE_MINUS_DST_COLOR,[SM]:o.ONE_MINUS_DST_ALPHA,[bM]:o.CONSTANT_COLOR,[AM]:o.ONE_MINUS_CONSTANT_COLOR,[RM]:o.CONSTANT_ALPHA,[CM]:o.ONE_MINUS_CONSTANT_ALPHA};function V(j,Ot,ft,xt,zt,Ft,oe,Ze,vn,be){if(j===us){R===!0&&(bt(o.BLEND),R=!1);return}if(R===!1&&(dt(o.BLEND),R=!0),j!==fM){if(j!==S||be!==D){if((y!==Ys||U!==Ys)&&(o.blendEquation(o.FUNC_ADD),y=Ys,U=Ys),be)switch(j){case to:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case i_:o.blendFunc(o.ONE,o.ONE);break;case a_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case s_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case to:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case i_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case a_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case s_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}F=null,P=null,X=null,B=null,z.set(0,0,0),G=0,S=j,D=be}return}zt=zt||Ot,Ft=Ft||ft,oe=oe||xt,(Ot!==y||zt!==U)&&(o.blendEquationSeparate(Bt[Ot],Bt[zt]),y=Ot,U=zt),(ft!==F||xt!==P||Ft!==X||oe!==B)&&(o.blendFuncSeparate(re[ft],re[xt],re[Ft],re[oe]),F=ft,P=xt,X=Ft,B=oe),(Ze.equals(z)===!1||vn!==G)&&(o.blendColor(Ze.r,Ze.g,Ze.b,vn),z.copy(Ze),G=vn),S=j,D=!1}function dn(j,Ot){j.side===Zi?bt(o.CULL_FACE):dt(o.CULL_FACE);let ft=j.side===ti;Ot&&(ft=!ft),se(ft),j.blending===to&&j.transparent===!1?V(us):V(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),d.setFunc(j.depthFunc),d.setTest(j.depthTest),d.setMask(j.depthWrite),f.setMask(j.colorWrite);const xt=j.stencilWrite;h.setTest(xt),xt&&(h.setMask(j.stencilWriteMask),h.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),h.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),ye(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):bt(o.SAMPLE_ALPHA_TO_COVERAGE)}function se(j){w!==j&&(j?o.frontFace(o.CW):o.frontFace(o.CCW),w=j)}function Jt(j){j!==lM?(dt(o.CULL_FACE),j!==I&&(j===n_?o.cullFace(o.BACK):j===cM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):bt(o.CULL_FACE),I=j}function Ct(j){j!==$&&(k&&o.lineWidth(j),$=j)}function ye(j,Ot,ft){j?(dt(o.POLYGON_OFFSET_FILL),(nt!==Ot||ut!==ft)&&(o.polygonOffset(Ot,ft),nt=Ot,ut=ft)):bt(o.POLYGON_OFFSET_FILL)}function Yt(j){j?dt(o.SCISSOR_TEST):bt(o.SCISSOR_TEST)}function L(j){j===void 0&&(j=o.TEXTURE0+ct-1),_t!==j&&(o.activeTexture(j),_t=j)}function A(j,Ot,ft){ft===void 0&&(_t===null?ft=o.TEXTURE0+ct-1:ft=_t);let xt=yt[ft];xt===void 0&&(xt={type:void 0,texture:void 0},yt[ft]=xt),(xt.type!==j||xt.texture!==Ot)&&(_t!==ft&&(o.activeTexture(ft),_t=ft),o.bindTexture(j,Ot||gt[j]),xt.type=j,xt.texture=Ot)}function at(){const j=yt[_t];j!==void 0&&j.type!==void 0&&(o.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function vt(){try{o.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function St(){try{o.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function mt(){try{o.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function qt(){try{o.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Pt(){try{o.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ge(){try{o.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Mt(){try{o.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function kt(){try{o.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function te(){try{o.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ne(j){Qt.equals(j)===!1&&(o.scissor(j.x,j.y,j.z,j.w),Qt.copy(j))}function Vt(j){N.equals(j)===!1&&(o.viewport(j.x,j.y,j.z,j.w),N.copy(j))}function me(j,Ot){let ft=v.get(Ot);ft===void 0&&(ft=new WeakMap,v.set(Ot,ft));let xt=ft.get(j);xt===void 0&&(xt=o.getUniformBlockIndex(Ot,j.name),ft.set(j,xt))}function le(j,Ot){const xt=v.get(Ot).get(j);p.get(Ot)!==xt&&(o.uniformBlockBinding(Ot,xt,j.__bindingPointIndex),p.set(Ot,xt))}function Ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},_t=null,yt={},m={},x=new WeakMap,E=[],T=null,R=!1,S=null,y=null,F=null,P=null,U=null,X=null,B=null,z=new de(0,0,0),G=0,D=!1,w=null,I=null,$=null,nt=null,ut=null,Qt.set(0,0,o.canvas.width,o.canvas.height),N.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:dt,disable:bt,bindFramebuffer:jt,drawBuffers:Nt,useProgram:Rt,setBlending:V,setMaterial:dn,setFlipSided:se,setCullFace:Jt,setLineWidth:Ct,setPolygonOffset:ye,setScissorTest:Yt,activeTexture:L,bindTexture:A,unbindTexture:at,compressedTexImage2D:vt,compressedTexImage3D:St,texImage2D:kt,texImage3D:te,updateUBOMapping:me,uniformBlockBinding:le,texStorage2D:ge,texStorage3D:Mt,texSubImage2D:mt,texSubImage3D:qt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Pt,scissor:ne,viewport:Vt,reset:Ie}}function aR(o,e,i,r,c,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Ue,_=new WeakMap;let m;const x=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,A){return E?new OffscreenCanvas(L,A):Su("canvas")}function R(L,A,at){let vt=1;const St=Yt(L);if((St.width>at||St.height>at)&&(vt=at/Math.max(St.width,St.height)),vt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const mt=Math.floor(vt*St.width),qt=Math.floor(vt*St.height);m===void 0&&(m=T(mt,qt));const Lt=A?T(mt,qt):m;return Lt.width=mt,Lt.height=qt,Lt.getContext("2d").drawImage(L,0,0,mt,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+St.width+"x"+St.height+") to ("+mt+"x"+qt+")."),Lt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+St.width+"x"+St.height+")."),L;return L}function S(L){return L.generateMipmaps}function y(L){o.generateMipmap(L)}function F(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function P(L,A,at,vt,St=!1){if(L!==null){if(o[L]!==void 0)return o[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let mt=A;if(A===o.RED&&(at===o.FLOAT&&(mt=o.R32F),at===o.HALF_FLOAT&&(mt=o.R16F),at===o.UNSIGNED_BYTE&&(mt=o.R8)),A===o.RED_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.R8UI),at===o.UNSIGNED_SHORT&&(mt=o.R16UI),at===o.UNSIGNED_INT&&(mt=o.R32UI),at===o.BYTE&&(mt=o.R8I),at===o.SHORT&&(mt=o.R16I),at===o.INT&&(mt=o.R32I)),A===o.RG&&(at===o.FLOAT&&(mt=o.RG32F),at===o.HALF_FLOAT&&(mt=o.RG16F),at===o.UNSIGNED_BYTE&&(mt=o.RG8)),A===o.RG_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RG8UI),at===o.UNSIGNED_SHORT&&(mt=o.RG16UI),at===o.UNSIGNED_INT&&(mt=o.RG32UI),at===o.BYTE&&(mt=o.RG8I),at===o.SHORT&&(mt=o.RG16I),at===o.INT&&(mt=o.RG32I)),A===o.RGB_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),at===o.UNSIGNED_INT&&(mt=o.RGB32UI),at===o.BYTE&&(mt=o.RGB8I),at===o.SHORT&&(mt=o.RGB16I),at===o.INT&&(mt=o.RGB32I)),A===o.RGBA_INTEGER&&(at===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),at===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),at===o.UNSIGNED_INT&&(mt=o.RGBA32UI),at===o.BYTE&&(mt=o.RGBA8I),at===o.SHORT&&(mt=o.RGBA16I),at===o.INT&&(mt=o.RGBA32I)),A===o.RGB&&at===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),A===o.RGBA){const qt=St?xu:De.getTransfer(vt);at===o.FLOAT&&(mt=o.RGBA32F),at===o.HALF_FLOAT&&(mt=o.RGBA16F),at===o.UNSIGNED_BYTE&&(mt=qt===He?o.SRGB8_ALPHA8:o.RGBA8),at===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),at===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function U(L,A){let at;return L?A===null||A===Qs||A===oo?at=o.DEPTH24_STENCIL8:A===ba?at=o.DEPTH32F_STENCIL8:A===vl&&(at=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qs||A===oo?at=o.DEPTH_COMPONENT24:A===ba?at=o.DEPTH_COMPONENT32F:A===vl&&(at=o.DEPTH_COMPONENT16),at}function X(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==zi&&L.minFilter!==Ki?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function B(L){const A=L.target;A.removeEventListener("dispose",B),G(A),A.isVideoTexture&&_.delete(A)}function z(L){const A=L.target;A.removeEventListener("dispose",z),w(A)}function G(L){const A=r.get(L);if(A.__webglInit===void 0)return;const at=L.source,vt=x.get(at);if(vt){const St=vt[A.__cacheKey];St.usedTimes--,St.usedTimes===0&&D(L),Object.keys(vt).length===0&&x.delete(at)}r.remove(L)}function D(L){const A=r.get(L);o.deleteTexture(A.__webglTexture);const at=L.source,vt=x.get(at);delete vt[A.__cacheKey],d.memory.textures--}function w(L){const A=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(A.__webglFramebuffer[vt]))for(let St=0;St<A.__webglFramebuffer[vt].length;St++)o.deleteFramebuffer(A.__webglFramebuffer[vt][St]);else o.deleteFramebuffer(A.__webglFramebuffer[vt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[vt])}else{if(Array.isArray(A.__webglFramebuffer))for(let vt=0;vt<A.__webglFramebuffer.length;vt++)o.deleteFramebuffer(A.__webglFramebuffer[vt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let vt=0;vt<A.__webglColorRenderbuffer.length;vt++)A.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[vt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const at=L.textures;for(let vt=0,St=at.length;vt<St;vt++){const mt=r.get(at[vt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),d.memory.textures--),r.remove(at[vt])}r.remove(L)}let I=0;function $(){I=0}function nt(){const L=I;return L>=c.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+c.maxTextures),I+=1,L}function ut(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ct(L,A){const at=r.get(L);if(L.isVideoTexture&&Ct(L),L.isRenderTargetTexture===!1&&L.version>0&&at.__version!==L.version){const vt=L.image;if(vt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(at,L,A);return}}i.bindTexture(o.TEXTURE_2D,at.__webglTexture,o.TEXTURE0+A)}function k(L,A){const at=r.get(L);if(L.version>0&&at.__version!==L.version){N(at,L,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,at.__webglTexture,o.TEXTURE0+A)}function it(L,A){const at=r.get(L);if(L.version>0&&at.__version!==L.version){N(at,L,A);return}i.bindTexture(o.TEXTURE_3D,at.__webglTexture,o.TEXTURE0+A)}function W(L,A){const at=r.get(L);if(L.version>0&&at.__version!==L.version){K(at,L,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture,o.TEXTURE0+A)}const _t={[Kh]:o.REPEAT,[Ws]:o.CLAMP_TO_EDGE,[Qh]:o.MIRRORED_REPEAT},yt={[zi]:o.NEAREST,[FM]:o.NEAREST_MIPMAP_NEAREST,[Yc]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[rh]:o.LINEAR_MIPMAP_NEAREST,[Zs]:o.LINEAR_MIPMAP_LINEAR},It={[GM]:o.NEVER,[qM]:o.ALWAYS,[VM]:o.LESS,[gx]:o.LEQUAL,[kM]:o.EQUAL,[YM]:o.GEQUAL,[jM]:o.GREATER,[XM]:o.NOTEQUAL};function Ht(L,A){if(A.type===ba&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ki||A.magFilter===rh||A.magFilter===Yc||A.magFilter===Zs||A.minFilter===Ki||A.minFilter===rh||A.minFilter===Yc||A.minFilter===Zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,_t[A.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,_t[A.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,_t[A.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,yt[A.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,yt[A.minFilter]),A.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,It[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===zi||A.minFilter!==Yc&&A.minFilter!==Zs||A.type===ba&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const at=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,c.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Qt(L,A){let at=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",B));const vt=A.source;let St=x.get(vt);St===void 0&&(St={},x.set(vt,St));const mt=ut(A);if(mt!==L.__cacheKey){St[mt]===void 0&&(St[mt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,at=!0),St[mt].usedTimes++;const qt=St[L.__cacheKey];qt!==void 0&&(St[L.__cacheKey].usedTimes--,qt.usedTimes===0&&D(A)),L.__cacheKey=mt,L.__webglTexture=St[mt].texture}return at}function N(L,A,at){let vt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(vt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(vt=o.TEXTURE_3D);const St=Qt(L,A),mt=A.source;i.bindTexture(vt,L.__webglTexture,o.TEXTURE0+at);const qt=r.get(mt);if(mt.version!==qt.__version||St===!0){i.activeTexture(o.TEXTURE0+at);const Lt=De.getPrimaries(De.workingColorSpace),Pt=A.colorSpace===cs?null:De.getPrimaries(A.colorSpace),ge=A.colorSpace===cs||Lt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Mt=R(A.image,!1,c.maxTextureSize);Mt=ye(A,Mt);const kt=f.convert(A.format,A.colorSpace),te=f.convert(A.type);let ne=P(A.internalFormat,kt,te,A.colorSpace,A.isVideoTexture);Ht(vt,A);let Vt;const me=A.mipmaps,le=A.isVideoTexture!==!0,Ie=qt.__version===void 0||St===!0,j=mt.dataReady,Ot=X(A,Mt);if(A.isDepthTexture)ne=U(A.format===lo,A.type),Ie&&(le?i.texStorage2D(o.TEXTURE_2D,1,ne,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,kt,te,null));else if(A.isDataTexture)if(me.length>0){le&&Ie&&i.texStorage2D(o.TEXTURE_2D,Ot,ne,me[0].width,me[0].height);for(let ft=0,xt=me.length;ft<xt;ft++)Vt=me[ft],le?j&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt.width,Vt.height,kt,te,Vt.data):i.texImage2D(o.TEXTURE_2D,ft,ne,Vt.width,Vt.height,0,kt,te,Vt.data);A.generateMipmaps=!1}else le?(Ie&&i.texStorage2D(o.TEXTURE_2D,Ot,ne,Mt.width,Mt.height),j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,kt,te,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,ne,Mt.width,Mt.height,0,kt,te,Mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){le&&Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,ne,me[0].width,me[0].height,Mt.depth);for(let ft=0,xt=me.length;ft<xt;ft++)if(Vt=me[ft],A.format!==Oi)if(kt!==null)if(le){if(j)if(A.layerUpdates.size>0){const zt=w_(Vt.width,Vt.height,A.format,A.type);for(const Ft of A.layerUpdates){const oe=Vt.data.subarray(Ft*zt/Vt.data.BYTES_PER_ELEMENT,(Ft+1)*zt/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Ft,Vt.width,Vt.height,1,kt,oe)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Vt.width,Vt.height,Mt.depth,kt,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Vt.width,Vt.height,Mt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?j&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Vt.width,Vt.height,Mt.depth,kt,te,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Vt.width,Vt.height,Mt.depth,0,kt,te,Vt.data)}else{le&&Ie&&i.texStorage2D(o.TEXTURE_2D,Ot,ne,me[0].width,me[0].height);for(let ft=0,xt=me.length;ft<xt;ft++)Vt=me[ft],A.format!==Oi?kt!==null?le?j&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Vt.width,Vt.height,kt,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,ne,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?j&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt.width,Vt.height,kt,te,Vt.data):i.texImage2D(o.TEXTURE_2D,ft,ne,Vt.width,Vt.height,0,kt,te,Vt.data)}else if(A.isDataArrayTexture)if(le){if(Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ot,ne,Mt.width,Mt.height,Mt.depth),j)if(A.layerUpdates.size>0){const ft=w_(Mt.width,Mt.height,A.format,A.type);for(const xt of A.layerUpdates){const zt=Mt.data.subarray(xt*ft/Mt.data.BYTES_PER_ELEMENT,(xt+1)*ft/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,kt,te,zt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,kt,te,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,Mt.width,Mt.height,Mt.depth,0,kt,te,Mt.data);else if(A.isData3DTexture)le?(Ie&&i.texStorage3D(o.TEXTURE_3D,Ot,ne,Mt.width,Mt.height,Mt.depth),j&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,kt,te,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,ne,Mt.width,Mt.height,Mt.depth,0,kt,te,Mt.data);else if(A.isFramebufferTexture){if(Ie)if(le)i.texStorage2D(o.TEXTURE_2D,Ot,ne,Mt.width,Mt.height);else{let ft=Mt.width,xt=Mt.height;for(let zt=0;zt<Ot;zt++)i.texImage2D(o.TEXTURE_2D,zt,ne,ft,xt,0,kt,te,null),ft>>=1,xt>>=1}}else if(me.length>0){if(le&&Ie){const ft=Yt(me[0]);i.texStorage2D(o.TEXTURE_2D,Ot,ne,ft.width,ft.height)}for(let ft=0,xt=me.length;ft<xt;ft++)Vt=me[ft],le?j&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,kt,te,Vt):i.texImage2D(o.TEXTURE_2D,ft,ne,kt,te,Vt);A.generateMipmaps=!1}else if(le){if(Ie){const ft=Yt(Mt);i.texStorage2D(o.TEXTURE_2D,Ot,ne,ft.width,ft.height)}j&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,kt,te,Mt)}else i.texImage2D(o.TEXTURE_2D,0,ne,kt,te,Mt);S(A)&&y(vt),qt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function K(L,A,at){if(A.image.length!==6)return;const vt=Qt(L,A),St=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+at);const mt=r.get(St);if(St.version!==mt.__version||vt===!0){i.activeTexture(o.TEXTURE0+at);const qt=De.getPrimaries(De.workingColorSpace),Lt=A.colorSpace===cs?null:De.getPrimaries(A.colorSpace),Pt=A.colorSpace===cs||qt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const ge=A.isCompressedTexture||A.image[0].isCompressedTexture,Mt=A.image[0]&&A.image[0].isDataTexture,kt=[];for(let xt=0;xt<6;xt++)!ge&&!Mt?kt[xt]=R(A.image[xt],!0,c.maxCubemapSize):kt[xt]=Mt?A.image[xt].image:A.image[xt],kt[xt]=ye(A,kt[xt]);const te=kt[0],ne=f.convert(A.format,A.colorSpace),Vt=f.convert(A.type),me=P(A.internalFormat,ne,Vt,A.colorSpace),le=A.isVideoTexture!==!0,Ie=mt.__version===void 0||vt===!0,j=St.dataReady;let Ot=X(A,te);Ht(o.TEXTURE_CUBE_MAP,A);let ft;if(ge){le&&Ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,me,te.width,te.height);for(let xt=0;xt<6;xt++){ft=kt[xt].mipmaps;for(let zt=0;zt<ft.length;zt++){const Ft=ft[zt];A.format!==Oi?ne!==null?le?j&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,Ft.width,Ft.height,ne,Ft.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,me,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,0,0,Ft.width,Ft.height,ne,Vt,Ft.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt,me,Ft.width,Ft.height,0,ne,Vt,Ft.data)}}}else{if(ft=A.mipmaps,le&&Ie){ft.length>0&&Ot++;const xt=Yt(kt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ot,me,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){le?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,kt[xt].width,kt[xt].height,ne,Vt,kt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,me,kt[xt].width,kt[xt].height,0,ne,Vt,kt[xt].data);for(let zt=0;zt<ft.length;zt++){const oe=ft[zt].image[xt].image;le?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,oe.width,oe.height,ne,Vt,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,me,oe.width,oe.height,0,ne,Vt,oe.data)}}else{le?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ne,Vt,kt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,me,ne,Vt,kt[xt]);for(let zt=0;zt<ft.length;zt++){const Ft=ft[zt];le?j&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,0,0,ne,Vt,Ft.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,zt+1,me,ne,Vt,Ft.image[xt])}}}S(A)&&y(o.TEXTURE_CUBE_MAP),mt.__version=St.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function gt(L,A,at,vt,St,mt){const qt=f.convert(at.format,at.colorSpace),Lt=f.convert(at.type),Pt=P(at.internalFormat,qt,Lt,at.colorSpace),ge=r.get(A),Mt=r.get(at);if(Mt.__renderTarget=A,!ge.__hasExternalTextures){const kt=Math.max(1,A.width>>mt),te=Math.max(1,A.height>>mt);St===o.TEXTURE_3D||St===o.TEXTURE_2D_ARRAY?i.texImage3D(St,mt,Pt,kt,te,A.depth,0,qt,Lt,null):i.texImage2D(St,mt,Pt,kt,te,0,qt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,L),Jt(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,vt,St,Mt.__webglTexture,0,se(A)):(St===o.TEXTURE_2D||St>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&St<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,vt,St,Mt.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(L,A,at){if(o.bindRenderbuffer(o.RENDERBUFFER,L),A.depthBuffer){const vt=A.depthTexture,St=vt&&vt.isDepthTexture?vt.type:null,mt=U(A.stencilBuffer,St),qt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=se(A);Jt(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,mt,A.width,A.height):at?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,mt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,mt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,L)}else{const vt=A.textures;for(let St=0;St<vt.length;St++){const mt=vt[St],qt=f.convert(mt.format,mt.colorSpace),Lt=f.convert(mt.type),Pt=P(mt.internalFormat,qt,Lt,mt.colorSpace),ge=se(A);at&&Jt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ge,Pt,A.width,A.height):Jt(A)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ge,Pt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function bt(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const vt=r.get(A.depthTexture);vt.__renderTarget=A,(!vt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ct(A.depthTexture,0);const St=vt.__webglTexture,mt=se(A);if(A.depthTexture.format===eo)Jt(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,St,0);else if(A.depthTexture.format===lo)Jt(A)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,St,0);else throw new Error("Unknown depthTexture format")}function jt(L){const A=r.get(L),at=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const vt=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),vt){const St=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,vt.removeEventListener("dispose",St)};vt.addEventListener("dispose",St),A.__depthDisposeCallback=St}A.__boundDepthTexture=vt}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");bt(A.__webglFramebuffer,L)}else if(at){A.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[vt]),A.__webglDepthbuffer[vt]===void 0)A.__webglDepthbuffer[vt]=o.createRenderbuffer(),dt(A.__webglDepthbuffer[vt],L,!1);else{const St=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer[vt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,St,o.RENDERBUFFER,mt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),dt(A.__webglDepthbuffer,L,!1);else{const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,St=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,St),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,St)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Nt(L,A,at){const vt=r.get(L);A!==void 0&&gt(vt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),at!==void 0&&jt(L)}function Rt(L){const A=L.texture,at=r.get(L),vt=r.get(A);L.addEventListener("dispose",z);const St=L.textures,mt=L.isWebGLCubeRenderTarget===!0,qt=St.length>1;if(qt||(vt.__webglTexture===void 0&&(vt.__webglTexture=o.createTexture()),vt.__version=A.version,d.memory.textures++),mt){at.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer[Lt]=[];for(let Pt=0;Pt<A.mipmaps.length;Pt++)at.__webglFramebuffer[Lt][Pt]=o.createFramebuffer()}else at.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){at.__webglFramebuffer=[];for(let Lt=0;Lt<A.mipmaps.length;Lt++)at.__webglFramebuffer[Lt]=o.createFramebuffer()}else at.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Lt=0,Pt=St.length;Lt<Pt;Lt++){const ge=r.get(St[Lt]);ge.__webglTexture===void 0&&(ge.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&Jt(L)===!1){at.__webglMultisampledFramebuffer=o.createFramebuffer(),at.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let Lt=0;Lt<St.length;Lt++){const Pt=St[Lt];at.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,at.__webglColorRenderbuffer[Lt]);const ge=f.convert(Pt.format,Pt.colorSpace),Mt=f.convert(Pt.type),kt=P(Pt.internalFormat,ge,Mt,Pt.colorSpace,L.isXRRenderTarget===!0),te=se(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,kt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,at.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(at.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(at.__webglDepthRenderbuffer,L,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,vt.__webglTexture),Ht(o.TEXTURE_CUBE_MAP,A);for(let Lt=0;Lt<6;Lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)gt(at.__webglFramebuffer[Lt][Pt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Pt);else gt(at.__webglFramebuffer[Lt],L,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);S(A)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(qt){for(let Lt=0,Pt=St.length;Lt<Pt;Lt++){const ge=St[Lt],Mt=r.get(ge);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),Ht(o.TEXTURE_2D,ge),gt(at.__webglFramebuffer,L,ge,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),S(ge)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Lt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,vt.__webglTexture),Ht(Lt,A),A.mipmaps&&A.mipmaps.length>0)for(let Pt=0;Pt<A.mipmaps.length;Pt++)gt(at.__webglFramebuffer[Pt],L,A,o.COLOR_ATTACHMENT0,Lt,Pt);else gt(at.__webglFramebuffer,L,A,o.COLOR_ATTACHMENT0,Lt,0);S(A)&&y(Lt),i.unbindTexture()}L.depthBuffer&&jt(L)}function Bt(L){const A=L.textures;for(let at=0,vt=A.length;at<vt;at++){const St=A[at];if(S(St)){const mt=F(L),qt=r.get(St).__webglTexture;i.bindTexture(mt,qt),y(mt),i.unbindTexture()}}}const re=[],V=[];function dn(L){if(L.samples>0){if(Jt(L)===!1){const A=L.textures,at=L.width,vt=L.height;let St=o.COLOR_BUFFER_BIT;const mt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=r.get(L),Lt=A.length>1;if(Lt)for(let Pt=0;Pt<A.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(St|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(St|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Pt]);const ge=r.get(A[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ge,0)}o.blitFramebuffer(0,0,at,vt,0,0,at,vt,St,o.NEAREST),p===!0&&(re.length=0,V.length=0,re.push(o.COLOR_ATTACHMENT0+Pt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(re.push(mt),V.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,V)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let Pt=0;Pt<A.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[Pt]);const ge=r.get(A[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,ge,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const A=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function se(L){return Math.min(c.maxSamples,L.samples)}function Jt(L){const A=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ct(L){const A=d.render.frame;_.get(L)!==A&&(_.set(L,A),L.update())}function ye(L,A){const at=L.colorSpace,vt=L.format,St=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||at!==co&&at!==cs&&(De.getTransfer(at)===He?(vt!==Oi||St!==Ca)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),A}function Yt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(v.width=L.naturalWidth||L.width,v.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(v.width=L.displayWidth,v.height=L.displayHeight):(v.width=L.width,v.height=L.height),v}this.allocateTextureUnit=nt,this.resetTextureUnits=$,this.setTexture2D=ct,this.setTexture2DArray=k,this.setTexture3D=it,this.setTextureCube=W,this.rebindTextures=Nt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=dn,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=Jt}function sR(o,e){function i(r,c=cs){let f;const d=De.getTransfer(c);if(r===Ca)return o.UNSIGNED_BYTE;if(r===Dp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Up)return o.UNSIGNED_SHORT_5_5_5_1;if(r===ox)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===sx)return o.BYTE;if(r===rx)return o.SHORT;if(r===vl)return o.UNSIGNED_SHORT;if(r===Np)return o.INT;if(r===Qs)return o.UNSIGNED_INT;if(r===ba)return o.FLOAT;if(r===_l)return o.HALF_FLOAT;if(r===lx)return o.ALPHA;if(r===cx)return o.RGB;if(r===Oi)return o.RGBA;if(r===ux)return o.LUMINANCE;if(r===fx)return o.LUMINANCE_ALPHA;if(r===eo)return o.DEPTH_COMPONENT;if(r===lo)return o.DEPTH_STENCIL;if(r===dx)return o.RED;if(r===Lp)return o.RED_INTEGER;if(r===hx)return o.RG;if(r===Op)return o.RG_INTEGER;if(r===zp)return o.RGBA_INTEGER;if(r===hu||r===pu||r===mu||r===gu)if(d===He)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(r===hu)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===pu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===mu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===gu)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(r===hu)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===pu)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===mu)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===gu)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jh||r===$h||r===tp||r===ep)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(r===Jh)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$h)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===tp)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ep)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===np||r===ip||r===ap)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(r===np||r===ip)return d===He?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(r===ap)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===sp||r===rp||r===op||r===lp||r===cp||r===up||r===fp||r===dp||r===hp||r===pp||r===mp||r===gp||r===vp||r===_p)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(r===sp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===op)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===lp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===cp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===up)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===fp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===dp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===hp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===pp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===mp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===gp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===vp)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_p)return d===He?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vu||r===xp||r===yp)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(r===vu)return d===He?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===yp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===px||r===Sp||r===Ep||r===Mp)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(r===vu)return f.COMPRESSED_RED_RGTC1_EXT;if(r===Sp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ep)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Mp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===oo?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const rR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oR=`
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

}`;class lR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const c=new Yn,f=e.properties.get(c);f.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=c}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new hs({vertexShader:rR,fragmentShader:oR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new fn(new Tu(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class cR extends ho{constructor(e,i){super();const r=this;let c=null,f=1,d=null,h="local-floor",p=1,v=null,_=null,m=null,x=null,E=null,T=null;const R=new lR,S=i.getContextAttributes();let y=null,F=null;const P=[],U=[],X=new Ue;let B=null;const z=new fi;z.viewport=new en;const G=new fi;G.viewport=new en;const D=[z,G],w=new N1;let I=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let K=P[N];return K===void 0&&(K=new Ch,P[N]=K),K.getTargetRaySpace()},this.getControllerGrip=function(N){let K=P[N];return K===void 0&&(K=new Ch,P[N]=K),K.getGripSpace()},this.getHand=function(N){let K=P[N];return K===void 0&&(K=new Ch,P[N]=K),K.getHandSpace()};function nt(N){const K=U.indexOf(N.inputSource);if(K===-1)return;const gt=P[K];gt!==void 0&&(gt.update(N.inputSource,N.frame,v||d),gt.dispatchEvent({type:N.type,data:N.inputSource}))}function ut(){c.removeEventListener("select",nt),c.removeEventListener("selectstart",nt),c.removeEventListener("selectend",nt),c.removeEventListener("squeeze",nt),c.removeEventListener("squeezestart",nt),c.removeEventListener("squeezeend",nt),c.removeEventListener("end",ut),c.removeEventListener("inputsourceschange",ct);for(let N=0;N<P.length;N++){const K=U[N];K!==null&&(U[N]=null,P[N].disconnect(K))}I=null,$=null,R.reset(),e.setRenderTarget(y),E=null,x=null,m=null,c=null,F=null,Qt.stop(),r.isPresenting=!1,e.setPixelRatio(B),e.setSize(X.width,X.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){f=N,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){h=N,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||d},this.setReferenceSpace=function(N){v=N},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return m},this.getFrame=function(){return T},this.getSession=function(){return c},this.setSession=async function(N){if(c=N,c!==null){if(y=e.getRenderTarget(),c.addEventListener("select",nt),c.addEventListener("selectstart",nt),c.addEventListener("selectend",nt),c.addEventListener("squeeze",nt),c.addEventListener("squeezestart",nt),c.addEventListener("squeezeend",nt),c.addEventListener("end",ut),c.addEventListener("inputsourceschange",ct),S.xrCompatible!==!0&&await i.makeXRCompatible(),B=e.getPixelRatio(),e.getSize(X),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,dt=null,bt=null;S.depth&&(bt=S.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,gt=S.stencil?lo:eo,dt=S.stencil?oo:Qs);const jt={colorFormat:i.RGBA8,depthFormat:bt,scaleFactor:f};m=new XRWebGLBinding(c,i),x=m.createProjectionLayer(jt),c.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),F=new Js(x.textureWidth,x.textureHeight,{format:Oi,type:Ca,depthTexture:new wx(x.textureWidth,x.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}else{const gt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:f};E=new XRWebGLLayer(c,i,gt),c.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),F=new Js(E.framebufferWidth,E.framebufferHeight,{format:Oi,type:Ca,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(p),v=null,d=await c.requestReferenceSpace(h),Qt.setContext(c),Qt.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(c!==null)return c.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function ct(N){for(let K=0;K<N.removed.length;K++){const gt=N.removed[K],dt=U.indexOf(gt);dt>=0&&(U[dt]=null,P[dt].disconnect(gt))}for(let K=0;K<N.added.length;K++){const gt=N.added[K];let dt=U.indexOf(gt);if(dt===-1){for(let jt=0;jt<P.length;jt++)if(jt>=U.length){U.push(gt),dt=jt;break}else if(U[jt]===null){U[jt]=gt,dt=jt;break}if(dt===-1)break}const bt=P[dt];bt&&bt.connect(gt)}}const k=new ot,it=new ot;function W(N,K,gt){k.setFromMatrixPosition(K.matrixWorld),it.setFromMatrixPosition(gt.matrixWorld);const dt=k.distanceTo(it),bt=K.projectionMatrix.elements,jt=gt.projectionMatrix.elements,Nt=bt[14]/(bt[10]-1),Rt=bt[14]/(bt[10]+1),Bt=(bt[9]+1)/bt[5],re=(bt[9]-1)/bt[5],V=(bt[8]-1)/bt[0],dn=(jt[8]+1)/jt[0],se=Nt*V,Jt=Nt*dn,Ct=dt/(-V+dn),ye=Ct*-V;if(K.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ye),N.translateZ(Ct),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),bt[10]===-1)N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const Yt=Nt+Ct,L=Rt+Ct,A=se-ye,at=Jt+(dt-ye),vt=Bt*Rt/L*Yt,St=re*Rt/L*Yt;N.projectionMatrix.makePerspective(A,at,vt,St,Yt,L),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function _t(N,K){K===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(K.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(c===null)return;let K=N.near,gt=N.far;R.texture!==null&&(R.depthNear>0&&(K=R.depthNear),R.depthFar>0&&(gt=R.depthFar)),w.near=G.near=z.near=K,w.far=G.far=z.far=gt,(I!==w.near||$!==w.far)&&(c.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,$=w.far),z.layers.mask=N.layers.mask|2,G.layers.mask=N.layers.mask|4,w.layers.mask=z.layers.mask|G.layers.mask;const dt=N.parent,bt=w.cameras;_t(w,dt);for(let jt=0;jt<bt.length;jt++)_t(bt[jt],dt);bt.length===2?W(w,z,G):w.projectionMatrix.copy(z.projectionMatrix),yt(N,w,dt)};function yt(N,K,gt){gt===null?N.matrix.copy(K.matrixWorld):(N.matrix.copy(gt.matrixWorld),N.matrix.invert(),N.matrix.multiply(K.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(K.projectionMatrix),N.projectionMatrixInverse.copy(K.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Tp*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(x===null&&E===null))return p},this.setFoveation=function(N){p=N,x!==null&&(x.fixedFoveation=N),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=N)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(w)};let It=null;function Ht(N,K){if(_=K.getViewerPose(v||d),T=K,_!==null){const gt=_.views;E!==null&&(e.setRenderTargetFramebuffer(F,E.framebuffer),e.setRenderTarget(F));let dt=!1;gt.length!==w.cameras.length&&(w.cameras.length=0,dt=!0);for(let Nt=0;Nt<gt.length;Nt++){const Rt=gt[Nt];let Bt=null;if(E!==null)Bt=E.getViewport(Rt);else{const V=m.getViewSubImage(x,Rt);Bt=V.viewport,Nt===0&&(e.setRenderTargetTextures(F,V.colorTexture,x.ignoreDepthValues?void 0:V.depthStencilTexture),e.setRenderTarget(F))}let re=D[Nt];re===void 0&&(re=new fi,re.layers.enable(Nt),re.viewport=new en,D[Nt]=re),re.matrix.fromArray(Rt.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Rt.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Nt===0&&(w.matrix.copy(re.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),dt===!0&&w.cameras.push(re)}const bt=c.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&c.depthUsage=="gpu-optimized"&&m){const Nt=m.getDepthInformation(gt[0]);Nt&&Nt.isValid&&Nt.texture&&R.init(e,Nt,c.renderState)}}for(let gt=0;gt<P.length;gt++){const dt=U[gt],bt=P[gt];dt!==null&&bt!==void 0&&bt.update(dt,K,v||d)}It&&It(N,K),K.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:K}),T=null}const Qt=new Ox;Qt.setAnimationLoop(Ht),this.setAnimationLoop=function(N){It=N},this.dispose=function(){}}}const Vs=new $i,uR=new nn;function fR(o,e){function i(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,Tx(o)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function c(S,y,F,P,U){y.isMeshBasicMaterial||y.isMeshLambertMaterial?f(S,y):y.isMeshToonMaterial?(f(S,y),m(S,y)):y.isMeshPhongMaterial?(f(S,y),_(S,y)):y.isMeshStandardMaterial?(f(S,y),x(S,y),y.isMeshPhysicalMaterial&&E(S,y,U)):y.isMeshMatcapMaterial?(f(S,y),T(S,y)):y.isMeshDepthMaterial?f(S,y):y.isMeshDistanceMaterial?(f(S,y),R(S,y)):y.isMeshNormalMaterial?f(S,y):y.isLineBasicMaterial?(d(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?p(S,y,F,P):y.isSpriteMaterial?v(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function f(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,i(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===ti&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,i(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===ti&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,i(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,i(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const F=e.get(y),P=F.envMap,U=F.envMapRotation;P&&(S.envMap.value=P,Vs.copy(U),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),S.envMapRotation.value.setFromMatrix4(uR.makeRotationFromEuler(Vs)),S.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,S.aoMapTransform))}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,F,P){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*F,S.scale.value=P*.5,y.map&&(S.map.value=y.map,i(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function v(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,i(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,i(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function _(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function m(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function x(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function E(S,y,F){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ti&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=F.texture,S.transmissionSamplerSize.value.set(F.width,F.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,y){y.matcap&&(S.matcap.value=y.matcap)}function R(S,y){const F=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(F.matrixWorld),S.nearDistance.value=F.shadow.camera.near,S.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:c}}function dR(o,e,i,r){let c={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(F,P){const U=P.program;r.uniformBlockBinding(F,U)}function v(F,P){let U=c[F.id];U===void 0&&(T(F),U=_(F),c[F.id]=U,F.addEventListener("dispose",S));const X=P.program;r.updateUBOMapping(F,X);const B=e.render.frame;f[F.id]!==B&&(x(F),f[F.id]=B)}function _(F){const P=m();F.__bindingPointIndex=P;const U=o.createBuffer(),X=F.__size,B=F.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,X,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,P,U),U}function m(){for(let F=0;F<h;F++)if(d.indexOf(F)===-1)return d.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(F){const P=c[F.id],U=F.uniforms,X=F.__cache;o.bindBuffer(o.UNIFORM_BUFFER,P);for(let B=0,z=U.length;B<z;B++){const G=Array.isArray(U[B])?U[B]:[U[B]];for(let D=0,w=G.length;D<w;D++){const I=G[D];if(E(I,B,D,X)===!0){const $=I.__offset,nt=Array.isArray(I.value)?I.value:[I.value];let ut=0;for(let ct=0;ct<nt.length;ct++){const k=nt[ct],it=R(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,$+ut,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,ut),ut+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,$,I.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function E(F,P,U,X){const B=F.value,z=P+"_"+U;if(X[z]===void 0)return typeof B=="number"||typeof B=="boolean"?X[z]=B:X[z]=B.clone(),!0;{const G=X[z];if(typeof B=="number"||typeof B=="boolean"){if(G!==B)return X[z]=B,!0}else if(G.equals(B)===!1)return G.copy(B),!0}return!1}function T(F){const P=F.uniforms;let U=0;const X=16;for(let z=0,G=P.length;z<G;z++){const D=Array.isArray(P[z])?P[z]:[P[z]];for(let w=0,I=D.length;w<I;w++){const $=D[w],nt=Array.isArray($.value)?$.value:[$.value];for(let ut=0,ct=nt.length;ut<ct;ut++){const k=nt[ut],it=R(k),W=U%X,_t=W%it.boundary,yt=W+_t;U+=_t,yt!==0&&X-yt<it.storage&&(U+=X-yt),$.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=U,U+=it.storage}}}const B=U%X;return B>0&&(U+=X-B),F.__size=U,F.__cache={},this}function R(F){const P={boundary:0,storage:0};return typeof F=="number"||typeof F=="boolean"?(P.boundary=4,P.storage=4):F.isVector2?(P.boundary=8,P.storage=8):F.isVector3||F.isColor?(P.boundary=16,P.storage=12):F.isVector4?(P.boundary=16,P.storage=16):F.isMatrix3?(P.boundary=48,P.storage=48):F.isMatrix4?(P.boundary=64,P.storage=64):F.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",F),P}function S(F){const P=F.target;P.removeEventListener("dispose",S);const U=d.indexOf(P.__bindingPointIndex);d.splice(U,1),o.deleteBuffer(c[P.id]),delete c[P.id],delete f[P.id]}function y(){for(const F in c)o.deleteBuffer(c[F]);d=[],c={},f={}}return{bind:p,update:v,dispose:y}}class Bx{constructor(e={}){const{canvas:i=ZM(),context:r=null,depth:c=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:v=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=d;const T=new Uint32Array(4),R=new Int32Array(4);let S=null,y=null;const F=[],P=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$n,this.toneMapping=fs,this.toneMappingExposure=1;const U=this;let X=!1,B=0,z=0,G=null,D=-1,w=null;const I=new en,$=new en;let nt=null;const ut=new de(0);let ct=0,k=i.width,it=i.height,W=1,_t=null,yt=null;const It=new en(0,0,k,it),Ht=new en(0,0,k,it);let Qt=!1;const N=new Ip;let K=!1,gt=!1;this.transmissionResolutionScale=1;const dt=new nn,bt=new nn,jt=new ot,Nt=new en,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function re(){return G===null?W:1}let V=r;function dn(C,Q){return i.getContext(C,Q)}try{const C={alpha:!0,depth:c,stencil:f,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:v,powerPreference:_,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Cp}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",zt,!1),i.addEventListener("webglcontextcreationerror",Ft,!1),V===null){const Q="webgl2";if(V=dn(Q,C),V===null)throw dn(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let se,Jt,Ct,ye,Yt,L,A,at,vt,St,mt,qt,Lt,Pt,ge,Mt,kt,te,ne,Vt,me,le,Ie,j;function Ot(){se=new MA(V),se.init(),le=new sR(V,se),Jt=new gA(V,se,e,le),Ct=new iR(V,se),Jt.reverseDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),ye=new AA(V),Yt=new j2,L=new aR(V,se,Ct,Yt,Jt,le,ye),A=new _A(U),at=new EA(U),vt=new U1(V),Ie=new pA(V,vt),St=new TA(V,vt,ye,Ie),mt=new CA(V,St,vt,ye),ne=new RA(V,Jt,L),Mt=new vA(Yt),qt=new k2(U,A,at,se,Jt,Ie,Mt),Lt=new fR(U,Yt),Pt=new Y2,ge=new J2(se),te=new hA(U,A,at,Ct,mt,E,p),kt=new eR(U,mt,Jt),j=new dR(V,ye,Jt,Ct),Vt=new mA(V,se,ye),me=new bA(V,se,ye),ye.programs=qt.programs,U.capabilities=Jt,U.extensions=se,U.properties=Yt,U.renderLists=Pt,U.shadowMap=kt,U.state=Ct,U.info=ye}Ot();const ft=new cR(U,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const C=se.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=se.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(k,it,!1))},this.getSize=function(C){return C.set(k,it)},this.setSize=function(C,Q,rt=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=C,it=Q,i.width=Math.floor(C*W),i.height=Math.floor(Q*W),rt===!0&&(i.style.width=C+"px",i.style.height=Q+"px"),this.setViewport(0,0,C,Q)},this.getDrawingBufferSize=function(C){return C.set(k*W,it*W).floor()},this.setDrawingBufferSize=function(C,Q,rt){k=C,it=Q,W=rt,i.width=Math.floor(C*rt),i.height=Math.floor(Q*rt),this.setViewport(0,0,C,Q)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(It)},this.setViewport=function(C,Q,rt,lt){C.isVector4?It.set(C.x,C.y,C.z,C.w):It.set(C,Q,rt,lt),Ct.viewport(I.copy(It).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(Ht)},this.setScissor=function(C,Q,rt,lt){C.isVector4?Ht.set(C.x,C.y,C.z,C.w):Ht.set(C,Q,rt,lt),Ct.scissor($.copy(Ht).multiplyScalar(W).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(C){Ct.setScissorTest(Qt=C)},this.setOpaqueSort=function(C){_t=C},this.setTransparentSort=function(C){yt=C},this.getClearColor=function(C){return C.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(C=!0,Q=!0,rt=!0){let lt=0;if(C){let J=!1;if(G!==null){const Et=G.texture.format;J=Et===zp||Et===Op||Et===Lp}if(J){const Et=G.texture.type,At=Et===Ca||Et===Qs||Et===vl||Et===oo||Et===Dp||Et===Up,Tt=te.getClearColor(),Dt=te.getClearAlpha(),$t=Tt.r,ie=Tt.g,Kt=Tt.b;At?(T[0]=$t,T[1]=ie,T[2]=Kt,T[3]=Dt,V.clearBufferuiv(V.COLOR,0,T)):(R[0]=$t,R[1]=ie,R[2]=Kt,R[3]=Dt,V.clearBufferiv(V.COLOR,0,R))}else lt|=V.COLOR_BUFFER_BIT}Q&&(lt|=V.DEPTH_BUFFER_BIT),rt&&(lt|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",zt,!1),i.removeEventListener("webglcontextcreationerror",Ft,!1),te.dispose(),Pt.dispose(),ge.dispose(),Yt.dispose(),A.dispose(),at.dispose(),mt.dispose(),Ie.dispose(),j.dispose(),qt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ln),ft.removeEventListener("sessionend",Ml),ea.stop()};function xt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),X=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),X=!1;const C=ye.autoReset,Q=kt.enabled,rt=kt.autoUpdate,lt=kt.needsUpdate,J=kt.type;Ot(),ye.autoReset=C,kt.enabled=Q,kt.autoUpdate=rt,kt.needsUpdate=lt,kt.type=J}function Ft(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){const Q=C.target;Q.removeEventListener("dispose",oe),Ze(Q)}function Ze(C){vn(C),Yt.remove(C)}function vn(C){const Q=Yt.get(C).programs;Q!==void 0&&(Q.forEach(function(rt){qt.releaseProgram(rt)}),C.isShaderMaterial&&qt.releaseShaderCache(C))}this.renderBufferDirect=function(C,Q,rt,lt,J,Et){Q===null&&(Q=Rt);const At=J.isMesh&&J.matrixWorld.determinant()<0,Tt=Ru(C,Q,rt,lt,J);Ct.setMaterial(lt,At);let Dt=rt.index,$t=1;if(lt.wireframe===!0){if(Dt=St.getWireframeAttribute(rt),Dt===void 0)return;$t=2}const ie=rt.drawRange,Kt=rt.attributes.position;let Ae=ie.start*$t,Ce=(ie.start+ie.count)*$t;Et!==null&&(Ae=Math.max(Ae,Et.start*$t),Ce=Math.min(Ce,(Et.start+Et.count)*$t)),Dt!==null?(Ae=Math.max(Ae,0),Ce=Math.min(Ce,Dt.count)):Kt!=null&&(Ae=Math.max(Ae,0),Ce=Math.min(Ce,Kt.count));const je=Ce-Ae;if(je<0||je===1/0)return;Ie.setup(J,lt,Tt,rt,Dt);let Ge,ve=Vt;if(Dt!==null&&(Ge=vt.get(Dt),ve=me,ve.setIndex(Ge)),J.isMesh)lt.wireframe===!0?(Ct.setLineWidth(lt.wireframeLinewidth*re()),ve.setMode(V.LINES)):ve.setMode(V.TRIANGLES);else if(J.isLine){let Wt=lt.linewidth;Wt===void 0&&(Wt=1),Ct.setLineWidth(Wt*re()),J.isLineSegments?ve.setMode(V.LINES):J.isLineLoop?ve.setMode(V.LINE_LOOP):ve.setMode(V.LINE_STRIP)}else J.isPoints?ve.setMode(V.POINTS):J.isSprite&&ve.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))ve.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Wt=J._multiDrawStarts,Ke=J._multiDrawCounts,Se=J._multiDrawCount,xn=Dt?vt.get(Dt).bytesPerElement:1,We=Yt.get(lt).currentProgram.getUniforms();for(let On=0;On<Se;On++)We.setValue(V,"_gl_DrawID",On),ve.render(Wt[On]/xn,Ke[On])}else if(J.isInstancedMesh)ve.renderInstances(Ae,je,J.count);else if(rt.isInstancedBufferGeometry){const Wt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ke=Math.min(rt.instanceCount,Wt);ve.renderInstances(Ae,je,Ke)}else ve.render(Ae,je)};function be(C,Q,rt){C.transparent===!0&&C.side===Zi&&C.forceSinglePass===!1?(C.side=ti,C.needsUpdate=!0,ia(C,Q,rt),C.side=ds,C.needsUpdate=!0,ia(C,Q,rt),C.side=Zi):ia(C,Q,rt)}this.compile=function(C,Q,rt=null){rt===null&&(rt=C),y=ge.get(rt),y.init(Q),P.push(y),rt.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),C!==rt&&C.traverseVisible(function(J){J.isLight&&J.layers.test(Q.layers)&&(y.pushLight(J),J.castShadow&&y.pushShadow(J))}),y.setupLights();const lt=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Et=J.material;if(Et)if(Array.isArray(Et))for(let At=0;At<Et.length;At++){const Tt=Et[At];be(Tt,rt,J),lt.add(Tt)}else be(Et,rt,J),lt.add(Et)}),y=P.pop(),lt},this.compileAsync=function(C,Q,rt=null){const lt=this.compile(C,Q,rt);return new Promise(J=>{function Et(){if(lt.forEach(function(At){Yt.get(At).currentProgram.isReady()&&lt.delete(At)}),lt.size===0){J(C);return}setTimeout(Et,10)}se.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let qe=null;function _n(C){qe&&qe(C)}function Ln(){ea.stop()}function Ml(){ea.start()}const ea=new Ox;ea.setAnimationLoop(_n),typeof self<"u"&&ea.setContext(self),this.setAnimationLoop=function(C){qe=C,ft.setAnimationLoop(C),C===null?ea.stop():ea.start()},ft.addEventListener("sessionstart",Ln),ft.addEventListener("sessionend",Ml),this.render=function(C,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(Q),Q=ft.getCamera()),C.isScene===!0&&C.onBeforeRender(U,C,Q,G),y=ge.get(C,P.length),y.init(Q),P.push(y),bt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),N.setFromProjectionMatrix(bt),gt=this.localClippingEnabled,K=Mt.init(this.clippingPlanes,gt),S=Pt.get(C,F.length),S.init(),F.push(S),ft.enabled===!0&&ft.isPresenting===!0){const Et=U.xr.getDepthSensingMesh();Et!==null&&go(Et,Q,-1/0,U.sortObjects)}go(C,Q,0,U.sortObjects),S.finish(),U.sortObjects===!0&&S.sort(_t,yt),Bt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Bt&&te.addToRenderList(S,C),this.info.render.frame++,K===!0&&Mt.beginShadows();const rt=y.state.shadowsArray;kt.render(rt,C,Q),K===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=S.opaque,J=S.transmissive;if(y.setupLights(),Q.isArrayCamera){const Et=Q.cameras;if(J.length>0)for(let At=0,Tt=Et.length;At<Tt;At++){const Dt=Et[At];ms(lt,J,C,Dt)}Bt&&te.render(C);for(let At=0,Tt=Et.length;At<Tt;At++){const Dt=Et[At];ps(S,C,Dt,Dt.viewport)}}else J.length>0&&ms(lt,J,C,Q),Bt&&te.render(C),ps(S,C,Q);G!==null&&z===0&&(L.updateMultisampleRenderTarget(G),L.updateRenderTargetMipmap(G)),C.isScene===!0&&C.onAfterRender(U,C,Q),Ie.resetDefaultState(),D=-1,w=null,P.pop(),P.length>0?(y=P[P.length-1],K===!0&&Mt.setGlobalState(U.clippingPlanes,y.state.camera)):y=null,F.pop(),F.length>0?S=F[F.length-1]:S=null};function go(C,Q,rt,lt){if(C.visible===!1)return;if(C.layers.test(Q.layers)){if(C.isGroup)rt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Q);else if(C.isLight)y.pushLight(C),C.castShadow&&y.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||N.intersectsSprite(C)){lt&&Nt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(bt);const At=mt.update(C),Tt=C.material;Tt.visible&&S.push(C,At,Tt,rt,Nt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||N.intersectsObject(C))){const At=mt.update(C),Tt=C.material;if(lt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Nt.copy(C.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Nt.copy(At.boundingSphere.center)),Nt.applyMatrix4(C.matrixWorld).applyMatrix4(bt)),Array.isArray(Tt)){const Dt=At.groups;for(let $t=0,ie=Dt.length;$t<ie;$t++){const Kt=Dt[$t],Ae=Tt[Kt.materialIndex];Ae&&Ae.visible&&S.push(C,At,Ae,rt,Nt.z,Kt)}}else Tt.visible&&S.push(C,At,Tt,rt,Nt.z,null)}}const Et=C.children;for(let At=0,Tt=Et.length;At<Tt;At++)go(Et[At],Q,rt,lt)}function ps(C,Q,rt,lt){const J=C.opaque,Et=C.transmissive,At=C.transparent;y.setupLightsView(rt),K===!0&&Mt.setGlobalState(U.clippingPlanes,rt),lt&&Ct.viewport(I.copy(lt)),J.length>0&&na(J,Q,rt),Et.length>0&&na(Et,Q,rt),At.length>0&&na(At,Q,rt),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ms(C,Q,rt,lt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[lt.id]===void 0&&(y.state.transmissionRenderTarget[lt.id]=new Js(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?_l:Ca,minFilter:Zs,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const Et=y.state.transmissionRenderTarget[lt.id],At=lt.viewport||I;Et.setSize(At.z*U.transmissionResolutionScale,At.w*U.transmissionResolutionScale);const Tt=U.getRenderTarget();U.setRenderTarget(Et),U.getClearColor(ut),ct=U.getClearAlpha(),ct<1&&U.setClearColor(16777215,.5),U.clear(),Bt&&te.render(rt);const Dt=U.toneMapping;U.toneMapping=fs;const $t=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),y.setupLightsView(lt),K===!0&&Mt.setGlobalState(U.clippingPlanes,lt),na(C,rt,lt),L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et),se.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Kt=0,Ae=Q.length;Kt<Ae;Kt++){const Ce=Q[Kt],je=Ce.object,Ge=Ce.geometry,ve=Ce.material,Wt=Ce.group;if(ve.side===Zi&&je.layers.test(lt.layers)){const Ke=ve.side;ve.side=ti,ve.needsUpdate=!0,Pi(je,rt,lt,Ge,ve,Wt),ve.side=Ke,ve.needsUpdate=!0,ie=!0}}ie===!0&&(L.updateMultisampleRenderTarget(Et),L.updateRenderTargetMipmap(Et))}U.setRenderTarget(Tt),U.setClearColor(ut,ct),$t!==void 0&&(lt.viewport=$t),U.toneMapping=Dt}function na(C,Q,rt){const lt=Q.isScene===!0?Q.overrideMaterial:null;for(let J=0,Et=C.length;J<Et;J++){const At=C[J],Tt=At.object,Dt=At.geometry,$t=lt===null?At.material:lt,ie=At.group;Tt.layers.test(rt.layers)&&Pi(Tt,Q,rt,Dt,$t,ie)}}function Pi(C,Q,rt,lt,J,Et){C.onBeforeRender(U,Q,rt,lt,J,Et),C.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(U,Q,rt,lt,C,Et),J.transparent===!0&&J.side===Zi&&J.forceSinglePass===!1?(J.side=ti,J.needsUpdate=!0,U.renderBufferDirect(rt,Q,lt,J,C,Et),J.side=ds,J.needsUpdate=!0,U.renderBufferDirect(rt,Q,lt,J,C,Et),J.side=Zi):U.renderBufferDirect(rt,Q,lt,J,C,Et),C.onAfterRender(U,Q,rt,lt,J,Et)}function ia(C,Q,rt){Q.isScene!==!0&&(Q=Rt);const lt=Yt.get(C),J=y.state.lights,Et=y.state.shadowsArray,At=J.state.version,Tt=qt.getParameters(C,J.state,Et,Q,rt),Dt=qt.getProgramCacheKey(Tt);let $t=lt.programs;lt.environment=C.isMeshStandardMaterial?Q.environment:null,lt.fog=Q.fog,lt.envMap=(C.isMeshStandardMaterial?at:A).get(C.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&C.envMap===null?Q.environmentRotation:C.envMapRotation,$t===void 0&&(C.addEventListener("dispose",oe),$t=new Map,lt.programs=$t);let ie=$t.get(Dt);if(ie!==void 0){if(lt.currentProgram===ie&&lt.lightsStateVersion===At)return vo(C,Tt),ie}else Tt.uniforms=qt.getUniforms(C),C.onBeforeCompile(Tt,U),ie=qt.acquireProgram(Tt,Dt),$t.set(Dt,ie),lt.uniforms=Tt.uniforms;const Kt=lt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Kt.clippingPlanes=Mt.uniform),vo(C,Tt),lt.needsLights=_o(C),lt.lightsStateVersion=At,lt.needsLights&&(Kt.ambientLightColor.value=J.state.ambient,Kt.lightProbe.value=J.state.probe,Kt.directionalLights.value=J.state.directional,Kt.directionalLightShadows.value=J.state.directionalShadow,Kt.spotLights.value=J.state.spot,Kt.spotLightShadows.value=J.state.spotShadow,Kt.rectAreaLights.value=J.state.rectArea,Kt.ltc_1.value=J.state.rectAreaLTC1,Kt.ltc_2.value=J.state.rectAreaLTC2,Kt.pointLights.value=J.state.point,Kt.pointLightShadows.value=J.state.pointShadow,Kt.hemisphereLights.value=J.state.hemi,Kt.directionalShadowMap.value=J.state.directionalShadowMap,Kt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Kt.spotShadowMap.value=J.state.spotShadowMap,Kt.spotLightMatrix.value=J.state.spotLightMatrix,Kt.spotLightMap.value=J.state.spotLightMap,Kt.pointShadowMap.value=J.state.pointShadowMap,Kt.pointShadowMatrix.value=J.state.pointShadowMatrix),lt.currentProgram=ie,lt.uniformsList=null,ie}function wa(C){if(C.uniformsList===null){const Q=C.currentProgram.getUniforms();C.uniformsList=_u.seqWithValue(Q.seq,C.uniforms)}return C.uniformsList}function vo(C,Q){const rt=Yt.get(C);rt.outputColorSpace=Q.outputColorSpace,rt.batching=Q.batching,rt.batchingColor=Q.batchingColor,rt.instancing=Q.instancing,rt.instancingColor=Q.instancingColor,rt.instancingMorph=Q.instancingMorph,rt.skinning=Q.skinning,rt.morphTargets=Q.morphTargets,rt.morphNormals=Q.morphNormals,rt.morphColors=Q.morphColors,rt.morphTargetsCount=Q.morphTargetsCount,rt.numClippingPlanes=Q.numClippingPlanes,rt.numIntersection=Q.numClipIntersection,rt.vertexAlphas=Q.vertexAlphas,rt.vertexTangents=Q.vertexTangents,rt.toneMapping=Q.toneMapping}function Ru(C,Q,rt,lt,J){Q.isScene!==!0&&(Q=Rt),L.resetTextureUnits();const Et=Q.fog,At=lt.isMeshStandardMaterial?Q.environment:null,Tt=G===null?U.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:co,Dt=(lt.isMeshStandardMaterial?at:A).get(lt.envMap||At),$t=lt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ie=!!rt.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Kt=!!rt.morphAttributes.position,Ae=!!rt.morphAttributes.normal,Ce=!!rt.morphAttributes.color;let je=fs;lt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(je=U.toneMapping);const Ge=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,ve=Ge!==void 0?Ge.length:0,Wt=Yt.get(lt),Ke=y.state.lights;if(K===!0&&(gt===!0||C!==w)){const Tn=C===w&&lt.id===D;Mt.setState(lt,C,Tn)}let Se=!1;lt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==Ke.state.version||Wt.outputColorSpace!==Tt||J.isBatchedMesh&&Wt.batching===!1||!J.isBatchedMesh&&Wt.batching===!0||J.isBatchedMesh&&Wt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Wt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Wt.instancing===!1||!J.isInstancedMesh&&Wt.instancing===!0||J.isSkinnedMesh&&Wt.skinning===!1||!J.isSkinnedMesh&&Wt.skinning===!0||J.isInstancedMesh&&Wt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Wt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Wt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Wt.instancingMorph===!1&&J.morphTexture!==null||Wt.envMap!==Dt||lt.fog===!0&&Wt.fog!==Et||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==Mt.numPlanes||Wt.numIntersection!==Mt.numIntersection)||Wt.vertexAlphas!==$t||Wt.vertexTangents!==ie||Wt.morphTargets!==Kt||Wt.morphNormals!==Ae||Wt.morphColors!==Ce||Wt.toneMapping!==je||Wt.morphTargetsCount!==ve)&&(Se=!0):(Se=!0,Wt.__version=lt.version);let xn=Wt.currentProgram;Se===!0&&(xn=ia(lt,Q,J));let We=!1,On=!1,Na=!1;const Ve=xn.getUniforms(),sn=Wt.uniforms;if(Ct.useProgram(xn.program)&&(We=!0,On=!0,Na=!0),lt.id!==D&&(D=lt.id,On=!0),We||w!==C){Ct.buffers.depth.getReversed()?(dt.copy(C.projectionMatrix),QM(dt),JM(dt),Ve.setValue(V,"projectionMatrix",dt)):Ve.setValue(V,"projectionMatrix",C.projectionMatrix),Ve.setValue(V,"viewMatrix",C.matrixWorldInverse);const bn=Ve.map.cameraPosition;bn!==void 0&&bn.setValue(V,jt.setFromMatrixPosition(C.matrixWorld)),Jt.logarithmicDepthBuffer&&Ve.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&Ve.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,On=!0,Na=!0)}if(J.isSkinnedMesh){Ve.setOptional(V,J,"bindMatrix"),Ve.setOptional(V,J,"bindMatrixInverse");const Tn=J.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),Ve.setValue(V,"boneTexture",Tn.boneTexture,L))}J.isBatchedMesh&&(Ve.setOptional(V,J,"batchingTexture"),Ve.setValue(V,"batchingTexture",J._matricesTexture,L),Ve.setOptional(V,J,"batchingIdTexture"),Ve.setValue(V,"batchingIdTexture",J._indirectTexture,L),Ve.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Ve.setValue(V,"batchingColorTexture",J._colorsTexture,L));const hn=rt.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&ne.update(J,rt,xn),(On||Wt.receiveShadow!==J.receiveShadow)&&(Wt.receiveShadow=J.receiveShadow,Ve.setValue(V,"receiveShadow",J.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(sn.envMap.value=Dt,sn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&Q.environment!==null&&(sn.envMapIntensity.value=Q.environmentIntensity),On&&(Ve.setValue(V,"toneMappingExposure",U.toneMappingExposure),Wt.needsLights&&Tl(sn,Na),Et&&lt.fog===!0&&Lt.refreshFogUniforms(sn,Et),Lt.refreshMaterialUniforms(sn,lt,W,it,y.state.transmissionRenderTarget[C.id]),_u.upload(V,wa(Wt),sn,L)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(_u.upload(V,wa(Wt),sn,L),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&Ve.setValue(V,"center",J.center),Ve.setValue(V,"modelViewMatrix",J.modelViewMatrix),Ve.setValue(V,"normalMatrix",J.normalMatrix),Ve.setValue(V,"modelMatrix",J.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const Tn=lt.uniformsGroups;for(let bn=0,$s=Tn.length;bn<$s;bn++){const aa=Tn[bn];j.update(aa,xn),j.bind(aa,xn)}}return xn}function Tl(C,Q){C.ambientLightColor.needsUpdate=Q,C.lightProbe.needsUpdate=Q,C.directionalLights.needsUpdate=Q,C.directionalLightShadows.needsUpdate=Q,C.pointLights.needsUpdate=Q,C.pointLightShadows.needsUpdate=Q,C.spotLights.needsUpdate=Q,C.spotLightShadows.needsUpdate=Q,C.rectAreaLights.needsUpdate=Q,C.hemisphereLights.needsUpdate=Q}function _o(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,Q,rt){Yt.get(C.texture).__webglTexture=Q,Yt.get(C.depthTexture).__webglTexture=rt;const lt=Yt.get(C);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=rt===void 0,lt.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Q){const rt=Yt.get(C);rt.__webglFramebuffer=Q,rt.__useDefaultFramebuffer=Q===void 0};const gs=V.createFramebuffer();this.setRenderTarget=function(C,Q=0,rt=0){G=C,B=Q,z=rt;let lt=!0,J=null,Et=!1,At=!1;if(C){const Dt=Yt.get(C);if(Dt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(V.FRAMEBUFFER,null),lt=!1;else if(Dt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Dt.__hasExternalTextures)L.rebindTextures(C,Yt.get(C.texture).__webglTexture,Yt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Kt=C.depthTexture;if(Dt.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(C.width!==Kt.image.width||C.height!==Kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const $t=C.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(At=!0);const ie=Yt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ie[Q])?J=ie[Q][rt]:J=ie[Q],Et=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?J=Yt.get(C).__webglMultisampledFramebuffer:Array.isArray(ie)?J=ie[rt]:J=ie,I.copy(C.viewport),$.copy(C.scissor),nt=C.scissorTest}else I.copy(It).multiplyScalar(W).floor(),$.copy(Ht).multiplyScalar(W).floor(),nt=Qt;if(rt!==0&&(J=gs),Ct.bindFramebuffer(V.FRAMEBUFFER,J)&&lt&&Ct.drawBuffers(C,J),Ct.viewport(I),Ct.scissor($),Ct.setScissorTest(nt),Et){const Dt=Yt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Dt.__webglTexture,rt)}else if(At){const Dt=Yt.get(C.texture),$t=Q;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Dt.__webglTexture,rt,$t)}else if(C!==null&&rt!==0){const Dt=Yt.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Dt.__webglTexture,rt)}D=-1},this.readRenderTargetPixels=function(C,Q,rt,lt,J,Et,At){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt){Ct.bindFramebuffer(V.FRAMEBUFFER,Tt);try{const Dt=C.texture,$t=Dt.format,ie=Dt.type;if(!Jt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=C.width-lt&&rt>=0&&rt<=C.height-J&&V.readPixels(Q,rt,lt,J,le.convert($t),le.convert(ie),Et)}finally{const Dt=G!==null?Yt.get(G).__webglFramebuffer:null;Ct.bindFramebuffer(V.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(C,Q,rt,lt,J,Et,At){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Yt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&At!==void 0&&(Tt=Tt[At]),Tt){const Dt=C.texture,$t=Dt.format,ie=Dt.type;if(!Jt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Q>=0&&Q<=C.width-lt&&rt>=0&&rt<=C.height-J){Ct.bindFramebuffer(V.FRAMEBUFFER,Tt);const Kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.bufferData(V.PIXEL_PACK_BUFFER,Et.byteLength,V.STREAM_READ),V.readPixels(Q,rt,lt,J,le.convert($t),le.convert(ie),0);const Ae=G!==null?Yt.get(G).__webglFramebuffer:null;Ct.bindFramebuffer(V.FRAMEBUFFER,Ae);const Ce=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await KM(V,Ce,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Et),V.deleteBuffer(Kt),V.deleteSync(Ce),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Q=null,rt=0){C.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Q=arguments[0]||null,C=arguments[1]);const lt=Math.pow(2,-rt),J=Math.floor(C.image.width*lt),Et=Math.floor(C.image.height*lt),At=Q!==null?Q.x:0,Tt=Q!==null?Q.y:0;L.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,rt,0,0,At,Tt,J,Et),Ct.unbindTexture()};const Cu=V.createFramebuffer(),bl=V.createFramebuffer();this.copyTextureToTexture=function(C,Q,rt=null,lt=null,J=0,Et=null){C.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,C=arguments[1],Q=arguments[2],Et=arguments[3]||0,rt=null),Et===null&&(J!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=J,J=0):Et=0);let At,Tt,Dt,$t,ie,Kt,Ae,Ce,je;const Ge=C.isCompressedTexture?C.mipmaps[Et]:C.image;if(rt!==null)At=rt.max.x-rt.min.x,Tt=rt.max.y-rt.min.y,Dt=rt.isBox3?rt.max.z-rt.min.z:1,$t=rt.min.x,ie=rt.min.y,Kt=rt.isBox3?rt.min.z:0;else{const hn=Math.pow(2,-J);At=Math.floor(Ge.width*hn),Tt=Math.floor(Ge.height*hn),C.isDataArrayTexture?Dt=Ge.depth:C.isData3DTexture?Dt=Math.floor(Ge.depth*hn):Dt=1,$t=0,ie=0,Kt=0}lt!==null?(Ae=lt.x,Ce=lt.y,je=lt.z):(Ae=0,Ce=0,je=0);const ve=le.convert(Q.format),Wt=le.convert(Q.type);let Ke;Q.isData3DTexture?(L.setTexture3D(Q,0),Ke=V.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(L.setTexture2DArray(Q,0),Ke=V.TEXTURE_2D_ARRAY):(L.setTexture2D(Q,0),Ke=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Q.unpackAlignment);const Se=V.getParameter(V.UNPACK_ROW_LENGTH),xn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),We=V.getParameter(V.UNPACK_SKIP_PIXELS),On=V.getParameter(V.UNPACK_SKIP_ROWS),Na=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ge.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ge.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$t),V.pixelStorei(V.UNPACK_SKIP_ROWS,ie),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Kt);const Ve=C.isDataArrayTexture||C.isData3DTexture,sn=Q.isDataArrayTexture||Q.isData3DTexture;if(C.isDepthTexture){const hn=Yt.get(C),Tn=Yt.get(Q),bn=Yt.get(hn.__renderTarget),$s=Yt.get(Tn.__renderTarget);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let aa=0;aa<Dt;aa++)Ve&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(C).__webglTexture,J,Kt+aa),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yt.get(Q).__webglTexture,Et,je+aa)),V.blitFramebuffer($t,ie,At,Tt,Ae,Ce,At,Tt,V.DEPTH_BUFFER_BIT,V.NEAREST);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||Yt.has(C)){const hn=Yt.get(C),Tn=Yt.get(Q);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,Cu),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,bl);for(let bn=0;bn<Dt;bn++)Ve?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,hn.__webglTexture,J,Kt+bn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,hn.__webglTexture,J),sn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Tn.__webglTexture,Et,je+bn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Tn.__webglTexture,Et),J!==0?V.blitFramebuffer($t,ie,At,Tt,Ae,Ce,At,Tt,V.COLOR_BUFFER_BIT,V.NEAREST):sn?V.copyTexSubImage3D(Ke,Et,Ae,Ce,je+bn,$t,ie,At,Tt):V.copyTexSubImage2D(Ke,Et,Ae,Ce,$t,ie,At,Tt);Ct.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else sn?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(Ke,Et,Ae,Ce,je,At,Tt,Dt,ve,Wt,Ge.data):Q.isCompressedArrayTexture?V.compressedTexSubImage3D(Ke,Et,Ae,Ce,je,At,Tt,Dt,ve,Ge.data):V.texSubImage3D(Ke,Et,Ae,Ce,je,At,Tt,Dt,ve,Wt,Ge):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Et,Ae,Ce,At,Tt,ve,Wt,Ge.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Et,Ae,Ce,Ge.width,Ge.height,ve,Ge.data):V.texSubImage2D(V.TEXTURE_2D,Et,Ae,Ce,At,Tt,ve,Wt,Ge);V.pixelStorei(V.UNPACK_ROW_LENGTH,Se),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,We),V.pixelStorei(V.UNPACK_SKIP_ROWS,On),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Na),Et===0&&Q.generateMipmaps&&V.generateMipmap(Ke),Ct.unbindTexture()},this.copyTextureToTexture3D=function(C,Q,rt=null,lt=null,J=0){return C.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,lt=arguments[1]||null,C=arguments[2],Q=arguments[3],J=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Q,rt,lt,J)},this.initRenderTarget=function(C){Yt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Ct.unbindTexture()},this.resetState=function(){B=0,z=0,G=null,Ct.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=De._getDrawingBufferColorSpace(e),i.unpackColorSpace=De._getUnpackColorSpace()}}function hR(){const o=document.createElement("canvas");o.width=512,o.height=512;const e=o.getContext("2d");e.fillStyle="#FFB61D",e.fillRect(0,0,512,512),e.fillStyle="#FFF7E8",e.beginPath(),e.arc(256,256,178,0,Math.PI*2),e.fill(),e.lineWidth=6,e.strokeStyle="#231109",e.stroke(),e.fillStyle="#231109",e.beginPath(),e.ellipse(256,118,36,15,0,0,Math.PI*2),e.fill(),e.fillStyle="#231109",e.beginPath(),e.ellipse(256,186,62,28,0,0,Math.PI*2),e.fill(),e.fillStyle="#FFF8EE",e.font="900 20px FuturaCond, Arial Narrow, sans-serif",e.textAlign="center",e.fillText("DAILY",256,183),e.fillStyle="#FF7A3D",e.fillText("POUR",256,203),e.fillStyle="#231109",e.font="900 58px FuturaCond, Arial Narrow, sans-serif",e.fillText("HOUSE",256,272),e.fillText("ROAST",256,326),e.font="800 18px FuturaCond, Arial Narrow, sans-serif";const i="ROASTED IN SMALL BATCHES • FRESH DAILY";e.save(),e.translate(256,256);for(let c=0;c<i.length;c++){const f=-Math.PI*.8+c/(i.length-1)*Math.PI*1.1;e.save(),e.rotate(f+Math.PI/2),e.fillText(i[c],0,-210),e.restore()}e.restore(),e.fillStyle="#231109",e.font="800 28px FuturaCond, Arial Narrow, sans-serif",e.fillText("ESPRESSO • BAR",256,466),e.fillStyle="#231109";for(let c=0;c<16;c++)e.fillRect(196+c*7.5,355,c%3===0?4:2,30);const r=new Cx(o);return r.colorSpace=$n,r}function pR({onCupClick:o}){const e=we.useRef(null),i=we.useRef(0);return we.useEffect(()=>{const r=e.current;if(!r)return;const c=r.clientWidth||380,f=r.clientHeight||360,d=new Rx,h=new fi(32,c/f,.1,100);h.position.set(0,.35,6.2);const p=new Bx({alpha:!0,antialias:!0,powerPreference:"high-performance"});p.setSize(c,f),p.setPixelRatio(Math.min(window.devicePixelRatio,2)),p.toneMapping=wp,p.toneMappingExposure=1.12,r.appendChild(p.domElement);const v=new Ux(16774368,1.35);d.add(v);const _=new Eu(16777215,2.2);_.position.set(4,6,5),d.add(_);const m=new Eu(16758301,1.1);m.position.set(-5,-2,3),d.add(m);const x=new Ks;d.add(x);const E=1.48,T=1.05,R=new ml({color:15128252,roughness:.38,metalness:.04,clearcoat:.35,clearcoatRoughness:.3}),S=hR(),y=new Li({map:S,roughness:.32,metalness:.05}),F=new Li({color:3874318,roughness:.55}),P=new io(E,E,T,64,1,!1);P.rotateX(Math.PI/2);const U=new fn(P,[R,y,F]);U.rotation.z=Math.PI/2,x.add(U);const X=new fo(E*.985,.055,20,64),B=new Li({color:16758301,roughness:.25,metalness:.35}),z=new fn(X,B);z.position.z=T/2+.01,x.add(z);const G=new fo(E*.72,.025,16,48),D=new Li({color:2298121,roughness:.5}),w=new fn(G,D);w.position.z=T/2+.015,x.add(w);const I=new Ks,$=new bu(.14,16,12);$.scale(1.35,.85,.95);const nt=new Li({color:3808269,roughness:.4}),ut=[];for(let Ht=0;Ht<3;Ht++){const Qt=new fn($,nt),N=Ht/3*Math.PI*2;Qt.position.set(Math.cos(N)*2.05,Math.sin(N)*2.05,.3),Qt.rotation.set(N,Ht*.9,.4),I.add(Qt),ut.push(Qt)}x.add(I),x.rotation.set(-.18,.46,.08);let ct=.46,k=-.18;const it=Ht=>{const Qt=Ht.clientX/window.innerWidth*2-1,N=Ht.clientY/window.innerHeight*2-1;ct=.42+Qt*.32,k=-.16+N*.22};window.addEventListener("pointermove",it,{passive:!0});let W=0;const _t=new Lx,yt=()=>{W=requestAnimationFrame(yt);const Ht=_t.getElapsedTime();i.current*=.94,x.rotation.y+=(ct-x.rotation.y)*.06+i.current*.16,x.rotation.x+=(k-x.rotation.x)*.06,x.rotation.z=Math.sin(Ht*1.1)*.05,x.position.y=Math.sin(Ht*1.6)*.08,I.rotation.z=Ht*.35,ut.forEach((Qt,N)=>{Qt.rotation.x=Ht*.8+N,Qt.rotation.y=Ht*.6+N}),p.render(d,h)};yt();const It=()=>{if(!r)return;const Ht=r.clientWidth||380,Qt=r.clientHeight||360;h.aspect=Ht/Qt,h.updateProjectionMatrix(),p.setSize(Ht,Qt)};return window.addEventListener("resize",It),()=>{cancelAnimationFrame(W),window.removeEventListener("pointermove",it),window.removeEventListener("resize",It),S.dispose(),P.dispose(),X.dispose(),G.dispose(),$.dispose(),p.dispose(),p.domElement.parentNode===r&&r.removeChild(p.domElement)}},[]),b.jsx("div",{ref:e,role:"button",tabIndex:0,"aria-label":"Interactive Daily Pour house roast medallion — click to spin",onClick:()=>{i.current=1.8,o==null||o()},onKeyDown:r=>{(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),i.current=1.8,o==null||o())},className:"h-[280px] w-[300px] sm:h-[330px] sm:w-[360px] select-none transition-transform duration-300 hover:scale-105"})}function mR(){const[o,e]=we.useState(!1),[i,r]=we.useState(0);we.useEffect(()=>{const d=()=>r(window.scrollY);return window.addEventListener("scroll",d,{passive:!0}),()=>window.removeEventListener("scroll",d)},[]);const c=()=>{const d=In.toggle();e(d)},f=Math.min(340,60+i*.55);return b.jsxs("section",{id:"hero",className:"crinkle-surface relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#FF7A3D] text-[#231109]",children:[b.jsx("div",{className:"relative z-20 flex items-start justify-between px-5 pt-4 sm:px-8 sm:pt-5",children:b.jsxs("div",{className:"flex items-start gap-2.5",children:[b.jsx("span",{className:"dotted-v mt-0.5 h-8 text-[#231109]"}),b.jsxs("p",{className:"font-heading text-xs font-extrabold uppercase leading-[1.08] tracking-tight sm:text-sm",children:["BREWED WITH YOU EVERY",b.jsx("br",{}),"MORNING SINCE DAY ONE"]})]})}),b.jsxs("div",{className:"relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center px-4 pt-2 pb-16 sm:pt-4",children:[b.jsxs("div",{className:"mb-1 flex items-center justify-center gap-3 sm:gap-5",children:[b.jsx("span",{className:"font-heading text-base font-extrabold tracking-tight sm:text-2xl",children:"WE'RE"}),b.jsxs("div",{className:"relative -rotate-2 rounded-[999px] border-[3px] border-[#231109] bg-[#231109] px-5 py-1.5 shadow-[0_6px_0_rgba(35,17,9,0.25)] sm:px-7 sm:py-2",children:[b.jsx("span",{className:"absolute -right-4 top-0 font-heading text-[10px] font-bold text-[#231109]",children:"TM"}),b.jsxs("div",{className:"flex flex-col items-center leading-[0.86]",children:[b.jsx("span",{className:"font-heading text-xl font-extrabold tracking-tight text-[#FFF8EE] sm:text-3xl",children:"DAILY"}),b.jsx("span",{className:"font-heading text-xl font-extrabold tracking-tight text-[#FFB61D] sm:text-3xl",children:"POUR"})]})]}),b.jsx("span",{className:"font-heading text-base font-extrabold tracking-tight sm:text-2xl",children:"HERE TO"})]}),b.jsxs("h1",{"aria-label":"POUR FOR YOU",className:"font-heading select-none text-center font-extrabold uppercase tracking-[-0.03em] leading-[0.82]",children:[b.jsx("span",{className:"block text-[21vw] sm:text-[13.8vw] lg:text-[185px]",children:"POUR".split("").map((d,h)=>b.jsx("span",{className:"tilted-char",children:d},`p-${h}`))}),b.jsx("span",{className:"block text-[20vw] sm:text-[13.4vw] lg:text-[180px]",children:"FOR YOU".split("").map((d,h)=>b.jsx("span",{className:"tilted-char",children:d},`f-${h}`))})]})]}),b.jsxs("div",{className:"relative z-20 mt-auto w-full",children:[b.jsx("div",{className:"curve-hill-top h-[9vw] min-h-[70px] w-full bg-[#231109]","aria-hidden":"true"}),b.jsx("div",{className:"h-10 w-full bg-[#231109]","aria-hidden":"true"}),b.jsx("div",{className:"pointer-events-auto absolute left-1/2 bottom-2 -translate-x-1/2 z-30",children:b.jsx(pR,{onCupClick:()=>In.playClink(690)})}),b.jsx("div",{"aria-hidden":"true",className:`pointer-events-none absolute left-1/2 top-[88%] z-10 -translate-x-1/2 overflow-hidden transition-all duration-200 ease-out ${i>12?"opacity-100":"opacity-0"}`,style:{width:"86px",height:`${f}px`},children:b.jsx("div",{className:"h-full w-full bg-gradient-to-b from-[#FFE6C4]/55 via-[#FFE6C4]/35 to-[#FFE6C4]/15 backdrop-blur-[1px] border-x border-[#FFF6E8]/20",children:b.jsxs("div",{className:"flex flex-col items-center gap-6 py-6 text-[9px] font-extrabold tracking-[0.2em] text-[#FFF6E8]/40 font-heading uppercase",children:[b.jsx("span",{children:"SINGLE ORIGIN"}),b.jsx("span",{children:"BATCH #042"}),b.jsx("span",{children:"FRESH PULL"})]})})})]}),b.jsxs("button",{type:"button",onClick:c,"aria-label":o?"Mute cafe ambient sound":"Enable cafe ambient sound",className:"fixed bottom-4 right-4 z-50 flex items-center gap-2.5 rounded-full border-2 border-[#231109] bg-[#FFF8EE] p-1.5 pr-3.5 text-[#231109] shadow-xl transition hover:scale-105 sm:bottom-6 sm:right-6",children:[b.jsx("span",{className:`grid h-7 w-7 place-items-center rounded-full border border-[#231109]/30 transition-colors ${o?"bg-[#7AC73E] text-[#1E4205] animate-spin-slow":"bg-[#E6D6BC] text-[#231109]"}`,children:b.jsx("span",{className:"h-2.5 w-2.5 rounded-full bg-[#231109]"})}),o?b.jsx(eM,{className:"h-4 w-4 text-[#231109]"}):b.jsx(iM,{className:"h-4 w-4 text-[#231109]/55"})]})]})}function Qi({item:o,size:e=140,className:i=""}){const r=`coaster-${o.id}-${e}`,{coasterPrimary:c,coasterSecondary:f}=o.palette;return b.jsxs("svg",{width:e,height:e,viewBox:"0 0 200 200",className:`select-none ${i}`,"aria-hidden":"true",children:[b.jsxs("defs",{children:[b.jsx("path",{id:`${r}-top`,d:"M 32,100 A 68,68 0 1,1 168,100"}),b.jsx("path",{id:`${r}-bot`,d:"M 30,104 A 70,70 0 0,0 170,104"})]}),b.jsx("circle",{cx:"100",cy:"100",r:"97",fill:c,stroke:f,strokeWidth:"2.5"}),b.jsx("circle",{cx:"100",cy:"100",r:"61",fill:"#FFF8EE",stroke:f,strokeWidth:"2"}),b.jsx("path",{d:"M83 56 C89 47, 111 47, 117 56 C120 60, 117 65, 111 63 C104 60, 96 60, 89 63 C83 65, 80 60, 83 56 Z",fill:f}),b.jsx("text",{fill:f,fontSize:"9.2",fontWeight:"800",letterSpacing:"1.6",fontFamily:"FuturaCond, sans-serif",children:b.jsx("textPath",{href:`#${r}-top`,startOffset:"50%",textAnchor:"middle",children:o.specText})}),b.jsx("text",{fill:f,fontSize:"11.5",fontWeight:"800",letterSpacing:"1.8",fontFamily:"FuturaCond, sans-serif",children:b.jsx("textPath",{href:`#${r}-bot`,startOffset:"50%",textAnchor:"middle",children:o.coasterTag})}),b.jsxs("g",{transform:"translate(100, 79)",children:[b.jsx("ellipse",{cx:"0",cy:"0",rx:"22",ry:"11",fill:f}),b.jsx("text",{x:"0",y:"-0.5",textAnchor:"middle",fill:"#FFF8EE",fontSize:"7.2",fontWeight:"800",fontFamily:"FuturaCond, sans-serif",letterSpacing:"0.8",children:"DAILY"}),b.jsx("text",{x:"0",y:"7",textAnchor:"middle",fill:"#FF7A3D",fontSize:"7.2",fontWeight:"800",fontFamily:"FuturaCond, sans-serif",letterSpacing:"0.8",children:"POUR"})]}),b.jsx("text",{x:"100",y:"112",textAnchor:"middle",fill:f,fontSize:"21",fontWeight:"800",fontFamily:"FuturaCond, sans-serif",letterSpacing:"-0.5",children:o.shortLabel.split(" ")[0]}),b.jsx("text",{x:"100",y:"130",textAnchor:"middle",fill:f,fontSize:"20",fontWeight:"800",fontFamily:"FuturaCond, sans-serif",letterSpacing:"-0.5",children:o.shortLabel.split(" ").slice(1).join(" ")||"HOUSE"}),b.jsxs("g",{transform:"translate(80, 138)",fill:f,opacity:"0.85",children:[b.jsx("rect",{x:"0",y:"0",width:"2",height:"11"}),b.jsx("rect",{x:"4",y:"0",width:"1.2",height:"11"}),b.jsx("rect",{x:"7",y:"0",width:"3",height:"11"}),b.jsx("rect",{x:"12",y:"0",width:"1.5",height:"11"}),b.jsx("rect",{x:"16",y:"0",width:"2.5",height:"11"}),b.jsx("rect",{x:"21",y:"0",width:"1",height:"11"}),b.jsx("rect",{x:"24",y:"0",width:"3.2",height:"11"}),b.jsx("rect",{x:"29",y:"0",width:"1.5",height:"11"}),b.jsx("rect",{x:"33",y:"0",width:"2.2",height:"11"}),b.jsx("rect",{x:"37",y:"0",width:"2",height:"11"})]})]})}const Un=[{id:"dirty-matcha",name:"Dirty Matcha",shortLabel:"UJI MATCHA",specText:"STONE-MILLED • DOUBLE RISTRETTO • 350ML",coasterTag:"ICED • OAT",word:"earthy",eyebrow:"MEET THE DAILY RITUAL",price:6.5,serving:"Iced 12oz · Stone-whisked",tags:["STONE-GROUND","OAT MILK","DOUBLE RISTRETTO"],copy:"First-harvest Uji whisked cold over oat milk, then crowned with syrupy washed Ethiopian ristretto. Grassy. Silky. Zero crash.",originNote:"Kyoto shaded tencha leaves + Washed Guji espresso pulled at 9 bars.",options:["Oat Barista","Whole Dairy","Extra Shot"],kind:"matcha-glass",palette:{bg:"#7AC73E",ring:"#E7FFA8",word:"#33690B",tagBg:"#214A05",tagInk:"#DCFF9E",ink:"#1E4205",coasterPrimary:"#DDFB7A",coasterSecondary:"#1D4204",cupPrimary:"#5FB42D",cupSecondary:"#F7F1E3",cupAccent:"#3E1E0E"},photos:["/images/cafe-matcha.jpg","/images/cafe-pour-over.jpg"],tapeStyle:"cream"},{id:"yuzu-tonic",name:"Yuzu Espresso Tonic",shortLabel:"YUZU TONIC",specText:"COLD SPARKLE • CITRUS PEEL • 350ML",coasterTag:"SPARKLING",word:"bright",eyebrow:"MEET THE DAILY RITUAL",price:6.25,serving:"Iced 12oz · Flash-chilled",tags:["COLD SPARKLE","YUZU PEEL","SINGLE ORIGIN"],copy:"House-pressed Kochi yuzu cordial over dry botanical tonic and bright Kenya AA espresso. Crisp fizz with honeyed bergamot snap.",originNote:"Kochi mountain yuzu juice + washed Kenya Nyeri filter-roast espresso.",options:["Yuzu Standard","Rosemary Sprig","Decaf Pull"],kind:"yuzu-tonic",palette:{bg:"#FFB61D",ring:"#FFF3AF",word:"#C66700",tagBg:"#4B2500",tagInk:"#FFE99B",ink:"#3C1E00",coasterPrimary:"#FFF099",coasterSecondary:"#3B1E00",cupPrimary:"#FF9F1C",cupSecondary:"#FFEAA7",cupAccent:"#2A1508"},photos:["/images/cafe-espresso-tonic.jpg","/images/cafe-matcha.jpg"],tapeStyle:"kraft"},{id:"brown-sugar-cortado",name:"Brown Sugar Cortado",shortLabel:"CORTADO",specText:"TORCHED CREMA • 1:1 MICROFOAM • 150ML",coasterTag:"HOT • HOUSE",word:"velvet",eyebrow:"MEET THE DAILY RITUAL",price:5.25,serving:"Hot 5oz · Ceramic Demitasse",tags:["TORCHED SUGAR","MICROFOAM","BOLD FINISH"],copy:"Equal parts syrupy double espresso and caramelized muslin milk dusted with Ceylon cinnamon and cracked Okinawa kokuto sugar.",originNote:"Caramelized Brazil Cerrado + honey-processed Colombian roast.",options:["Hot Ceramic","Iced Cortado","Oat Microfoam"],kind:"cortado-cup",palette:{bg:"#DF673C",ring:"#FFE1CE",word:"#8B270A",tagBg:"#331106",tagInk:"#FFD7BF",ink:"#2F0E04",coasterPrimary:"#FFD9C2",coasterSecondary:"#341005",cupPrimary:"#FFF7EE",cupSecondary:"#7A381D",cupAccent:"#D48844"},photos:["/images/cafe-cortado.jpg","/images/cafe-sesame-cortado.jpg"],tapeStyle:"cream"},{id:"black-sesame-latte",name:"Black Sesame Latte",shortLabel:"BLACK SESAME",specText:"ROASTED KUROGOMA • VELVET FOAM • 320ML",coasterTag:"NUTTY • ROAST",word:"roasty",eyebrow:"MEET THE DAILY RITUAL",price:6.75,serving:"Iced or Hot · 11oz",tags:["STONE-MILLED","NUTTY CREMA","ZERO BITTER"],copy:"Slow-toasted black sesame paste whipped into glossy dark foam over silky cold brew concentrate and vanilla bean oat milk.",originNote:"Small-batch stone-ground kurogoma paste blended daily behind the bar.",options:["Iced Layered","Steamed Hot","Salted Cream Cap"],kind:"sesame-tumbler",palette:{bg:"#26283E",ring:"#CFD3F7",word:"#131426",tagBg:"#121324",tagInk:"#D9DCFA",ink:"#F4F5FF",coasterPrimary:"#D7DAFA",coasterSecondary:"#15162B",cupPrimary:"#1D1E26",cupSecondary:"#D9DCE6",cupAccent:"#B89B5E"},photos:["/images/cafe-sesame-cortado.jpg","/images/cafe-pour-over.jpg"],tapeStyle:"charcoal"},{id:"strawberry-brioche",name:"Cloud Brioche",shortLabel:"CLOUD BRIOCHE",specText:"24HR FERMENT • BERRY GLAZE • FRESH 07:00",coasterTag:"WARM BAKE",word:"fluffy",eyebrow:"MEET THE DAILY RITUAL",price:5.5,serving:"Single Pastry · Warm from Rack",tags:["CULTURED BUTTER","BERRY COMPOTE","WARM GLAZE"],copy:"Feather-light 24-hour sourdough brioche ring dipped in crushed strawberry buttermilk icing and freeze-dried berry crunch.",originNote:"French Normandy butter, stoneground pastry flour, morning macerated berries.",options:["Single Ring","Box of 4","With Espresso"],kind:"brioche-ring",palette:{bg:"#FF5C8D",ring:"#FFD6E3",word:"#A11442",tagBg:"#49061B",tagInk:"#FFD9E5",ink:"#3F0518",coasterPrimary:"#FFD9E6",coasterSecondary:"#45061B",cupPrimary:"#FF7BA5",cupSecondary:"#DDA169",cupAccent:"#FFF5F7"},photos:["/images/cafe-pastry.jpg","/images/cafe-tray-showcase.jpg"],tapeStyle:"pink"},{id:"cold-brew-float",name:"Cold Brew Float",shortLabel:"BREW FLOAT",specText:"18-HOUR STEEP • VANILLA GELATO • 360ML",coasterTag:"AFOGATO • COLD",word:"chilled",eyebrow:"MEET THE DAILY RITUAL",price:6.95,serving:"Chilled Glass · Scoop On Top",tags:["18-HOUR STEEP","VANILLA BEAN","SMOOTH KICK"],copy:"Chocolatey 18-hour cold brew infused with toasted chicory and topped with a generous scoop of Madagascar vanilla bean gelato.",originNote:"Sumatra Gayo + Huehuetenango blend cold-steeped at 4°C overnight.",options:["Vanilla Scoop","Salted Caramel","Float + Cookie"],kind:"cold-brew-float",palette:{bg:"#387BFF",ring:"#CEE0FF",word:"#0D3A9E",tagBg:"#08205C",tagInk:"#CFE0FF",ink:"#071C52",coasterPrimary:"#CFE0FF",coasterSecondary:"#09215D",cupPrimary:"#3B2316",cupSecondary:"#FFF7E6",cupAccent:"#7BB1FF"},photos:["/images/cafe-cold-brew.jpg","/images/cafe-espresso-tonic.jpg"],tapeStyle:"cream"}],gR=[{id:"n1",text:"double oat cortado",done:!1},{id:"n2",text:"warm cardamom bun",done:!1},{id:"n3",text:"slow five-min pause",done:!0}];function vR(){const[o,e]=we.useState(gR),i=r=>{In.playPaperPeel(),e(c=>c.map(f=>f.id===r?{...f,done:!f.done}:f))};return b.jsxs("section",{id:"story",className:"crinkle-surface relative overflow-hidden bg-[#231109] pt-24 pb-0 text-[#FFF6E8]",children:[b.jsx("div",{className:"relative z-10 mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16",children:b.jsxs("div",{className:"grid grid-cols-1 items-start gap-12 lg:grid-cols-12",children:[b.jsxs("div",{className:"relative flex flex-col items-start gap-12 lg:col-span-5",children:[b.jsxs("div",{className:"relative ml-2 sm:ml-10 -rotate-2 rounded-sm bg-[#FFD447] p-6 pt-8 text-[#3A1E05] shadow-[0_18px_36px_rgba(0,0,0,0.45)] w-[240px] sm:w-[270px]",children:[b.jsx("div",{className:"tape-strip tape-strip-cream absolute -top-4 left-1/2 h-8 w-24 -translate-x-1/2 rotate-1 rounded-[2px]"}),b.jsxs("div",{"aria-hidden":"true",className:"absolute -left-5 bottom-8 flex -rotate-12 items-center",children:[b.jsx("div",{className:"h-7 w-5 rounded-full border-2 border-[#D7D9DF]"}),b.jsx("div",{className:"-ml-2 h-8 w-5 rounded-sm bg-gradient-to-b from-[#ECEEF2] via-[#C3C6CE] to-[#9A9EA8] shadow"})]}),b.jsx("h3",{className:"font-heading text-2xl font-extrabold uppercase tracking-tight",children:"MORNING SLIP"}),b.jsx("ul",{className:"mt-3 space-y-2.5 text-sm font-script",children:o.map(r=>b.jsx("li",{className:"border-b border-dotted border-[#3A1E05]/35 pb-1.5",children:b.jsxs("button",{type:"button",onClick:()=>i(r.id),className:"flex w-full items-center gap-2 text-left transition hover:opacity-80",children:[b.jsx("span",{className:`inline-grid h-3.5 w-3.5 place-items-center rounded-full border border-[#3A1E05] text-[9px] font-bold ${r.done?"bg-[#3A1E05] text-[#FFD447]":""}`,children:r.done?"✓":""}),b.jsx("span",{className:r.done?"line-through opacity-60":"",children:r.text})]})},r.id))})]}),b.jsxs("div",{className:"relative -ml-2 -rotate-[8deg] rounded-sm bg-[#FFF8EE] p-2.5 shadow-[0_24px_45px_rgba(0,0,0,0.5)] max-w-[390px] sm:max-w-[440px]",children:[b.jsx("div",{className:"tape-strip tape-strip-cream absolute -top-5 right-8 h-9 w-28 rotate-[12deg]"}),b.jsx("img",{src:"/images/cafe-gouache-card.jpg",alt:"Hand-painted cafe botanical postcard with moka pot, lemons, and pastries",className:"h-[250px] w-full object-cover sm:h-[290px]"})]}),b.jsx("svg",{width:"72",height:"68",viewBox:"0 0 72 68",fill:"none",className:"ml-6 -mt-6 text-[#FF7A3D]","aria-hidden":"true",children:b.jsx("path",{d:"M14 4 L14 58 M3 34 L62 34 M42 18 C48 26, 48 42, 42 50",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round"})})]}),b.jsxs("div",{className:"relative lg:col-span-7",children:[b.jsxs("div",{className:"relative ml-auto max-w-[660px] bg-[#C69C6D] p-8 pt-12 text-[#5B310B] shadow-[0_24px_50px_rgba(0,0,0,0.5)] sm:p-12 sm:pt-16",children:[b.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 opacity-35 mix-blend-multiply",style:{backgroundImage:"radial-gradient(#4a2606 0.8px, transparent 0.8px), radial-gradient(#fff 0.6px, transparent 0.6px)",backgroundSize:"14px 14px",backgroundPosition:"0 0, 7px 7px"}}),b.jsx("div",{className:"tape-strip tape-strip-kraft absolute -top-7 right-0 h-16 w-[82%] rotate-[0.8deg]"}),b.jsxs("h2",{className:"font-heading relative z-10 text-4xl font-extrabold uppercase leading-[0.9] tracking-[-0.02em] sm:text-6xl lg:text-[68px]",children:["MONDAY RUSH,",b.jsx("br",{}),"8AM BRAIN FOG,",b.jsx("br",{}),"RAINY AFTERNOONS,",b.jsx("br",{}),"LAST-MINUTE PAUSE.",b.jsx("br",{}),"WE ALWAYS POUR",b.jsx("br",{}),"FOR YOU."]}),b.jsx("p",{className:"font-script relative z-10 mt-6 max-w-sm text-lg text-[#5B310B]/90 sm:text-xl",children:"roasted for quiet mornings. not rushed—just real warmth."})]}),b.jsx("div",{className:"relative z-20 -mt-14 ml-auto mr-2 w-[260px] rotate-[-8deg] overflow-hidden rounded-sm shadow-[0_20px_42px_rgba(0,0,0,0.55)] sm:mr-10 sm:w-[340px]",children:b.jsxs("div",{className:"relative h-[190px] w-full p-5 sm:h-[220px]",style:{backgroundColor:"#FF5C8D",backgroundImage:"repeating-linear-gradient(90deg, rgba(255,255,255,0.22) 0 28px, transparent 28px 56px), repeating-linear-gradient(0deg, rgba(161,20,66,0.22) 0 28px, transparent 28px 56px)"},children:[b.jsx("div",{className:"absolute inset-y-0 left-1/2 w-5 -translate-x-1/2 bg-[#FFF8EE]/95 shadow-sm"}),b.jsx("div",{className:"absolute inset-x-0 top-1/2 h-5 -translate-y-1/2 bg-[#FFF8EE]/95 shadow-sm"}),b.jsx("div",{className:"absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",children:b.jsx("div",{className:"h-9 w-9 rounded-full border-4 border-[#FFF8EE] bg-[#FF5C8D] shadow"})}),b.jsx("div",{className:"absolute bottom-3 left-3 rounded bg-[#FFF8EE] px-2.5 py-1 font-heading text-xs font-extrabold tracking-wide text-[#3F0518]",children:"BAKED 06:30 DAILY"})]})})]})]})}),b.jsx("div",{className:"relative z-30 mt-14 w-full overflow-hidden bg-[#FF7A3D] pt-1 pb-2 text-[#231109] shadow-lg -rotate-[1.6deg] scale-[1.03]",children:b.jsx("div",{className:"flex items-center whitespace-nowrap py-3 animate-marquee",children:[0,1,2,3].map(r=>b.jsxs("div",{className:"flex items-center gap-8 pr-8",children:[b.jsx("span",{className:"font-heading text-3xl font-extrabold uppercase tracking-tight sm:text-5xl",children:"WHEN MORNINGS GET HECTIC, SOMETHING HAS TO WARM"}),b.jsx("span",{className:"inline-block shrink-0 animate-spin-slow",children:b.jsx(Qi,{item:Un[r%Un.length],size:64})})]},r))})})]})}function _R(o){const e=document.createElement("canvas");e.width=512,e.height=512;const i=e.getContext("2d");i.fillStyle=o.palette.coasterPrimary,i.fillRect(0,0,512,512),i.fillStyle="#FFF8EE",i.beginPath(),i.arc(256,256,174,0,Math.PI*2),i.fill(),i.lineWidth=7,i.strokeStyle=o.palette.coasterSecondary,i.stroke(),i.fillStyle=o.palette.coasterSecondary,i.beginPath(),i.ellipse(256,120,34,14,0,0,Math.PI*2),i.fill(),i.fillStyle=o.palette.coasterSecondary,i.beginPath(),i.ellipse(256,184,58,25,0,0,Math.PI*2),i.fill(),i.fillStyle="#FFF8EE",i.font="900 18px FuturaCond, Arial Narrow, sans-serif",i.textAlign="center",i.fillText("DAILY",256,181),i.fillStyle=o.palette.bg,i.fillText("POUR",256,199),i.fillStyle=o.palette.coasterSecondary;const r=o.shortLabel.split(" ");i.font="900 54px FuturaCond, Arial Narrow, sans-serif",i.fillText(r[0],256,266),i.font="900 48px FuturaCond, Arial Narrow, sans-serif",i.fillText(r.slice(1).join(" ")||"HOUSE",256,318),i.font="800 16px FuturaCond, Arial Narrow, sans-serif";const c=o.specText;i.save(),i.translate(256,256);for(let d=0;d<c.length;d++){const h=-Math.PI*.78+d/Math.max(1,c.length-1)*Math.PI*1.15;i.save(),i.rotate(h+Math.PI/2),i.fillText(c[d],0,-210),i.restore()}i.restore(),i.fillStyle=o.palette.coasterSecondary,i.font="900 26px FuturaCond, Arial Narrow, sans-serif",i.fillText(o.coasterTag,256,464);for(let d=0;d<16;d++)i.fillRect(198+d*7.2,344,d%2===0?3.8:1.8,26);const f=new Cx(e);return f.colorSpace=$n,f}function xR({item:o,onSpin:e}){const i=we.useRef(null),r=we.useRef(0);return we.useEffect(()=>{const c=i.current;if(!c)return;const f=c.clientWidth||380,d=c.clientHeight||380,h=new Rx,p=new fi(34,f/d,.1,100);p.position.set(0,.15,6.2);const v=new Bx({alpha:!0,antialias:!0,powerPreference:"high-performance"});v.setSize(f,d),v.setPixelRatio(Math.min(window.devicePixelRatio,2)),v.toneMapping=wp,v.toneMappingExposure=1.1,c.appendChild(v.domElement),h.add(new Ux(16775146,1.4));const _=new Eu(16777215,2.2);_.position.set(3,5,5),h.add(_);const m=new Eu(new de(o.palette.ring),.9);m.position.set(-4,-2,3),h.add(m);const x=new Ks;h.add(x);const E=[],T=_R(o);if(E.push(T),o.kind==="brioche-ring"){const $=new fo(1.12,.56,36,72),nt=new Li({color:new de(o.palette.cupSecondary),roughness:.55}),ut=new fn($,nt);x.add(ut),E.push($,nt);const ct=new fo(1.13,.52,32,72),k=new ml({color:new de(o.palette.cupPrimary),roughness:.14,clearcoat:1,clearcoatRoughness:.08}),it=new fn(ct,k);it.position.z=.09,x.add(it),E.push(ct,k);const W=new io(.55,.55,.08,36);W.rotateX(Math.PI/2);const _t=new Li({map:T,roughness:.3}),yt=new fn(W,[new Li({color:16777215}),_t,_t]);yt.position.set(1.15,-1.05,.45),yt.rotation.z=-.18,x.add(yt),E.push(W,_t)}else{const ut=new ml({color:new de(o.palette.cupPrimary),roughness:.28,clearcoat:.55,clearcoatRoughness:.2}),ct=new Li({map:T,roughness:.25}),k=new Li({color:new de(o.palette.cupAccent),roughness:.5}),it=new io(1.56,1.56,.88,64);it.rotateX(Math.PI/2);const W=new fn(it,[ut,ct,k]);W.rotation.z=Math.PI/2,x.add(W),E.push(it,ut,ct,k);const _t=new io(1.56*1.004,1.56*1.004,.88*.34,64,1,!0);_t.rotateX(Math.PI/2);const yt=new ml({color:new de(o.palette.cupSecondary),roughness:.35,side:Zi}),It=new fn(_t,yt);x.add(It),E.push(_t,yt);const Ht=o.kind==="matcha-glass"||o.kind==="yuzu-tonic"?new po(.42,.42,.42):new bu(.28,24,24),Qt=new ml({color:new de(o.palette.ring),roughness:.12,transmission:o.kind==="yuzu-tonic"?.55:.1,transparent:!0,opacity:.9}),N=new fn(Ht,Qt);N.position.set(-1.62,1.12,.35);const K=new fn(Ht,Qt);K.position.set(1.55,-1.08,.35),K.scale.setScalar(.76),x.add(N,K),E.push(Ht,Qt)}x.scale.setScalar(.68),x.rotation.set(-.1,-.45,.08);let R=!1,S=0,y=0,F=0,P=0;const U=$=>{R=!0,S=$.clientX,y=$.clientY},X=$=>{if(!R)return;const nt=$.clientX-S,ut=$.clientY-y;F=nt*.012,P=ut*.012,x.rotation.y+=F,x.rotation.x+=P,S=$.clientX,y=$.clientY},B=()=>{R=!1},z=v.domElement;z.addEventListener("pointerdown",U),window.addEventListener("pointermove",X,{passive:!0}),window.addEventListener("pointerup",B);let G=0;const D=new Lx,w=()=>{G=requestAnimationFrame(w);const $=D.getElapsedTime();x.scale.lerp(new ot(1,1,1),.12),r.current*=.92,R||(F*=.92,P*=.92,x.rotation.y+=F+r.current*.14,x.rotation.x+=P,x.rotation.y+=(Math.sin($*.9)*.24-x.rotation.y)*.025,x.rotation.x+=(-.08+Math.cos($*.7)*.1-x.rotation.x)*.03),x.position.y=Math.sin($*1.45)*.09,v.render(h,p)};w();const I=()=>{if(!c)return;const $=c.clientWidth||380,nt=c.clientHeight||380;p.aspect=$/nt,p.updateProjectionMatrix(),v.setSize($,nt)};return window.addEventListener("resize",I),()=>{cancelAnimationFrame(G),z.removeEventListener("pointerdown",U),window.removeEventListener("pointermove",X),window.removeEventListener("pointerup",B),window.removeEventListener("resize",I),E.forEach($=>$.dispose()),v.dispose(),z.parentNode===c&&c.removeChild(z)}},[o]),b.jsx("div",{ref:i,role:"button",tabIndex:0,"aria-label":`Interactive 3D ${o.name} — drag or click to spin`,onClick:()=>{r.current=1.6,e==null||e()},onKeyDown:c=>{(c.key==="Enter"||c.key===" ")&&(c.preventDefault(),r.current=1.6,e==null||e())},className:"h-[290px] w-[290px] sm:h-[360px] sm:w-[360px] cursor-grab active:cursor-grabbing select-none"})}function yR({onExplore:o}){const[e,i]=we.useState(0),[r,c]=we.useState(0),[f,d]=we.useState(0),h=Un[e],p=Un[r],v=_=>{const m=(_+Un.length)%Un.length;m!==e&&(In.playPaperPeel(),c(e),i(m),d(x=>x+1))};return b.jsxs("section",{id:"menu-slider",className:"crinkle-surface relative min-h-[100svh] overflow-hidden py-16 sm:py-20 transition-colors duration-500",style:{backgroundColor:p.palette.bg,color:h.palette.ink},children:[b.jsx("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 z-0 animate-arc-sweep",style:{backgroundColor:h.palette.bg}},`sweep-${f}`),b.jsxs("div",{className:"relative z-20 mx-auto flex min-h-[82vh] max-w-[1440px] flex-col justify-between px-5 sm:px-10",children:[b.jsx("div",{className:"flex justify-center",children:b.jsxs("div",{className:"inline-flex items-center gap-2 rounded px-3 py-1.5 shadow-sm transition-colors duration-500",style:{backgroundColor:h.palette.tagBg,color:h.palette.tagInk},children:[b.jsx("span",{className:"dotted-v h-4 opacity-75"}),b.jsx("span",{className:"font-heading text-xs font-extrabold uppercase tracking-wider sm:text-sm",children:h.eyebrow})]})}),b.jsxs("div",{className:"relative my-6 flex flex-1 flex-col items-center justify-center",children:[b.jsxs("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 flex flex-col items-center justify-center select-none",style:{color:h.palette.word},children:[b.jsx("span",{className:"font-heading text-[18vw] font-extrabold uppercase leading-[0.78] tracking-[-0.04em] sm:text-[14vw] lg:text-[175px]",children:"THE"}),b.jsx("span",{className:"font-heading -mt-2 text-[22vw] font-extrabold uppercase leading-[0.8] tracking-[-0.04em] sm:text-[17vw] lg:text-[230px]",children:h.word.toUpperCase()})]}),b.jsx("div",{className:"pointer-events-auto absolute left-2 top-8 hidden -rotate-6 sm:block lg:left-[12%] lg:top-10 z-20 transition-transform duration-500 hover:rotate-0 hover:scale-105",children:b.jsxs("div",{className:"relative rounded-2xl bg-[#FFF8EE]/20 p-1 shadow-[0_20px_40px_rgba(0,0,0,0.28)]",children:[b.jsx("div",{className:`tape-strip tape-strip-${h.tapeStyle} absolute -top-4 left-1/2 h-8 w-24 -translate-x-1/2 rotate-2 rounded-[2px] z-30`}),b.jsx("img",{src:h.photos[0],alt:h.name,className:"h-[145px] w-[145px] rounded-xl object-cover lg:h-[185px] lg:w-[185px]"})]})}),b.jsx("div",{className:"pointer-events-auto absolute right-4 bottom-12 hidden rotate-[8deg] sm:block lg:right-[15%] lg:bottom-8 z-20 transition-transform duration-500 hover:rotate-0 hover:scale-105",children:b.jsxs("div",{className:"relative rounded-2xl bg-[#FFF8EE]/20 p-1 shadow-[0_20px_40px_rgba(0,0,0,0.28)]",children:[b.jsx("div",{className:`tape-strip tape-strip-${h.tapeStyle} absolute -top-4 left-1/2 h-8 w-24 -translate-x-1/2 -rotate-3 rounded-[2px] z-30`}),b.jsx("img",{src:h.photos[1],alt:`${h.name} craft shot`,className:"h-[145px] w-[145px] rounded-xl object-cover lg:h-[185px] lg:w-[185px]"})]})}),b.jsxs("button",{type:"button",onClick:()=>{In.playClink(860),o(h)},"aria-label":`Explore ${h.name}`,className:"group relative z-30 -mb-14 ml-36 sm:ml-56 grid h-24 w-24 place-items-center rounded-full bg-[#FFF8EE] text-[#231109] shadow-2xl transition duration-300 hover:scale-110 sm:h-28 sm:w-28",children:[b.jsx("svg",{viewBox:"0 0 100 100",className:"pointer-events-none absolute inset-1 animate-spin-slow","aria-hidden":"true",children:b.jsx("circle",{cx:"50",cy:"50",r:"45",fill:"none",stroke:"#231109",strokeWidth:"2.5",strokeDasharray:"3 5"})}),b.jsxs("div",{className:"flex flex-col items-center leading-none",children:[b.jsx("span",{className:"font-heading text-lg font-extrabold tracking-tight sm:text-xl",children:"EXPLORE"}),b.jsx("span",{className:"mt-1 grid h-5 w-5 place-items-center rounded-full transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5",style:{backgroundColor:h.palette.bg,color:h.palette.ink},children:b.jsx(ex,{className:"h-3.5 w-3.5 stroke-[2.6]"})})]})]}),b.jsx("div",{className:"relative z-20",children:b.jsx(xR,{item:h,onSpin:()=>In.playClink(740)})})]}),b.jsxs("div",{className:"relative z-30 mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end",children:[b.jsxs("div",{className:"max-w-sm",children:[b.jsx("div",{className:"mb-4 flex flex-col items-start gap-1.5",children:h.tags.map(_=>b.jsxs("div",{className:"inline-flex items-center gap-2 rounded px-2.5 py-1 text-xs font-extrabold uppercase tracking-wide shadow-sm transition-colors duration-300",style:{backgroundColor:h.palette.tagBg,color:h.palette.tagInk},children:[b.jsx("span",{className:"dotted-v h-3 opacity-70"}),b.jsx("span",{className:"font-heading",children:_})]},_))}),b.jsxs("div",{className:"flex items-baseline gap-3",children:[b.jsx("h3",{className:"font-heading text-2xl font-extrabold uppercase tracking-tight",children:h.name}),b.jsxs("span",{className:"font-heading text-lg font-bold opacity-85",children:["$",h.price.toFixed(2)]})]}),b.jsx("p",{className:"mt-2 text-sm font-medium leading-relaxed sm:text-base opacity-95",children:h.copy})]}),b.jsxs("div",{className:"flex flex-col items-start lg:items-end gap-3",children:[b.jsxs("div",{className:"flex items-center gap-3",children:[b.jsx("span",{className:"font-heading text-xs font-extrabold uppercase tracking-widest opacity-90",children:"PICK IT!"}),b.jsxs("div",{className:"flex items-center gap-1.5",children:[b.jsx("button",{type:"button",onClick:()=>v(e-1),"aria-label":"Previous drink",className:"grid h-8 w-8 place-items-center rounded-full border-2 border-current/40 transition hover:scale-110 hover:bg-black/10",children:b.jsx(BE,{className:"h-4 w-4"})}),b.jsx("button",{type:"button",onClick:()=>v(e+1),"aria-label":"Next drink",className:"grid h-8 w-8 place-items-center rounded-full border-2 border-current/40 transition hover:scale-110 hover:bg-black/10",children:b.jsx(GE,{className:"h-4 w-4"})})]})]}),b.jsx("div",{className:"flex flex-wrap items-center gap-2.5 sm:gap-3",children:Un.map((_,m)=>{const x=m===e;return b.jsx("button",{type:"button",onClick:()=>v(m),"aria-label":_.name,"aria-pressed":x,className:`relative rounded-full p-1 transition-all duration-300 ${x?"scale-110 shadow-xl":"scale-95 opacity-80 hover:opacity-100 hover:scale-105"}`,style:{backgroundColor:x?_.palette.ring:"transparent"},children:b.jsx(Qi,{item:_,size:62})},_.id)})})]})]})]}),b.jsx("div",{"aria-hidden":"true",className:"curve-hill-top pointer-events-none absolute bottom-0 left-0 h-[8vw] min-h-[54px] w-full bg-[#7AC73E]"})]})}const Fh=[{index:"01",title:"TO BREW",note:`every good morning
starts poured slow.`,photo:"/images/cafe-pour-over.jpg",coasterLeft:0,coasterRight:2},{index:"02",title:"TO BAKE",note:`cultured butter pulled
warm from the deck.`,photo:"/images/cafe-pastry.jpg",coasterLeft:4,coasterRight:1},{index:"03",title:"TO GATHER",note:`from our bar
to your corner table.`,photo:"/images/cafe-cortado.jpg",coasterLeft:5,coasterRight:3}];function SR(){const o=we.useRef(null),[e,i]=we.useState(0);we.useEffect(()=>{const d=()=>{const h=o.current;if(!h)return;const p=h.getBoundingClientRect(),v=h.offsetHeight-window.innerHeight;if(v<=0)return;const _=-p.top/v;i(Math.max(0,Math.min(1,_)))};return window.addEventListener("scroll",d,{passive:!0}),d(),()=>window.removeEventListener("scroll",d)},[]);const r=d=>{const h=o.current;if(!h)return;In.playClink(700+d*80);const p=h.offsetHeight-window.innerHeight,v=h.offsetTop+d/(Fh.length-1)*p;window.scrollTo({top:v,behavior:"smooth"})},c=e*66.666,f=Math.min(2,Math.floor(e*2.99));return b.jsx("section",{id:"giant-rituals",ref:o,className:"crinkle-surface relative bg-[#7AC73E] text-[#1E4205]",style:{height:"270vh"},children:b.jsxs("div",{className:"sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden pt-16 pb-10 sm:pt-20",children:[b.jsxs("div",{className:"relative z-20 mx-auto max-w-3xl px-4 text-center",children:[b.jsxs("div",{className:"mb-2 flex items-center justify-center gap-2",children:[b.jsx("span",{className:"dotted-v h-4 text-[#1E4205]"}),b.jsx("h5",{className:"font-heading text-xs font-extrabold uppercase tracking-widest sm:text-sm",children:"WHY WE EXIST"})]}),b.jsxs("h2",{className:"font-heading text-4xl font-extrabold uppercase leading-[0.88] tracking-[-0.025em] sm:text-6xl",children:["WE'RE HERE",b.jsx("br",{}),"FOR THE EVERYDAY",b.jsx("br",{}),"RITUALS."]})]}),b.jsx("div",{className:"relative flex flex-1 items-center overflow-hidden",children:b.jsx("div",{className:"flex w-[300vw] items-center will-change-transform transition-transform duration-100 ease-out",style:{transform:`translate3d(-${c}%, 0, 0)`},children:Fh.map(d=>b.jsx("div",{className:"relative flex w-[100vw] shrink-0 items-center justify-center px-6 sm:px-16",children:b.jsxs("div",{className:"relative flex items-center gap-4 sm:gap-8",children:[b.jsx("div",{className:"hidden sm:grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-[#1E4205] font-script text-2xl font-bold rotate-[-8deg]",children:d.index}),b.jsxs("div",{className:"relative flex items-center",children:[b.jsx("h3",{className:"font-heading select-none whitespace-nowrap text-[20vw] font-extrabold uppercase leading-[0.8] tracking-[-0.03em] sm:text-[18vw] lg:text-[230px]",children:d.title}),b.jsxs("div",{className:"absolute left-[43%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-20",children:[b.jsxs("div",{className:"relative -rotate-3 rounded-2xl bg-[#FFF8EE]/25 p-1 shadow-[0_24px_45px_rgba(15,40,4,0.38)]",children:[b.jsx("div",{className:"tape-strip tape-strip-kraft absolute -top-5 left-1/2 h-9 w-28 -translate-x-1/2 rotate-2 rounded-[2px] z-30"}),b.jsx("img",{src:d.photo,alt:d.title,className:"h-[130px] w-[130px] rounded-xl object-cover sm:h-[210px] sm:w-[210px] lg:h-[240px] lg:w-[240px]"})]}),b.jsxs("div",{className:"mt-2 ml-4 flex items-start gap-2",children:[b.jsx("svg",{width:"26",height:"24",viewBox:"0 0 26 24",fill:"none","aria-hidden":"true",children:b.jsx("path",{d:"M12 2 L12 22 M3 10 L24 10",stroke:"#1E4205",strokeWidth:"1.8"})}),b.jsx("p",{className:"font-script whitespace-pre-line text-sm leading-tight text-[#1E4205] sm:text-base",children:d.note})]})]}),b.jsx("div",{className:"pointer-events-none absolute -right-12 -top-10 hidden sm:block animate-float-gentle z-30",children:b.jsx(Qi,{item:Un[d.coasterLeft],size:135})}),b.jsx("div",{className:"pointer-events-none absolute left-[62%] -bottom-12 hidden md:block animate-spin-slow z-30",children:b.jsx(Qi,{item:Un[d.coasterRight],size:120})})]})]})},d.index))})}),b.jsx("div",{className:"relative z-20 flex items-center justify-center gap-3 px-4",children:Fh.map((d,h)=>b.jsxs("button",{type:"button",onClick:()=>r(h),className:`rounded-full px-3.5 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider transition ${f===h?"bg-[#1E4205] text-[#DDFB7A] shadow-md scale-105":"border border-[#1E4205]/40 text-[#1E4205] hover:bg-[#1E4205]/10"}`,children:[d.index," · ",d.title]},d.index))})]})})}const ER=[{label:"OUR MENU",href:"#menu-slider"},{label:"ABOUT",href:"#story"},{label:"RITUALS",href:"#giant-rituals"},{label:"VISIT",href:"#visit",action:"visit"}];function MR({onSelectDrink:o,onOpenVisit:e}){const[i,r]=we.useState(null),c=(f,d)=>{In.playClink(820),r(f),setTimeout(()=>r(null),500),d&&o(d)};return b.jsxs(b.Fragment,{children:[b.jsx("section",{className:"crinkle-surface relative overflow-hidden bg-[#7AC73E] px-5 pt-10 pb-24 text-[#231109] sm:px-10",children:b.jsxs("div",{className:"relative z-10 mx-auto flex max-w-5xl flex-col items-center justify-center lg:flex-row lg:items-center",children:[b.jsx("div",{className:"relative w-full max-w-[540px] overflow-hidden rounded-2xl shadow-[0_28px_60px_rgba(12,35,3,0.36)]",children:b.jsx("img",{src:"/images/cafe-tray-showcase.jpg",alt:"Daily Pour tray filled with matcha latte, yuzu espresso tonic, pastries, and roasted beans",className:"h-[340px] w-full object-cover sm:h-[420px]"})}),b.jsxs("div",{className:"relative z-20 -mt-10 w-full max-w-[440px] rounded-xl bg-[#FF7A3D] p-8 text-[#231109] shadow-[0_24px_50px_rgba(35,17,9,0.35)] lg:-ml-20 lg:mt-16 sm:p-10",children:[b.jsx("div",{className:"tape-strip tape-strip-kraft absolute -top-6 right-8 h-12 w-40 rotate-[-4deg] rounded-[2px]"}),b.jsxs("h2",{className:"font-heading text-5xl font-extrabold uppercase leading-[0.86] tracking-[-0.025em] sm:text-6xl lg:text-[68px]",children:["LET'S",b.jsx("br",{}),"MAKE IT",b.jsx("br",{}),"YOURS!"]}),b.jsx("p",{className:"font-script mt-3 text-xl font-normal text-[#231109]/90",children:"For every quiet table that lingers."})]})]})}),b.jsx("div",{className:"bg-[#7AC73E]",children:b.jsx("div",{className:"curve-hill-top h-[8vw] min-h-[54px] w-full bg-[#231109]","aria-hidden":"true"})}),b.jsxs("footer",{className:"crinkle-surface relative overflow-hidden bg-[#231109] px-5 pt-10 pb-8 text-[#FF7A3D] sm:px-10",children:[b.jsx("nav",{"aria-label":"Footer",className:"relative z-20 mx-auto max-w-6xl",children:b.jsx("ul",{className:"grid grid-cols-2 gap-6 text-center sm:grid-cols-4",children:ER.map(f=>b.jsx("li",{className:"flex flex-col items-center",children:b.jsxs("a",{href:f.href,onClick:d=>{In.playClink(740),f.action==="visit"&&(d.preventDefault(),e())},className:"group inline-flex flex-col items-center gap-2 transition hover:text-[#FFB61D]",children:[b.jsx("span",{className:"font-heading text-2xl font-extrabold uppercase tracking-tight sm:text-3xl",children:f.label}),b.jsx("span",{className:"h-2 w-2 rounded-full bg-[#7AC73E] transition-transform duration-300 group-hover:scale-150"})]})},f.label))})}),b.jsxs("div",{className:"relative z-10 mx-auto mt-14 flex min-h-[340px] max-w-6xl flex-col items-center justify-center sm:min-h-[410px]",children:[b.jsx("div",{className:"-rotate-2 rounded-full border-2 border-[#FF7A3D] bg-[#231109] px-6 py-2 shadow-lg",children:b.jsxs("div",{className:"flex flex-col items-center leading-[0.86]",children:[b.jsx("span",{className:"font-heading text-xl font-extrabold text-[#FFF8EE]",children:"DAILY"}),b.jsx("span",{className:"font-heading text-xl font-extrabold text-[#FFB61D]",children:"POUR"})]})}),b.jsxs("h2",{className:"font-heading mt-1 select-none text-center text-[17vw] font-extrabold uppercase leading-[0.8] tracking-[-0.03em] text-[#7AC73E] sm:text-[13vw] lg:text-[175px]",children:[b.jsx("span",{className:"block",children:"POUR"}),b.jsx("span",{className:"block",children:"FOR YOU"})]}),b.jsxs("div",{className:"pointer-events-none absolute inset-0",children:[b.jsx("button",{type:"button",onClick:()=>c("b0",Un[2]),"aria-label":"Open Brown Sugar Cortado",className:`pointer-events-auto absolute left-[4%] top-[24%] hidden sm:block transition-transform duration-300 hover:scale-110 hover:-rotate-6 ${i==="b0"?"-translate-y-6 scale-110":""}`,children:b.jsx(Qi,{item:Un[2],size:135,className:"-rotate-12"})}),b.jsx("button",{type:"button",onClick:()=>c("b1",Un[3]),"aria-label":"Open Black Sesame Latte",className:`pointer-events-auto absolute left-[18%] bottom-[4%] hidden md:block transition-transform duration-300 hover:scale-110 ${i==="b1"?"-translate-y-6 scale-110":""}`,children:b.jsx(Qi,{item:Un[3],size:130,className:"rotate-6"})}),b.jsx("button",{type:"button",onClick:()=>c("b2",Un[4]),"aria-label":"Open Cloud Brioche",className:`pointer-events-auto absolute left-[46%] bottom-[-6%] hidden lg:block transition-transform duration-300 hover:scale-110 ${i==="b2"?"-translate-y-6 scale-110":""}`,children:b.jsx(Qi,{item:Un[4],size:135,className:"-rotate-3"})}),b.jsx("button",{type:"button",onClick:()=>c("b3",Un[5]),"aria-label":"Open Cold Brew Float",className:`pointer-events-auto absolute right-[15%] bottom-[12%] hidden sm:block transition-transform duration-300 hover:scale-110 ${i==="b3"?"-translate-y-6 scale-110":""}`,children:b.jsx(Qi,{item:Un[5],size:135,className:"rotate-12"})}),b.jsx("button",{type:"button",onClick:()=>{In.playClink(900),e()},"aria-label":"Hours & Address",className:"pointer-events-auto absolute right-[3%] top-[24%] hidden sm:grid h-24 w-24 place-items-center rounded-full bg-[#7AC73E] font-heading text-sm font-extrabold uppercase tracking-wider text-[#1E4205] shadow-xl transition hover:scale-110 hover:rotate-6",children:"HOURS ↗"})]})]}),b.jsx("p",{className:"relative z-20 mt-10 text-center text-xs font-medium text-[#FFF6E8]/75",children:"Copyright © 2026 Daily Pour Coffee & Bakehouse · Roasted Small-Batch Daily"})]})]})}function TR({item:o,onClose:e,onAdd:i}){const[r,c]=we.useState(0);if(!o)return null;const f=o.options[r]||o.options[0];return b.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",onClick:e,children:b.jsxs("div",{className:"crinkle-surface relative w-full max-w-2xl overflow-hidden rounded-3xl border-2 border-[#231109] bg-[#FFF8EE] p-6 text-[#231109] shadow-2xl sm:p-8",onClick:d=>d.stopPropagation(),children:[b.jsx("button",{type:"button",onClick:e,"aria-label":"Close item details",className:"absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#231109]/10 text-[#231109] transition hover:bg-[#231109] hover:text-[#FFF8EE]",children:b.jsx(Rp,{className:"h-4 w-4"})}),b.jsxs("div",{className:"grid grid-cols-1 items-center gap-6 sm:grid-cols-12",children:[b.jsxs("div",{className:"flex flex-col items-center sm:col-span-5",children:[b.jsx("img",{src:o.photos[0],alt:o.name,className:"h-52 w-52 rounded-2xl border-2 border-[#231109]/15 object-cover shadow-lg -rotate-2"}),b.jsx("div",{className:"-mt-10 ml-24",children:b.jsx(Qi,{item:o,size:88})})]}),b.jsxs("div",{className:"sm:col-span-7",children:[b.jsx("span",{className:"inline-block rounded-full px-3 py-1 font-heading text-xs font-extrabold uppercase tracking-wider",style:{backgroundColor:o.palette.tagBg,color:o.palette.tagInk},children:o.serving}),b.jsx("h3",{className:"font-heading mt-3 text-4xl font-extrabold uppercase tracking-tight",children:o.name}),b.jsx("p",{className:"mt-2 text-sm leading-relaxed text-[#231109]/80",children:o.copy}),b.jsx("p",{className:"mt-2 text-xs font-semibold text-[#231109]/65",children:o.originNote}),b.jsxs("div",{className:"mt-5",children:[b.jsx("p",{className:"font-heading text-xs font-extrabold uppercase tracking-widest text-[#231109]/65",children:"CUSTOMIZE POUR"}),b.jsx("div",{className:"mt-2 flex flex-wrap gap-2",children:o.options.map((d,h)=>b.jsx("button",{type:"button",onClick:()=>{In.playClink(740),c(h)},className:`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${r===h?"bg-[#231109] text-[#FFF8EE]":"border border-[#231109]/25 bg-white text-[#231109] hover:border-[#231109]"}`,children:d},d))})]}),b.jsxs("div",{className:"mt-6 flex items-center justify-between border-t border-dotted border-[#231109]/30 pt-4",children:[b.jsxs("div",{children:[b.jsx("span",{className:"block text-[11px] font-bold uppercase tracking-widest text-[#231109]/55",children:"COUNTER PRICE"}),b.jsxs("span",{className:"font-heading text-3xl font-extrabold",children:["$",o.price.toFixed(2)]})]}),b.jsxs("button",{type:"button",onClick:()=>{In.playClink(880),i(o,f),e()},className:"flex items-center gap-2 rounded-full bg-[#FF7A3D] px-6 py-3 font-heading text-lg font-extrabold uppercase tracking-wide text-[#231109] shadow-md transition hover:scale-105 hover:bg-[#FFB61D]",children:[b.jsx(Ih,{className:"h-4 w-4"}),"ADD TO TRAY"]})]})]})]})]})})}function bR({open:o,items:e,onClose:i,onUpdateQty:r,onClear:c}){const[f,d]=we.useState(!1);if(!o)return null;const h=e.reduce((p,v)=>p+v.item.price*v.qty,0);return b.jsx("div",{className:"fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs",onClick:i,children:b.jsxs("aside",{"aria-label":"Pickup Tray",onClick:p=>p.stopPropagation(),className:"flex h-full w-full max-w-md flex-col justify-between bg-[#FFF8EE] p-6 text-[#231109] shadow-2xl",children:[b.jsxs("div",{children:[b.jsxs("div",{className:"flex items-center justify-between border-b border-dotted border-[#231109]/35 pb-4",children:[b.jsxs("div",{children:[b.jsx("h3",{className:"font-heading text-3xl font-extrabold uppercase tracking-tight",children:"YOUR PICKUP TRAY"}),b.jsx("p",{className:"text-xs font-medium text-[#231109]/65",children:"Ready in ~8 mins at the espresso bar"})]}),b.jsx("button",{type:"button",onClick:i,"aria-label":"Close pickup tray",className:"grid h-9 w-9 place-items-center rounded-full bg-[#231109]/10 hover:bg-[#231109] hover:text-[#FFF8EE]",children:b.jsx(Rp,{className:"h-4 w-4"})})]}),f?b.jsxs("div",{className:"mt-12 rounded-2xl border-2 border-[#7AC73E] bg-[#E7FFA8]/55 p-6 text-center",children:[b.jsx("div",{className:"mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#1E4205] text-[#DDFB7A]",children:b.jsx(jE,{className:"h-6 w-6"})}),b.jsx("h4",{className:"font-heading mt-3 text-2xl font-extrabold uppercase",children:"ORDER TICKET #408"}),b.jsx("p",{className:"mt-1 text-sm text-[#231109]/80",children:"Barista ticket printed. Your drinks & pastries will hit the marble pass in 8 minutes."}),b.jsx("button",{type:"button",onClick:()=>{d(!1),i()},className:"mt-4 rounded-full bg-[#231109] px-5 py-2 font-heading text-sm font-extrabold uppercase text-[#FFF8EE]",children:"BACK TO CAFE"})]}):e.length===0?b.jsxs("div",{className:"mt-16 text-center",children:[b.jsx("p",{className:"font-script text-xl text-[#231109]/70",children:"your tray is empty right now..."}),b.jsx("p",{className:"mt-2 text-xs text-[#231109]/55",children:"Pick any drink or brioche in the slider and click EXPLORE to add to tray."})]}):b.jsx("ul",{className:"mt-5 space-y-3 overflow-y-auto max-h-[58vh] pr-1",children:e.map(p=>b.jsxs("li",{className:"flex items-center justify-between gap-3 rounded-2xl border border-[#231109]/15 bg-white p-3 shadow-xs",children:[b.jsxs("div",{className:"flex items-center gap-3",children:[b.jsx(Qi,{item:p.item,size:46}),b.jsxs("div",{children:[b.jsx("p",{className:"font-heading text-lg font-extrabold uppercase leading-none",children:p.item.name}),b.jsx("p",{className:"mt-0.5 text-xs text-[#231109]/65",children:p.option})]})]}),b.jsxs("div",{className:"flex items-center gap-2",children:[b.jsx("button",{type:"button",onClick:()=>r(p.item.id,p.option,-1),"aria-label":"Decrease quantity",className:"grid h-7 w-7 place-items-center rounded-full border border-[#231109]/25 hover:bg-[#231109] hover:text-white",children:b.jsx(KE,{className:"h-3 w-3"})}),b.jsx("span",{className:"w-5 text-center font-heading text-base font-extrabold",children:p.qty}),b.jsx("button",{type:"button",onClick:()=>r(p.item.id,p.option,1),"aria-label":"Increase quantity",className:"grid h-7 w-7 place-items-center rounded-full border border-[#231109]/25 hover:bg-[#231109] hover:text-white",children:b.jsx(JE,{className:"h-3 w-3"})})]})]},`${p.item.id}-${p.option}`))})]}),e.length>0&&!f&&b.jsxs("div",{className:"border-t border-dotted border-[#231109]/35 pt-4",children:[b.jsxs("div",{className:"flex items-center justify-between",children:[b.jsx("span",{className:"font-heading text-sm font-extrabold uppercase tracking-wider text-[#231109]/65",children:"ESTIMATED TOTAL"}),b.jsxs("span",{className:"font-heading text-3xl font-extrabold",children:["$",h.toFixed(2)]})]}),b.jsx("button",{type:"button",onClick:()=>{In.playClink(920),d(!0),c()},className:"mt-4 w-full rounded-full bg-[#FF7A3D] py-3.5 font-heading text-xl font-extrabold uppercase tracking-wide text-[#231109] shadow-lg transition hover:bg-[#FFB61D]",children:"SEND ORDER TO BAR →"})]})]})})}function AR({open:o,onClose:e}){return o?b.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm",onClick:e,children:b.jsxs("div",{onClick:i=>i.stopPropagation(),className:"crinkle-surface relative w-full max-w-lg rounded-3xl border-2 border-[#231109] bg-[#FFB61D] p-7 text-[#231109] shadow-2xl",children:[b.jsx("button",{type:"button",onClick:e,"aria-label":"Close hours & location",className:"absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#231109]/15 hover:bg-[#231109] hover:text-[#FFF8EE]",children:b.jsx(Rp,{className:"h-4 w-4"})}),b.jsx("span",{className:"font-heading text-xs font-extrabold uppercase tracking-widest",children:"DAILY POUR FLAGSHIP BAR"}),b.jsx("h3",{className:"font-heading mt-1 text-5xl font-extrabold uppercase leading-none",children:"COME PULL A CHAIR"}),b.jsxs("div",{className:"mt-6 space-y-4 rounded-2xl bg-[#FFF8EE] p-5",children:[b.jsxs("div",{className:"flex items-start gap-3",children:[b.jsx(WE,{className:"mt-0.5 h-5 w-5 shrink-0 text-[#FF7A3D]"}),b.jsxs("div",{children:[b.jsx("p",{className:"font-heading text-lg font-extrabold uppercase",children:"142 MARIGOLD ALLEY"}),b.jsx("p",{className:"text-sm text-[#231109]/75",children:"Courtyard Corner · Sunlit Roastery & Bakery Window"})]})]}),b.jsxs("div",{className:"flex items-start gap-3 border-t border-dotted border-[#231109]/25 pt-3",children:[b.jsx(YE,{className:"mt-0.5 h-5 w-5 shrink-0 text-[#7AC73E]"}),b.jsxs("div",{children:[b.jsx("p",{className:"font-heading text-lg font-extrabold uppercase",children:"MON–SUN · 06:30 – 18:00"}),b.jsx("p",{className:"text-sm text-[#231109]/75",children:"First brioche batch hits the counter at 07:00. Espresso dials tuned hourly."})]})]})]})]})}):null}function RR(){const[o,e]=we.useState(null),[i,r]=we.useState(!1),[c,f]=we.useState(!1),[d,h]=we.useState([]),p=(m,x)=>{h(E=>{const T=E.findIndex(R=>R.item.id===m.id&&R.option===x);return T>=0?E.map((R,S)=>S===T?{...R,qty:R.qty+1}:R):[...E,{item:m,option:x,qty:1}]}),r(!0)},v=(m,x,E)=>{h(T=>T.map(R=>R.item.id===m&&R.option===x?{...R,qty:R.qty+E}:R).filter(R=>R.qty>0))},_=d.reduce((m,x)=>m+x.qty,0);return b.jsxs("div",{className:"relative min-h-screen bg-[#231109] selection:bg-[#FFB61D] selection:text-[#231109]",children:[b.jsx("div",{className:"paper-noise","aria-hidden":"true"}),b.jsx(UE,{}),b.jsx(oM,{bagCount:_,onOpenBag:()=>r(!0),onOpenVisit:()=>f(!0)}),b.jsxs("main",{id:"main",children:[b.jsx(mR,{}),b.jsx(vR,{}),b.jsx(yR,{onExplore:m=>e(m)}),b.jsx(SR,{}),b.jsx(MR,{onSelectDrink:m=>e(m),onOpenVisit:()=>f(!0)})]}),b.jsx(TR,{item:o,onClose:()=>e(null),onAdd:p}),b.jsx(bR,{open:i,items:d,onClose:()=>r(!1),onUpdateQty:v,onClear:()=>h([])}),b.jsx(AR,{open:c,onClose:()=>f(!1)})]})}DE.createRoot(document.getElementById("root")).render(b.jsx(we.StrictMode,{children:b.jsx(RR,{})}));
