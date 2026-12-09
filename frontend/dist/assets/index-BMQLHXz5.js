(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function ug(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Cu={exports:{}},Io={},Ru={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function Dv(){if(jp)return _t;jp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),_=Symbol.iterator;function x(N){return N===null||typeof N!="object"?null:(N=_&&N[_]||N["@@iterator"],typeof N=="function"?N:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,w={};function S(N,$,Ce){this.props=N,this.context=$,this.refs=w,this.updater=Ce||y}S.prototype.isReactComponent={},S.prototype.setState=function(N,$){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,$,"setState")},S.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function v(){}v.prototype=S.prototype;function D(N,$,Ce){this.props=N,this.context=$,this.refs=w,this.updater=Ce||y}var I=D.prototype=new v;I.constructor=D,T(I,S.prototype),I.isPureReactComponent=!0;var C=Array.isArray,k=Object.prototype.hasOwnProperty,O={current:null},F={key:!0,ref:!0,__self:!0,__source:!0};function G(N,$,Ce){var J,he={},xe=null,me=null;if($!=null)for(J in $.ref!==void 0&&(me=$.ref),$.key!==void 0&&(xe=""+$.key),$)k.call($,J)&&!F.hasOwnProperty(J)&&(he[J]=$[J]);var Re=arguments.length-2;if(Re===1)he.children=Ce;else if(1<Re){for(var Le=Array(Re),Je=0;Je<Re;Je++)Le[Je]=arguments[Je+2];he.children=Le}if(N&&N.defaultProps)for(J in Re=N.defaultProps,Re)he[J]===void 0&&(he[J]=Re[J]);return{$$typeof:s,type:N,key:xe,ref:me,props:he,_owner:O.current}}function P(N,$){return{$$typeof:s,type:N.type,key:$,ref:N.ref,props:N.props,_owner:N._owner}}function R(N){return typeof N=="object"&&N!==null&&N.$$typeof===s}function z(N){var $={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(Ce){return $[Ce]})}var ne=/\/+/g;function Q(N,$){return typeof N=="object"&&N!==null&&N.key!=null?z(""+N.key):$.toString(36)}function ue(N,$,Ce,J,he){var xe=typeof N;(xe==="undefined"||xe==="boolean")&&(N=null);var me=!1;if(N===null)me=!0;else switch(xe){case"string":case"number":me=!0;break;case"object":switch(N.$$typeof){case s:case e:me=!0}}if(me)return me=N,he=he(me),N=J===""?"."+Q(me,0):J,C(he)?(Ce="",N!=null&&(Ce=N.replace(ne,"$&/")+"/"),ue(he,$,Ce,"",function(Je){return Je})):he!=null&&(R(he)&&(he=P(he,Ce+(!he.key||me&&me.key===he.key?"":(""+he.key).replace(ne,"$&/")+"/")+N)),$.push(he)),1;if(me=0,J=J===""?".":J+":",C(N))for(var Re=0;Re<N.length;Re++){xe=N[Re];var Le=J+Q(xe,Re);me+=ue(xe,$,Ce,Le,he)}else if(Le=x(N),typeof Le=="function")for(N=Le.call(N),Re=0;!(xe=N.next()).done;)xe=xe.value,Le=J+Q(xe,Re++),me+=ue(xe,$,Ce,Le,he);else if(xe==="object")throw $=String(N),Error("Objects are not valid as a React child (found: "+($==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":$)+"). If you meant to render a collection of children, use an array instead.");return me}function de(N,$,Ce){if(N==null)return N;var J=[],he=0;return ue(N,J,"","",function(xe){return $.call(Ce,xe,he++)}),J}function ae(N){if(N._status===-1){var $=N._result;$=$(),$.then(function(Ce){(N._status===0||N._status===-1)&&(N._status=1,N._result=Ce)},function(Ce){(N._status===0||N._status===-1)&&(N._status=2,N._result=Ce)}),N._status===-1&&(N._status=0,N._result=$)}if(N._status===1)return N._result.default;throw N._result}var ce={current:null},H={transition:null},oe={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:H,ReactCurrentOwner:O};function se(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:de,forEach:function(N,$,Ce){de(N,function(){$.apply(this,arguments)},Ce)},count:function(N){var $=0;return de(N,function(){$++}),$},toArray:function(N){return de(N,function($){return $})||[]},only:function(N){if(!R(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},_t.Component=S,_t.Fragment=t,_t.Profiler=a,_t.PureComponent=D,_t.StrictMode=r,_t.Suspense=f,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=oe,_t.act=se,_t.cloneElement=function(N,$,Ce){if(N==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+N+".");var J=T({},N.props),he=N.key,xe=N.ref,me=N._owner;if($!=null){if($.ref!==void 0&&(xe=$.ref,me=O.current),$.key!==void 0&&(he=""+$.key),N.type&&N.type.defaultProps)var Re=N.type.defaultProps;for(Le in $)k.call($,Le)&&!F.hasOwnProperty(Le)&&(J[Le]=$[Le]===void 0&&Re!==void 0?Re[Le]:$[Le])}var Le=arguments.length-2;if(Le===1)J.children=Ce;else if(1<Le){Re=Array(Le);for(var Je=0;Je<Le;Je++)Re[Je]=arguments[Je+2];J.children=Re}return{$$typeof:s,type:N.type,key:he,ref:xe,props:J,_owner:me}},_t.createContext=function(N){return N={$$typeof:u,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},N.Provider={$$typeof:l,_context:N},N.Consumer=N},_t.createElement=G,_t.createFactory=function(N){var $=G.bind(null,N);return $.type=N,$},_t.createRef=function(){return{current:null}},_t.forwardRef=function(N){return{$$typeof:d,render:N}},_t.isValidElement=R,_t.lazy=function(N){return{$$typeof:g,_payload:{_status:-1,_result:N},_init:ae}},_t.memo=function(N,$){return{$$typeof:p,type:N,compare:$===void 0?null:$}},_t.startTransition=function(N){var $=H.transition;H.transition={};try{N()}finally{H.transition=$}},_t.unstable_act=se,_t.useCallback=function(N,$){return ce.current.useCallback(N,$)},_t.useContext=function(N){return ce.current.useContext(N)},_t.useDebugValue=function(){},_t.useDeferredValue=function(N){return ce.current.useDeferredValue(N)},_t.useEffect=function(N,$){return ce.current.useEffect(N,$)},_t.useId=function(){return ce.current.useId()},_t.useImperativeHandle=function(N,$,Ce){return ce.current.useImperativeHandle(N,$,Ce)},_t.useInsertionEffect=function(N,$){return ce.current.useInsertionEffect(N,$)},_t.useLayoutEffect=function(N,$){return ce.current.useLayoutEffect(N,$)},_t.useMemo=function(N,$){return ce.current.useMemo(N,$)},_t.useReducer=function(N,$,Ce){return ce.current.useReducer(N,$,Ce)},_t.useRef=function(N){return ce.current.useRef(N)},_t.useState=function(N){return ce.current.useState(N)},_t.useSyncExternalStore=function(N,$,Ce){return ce.current.useSyncExternalStore(N,$,Ce)},_t.useTransition=function(){return ce.current.useTransition()},_t.version="18.3.1",_t}var Xp;function sh(){return Xp||(Xp=1,Ru.exports=Dv()),Ru.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function Lv(){if(qp)return Io;qp=1;var s=sh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,p){var g,_={},x=null,y=null;p!==void 0&&(x=""+p),f.key!==void 0&&(x=""+f.key),f.ref!==void 0&&(y=f.ref);for(g in f)r.call(f,g)&&!l.hasOwnProperty(g)&&(_[g]=f[g]);if(d&&d.defaultProps)for(g in f=d.defaultProps,f)_[g]===void 0&&(_[g]=f[g]);return{$$typeof:e,type:d,key:x,ref:y,props:_,_owner:a.current}}return Io.Fragment=t,Io.jsx=u,Io.jsxs=u,Io}var Yp;function Iv(){return Yp||(Yp=1,Cu.exports=Lv()),Cu.exports}var M=Iv(),lt=sh();const Uv=ug(lt);var il={},bu={exports:{}},Un={},Pu={exports:{}},Nu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $p;function Fv(){return $p||($p=1,(function(s){function e(H,oe){var se=H.length;H.push(oe);e:for(;0<se;){var N=se-1>>>1,$=H[N];if(0<a($,oe))H[N]=oe,H[se]=$,se=N;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var oe=H[0],se=H.pop();if(se!==oe){H[0]=se;e:for(var N=0,$=H.length,Ce=$>>>1;N<Ce;){var J=2*(N+1)-1,he=H[J],xe=J+1,me=H[xe];if(0>a(he,se))xe<$&&0>a(me,he)?(H[N]=me,H[xe]=se,N=xe):(H[N]=he,H[J]=se,N=J);else if(xe<$&&0>a(me,se))H[N]=me,H[xe]=se,N=xe;else break e}}return oe}function a(H,oe){var se=H.sortIndex-oe.sortIndex;return se!==0?se:H.id-oe.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var f=[],p=[],g=1,_=null,x=3,y=!1,T=!1,w=!1,S=typeof setTimeout=="function"?setTimeout:null,v=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I(H){for(var oe=t(p);oe!==null;){if(oe.callback===null)r(p);else if(oe.startTime<=H)r(p),oe.sortIndex=oe.expirationTime,e(f,oe);else break;oe=t(p)}}function C(H){if(w=!1,I(H),!T)if(t(f)!==null)T=!0,ae(k);else{var oe=t(p);oe!==null&&ce(C,oe.startTime-H)}}function k(H,oe){T=!1,w&&(w=!1,v(G),G=-1),y=!0;var se=x;try{for(I(oe),_=t(f);_!==null&&(!(_.expirationTime>oe)||H&&!z());){var N=_.callback;if(typeof N=="function"){_.callback=null,x=_.priorityLevel;var $=N(_.expirationTime<=oe);oe=s.unstable_now(),typeof $=="function"?_.callback=$:_===t(f)&&r(f),I(oe)}else r(f);_=t(f)}if(_!==null)var Ce=!0;else{var J=t(p);J!==null&&ce(C,J.startTime-oe),Ce=!1}return Ce}finally{_=null,x=se,y=!1}}var O=!1,F=null,G=-1,P=5,R=-1;function z(){return!(s.unstable_now()-R<P)}function ne(){if(F!==null){var H=s.unstable_now();R=H;var oe=!0;try{oe=F(!0,H)}finally{oe?Q():(O=!1,F=null)}}else O=!1}var Q;if(typeof D=="function")Q=function(){D(ne)};else if(typeof MessageChannel<"u"){var ue=new MessageChannel,de=ue.port2;ue.port1.onmessage=ne,Q=function(){de.postMessage(null)}}else Q=function(){S(ne,0)};function ae(H){F=H,O||(O=!0,Q())}function ce(H,oe){G=S(function(){H(s.unstable_now())},oe)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(H){H.callback=null},s.unstable_continueExecution=function(){T||y||(T=!0,ae(k))},s.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<H?Math.floor(1e3/H):5},s.unstable_getCurrentPriorityLevel=function(){return x},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(H){switch(x){case 1:case 2:case 3:var oe=3;break;default:oe=x}var se=x;x=oe;try{return H()}finally{x=se}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(H,oe){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var se=x;x=H;try{return oe()}finally{x=se}},s.unstable_scheduleCallback=function(H,oe,se){var N=s.unstable_now();switch(typeof se=="object"&&se!==null?(se=se.delay,se=typeof se=="number"&&0<se?N+se:N):se=N,H){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=se+$,H={id:g++,callback:oe,priorityLevel:H,startTime:se,expirationTime:$,sortIndex:-1},se>N?(H.sortIndex=se,e(p,H),t(f)===null&&H===t(p)&&(w?(v(G),G=-1):w=!0,ce(C,se-N))):(H.sortIndex=$,e(f,H),T||y||(T=!0,ae(k))),H},s.unstable_shouldYield=z,s.unstable_wrapCallback=function(H){var oe=x;return function(){var se=x;x=oe;try{return H.apply(this,arguments)}finally{x=se}}}})(Nu)),Nu}var Kp;function Ov(){return Kp||(Kp=1,Pu.exports=Fv()),Pu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zp;function kv(){if(Zp)return Un;Zp=1;var s=sh(),e=Ov();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},_={};function x(n){return f.call(_,n)?!0:f.call(g,n)?!1:p.test(n)?_[n]=!0:(g[n]=!0,!1)}function y(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function T(n,i,o,c){if(i===null||typeof i>"u"||y(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,c,h,m,E){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=E}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var v=/[\-:]([a-z])/g;function D(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(v,D);S[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(v,D);S[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(v,D);S[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function I(n,i,o,c){var h=S.hasOwnProperty(i)?S[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(T(i,o,h,c)&&(o=null),c||h===null?x(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):h.mustUseProperty?n[h.propertyName]=o===null?h.type===3?!1:"":o:(i=h.attributeName,c=h.attributeNamespace,o===null?n.removeAttribute(i):(h=h.type,o=h===3||h===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),O=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),G=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),z=Symbol.for("react.context"),ne=Symbol.for("react.forward_ref"),Q=Symbol.for("react.suspense"),ue=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),ae=Symbol.for("react.lazy"),ce=Symbol.for("react.offscreen"),H=Symbol.iterator;function oe(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var se=Object.assign,N;function $(n){if(N===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);N=i&&i[1]||""}return`
`+N+n}var Ce=!1;function J(n,i){if(!n||Ce)return"";Ce=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(re){var c=re}Reflect.construct(n,[],i)}else{try{i.call()}catch(re){c=re}n.call(i.prototype)}else{try{throw Error()}catch(re){c=re}n()}}catch(re){if(re&&c&&typeof re.stack=="string"){for(var h=re.stack.split(`
`),m=c.stack.split(`
`),E=h.length-1,U=m.length-1;1<=E&&0<=U&&h[E]!==m[U];)U--;for(;1<=E&&0<=U;E--,U--)if(h[E]!==m[U]){if(E!==1||U!==1)do if(E--,U--,0>U||h[E]!==m[U]){var B=`
`+h[E].replace(" at new "," at ");return n.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",n.displayName)),B}while(1<=E&&0<=U);break}}}finally{Ce=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?$(n):""}function he(n){switch(n.tag){case 5:return $(n.type);case 16:return $("Lazy");case 13:return $("Suspense");case 19:return $("SuspenseList");case 0:case 2:case 15:return n=J(n.type,!1),n;case 11:return n=J(n.type.render,!1),n;case 1:return n=J(n.type,!0),n;default:return""}}function xe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case F:return"Fragment";case O:return"Portal";case P:return"Profiler";case G:return"StrictMode";case Q:return"Suspense";case ue:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case z:return(n.displayName||"Context")+".Consumer";case R:return(n._context.displayName||"Context")+".Provider";case ne:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case de:return i=n.displayName||null,i!==null?i:xe(n.type)||"Memo";case ae:i=n._payload,n=n._init;try{return xe(n(i))}catch{}}return null}function me(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(i);case 8:return i===G?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Re(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Le(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Je(n){var i=Le(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var h=o.get,m=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(E){c=""+E,m.call(this,E)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(E){c=""+E},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Rt(n){n._valueTracker||(n._valueTracker=Je(n))}function mt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=Le(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function bt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function V(n,i){var o=i.checked;return se({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function rn(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Re(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ke(n,i){i=i.checked,i!=null&&I(n,"checked",i,!1)}function Ye(n,i){Ke(n,i);var o=Re(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?ct(n,i.type,o):i.hasOwnProperty("defaultValue")&&ct(n,i.type,Re(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ue(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function ct(n,i,o){(i!=="number"||bt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Ve=Array.isArray;function L(n,i,o,c){if(n=n.options,i){i={};for(var h=0;h<o.length;h++)i["$"+o[h]]=!0;for(o=0;o<n.length;o++)h=i.hasOwnProperty("$"+n[o].value),n[o].selected!==h&&(n[o].selected=h),h&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Re(o),i=null,h=0;h<n.length;h++){if(n[h].value===o){n[h].selected=!0,c&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return se({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function te(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Ve(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Re(o)}}function ge(n,i){var o=Re(i.value),c=Re(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function _e(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function fe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Be(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?fe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Te,be=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,h){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Te=Te||document.createElement("div"),Te.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Te.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ut(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},ze=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){ze.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Me[i]=Me[n]})});function Qe(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||Me.hasOwnProperty(n)&&Me[n]?(""+i).trim():i+"px"}function et(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,h=Qe(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,h):n[o]=h}}var Fe=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ft(n,i){if(i){if(Fe[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ot(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wt=null;function j(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ae=null,le=null,pe=null;function Ie(n){if(n=xo(n)){if(typeof Ae!="function")throw Error(t(280));var i=n.stateNode;i&&(i=va(i),Ae(n.stateNode,n.type,i))}}function De(n){le?pe?pe.push(n):pe=[n]:le=n}function at(){if(le){var n=le,i=pe;if(pe=le=null,Ie(n),i)for(n=0;n<i.length;n++)Ie(i[n])}}function It(n,i){return n(i)}function Zt(){}var St=!1;function bn(n,i,o){if(St)return n(i,o);St=!0;try{return It(n,i,o)}finally{St=!1,(le!==null||pe!==null)&&(Zt(),at())}}function Tn(n,i){var o=n.stateNode;if(o===null)return null;var c=va(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var ns=!1;if(d)try{var qi={};Object.defineProperty(qi,"passive",{get:function(){ns=!0}}),window.addEventListener("test",qi,qi),window.removeEventListener("test",qi,qi)}catch{ns=!1}function Ti(n,i,o,c,h,m,E,U,B){var re=Array.prototype.slice.call(arguments,3);try{i.apply(o,re)}catch(ye){this.onError(ye)}}var wi=!1,Cr=null,Rr=!1,Yi=null,Ko={onError:function(n){wi=!0,Cr=n}};function is(n,i,o,c,h,m,E,U,B){wi=!1,Cr=null,Ti.apply(Ko,arguments)}function Zo(n,i,o,c,h,m,E,U,B){if(is.apply(this,arguments),wi){if(wi){var re=Cr;wi=!1,Cr=null}else throw Error(t(198));Rr||(Rr=!0,Yi=re)}}function pi(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function Jo(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Qo(n){if(pi(n)!==n)throw Error(t(188))}function Kl(n){var i=n.alternate;if(!i){if(i=pi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var h=o.return;if(h===null)break;var m=h.alternate;if(m===null){if(c=h.return,c!==null){o=c;continue}break}if(h.child===m.child){for(m=h.child;m;){if(m===o)return Qo(h),n;if(m===c)return Qo(h),i;m=m.sibling}throw Error(t(188))}if(o.return!==c.return)o=h,c=m;else{for(var E=!1,U=h.child;U;){if(U===o){E=!0,o=h,c=m;break}if(U===c){E=!0,c=h,o=m;break}U=U.sibling}if(!E){for(U=m.child;U;){if(U===o){E=!0,o=m,c=h;break}if(U===c){E=!0,c=m,o=h;break}U=U.sibling}if(!E)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function ea(n){return n=Kl(n),n!==null?ta(n):null}function ta(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ta(n);if(i!==null)return i;n=n.sibling}return null}var na=e.unstable_scheduleCallback,b=e.unstable_cancelCallback,q=e.unstable_shouldYield,ie=e.unstable_requestPaint,Z=e.unstable_now,Y=e.unstable_getCurrentPriorityLevel,Ee=e.unstable_ImmediatePriority,Pe=e.unstable_UserBlockingPriority,Oe=e.unstable_NormalPriority,Ge=e.unstable_LowPriority,rt=e.unstable_IdlePriority,it=null,je=null;function xt(n){if(je&&typeof je.onCommitFiberRoot=="function")try{je.onCommitFiberRoot(it,n,void 0,(n.current.flags&128)===128)}catch{}}var dt=Math.clz32?Math.clz32:yt,Gt=Math.log,zt=Math.LN2;function yt(n){return n>>>=0,n===0?32:31-(Gt(n)/zt|0)|0}var Ze=64,Wt=4194304;function vt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function mn(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,h=n.suspendedLanes,m=n.pingedLanes,E=o&268435455;if(E!==0){var U=E&~h;U!==0?c=vt(U):(m&=E,m!==0&&(c=vt(m)))}else E=o&~h,E!==0?c=vt(E):m!==0&&(c=vt(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,m=i&-i,h>=m||h===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-dt(i),h=1<<o,c|=n[o],i&=~h;return c}function $i(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wn(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,h=n.expirationTimes,m=n.pendingLanes;0<m;){var E=31-dt(m),U=1<<E,B=h[E];B===-1?((U&o)===0||(U&c)!==0)&&(h[E]=$i(U,i)):B<=i&&(n.expiredLanes|=U),m&=~U}}function Ai(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Dt(){var n=Ze;return Ze<<=1,(Ze&4194240)===0&&(Ze=64),n}function gn(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function sn(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-dt(i),n[i]=o}function dn(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var h=31-dt(o),m=1<<h;i[h]=0,c[h]=-1,n[h]=-1,o&=~m}}function on(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-dt(o),h=1<<c;h&i|n[c]&i&&(n[c]|=i),o&=~h}}var Mt=0;function mi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Eh,Zl,Th,wh,Ah,Jl=!1,ia=[],Ki=null,Zi=null,Ji=null,no=new Map,io=new Map,Qi=[],e_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ch(n,i){switch(n){case"focusin":case"focusout":Ki=null;break;case"dragenter":case"dragleave":Zi=null;break;case"mouseover":case"mouseout":Ji=null;break;case"pointerover":case"pointerout":no.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":io.delete(i.pointerId)}}function ro(n,i,o,c,h,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:m,targetContainers:[h]},i!==null&&(i=xo(i),i!==null&&Zl(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function t_(n,i,o,c,h){switch(i){case"focusin":return Ki=ro(Ki,n,i,o,c,h),!0;case"dragenter":return Zi=ro(Zi,n,i,o,c,h),!0;case"mouseover":return Ji=ro(Ji,n,i,o,c,h),!0;case"pointerover":var m=h.pointerId;return no.set(m,ro(no.get(m)||null,n,i,o,c,h)),!0;case"gotpointercapture":return m=h.pointerId,io.set(m,ro(io.get(m)||null,n,i,o,c,h)),!0}return!1}function Rh(n){var i=br(n.target);if(i!==null){var o=pi(i);if(o!==null){if(i=o.tag,i===13){if(i=Jo(o),i!==null){n.blockedOn=i,Ah(n.priority,function(){Th(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ra(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=ec(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);wt=c,o.target.dispatchEvent(c),wt=null}else return i=xo(o),i!==null&&Zl(i),n.blockedOn=o,!1;i.shift()}return!0}function bh(n,i,o){ra(n)&&o.delete(i)}function n_(){Jl=!1,Ki!==null&&ra(Ki)&&(Ki=null),Zi!==null&&ra(Zi)&&(Zi=null),Ji!==null&&ra(Ji)&&(Ji=null),no.forEach(bh),io.forEach(bh)}function so(n,i){n.blockedOn===i&&(n.blockedOn=null,Jl||(Jl=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,n_)))}function oo(n){function i(h){return so(h,n)}if(0<ia.length){so(ia[0],n);for(var o=1;o<ia.length;o++){var c=ia[o];c.blockedOn===n&&(c.blockedOn=null)}}for(Ki!==null&&so(Ki,n),Zi!==null&&so(Zi,n),Ji!==null&&so(Ji,n),no.forEach(i),io.forEach(i),o=0;o<Qi.length;o++)c=Qi[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<Qi.length&&(o=Qi[0],o.blockedOn===null);)Rh(o),o.blockedOn===null&&Qi.shift()}var rs=C.ReactCurrentBatchConfig,sa=!0;function i_(n,i,o,c){var h=Mt,m=rs.transition;rs.transition=null;try{Mt=1,Ql(n,i,o,c)}finally{Mt=h,rs.transition=m}}function r_(n,i,o,c){var h=Mt,m=rs.transition;rs.transition=null;try{Mt=4,Ql(n,i,o,c)}finally{Mt=h,rs.transition=m}}function Ql(n,i,o,c){if(sa){var h=ec(n,i,o,c);if(h===null)_c(n,i,c,oa,o),Ch(n,c);else if(t_(h,n,i,o,c))c.stopPropagation();else if(Ch(n,c),i&4&&-1<e_.indexOf(n)){for(;h!==null;){var m=xo(h);if(m!==null&&Eh(m),m=ec(n,i,o,c),m===null&&_c(n,i,c,oa,o),m===h)break;h=m}h!==null&&c.stopPropagation()}else _c(n,i,c,null,o)}}var oa=null;function ec(n,i,o,c){if(oa=null,n=j(c),n=br(n),n!==null)if(i=pi(n),i===null)n=null;else if(o=i.tag,o===13){if(n=Jo(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return oa=n,null}function Ph(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Y()){case Ee:return 1;case Pe:return 4;case Oe:case Ge:return 16;case rt:return 536870912;default:return 16}default:return 16}}var er=null,tc=null,aa=null;function Nh(){if(aa)return aa;var n,i=tc,o=i.length,c,h="value"in er?er.value:er.textContent,m=h.length;for(n=0;n<o&&i[n]===h[n];n++);var E=o-n;for(c=1;c<=E&&i[o-c]===h[m-c];c++);return aa=h.slice(n,1<c?1-c:void 0)}function la(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function ca(){return!0}function Dh(){return!1}function Bn(n){function i(o,c,h,m,E){this._reactName=o,this._targetInst=h,this.type=c,this.nativeEvent=m,this.target=E,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(o=n[U],this[U]=o?o(m):m[U]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?ca:Dh,this.isPropagationStopped=Dh,this}return se(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=ca)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=ca)},persist:function(){},isPersistent:ca}),i}var ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nc=Bn(ss),ao=se({},ss,{view:0,detail:0}),s_=Bn(ao),ic,rc,lo,ua=se({},ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:oc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==lo&&(lo&&n.type==="mousemove"?(ic=n.screenX-lo.screenX,rc=n.screenY-lo.screenY):rc=ic=0,lo=n),ic)},movementY:function(n){return"movementY"in n?n.movementY:rc}}),Lh=Bn(ua),o_=se({},ua,{dataTransfer:0}),a_=Bn(o_),l_=se({},ao,{relatedTarget:0}),sc=Bn(l_),c_=se({},ss,{animationName:0,elapsedTime:0,pseudoElement:0}),u_=Bn(c_),d_=se({},ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),h_=Bn(d_),f_=se({},ss,{data:0}),Ih=Bn(f_),p_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},m_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},g_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function __(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=g_[n])?!!i[n]:!1}function oc(){return __}var v_=se({},ao,{key:function(n){if(n.key){var i=p_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=la(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?m_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:oc,charCode:function(n){return n.type==="keypress"?la(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?la(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),x_=Bn(v_),y_=se({},ua,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Uh=Bn(y_),S_=se({},ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:oc}),M_=Bn(S_),E_=se({},ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),T_=Bn(E_),w_=se({},ua,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),A_=Bn(w_),C_=[9,13,27,32],ac=d&&"CompositionEvent"in window,co=null;d&&"documentMode"in document&&(co=document.documentMode);var R_=d&&"TextEvent"in window&&!co,Fh=d&&(!ac||co&&8<co&&11>=co),Oh=" ",kh=!1;function zh(n,i){switch(n){case"keyup":return C_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Bh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var os=!1;function b_(n,i){switch(n){case"compositionend":return Bh(i);case"keypress":return i.which!==32?null:(kh=!0,Oh);case"textInput":return n=i.data,n===Oh&&kh?null:n;default:return null}}function P_(n,i){if(os)return n==="compositionend"||!ac&&zh(n,i)?(n=Nh(),aa=tc=er=null,os=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Fh&&i.locale!=="ko"?null:i.data;default:return null}}var N_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!N_[n.type]:i==="textarea"}function Vh(n,i,o,c){De(c),i=ma(i,"onChange"),0<i.length&&(o=new nc("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var uo=null,ho=null;function D_(n){af(n,0)}function da(n){var i=ds(n);if(mt(i))return n}function L_(n,i){if(n==="change")return i}var Gh=!1;if(d){var lc;if(d){var cc="oninput"in document;if(!cc){var Wh=document.createElement("div");Wh.setAttribute("oninput","return;"),cc=typeof Wh.oninput=="function"}lc=cc}else lc=!1;Gh=lc&&(!document.documentMode||9<document.documentMode)}function jh(){uo&&(uo.detachEvent("onpropertychange",Xh),ho=uo=null)}function Xh(n){if(n.propertyName==="value"&&da(ho)){var i=[];Vh(i,ho,n,j(n)),bn(D_,i)}}function I_(n,i,o){n==="focusin"?(jh(),uo=i,ho=o,uo.attachEvent("onpropertychange",Xh)):n==="focusout"&&jh()}function U_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return da(ho)}function F_(n,i){if(n==="click")return da(i)}function O_(n,i){if(n==="input"||n==="change")return da(i)}function k_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ni=typeof Object.is=="function"?Object.is:k_;function fo(n,i){if(ni(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var h=o[c];if(!f.call(i,h)||!ni(n[h],i[h]))return!1}return!0}function qh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Yh(n,i){var o=qh(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=qh(o)}}function $h(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?$h(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Kh(){for(var n=window,i=bt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=bt(n.document)}return i}function uc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function z_(n){var i=Kh(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&$h(o.ownerDocument.documentElement,o)){if(c!==null&&uc(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=o.textContent.length,m=Math.min(c.start,h);c=c.end===void 0?m:Math.min(c.end,h),!n.extend&&m>c&&(h=c,c=m,m=h),h=Yh(o,m);var E=Yh(o,c);h&&E&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==E.node||n.focusOffset!==E.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(E.node,E.offset)):(i.setEnd(E.node,E.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var B_=d&&"documentMode"in document&&11>=document.documentMode,as=null,dc=null,po=null,hc=!1;function Zh(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;hc||as==null||as!==bt(c)||(c=as,"selectionStart"in c&&uc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),po&&fo(po,c)||(po=c,c=ma(dc,"onSelect"),0<c.length&&(i=new nc("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=as)))}function ha(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var ls={animationend:ha("Animation","AnimationEnd"),animationiteration:ha("Animation","AnimationIteration"),animationstart:ha("Animation","AnimationStart"),transitionend:ha("Transition","TransitionEnd")},fc={},Jh={};d&&(Jh=document.createElement("div").style,"AnimationEvent"in window||(delete ls.animationend.animation,delete ls.animationiteration.animation,delete ls.animationstart.animation),"TransitionEvent"in window||delete ls.transitionend.transition);function fa(n){if(fc[n])return fc[n];if(!ls[n])return n;var i=ls[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Jh)return fc[n]=i[o];return n}var Qh=fa("animationend"),ef=fa("animationiteration"),tf=fa("animationstart"),nf=fa("transitionend"),rf=new Map,sf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function tr(n,i){rf.set(n,i),l(i,[n])}for(var pc=0;pc<sf.length;pc++){var mc=sf[pc],H_=mc.toLowerCase(),V_=mc[0].toUpperCase()+mc.slice(1);tr(H_,"on"+V_)}tr(Qh,"onAnimationEnd"),tr(ef,"onAnimationIteration"),tr(tf,"onAnimationStart"),tr("dblclick","onDoubleClick"),tr("focusin","onFocus"),tr("focusout","onBlur"),tr(nf,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),G_=new Set("cancel close invalid load scroll toggle".split(" ").concat(mo));function of(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,Zo(c,i,void 0,n),n.currentTarget=null}function af(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],h=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var E=c.length-1;0<=E;E--){var U=c[E],B=U.instance,re=U.currentTarget;if(U=U.listener,B!==m&&h.isPropagationStopped())break e;of(h,U,re),m=B}else for(E=0;E<c.length;E++){if(U=c[E],B=U.instance,re=U.currentTarget,U=U.listener,B!==m&&h.isPropagationStopped())break e;of(h,U,re),m=B}}}if(Rr)throw n=Yi,Rr=!1,Yi=null,n}function Ut(n,i){var o=i[Ec];o===void 0&&(o=i[Ec]=new Set);var c=n+"__bubble";o.has(c)||(lf(i,n,2,!1),o.add(c))}function gc(n,i,o){var c=0;i&&(c|=4),lf(o,n,c,i)}var pa="_reactListening"+Math.random().toString(36).slice(2);function go(n){if(!n[pa]){n[pa]=!0,r.forEach(function(o){o!=="selectionchange"&&(G_.has(o)||gc(o,!1,n),gc(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[pa]||(i[pa]=!0,gc("selectionchange",!1,i))}}function lf(n,i,o,c){switch(Ph(i)){case 1:var h=i_;break;case 4:h=r_;break;default:h=Ql}o=h.bind(null,i,o,n),h=void 0,!ns||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?n.addEventListener(i,o,{capture:!0,passive:h}):n.addEventListener(i,o,!0):h!==void 0?n.addEventListener(i,o,{passive:h}):n.addEventListener(i,o,!1)}function _c(n,i,o,c,h){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var E=c.tag;if(E===3||E===4){var U=c.stateNode.containerInfo;if(U===h||U.nodeType===8&&U.parentNode===h)break;if(E===4)for(E=c.return;E!==null;){var B=E.tag;if((B===3||B===4)&&(B=E.stateNode.containerInfo,B===h||B.nodeType===8&&B.parentNode===h))return;E=E.return}for(;U!==null;){if(E=br(U),E===null)return;if(B=E.tag,B===5||B===6){c=m=E;continue e}U=U.parentNode}}c=c.return}bn(function(){var re=m,ye=j(o),Se=[];e:{var ve=rf.get(n);if(ve!==void 0){var ke=nc,We=n;switch(n){case"keypress":if(la(o)===0)break e;case"keydown":case"keyup":ke=x_;break;case"focusin":We="focus",ke=sc;break;case"focusout":We="blur",ke=sc;break;case"beforeblur":case"afterblur":ke=sc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":ke=Lh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":ke=a_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":ke=M_;break;case Qh:case ef:case tf:ke=u_;break;case nf:ke=T_;break;case"scroll":ke=s_;break;case"wheel":ke=A_;break;case"copy":case"cut":case"paste":ke=h_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":ke=Uh}var Xe=(i&4)!==0,qt=!Xe&&n==="scroll",K=Xe?ve!==null?ve+"Capture":null:ve;Xe=[];for(var W=re,ee;W!==null;){ee=W;var we=ee.stateNode;if(ee.tag===5&&we!==null&&(ee=we,K!==null&&(we=Tn(W,K),we!=null&&Xe.push(_o(W,we,ee)))),qt)break;W=W.return}0<Xe.length&&(ve=new ke(ve,We,null,o,ye),Se.push({event:ve,listeners:Xe}))}}if((i&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",ke=n==="mouseout"||n==="pointerout",ve&&o!==wt&&(We=o.relatedTarget||o.fromElement)&&(br(We)||We[Ci]))break e;if((ke||ve)&&(ve=ye.window===ye?ye:(ve=ye.ownerDocument)?ve.defaultView||ve.parentWindow:window,ke?(We=o.relatedTarget||o.toElement,ke=re,We=We?br(We):null,We!==null&&(qt=pi(We),We!==qt||We.tag!==5&&We.tag!==6)&&(We=null)):(ke=null,We=re),ke!==We)){if(Xe=Lh,we="onMouseLeave",K="onMouseEnter",W="mouse",(n==="pointerout"||n==="pointerover")&&(Xe=Uh,we="onPointerLeave",K="onPointerEnter",W="pointer"),qt=ke==null?ve:ds(ke),ee=We==null?ve:ds(We),ve=new Xe(we,W+"leave",ke,o,ye),ve.target=qt,ve.relatedTarget=ee,we=null,br(ye)===re&&(Xe=new Xe(K,W+"enter",We,o,ye),Xe.target=ee,Xe.relatedTarget=qt,we=Xe),qt=we,ke&&We)t:{for(Xe=ke,K=We,W=0,ee=Xe;ee;ee=cs(ee))W++;for(ee=0,we=K;we;we=cs(we))ee++;for(;0<W-ee;)Xe=cs(Xe),W--;for(;0<ee-W;)K=cs(K),ee--;for(;W--;){if(Xe===K||K!==null&&Xe===K.alternate)break t;Xe=cs(Xe),K=cs(K)}Xe=null}else Xe=null;ke!==null&&cf(Se,ve,ke,Xe,!1),We!==null&&qt!==null&&cf(Se,qt,We,Xe,!0)}}e:{if(ve=re?ds(re):window,ke=ve.nodeName&&ve.nodeName.toLowerCase(),ke==="select"||ke==="input"&&ve.type==="file")var $e=L_;else if(Hh(ve))if(Gh)$e=O_;else{$e=U_;var tt=I_}else(ke=ve.nodeName)&&ke.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&($e=F_);if($e&&($e=$e(n,re))){Vh(Se,$e,o,ye);break e}tt&&tt(n,ve,re),n==="focusout"&&(tt=ve._wrapperState)&&tt.controlled&&ve.type==="number"&&ct(ve,"number",ve.value)}switch(tt=re?ds(re):window,n){case"focusin":(Hh(tt)||tt.contentEditable==="true")&&(as=tt,dc=re,po=null);break;case"focusout":po=dc=as=null;break;case"mousedown":hc=!0;break;case"contextmenu":case"mouseup":case"dragend":hc=!1,Zh(Se,o,ye);break;case"selectionchange":if(B_)break;case"keydown":case"keyup":Zh(Se,o,ye)}var nt;if(ac)e:{switch(n){case"compositionstart":var st="onCompositionStart";break e;case"compositionend":st="onCompositionEnd";break e;case"compositionupdate":st="onCompositionUpdate";break e}st=void 0}else os?zh(n,o)&&(st="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(st="onCompositionStart");st&&(Fh&&o.locale!=="ko"&&(os||st!=="onCompositionStart"?st==="onCompositionEnd"&&os&&(nt=Nh()):(er=ye,tc="value"in er?er.value:er.textContent,os=!0)),tt=ma(re,st),0<tt.length&&(st=new Ih(st,n,null,o,ye),Se.push({event:st,listeners:tt}),nt?st.data=nt:(nt=Bh(o),nt!==null&&(st.data=nt)))),(nt=R_?b_(n,o):P_(n,o))&&(re=ma(re,"onBeforeInput"),0<re.length&&(ye=new Ih("onBeforeInput","beforeinput",null,o,ye),Se.push({event:ye,listeners:re}),ye.data=nt))}af(Se,i)})}function _o(n,i,o){return{instance:n,listener:i,currentTarget:o}}function ma(n,i){for(var o=i+"Capture",c=[];n!==null;){var h=n,m=h.stateNode;h.tag===5&&m!==null&&(h=m,m=Tn(n,o),m!=null&&c.unshift(_o(n,m,h)),m=Tn(n,i),m!=null&&c.push(_o(n,m,h))),n=n.return}return c}function cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function cf(n,i,o,c,h){for(var m=i._reactName,E=[];o!==null&&o!==c;){var U=o,B=U.alternate,re=U.stateNode;if(B!==null&&B===c)break;U.tag===5&&re!==null&&(U=re,h?(B=Tn(o,m),B!=null&&E.unshift(_o(o,B,U))):h||(B=Tn(o,m),B!=null&&E.push(_o(o,B,U)))),o=o.return}E.length!==0&&n.push({event:i,listeners:E})}var W_=/\r\n?/g,j_=/\u0000|\uFFFD/g;function uf(n){return(typeof n=="string"?n:""+n).replace(W_,`
`).replace(j_,"")}function ga(n,i,o){if(i=uf(i),uf(n)!==i&&o)throw Error(t(425))}function _a(){}var vc=null,xc=null;function yc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Sc=typeof setTimeout=="function"?setTimeout:void 0,X_=typeof clearTimeout=="function"?clearTimeout:void 0,df=typeof Promise=="function"?Promise:void 0,q_=typeof queueMicrotask=="function"?queueMicrotask:typeof df<"u"?function(n){return df.resolve(null).then(n).catch(Y_)}:Sc;function Y_(n){setTimeout(function(){throw n})}function Mc(n,i){var o=i,c=0;do{var h=o.nextSibling;if(n.removeChild(o),h&&h.nodeType===8)if(o=h.data,o==="/$"){if(c===0){n.removeChild(h),oo(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=h}while(o);oo(i)}function nr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function hf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var us=Math.random().toString(36).slice(2),gi="__reactFiber$"+us,vo="__reactProps$"+us,Ci="__reactContainer$"+us,Ec="__reactEvents$"+us,$_="__reactListeners$"+us,K_="__reactHandles$"+us;function br(n){var i=n[gi];if(i)return i;for(var o=n.parentNode;o;){if(i=o[Ci]||o[gi]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=hf(n);n!==null;){if(o=n[gi])return o;n=hf(n)}return i}n=o,o=n.parentNode}return null}function xo(n){return n=n[gi]||n[Ci],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ds(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function va(n){return n[vo]||null}var Tc=[],hs=-1;function ir(n){return{current:n}}function Ft(n){0>hs||(n.current=Tc[hs],Tc[hs]=null,hs--)}function Lt(n,i){hs++,Tc[hs]=n.current,n.current=i}var rr={},_n=ir(rr),Pn=ir(!1),Pr=rr;function fs(n,i){var o=n.type.contextTypes;if(!o)return rr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},m;for(m in o)h[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function Nn(n){return n=n.childContextTypes,n!=null}function xa(){Ft(Pn),Ft(_n)}function ff(n,i,o){if(_n.current!==rr)throw Error(t(168));Lt(_n,i),Lt(Pn,o)}function pf(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(t(108,me(n)||"Unknown",h));return se({},o,c)}function ya(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||rr,Pr=_n.current,Lt(_n,n),Lt(Pn,Pn.current),!0}function mf(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=pf(n,i,Pr),c.__reactInternalMemoizedMergedChildContext=n,Ft(Pn),Ft(_n),Lt(_n,n)):Ft(Pn),Lt(Pn,o)}var Ri=null,Sa=!1,wc=!1;function gf(n){Ri===null?Ri=[n]:Ri.push(n)}function Z_(n){Sa=!0,gf(n)}function sr(){if(!wc&&Ri!==null){wc=!0;var n=0,i=Mt;try{var o=Ri;for(Mt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}Ri=null,Sa=!1}catch(h){throw Ri!==null&&(Ri=Ri.slice(n+1)),na(Ee,sr),h}finally{Mt=i,wc=!1}}return null}var ps=[],ms=0,Ma=null,Ea=0,qn=[],Yn=0,Nr=null,bi=1,Pi="";function Dr(n,i){ps[ms++]=Ea,ps[ms++]=Ma,Ma=n,Ea=i}function _f(n,i,o){qn[Yn++]=bi,qn[Yn++]=Pi,qn[Yn++]=Nr,Nr=n;var c=bi;n=Pi;var h=32-dt(c)-1;c&=~(1<<h),o+=1;var m=32-dt(i)+h;if(30<m){var E=h-h%5;m=(c&(1<<E)-1).toString(32),c>>=E,h-=E,bi=1<<32-dt(i)+h|o<<h|c,Pi=m+n}else bi=1<<m|o<<h|c,Pi=n}function Ac(n){n.return!==null&&(Dr(n,1),_f(n,1,0))}function Cc(n){for(;n===Ma;)Ma=ps[--ms],ps[ms]=null,Ea=ps[--ms],ps[ms]=null;for(;n===Nr;)Nr=qn[--Yn],qn[Yn]=null,Pi=qn[--Yn],qn[Yn]=null,bi=qn[--Yn],qn[Yn]=null}var Hn=null,Vn=null,Bt=!1,ii=null;function vf(n,i){var o=Jn(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function xf(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Hn=n,Vn=nr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Hn=n,Vn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=Nr!==null?{id:bi,overflow:Pi}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Jn(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,Hn=n,Vn=null,!0):!1;default:return!1}}function Rc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function bc(n){if(Bt){var i=Vn;if(i){var o=i;if(!xf(n,i)){if(Rc(n))throw Error(t(418));i=nr(o.nextSibling);var c=Hn;i&&xf(n,i)?vf(c,o):(n.flags=n.flags&-4097|2,Bt=!1,Hn=n)}}else{if(Rc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Bt=!1,Hn=n}}}function yf(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Hn=n}function Ta(n){if(n!==Hn)return!1;if(!Bt)return yf(n),Bt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!yc(n.type,n.memoizedProps)),i&&(i=Vn)){if(Rc(n))throw Sf(),Error(t(418));for(;i;)vf(n,i),i=nr(i.nextSibling)}if(yf(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){Vn=nr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}Vn=null}}else Vn=Hn?nr(n.stateNode.nextSibling):null;return!0}function Sf(){for(var n=Vn;n;)n=nr(n.nextSibling)}function gs(){Vn=Hn=null,Bt=!1}function Pc(n){ii===null?ii=[n]:ii.push(n)}var J_=C.ReactCurrentBatchConfig;function yo(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var h=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(E){var U=h.refs;E===null?delete U[m]:U[m]=E},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function wa(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Mf(n){var i=n._init;return i(n._payload)}function Ef(n){function i(K,W){if(n){var ee=K.deletions;ee===null?(K.deletions=[W],K.flags|=16):ee.push(W)}}function o(K,W){if(!n)return null;for(;W!==null;)i(K,W),W=W.sibling;return null}function c(K,W){for(K=new Map;W!==null;)W.key!==null?K.set(W.key,W):K.set(W.index,W),W=W.sibling;return K}function h(K,W){return K=fr(K,W),K.index=0,K.sibling=null,K}function m(K,W,ee){return K.index=ee,n?(ee=K.alternate,ee!==null?(ee=ee.index,ee<W?(K.flags|=2,W):ee):(K.flags|=2,W)):(K.flags|=1048576,W)}function E(K){return n&&K.alternate===null&&(K.flags|=2),K}function U(K,W,ee,we){return W===null||W.tag!==6?(W=Su(ee,K.mode,we),W.return=K,W):(W=h(W,ee),W.return=K,W)}function B(K,W,ee,we){var $e=ee.type;return $e===F?ye(K,W,ee.props.children,we,ee.key):W!==null&&(W.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ae&&Mf($e)===W.type)?(we=h(W,ee.props),we.ref=yo(K,W,ee),we.return=K,we):(we=$a(ee.type,ee.key,ee.props,null,K.mode,we),we.ref=yo(K,W,ee),we.return=K,we)}function re(K,W,ee,we){return W===null||W.tag!==4||W.stateNode.containerInfo!==ee.containerInfo||W.stateNode.implementation!==ee.implementation?(W=Mu(ee,K.mode,we),W.return=K,W):(W=h(W,ee.children||[]),W.return=K,W)}function ye(K,W,ee,we,$e){return W===null||W.tag!==7?(W=Br(ee,K.mode,we,$e),W.return=K,W):(W=h(W,ee),W.return=K,W)}function Se(K,W,ee){if(typeof W=="string"&&W!==""||typeof W=="number")return W=Su(""+W,K.mode,ee),W.return=K,W;if(typeof W=="object"&&W!==null){switch(W.$$typeof){case k:return ee=$a(W.type,W.key,W.props,null,K.mode,ee),ee.ref=yo(K,null,W),ee.return=K,ee;case O:return W=Mu(W,K.mode,ee),W.return=K,W;case ae:var we=W._init;return Se(K,we(W._payload),ee)}if(Ve(W)||oe(W))return W=Br(W,K.mode,ee,null),W.return=K,W;wa(K,W)}return null}function ve(K,W,ee,we){var $e=W!==null?W.key:null;if(typeof ee=="string"&&ee!==""||typeof ee=="number")return $e!==null?null:U(K,W,""+ee,we);if(typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case k:return ee.key===$e?B(K,W,ee,we):null;case O:return ee.key===$e?re(K,W,ee,we):null;case ae:return $e=ee._init,ve(K,W,$e(ee._payload),we)}if(Ve(ee)||oe(ee))return $e!==null?null:ye(K,W,ee,we,null);wa(K,ee)}return null}function ke(K,W,ee,we,$e){if(typeof we=="string"&&we!==""||typeof we=="number")return K=K.get(ee)||null,U(W,K,""+we,$e);if(typeof we=="object"&&we!==null){switch(we.$$typeof){case k:return K=K.get(we.key===null?ee:we.key)||null,B(W,K,we,$e);case O:return K=K.get(we.key===null?ee:we.key)||null,re(W,K,we,$e);case ae:var tt=we._init;return ke(K,W,ee,tt(we._payload),$e)}if(Ve(we)||oe(we))return K=K.get(ee)||null,ye(W,K,we,$e,null);wa(W,we)}return null}function We(K,W,ee,we){for(var $e=null,tt=null,nt=W,st=W=0,cn=null;nt!==null&&st<ee.length;st++){nt.index>st?(cn=nt,nt=null):cn=nt.sibling;var At=ve(K,nt,ee[st],we);if(At===null){nt===null&&(nt=cn);break}n&&nt&&At.alternate===null&&i(K,nt),W=m(At,W,st),tt===null?$e=At:tt.sibling=At,tt=At,nt=cn}if(st===ee.length)return o(K,nt),Bt&&Dr(K,st),$e;if(nt===null){for(;st<ee.length;st++)nt=Se(K,ee[st],we),nt!==null&&(W=m(nt,W,st),tt===null?$e=nt:tt.sibling=nt,tt=nt);return Bt&&Dr(K,st),$e}for(nt=c(K,nt);st<ee.length;st++)cn=ke(nt,K,st,ee[st],we),cn!==null&&(n&&cn.alternate!==null&&nt.delete(cn.key===null?st:cn.key),W=m(cn,W,st),tt===null?$e=cn:tt.sibling=cn,tt=cn);return n&&nt.forEach(function(pr){return i(K,pr)}),Bt&&Dr(K,st),$e}function Xe(K,W,ee,we){var $e=oe(ee);if(typeof $e!="function")throw Error(t(150));if(ee=$e.call(ee),ee==null)throw Error(t(151));for(var tt=$e=null,nt=W,st=W=0,cn=null,At=ee.next();nt!==null&&!At.done;st++,At=ee.next()){nt.index>st?(cn=nt,nt=null):cn=nt.sibling;var pr=ve(K,nt,At.value,we);if(pr===null){nt===null&&(nt=cn);break}n&&nt&&pr.alternate===null&&i(K,nt),W=m(pr,W,st),tt===null?$e=pr:tt.sibling=pr,tt=pr,nt=cn}if(At.done)return o(K,nt),Bt&&Dr(K,st),$e;if(nt===null){for(;!At.done;st++,At=ee.next())At=Se(K,At.value,we),At!==null&&(W=m(At,W,st),tt===null?$e=At:tt.sibling=At,tt=At);return Bt&&Dr(K,st),$e}for(nt=c(K,nt);!At.done;st++,At=ee.next())At=ke(nt,K,st,At.value,we),At!==null&&(n&&At.alternate!==null&&nt.delete(At.key===null?st:At.key),W=m(At,W,st),tt===null?$e=At:tt.sibling=At,tt=At);return n&&nt.forEach(function(Nv){return i(K,Nv)}),Bt&&Dr(K,st),$e}function qt(K,W,ee,we){if(typeof ee=="object"&&ee!==null&&ee.type===F&&ee.key===null&&(ee=ee.props.children),typeof ee=="object"&&ee!==null){switch(ee.$$typeof){case k:e:{for(var $e=ee.key,tt=W;tt!==null;){if(tt.key===$e){if($e=ee.type,$e===F){if(tt.tag===7){o(K,tt.sibling),W=h(tt,ee.props.children),W.return=K,K=W;break e}}else if(tt.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===ae&&Mf($e)===tt.type){o(K,tt.sibling),W=h(tt,ee.props),W.ref=yo(K,tt,ee),W.return=K,K=W;break e}o(K,tt);break}else i(K,tt);tt=tt.sibling}ee.type===F?(W=Br(ee.props.children,K.mode,we,ee.key),W.return=K,K=W):(we=$a(ee.type,ee.key,ee.props,null,K.mode,we),we.ref=yo(K,W,ee),we.return=K,K=we)}return E(K);case O:e:{for(tt=ee.key;W!==null;){if(W.key===tt)if(W.tag===4&&W.stateNode.containerInfo===ee.containerInfo&&W.stateNode.implementation===ee.implementation){o(K,W.sibling),W=h(W,ee.children||[]),W.return=K,K=W;break e}else{o(K,W);break}else i(K,W);W=W.sibling}W=Mu(ee,K.mode,we),W.return=K,K=W}return E(K);case ae:return tt=ee._init,qt(K,W,tt(ee._payload),we)}if(Ve(ee))return We(K,W,ee,we);if(oe(ee))return Xe(K,W,ee,we);wa(K,ee)}return typeof ee=="string"&&ee!==""||typeof ee=="number"?(ee=""+ee,W!==null&&W.tag===6?(o(K,W.sibling),W=h(W,ee),W.return=K,K=W):(o(K,W),W=Su(ee,K.mode,we),W.return=K,K=W),E(K)):o(K,W)}return qt}var _s=Ef(!0),Tf=Ef(!1),Aa=ir(null),Ca=null,vs=null,Nc=null;function Dc(){Nc=vs=Ca=null}function Lc(n){var i=Aa.current;Ft(Aa),n._currentValue=i}function Ic(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function xs(n,i){Ca=n,Nc=vs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Dn=!0),n.firstContext=null)}function $n(n){var i=n._currentValue;if(Nc!==n)if(n={context:n,memoizedValue:i,next:null},vs===null){if(Ca===null)throw Error(t(308));vs=n,Ca.dependencies={lanes:0,firstContext:n}}else vs=vs.next=n;return i}var Lr=null;function Uc(n){Lr===null?Lr=[n]:Lr.push(n)}function wf(n,i,o,c){var h=i.interleaved;return h===null?(o.next=o,Uc(i)):(o.next=h.next,h.next=o),i.interleaved=o,Ni(n,c)}function Ni(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var or=!1;function Fc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Af(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Di(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function ar(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Et&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,Ni(n,o)}return h=c.interleaved,h===null?(i.next=i,Uc(c)):(i.next=h.next,h.next=i),c.interleaved=i,Ni(n,o)}function Ra(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,on(n,o)}}function Cf(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var h=null,m=null;if(o=o.firstBaseUpdate,o!==null){do{var E={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};m===null?h=m=E:m=m.next=E,o=o.next}while(o!==null);m===null?h=m=i:m=m.next=i}else h=m=i;o={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function ba(n,i,o,c){var h=n.updateQueue;or=!1;var m=h.firstBaseUpdate,E=h.lastBaseUpdate,U=h.shared.pending;if(U!==null){h.shared.pending=null;var B=U,re=B.next;B.next=null,E===null?m=re:E.next=re,E=B;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,U=ye.lastBaseUpdate,U!==E&&(U===null?ye.firstBaseUpdate=re:U.next=re,ye.lastBaseUpdate=B))}if(m!==null){var Se=h.baseState;E=0,ye=re=B=null,U=m;do{var ve=U.lane,ke=U.eventTime;if((c&ve)===ve){ye!==null&&(ye=ye.next={eventTime:ke,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var We=n,Xe=U;switch(ve=i,ke=o,Xe.tag){case 1:if(We=Xe.payload,typeof We=="function"){Se=We.call(ke,Se,ve);break e}Se=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=Xe.payload,ve=typeof We=="function"?We.call(ke,Se,ve):We,ve==null)break e;Se=se({},Se,ve);break e;case 2:or=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,ve=h.effects,ve===null?h.effects=[U]:ve.push(U))}else ke={eventTime:ke,lane:ve,tag:U.tag,payload:U.payload,callback:U.callback,next:null},ye===null?(re=ye=ke,B=Se):ye=ye.next=ke,E|=ve;if(U=U.next,U===null){if(U=h.shared.pending,U===null)break;ve=U,U=ve.next,ve.next=null,h.lastBaseUpdate=ve,h.shared.pending=null}}while(!0);if(ye===null&&(B=Se),h.baseState=B,h.firstBaseUpdate=re,h.lastBaseUpdate=ye,i=h.shared.interleaved,i!==null){h=i;do E|=h.lane,h=h.next;while(h!==i)}else m===null&&(h.shared.lanes=0);Fr|=E,n.lanes=E,n.memoizedState=Se}}function Rf(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],h=c.callback;if(h!==null){if(c.callback=null,c=o,typeof h!="function")throw Error(t(191,h));h.call(c)}}}var So={},_i=ir(So),Mo=ir(So),Eo=ir(So);function Ir(n){if(n===So)throw Error(t(174));return n}function Oc(n,i){switch(Lt(Eo,i),Lt(Mo,n),Lt(_i,So),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Be(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Be(i,n)}Ft(_i),Lt(_i,i)}function ys(){Ft(_i),Ft(Mo),Ft(Eo)}function bf(n){Ir(Eo.current);var i=Ir(_i.current),o=Be(i,n.type);i!==o&&(Lt(Mo,n),Lt(_i,o))}function kc(n){Mo.current===n&&(Ft(_i),Ft(Mo))}var Ht=ir(0);function Pa(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var zc=[];function Bc(){for(var n=0;n<zc.length;n++)zc[n]._workInProgressVersionPrimary=null;zc.length=0}var Na=C.ReactCurrentDispatcher,Hc=C.ReactCurrentBatchConfig,Ur=0,Vt=null,Jt=null,an=null,Da=!1,To=!1,wo=0,Q_=0;function vn(){throw Error(t(321))}function Vc(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!ni(n[o],i[o]))return!1;return!0}function Gc(n,i,o,c,h,m){if(Ur=m,Vt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Na.current=n===null||n.memoizedState===null?iv:rv,n=o(c,h),To){m=0;do{if(To=!1,wo=0,25<=m)throw Error(t(301));m+=1,an=Jt=null,i.updateQueue=null,Na.current=sv,n=o(c,h)}while(To)}if(Na.current=Ua,i=Jt!==null&&Jt.next!==null,Ur=0,an=Jt=Vt=null,Da=!1,i)throw Error(t(300));return n}function Wc(){var n=wo!==0;return wo=0,n}function vi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?Vt.memoizedState=an=n:an=an.next=n,an}function Kn(){if(Jt===null){var n=Vt.alternate;n=n!==null?n.memoizedState:null}else n=Jt.next;var i=an===null?Vt.memoizedState:an.next;if(i!==null)an=i,Jt=n;else{if(n===null)throw Error(t(310));Jt=n,n={memoizedState:Jt.memoizedState,baseState:Jt.baseState,baseQueue:Jt.baseQueue,queue:Jt.queue,next:null},an===null?Vt.memoizedState=an=n:an=an.next=n}return an}function Ao(n,i){return typeof i=="function"?i(n):i}function jc(n){var i=Kn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=Jt,h=c.baseQueue,m=o.pending;if(m!==null){if(h!==null){var E=h.next;h.next=m.next,m.next=E}c.baseQueue=h=m,o.pending=null}if(h!==null){m=h.next,c=c.baseState;var U=E=null,B=null,re=m;do{var ye=re.lane;if((Ur&ye)===ye)B!==null&&(B=B.next={lane:0,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null}),c=re.hasEagerState?re.eagerState:n(c,re.action);else{var Se={lane:ye,action:re.action,hasEagerState:re.hasEagerState,eagerState:re.eagerState,next:null};B===null?(U=B=Se,E=c):B=B.next=Se,Vt.lanes|=ye,Fr|=ye}re=re.next}while(re!==null&&re!==m);B===null?E=c:B.next=U,ni(c,i.memoizedState)||(Dn=!0),i.memoizedState=c,i.baseState=E,i.baseQueue=B,o.lastRenderedState=c}if(n=o.interleaved,n!==null){h=n;do m=h.lane,Vt.lanes|=m,Fr|=m,h=h.next;while(h!==n)}else h===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Xc(n){var i=Kn(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,h=o.pending,m=i.memoizedState;if(h!==null){o.pending=null;var E=h=h.next;do m=n(m,E.action),E=E.next;while(E!==h);ni(m,i.memoizedState)||(Dn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),o.lastRenderedState=m}return[m,c]}function Pf(){}function Nf(n,i){var o=Vt,c=Kn(),h=i(),m=!ni(c.memoizedState,h);if(m&&(c.memoizedState=h,Dn=!0),c=c.queue,qc(If.bind(null,o,c,n),[n]),c.getSnapshot!==i||m||an!==null&&an.memoizedState.tag&1){if(o.flags|=2048,Co(9,Lf.bind(null,o,c,h,i),void 0,null),ln===null)throw Error(t(349));(Ur&30)!==0||Df(o,i,h)}return h}function Df(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function Lf(n,i,o,c){i.value=o,i.getSnapshot=c,Uf(i)&&Ff(n)}function If(n,i,o){return o(function(){Uf(i)&&Ff(n)})}function Uf(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!ni(n,o)}catch{return!0}}function Ff(n){var i=Ni(n,1);i!==null&&ai(i,n,1,-1)}function Of(n){var i=vi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ao,lastRenderedState:n},i.queue=n,n=n.dispatch=nv.bind(null,Vt,n),[i.memoizedState,n]}function Co(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=Vt.updateQueue,i===null?(i={lastEffect:null,stores:null},Vt.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function kf(){return Kn().memoizedState}function La(n,i,o,c){var h=vi();Vt.flags|=n,h.memoizedState=Co(1|i,o,void 0,c===void 0?null:c)}function Ia(n,i,o,c){var h=Kn();c=c===void 0?null:c;var m=void 0;if(Jt!==null){var E=Jt.memoizedState;if(m=E.destroy,c!==null&&Vc(c,E.deps)){h.memoizedState=Co(i,o,m,c);return}}Vt.flags|=n,h.memoizedState=Co(1|i,o,m,c)}function zf(n,i){return La(8390656,8,n,i)}function qc(n,i){return Ia(2048,8,n,i)}function Bf(n,i){return Ia(4,2,n,i)}function Hf(n,i){return Ia(4,4,n,i)}function Vf(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Gf(n,i,o){return o=o!=null?o.concat([n]):null,Ia(4,4,Vf.bind(null,i,n),o)}function Yc(){}function Wf(n,i){var o=Kn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Vc(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function jf(n,i){var o=Kn();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&Vc(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function Xf(n,i,o){return(Ur&21)===0?(n.baseState&&(n.baseState=!1,Dn=!0),n.memoizedState=o):(ni(o,i)||(o=Dt(),Vt.lanes|=o,Fr|=o,n.baseState=!0),i)}function ev(n,i){var o=Mt;Mt=o!==0&&4>o?o:4,n(!0);var c=Hc.transition;Hc.transition={};try{n(!1),i()}finally{Mt=o,Hc.transition=c}}function qf(){return Kn().memoizedState}function tv(n,i,o){var c=dr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},Yf(n))$f(i,o);else if(o=wf(n,i,o,c),o!==null){var h=Cn();ai(o,n,c,h),Kf(o,i,c)}}function nv(n,i,o){var c=dr(n),h={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(Yf(n))$f(i,h);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var E=i.lastRenderedState,U=m(E,o);if(h.hasEagerState=!0,h.eagerState=U,ni(U,E)){var B=i.interleaved;B===null?(h.next=h,Uc(i)):(h.next=B.next,B.next=h),i.interleaved=h;return}}catch{}finally{}o=wf(n,i,h,c),o!==null&&(h=Cn(),ai(o,n,c,h),Kf(o,i,c))}}function Yf(n){var i=n.alternate;return n===Vt||i!==null&&i===Vt}function $f(n,i){To=Da=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function Kf(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,on(n,o)}}var Ua={readContext:$n,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},iv={readContext:$n,useCallback:function(n,i){return vi().memoizedState=[n,i===void 0?null:i],n},useContext:$n,useEffect:zf,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,La(4194308,4,Vf.bind(null,i,n),o)},useLayoutEffect:function(n,i){return La(4194308,4,n,i)},useInsertionEffect:function(n,i){return La(4,2,n,i)},useMemo:function(n,i){var o=vi();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=vi();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=tv.bind(null,Vt,n),[c.memoizedState,n]},useRef:function(n){var i=vi();return n={current:n},i.memoizedState=n},useState:Of,useDebugValue:Yc,useDeferredValue:function(n){return vi().memoizedState=n},useTransition:function(){var n=Of(!1),i=n[0];return n=ev.bind(null,n[1]),vi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=Vt,h=vi();if(Bt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),ln===null)throw Error(t(349));(Ur&30)!==0||Df(c,i,o)}h.memoizedState=o;var m={value:o,getSnapshot:i};return h.queue=m,zf(If.bind(null,c,m,n),[n]),c.flags|=2048,Co(9,Lf.bind(null,c,m,o,i),void 0,null),o},useId:function(){var n=vi(),i=ln.identifierPrefix;if(Bt){var o=Pi,c=bi;o=(c&~(1<<32-dt(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=wo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=Q_++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},rv={readContext:$n,useCallback:Wf,useContext:$n,useEffect:qc,useImperativeHandle:Gf,useInsertionEffect:Bf,useLayoutEffect:Hf,useMemo:jf,useReducer:jc,useRef:kf,useState:function(){return jc(Ao)},useDebugValue:Yc,useDeferredValue:function(n){var i=Kn();return Xf(i,Jt.memoizedState,n)},useTransition:function(){var n=jc(Ao)[0],i=Kn().memoizedState;return[n,i]},useMutableSource:Pf,useSyncExternalStore:Nf,useId:qf,unstable_isNewReconciler:!1},sv={readContext:$n,useCallback:Wf,useContext:$n,useEffect:qc,useImperativeHandle:Gf,useInsertionEffect:Bf,useLayoutEffect:Hf,useMemo:jf,useReducer:Xc,useRef:kf,useState:function(){return Xc(Ao)},useDebugValue:Yc,useDeferredValue:function(n){var i=Kn();return Jt===null?i.memoizedState=n:Xf(i,Jt.memoizedState,n)},useTransition:function(){var n=Xc(Ao)[0],i=Kn().memoizedState;return[n,i]},useMutableSource:Pf,useSyncExternalStore:Nf,useId:qf,unstable_isNewReconciler:!1};function ri(n,i){if(n&&n.defaultProps){i=se({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function $c(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:se({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Fa={isMounted:function(n){return(n=n._reactInternals)?pi(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Cn(),h=dr(n),m=Di(c,h);m.payload=i,o!=null&&(m.callback=o),i=ar(n,m,h),i!==null&&(ai(i,n,h,c),Ra(i,n,h))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Cn(),h=dr(n),m=Di(c,h);m.tag=1,m.payload=i,o!=null&&(m.callback=o),i=ar(n,m,h),i!==null&&(ai(i,n,h,c),Ra(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Cn(),c=dr(n),h=Di(o,c);h.tag=2,i!=null&&(h.callback=i),i=ar(n,h,c),i!==null&&(ai(i,n,c,o),Ra(i,n,c))}};function Zf(n,i,o,c,h,m,E){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,E):i.prototype&&i.prototype.isPureReactComponent?!fo(o,c)||!fo(h,m):!0}function Jf(n,i,o){var c=!1,h=rr,m=i.contextType;return typeof m=="object"&&m!==null?m=$n(m):(h=Nn(i)?Pr:_n.current,c=i.contextTypes,m=(c=c!=null)?fs(n,h):rr),i=new i(o,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Fa,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=m),i}function Qf(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Fa.enqueueReplaceState(i,i.state,null)}function Kc(n,i,o,c){var h=n.stateNode;h.props=o,h.state=n.memoizedState,h.refs={},Fc(n);var m=i.contextType;typeof m=="object"&&m!==null?h.context=$n(m):(m=Nn(i)?Pr:_n.current,h.context=fs(n,m)),h.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&($c(n,i,m,o),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Fa.enqueueReplaceState(h,h.state,null),ba(n,o,h,c),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function Ss(n,i){try{var o="",c=i;do o+=he(c),c=c.return;while(c);var h=o}catch(m){h=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:h,digest:null}}function Zc(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Jc(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var ov=typeof WeakMap=="function"?WeakMap:Map;function ep(n,i,o){o=Di(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){Ga||(Ga=!0,fu=c),Jc(n,i)},o}function tp(n,i,o){o=Di(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;o.payload=function(){return c(h)},o.callback=function(){Jc(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(o.callback=function(){Jc(n,i),typeof c!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var E=i.stack;this.componentDidCatch(i.value,{componentStack:E!==null?E:""})}),o}function np(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new ov;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(o)||(h.add(o),n=yv.bind(null,n,i,o),i.then(n,n))}function ip(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function rp(n,i,o,c,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=Di(-1,1),i.tag=2,ar(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var av=C.ReactCurrentOwner,Dn=!1;function An(n,i,o,c){i.child=n===null?Tf(i,null,o,c):_s(i,n.child,o,c)}function sp(n,i,o,c,h){o=o.render;var m=i.ref;return xs(i,h),c=Gc(n,i,o,c,m,h),o=Wc(),n!==null&&!Dn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Li(n,i,h)):(Bt&&o&&Ac(i),i.flags|=1,An(n,i,c,h),i.child)}function op(n,i,o,c,h){if(n===null){var m=o.type;return typeof m=="function"&&!yu(m)&&m.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=m,ap(n,i,m,c,h)):(n=$a(o.type,null,c,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&h)===0){var E=m.memoizedProps;if(o=o.compare,o=o!==null?o:fo,o(E,c)&&n.ref===i.ref)return Li(n,i,h)}return i.flags|=1,n=fr(m,c),n.ref=i.ref,n.return=i,i.child=n}function ap(n,i,o,c,h){if(n!==null){var m=n.memoizedProps;if(fo(m,c)&&n.ref===i.ref)if(Dn=!1,i.pendingProps=c=m,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Dn=!0);else return i.lanes=n.lanes,Li(n,i,h)}return Qc(n,i,o,c,h)}function lp(n,i,o){var c=i.pendingProps,h=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(Es,Gn),Gn|=o;else{if((o&1073741824)===0)return n=m!==null?m.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Lt(Es,Gn),Gn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:o,Lt(Es,Gn),Gn|=c}else m!==null?(c=m.baseLanes|o,i.memoizedState=null):c=o,Lt(Es,Gn),Gn|=c;return An(n,i,h,o),i.child}function cp(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Qc(n,i,o,c,h){var m=Nn(o)?Pr:_n.current;return m=fs(i,m),xs(i,h),o=Gc(n,i,o,c,m,h),c=Wc(),n!==null&&!Dn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Li(n,i,h)):(Bt&&c&&Ac(i),i.flags|=1,An(n,i,o,h),i.child)}function up(n,i,o,c,h){if(Nn(o)){var m=!0;ya(i)}else m=!1;if(xs(i,h),i.stateNode===null)ka(n,i),Jf(i,o,c),Kc(i,o,c,h),c=!0;else if(n===null){var E=i.stateNode,U=i.memoizedProps;E.props=U;var B=E.context,re=o.contextType;typeof re=="object"&&re!==null?re=$n(re):(re=Nn(o)?Pr:_n.current,re=fs(i,re));var ye=o.getDerivedStateFromProps,Se=typeof ye=="function"||typeof E.getSnapshotBeforeUpdate=="function";Se||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==c||B!==re)&&Qf(i,E,c,re),or=!1;var ve=i.memoizedState;E.state=ve,ba(i,c,E,h),B=i.memoizedState,U!==c||ve!==B||Pn.current||or?(typeof ye=="function"&&($c(i,o,ye,c),B=i.memoizedState),(U=or||Zf(i,o,U,c,ve,B,re))?(Se||typeof E.UNSAFE_componentWillMount!="function"&&typeof E.componentWillMount!="function"||(typeof E.componentWillMount=="function"&&E.componentWillMount(),typeof E.UNSAFE_componentWillMount=="function"&&E.UNSAFE_componentWillMount()),typeof E.componentDidMount=="function"&&(i.flags|=4194308)):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=B),E.props=c,E.state=B,E.context=re,c=U):(typeof E.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{E=i.stateNode,Af(n,i),U=i.memoizedProps,re=i.type===i.elementType?U:ri(i.type,U),E.props=re,Se=i.pendingProps,ve=E.context,B=o.contextType,typeof B=="object"&&B!==null?B=$n(B):(B=Nn(o)?Pr:_n.current,B=fs(i,B));var ke=o.getDerivedStateFromProps;(ye=typeof ke=="function"||typeof E.getSnapshotBeforeUpdate=="function")||typeof E.UNSAFE_componentWillReceiveProps!="function"&&typeof E.componentWillReceiveProps!="function"||(U!==Se||ve!==B)&&Qf(i,E,c,B),or=!1,ve=i.memoizedState,E.state=ve,ba(i,c,E,h);var We=i.memoizedState;U!==Se||ve!==We||Pn.current||or?(typeof ke=="function"&&($c(i,o,ke,c),We=i.memoizedState),(re=or||Zf(i,o,re,c,ve,We,B)||!1)?(ye||typeof E.UNSAFE_componentWillUpdate!="function"&&typeof E.componentWillUpdate!="function"||(typeof E.componentWillUpdate=="function"&&E.componentWillUpdate(c,We,B),typeof E.UNSAFE_componentWillUpdate=="function"&&E.UNSAFE_componentWillUpdate(c,We,B)),typeof E.componentDidUpdate=="function"&&(i.flags|=4),typeof E.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof E.componentDidUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=We),E.props=c,E.state=We,E.context=B,c=re):(typeof E.componentDidUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(i.flags|=4),typeof E.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ve===n.memoizedState||(i.flags|=1024),c=!1)}return eu(n,i,o,c,m,h)}function eu(n,i,o,c,h,m){cp(n,i);var E=(i.flags&128)!==0;if(!c&&!E)return h&&mf(i,o,!1),Li(n,i,m);c=i.stateNode,av.current=i;var U=E&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&E?(i.child=_s(i,n.child,null,m),i.child=_s(i,null,U,m)):An(n,i,U,m),i.memoizedState=c.state,h&&mf(i,o,!0),i.child}function dp(n){var i=n.stateNode;i.pendingContext?ff(n,i.pendingContext,i.pendingContext!==i.context):i.context&&ff(n,i.context,!1),Oc(n,i.containerInfo)}function hp(n,i,o,c,h){return gs(),Pc(h),i.flags|=256,An(n,i,o,c),i.child}var tu={dehydrated:null,treeContext:null,retryLane:0};function nu(n){return{baseLanes:n,cachePool:null,transitions:null}}function fp(n,i,o){var c=i.pendingProps,h=Ht.current,m=!1,E=(i.flags&128)!==0,U;if((U=E)||(U=n!==null&&n.memoizedState===null?!1:(h&2)!==0),U?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),Lt(Ht,h&1),n===null)return bc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(E=c.children,n=c.fallback,m?(c=i.mode,m=i.child,E={mode:"hidden",children:E},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=E):m=Ka(E,c,0,null),n=Br(n,c,o,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=nu(o),i.memoizedState=tu,n):iu(i,E));if(h=n.memoizedState,h!==null&&(U=h.dehydrated,U!==null))return lv(n,i,E,c,U,h,o);if(m){m=c.fallback,E=i.mode,h=n.child,U=h.sibling;var B={mode:"hidden",children:c.children};return(E&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=B,i.deletions=null):(c=fr(h,B),c.subtreeFlags=h.subtreeFlags&14680064),U!==null?m=fr(U,m):(m=Br(m,E,o,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,E=n.child.memoizedState,E=E===null?nu(o):{baseLanes:E.baseLanes|o,cachePool:null,transitions:E.transitions},m.memoizedState=E,m.childLanes=n.childLanes&~o,i.memoizedState=tu,c}return m=n.child,n=m.sibling,c=fr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function iu(n,i){return i=Ka({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Oa(n,i,o,c){return c!==null&&Pc(c),_s(i,n.child,null,o),n=iu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function lv(n,i,o,c,h,m,E){if(o)return i.flags&256?(i.flags&=-257,c=Zc(Error(t(422))),Oa(n,i,E,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,h=i.mode,c=Ka({mode:"visible",children:c.children},h,0,null),m=Br(m,h,E,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&_s(i,n.child,null,E),i.child.memoizedState=nu(E),i.memoizedState=tu,m);if((i.mode&1)===0)return Oa(n,i,E,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var U=c.dgst;return c=U,m=Error(t(419)),c=Zc(m,c,void 0),Oa(n,i,E,c)}if(U=(E&n.childLanes)!==0,Dn||U){if(c=ln,c!==null){switch(E&-E){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|E))!==0?0:h,h!==0&&h!==m.retryLane&&(m.retryLane=h,Ni(n,h),ai(c,n,h,-1))}return xu(),c=Zc(Error(t(421))),Oa(n,i,E,c)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=Sv.bind(null,n),h._reactRetry=i,null):(n=m.treeContext,Vn=nr(h.nextSibling),Hn=i,Bt=!0,ii=null,n!==null&&(qn[Yn++]=bi,qn[Yn++]=Pi,qn[Yn++]=Nr,bi=n.id,Pi=n.overflow,Nr=i),i=iu(i,c.children),i.flags|=4096,i)}function pp(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),Ic(n.return,i,o)}function ru(n,i,o,c,h){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:h}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=o,m.tailMode=h)}function mp(n,i,o){var c=i.pendingProps,h=c.revealOrder,m=c.tail;if(An(n,i,c.children,o),c=Ht.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&pp(n,o,i);else if(n.tag===19)pp(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Lt(Ht,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(o=i.child,h=null;o!==null;)n=o.alternate,n!==null&&Pa(n)===null&&(h=o),o=o.sibling;o=h,o===null?(h=i.child,i.child=null):(h=o.sibling,o.sibling=null),ru(i,!1,h,o,m);break;case"backwards":for(o=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&Pa(n)===null){i.child=h;break}n=h.sibling,h.sibling=o,o=h,h=n}ru(i,!0,o,null,m);break;case"together":ru(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ka(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Li(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Fr|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=fr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=fr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function cv(n,i,o){switch(i.tag){case 3:dp(i),gs();break;case 5:bf(i);break;case 1:Nn(i.type)&&ya(i);break;case 4:Oc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;Lt(Aa,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Lt(Ht,Ht.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?fp(n,i,o):(Lt(Ht,Ht.current&1),n=Li(n,i,o),n!==null?n.sibling:null);Lt(Ht,Ht.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return mp(n,i,o);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),Lt(Ht,Ht.current),c)break;return null;case 22:case 23:return i.lanes=0,lp(n,i,o)}return Li(n,i,o)}var gp,su,_p,vp;gp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},su=function(){},_p=function(n,i,o,c){var h=n.memoizedProps;if(h!==c){n=i.stateNode,Ir(_i.current);var m=null;switch(o){case"input":h=V(n,h),c=V(n,c),m=[];break;case"select":h=se({},h,{value:void 0}),c=se({},c,{value:void 0}),m=[];break;case"textarea":h=A(n,h),c=A(n,c),m=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=_a)}ft(o,c);var E;o=null;for(re in h)if(!c.hasOwnProperty(re)&&h.hasOwnProperty(re)&&h[re]!=null)if(re==="style"){var U=h[re];for(E in U)U.hasOwnProperty(E)&&(o||(o={}),o[E]="")}else re!=="dangerouslySetInnerHTML"&&re!=="children"&&re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&re!=="autoFocus"&&(a.hasOwnProperty(re)?m||(m=[]):(m=m||[]).push(re,null));for(re in c){var B=c[re];if(U=h!=null?h[re]:void 0,c.hasOwnProperty(re)&&B!==U&&(B!=null||U!=null))if(re==="style")if(U){for(E in U)!U.hasOwnProperty(E)||B&&B.hasOwnProperty(E)||(o||(o={}),o[E]="");for(E in B)B.hasOwnProperty(E)&&U[E]!==B[E]&&(o||(o={}),o[E]=B[E])}else o||(m||(m=[]),m.push(re,o)),o=B;else re==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,U=U?U.__html:void 0,B!=null&&U!==B&&(m=m||[]).push(re,B)):re==="children"?typeof B!="string"&&typeof B!="number"||(m=m||[]).push(re,""+B):re!=="suppressContentEditableWarning"&&re!=="suppressHydrationWarning"&&(a.hasOwnProperty(re)?(B!=null&&re==="onScroll"&&Ut("scroll",n),m||U===B||(m=[])):(m=m||[]).push(re,B))}o&&(m=m||[]).push("style",o);var re=m;(i.updateQueue=re)&&(i.flags|=4)}},vp=function(n,i,o,c){o!==c&&(i.flags|=4)};function Ro(n,i){if(!Bt)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function xn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)o|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function uv(n,i,o){var c=i.pendingProps;switch(Cc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(i),null;case 1:return Nn(i.type)&&xa(),xn(i),null;case 3:return c=i.stateNode,ys(),Ft(Pn),Ft(_n),Bc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Ta(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ii!==null&&(gu(ii),ii=null))),su(n,i),xn(i),null;case 5:kc(i);var h=Ir(Eo.current);if(o=i.type,n!==null&&i.stateNode!=null)_p(n,i,o,c,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return xn(i),null}if(n=Ir(_i.current),Ta(i)){c=i.stateNode,o=i.type;var m=i.memoizedProps;switch(c[gi]=i,c[vo]=m,n=(i.mode&1)!==0,o){case"dialog":Ut("cancel",c),Ut("close",c);break;case"iframe":case"object":case"embed":Ut("load",c);break;case"video":case"audio":for(h=0;h<mo.length;h++)Ut(mo[h],c);break;case"source":Ut("error",c);break;case"img":case"image":case"link":Ut("error",c),Ut("load",c);break;case"details":Ut("toggle",c);break;case"input":rn(c,m),Ut("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Ut("invalid",c);break;case"textarea":te(c,m),Ut("invalid",c)}ft(o,m),h=null;for(var E in m)if(m.hasOwnProperty(E)){var U=m[E];E==="children"?typeof U=="string"?c.textContent!==U&&(m.suppressHydrationWarning!==!0&&ga(c.textContent,U,n),h=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(m.suppressHydrationWarning!==!0&&ga(c.textContent,U,n),h=["children",""+U]):a.hasOwnProperty(E)&&U!=null&&E==="onScroll"&&Ut("scroll",c)}switch(o){case"input":Rt(c),Ue(c,m,!0);break;case"textarea":Rt(c),_e(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=_a)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{E=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=fe(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=E.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=E.createElement(o,{is:c.is}):(n=E.createElement(o),o==="select"&&(E=n,c.multiple?E.multiple=!0:c.size&&(E.size=c.size))):n=E.createElementNS(n,o),n[gi]=i,n[vo]=c,gp(n,i,!1,!1),i.stateNode=n;e:{switch(E=ot(o,c),o){case"dialog":Ut("cancel",n),Ut("close",n),h=c;break;case"iframe":case"object":case"embed":Ut("load",n),h=c;break;case"video":case"audio":for(h=0;h<mo.length;h++)Ut(mo[h],n);h=c;break;case"source":Ut("error",n),h=c;break;case"img":case"image":case"link":Ut("error",n),Ut("load",n),h=c;break;case"details":Ut("toggle",n),h=c;break;case"input":rn(n,c),h=V(n,c),Ut("invalid",n);break;case"option":h=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},h=se({},c,{value:void 0}),Ut("invalid",n);break;case"textarea":te(n,c),h=A(n,c),Ut("invalid",n);break;default:h=c}ft(o,h),U=h;for(m in U)if(U.hasOwnProperty(m)){var B=U[m];m==="style"?et(n,B):m==="dangerouslySetInnerHTML"?(B=B?B.__html:void 0,B!=null&&be(n,B)):m==="children"?typeof B=="string"?(o!=="textarea"||B!=="")&&ut(n,B):typeof B=="number"&&ut(n,""+B):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(a.hasOwnProperty(m)?B!=null&&m==="onScroll"&&Ut("scroll",n):B!=null&&I(n,m,B,E))}switch(o){case"input":Rt(n),Ue(n,c,!1);break;case"textarea":Rt(n),_e(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Re(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?L(n,!!c.multiple,m,!1):c.defaultValue!=null&&L(n,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=_a)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return xn(i),null;case 6:if(n&&i.stateNode!=null)vp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Ir(Eo.current),Ir(_i.current),Ta(i)){if(c=i.stateNode,o=i.memoizedProps,c[gi]=i,(m=c.nodeValue!==o)&&(n=Hn,n!==null))switch(n.tag){case 3:ga(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ga(c.nodeValue,o,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[gi]=i,i.stateNode=c}return xn(i),null;case 13:if(Ft(Ht),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&Vn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Sf(),gs(),i.flags|=98560,m=!1;else if(m=Ta(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[gi]=i}else gs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;xn(i),m=!1}else ii!==null&&(gu(ii),ii=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Ht.current&1)!==0?Qt===0&&(Qt=3):xu())),i.updateQueue!==null&&(i.flags|=4),xn(i),null);case 4:return ys(),su(n,i),n===null&&go(i.stateNode.containerInfo),xn(i),null;case 10:return Lc(i.type._context),xn(i),null;case 17:return Nn(i.type)&&xa(),xn(i),null;case 19:if(Ft(Ht),m=i.memoizedState,m===null)return xn(i),null;if(c=(i.flags&128)!==0,E=m.rendering,E===null)if(c)Ro(m,!1);else{if(Qt!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(E=Pa(n),E!==null){for(i.flags|=128,Ro(m,!1),c=E.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)m=o,n=c,m.flags&=14680066,E=m.alternate,E===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=E.childLanes,m.lanes=E.lanes,m.child=E.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=E.memoizedProps,m.memoizedState=E.memoizedState,m.updateQueue=E.updateQueue,m.type=E.type,n=E.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Lt(Ht,Ht.current&1|2),i.child}n=n.sibling}m.tail!==null&&Z()>Ts&&(i.flags|=128,c=!0,Ro(m,!1),i.lanes=4194304)}else{if(!c)if(n=Pa(E),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Ro(m,!0),m.tail===null&&m.tailMode==="hidden"&&!E.alternate&&!Bt)return xn(i),null}else 2*Z()-m.renderingStartTime>Ts&&o!==1073741824&&(i.flags|=128,c=!0,Ro(m,!1),i.lanes=4194304);m.isBackwards?(E.sibling=i.child,i.child=E):(o=m.last,o!==null?o.sibling=E:i.child=E,m.last=E)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Z(),i.sibling=null,o=Ht.current,Lt(Ht,c?o&1|2:o&1),i):(xn(i),null);case 22:case 23:return vu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Gn&1073741824)!==0&&(xn(i),i.subtreeFlags&6&&(i.flags|=8192)):xn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function dv(n,i){switch(Cc(i),i.tag){case 1:return Nn(i.type)&&xa(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ys(),Ft(Pn),Ft(_n),Bc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return kc(i),null;case 13:if(Ft(Ht),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));gs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Ft(Ht),null;case 4:return ys(),null;case 10:return Lc(i.type._context),null;case 22:case 23:return vu(),null;case 24:return null;default:return null}}var za=!1,yn=!1,hv=typeof WeakSet=="function"?WeakSet:Set,He=null;function Ms(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){jt(n,i,c)}else o.current=null}function ou(n,i,o){try{o()}catch(c){jt(n,i,c)}}var xp=!1;function fv(n,i){if(vc=sa,n=Kh(),uc(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var h=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{o.nodeType,m.nodeType}catch{o=null;break e}var E=0,U=-1,B=-1,re=0,ye=0,Se=n,ve=null;t:for(;;){for(var ke;Se!==o||h!==0&&Se.nodeType!==3||(U=E+h),Se!==m||c!==0&&Se.nodeType!==3||(B=E+c),Se.nodeType===3&&(E+=Se.nodeValue.length),(ke=Se.firstChild)!==null;)ve=Se,Se=ke;for(;;){if(Se===n)break t;if(ve===o&&++re===h&&(U=E),ve===m&&++ye===c&&(B=E),(ke=Se.nextSibling)!==null)break;Se=ve,ve=Se.parentNode}Se=ke}o=U===-1||B===-1?null:{start:U,end:B}}else o=null}o=o||{start:0,end:0}}else o=null;for(xc={focusedElem:n,selectionRange:o},sa=!1,He=i;He!==null;)if(i=He,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,He=n;else for(;He!==null;){i=He;try{var We=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(We!==null){var Xe=We.memoizedProps,qt=We.memoizedState,K=i.stateNode,W=K.getSnapshotBeforeUpdate(i.elementType===i.type?Xe:ri(i.type,Xe),qt);K.__reactInternalSnapshotBeforeUpdate=W}break;case 3:var ee=i.stateNode.containerInfo;ee.nodeType===1?ee.textContent="":ee.nodeType===9&&ee.documentElement&&ee.removeChild(ee.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(we){jt(i,i.return,we)}if(n=i.sibling,n!==null){n.return=i.return,He=n;break}He=i.return}return We=xp,xp=!1,We}function bo(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&n)===n){var m=h.destroy;h.destroy=void 0,m!==void 0&&ou(i,o,m)}h=h.next}while(h!==c)}}function Ba(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function au(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function yp(n){var i=n.alternate;i!==null&&(n.alternate=null,yp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[gi],delete i[vo],delete i[Ec],delete i[$_],delete i[K_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Sp(n){return n.tag===5||n.tag===3||n.tag===4}function Mp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Sp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function lu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=_a));else if(c!==4&&(n=n.child,n!==null))for(lu(n,i,o),n=n.sibling;n!==null;)lu(n,i,o),n=n.sibling}function cu(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(cu(n,i,o),n=n.sibling;n!==null;)cu(n,i,o),n=n.sibling}var hn=null,si=!1;function lr(n,i,o){for(o=o.child;o!==null;)Ep(n,i,o),o=o.sibling}function Ep(n,i,o){if(je&&typeof je.onCommitFiberUnmount=="function")try{je.onCommitFiberUnmount(it,o)}catch{}switch(o.tag){case 5:yn||Ms(o,i);case 6:var c=hn,h=si;hn=null,lr(n,i,o),hn=c,si=h,hn!==null&&(si?(n=hn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):hn.removeChild(o.stateNode));break;case 18:hn!==null&&(si?(n=hn,o=o.stateNode,n.nodeType===8?Mc(n.parentNode,o):n.nodeType===1&&Mc(n,o),oo(n)):Mc(hn,o.stateNode));break;case 4:c=hn,h=si,hn=o.stateNode.containerInfo,si=!0,lr(n,i,o),hn=c,si=h;break;case 0:case 11:case 14:case 15:if(!yn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var m=h,E=m.destroy;m=m.tag,E!==void 0&&((m&2)!==0||(m&4)!==0)&&ou(o,i,E),h=h.next}while(h!==c)}lr(n,i,o);break;case 1:if(!yn&&(Ms(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(U){jt(o,i,U)}lr(n,i,o);break;case 21:lr(n,i,o);break;case 22:o.mode&1?(yn=(c=yn)||o.memoizedState!==null,lr(n,i,o),yn=c):lr(n,i,o);break;default:lr(n,i,o)}}function Tp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new hv),i.forEach(function(c){var h=Mv.bind(null,n,c);o.has(c)||(o.add(c),c.then(h,h))})}}function oi(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var h=o[c];try{var m=n,E=i,U=E;e:for(;U!==null;){switch(U.tag){case 5:hn=U.stateNode,si=!1;break e;case 3:hn=U.stateNode.containerInfo,si=!0;break e;case 4:hn=U.stateNode.containerInfo,si=!0;break e}U=U.return}if(hn===null)throw Error(t(160));Ep(m,E,h),hn=null,si=!1;var B=h.alternate;B!==null&&(B.return=null),h.return=null}catch(re){jt(h,i,re)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)wp(i,n),i=i.sibling}function wp(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(oi(i,n),xi(n),c&4){try{bo(3,n,n.return),Ba(3,n)}catch(Xe){jt(n,n.return,Xe)}try{bo(5,n,n.return)}catch(Xe){jt(n,n.return,Xe)}}break;case 1:oi(i,n),xi(n),c&512&&o!==null&&Ms(o,o.return);break;case 5:if(oi(i,n),xi(n),c&512&&o!==null&&Ms(o,o.return),n.flags&32){var h=n.stateNode;try{ut(h,"")}catch(Xe){jt(n,n.return,Xe)}}if(c&4&&(h=n.stateNode,h!=null)){var m=n.memoizedProps,E=o!==null?o.memoizedProps:m,U=n.type,B=n.updateQueue;if(n.updateQueue=null,B!==null)try{U==="input"&&m.type==="radio"&&m.name!=null&&Ke(h,m),ot(U,E);var re=ot(U,m);for(E=0;E<B.length;E+=2){var ye=B[E],Se=B[E+1];ye==="style"?et(h,Se):ye==="dangerouslySetInnerHTML"?be(h,Se):ye==="children"?ut(h,Se):I(h,ye,Se,re)}switch(U){case"input":Ye(h,m);break;case"textarea":ge(h,m);break;case"select":var ve=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!m.multiple;var ke=m.value;ke!=null?L(h,!!m.multiple,ke,!1):ve!==!!m.multiple&&(m.defaultValue!=null?L(h,!!m.multiple,m.defaultValue,!0):L(h,!!m.multiple,m.multiple?[]:"",!1))}h[vo]=m}catch(Xe){jt(n,n.return,Xe)}}break;case 6:if(oi(i,n),xi(n),c&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,m=n.memoizedProps;try{h.nodeValue=m}catch(Xe){jt(n,n.return,Xe)}}break;case 3:if(oi(i,n),xi(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{oo(i.containerInfo)}catch(Xe){jt(n,n.return,Xe)}break;case 4:oi(i,n),xi(n);break;case 13:oi(i,n),xi(n),h=n.child,h.flags&8192&&(m=h.memoizedState!==null,h.stateNode.isHidden=m,!m||h.alternate!==null&&h.alternate.memoizedState!==null||(hu=Z())),c&4&&Tp(n);break;case 22:if(ye=o!==null&&o.memoizedState!==null,n.mode&1?(yn=(re=yn)||ye,oi(i,n),yn=re):oi(i,n),xi(n),c&8192){if(re=n.memoizedState!==null,(n.stateNode.isHidden=re)&&!ye&&(n.mode&1)!==0)for(He=n,ye=n.child;ye!==null;){for(Se=He=ye;He!==null;){switch(ve=He,ke=ve.child,ve.tag){case 0:case 11:case 14:case 15:bo(4,ve,ve.return);break;case 1:Ms(ve,ve.return);var We=ve.stateNode;if(typeof We.componentWillUnmount=="function"){c=ve,o=ve.return;try{i=c,We.props=i.memoizedProps,We.state=i.memoizedState,We.componentWillUnmount()}catch(Xe){jt(c,o,Xe)}}break;case 5:Ms(ve,ve.return);break;case 22:if(ve.memoizedState!==null){Rp(Se);continue}}ke!==null?(ke.return=ve,He=ke):Rp(Se)}ye=ye.sibling}e:for(ye=null,Se=n;;){if(Se.tag===5){if(ye===null){ye=Se;try{h=Se.stateNode,re?(m=h.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(U=Se.stateNode,B=Se.memoizedProps.style,E=B!=null&&B.hasOwnProperty("display")?B.display:null,U.style.display=Qe("display",E))}catch(Xe){jt(n,n.return,Xe)}}}else if(Se.tag===6){if(ye===null)try{Se.stateNode.nodeValue=re?"":Se.memoizedProps}catch(Xe){jt(n,n.return,Xe)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===n)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===n)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===n)break e;ye===Se&&(ye=null),Se=Se.return}ye===Se&&(ye=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:oi(i,n),xi(n),c&4&&Tp(n);break;case 21:break;default:oi(i,n),xi(n)}}function xi(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(Sp(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(ut(h,""),c.flags&=-33);var m=Mp(n);cu(n,m,h);break;case 3:case 4:var E=c.stateNode.containerInfo,U=Mp(n);lu(n,U,E);break;default:throw Error(t(161))}}catch(B){jt(n,n.return,B)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function pv(n,i,o){He=n,Ap(n)}function Ap(n,i,o){for(var c=(n.mode&1)!==0;He!==null;){var h=He,m=h.child;if(h.tag===22&&c){var E=h.memoizedState!==null||za;if(!E){var U=h.alternate,B=U!==null&&U.memoizedState!==null||yn;U=za;var re=yn;if(za=E,(yn=B)&&!re)for(He=h;He!==null;)E=He,B=E.child,E.tag===22&&E.memoizedState!==null?bp(h):B!==null?(B.return=E,He=B):bp(h);for(;m!==null;)He=m,Ap(m),m=m.sibling;He=h,za=U,yn=re}Cp(n)}else(h.subtreeFlags&8772)!==0&&m!==null?(m.return=h,He=m):Cp(n)}}function Cp(n){for(;He!==null;){var i=He;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:yn||Ba(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!yn)if(o===null)c.componentDidMount();else{var h=i.elementType===i.type?o.memoizedProps:ri(i.type,o.memoizedProps);c.componentDidUpdate(h,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Rf(i,m,c);break;case 3:var E=i.updateQueue;if(E!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Rf(i,E,o)}break;case 5:var U=i.stateNode;if(o===null&&i.flags&4){o=U;var B=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":B.autoFocus&&o.focus();break;case"img":B.src&&(o.src=B.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var re=i.alternate;if(re!==null){var ye=re.memoizedState;if(ye!==null){var Se=ye.dehydrated;Se!==null&&oo(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}yn||i.flags&512&&au(i)}catch(ve){jt(i,i.return,ve)}}if(i===n){He=null;break}if(o=i.sibling,o!==null){o.return=i.return,He=o;break}He=i.return}}function Rp(n){for(;He!==null;){var i=He;if(i===n){He=null;break}var o=i.sibling;if(o!==null){o.return=i.return,He=o;break}He=i.return}}function bp(n){for(;He!==null;){var i=He;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Ba(4,i)}catch(B){jt(i,o,B)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(B){jt(i,h,B)}}var m=i.return;try{au(i)}catch(B){jt(i,m,B)}break;case 5:var E=i.return;try{au(i)}catch(B){jt(i,E,B)}}}catch(B){jt(i,i.return,B)}if(i===n){He=null;break}var U=i.sibling;if(U!==null){U.return=i.return,He=U;break}He=i.return}}var mv=Math.ceil,Ha=C.ReactCurrentDispatcher,uu=C.ReactCurrentOwner,Zn=C.ReactCurrentBatchConfig,Et=0,ln=null,Yt=null,fn=0,Gn=0,Es=ir(0),Qt=0,Po=null,Fr=0,Va=0,du=0,No=null,Ln=null,hu=0,Ts=1/0,Ii=null,Ga=!1,fu=null,cr=null,Wa=!1,ur=null,ja=0,Do=0,pu=null,Xa=-1,qa=0;function Cn(){return(Et&6)!==0?Z():Xa!==-1?Xa:Xa=Z()}function dr(n){return(n.mode&1)===0?1:(Et&2)!==0&&fn!==0?fn&-fn:J_.transition!==null?(qa===0&&(qa=Dt()),qa):(n=Mt,n!==0||(n=window.event,n=n===void 0?16:Ph(n.type)),n)}function ai(n,i,o,c){if(50<Do)throw Do=0,pu=null,Error(t(185));sn(n,o,c),((Et&2)===0||n!==ln)&&(n===ln&&((Et&2)===0&&(Va|=o),Qt===4&&hr(n,fn)),In(n,c),o===1&&Et===0&&(i.mode&1)===0&&(Ts=Z()+500,Sa&&sr()))}function In(n,i){var o=n.callbackNode;wn(n,i);var c=mn(n,n===ln?fn:0);if(c===0)o!==null&&b(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&b(o),i===1)n.tag===0?Z_(Np.bind(null,n)):gf(Np.bind(null,n)),q_(function(){(Et&6)===0&&sr()}),o=null;else{switch(mi(c)){case 1:o=Ee;break;case 4:o=Pe;break;case 16:o=Oe;break;case 536870912:o=rt;break;default:o=Oe}o=zp(o,Pp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Pp(n,i){if(Xa=-1,qa=0,(Et&6)!==0)throw Error(t(327));var o=n.callbackNode;if(ws()&&n.callbackNode!==o)return null;var c=mn(n,n===ln?fn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Ya(n,c);else{i=c;var h=Et;Et|=2;var m=Lp();(ln!==n||fn!==i)&&(Ii=null,Ts=Z()+500,kr(n,i));do try{vv();break}catch(U){Dp(n,U)}while(!0);Dc(),Ha.current=m,Et=h,Yt!==null?i=0:(ln=null,fn=0,i=Qt)}if(i!==0){if(i===2&&(h=Ai(n),h!==0&&(c=h,i=mu(n,h))),i===1)throw o=Po,kr(n,0),hr(n,c),In(n,Z()),o;if(i===6)hr(n,c);else{if(h=n.current.alternate,(c&30)===0&&!gv(h)&&(i=Ya(n,c),i===2&&(m=Ai(n),m!==0&&(c=m,i=mu(n,m))),i===1))throw o=Po,kr(n,0),hr(n,c),In(n,Z()),o;switch(n.finishedWork=h,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:zr(n,Ln,Ii);break;case 3:if(hr(n,c),(c&130023424)===c&&(i=hu+500-Z(),10<i)){if(mn(n,0)!==0)break;if(h=n.suspendedLanes,(h&c)!==c){Cn(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=Sc(zr.bind(null,n,Ln,Ii),i);break}zr(n,Ln,Ii);break;case 4:if(hr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,h=-1;0<c;){var E=31-dt(c);m=1<<E,E=i[E],E>h&&(h=E),c&=~m}if(c=h,c=Z()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*mv(c/1960))-c,10<c){n.timeoutHandle=Sc(zr.bind(null,n,Ln,Ii),c);break}zr(n,Ln,Ii);break;case 5:zr(n,Ln,Ii);break;default:throw Error(t(329))}}}return In(n,Z()),n.callbackNode===o?Pp.bind(null,n):null}function mu(n,i){var o=No;return n.current.memoizedState.isDehydrated&&(kr(n,i).flags|=256),n=Ya(n,i),n!==2&&(i=Ln,Ln=o,i!==null&&gu(i)),n}function gu(n){Ln===null?Ln=n:Ln.push.apply(Ln,n)}function gv(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var h=o[c],m=h.getSnapshot;h=h.value;try{if(!ni(m(),h))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function hr(n,i){for(i&=~du,i&=~Va,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-dt(i),c=1<<o;n[o]=-1,i&=~c}}function Np(n){if((Et&6)!==0)throw Error(t(327));ws();var i=mn(n,0);if((i&1)===0)return In(n,Z()),null;var o=Ya(n,i);if(n.tag!==0&&o===2){var c=Ai(n);c!==0&&(i=c,o=mu(n,c))}if(o===1)throw o=Po,kr(n,0),hr(n,i),In(n,Z()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,zr(n,Ln,Ii),In(n,Z()),null}function _u(n,i){var o=Et;Et|=1;try{return n(i)}finally{Et=o,Et===0&&(Ts=Z()+500,Sa&&sr())}}function Or(n){ur!==null&&ur.tag===0&&(Et&6)===0&&ws();var i=Et;Et|=1;var o=Zn.transition,c=Mt;try{if(Zn.transition=null,Mt=1,n)return n()}finally{Mt=c,Zn.transition=o,Et=i,(Et&6)===0&&sr()}}function vu(){Gn=Es.current,Ft(Es)}function kr(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,X_(o)),Yt!==null)for(o=Yt.return;o!==null;){var c=o;switch(Cc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&xa();break;case 3:ys(),Ft(Pn),Ft(_n),Bc();break;case 5:kc(c);break;case 4:ys();break;case 13:Ft(Ht);break;case 19:Ft(Ht);break;case 10:Lc(c.type._context);break;case 22:case 23:vu()}o=o.return}if(ln=n,Yt=n=fr(n.current,null),fn=Gn=i,Qt=0,Po=null,du=Va=Fr=0,Ln=No=null,Lr!==null){for(i=0;i<Lr.length;i++)if(o=Lr[i],c=o.interleaved,c!==null){o.interleaved=null;var h=c.next,m=o.pending;if(m!==null){var E=m.next;m.next=h,c.next=E}o.pending=c}Lr=null}return n}function Dp(n,i){do{var o=Yt;try{if(Dc(),Na.current=Ua,Da){for(var c=Vt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Da=!1}if(Ur=0,an=Jt=Vt=null,To=!1,wo=0,uu.current=null,o===null||o.return===null){Qt=1,Po=i,Yt=null;break}e:{var m=n,E=o.return,U=o,B=i;if(i=fn,U.flags|=32768,B!==null&&typeof B=="object"&&typeof B.then=="function"){var re=B,ye=U,Se=ye.tag;if((ye.mode&1)===0&&(Se===0||Se===11||Se===15)){var ve=ye.alternate;ve?(ye.updateQueue=ve.updateQueue,ye.memoizedState=ve.memoizedState,ye.lanes=ve.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var ke=ip(E);if(ke!==null){ke.flags&=-257,rp(ke,E,U,m,i),ke.mode&1&&np(m,re,i),i=ke,B=re;var We=i.updateQueue;if(We===null){var Xe=new Set;Xe.add(B),i.updateQueue=Xe}else We.add(B);break e}else{if((i&1)===0){np(m,re,i),xu();break e}B=Error(t(426))}}else if(Bt&&U.mode&1){var qt=ip(E);if(qt!==null){(qt.flags&65536)===0&&(qt.flags|=256),rp(qt,E,U,m,i),Pc(Ss(B,U));break e}}m=B=Ss(B,U),Qt!==4&&(Qt=2),No===null?No=[m]:No.push(m),m=E;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var K=ep(m,B,i);Cf(m,K);break e;case 1:U=B;var W=m.type,ee=m.stateNode;if((m.flags&128)===0&&(typeof W.getDerivedStateFromError=="function"||ee!==null&&typeof ee.componentDidCatch=="function"&&(cr===null||!cr.has(ee)))){m.flags|=65536,i&=-i,m.lanes|=i;var we=tp(m,U,i);Cf(m,we);break e}}m=m.return}while(m!==null)}Up(o)}catch($e){i=$e,Yt===o&&o!==null&&(Yt=o=o.return);continue}break}while(!0)}function Lp(){var n=Ha.current;return Ha.current=Ua,n===null?Ua:n}function xu(){(Qt===0||Qt===3||Qt===2)&&(Qt=4),ln===null||(Fr&268435455)===0&&(Va&268435455)===0||hr(ln,fn)}function Ya(n,i){var o=Et;Et|=2;var c=Lp();(ln!==n||fn!==i)&&(Ii=null,kr(n,i));do try{_v();break}catch(h){Dp(n,h)}while(!0);if(Dc(),Et=o,Ha.current=c,Yt!==null)throw Error(t(261));return ln=null,fn=0,Qt}function _v(){for(;Yt!==null;)Ip(Yt)}function vv(){for(;Yt!==null&&!q();)Ip(Yt)}function Ip(n){var i=kp(n.alternate,n,Gn);n.memoizedProps=n.pendingProps,i===null?Up(n):Yt=i,uu.current=null}function Up(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=uv(o,i,Gn),o!==null){Yt=o;return}}else{if(o=dv(o,i),o!==null){o.flags&=32767,Yt=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Qt=6,Yt=null;return}}if(i=i.sibling,i!==null){Yt=i;return}Yt=i=n}while(i!==null);Qt===0&&(Qt=5)}function zr(n,i,o){var c=Mt,h=Zn.transition;try{Zn.transition=null,Mt=1,xv(n,i,o,c)}finally{Zn.transition=h,Mt=c}return null}function xv(n,i,o,c){do ws();while(ur!==null);if((Et&6)!==0)throw Error(t(327));o=n.finishedWork;var h=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=o.lanes|o.childLanes;if(dn(n,m),n===ln&&(Yt=ln=null,fn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Wa||(Wa=!0,zp(Oe,function(){return ws(),null})),m=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||m){m=Zn.transition,Zn.transition=null;var E=Mt;Mt=1;var U=Et;Et|=4,uu.current=null,fv(n,o),wp(o,n),z_(xc),sa=!!vc,xc=vc=null,n.current=o,pv(o),ie(),Et=U,Mt=E,Zn.transition=m}else n.current=o;if(Wa&&(Wa=!1,ur=n,ja=h),m=n.pendingLanes,m===0&&(cr=null),xt(o.stateNode),In(n,Z()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)h=i[o],c(h.value,{componentStack:h.stack,digest:h.digest});if(Ga)throw Ga=!1,n=fu,fu=null,n;return(ja&1)!==0&&n.tag!==0&&ws(),m=n.pendingLanes,(m&1)!==0?n===pu?Do++:(Do=0,pu=n):Do=0,sr(),null}function ws(){if(ur!==null){var n=mi(ja),i=Zn.transition,o=Mt;try{if(Zn.transition=null,Mt=16>n?16:n,ur===null)var c=!1;else{if(n=ur,ur=null,ja=0,(Et&6)!==0)throw Error(t(331));var h=Et;for(Et|=4,He=n.current;He!==null;){var m=He,E=m.child;if((He.flags&16)!==0){var U=m.deletions;if(U!==null){for(var B=0;B<U.length;B++){var re=U[B];for(He=re;He!==null;){var ye=He;switch(ye.tag){case 0:case 11:case 15:bo(8,ye,m)}var Se=ye.child;if(Se!==null)Se.return=ye,He=Se;else for(;He!==null;){ye=He;var ve=ye.sibling,ke=ye.return;if(yp(ye),ye===re){He=null;break}if(ve!==null){ve.return=ke,He=ve;break}He=ke}}}var We=m.alternate;if(We!==null){var Xe=We.child;if(Xe!==null){We.child=null;do{var qt=Xe.sibling;Xe.sibling=null,Xe=qt}while(Xe!==null)}}He=m}}if((m.subtreeFlags&2064)!==0&&E!==null)E.return=m,He=E;else e:for(;He!==null;){if(m=He,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:bo(9,m,m.return)}var K=m.sibling;if(K!==null){K.return=m.return,He=K;break e}He=m.return}}var W=n.current;for(He=W;He!==null;){E=He;var ee=E.child;if((E.subtreeFlags&2064)!==0&&ee!==null)ee.return=E,He=ee;else e:for(E=W;He!==null;){if(U=He,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:Ba(9,U)}}catch($e){jt(U,U.return,$e)}if(U===E){He=null;break e}var we=U.sibling;if(we!==null){we.return=U.return,He=we;break e}He=U.return}}if(Et=h,sr(),je&&typeof je.onPostCommitFiberRoot=="function")try{je.onPostCommitFiberRoot(it,n)}catch{}c=!0}return c}finally{Mt=o,Zn.transition=i}}return!1}function Fp(n,i,o){i=Ss(o,i),i=ep(n,i,1),n=ar(n,i,1),i=Cn(),n!==null&&(sn(n,1,i),In(n,i))}function jt(n,i,o){if(n.tag===3)Fp(n,n,o);else for(;i!==null;){if(i.tag===3){Fp(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(cr===null||!cr.has(c))){n=Ss(o,n),n=tp(i,n,1),i=ar(i,n,1),n=Cn(),i!==null&&(sn(i,1,n),In(i,n));break}}i=i.return}}function yv(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Cn(),n.pingedLanes|=n.suspendedLanes&o,ln===n&&(fn&o)===o&&(Qt===4||Qt===3&&(fn&130023424)===fn&&500>Z()-hu?kr(n,0):du|=o),In(n,i)}function Op(n,i){i===0&&((n.mode&1)===0?i=1:(i=Wt,Wt<<=1,(Wt&130023424)===0&&(Wt=4194304)));var o=Cn();n=Ni(n,i),n!==null&&(sn(n,i,o),In(n,o))}function Sv(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),Op(n,o)}function Mv(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,h=n.memoizedState;h!==null&&(o=h.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Op(n,o)}var kp;kp=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Pn.current)Dn=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return Dn=!1,cv(n,i,o);Dn=(n.flags&131072)!==0}else Dn=!1,Bt&&(i.flags&1048576)!==0&&_f(i,Ea,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;ka(n,i),n=i.pendingProps;var h=fs(i,_n.current);xs(i,o),h=Gc(null,i,c,n,h,o);var m=Wc();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Nn(c)?(m=!0,ya(i)):m=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Fc(i),h.updater=Fa,i.stateNode=h,h._reactInternals=i,Kc(i,c,n,o),i=eu(null,i,c,!0,m,o)):(i.tag=0,Bt&&m&&Ac(i),An(null,i,h,o),i=i.child),i;case 16:c=i.elementType;e:{switch(ka(n,i),n=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=Tv(c),n=ri(c,n),h){case 0:i=Qc(null,i,c,n,o);break e;case 1:i=up(null,i,c,n,o);break e;case 11:i=sp(null,i,c,n,o);break e;case 14:i=op(null,i,c,ri(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:ri(c,h),Qc(n,i,c,h,o);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:ri(c,h),up(n,i,c,h,o);case 3:e:{if(dp(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,h=m.element,Af(n,i),ba(i,c,null,o);var E=i.memoizedState;if(c=E.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:E.cache,pendingSuspenseBoundaries:E.pendingSuspenseBoundaries,transitions:E.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){h=Ss(Error(t(423)),i),i=hp(n,i,c,o,h);break e}else if(c!==h){h=Ss(Error(t(424)),i),i=hp(n,i,c,o,h);break e}else for(Vn=nr(i.stateNode.containerInfo.firstChild),Hn=i,Bt=!0,ii=null,o=Tf(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(gs(),c===h){i=Li(n,i,o);break e}An(n,i,c,o)}i=i.child}return i;case 5:return bf(i),n===null&&bc(i),c=i.type,h=i.pendingProps,m=n!==null?n.memoizedProps:null,E=h.children,yc(c,h)?E=null:m!==null&&yc(c,m)&&(i.flags|=32),cp(n,i),An(n,i,E,o),i.child;case 6:return n===null&&bc(i),null;case 13:return fp(n,i,o);case 4:return Oc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=_s(i,null,c,o):An(n,i,c,o),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:ri(c,h),sp(n,i,c,h,o);case 7:return An(n,i,i.pendingProps,o),i.child;case 8:return An(n,i,i.pendingProps.children,o),i.child;case 12:return An(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,m=i.memoizedProps,E=h.value,Lt(Aa,c._currentValue),c._currentValue=E,m!==null)if(ni(m.value,E)){if(m.children===h.children&&!Pn.current){i=Li(n,i,o);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var U=m.dependencies;if(U!==null){E=m.child;for(var B=U.firstContext;B!==null;){if(B.context===c){if(m.tag===1){B=Di(-1,o&-o),B.tag=2;var re=m.updateQueue;if(re!==null){re=re.shared;var ye=re.pending;ye===null?B.next=B:(B.next=ye.next,ye.next=B),re.pending=B}}m.lanes|=o,B=m.alternate,B!==null&&(B.lanes|=o),Ic(m.return,o,i),U.lanes|=o;break}B=B.next}}else if(m.tag===10)E=m.type===i.type?null:m.child;else if(m.tag===18){if(E=m.return,E===null)throw Error(t(341));E.lanes|=o,U=E.alternate,U!==null&&(U.lanes|=o),Ic(E,o,i),E=m.sibling}else E=m.child;if(E!==null)E.return=m;else for(E=m;E!==null;){if(E===i){E=null;break}if(m=E.sibling,m!==null){m.return=E.return,E=m;break}E=E.return}m=E}An(n,i,h.children,o),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,xs(i,o),h=$n(h),c=c(h),i.flags|=1,An(n,i,c,o),i.child;case 14:return c=i.type,h=ri(c,i.pendingProps),h=ri(c.type,h),op(n,i,c,h,o);case 15:return ap(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:ri(c,h),ka(n,i),i.tag=1,Nn(c)?(n=!0,ya(i)):n=!1,xs(i,o),Jf(i,c,h),Kc(i,c,h,o),eu(null,i,c,!0,n,o);case 19:return mp(n,i,o);case 22:return lp(n,i,o)}throw Error(t(156,i.tag))};function zp(n,i){return na(n,i)}function Ev(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(n,i,o,c){return new Ev(n,i,o,c)}function yu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Tv(n){if(typeof n=="function")return yu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ne)return 11;if(n===de)return 14}return 2}function fr(n,i){var o=n.alternate;return o===null?(o=Jn(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function $a(n,i,o,c,h,m){var E=2;if(c=n,typeof n=="function")yu(n)&&(E=1);else if(typeof n=="string")E=5;else e:switch(n){case F:return Br(o.children,h,m,i);case G:E=8,h|=8;break;case P:return n=Jn(12,o,i,h|2),n.elementType=P,n.lanes=m,n;case Q:return n=Jn(13,o,i,h),n.elementType=Q,n.lanes=m,n;case ue:return n=Jn(19,o,i,h),n.elementType=ue,n.lanes=m,n;case ce:return Ka(o,h,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case R:E=10;break e;case z:E=9;break e;case ne:E=11;break e;case de:E=14;break e;case ae:E=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Jn(E,o,i,h),i.elementType=n,i.type=c,i.lanes=m,i}function Br(n,i,o,c){return n=Jn(7,n,c,i),n.lanes=o,n}function Ka(n,i,o,c){return n=Jn(22,n,c,i),n.elementType=ce,n.lanes=o,n.stateNode={isHidden:!1},n}function Su(n,i,o){return n=Jn(6,n,null,i),n.lanes=o,n}function Mu(n,i,o){return i=Jn(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function wv(n,i,o,c,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gn(0),this.expirationTimes=gn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gn(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Eu(n,i,o,c,h,m,E,U,B){return n=new wv(n,i,o,U,B),i===1?(i=1,m===!0&&(i|=8)):i=0,m=Jn(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Fc(m),n}function Av(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:O,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function Bp(n){if(!n)return rr;n=n._reactInternals;e:{if(pi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Nn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Nn(o))return pf(n,o,i)}return i}function Hp(n,i,o,c,h,m,E,U,B){return n=Eu(o,c,!0,n,h,m,E,U,B),n.context=Bp(null),o=n.current,c=Cn(),h=dr(o),m=Di(c,h),m.callback=i??null,ar(o,m,h),n.current.lanes=h,sn(n,h,c),In(n,c),n}function Za(n,i,o,c){var h=i.current,m=Cn(),E=dr(h);return o=Bp(o),i.context===null?i.context=o:i.pendingContext=o,i=Di(m,E),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=ar(h,i,E),n!==null&&(ai(n,h,E,m),Ra(n,h,E)),E}function Ja(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Vp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function Tu(n,i){Vp(n,i),(n=n.alternate)&&Vp(n,i)}function Cv(){return null}var Gp=typeof reportError=="function"?reportError:function(n){console.error(n)};function wu(n){this._internalRoot=n}Qa.prototype.render=wu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Za(n,i,null,null)},Qa.prototype.unmount=wu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Or(function(){Za(null,n,null,null)}),i[Ci]=null}};function Qa(n){this._internalRoot=n}Qa.prototype.unstable_scheduleHydration=function(n){if(n){var i=wh();n={blockedOn:null,target:n,priority:i};for(var o=0;o<Qi.length&&i!==0&&i<Qi[o].priority;o++);Qi.splice(o,0,n),o===0&&Rh(n)}};function Au(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function el(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Wp(){}function Rv(n,i,o,c,h){if(h){if(typeof c=="function"){var m=c;c=function(){var re=Ja(E);m.call(re)}}var E=Hp(i,c,n,0,null,!1,!1,"",Wp);return n._reactRootContainer=E,n[Ci]=E.current,go(n.nodeType===8?n.parentNode:n),Or(),E}for(;h=n.lastChild;)n.removeChild(h);if(typeof c=="function"){var U=c;c=function(){var re=Ja(B);U.call(re)}}var B=Eu(n,0,!1,null,null,!1,!1,"",Wp);return n._reactRootContainer=B,n[Ci]=B.current,go(n.nodeType===8?n.parentNode:n),Or(function(){Za(i,B,o,c)}),B}function tl(n,i,o,c,h){var m=o._reactRootContainer;if(m){var E=m;if(typeof h=="function"){var U=h;h=function(){var B=Ja(E);U.call(B)}}Za(i,E,n,h)}else E=Rv(o,i,n,h,c);return Ja(E)}Eh=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=vt(i.pendingLanes);o!==0&&(on(i,o|1),In(i,Z()),(Et&6)===0&&(Ts=Z()+500,sr()))}break;case 13:Or(function(){var c=Ni(n,1);if(c!==null){var h=Cn();ai(c,n,1,h)}}),Tu(n,1)}},Zl=function(n){if(n.tag===13){var i=Ni(n,134217728);if(i!==null){var o=Cn();ai(i,n,134217728,o)}Tu(n,134217728)}},Th=function(n){if(n.tag===13){var i=dr(n),o=Ni(n,i);if(o!==null){var c=Cn();ai(o,n,i,c)}Tu(n,i)}},wh=function(){return Mt},Ah=function(n,i){var o=Mt;try{return Mt=n,i()}finally{Mt=o}},Ae=function(n,i,o){switch(i){case"input":if(Ye(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var h=va(c);if(!h)throw Error(t(90));mt(c),Ye(c,h)}}}break;case"textarea":ge(n,o);break;case"select":i=o.value,i!=null&&L(n,!!o.multiple,i,!1)}},It=_u,Zt=Or;var bv={usingClientEntryPoint:!1,Events:[xo,ds,va,De,at,_u]},Lo={findFiberByHostInstance:br,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Pv={bundleType:Lo.bundleType,version:Lo.version,rendererPackageName:Lo.rendererPackageName,rendererConfig:Lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ea(n),n===null?null:n.stateNode},findFiberByHostInstance:Lo.findFiberByHostInstance||Cv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nl.isDisabled&&nl.supportsFiber)try{it=nl.inject(Pv),je=nl}catch{}}return Un.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bv,Un.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Au(i))throw Error(t(200));return Av(n,i,null,o)},Un.createRoot=function(n,i){if(!Au(n))throw Error(t(299));var o=!1,c="",h=Gp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Eu(n,1,!1,null,null,o,!1,c,h),n[Ci]=i.current,go(n.nodeType===8?n.parentNode:n),new wu(i)},Un.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ea(i),n=n===null?null:n.stateNode,n},Un.flushSync=function(n){return Or(n)},Un.hydrate=function(n,i,o){if(!el(i))throw Error(t(200));return tl(null,n,i,!0,o)},Un.hydrateRoot=function(n,i,o){if(!Au(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,h=!1,m="",E=Gp;if(o!=null&&(o.unstable_strictMode===!0&&(h=!0),o.identifierPrefix!==void 0&&(m=o.identifierPrefix),o.onRecoverableError!==void 0&&(E=o.onRecoverableError)),i=Hp(i,null,n,1,o??null,h,!1,m,E),n[Ci]=i.current,go(n),c)for(n=0;n<c.length;n++)o=c[n],h=o._getVersion,h=h(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,h]:i.mutableSourceEagerHydrationData.push(o,h);return new Qa(i)},Un.render=function(n,i,o){if(!el(i))throw Error(t(200));return tl(null,n,i,!1,o)},Un.unmountComponentAtNode=function(n){if(!el(n))throw Error(t(40));return n._reactRootContainer?(Or(function(){tl(null,null,n,!1,function(){n._reactRootContainer=null,n[Ci]=null})}),!0):!1},Un.unstable_batchedUpdates=_u,Un.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!el(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return tl(n,i,o,!1,c)},Un.version="18.3.1-next-f1338f8080-20240426",Un}var Jp;function zv(){if(Jp)return bu.exports;Jp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),bu.exports=kv(),bu.exports}var Qp;function Bv(){if(Qp)return il;Qp=1;var s=zv();return il.createRoot=s.createRoot,il.hydrateRoot=s.hydrateRoot,il}var Hv=Bv();const Vv=ug(Hv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),dg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Wv={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jv=lt.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:u,...d},f)=>lt.createElement("svg",{ref:f,...Wv,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:dg("lucide",a),...d},[...u.map(([p,g])=>lt.createElement(p,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=(s,e)=>{const t=lt.forwardRef(({className:r,...a},l)=>lt.createElement(jv,{ref:l,iconNode:e,className:dg(`lucide-${Gv(s)}`,r),...a}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]],hg=kt("Activity",Xv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]],fg=kt("Bot",qv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yv=[["path",{d:"M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",key:"l5xja"}],["path",{d:"M9 13a4.5 4.5 0 0 0 3-4",key:"10igwf"}],["path",{d:"M6.003 5.125A3 3 0 0 0 6.401 6.5",key:"105sqy"}],["path",{d:"M3.477 10.896a4 4 0 0 1 .585-.396",key:"ql3yin"}],["path",{d:"M6 18a4 4 0 0 1-1.967-.516",key:"2e4loj"}],["path",{d:"M12 13h4",key:"1ku699"}],["path",{d:"M12 18h6a2 2 0 0 1 2 2v1",key:"105ag5"}],["path",{d:"M12 8h8",key:"1lhi5i"}],["path",{d:"M16 8V5a2 2 0 0 1 2-2",key:"u6izg6"}],["circle",{cx:"16",cy:"13",r:".5",key:"ry7gng"}],["circle",{cx:"18",cy:"3",r:".5",key:"1aiba7"}],["circle",{cx:"20",cy:"21",r:".5",key:"yhc1fs"}],["circle",{cx:"20",cy:"8",r:".5",key:"1e43v0"}]],pg=kt("BrainCircuit",Yv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $v=[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]],Kv=kt("ChartColumn",$v);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],oh=kt("CircleCheck",Zv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],Qv=kt("Compass",Jv);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e0=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],t0=kt("Copy",e0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n0=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],mg=kt("Database",n0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i0=[["path",{d:"m10 16 1.5 1.5",key:"11lckj"}],["path",{d:"m14 8-1.5-1.5",key:"1ohn8i"}],["path",{d:"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993",key:"80uv8i"}],["path",{d:"m16.5 10.5 1 1",key:"696xn5"}],["path",{d:"m17 6-2.891-2.891",key:"xu6p2f"}],["path",{d:"M2 15c6.667-6 13.333 0 20-6",key:"1pyr53"}],["path",{d:"m20 9 .891.891",key:"3xwk7g"}],["path",{d:"M3.109 14.109 4 15",key:"q76aoh"}],["path",{d:"m6.5 12.5 1 1",key:"cs35ky"}],["path",{d:"m7 18 2.891 2.891",key:"1sisit"}],["path",{d:"M9 22c1.798-1.998 2.518-3.995 2.807-5.993",key:"q3hbxp"}]],Ol=kt("Dna",i0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r0=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],s0=kt("ExternalLink",r0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o0=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],a0=kt("Eye",o0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l0=[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]],c0=kt("FileUp",l0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u0=[["circle",{cx:"18",cy:"18",r:"3",key:"1xkwt0"}],["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M13 6h3a2 2 0 0 1 2 2v7",key:"1yeb86"}],["path",{d:"M11 18H8a2 2 0 0 1-2-2V9",key:"19pyzm"}]],fd=kt("GitCompare",u0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d0=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],gg=kt("Layers",d0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h0=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],em=kt("LoaderCircle",h0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f0=[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]],p0=kt("Play",f0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const m0=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]],g0=kt("RefreshCw",m0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _0=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],v0=kt("RotateCw",_0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x0=[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]],_g=kt("Search",x0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y0=[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]],S0=kt("Send",y0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]],E0=kt("ShieldAlert",M0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const T0=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],w0=kt("ShieldCheck",T0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A0=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],ah=kt("Sparkles",A0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C0=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],pd=kt("Target",C0);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R0=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],b0=kt("TriangleAlert",R0),Wl="";async function P0(){const s=await fetch(`${Wl}/api/samples`);if(!s.ok)throw new Error("Failed to load sample FASTA presets.");return(await s.json()).samples||[]}async function N0({sample_fasta:s,reference_fasta:e,gene_hint:t,min_orf_nt:r=30,live_lookup:a=!0}){const l=await fetch(`${Wl}/api/analyze`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sample_fasta:s,reference_fasta:e!=null&&e.trim()?e:null,gene_hint:t!=null&&t.trim()?t:null,min_orf_nt:r,live_lookup:a})}),u=await l.json();if(!l.ok)throw new Error(u.error||"Sequence analysis failed.");return u}async function D0(s,e){const t=await fetch(`${Wl}/api/assistant`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:s,analysis:e})}),r=await t.json();if(!t.ok)throw new Error(r.error||"Assistant request failed.");return r}async function L0(s,e=""){const t=await fetch(`${Wl}/api/toolkit`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({sequence_fasta:s,custom_motif:e})}),r=await t.json();if(!t.ok)throw new Error(r.error||"Sequence toolkit failed.");return r}const tm=[{key:"A",name:"Adenine (A)",color:"#10b981"},{key:"T",name:"Thymine (T)",color:"#f43f5e"},{key:"G",name:"Guanine (G)",color:"#f59e0b"},{key:"C",name:"Cytosine (C)",color:"#06b6d4"}];function I0({composition:s}){if(!s)return null;const{counts:e,percentages:t,gc_content_pct:r,at_content_pct:a,gc_profile:l,sliding_window_bp:u}=s,d=640,f=170,p=36,g=14,_=14,x=26,y=d-p-g,T=f-_-x,w=(l||[]).map((D,I)=>{const C=l.length>1?p+I/(l.length-1)*y:p+y/2,k=_+T-Math.min(100,Math.max(0,D.gc_pct))/100*T;return{x:C,y:k,...D}}),S=w.map((D,I)=>`${I===0?"M":"L"}${D.x.toFixed(1)},${D.y.toFixed(1)}`).join(" "),v=w.length>1?`${S} L${w[w.length-1].x.toFixed(1)},${_+T} L${w[0].x.toFixed(1)},${_+T} Z`:"";return M.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1.35fr",gap:16},children:[M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsxs("h3",{className:"panel-title",children:[M.jsx(Kv,{size:17,color:"#10b981"}),"Nucleotide Composition"]}),M.jsxs("span",{className:"pill cyan",children:["GC ",r,"% / AT ",a,"%"]})]}),M.jsx("div",{style:{display:"flex",height:12,borderRadius:99,overflow:"hidden",marginBottom:16,border:"1px solid rgba(148,163,184,0.2)"},children:tm.map(D=>M.jsx("div",{title:`${D.name}: ${t[D.key]}%`,style:{width:`${t[D.key]}%`,background:D.color}},D.key))}),M.jsx("div",{style:{display:"flex",flexDirection:"column",gap:11},children:tm.map(D=>M.jsxs("div",{children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.8rem",marginBottom:4},children:[M.jsxs("span",{children:[M.jsx("span",{className:"legend-dot",style:{background:D.color}}),D.name]}),M.jsxs("span",{className:"mono",children:[e[D.key]," bp (",t[D.key],"%)"]})]}),M.jsx("div",{className:"xai-bar-track",children:M.jsx("div",{className:"xai-bar-fill",style:{width:`${t[D.key]}%`,background:D.color}})})]},D.key))}),M.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:16,paddingTop:12,borderTop:"1px solid rgba(148,163,184,0.12)",fontSize:"0.78rem"},children:[M.jsxs("div",{children:[M.jsx("div",{className:"muted",children:"GC Skew (G-C)/(G+C)"}),M.jsx("div",{className:"mono",style:{fontWeight:600,marginTop:2},children:s.gc_skew})]}),M.jsxs("div",{children:[M.jsx("div",{className:"muted",children:"CpG O/E Ratio"}),M.jsxs("div",{className:"mono",style:{fontWeight:600,marginTop:2},children:[s.cpg_oe_ratio," (",s.cpg_dinucleotides," sites)"]})]})]})]}),M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsxs("div",{children:[M.jsxs("h3",{className:"panel-title",children:[M.jsx(hg,{size:17,color:"#06b6d4"}),"Sliding-Window GC% Profile"]}),M.jsxs("div",{className:"muted",children:["Window size: ",u," bp across ",s.length_bp," bp"]})]}),M.jsxs("span",{className:"pill live",children:["Tm ≈ ",s.estimated_tm_c," °C"]})]}),M.jsxs("svg",{viewBox:`0 0 ${d} ${f}`,style:{width:"100%",height:"auto",display:"block"},children:[M.jsx("defs",{children:M.jsxs("linearGradient",{id:"gcArea",x1:"0",y1:"0",x2:"0",y2:"1",children:[M.jsx("stop",{offset:"0%",stopColor:"#06b6d4",stopOpacity:"0.42"}),M.jsx("stop",{offset:"100%",stopColor:"#06b6d4",stopOpacity:"0.02"})]})}),[25,50,75].map(D=>{const I=_+T-D/100*T;return M.jsxs("g",{children:[M.jsx("line",{x1:p,y1:I,x2:d-g,y2:I,stroke:D===50?"rgba(245,158,11,0.35)":"rgba(148,163,184,0.12)",strokeDasharray:D===50?"4 4":"2 3"}),M.jsxs("text",{x:4,y:I+4,fill:"#64748b",fontSize:"10",fontFamily:"JetBrains Mono",children:[D,"%"]})]},D)}),v&&M.jsx("path",{d:v,fill:"url(#gcArea)"}),S&&M.jsx("path",{d:S,fill:"none",stroke:"#22d3ee",strokeWidth:"2.4"}),w.map((D,I)=>M.jsx("circle",{cx:D.x,cy:D.y,r:"3",fill:"#22d3ee",children:M.jsx("title",{children:`bp ${D.start}-${D.end}: ${D.gc_pct}% GC`})},I)),M.jsx("text",{x:p,y:f-6,fill:"#64748b",fontSize:"10",fontFamily:"JetBrains Mono",children:"1 bp"}),M.jsxs("text",{x:d-g,y:f-6,textAnchor:"end",fill:"#64748b",fontSize:"10",fontFamily:"JetBrains Mono",children:[s.length_bp," bp"]})]})]})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lh="172",Gs={ROTATE:0,DOLLY:1,PAN:2},Hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},U0=0,nm=1,F0=2,vg=1,O0=2,Bi=3,wr=0,kn=1,Hi=2,Er=0,Ws=1,im=2,rm=3,sm=4,k0=5,Yr=100,z0=101,B0=102,H0=103,V0=104,G0=200,W0=201,j0=202,X0=203,md=204,gd=205,q0=206,Y0=207,$0=208,K0=209,Z0=210,J0=211,Q0=212,ex=213,tx=214,_d=0,vd=1,xd=2,qs=3,yd=4,Sd=5,Md=6,Ed=7,xg=0,nx=1,ix=2,Tr=0,rx=1,sx=2,ox=3,ax=4,lx=5,cx=6,ux=7,yg=300,Ys=301,$s=302,Td=303,wd=304,jl=306,Ad=1e3,Kr=1001,Cd=1002,fi=1003,dx=1004,rl=1005,Si=1006,Du=1007,Zr=1008,ji=1009,Sg=1010,Mg=1011,jo=1012,ch=1013,Jr=1014,Vi=1015,Xo=1016,uh=1017,dh=1018,Ks=1020,Eg=35902,Tg=1021,wg=1022,hi=1023,Ag=1024,Cg=1025,js=1026,Zs=1027,Rg=1028,hh=1029,bg=1030,fh=1031,ph=1033,Pl=33776,Nl=33777,Dl=33778,Ll=33779,Rd=35840,bd=35841,Pd=35842,Nd=35843,Dd=36196,Ld=37492,Id=37496,Ud=37808,Fd=37809,Od=37810,kd=37811,zd=37812,Bd=37813,Hd=37814,Vd=37815,Gd=37816,Wd=37817,jd=37818,Xd=37819,qd=37820,Yd=37821,Il=36492,$d=36494,Kd=36495,Pg=36283,Zd=36284,Jd=36285,Qd=36286,hx=3200,fx=3201,Ng=0,px=1,Mr="",ei="srgb",Js="srgb-linear",kl="linear",Pt="srgb",As=7680,om=519,mx=512,gx=513,_x=514,Dg=515,vx=516,xx=517,yx=518,Sx=519,am=35044,lm="300 es",Gi=2e3,zl=2001;class ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ul=Math.PI/180,eh=180/Math.PI;function qo(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Sn[s&255]+Sn[s>>8&255]+Sn[s>>16&255]+Sn[s>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[r&255]+Sn[r>>8&255]+Sn[r>>16&255]+Sn[r>>24&255]).toLowerCase()}function gt(s,e,t){return Math.max(e,Math.min(t,s))}function Mx(s,e){return(s%e+e)%e}function Lu(s,e,t){return(1-t)*s+t*e}function Uo(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Fn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ex={DEG2RAD:Ul};class qe{constructor(e=0,t=0){qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ht{constructor(e,t,r,a,l,u,d,f,p){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,p)}set(e,t,r,a,l,u,d,f,p){const g=this.elements;return g[0]=e,g[1]=a,g[2]=d,g[3]=t,g[4]=l,g[5]=f,g[6]=r,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],f=r[6],p=r[1],g=r[4],_=r[7],x=r[2],y=r[5],T=r[8],w=a[0],S=a[3],v=a[6],D=a[1],I=a[4],C=a[7],k=a[2],O=a[5],F=a[8];return l[0]=u*w+d*D+f*k,l[3]=u*S+d*I+f*O,l[6]=u*v+d*C+f*F,l[1]=p*w+g*D+_*k,l[4]=p*S+g*I+_*O,l[7]=p*v+g*C+_*F,l[2]=x*w+y*D+T*k,l[5]=x*S+y*I+T*O,l[8]=x*v+y*C+T*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],g=e[8];return t*u*g-t*d*p-r*l*g+r*d*f+a*l*p-a*u*f}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],g=e[8],_=g*u-d*p,x=d*f-g*l,y=p*l-u*f,T=t*_+r*x+a*y;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/T;return e[0]=_*w,e[1]=(a*p-g*r)*w,e[2]=(d*r-a*u)*w,e[3]=x*w,e[4]=(g*t-a*f)*w,e[5]=(a*l-d*t)*w,e[6]=y*w,e[7]=(r*f-p*t)*w,e[8]=(u*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const f=Math.cos(l),p=Math.sin(l);return this.set(r*f,r*p,-r*(f*u+p*d)+u+e,-a*p,a*f,-a*(-p*u+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Iu.makeScale(e,t)),this}rotate(e){return this.premultiply(Iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Iu=new ht;function Lg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Bl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Tx(){const s=Bl("canvas");return s.style.display="block",s}const cm={};function Bs(s){s in cm||(cm[s]=!0,console.warn(s))}function wx(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Ax(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Cx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const um=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dm=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rx(){const s={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(a,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Pt&&(a.r=Wi(a.r),a.g=Wi(a.g),a.b=Wi(a.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Pt&&(a.r=Xs(a.r),a.g=Xs(a.g),a.b=Xs(a.b))),a},fromWorkingColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},toWorkingColorSpace:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Mr?kl:this.spaces[a].transfer},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,u){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Js]:{primaries:e,whitePoint:r,transfer:kl,toXYZ:um,fromXYZ:dm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:r,transfer:Pt,toXYZ:um,fromXYZ:dm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),s}const Ct=Rx();function Wi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Cs;class bx{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cs===void 0&&(Cs=Bl("canvas")),Cs.width=e.width,Cs.height=e.height;const r=Cs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bl("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=Wi(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Wi(t[r]/255)*255):t[r]=Wi(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Px=0;class Ig{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=qo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(Uu(a[u].image)):l.push(Uu(a[u]))}else l=Uu(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function Uu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?bx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Nx=0;class zn extends ts{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,r=Kr,a=Kr,l=Si,u=Zr,d=hi,f=ji,p=zn.DEFAULT_ANISOTROPY,g=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=qo(),this.name="",this.source=new Ig(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ad:e.x=e.x-Math.floor(e.x);break;case Kr:e.x=e.x<0?0:1;break;case Cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ad:e.y=e.y-Math.floor(e.y);break;case Kr:e.y=e.y<0?0:1;break;case Cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=yg;zn.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,t=0,r=0,a=1){Xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const f=e.elements,p=f[0],g=f[4],_=f[8],x=f[1],y=f[5],T=f[9],w=f[2],S=f[6],v=f[10];if(Math.abs(g-x)<.01&&Math.abs(_-w)<.01&&Math.abs(T-S)<.01){if(Math.abs(g+x)<.1&&Math.abs(_+w)<.1&&Math.abs(T+S)<.1&&Math.abs(p+y+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(p+1)/2,C=(y+1)/2,k=(v+1)/2,O=(g+x)/4,F=(_+w)/4,G=(T+S)/4;return I>C&&I>k?I<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(I),a=O/r,l=F/r):C>k?C<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(C),r=O/a,l=G/a):k<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(k),r=F/l,a=G/l),this.set(r,a,l,t),this}let D=Math.sqrt((S-T)*(S-T)+(_-w)*(_-w)+(x-g)*(x-g));return Math.abs(D)<.001&&(D=1),this.x=(S-T)/D,this.y=(_-w)/D,this.z=(x-g)/D,this.w=Math.acos((p+y+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Dx extends ts{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new zn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Ig(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qr extends Dx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class Ug extends zn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=fi,this.minFilter=fi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lx extends zn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=fi,this.minFilter=fi,this.wrapR=Kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class es{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];const x=l[u+0],y=l[u+1],T=l[u+2],w=l[u+3];if(d===0){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d===1){e[t+0]=x,e[t+1]=y,e[t+2]=T,e[t+3]=w;return}if(_!==w||f!==x||p!==y||g!==T){let S=1-d;const v=f*x+p*y+g*T+_*w,D=v>=0?1:-1,I=1-v*v;if(I>Number.EPSILON){const k=Math.sqrt(I),O=Math.atan2(k,v*D);S=Math.sin(S*O)/k,d=Math.sin(d*O)/k}const C=d*D;if(f=f*S+x*C,p=p*S+y*C,g=g*S+T*C,_=_*S+w*C,S===1-d){const k=1/Math.sqrt(f*f+p*p+g*g+_*_);f*=k,p*=k,g*=k,_*=k}}e[t]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],f=r[a+1],p=r[a+2],g=r[a+3],_=l[u],x=l[u+1],y=l[u+2],T=l[u+3];return e[t]=d*T+g*_+f*y-p*x,e[t+1]=f*T+g*x+p*_-d*y,e[t+2]=p*T+g*y+d*x-f*_,e[t+3]=g*T-d*_-f*x-p*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,f=Math.sin,p=d(r/2),g=d(a/2),_=d(l/2),x=f(r/2),y=f(a/2),T=f(l/2);switch(u){case"XYZ":this._x=x*g*_+p*y*T,this._y=p*y*_-x*g*T,this._z=p*g*T+x*y*_,this._w=p*g*_-x*y*T;break;case"YXZ":this._x=x*g*_+p*y*T,this._y=p*y*_-x*g*T,this._z=p*g*T-x*y*_,this._w=p*g*_+x*y*T;break;case"ZXY":this._x=x*g*_-p*y*T,this._y=p*y*_+x*g*T,this._z=p*g*T+x*y*_,this._w=p*g*_-x*y*T;break;case"ZYX":this._x=x*g*_-p*y*T,this._y=p*y*_+x*g*T,this._z=p*g*T-x*y*_,this._w=p*g*_+x*y*T;break;case"YZX":this._x=x*g*_+p*y*T,this._y=p*y*_+x*g*T,this._z=p*g*T-x*y*_,this._w=p*g*_-x*y*T;break;case"XZY":this._x=x*g*_-p*y*T,this._y=p*y*_-x*g*T,this._z=p*g*T+x*y*_,this._w=p*g*_+x*y*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],f=t[9],p=t[2],g=t[6],_=t[10],x=r+d+_;if(x>0){const y=.5/Math.sqrt(x+1);this._w=.25/y,this._x=(g-f)*y,this._y=(l-p)*y,this._z=(u-a)*y}else if(r>d&&r>_){const y=2*Math.sqrt(1+r-d-_);this._w=(g-f)/y,this._x=.25*y,this._y=(a+u)/y,this._z=(l+p)/y}else if(d>_){const y=2*Math.sqrt(1+d-r-_);this._w=(l-p)/y,this._x=(a+u)/y,this._y=.25*y,this._z=(f+g)/y}else{const y=2*Math.sqrt(1+_-r-d);this._w=(u-a)/y,this._x=(l+p)/y,this._y=(f+g)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,f=t._y,p=t._z,g=t._w;return this._x=r*g+u*d+a*p-l*f,this._y=a*g+u*f+l*d-r*p,this._z=l*g+u*p+r*f-a*d,this._w=u*g-r*d-a*f-l*p,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const y=1-t;return this._w=y*u+t*this._w,this._x=y*r+t*this._x,this._y=y*a+t*this._y,this._z=y*l+t*this._z,this.normalize(),this}const p=Math.sqrt(f),g=Math.atan2(p,d),_=Math.sin((1-t)*g)/p,x=Math.sin(t*g)/p;return this._w=u*_+this._w*x,this._x=r*_+this._x*x,this._y=a*_+this._y*x,this._z=l*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,t=0,r=0){X.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,f=e.w,p=2*(u*a-d*r),g=2*(d*t-l*a),_=2*(l*r-u*t);return this.x=t+f*p+u*_-d*g,this.y=r+f*g+d*p-l*_,this.z=a+f*_+l*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(gt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,f=t.z;return this.x=a*f-l*d,this.y=l*u-r*f,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Fu.copy(this).projectOnVector(e),this.sub(Fu)}reflect(e){return this.sub(Fu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(gt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Fu=new X,hm=new es;class Yo{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,li):li.fromBufferAttribute(l,u),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),sl.copy(r.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fo),ol.subVectors(this.max,Fo),Rs.subVectors(e.a,Fo),bs.subVectors(e.b,Fo),Ps.subVectors(e.c,Fo),mr.subVectors(bs,Rs),gr.subVectors(Ps,bs),Hr.subVectors(Rs,Ps);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Hr.z,Hr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Hr.z,0,-Hr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Hr.y,Hr.x,0];return!Ou(t,Rs,bs,Ps,ol)||(t=[1,0,0,0,1,0,0,0,1],!Ou(t,Rs,bs,Ps,ol))?!1:(al.crossVectors(mr,gr),t=[al.x,al.y,al.z],Ou(t,Rs,bs,Ps,ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ui=[new X,new X,new X,new X,new X,new X,new X,new X],li=new X,sl=new Yo,Rs=new X,bs=new X,Ps=new X,mr=new X,gr=new X,Hr=new X,Fo=new X,ol=new X,al=new X,Vr=new X;function Ou(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){Vr.fromArray(s,l);const d=a.x*Math.abs(Vr.x)+a.y*Math.abs(Vr.y)+a.z*Math.abs(Vr.z),f=e.dot(Vr),p=t.dot(Vr),g=r.dot(Vr);if(Math.max(-Math.max(f,p,g),Math.min(f,p,g))>d)return!1}return!0}const Ix=new Yo,Oo=new X,ku=new X;class Xl{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Ix.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oo.subVectors(e,this.center);const t=Oo.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Oo,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ku.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oo.copy(e.center).add(ku)),this.expandByPoint(Oo.copy(e.center).sub(ku))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fi=new X,zu=new X,ll=new X,_r=new X,Bu=new X,cl=new X,Hu=new X;class ql{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){zu.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),_r.copy(this.origin).sub(zu);const l=e.distanceTo(t)*.5,u=-this.direction.dot(ll),d=_r.dot(this.direction),f=-_r.dot(ll),p=_r.lengthSq(),g=Math.abs(1-u*u);let _,x,y,T;if(g>0)if(_=u*f-d,x=u*d-f,T=l*g,_>=0)if(x>=-T)if(x<=T){const w=1/g;_*=w,x*=w,y=_*(_+u*x+2*d)+x*(u*_+x+2*f)+p}else x=l,_=Math.max(0,-(u*x+d)),y=-_*_+x*(x+2*f)+p;else x=-l,_=Math.max(0,-(u*x+d)),y=-_*_+x*(x+2*f)+p;else x<=-T?(_=Math.max(0,-(-u*l+d)),x=_>0?-l:Math.min(Math.max(-l,-f),l),y=-_*_+x*(x+2*f)+p):x<=T?(_=0,x=Math.min(Math.max(-l,-f),l),y=x*(x+2*f)+p):(_=Math.max(0,-(u*l+d)),x=_>0?l:Math.min(Math.max(-l,-f),l),y=-_*_+x*(x+2*f)+p);else x=u>0?-l:l,_=Math.max(0,-(u*x+d)),y=-_*_+x*(x+2*f)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,_),a&&a.copy(zu).addScaledVector(ll,x),y}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);const r=Fi.dot(this.direction),a=Fi.dot(Fi)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,f=r+u;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,f;const p=1/this.direction.x,g=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(r=(e.min.x-x.x)*p,a=(e.max.x-x.x)*p):(r=(e.max.x-x.x)*p,a=(e.min.x-x.x)*p),g>=0?(l=(e.min.y-x.y)*g,u=(e.max.y-x.y)*g):(l=(e.max.y-x.y)*g,u=(e.min.y-x.y)*g),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),_>=0?(d=(e.min.z-x.z)*_,f=(e.max.z-x.z)*_):(d=(e.max.z-x.z)*_,f=(e.min.z-x.z)*_),r>f||d>a)||((d>r||r!==r)&&(r=d),(f<a||a!==a)&&(a=f),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,r,a,l){Bu.subVectors(t,e),cl.subVectors(r,e),Hu.crossVectors(Bu,cl);let u=this.direction.dot(Hu),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;_r.subVectors(this.origin,e);const f=d*this.direction.dot(cl.crossVectors(_r,cl));if(f<0)return null;const p=d*this.direction.dot(Bu.cross(_r));if(p<0||f+p>u)return null;const g=-d*_r.dot(Hu);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ot{constructor(e,t,r,a,l,u,d,f,p,g,_,x,y,T,w,S){Ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,f,p,g,_,x,y,T,w,S)}set(e,t,r,a,l,u,d,f,p,g,_,x,y,T,w,S){const v=this.elements;return v[0]=e,v[4]=t,v[8]=r,v[12]=a,v[1]=l,v[5]=u,v[9]=d,v[13]=f,v[2]=p,v[6]=g,v[10]=_,v[14]=x,v[3]=y,v[7]=T,v[11]=w,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ot().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/Ns.setFromMatrixColumn(e,0).length(),l=1/Ns.setFromMatrixColumn(e,1).length(),u=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),f=Math.cos(a),p=Math.sin(a),g=Math.cos(l),_=Math.sin(l);if(e.order==="XYZ"){const x=u*g,y=u*_,T=d*g,w=d*_;t[0]=f*g,t[4]=-f*_,t[8]=p,t[1]=y+T*p,t[5]=x-w*p,t[9]=-d*f,t[2]=w-x*p,t[6]=T+y*p,t[10]=u*f}else if(e.order==="YXZ"){const x=f*g,y=f*_,T=p*g,w=p*_;t[0]=x+w*d,t[4]=T*d-y,t[8]=u*p,t[1]=u*_,t[5]=u*g,t[9]=-d,t[2]=y*d-T,t[6]=w+x*d,t[10]=u*f}else if(e.order==="ZXY"){const x=f*g,y=f*_,T=p*g,w=p*_;t[0]=x-w*d,t[4]=-u*_,t[8]=T+y*d,t[1]=y+T*d,t[5]=u*g,t[9]=w-x*d,t[2]=-u*p,t[6]=d,t[10]=u*f}else if(e.order==="ZYX"){const x=u*g,y=u*_,T=d*g,w=d*_;t[0]=f*g,t[4]=T*p-y,t[8]=x*p+w,t[1]=f*_,t[5]=w*p+x,t[9]=y*p-T,t[2]=-p,t[6]=d*f,t[10]=u*f}else if(e.order==="YZX"){const x=u*f,y=u*p,T=d*f,w=d*p;t[0]=f*g,t[4]=w-x*_,t[8]=T*_+y,t[1]=_,t[5]=u*g,t[9]=-d*g,t[2]=-p*g,t[6]=y*_+T,t[10]=x-w*_}else if(e.order==="XZY"){const x=u*f,y=u*p,T=d*f,w=d*p;t[0]=f*g,t[4]=-_,t[8]=p*g,t[1]=x*_+w,t[5]=u*g,t[9]=y*_-T,t[2]=T*_-y,t[6]=d*g,t[10]=w*_+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ux,e,Fx)}lookAt(e,t,r){const a=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),vr.crossVectors(r,Wn),vr.lengthSq()===0&&(Math.abs(r.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),vr.crossVectors(r,Wn)),vr.normalize(),ul.crossVectors(Wn,vr),a[0]=vr.x,a[4]=ul.x,a[8]=Wn.x,a[1]=vr.y,a[5]=ul.y,a[9]=Wn.y,a[2]=vr.z,a[6]=ul.z,a[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],f=r[8],p=r[12],g=r[1],_=r[5],x=r[9],y=r[13],T=r[2],w=r[6],S=r[10],v=r[14],D=r[3],I=r[7],C=r[11],k=r[15],O=a[0],F=a[4],G=a[8],P=a[12],R=a[1],z=a[5],ne=a[9],Q=a[13],ue=a[2],de=a[6],ae=a[10],ce=a[14],H=a[3],oe=a[7],se=a[11],N=a[15];return l[0]=u*O+d*R+f*ue+p*H,l[4]=u*F+d*z+f*de+p*oe,l[8]=u*G+d*ne+f*ae+p*se,l[12]=u*P+d*Q+f*ce+p*N,l[1]=g*O+_*R+x*ue+y*H,l[5]=g*F+_*z+x*de+y*oe,l[9]=g*G+_*ne+x*ae+y*se,l[13]=g*P+_*Q+x*ce+y*N,l[2]=T*O+w*R+S*ue+v*H,l[6]=T*F+w*z+S*de+v*oe,l[10]=T*G+w*ne+S*ae+v*se,l[14]=T*P+w*Q+S*ce+v*N,l[3]=D*O+I*R+C*ue+k*H,l[7]=D*F+I*z+C*de+k*oe,l[11]=D*G+I*ne+C*ae+k*se,l[15]=D*P+I*Q+C*ce+k*N,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],f=e[9],p=e[13],g=e[2],_=e[6],x=e[10],y=e[14],T=e[3],w=e[7],S=e[11],v=e[15];return T*(+l*f*_-a*p*_-l*d*x+r*p*x+a*d*y-r*f*y)+w*(+t*f*y-t*p*x+l*u*x-a*u*y+a*p*g-l*f*g)+S*(+t*p*_-t*d*y-l*u*_+r*u*y+l*d*g-r*p*g)+v*(-a*d*g-t*f*_+t*d*x+a*u*_-r*u*x+r*f*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],f=e[6],p=e[7],g=e[8],_=e[9],x=e[10],y=e[11],T=e[12],w=e[13],S=e[14],v=e[15],D=_*S*p-w*x*p+w*f*y-d*S*y-_*f*v+d*x*v,I=T*x*p-g*S*p-T*f*y+u*S*y+g*f*v-u*x*v,C=g*w*p-T*_*p+T*d*y-u*w*y-g*d*v+u*_*v,k=T*_*f-g*w*f-T*d*x+u*w*x+g*d*S-u*_*S,O=t*D+r*I+a*C+l*k;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/O;return e[0]=D*F,e[1]=(w*x*l-_*S*l-w*a*y+r*S*y+_*a*v-r*x*v)*F,e[2]=(d*S*l-w*f*l+w*a*p-r*S*p-d*a*v+r*f*v)*F,e[3]=(_*f*l-d*x*l-_*a*p+r*x*p+d*a*y-r*f*y)*F,e[4]=I*F,e[5]=(g*S*l-T*x*l+T*a*y-t*S*y-g*a*v+t*x*v)*F,e[6]=(T*f*l-u*S*l-T*a*p+t*S*p+u*a*v-t*f*v)*F,e[7]=(u*x*l-g*f*l+g*a*p-t*x*p-u*a*y+t*f*y)*F,e[8]=C*F,e[9]=(T*_*l-g*w*l-T*r*y+t*w*y+g*r*v-t*_*v)*F,e[10]=(u*w*l-T*d*l+T*r*p-t*w*p-u*r*v+t*d*v)*F,e[11]=(g*d*l-u*_*l-g*r*p+t*_*p+u*r*y-t*d*y)*F,e[12]=k*F,e[13]=(g*w*a-T*_*a+T*r*x-t*w*x-g*r*S+t*_*S)*F,e[14]=(T*d*a-u*w*a-T*r*f+t*w*f+u*r*S-t*d*S)*F,e[15]=(u*_*a-g*d*a+g*r*f-t*_*f-u*r*x+t*d*x)*F,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,f=e.z,p=l*u,g=l*d;return this.set(p*u+r,p*d-a*f,p*f+a*d,0,p*d+a*f,g*d+r,g*f-a*u,0,p*f-a*d,g*f+a*u,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,f=t._w,p=l+l,g=u+u,_=d+d,x=l*p,y=l*g,T=l*_,w=u*g,S=u*_,v=d*_,D=f*p,I=f*g,C=f*_,k=r.x,O=r.y,F=r.z;return a[0]=(1-(w+v))*k,a[1]=(y+C)*k,a[2]=(T-I)*k,a[3]=0,a[4]=(y-C)*O,a[5]=(1-(x+v))*O,a[6]=(S+D)*O,a[7]=0,a[8]=(T+I)*F,a[9]=(S-D)*F,a[10]=(1-(x+w))*F,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=Ns.set(a[0],a[1],a[2]).length();const u=Ns.set(a[4],a[5],a[6]).length(),d=Ns.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],ci.copy(this);const p=1/l,g=1/u,_=1/d;return ci.elements[0]*=p,ci.elements[1]*=p,ci.elements[2]*=p,ci.elements[4]*=g,ci.elements[5]*=g,ci.elements[6]*=g,ci.elements[8]*=_,ci.elements[9]*=_,ci.elements[10]*=_,t.setFromRotationMatrix(ci),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=Gi){const f=this.elements,p=2*l/(t-e),g=2*l/(r-a),_=(t+e)/(t-e),x=(r+a)/(r-a);let y,T;if(d===Gi)y=-(u+l)/(u-l),T=-2*u*l/(u-l);else if(d===zl)y=-u/(u-l),T=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=p,f[4]=0,f[8]=_,f[12]=0,f[1]=0,f[5]=g,f[9]=x,f[13]=0,f[2]=0,f[6]=0,f[10]=y,f[14]=T,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=Gi){const f=this.elements,p=1/(t-e),g=1/(r-a),_=1/(u-l),x=(t+e)*p,y=(r+a)*g;let T,w;if(d===Gi)T=(u+l)*_,w=-2*_;else if(d===zl)T=l*_,w=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*p,f[4]=0,f[8]=0,f[12]=-x,f[1]=0,f[5]=2*g,f[9]=0,f[13]=-y,f[2]=0,f[6]=0,f[10]=w,f[14]=-T,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ns=new X,ci=new Ot,Ux=new X(0,0,0),Fx=new X(1,1,1),vr=new X,ul=new X,Wn=new X,fm=new Ot,pm=new es;class Ei{constructor(e=0,t=0,r=0,a=Ei.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],f=a[1],p=a[5],g=a[9],_=a[2],x=a[6],y=a[10];switch(t){case"XYZ":this._y=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,y),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,y),this._z=Math.atan2(f,p)):(this._y=Math.atan2(-_,l),this._z=0);break;case"ZXY":this._x=Math.asin(gt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-gt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,y),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-_,l)):(this._x=0,this._y=Math.atan2(d,y));break;case"XZY":this._z=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,y),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return fm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pm.setFromEuler(this),this.setFromQuaternion(pm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ei.DEFAULT_ORDER="XYZ";class mh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ox=0;const mm=new X,Ds=new es,Oi=new Ot,dl=new X,ko=new X,kx=new X,zx=new es,gm=new X(1,0,0),_m=new X(0,1,0),vm=new X(0,0,1),xm={type:"added"},Bx={type:"removed"},Ls={type:"childadded",child:null},Vu={type:"childremoved",child:null};class pn extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=pn.DEFAULT_UP.clone();const e=new X,t=new Ei,r=new es,a=new X(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ot},normalMatrix:{value:new ht}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(gm,e)}rotateY(e){return this.rotateOnAxis(_m,e)}rotateZ(e){return this.rotateOnAxis(vm,e)}translateOnAxis(e,t){return mm.copy(e).applyQuaternion(this.quaternion),this.position.add(mm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gm,e)}translateY(e){return this.translateOnAxis(_m,e)}translateZ(e){return this.translateOnAxis(vm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?dl.copy(e):dl.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(ko,dl,this.up):Oi.lookAt(dl,ko,this.up),this.quaternion.setFromRotationMatrix(Oi),a&&(Oi.extractRotation(a.matrixWorld),Ds.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bx),Vu.child=e,this.dispatchEvent(Vu),Vu.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xm),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,kx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,zx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let p=0,g=f.length;p<g;p++){const _=f[p];l(e.shapes,_)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,p=this.material.length;f<p;f++)d.push(l(e.materials,this.material[f]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];a.animations.push(l(e.animations,f))}}if(t){const d=u(e.geometries),f=u(e.materials),p=u(e.textures),g=u(e.images),_=u(e.shapes),x=u(e.skeletons),y=u(e.animations),T=u(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),_.length>0&&(r.shapes=_),x.length>0&&(r.skeletons=x),y.length>0&&(r.animations=y),T.length>0&&(r.nodes=T)}return r.object=a,r;function u(d){const f=[];for(const p in d){const g=d[p];delete g.metadata,f.push(g)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}pn.DEFAULT_UP=new X(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ui=new X,ki=new X,Gu=new X,zi=new X,Is=new X,Us=new X,ym=new X,Wu=new X,ju=new X,Xu=new X,qu=new Xt,Yu=new Xt,$u=new Xt;class di{constructor(e=new X,t=new X,r=new X){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),ui.subVectors(e,t),a.cross(ui);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){ui.subVectors(a,t),ki.subVectors(r,t),Gu.subVectors(e,t);const u=ui.dot(ui),d=ui.dot(ki),f=ui.dot(Gu),p=ki.dot(ki),g=ki.dot(Gu),_=u*p-d*d;if(_===0)return l.set(0,0,0),null;const x=1/_,y=(p*f-d*g)*x,T=(u*g-d*f)*x;return l.set(1-y-T,T,y)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(e,t,r,a,l,u,d,f){return this.getBarycoord(e,t,r,a,zi)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,zi.x),f.addScaledVector(u,zi.y),f.addScaledVector(d,zi.z),f)}static getInterpolatedAttribute(e,t,r,a,l,u){return qu.setScalar(0),Yu.setScalar(0),$u.setScalar(0),qu.fromBufferAttribute(e,t),Yu.fromBufferAttribute(e,r),$u.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(qu,l.x),u.addScaledVector(Yu,l.y),u.addScaledVector($u,l.z),u}static isFrontFacing(e,t,r,a){return ui.subVectors(r,t),ki.subVectors(e,t),ui.cross(ki).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),ui.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return di.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return di.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;Is.subVectors(a,r),Us.subVectors(l,r),Wu.subVectors(e,r);const f=Is.dot(Wu),p=Us.dot(Wu);if(f<=0&&p<=0)return t.copy(r);ju.subVectors(e,a);const g=Is.dot(ju),_=Us.dot(ju);if(g>=0&&_<=g)return t.copy(a);const x=f*_-g*p;if(x<=0&&f>=0&&g<=0)return u=f/(f-g),t.copy(r).addScaledVector(Is,u);Xu.subVectors(e,l);const y=Is.dot(Xu),T=Us.dot(Xu);if(T>=0&&y<=T)return t.copy(l);const w=y*p-f*T;if(w<=0&&p>=0&&T<=0)return d=p/(p-T),t.copy(r).addScaledVector(Us,d);const S=g*T-y*_;if(S<=0&&_-g>=0&&y-T>=0)return ym.subVectors(l,a),d=(_-g)/(_-g+(y-T)),t.copy(a).addScaledVector(ym,d);const v=1/(S+w+x);return u=w*v,d=x*v,t.copy(r).addScaledVector(Is,u).addScaledVector(Us,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},hl={h:0,s:0,l:0};function Ku(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Tt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ct.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Ct.workingColorSpace){if(e=Mx(e,1),t=gt(t,0,1),r=gt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=Ku(u,l,e+1/3),this.g=Ku(u,l,e),this.b=Ku(u,l,e-1/3)}return Ct.toWorkingColorSpace(this,a),this}setStyle(e,t=ei){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){const r=Fg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return Ct.fromWorkingColorSpace(Mn.copy(this),e),Math.round(gt(Mn.r*255,0,255))*65536+Math.round(gt(Mn.g*255,0,255))*256+Math.round(gt(Mn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(Mn.copy(this),t);const r=Mn.r,a=Mn.g,l=Mn.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let f,p;const g=(d+u)/2;if(d===u)f=0,p=0;else{const _=u-d;switch(p=g<=.5?_/(u+d):_/(2-u-d),u){case r:f=(a-l)/_+(a<l?6:0);break;case a:f=(l-r)/_+2;break;case l:f=(r-a)/_+4;break}f/=6}return e.h=f,e.s=p,e.l=g,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=ei){Ct.fromWorkingColorSpace(Mn.copy(this),e);const t=Mn.r,r=Mn.g,a=Mn.b;return e!==ei?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+t,xr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(xr),e.getHSL(hl);const r=Lu(xr.h,hl.h,t),a=Lu(xr.s,hl.s,t),l=Lu(xr.l,hl.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new Tt;Tt.NAMES=Fg;let Hx=0;class eo extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=qo(),this.name="",this.type="Material",this.blending=Ws,this.side=wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=md,this.blendDst=gd,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=om,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(r.blending=this.blending),this.side!==wr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==md&&(r.blendSrc=this.blendSrc),this.blendDst!==gd&&(r.blendDst=this.blendDst),this.blendEquation!==Yr&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==om&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(r.stencilFail=this.stencilFail),this.stencilZFail!==As&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const f=l[d];delete f.metadata,u.push(f)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Hl extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.combine=xg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const $t=new X,fl=new qe;class Mi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=am,this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Uo(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Fn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Uo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Uo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Uo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Uo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Fn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array),a=Fn(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Fn(t,this.array),r=Fn(r,this.array),a=Fn(a,this.array),l=Fn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==am&&(e.usage=this.usage),e}}class Og extends Mi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class kg extends Mi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Kt extends Mi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let Vx=0;const Qn=new Ot,Zu=new pn,Fs=new X,jn=new Yo,zo=new Yo,un=new X;class Xn extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=qo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lg(e)?kg:Og)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new ht().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,r){return Qn.makeTranslation(e,t,r),this.applyMatrix4(Qn),this}scale(e,t,r){return Qn.makeScale(e,t,r),this.applyMatrix4(Qn),this}lookAt(e){return Zu.lookAt(e),Zu.updateMatrix(),this.applyMatrix4(Zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Kt(r,3))}else{const r=Math.min(e.length,t.count);for(let a=0;a<r;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];jn.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const r=this.boundingSphere.center;if(jn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];zo.setFromBufferAttribute(d),this.morphTargetsRelative?(un.addVectors(jn.min,zo.min),jn.expandByPoint(un),un.addVectors(jn.max,zo.max),jn.expandByPoint(un)):(jn.expandByPoint(zo.min),jn.expandByPoint(zo.max))}jn.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)un.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(un));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],f=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)un.fromBufferAttribute(d,p),f&&(Fs.fromBufferAttribute(e,p),un.add(Fs)),a=Math.max(a,r.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],f=[];for(let G=0;G<r.count;G++)d[G]=new X,f[G]=new X;const p=new X,g=new X,_=new X,x=new qe,y=new qe,T=new qe,w=new X,S=new X;function v(G,P,R){p.fromBufferAttribute(r,G),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),x.fromBufferAttribute(l,G),y.fromBufferAttribute(l,P),T.fromBufferAttribute(l,R),g.sub(p),_.sub(p),y.sub(x),T.sub(x);const z=1/(y.x*T.y-T.x*y.y);isFinite(z)&&(w.copy(g).multiplyScalar(T.y).addScaledVector(_,-y.y).multiplyScalar(z),S.copy(_).multiplyScalar(y.x).addScaledVector(g,-T.x).multiplyScalar(z),d[G].add(w),d[P].add(w),d[R].add(w),f[G].add(S),f[P].add(S),f[R].add(S))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let G=0,P=D.length;G<P;++G){const R=D[G],z=R.start,ne=R.count;for(let Q=z,ue=z+ne;Q<ue;Q+=3)v(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}const I=new X,C=new X,k=new X,O=new X;function F(G){k.fromBufferAttribute(a,G),O.copy(k);const P=d[G];I.copy(P),I.sub(k.multiplyScalar(k.dot(P))).normalize(),C.crossVectors(O,P);const z=C.dot(f[G])<0?-1:1;u.setXYZW(G,I.x,I.y,I.z,z)}for(let G=0,P=D.length;G<P;++G){const R=D[G],z=R.start,ne=R.count;for(let Q=z,ue=z+ne;Q<ue;Q+=3)F(e.getX(Q+0)),F(e.getX(Q+1)),F(e.getX(Q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let x=0,y=r.count;x<y;x++)r.setXYZ(x,0,0,0);const a=new X,l=new X,u=new X,d=new X,f=new X,p=new X,g=new X,_=new X;if(e)for(let x=0,y=e.count;x<y;x+=3){const T=e.getX(x+0),w=e.getX(x+1),S=e.getX(x+2);a.fromBufferAttribute(t,T),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,S),g.subVectors(u,l),_.subVectors(a,l),g.cross(_),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),d.add(g),f.add(g),p.add(g),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(S,p.x,p.y,p.z)}else for(let x=0,y=t.count;x<y;x+=3)a.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),g.subVectors(u,l),_.subVectors(a,l),g.cross(_),r.setXYZ(x+0,g.x,g.y,g.z),r.setXYZ(x+1,g.x,g.y,g.z),r.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(d,f){const p=d.array,g=d.itemSize,_=d.normalized,x=new p.constructor(f.length*g);let y=0,T=0;for(let w=0,S=f.length;w<S;w++){d.isInterleavedBufferAttribute?y=f[w]*d.data.stride+d.offset:y=f[w]*g;for(let v=0;v<g;v++)x[T++]=p[y++]}return new Mi(x,g,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Xn,r=this.index.array,a=this.attributes;for(const d in a){const f=a[d],p=e(f,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const f=[],p=l[d];for(let g=0,_=p.length;g<_;g++){const x=p[g],y=e(x,r);f.push(y)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,f=u.length;d<f;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const p in f)f[p]!==void 0&&(e[p]=f[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const p=r[f];e.data.attributes[f]=p.toJSON(e.data)}const a={};let l=!1;for(const f in this.morphAttributes){const p=this.morphAttributes[f],g=[];for(let _=0,x=p.length;_<x;_++){const y=p[_];g.push(y.toJSON(e.data))}g.length>0&&(a[f]=g,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const p in a){const g=a[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],_=l[p];for(let x=0,y=_.length;x<y;x++)g.push(_[x].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const _=u[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sm=new Ot,Gr=new ql,pl=new Xl,Mm=new X,ml=new X,gl=new X,_l=new X,Ju=new X,vl=new X,Em=new X,xl=new X;class En extends pn{constructor(e=new Xn,t=new Hl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){vl.set(0,0,0);for(let f=0,p=l.length;f<p;f++){const g=d[f],_=l[f];g!==0&&(Ju.fromBufferAttribute(_,e),u?vl.addScaledVector(Ju,g):vl.addScaledVector(Ju.sub(t),g))}t.add(vl)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),pl.copy(r.boundingSphere),pl.applyMatrix4(l),Gr.copy(e.ray).recast(e.near),!(pl.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(pl,Mm)===null||Gr.origin.distanceToSquared(Mm)>(e.far-e.near)**2))&&(Sm.copy(l).invert(),Gr.copy(e.ray).applyMatrix4(Sm),!(r.boundingBox!==null&&Gr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,f=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,_=l.attributes.normal,x=l.groups,y=l.drawRange;if(d!==null)if(Array.isArray(u))for(let T=0,w=x.length;T<w;T++){const S=x[T],v=u[S.materialIndex],D=Math.max(S.start,y.start),I=Math.min(d.count,Math.min(S.start+S.count,y.start+y.count));for(let C=D,k=I;C<k;C+=3){const O=d.getX(C),F=d.getX(C+1),G=d.getX(C+2);a=yl(this,v,e,r,p,g,_,O,F,G),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const T=Math.max(0,y.start),w=Math.min(d.count,y.start+y.count);for(let S=T,v=w;S<v;S+=3){const D=d.getX(S),I=d.getX(S+1),C=d.getX(S+2);a=yl(this,u,e,r,p,g,_,D,I,C),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(u))for(let T=0,w=x.length;T<w;T++){const S=x[T],v=u[S.materialIndex],D=Math.max(S.start,y.start),I=Math.min(f.count,Math.min(S.start+S.count,y.start+y.count));for(let C=D,k=I;C<k;C+=3){const O=C,F=C+1,G=C+2;a=yl(this,v,e,r,p,g,_,O,F,G),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=S.materialIndex,t.push(a))}}else{const T=Math.max(0,y.start),w=Math.min(f.count,y.start+y.count);for(let S=T,v=w;S<v;S+=3){const D=S,I=S+1,C=S+2;a=yl(this,u,e,r,p,g,_,D,I,C),a&&(a.faceIndex=Math.floor(S/3),t.push(a))}}}}function Gx(s,e,t,r,a,l,u,d){let f;if(e.side===kn?f=r.intersectTriangle(u,l,a,!0,d):f=r.intersectTriangle(a,l,u,e.side===wr,d),f===null)return null;xl.copy(d),xl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(xl);return p<t.near||p>t.far?null:{distance:p,point:xl.clone(),object:s}}function yl(s,e,t,r,a,l,u,d,f,p){s.getVertexPosition(d,ml),s.getVertexPosition(f,gl),s.getVertexPosition(p,_l);const g=Gx(s,e,t,r,ml,gl,_l,Em);if(g){const _=new X;di.getBarycoord(Em,ml,gl,_l,_),a&&(g.uv=di.getInterpolatedAttribute(a,d,f,p,_,new qe)),l&&(g.uv1=di.getInterpolatedAttribute(l,d,f,p,_,new qe)),u&&(g.normal=di.getInterpolatedAttribute(u,d,f,p,_,new X),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:f,c:p,normal:new X,materialIndex:0};di.getNormal(ml,gl,_l,x.normal),g.face=x,g.barycoord=_}return g}class $o extends Xn{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const f=[],p=[],g=[],_=[];let x=0,y=0;T("z","y","x",-1,-1,r,t,e,u,l,0),T("z","y","x",1,-1,r,t,-e,u,l,1),T("x","z","y",1,1,e,r,t,a,u,2),T("x","z","y",1,-1,e,r,-t,a,u,3),T("x","y","z",1,-1,e,t,r,a,l,4),T("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(f),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(g,3)),this.setAttribute("uv",new Kt(_,2));function T(w,S,v,D,I,C,k,O,F,G,P){const R=C/F,z=k/G,ne=C/2,Q=k/2,ue=O/2,de=F+1,ae=G+1;let ce=0,H=0;const oe=new X;for(let se=0;se<ae;se++){const N=se*z-Q;for(let $=0;$<de;$++){const Ce=$*R-ne;oe[w]=Ce*D,oe[S]=N*I,oe[v]=ue,p.push(oe.x,oe.y,oe.z),oe[w]=0,oe[S]=0,oe[v]=O>0?1:-1,g.push(oe.x,oe.y,oe.z),_.push($/F),_.push(1-se/G),ce+=1}}for(let se=0;se<G;se++)for(let N=0;N<F;N++){const $=x+N+de*se,Ce=x+N+de*(se+1),J=x+(N+1)+de*(se+1),he=x+(N+1)+de*se;f.push($,Ce,he),f.push(Ce,J,he),H+=6}d.addGroup(y,H,P),y+=H,x+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qs(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Rn(s){const e={};for(let t=0;t<s.length;t++){const r=Qs(s[t]);for(const a in r)e[a]=r[a]}return e}function Wx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function zg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const jx={clone:Qs,merge:Rn};var Xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ar extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=Wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Bg extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yr=new X,Tm=new qe,wm=new qe;class ti extends Bg{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=eh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ul*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eh*2*Math.atan(Math.tan(Ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,Tm,wm),t.subVectors(wm,Tm)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ul*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const f=u.fullWidth,p=u.fullHeight;l+=u.offsetX*a/f,t-=u.offsetY*r/p,a*=u.width/f,r*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Os=-90,ks=1;class Yx extends pn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new ti(Os,ks,e,t);a.layers=this.layers,this.add(a);const l=new ti(Os,ks,e,t);l.layers=this.layers,this.add(l);const u=new ti(Os,ks,e,t);u.layers=this.layers,this.add(u);const d=new ti(Os,ks,e,t);d.layers=this.layers,this.add(d);const f=new ti(Os,ks,e,t);f.layers=this.layers,this.add(f);const p=new ti(Os,ks,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,f]=t;for(const p of t)this.remove(p);if(e===Gi)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===zl)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,f,p,g]=this.children,_=e.getRenderTarget(),x=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,f),e.setRenderTarget(r,4,a),e.render(t,p),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,g),e.setRenderTarget(_,x,y),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class Hg extends zn{constructor(e,t,r,a,l,u,d,f,p,g){e=e!==void 0?e:[],t=t!==void 0?t:Ys,super(e,t,r,a,l,u,d,f,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class $x extends Qr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new Hg(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new $o(5,5,5),l=new Ar({name:"CubemapFromEquirect",uniforms:Qs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:kn,blending:Er});l.uniforms.tEquirect.value=t;const u=new En(a,l),d=t.minFilter;return t.minFilter===Zr&&(t.minFilter=Si),new Yx(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}class gh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(e),this.density=t}clone(){return new gh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kx extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ei,this.environmentIntensity=1,this.environmentRotation=new Ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Qu=new X,Zx=new X,Jx=new ht;class Sr{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=Qu.subVectors(r,t).cross(Zx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Qu),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Jx.getNormalMatrix(e),a=this.coplanarPoint(Qu).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wr=new Xl,Sl=new X;class _h{constructor(e=new Sr,t=new Sr,r=new Sr,a=new Sr,l=new Sr,u=new Sr){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Gi){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],f=a[3],p=a[4],g=a[5],_=a[6],x=a[7],y=a[8],T=a[9],w=a[10],S=a[11],v=a[12],D=a[13],I=a[14],C=a[15];if(r[0].setComponents(f-l,x-p,S-y,C-v).normalize(),r[1].setComponents(f+l,x+p,S+y,C+v).normalize(),r[2].setComponents(f+u,x+g,S+T,C+D).normalize(),r[3].setComponents(f-u,x-g,S-T,C-D).normalize(),r[4].setComponents(f-d,x-_,S-w,C-I).normalize(),t===Gi)r[5].setComponents(f+d,x+_,S+w,C+I).normalize();else if(t===zl)r[5].setComponents(d,_,w,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(e){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(Sl.x=a.normal.x>0?e.max.x:e.min.x,Sl.y=a.normal.y>0?e.max.y:e.min.y,Sl.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Sl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vg extends eo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Am=new Ot,th=new ql,Ml=new Xl,El=new X;class Qx extends pn{constructor(e=new Xn,t=new Vg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ml.copy(r.boundingSphere),Ml.applyMatrix4(a),Ml.radius+=l,e.ray.intersectsSphere(Ml)===!1)return;Am.copy(a).invert(),th.copy(e.ray).applyMatrix4(Am);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,p=r.index,_=r.attributes.position;if(p!==null){const x=Math.max(0,u.start),y=Math.min(p.count,u.start+u.count);for(let T=x,w=y;T<w;T++){const S=p.getX(T);El.fromBufferAttribute(_,S),Cm(El,S,f,a,e,t,this)}}else{const x=Math.max(0,u.start),y=Math.min(_.count,u.start+u.count);for(let T=x,w=y;T<w;T++)El.fromBufferAttribute(_,T),Cm(El,T,f,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Cm(s,e,t,r,a,l,u){const d=th.distanceSqToPoint(s);if(d<t){const f=new X;th.closestPointToPoint(s,f),f.applyMatrix4(r);const p=a.ray.origin.distanceTo(f);if(p<a.near||p>a.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Ho extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Gg extends zn{constructor(e,t,r,a,l,u,d,f,p,g=js){if(g!==js&&g!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===js&&(r=Jr),r===void 0&&g===Zs&&(r=Ks),super(null,a,l,u,d,f,g,r,p),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:fi,this.minFilter=f!==void 0?f:fi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let u=1;u<=e;u++)r=this.getPoint(u/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let a=0;const l=r.length;let u;t?u=t:u=e*r[l-1];let d=0,f=l-1,p;for(;d<=f;)if(a=Math.floor(d+(f-d)/2),p=r[a]-u,p<0)d=a+1;else if(p>0)f=a-1;else{f=a;break}if(a=f,r[a]===u)return a/(l-1);const g=r[a],x=r[a+1]-g,y=(u-g)/x;return(a+y)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const u=this.getPoint(a),d=this.getPoint(l),f=t||(u.isVector2?new qe:new X);return f.copy(d).sub(u).normalize(),f}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new X,a=[],l=[],u=[],d=new X,f=new Ot;for(let y=0;y<=e;y++){const T=y/e;a[y]=this.getTangentAt(T,new X)}l[0]=new X,u[0]=new X;let p=Number.MAX_VALUE;const g=Math.abs(a[0].x),_=Math.abs(a[0].y),x=Math.abs(a[0].z);g<=p&&(p=g,r.set(1,0,0)),_<=p&&(p=_,r.set(0,1,0)),x<=p&&r.set(0,0,1),d.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],d),u[0].crossVectors(a[0],l[0]);for(let y=1;y<=e;y++){if(l[y]=l[y-1].clone(),u[y]=u[y-1].clone(),d.crossVectors(a[y-1],a[y]),d.length()>Number.EPSILON){d.normalize();const T=Math.acos(gt(a[y-1].dot(a[y]),-1,1));l[y].applyMatrix4(f.makeRotationAxis(d,T))}u[y].crossVectors(a[y],l[y])}if(t===!0){let y=Math.acos(gt(l[0].dot(l[e]),-1,1));y/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(y=-y);for(let T=1;T<=e;T++)l[T].applyMatrix4(f.makeRotationAxis(a[T],y*T)),u[T].crossVectors(a[T],l[T])}return{tangents:a,normals:l,binormals:u}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Wg extends Xi{constructor(e=0,t=0,r=1,a=1,l=0,u=Math.PI*2,d=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=u,this.aClockwise=d,this.aRotation=f}getPoint(e,t=new qe){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const u=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(u?l=0:l=a),this.aClockwise===!0&&!u&&(l===a?l=-a:l=l-a);const d=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(d),p=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const g=Math.cos(this.aRotation),_=Math.sin(this.aRotation),x=f-this.aX,y=p-this.aY;f=x*g-y*_+this.aX,p=x*_+y*g+this.aY}return r.set(f,p)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ey extends Wg{constructor(e,t,r,a,l,u){super(e,t,r,r,a,l,u),this.isArcCurve=!0,this.type="ArcCurve"}}function vh(){let s=0,e=0,t=0,r=0;function a(l,u,d,f){s=l,e=d,t=-3*l+3*u-2*d-f,r=2*l-2*u+d+f}return{initCatmullRom:function(l,u,d,f,p){a(u,d,p*(d-l),p*(f-u))},initNonuniformCatmullRom:function(l,u,d,f,p,g,_){let x=(u-l)/p-(d-l)/(p+g)+(d-u)/g,y=(d-u)/g-(f-u)/(g+_)+(f-d)/_;x*=g,y*=g,a(u,d,x,y)},calc:function(l){const u=l*l,d=u*l;return s+e*l+t*u+r*d}}}const Tl=new X,ed=new vh,td=new vh,nd=new vh;class nh extends Xi{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new X){const r=t,a=this.points,l=a.length,u=(l-(this.closed?0:1))*e;let d=Math.floor(u),f=u-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:f===0&&d===l-1&&(d=l-2,f=1);let p,g;this.closed||d>0?p=a[(d-1)%l]:(Tl.subVectors(a[0],a[1]).add(a[0]),p=Tl);const _=a[d%l],x=a[(d+1)%l];if(this.closed||d+2<l?g=a[(d+2)%l]:(Tl.subVectors(a[l-1],a[l-2]).add(a[l-1]),g=Tl),this.curveType==="centripetal"||this.curveType==="chordal"){const y=this.curveType==="chordal"?.5:.25;let T=Math.pow(p.distanceToSquared(_),y),w=Math.pow(_.distanceToSquared(x),y),S=Math.pow(x.distanceToSquared(g),y);w<1e-4&&(w=1),T<1e-4&&(T=w),S<1e-4&&(S=w),ed.initNonuniformCatmullRom(p.x,_.x,x.x,g.x,T,w,S),td.initNonuniformCatmullRom(p.y,_.y,x.y,g.y,T,w,S),nd.initNonuniformCatmullRom(p.z,_.z,x.z,g.z,T,w,S)}else this.curveType==="catmullrom"&&(ed.initCatmullRom(p.x,_.x,x.x,g.x,this.tension),td.initCatmullRom(p.y,_.y,x.y,g.y,this.tension),nd.initCatmullRom(p.z,_.z,x.z,g.z,this.tension));return r.set(ed.calc(f),td.calc(f),nd.calc(f)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new X().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Rm(s,e,t,r,a){const l=(r-e)*.5,u=(a-t)*.5,d=s*s,f=s*d;return(2*t-2*r+l+u)*f+(-3*t+3*r-2*l-u)*d+l*s+t}function ty(s,e){const t=1-s;return t*t*e}function ny(s,e){return 2*(1-s)*s*e}function iy(s,e){return s*s*e}function Go(s,e,t,r){return ty(s,e)+ny(s,t)+iy(s,r)}function ry(s,e){const t=1-s;return t*t*t*e}function sy(s,e){const t=1-s;return 3*t*t*s*e}function oy(s,e){return 3*(1-s)*s*s*e}function ay(s,e){return s*s*s*e}function Wo(s,e,t,r,a){return ry(s,e)+sy(s,t)+oy(s,r)+ay(s,a)}class ly extends Xi{constructor(e=new qe,t=new qe,r=new qe,a=new qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new qe){const r=t,a=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(Wo(e,a.x,l.x,u.x,d.x),Wo(e,a.y,l.y,u.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cy extends Xi{constructor(e=new X,t=new X,r=new X,a=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new X){const r=t,a=this.v0,l=this.v1,u=this.v2,d=this.v3;return r.set(Wo(e,a.x,l.x,u.x,d.x),Wo(e,a.y,l.y,u.y,d.y),Wo(e,a.z,l.z,u.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class uy extends Xi{constructor(e=new qe,t=new qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new qe){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dy extends Xi{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hy extends Xi{constructor(e=new qe,t=new qe,r=new qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new qe){const r=t,a=this.v0,l=this.v1,u=this.v2;return r.set(Go(e,a.x,l.x,u.x),Go(e,a.y,l.y,u.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class jg extends Xi{constructor(e=new X,t=new X,r=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new X){const r=t,a=this.v0,l=this.v1,u=this.v2;return r.set(Go(e,a.x,l.x,u.x),Go(e,a.y,l.y,u.y),Go(e,a.z,l.z,u.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fy extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new qe){const r=t,a=this.points,l=(a.length-1)*e,u=Math.floor(l),d=l-u,f=a[u===0?u:u-1],p=a[u],g=a[u>a.length-2?a.length-1:u+1],_=a[u>a.length-3?a.length-1:u+2];return r.set(Rm(d,f.x,p.x,g.x,_.x),Rm(d,f.y,p.y,g.y,_.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new qe().fromArray(a))}return this}}var py=Object.freeze({__proto__:null,ArcCurve:ey,CatmullRomCurve3:nh,CubicBezierCurve:ly,CubicBezierCurve3:cy,EllipseCurve:Wg,LineCurve:uy,LineCurve3:dy,QuadraticBezierCurve:hy,QuadraticBezierCurve3:jg,SplineCurve:fy});class xh extends Xn{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,d=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:f};const p=this;a=Math.floor(a),l=Math.floor(l);const g=[],_=[],x=[],y=[];let T=0;const w=[],S=r/2;let v=0;D(),u===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(g),this.setAttribute("position",new Kt(_,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(y,2));function D(){const C=new X,k=new X;let O=0;const F=(t-e)/r;for(let G=0;G<=l;G++){const P=[],R=G/l,z=R*(t-e)+e;for(let ne=0;ne<=a;ne++){const Q=ne/a,ue=Q*f+d,de=Math.sin(ue),ae=Math.cos(ue);k.x=z*de,k.y=-R*r+S,k.z=z*ae,_.push(k.x,k.y,k.z),C.set(de,F,ae).normalize(),x.push(C.x,C.y,C.z),y.push(Q,1-R),P.push(T++)}w.push(P)}for(let G=0;G<a;G++)for(let P=0;P<l;P++){const R=w[P][G],z=w[P+1][G],ne=w[P+1][G+1],Q=w[P][G+1];(e>0||P!==0)&&(g.push(R,z,Q),O+=3),(t>0||P!==l-1)&&(g.push(z,ne,Q),O+=3)}p.addGroup(v,O,0),v+=O}function I(C){const k=T,O=new qe,F=new X;let G=0;const P=C===!0?e:t,R=C===!0?1:-1;for(let ne=1;ne<=a;ne++)_.push(0,S*R,0),x.push(0,R,0),y.push(.5,.5),T++;const z=T;for(let ne=0;ne<=a;ne++){const ue=ne/a*f+d,de=Math.cos(ue),ae=Math.sin(ue);F.x=P*ae,F.y=S*R,F.z=P*de,_.push(F.x,F.y,F.z),x.push(0,R,0),O.x=de*.5+.5,O.y=ae*.5*R+.5,y.push(O.x,O.y),T++}for(let ne=0;ne<a;ne++){const Q=k+ne,ue=z+ne;C===!0?g.push(ue,ue+1,Q):g.push(ue+1,ue,Q),G+=3}p.addGroup(v,G,C===!0?1:2),v+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xh(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yl extends Xn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),f=Math.floor(a),p=d+1,g=f+1,_=e/d,x=t/f,y=[],T=[],w=[],S=[];for(let v=0;v<g;v++){const D=v*x-u;for(let I=0;I<p;I++){const C=I*_-l;T.push(C,-D,0),w.push(0,0,1),S.push(I/d),S.push(1-v/f)}}for(let v=0;v<f;v++)for(let D=0;D<d;D++){const I=D+p*v,C=D+p*(v+1),k=D+1+p*(v+1),O=D+1+p*v;y.push(I,C,O),y.push(C,k,O)}this.setIndex(y),this.setAttribute("position",new Kt(T,3)),this.setAttribute("normal",new Kt(w,3)),this.setAttribute("uv",new Kt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yl(e.width,e.height,e.widthSegments,e.heightSegments)}}class yh extends Xn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(u+d,Math.PI);let p=0;const g=[],_=new X,x=new X,y=[],T=[],w=[],S=[];for(let v=0;v<=r;v++){const D=[],I=v/r;let C=0;v===0&&u===0?C=.5/t:v===r&&f===Math.PI&&(C=-.5/t);for(let k=0;k<=t;k++){const O=k/t;_.x=-e*Math.cos(a+O*l)*Math.sin(u+I*d),_.y=e*Math.cos(u+I*d),_.z=e*Math.sin(a+O*l)*Math.sin(u+I*d),T.push(_.x,_.y,_.z),x.copy(_).normalize(),w.push(x.x,x.y,x.z),S.push(O+C,1-I),D.push(p++)}g.push(D)}for(let v=0;v<r;v++)for(let D=0;D<t;D++){const I=g[v][D+1],C=g[v][D],k=g[v+1][D],O=g[v+1][D+1];(v!==0||u>0)&&y.push(I,C,O),(v!==r-1||f<Math.PI)&&y.push(C,k,O)}this.setIndex(y),this.setAttribute("position",new Kt(T,3)),this.setAttribute("normal",new Kt(w,3)),this.setAttribute("uv",new Kt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vl extends Xn{constructor(e=1,t=.4,r=12,a=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:a,arc:l},r=Math.floor(r),a=Math.floor(a);const u=[],d=[],f=[],p=[],g=new X,_=new X,x=new X;for(let y=0;y<=r;y++)for(let T=0;T<=a;T++){const w=T/a*l,S=y/r*Math.PI*2;_.x=(e+t*Math.cos(S))*Math.cos(w),_.y=(e+t*Math.cos(S))*Math.sin(w),_.z=t*Math.sin(S),d.push(_.x,_.y,_.z),g.x=e*Math.cos(w),g.y=e*Math.sin(w),x.subVectors(_,g).normalize(),f.push(x.x,x.y,x.z),p.push(T/a),p.push(y/r)}for(let y=1;y<=r;y++)for(let T=1;T<=a;T++){const w=(a+1)*y+T-1,S=(a+1)*(y-1)+T-1,v=(a+1)*(y-1)+T,D=(a+1)*y+T;u.push(w,S,D),u.push(S,v,D)}this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Gl extends Xn{constructor(e=new jg(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,r=1,a=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:a,closed:l};const u=e.computeFrenetFrames(t,l);this.tangents=u.tangents,this.normals=u.normals,this.binormals=u.binormals;const d=new X,f=new X,p=new qe;let g=new X;const _=[],x=[],y=[],T=[];w(),this.setIndex(T),this.setAttribute("position",new Kt(_,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(y,2));function w(){for(let I=0;I<t;I++)S(I);S(l===!1?t:0),D(),v()}function S(I){g=e.getPointAt(I/t,g);const C=u.normals[I],k=u.binormals[I];for(let O=0;O<=a;O++){const F=O/a*Math.PI*2,G=Math.sin(F),P=-Math.cos(F);f.x=P*C.x+G*k.x,f.y=P*C.y+G*k.y,f.z=P*C.z+G*k.z,f.normalize(),x.push(f.x,f.y,f.z),d.x=g.x+r*f.x,d.y=g.y+r*f.y,d.z=g.z+r*f.z,_.push(d.x,d.y,d.z)}}function v(){for(let I=1;I<=t;I++)for(let C=1;C<=a;C++){const k=(a+1)*(I-1)+(C-1),O=(a+1)*I+(C-1),F=(a+1)*I+C,G=(a+1)*(I-1)+C;T.push(k,O,G),T.push(O,F,G)}}function D(){for(let I=0;I<=t;I++)for(let C=0;C<=a;C++)p.x=I/t,p.y=C/a,y.push(p.x,p.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Gl(new py[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Bo extends eo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ng,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ei,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class my extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gy extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xg extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const id=new Ot,bm=new X,Pm=new X;class _y{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _h,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(bm),Pm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Pm),t.updateMatrixWorld(),id.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(id),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(id)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qg extends Bg{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=g*this.view.offsetY,f=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vy extends _y{constructor(){super(new qg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nm extends Xg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new vy}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class xy extends Xg{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class yy extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Sy{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Dm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Dm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Dm(){return performance.now()}const Lm=new Ot;class My{constructor(e,t,r=0,a=1/0){this.ray=new ql(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new mh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lm),this}intersectObject(e,t=!0,r=[]){return ih(e,this,r,t),r.sort(Im),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)ih(e[a],this,r,t);return r.sort(Im),r}}function Im(s,e){return s.distance-e.distance}function ih(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)ih(l[u],e,t,!0)}}class Um{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=gt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Ey extends ts{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function Fm(s,e,t,r){const a=Ty(r);switch(t){case Tg:return s*e;case Ag:return s*e;case Cg:return s*e*2;case Rg:return s*e/a.components*a.byteLength;case hh:return s*e/a.components*a.byteLength;case bg:return s*e*2/a.components*a.byteLength;case fh:return s*e*2/a.components*a.byteLength;case wg:return s*e*3/a.components*a.byteLength;case hi:return s*e*4/a.components*a.byteLength;case ph:return s*e*4/a.components*a.byteLength;case Pl:case Nl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Dl:case Ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bd:case Nd:return Math.max(s,16)*Math.max(e,8)/4;case Rd:case Pd:return Math.max(s,8)*Math.max(e,8)/2;case Dd:case Ld:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Id:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ud:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Od:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case kd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case zd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Gd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case jd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Xd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case qd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Il:case $d:case Kd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Pg:case Zd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Jd:case Qd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ty(s){switch(s){case ji:case Sg:return{byteLength:1,components:1};case jo:case Mg:case Xo:return{byteLength:2,components:1};case uh:case dh:return{byteLength:2,components:4};case Jr:case ch:case Vi:return{byteLength:4,components:1};case Eg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lh);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yg(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function wy(s){const e=new WeakMap;function t(d,f){const p=d.array,g=d.usage,_=p.byteLength,x=s.createBuffer();s.bindBuffer(f,x),s.bufferData(f,p,g),d.onUploadCallback();let y;if(p instanceof Float32Array)y=s.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?y=s.HALF_FLOAT:y=s.UNSIGNED_SHORT;else if(p instanceof Int16Array)y=s.SHORT;else if(p instanceof Uint32Array)y=s.UNSIGNED_INT;else if(p instanceof Int32Array)y=s.INT;else if(p instanceof Int8Array)y=s.BYTE;else if(p instanceof Uint8Array)y=s.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)y=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:y,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function r(d,f,p){const g=f.array,_=f.updateRanges;if(s.bindBuffer(p,d),_.length===0)s.bufferSubData(p,0,g);else{_.sort((y,T)=>y.start-T.start);let x=0;for(let y=1;y<_.length;y++){const T=_[x],w=_[y];w.start<=T.start+T.count+1?T.count=Math.max(T.count,w.start+w.count-T.start):(++x,_[x]=w)}_.length=x+1;for(let y=0,T=_.length;y<T;y++){const w=_[y];s.bufferSubData(p,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function u(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=e.get(d);if(p===void 0)e.set(d,t(d,f));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(p.buffer,d,f),p.version=d.version}}return{get:a,remove:l,update:u}}var Ay=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cy=`#ifdef USE_ALPHAHASH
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
#endif`,Ry=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,by=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Py=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ny=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dy=`#ifdef USE_AOMAP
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
#endif`,Ly=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Iy=`#ifdef USE_BATCHING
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
#endif`,Uy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Oy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ky=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zy=`#ifdef USE_IRIDESCENCE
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
#endif`,By=`#ifdef USE_BUMPMAP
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
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yy=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$y=`#define PI 3.141592653589793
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
} // validated`,Ky=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zy=`vec3 transformedNormal = objectNormal;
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
#endif`,Jy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nS="gl_FragColor = linearToOutputTexel( gl_FragColor );",iS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rS=`#ifdef USE_ENVMAP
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
#endif`,sS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,oS=`#ifdef USE_ENVMAP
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
#endif`,aS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lS=`#ifdef USE_ENVMAP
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
#endif`,cS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fS=`#ifdef USE_GRADIENTMAP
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
}`,pS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_S=`uniform bool receiveShadow;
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
#endif`,vS=`#ifdef USE_ENVMAP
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
#endif`,xS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ES=`PhysicalMaterial material;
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
#endif`,TS=`struct PhysicalMaterial {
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
}`,wS=`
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
#endif`,AS=`#if defined( RE_IndirectDiffuse )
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
#endif`,CS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,RS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bS=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PS=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NS=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,LS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,IS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,US=`#if defined( USE_POINTS_UV )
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
#endif`,FS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zS=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HS=`#ifdef USE_MORPHTARGETS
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
#endif`,VS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,YS=`#ifdef USE_NORMALMAP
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
#endif`,$S=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,KS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uM=`float getShadowMask() {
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
}`,dM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,fM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pM=`#ifdef USE_SKINNING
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
#endif`,mM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_M=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xM=`#ifdef USE_TRANSMISSION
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
#endif`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,AM=`uniform sampler2D t2D;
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
}`,CM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`#include <common>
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
}`,DM=`#if DEPTH_PACKING == 3200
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
}`,LM=`#define DISTANCE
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
}`,IM=`#define DISTANCE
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
}`,UM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`uniform float scale;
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
}`,kM=`uniform vec3 diffuse;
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
}`,zM=`#include <common>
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
}`,BM=`uniform vec3 diffuse;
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
}`,HM=`#define LAMBERT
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
}`,VM=`#define LAMBERT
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
}`,GM=`#define MATCAP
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
}`,WM=`#define MATCAP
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
}`,jM=`#define NORMAL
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
}`,XM=`#define NORMAL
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
}`,qM=`#define PHONG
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
}`,YM=`#define PHONG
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
}`,$M=`#define STANDARD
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
}`,KM=`#define STANDARD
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
}`,ZM=`#define TOON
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
}`,JM=`#define TOON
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
}`,QM=`uniform float size;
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
}`,eE=`uniform vec3 diffuse;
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
}`,tE=`#include <common>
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
}`,nE=`uniform vec3 color;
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
}`,iE=`uniform float rotation;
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
}`,rE=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:Ay,alphahash_pars_fragment:Cy,alphamap_fragment:Ry,alphamap_pars_fragment:by,alphatest_fragment:Py,alphatest_pars_fragment:Ny,aomap_fragment:Dy,aomap_pars_fragment:Ly,batching_pars_vertex:Iy,batching_vertex:Uy,begin_vertex:Fy,beginnormal_vertex:Oy,bsdfs:ky,iridescence_fragment:zy,bumpmap_pars_fragment:By,clipping_planes_fragment:Hy,clipping_planes_pars_fragment:Vy,clipping_planes_pars_vertex:Gy,clipping_planes_vertex:Wy,color_fragment:jy,color_pars_fragment:Xy,color_pars_vertex:qy,color_vertex:Yy,common:$y,cube_uv_reflection_fragment:Ky,defaultnormal_vertex:Zy,displacementmap_pars_vertex:Jy,displacementmap_vertex:Qy,emissivemap_fragment:eS,emissivemap_pars_fragment:tS,colorspace_fragment:nS,colorspace_pars_fragment:iS,envmap_fragment:rS,envmap_common_pars_fragment:sS,envmap_pars_fragment:oS,envmap_pars_vertex:aS,envmap_physical_pars_fragment:vS,envmap_vertex:lS,fog_vertex:cS,fog_pars_vertex:uS,fog_fragment:dS,fog_pars_fragment:hS,gradientmap_pars_fragment:fS,lightmap_pars_fragment:pS,lights_lambert_fragment:mS,lights_lambert_pars_fragment:gS,lights_pars_begin:_S,lights_toon_fragment:xS,lights_toon_pars_fragment:yS,lights_phong_fragment:SS,lights_phong_pars_fragment:MS,lights_physical_fragment:ES,lights_physical_pars_fragment:TS,lights_fragment_begin:wS,lights_fragment_maps:AS,lights_fragment_end:CS,logdepthbuf_fragment:RS,logdepthbuf_pars_fragment:bS,logdepthbuf_pars_vertex:PS,logdepthbuf_vertex:NS,map_fragment:DS,map_pars_fragment:LS,map_particle_fragment:IS,map_particle_pars_fragment:US,metalnessmap_fragment:FS,metalnessmap_pars_fragment:OS,morphinstance_vertex:kS,morphcolor_vertex:zS,morphnormal_vertex:BS,morphtarget_pars_vertex:HS,morphtarget_vertex:VS,normal_fragment_begin:GS,normal_fragment_maps:WS,normal_pars_fragment:jS,normal_pars_vertex:XS,normal_vertex:qS,normalmap_pars_fragment:YS,clearcoat_normal_fragment_begin:$S,clearcoat_normal_fragment_maps:KS,clearcoat_pars_fragment:ZS,iridescence_pars_fragment:JS,opaque_fragment:QS,packing:eM,premultiplied_alpha_fragment:tM,project_vertex:nM,dithering_fragment:iM,dithering_pars_fragment:rM,roughnessmap_fragment:sM,roughnessmap_pars_fragment:oM,shadowmap_pars_fragment:aM,shadowmap_pars_vertex:lM,shadowmap_vertex:cM,shadowmask_pars_fragment:uM,skinbase_vertex:dM,skinning_pars_vertex:hM,skinning_vertex:fM,skinnormal_vertex:pM,specularmap_fragment:mM,specularmap_pars_fragment:gM,tonemapping_fragment:_M,tonemapping_pars_fragment:vM,transmission_fragment:xM,transmission_pars_fragment:yM,uv_pars_fragment:SM,uv_pars_vertex:MM,uv_vertex:EM,worldpos_vertex:TM,background_vert:wM,background_frag:AM,backgroundCube_vert:CM,backgroundCube_frag:RM,cube_vert:bM,cube_frag:PM,depth_vert:NM,depth_frag:DM,distanceRGBA_vert:LM,distanceRGBA_frag:IM,equirect_vert:UM,equirect_frag:FM,linedashed_vert:OM,linedashed_frag:kM,meshbasic_vert:zM,meshbasic_frag:BM,meshlambert_vert:HM,meshlambert_frag:VM,meshmatcap_vert:GM,meshmatcap_frag:WM,meshnormal_vert:jM,meshnormal_frag:XM,meshphong_vert:qM,meshphong_frag:YM,meshphysical_vert:$M,meshphysical_frag:KM,meshtoon_vert:ZM,meshtoon_frag:JM,points_vert:QM,points_frag:eE,shadow_vert:tE,shadow_frag:nE,sprite_vert:iE,sprite_frag:rE},Ne={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},yi={basic:{uniforms:Rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:Rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:Rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:Rn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:Rn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Tt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:Rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:Rn([Ne.points,Ne.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:Rn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:Rn([Ne.common,Ne.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:Rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:Rn([Ne.sprite,Ne.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:Rn([Ne.common,Ne.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:Rn([Ne.lights,Ne.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};yi.physical={uniforms:Rn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};const wl={r:0,b:0,g:0},jr=new Ei,sE=new Ot;function oE(s,e,t,r,a,l,u){const d=new Tt(0);let f=l===!0?0:1,p,g,_=null,x=0,y=null;function T(I){let C=I.isScene===!0?I.background:null;return C&&C.isTexture&&(C=(I.backgroundBlurriness>0?t:e).get(C)),C}function w(I){let C=!1;const k=T(I);k===null?v(d,f):k&&k.isColor&&(v(k,1),C=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,u):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||C)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(I,C){const k=T(C);k&&(k.isCubeTexture||k.mapping===jl)?(g===void 0&&(g=new En(new $o(1,1,1),new Ar({name:"BackgroundCubeMaterial",uniforms:Qs(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(O,F,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),jr.copy(C.backgroundRotation),jr.x*=-1,jr.y*=-1,jr.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),g.material.uniforms.envMap.value=k,g.material.uniforms.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(sE.makeRotationFromEuler(jr)),g.material.toneMapped=Ct.getTransfer(k.colorSpace)!==Pt,(_!==k||x!==k.version||y!==s.toneMapping)&&(g.material.needsUpdate=!0,_=k,x=k.version,y=s.toneMapping),g.layers.enableAll(),I.unshift(g,g.geometry,g.material,0,0,null)):k&&k.isTexture&&(p===void 0&&(p=new En(new Yl(2,2),new Ar({name:"BackgroundMaterial",uniforms:Qs(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:wr,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(p)),p.material.uniforms.t2D.value=k,p.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,p.material.toneMapped=Ct.getTransfer(k.colorSpace)!==Pt,k.matrixAutoUpdate===!0&&k.updateMatrix(),p.material.uniforms.uvTransform.value.copy(k.matrix),(_!==k||x!==k.version||y!==s.toneMapping)&&(p.material.needsUpdate=!0,_=k,x=k.version,y=s.toneMapping),p.layers.enableAll(),I.unshift(p,p.geometry,p.material,0,0,null))}function v(I,C){I.getRGB(wl,zg(s)),r.buffers.color.setClear(wl.r,wl.g,wl.b,C,u)}function D(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),p!==void 0&&(p.geometry.dispose(),p.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(I,C=1){d.set(I),f=C,v(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(I){f=I,v(d,f)},render:w,addToRenderList:S,dispose:D}}function aE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=x(null);let l=a,u=!1;function d(R,z,ne,Q,ue){let de=!1;const ae=_(Q,ne,z);l!==ae&&(l=ae,p(l.object)),de=y(R,Q,ne,ue),de&&T(R,Q,ne,ue),ue!==null&&e.update(ue,s.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,C(R,z,ne,Q),ue!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ue).buffer))}function f(){return s.createVertexArray()}function p(R){return s.bindVertexArray(R)}function g(R){return s.deleteVertexArray(R)}function _(R,z,ne){const Q=ne.wireframe===!0;let ue=r[R.id];ue===void 0&&(ue={},r[R.id]=ue);let de=ue[z.id];de===void 0&&(de={},ue[z.id]=de);let ae=de[Q];return ae===void 0&&(ae=x(f()),de[Q]=ae),ae}function x(R){const z=[],ne=[],Q=[];for(let ue=0;ue<t;ue++)z[ue]=0,ne[ue]=0,Q[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:ne,attributeDivisors:Q,object:R,attributes:{},index:null}}function y(R,z,ne,Q){const ue=l.attributes,de=z.attributes;let ae=0;const ce=ne.getAttributes();for(const H in ce)if(ce[H].location>=0){const se=ue[H];let N=de[H];if(N===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(N=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(N=R.instanceColor)),se===void 0||se.attribute!==N||N&&se.data!==N.data)return!0;ae++}return l.attributesNum!==ae||l.index!==Q}function T(R,z,ne,Q){const ue={},de=z.attributes;let ae=0;const ce=ne.getAttributes();for(const H in ce)if(ce[H].location>=0){let se=de[H];se===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(se=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(se=R.instanceColor));const N={};N.attribute=se,se&&se.data&&(N.data=se.data),ue[H]=N,ae++}l.attributes=ue,l.attributesNum=ae,l.index=Q}function w(){const R=l.newAttributes;for(let z=0,ne=R.length;z<ne;z++)R[z]=0}function S(R){v(R,0)}function v(R,z){const ne=l.newAttributes,Q=l.enabledAttributes,ue=l.attributeDivisors;ne[R]=1,Q[R]===0&&(s.enableVertexAttribArray(R),Q[R]=1),ue[R]!==z&&(s.vertexAttribDivisor(R,z),ue[R]=z)}function D(){const R=l.newAttributes,z=l.enabledAttributes;for(let ne=0,Q=z.length;ne<Q;ne++)z[ne]!==R[ne]&&(s.disableVertexAttribArray(ne),z[ne]=0)}function I(R,z,ne,Q,ue,de,ae){ae===!0?s.vertexAttribIPointer(R,z,ne,ue,de):s.vertexAttribPointer(R,z,ne,Q,ue,de)}function C(R,z,ne,Q){w();const ue=Q.attributes,de=ne.getAttributes(),ae=z.defaultAttributeValues;for(const ce in de){const H=de[ce];if(H.location>=0){let oe=ue[ce];if(oe===void 0&&(ce==="instanceMatrix"&&R.instanceMatrix&&(oe=R.instanceMatrix),ce==="instanceColor"&&R.instanceColor&&(oe=R.instanceColor)),oe!==void 0){const se=oe.normalized,N=oe.itemSize,$=e.get(oe);if($===void 0)continue;const Ce=$.buffer,J=$.type,he=$.bytesPerElement,xe=J===s.INT||J===s.UNSIGNED_INT||oe.gpuType===ch;if(oe.isInterleavedBufferAttribute){const me=oe.data,Re=me.stride,Le=oe.offset;if(me.isInstancedInterleavedBuffer){for(let Je=0;Je<H.locationSize;Je++)v(H.location+Je,me.meshPerAttribute);R.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Je=0;Je<H.locationSize;Je++)S(H.location+Je);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let Je=0;Je<H.locationSize;Je++)I(H.location+Je,N/H.locationSize,J,se,Re*he,(Le+N/H.locationSize*Je)*he,xe)}else{if(oe.isInstancedBufferAttribute){for(let me=0;me<H.locationSize;me++)v(H.location+me,oe.meshPerAttribute);R.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let me=0;me<H.locationSize;me++)S(H.location+me);s.bindBuffer(s.ARRAY_BUFFER,Ce);for(let me=0;me<H.locationSize;me++)I(H.location+me,N/H.locationSize,J,se,N*he,N/H.locationSize*me*he,xe)}}else if(ae!==void 0){const se=ae[ce];if(se!==void 0)switch(se.length){case 2:s.vertexAttrib2fv(H.location,se);break;case 3:s.vertexAttrib3fv(H.location,se);break;case 4:s.vertexAttrib4fv(H.location,se);break;default:s.vertexAttrib1fv(H.location,se)}}}}D()}function k(){G();for(const R in r){const z=r[R];for(const ne in z){const Q=z[ne];for(const ue in Q)g(Q[ue].object),delete Q[ue];delete z[ne]}delete r[R]}}function O(R){if(r[R.id]===void 0)return;const z=r[R.id];for(const ne in z){const Q=z[ne];for(const ue in Q)g(Q[ue].object),delete Q[ue];delete z[ne]}delete r[R.id]}function F(R){for(const z in r){const ne=r[z];if(ne[R.id]===void 0)continue;const Q=ne[R.id];for(const ue in Q)g(Q[ue].object),delete Q[ue];delete ne[R.id]}}function G(){P(),u=!0,l!==a&&(l=a,p(l.object))}function P(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:G,resetDefaultState:P,dispose:k,releaseStatesOfGeometry:O,releaseStatesOfProgram:F,initAttributes:w,enableAttribute:S,disableUnusedAttributes:D}}function lE(s,e,t){let r;function a(p){r=p}function l(p,g){s.drawArrays(r,p,g),t.update(g,r,1)}function u(p,g,_){_!==0&&(s.drawArraysInstanced(r,p,g,_),t.update(g,r,_))}function d(p,g,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,g,0,_);let y=0;for(let T=0;T<_;T++)y+=g[T];t.update(y,r,1)}function f(p,g,_,x){if(_===0)return;const y=e.get("WEBGL_multi_draw");if(y===null)for(let T=0;T<p.length;T++)u(p[T],g[T],x[T]);else{y.multiDrawArraysInstancedWEBGL(r,p,0,g,0,x,0,_);let T=0;for(let w=0;w<_;w++)T+=g[w]*x[w];t.update(T,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function cE(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(F){return!(F!==hi&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(F){const G=F===Xo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==ji&&r.convert(F)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==Vi&&!G)}function f(F){if(F==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=f(p);g!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const _=t.logarithmicDepthBuffer===!0,x=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),y=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),D=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),k=T>0,O=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reverseDepthBuffer:x,maxTextures:y,maxVertexTextures:T,maxTextureSize:w,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:D,maxVaryings:I,maxFragmentUniforms:C,vertexTextures:k,maxSamples:O}}function uE(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new Sr,d=new ht,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const y=_.length!==0||x||r!==0||a;return a=x,r=_.length,y},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(_,x){t=g(_,x,0)},this.setState=function(_,x,y){const T=_.clippingPlanes,w=_.clipIntersection,S=_.clipShadows,v=s.get(_);if(!a||T===null||T.length===0||l&&!S)l?g(null):p();else{const D=l?0:r,I=D*4;let C=v.clippingState||null;f.value=C,C=g(T,x,I,y);for(let k=0;k!==I;++k)C[k]=t[k];v.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=D}};function p(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(_,x,y,T){const w=_!==null?_.length:0;let S=null;if(w!==0){if(S=f.value,T!==!0||S===null){const v=y+w*4,D=x.matrixWorldInverse;d.getNormalMatrix(D),(S===null||S.length<v)&&(S=new Float32Array(v));for(let I=0,C=y;I!==w;++I,C+=4)u.copy(_[I]).applyMatrix4(D,d),u.normal.toArray(S,C),S[C+3]=u.constant}f.value=S,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,S}}function dE(s){let e=new WeakMap;function t(u,d){return d===Td?u.mapping=Ys:d===wd&&(u.mapping=$s),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===Td||d===wd)if(e.has(u)){const f=e.get(u).texture;return t(f,u.mapping)}else{const f=u.image;if(f&&f.height>0){const p=new $x(f.height);return p.fromEquirectangularTexture(s,u),e.set(u,p),u.addEventListener("dispose",a),t(p.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const Vs=4,Om=[.125,.215,.35,.446,.526,.582],$r=20,rd=new qg,km=new Tt;let sd=null,od=0,ad=0,ld=!1;const qr=(1+Math.sqrt(5))/2,zs=1/qr,zm=[new X(-qr,zs,0),new X(qr,zs,0),new X(-zs,0,qr),new X(zs,0,qr),new X(0,qr,-zs),new X(0,qr,zs),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class Bm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){sd=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(sd,od,ad),this._renderer.xr.enabled=ld,e.scissorTest=!1,Al(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ys||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),sd=this._renderer.getRenderTarget(),od=this._renderer.getActiveCubeFace(),ad=this._renderer.getActiveMipmapLevel(),ld=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Si,minFilter:Si,generateMipmaps:!1,type:Xo,format:hi,colorSpace:Js,depthBuffer:!1},a=Hm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hE(l)),this._blurMaterial=fE(l,e,t)}return a}_compileMaterial(e){const t=new En(this._lodPlanes[0],e);this._renderer.compile(t,rd)}_sceneToCubeUV(e,t,r,a){const d=new ti(90,1,t,r),f=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],g=this._renderer,_=g.autoClear,x=g.toneMapping;g.getClearColor(km),g.toneMapping=Tr,g.autoClear=!1;const y=new Hl({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),T=new En(new $o,y);let w=!1;const S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,w=!0):(y.color.copy(km),w=!0);for(let v=0;v<6;v++){const D=v%3;D===0?(d.up.set(0,f[v],0),d.lookAt(p[v],0,0)):D===1?(d.up.set(0,0,f[v]),d.lookAt(0,p[v],0)):(d.up.set(0,f[v],0),d.lookAt(0,0,p[v]));const I=this._cubeSize;Al(a,D*I,v>2?I:0,I,I),g.setRenderTarget(a),w&&g.render(T,d),g.render(e,d)}T.geometry.dispose(),T.material.dispose(),g.toneMapping=x,g.autoClear=_,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Ys||e.mapping===$s;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vm());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new En(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;Al(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(u,rd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=zm[(a-l-1)%zm.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const f=this._renderer,p=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,_=new En(this._lodPlanes[a],p),x=p.uniforms,y=this._sizeLods[r]-1,T=isFinite(l)?Math.PI/(2*y):2*Math.PI/(2*$r-1),w=l/T,S=isFinite(l)?1+Math.floor(g*w):$r;S>$r&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${$r}`);const v=[];let D=0;for(let F=0;F<$r;++F){const G=F/w,P=Math.exp(-G*G/2);v.push(P),F===0?D+=P:F<S&&(D+=2*P)}for(let F=0;F<v.length;F++)v[F]=v[F]/D;x.envMap.value=e.texture,x.samples.value=S,x.weights.value=v,x.latitudinal.value=u==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:I}=this;x.dTheta.value=T,x.mipInt.value=I-r;const C=this._sizeLods[a],k=3*C*(a>I-Vs?a-I+Vs:0),O=4*(this._cubeSize-C);Al(t,k,O,3*C,2*C),f.setRenderTarget(t),f.render(_,rd)}}function hE(s){const e=[],t=[],r=[];let a=s;const l=s-Vs+1+Om.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let f=1/d;u>s-Vs?f=Om[u-s+Vs-1]:u===0&&(f=0),r.push(f);const p=1/(d-2),g=-p,_=1+p,x=[g,g,_,g,_,_,g,g,_,_,g,_],y=6,T=6,w=3,S=2,v=1,D=new Float32Array(w*T*y),I=new Float32Array(S*T*y),C=new Float32Array(v*T*y);for(let O=0;O<y;O++){const F=O%3*2/3-1,G=O>2?0:-1,P=[F,G,0,F+2/3,G,0,F+2/3,G+1,0,F,G,0,F+2/3,G+1,0,F,G+1,0];D.set(P,w*T*O),I.set(x,S*T*O);const R=[O,O,O,O,O,O];C.set(R,v*T*O)}const k=new Xn;k.setAttribute("position",new Mi(D,w)),k.setAttribute("uv",new Mi(I,S)),k.setAttribute("faceIndex",new Mi(C,v)),e.push(k),a>Vs&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function Hm(s,e,t){const r=new Qr(s,e,t);return r.texture.mapping=jl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Al(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function fE(s,e,t){const r=new Float32Array($r),a=new X(0,1,0);return new Ar({name:"SphericalGaussianBlur",defines:{n:$r,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Vm(){return new Ar({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Gm(){return new Ar({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function pE(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,p=f===Td||f===wd,g=f===Ys||f===$s;if(p||g){let _=e.get(d);const x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return t===null&&(t=new Bm(s)),_=p?t.fromEquirectangular(d,_):t.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),_.texture;if(_!==void 0)return _.texture;{const y=d.image;return p&&y&&y.height>0||g&&y&&a(y)?(t===null&&(t=new Bm(s)),_=p?t.fromEquirectangular(d):t.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,e.set(d,_),d.addEventListener("dispose",l),_.texture):null}}}return d}function a(d){let f=0;const p=6;for(let g=0;g<p;g++)d[g]!==void 0&&f++;return f===p}function l(d){const f=d.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function mE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Bs("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function gE(s,e,t,r){const a={},l=new WeakMap;function u(_){const x=_.target;x.index!==null&&e.remove(x.index);for(const T in x.attributes)e.remove(x.attributes[T]);x.removeEventListener("dispose",u),delete a[x.id];const y=l.get(x);y&&(e.remove(y),l.delete(x)),r.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function d(_,x){return a[x.id]===!0||(x.addEventListener("dispose",u),a[x.id]=!0,t.memory.geometries++),x}function f(_){const x=_.attributes;for(const y in x)e.update(x[y],s.ARRAY_BUFFER)}function p(_){const x=[],y=_.index,T=_.attributes.position;let w=0;if(y!==null){const D=y.array;w=y.version;for(let I=0,C=D.length;I<C;I+=3){const k=D[I+0],O=D[I+1],F=D[I+2];x.push(k,O,O,F,F,k)}}else if(T!==void 0){const D=T.array;w=T.version;for(let I=0,C=D.length/3-1;I<C;I+=3){const k=I+0,O=I+1,F=I+2;x.push(k,O,O,F,F,k)}}else return;const S=new(Lg(x)?kg:Og)(x,1);S.version=w;const v=l.get(_);v&&e.remove(v),l.set(_,S)}function g(_){const x=l.get(_);if(x){const y=_.index;y!==null&&x.version<y.version&&p(_)}else p(_);return l.get(_)}return{get:d,update:f,getWireframeAttribute:g}}function _E(s,e,t){let r;function a(x){r=x}let l,u;function d(x){l=x.type,u=x.bytesPerElement}function f(x,y){s.drawElements(r,y,l,x*u),t.update(y,r,1)}function p(x,y,T){T!==0&&(s.drawElementsInstanced(r,y,l,x*u,T),t.update(y,r,T))}function g(x,y,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,y,0,l,x,0,T);let S=0;for(let v=0;v<T;v++)S+=y[v];t.update(S,r,1)}function _(x,y,T,w){if(T===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let v=0;v<x.length;v++)p(x[v]/u,y[v],w[v]);else{S.multiDrawElementsInstancedWEBGL(r,y,0,l,x,0,w,0,T);let v=0;for(let D=0;D<T;D++)v+=y[D]*w[D];t.update(v,r,1)}}this.setMode=a,this.setIndex=d,this.render=f,this.renderInstances=p,this.renderMultiDraw=g,this.renderMultiDrawInstances=_}function vE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function xE(s,e,t){const r=new WeakMap,a=new Xt;function l(u,d,f){const p=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=g!==void 0?g.length:0;let x=r.get(d);if(x===void 0||x.count!==_){let R=function(){G.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var y=R;x!==void 0&&x.texture.dispose();const T=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,S=d.morphAttributes.color!==void 0,v=d.morphAttributes.position||[],D=d.morphAttributes.normal||[],I=d.morphAttributes.color||[];let C=0;T===!0&&(C=1),w===!0&&(C=2),S===!0&&(C=3);let k=d.attributes.position.count*C,O=1;k>e.maxTextureSize&&(O=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const F=new Float32Array(k*O*4*_),G=new Ug(F,k,O,_);G.type=Vi,G.needsUpdate=!0;const P=C*4;for(let z=0;z<_;z++){const ne=v[z],Q=D[z],ue=I[z],de=k*O*4*z;for(let ae=0;ae<ne.count;ae++){const ce=ae*P;T===!0&&(a.fromBufferAttribute(ne,ae),F[de+ce+0]=a.x,F[de+ce+1]=a.y,F[de+ce+2]=a.z,F[de+ce+3]=0),w===!0&&(a.fromBufferAttribute(Q,ae),F[de+ce+4]=a.x,F[de+ce+5]=a.y,F[de+ce+6]=a.z,F[de+ce+7]=0),S===!0&&(a.fromBufferAttribute(ue,ae),F[de+ce+8]=a.x,F[de+ce+9]=a.y,F[de+ce+10]=a.z,F[de+ce+11]=ue.itemSize===4?a.w:1)}}x={count:_,texture:G,size:new qe(k,O)},r.set(d,x),d.addEventListener("dispose",R)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let T=0;for(let S=0;S<p.length;S++)T+=p[S];const w=d.morphTargetsRelative?1:1-T;f.getUniforms().setValue(s,"morphTargetBaseInfluence",w),f.getUniforms().setValue(s,"morphTargetInfluences",p)}f.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}return{update:l}}function yE(s,e,t,r){let a=new WeakMap;function l(f){const p=r.render.frame,g=f.geometry,_=e.get(f,g);if(a.get(_)!==p&&(e.update(_),a.set(_,p)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),a.get(f)!==p&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),a.set(f,p))),f.isSkinnedMesh){const x=f.skeleton;a.get(x)!==p&&(x.update(),a.set(x,p))}return _}function u(){a=new WeakMap}function d(f){const p=f.target;p.removeEventListener("dispose",d),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:l,dispose:u}}const $g=new zn,Wm=new Gg(1,1),Kg=new Ug,Zg=new Lx,Jg=new Hg,jm=[],Xm=[],qm=new Float32Array(16),Ym=new Float32Array(9),$m=new Float32Array(4);function to(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=jm[a];if(l===void 0&&(l=new Float32Array(a),jm[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function $l(s,e){let t=Xm[e];t===void 0&&(t=new Int32Array(e),Xm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function SE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ME(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function EE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function TE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function wE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;$m.set(r),s.uniformMatrix2fv(this.addr,!1,$m),nn(t,r)}}function AE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;Ym.set(r),s.uniformMatrix3fv(this.addr,!1,Ym),nn(t,r)}}function CE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,r))return;qm.set(r),s.uniformMatrix4fv(this.addr,!1,qm),nn(t,r)}}function RE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function bE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function PE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function NE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function DE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function LE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function IE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function UE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function FE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(Wm.compareFunction=Dg,l=Wm):l=$g,t.setTexture2D(e||l,a)}function OE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||Zg,a)}function kE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||Jg,a)}function zE(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||Kg,a)}function BE(s){switch(s){case 5126:return SE;case 35664:return ME;case 35665:return EE;case 35666:return TE;case 35674:return wE;case 35675:return AE;case 35676:return CE;case 5124:case 35670:return RE;case 35667:case 35671:return bE;case 35668:case 35672:return PE;case 35669:case 35673:return NE;case 5125:return DE;case 36294:return LE;case 36295:return IE;case 36296:return UE;case 35678:case 36198:case 36298:case 36306:case 35682:return FE;case 35679:case 36299:case 36307:return OE;case 35680:case 36300:case 36308:case 36293:return kE;case 36289:case 36303:case 36311:case 36292:return zE}}function HE(s,e){s.uniform1fv(this.addr,e)}function VE(s,e){const t=to(e,this.size,2);s.uniform2fv(this.addr,t)}function GE(s,e){const t=to(e,this.size,3);s.uniform3fv(this.addr,t)}function WE(s,e){const t=to(e,this.size,4);s.uniform4fv(this.addr,t)}function jE(s,e){const t=to(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function XE(s,e){const t=to(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function qE(s,e){const t=to(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function YE(s,e){s.uniform1iv(this.addr,e)}function $E(s,e){s.uniform2iv(this.addr,e)}function KE(s,e){s.uniform3iv(this.addr,e)}function ZE(s,e){s.uniform4iv(this.addr,e)}function JE(s,e){s.uniform1uiv(this.addr,e)}function QE(s,e){s.uniform2uiv(this.addr,e)}function e1(s,e){s.uniform3uiv(this.addr,e)}function t1(s,e){s.uniform4uiv(this.addr,e)}function n1(s,e,t){const r=this.cache,a=e.length,l=$l(t,a);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||$g,l[u])}function i1(s,e,t){const r=this.cache,a=e.length,l=$l(t,a);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||Zg,l[u])}function r1(s,e,t){const r=this.cache,a=e.length,l=$l(t,a);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||Jg,l[u])}function s1(s,e,t){const r=this.cache,a=e.length,l=$l(t,a);tn(r,l)||(s.uniform1iv(this.addr,l),nn(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||Kg,l[u])}function o1(s){switch(s){case 5126:return HE;case 35664:return VE;case 35665:return GE;case 35666:return WE;case 35674:return jE;case 35675:return XE;case 35676:return qE;case 5124:case 35670:return YE;case 35667:case 35671:return $E;case 35668:case 35672:return KE;case 35669:case 35673:return ZE;case 5125:return JE;case 36294:return QE;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return s1}}class a1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=BE(t.type)}}class l1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o1(t.type)}}class c1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const cd=/(\w+)(\])?(\[|\.)?/g;function Km(s,e){s.seq.push(e),s.map[e.id]=e}function u1(s,e,t){const r=s.name,a=r.length;for(cd.lastIndex=0;;){const l=cd.exec(r),u=cd.lastIndex;let d=l[1];const f=l[2]==="]",p=l[3];if(f&&(d=d|0),p===void 0||p==="["&&u+2===a){Km(t,p===void 0?new a1(d,s,e):new l1(d,s,e));break}else{let _=t.map[d];_===void 0&&(_=new c1(d),Km(t,_)),t=_}}}class Fl{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);u1(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function Zm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const d1=37297;let h1=0;function f1(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const Jm=new ht;function p1(s){Ct._getMatrix(Jm,Ct.workingColorSpace,s);const e=`mat3( ${Jm.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(s)){case kl:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Qm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+f1(s.getShaderSource(e),u)}else return a}function m1(s,e){const t=p1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g1(s,e){let t;switch(e){case rx:t="Linear";break;case sx:t="Reinhard";break;case ox:t="Cineon";break;case ax:t="ACESFilmic";break;case cx:t="AgX";break;case ux:t="Neutral";break;case lx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cl=new X;function _1(){Ct.getLuminanceCoefficients(Cl);const s=Cl.x.toFixed(4),e=Cl.y.toFixed(4),t=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vo).join(`
`)}function x1(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function y1(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function Vo(s){return s!==""}function eg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S1=/^[ \t]*#include +<([\w\d./]+)>/gm;function rh(s){return s.replace(S1,E1)}const M1=new Map;function E1(s,e){let t=pt[e];if(t===void 0){const r=M1.get(e);if(r!==void 0)t=pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return rh(t)}const T1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ng(s){return s.replace(T1,w1)}function w1(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function ig(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function A1(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===vg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===O0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function C1(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ys:case $s:e="ENVMAP_TYPE_CUBE";break;case jl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R1(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case $s:e="ENVMAP_MODE_REFRACTION";break}return e}function b1(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xg:e="ENVMAP_BLENDING_MULTIPLY";break;case nx:e="ENVMAP_BLENDING_MIX";break;case ix:e="ENVMAP_BLENDING_ADD";break}return e}function P1(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function N1(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const f=A1(t),p=C1(t),g=R1(t),_=b1(t),x=P1(t),y=v1(t),T=x1(l),w=a.createProgram();let S,v,D=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Vo).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T].filter(Vo).join(`
`),v.length>0&&(v+=`
`)):(S=[ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vo).join(`
`),v=[ig(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,T,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tr?"#define TONE_MAPPING":"",t.toneMapping!==Tr?pt.tonemapping_pars_fragment:"",t.toneMapping!==Tr?g1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,m1("linearToOutputTexel",t.outputColorSpace),_1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vo).join(`
`)),u=rh(u),u=eg(u,t),u=tg(u,t),d=rh(d),d=eg(d,t),d=tg(d,t),u=ng(u),d=ng(d),t.isRawShaderMaterial!==!0&&(D=`#version 300 es
`,S=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",t.glslVersion===lm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const I=D+S+u,C=D+v+d,k=Zm(a,a.VERTEX_SHADER,I),O=Zm(a,a.FRAGMENT_SHADER,C);a.attachShader(w,k),a.attachShader(w,O),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function F(z){if(s.debug.checkShaderErrors){const ne=a.getProgramInfoLog(w).trim(),Q=a.getShaderInfoLog(k).trim(),ue=a.getShaderInfoLog(O).trim();let de=!0,ae=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(de=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,k,O);else{const ce=Qm(a,k,"vertex"),H=Qm(a,O,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+ne+`
`+ce+`
`+H)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(Q===""||ue==="")&&(ae=!1);ae&&(z.diagnostics={runnable:de,programLog:ne,vertexShader:{log:Q,prefix:S},fragmentShader:{log:ue,prefix:v}})}a.deleteShader(k),a.deleteShader(O),G=new Fl(a,w),P=y1(a,w)}let G;this.getUniforms=function(){return G===void 0&&F(this),G};let P;this.getAttributes=function(){return P===void 0&&F(this),P};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(w,d1)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h1++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=k,this.fragmentShader=O,this}let D1=0;class L1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new I1(e),t.set(e,r)),r}}class I1{constructor(e){this.id=D1++,this.code=e,this.usedTimes=0}}function U1(s,e,t,r,a,l,u){const d=new mh,f=new L1,p=new Set,g=[],_=a.logarithmicDepthBuffer,x=a.vertexTextures;let y=a.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(P){return p.add(P),P===0?"uv":`uv${P}`}function S(P,R,z,ne,Q){const ue=ne.fog,de=Q.geometry,ae=P.isMeshStandardMaterial?ne.environment:null,ce=(P.isMeshStandardMaterial?t:e).get(P.envMap||ae),H=ce&&ce.mapping===jl?ce.image.height:null,oe=T[P.type];P.precision!==null&&(y=a.getMaxPrecision(P.precision),y!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",y,"instead."));const se=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,N=se!==void 0?se.length:0;let $=0;de.morphAttributes.position!==void 0&&($=1),de.morphAttributes.normal!==void 0&&($=2),de.morphAttributes.color!==void 0&&($=3);let Ce,J,he,xe;if(oe){const St=yi[oe];Ce=St.vertexShader,J=St.fragmentShader}else Ce=P.vertexShader,J=P.fragmentShader,f.update(P),he=f.getVertexShaderID(P),xe=f.getFragmentShaderID(P);const me=s.getRenderTarget(),Re=s.state.buffers.depth.getReversed(),Le=Q.isInstancedMesh===!0,Je=Q.isBatchedMesh===!0,Rt=!!P.map,mt=!!P.matcap,bt=!!ce,V=!!P.aoMap,rn=!!P.lightMap,Ke=!!P.bumpMap,Ye=!!P.normalMap,Ue=!!P.displacementMap,ct=!!P.emissiveMap,Ve=!!P.metalnessMap,L=!!P.roughnessMap,A=P.anisotropy>0,te=P.clearcoat>0,ge=P.dispersion>0,_e=P.iridescence>0,fe=P.sheen>0,Be=P.transmission>0,Te=A&&!!P.anisotropyMap,be=te&&!!P.clearcoatMap,ut=te&&!!P.clearcoatNormalMap,Me=te&&!!P.clearcoatRoughnessMap,ze=_e&&!!P.iridescenceMap,Qe=_e&&!!P.iridescenceThicknessMap,et=fe&&!!P.sheenColorMap,Fe=fe&&!!P.sheenRoughnessMap,ft=!!P.specularMap,ot=!!P.specularColorMap,wt=!!P.specularIntensityMap,j=Be&&!!P.transmissionMap,Ae=Be&&!!P.thicknessMap,le=!!P.gradientMap,pe=!!P.alphaMap,Ie=P.alphaTest>0,De=!!P.alphaHash,at=!!P.extensions;let It=Tr;P.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(It=s.toneMapping);const Zt={shaderID:oe,shaderType:P.type,shaderName:P.name,vertexShader:Ce,fragmentShader:J,defines:P.defines,customVertexShaderID:he,customFragmentShaderID:xe,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:y,batching:Je,batchingColor:Je&&Q._colorsTexture!==null,instancing:Le,instancingColor:Le&&Q.instanceColor!==null,instancingMorph:Le&&Q.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:me===null?s.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Js,alphaToCoverage:!!P.alphaToCoverage,map:Rt,matcap:mt,envMap:bt,envMapMode:bt&&ce.mapping,envMapCubeUVHeight:H,aoMap:V,lightMap:rn,bumpMap:Ke,normalMap:Ye,displacementMap:x&&Ue,emissiveMap:ct,normalMapObjectSpace:Ye&&P.normalMapType===px,normalMapTangentSpace:Ye&&P.normalMapType===Ng,metalnessMap:Ve,roughnessMap:L,anisotropy:A,anisotropyMap:Te,clearcoat:te,clearcoatMap:be,clearcoatNormalMap:ut,clearcoatRoughnessMap:Me,dispersion:ge,iridescence:_e,iridescenceMap:ze,iridescenceThicknessMap:Qe,sheen:fe,sheenColorMap:et,sheenRoughnessMap:Fe,specularMap:ft,specularColorMap:ot,specularIntensityMap:wt,transmission:Be,transmissionMap:j,thicknessMap:Ae,gradientMap:le,opaque:P.transparent===!1&&P.blending===Ws&&P.alphaToCoverage===!1,alphaMap:pe,alphaTest:Ie,alphaHash:De,combine:P.combine,mapUv:Rt&&w(P.map.channel),aoMapUv:V&&w(P.aoMap.channel),lightMapUv:rn&&w(P.lightMap.channel),bumpMapUv:Ke&&w(P.bumpMap.channel),normalMapUv:Ye&&w(P.normalMap.channel),displacementMapUv:Ue&&w(P.displacementMap.channel),emissiveMapUv:ct&&w(P.emissiveMap.channel),metalnessMapUv:Ve&&w(P.metalnessMap.channel),roughnessMapUv:L&&w(P.roughnessMap.channel),anisotropyMapUv:Te&&w(P.anisotropyMap.channel),clearcoatMapUv:be&&w(P.clearcoatMap.channel),clearcoatNormalMapUv:ut&&w(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&w(P.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&w(P.iridescenceMap.channel),iridescenceThicknessMapUv:Qe&&w(P.iridescenceThicknessMap.channel),sheenColorMapUv:et&&w(P.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&w(P.sheenRoughnessMap.channel),specularMapUv:ft&&w(P.specularMap.channel),specularColorMapUv:ot&&w(P.specularColorMap.channel),specularIntensityMapUv:wt&&w(P.specularIntensityMap.channel),transmissionMapUv:j&&w(P.transmissionMap.channel),thicknessMapUv:Ae&&w(P.thicknessMap.channel),alphaMapUv:pe&&w(P.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(Ye||A),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:Q.isPoints===!0&&!!de.attributes.uv&&(Rt||pe),fog:!!ue,useFog:P.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Re,skinning:Q.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:N,morphTextureStride:$,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&z.length>0,shadowMapType:s.shadowMap.type,toneMapping:It,decodeVideoTexture:Rt&&P.map.isVideoTexture===!0&&Ct.getTransfer(P.map.colorSpace)===Pt,decodeVideoTextureEmissive:ct&&P.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(P.emissiveMap.colorSpace)===Pt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Hi,flipSided:P.side===kn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:at&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&P.extensions.multiDraw===!0||Je)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return Zt.vertexUv1s=p.has(1),Zt.vertexUv2s=p.has(2),Zt.vertexUv3s=p.has(3),p.clear(),Zt}function v(P){const R=[];if(P.shaderID?R.push(P.shaderID):(R.push(P.customVertexShaderID),R.push(P.customFragmentShaderID)),P.defines!==void 0)for(const z in P.defines)R.push(z),R.push(P.defines[z]);return P.isRawShaderMaterial===!1&&(D(R,P),I(R,P),R.push(s.outputColorSpace)),R.push(P.customProgramCacheKey),R.join()}function D(P,R){P.push(R.precision),P.push(R.outputColorSpace),P.push(R.envMapMode),P.push(R.envMapCubeUVHeight),P.push(R.mapUv),P.push(R.alphaMapUv),P.push(R.lightMapUv),P.push(R.aoMapUv),P.push(R.bumpMapUv),P.push(R.normalMapUv),P.push(R.displacementMapUv),P.push(R.emissiveMapUv),P.push(R.metalnessMapUv),P.push(R.roughnessMapUv),P.push(R.anisotropyMapUv),P.push(R.clearcoatMapUv),P.push(R.clearcoatNormalMapUv),P.push(R.clearcoatRoughnessMapUv),P.push(R.iridescenceMapUv),P.push(R.iridescenceThicknessMapUv),P.push(R.sheenColorMapUv),P.push(R.sheenRoughnessMapUv),P.push(R.specularMapUv),P.push(R.specularColorMapUv),P.push(R.specularIntensityMapUv),P.push(R.transmissionMapUv),P.push(R.thicknessMapUv),P.push(R.combine),P.push(R.fogExp2),P.push(R.sizeAttenuation),P.push(R.morphTargetsCount),P.push(R.morphAttributeCount),P.push(R.numDirLights),P.push(R.numPointLights),P.push(R.numSpotLights),P.push(R.numSpotLightMaps),P.push(R.numHemiLights),P.push(R.numRectAreaLights),P.push(R.numDirLightShadows),P.push(R.numPointLightShadows),P.push(R.numSpotLightShadows),P.push(R.numSpotLightShadowsWithMaps),P.push(R.numLightProbes),P.push(R.shadowMapType),P.push(R.toneMapping),P.push(R.numClippingPlanes),P.push(R.numClipIntersection),P.push(R.depthPacking)}function I(P,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),P.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),P.push(d.mask)}function C(P){const R=T[P.type];let z;if(R){const ne=yi[R];z=jx.clone(ne.uniforms)}else z=P.uniforms;return z}function k(P,R){let z;for(let ne=0,Q=g.length;ne<Q;ne++){const ue=g[ne];if(ue.cacheKey===R){z=ue,++z.usedTimes;break}}return z===void 0&&(z=new N1(s,R,P,l),g.push(z)),z}function O(P){if(--P.usedTimes===0){const R=g.indexOf(P);g[R]=g[g.length-1],g.pop(),P.destroy()}}function F(P){f.remove(P)}function G(){f.dispose()}return{getParameters:S,getProgramCacheKey:v,getUniforms:C,acquireProgram:k,releaseProgram:O,releaseShaderCache:F,programs:g,dispose:G}}function F1(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,f){s.get(u)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function O1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function rg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function sg(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(_,x,y,T,w,S){let v=s[e];return v===void 0?(v={id:_.id,object:_,geometry:x,material:y,groupOrder:T,renderOrder:_.renderOrder,z:w,group:S},s[e]=v):(v.id=_.id,v.object=_,v.geometry=x,v.material=y,v.groupOrder=T,v.renderOrder=_.renderOrder,v.z=w,v.group=S),e++,v}function d(_,x,y,T,w,S){const v=u(_,x,y,T,w,S);y.transmission>0?r.push(v):y.transparent===!0?a.push(v):t.push(v)}function f(_,x,y,T,w,S){const v=u(_,x,y,T,w,S);y.transmission>0?r.unshift(v):y.transparent===!0?a.unshift(v):t.unshift(v)}function p(_,x){t.length>1&&t.sort(_||O1),r.length>1&&r.sort(x||rg),a.length>1&&a.sort(x||rg)}function g(){for(let _=e,x=s.length;_<x;_++){const y=s[_];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:f,finish:g,sort:p}}function k1(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new sg,s.set(r,[u])):a>=l.length?(u=new sg,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function z1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new Tt};break;case"SpotLight":t={position:new X,direction:new X,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new X,halfWidth:new X,halfHeight:new X};break}return s[e.id]=t,t}}}function B1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let H1=0;function V1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function G1(s){const e=new z1,t=B1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)r.probe.push(new X);const a=new X,l=new Ot,u=new Ot;function d(p){let g=0,_=0,x=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let y=0,T=0,w=0,S=0,v=0,D=0,I=0,C=0,k=0,O=0,F=0;p.sort(V1);for(let P=0,R=p.length;P<R;P++){const z=p[P],ne=z.color,Q=z.intensity,ue=z.distance,de=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)g+=ne.r*Q,_+=ne.g*Q,x+=ne.b*Q;else if(z.isLightProbe){for(let ae=0;ae<9;ae++)r.probe[ae].addScaledVector(z.sh.coefficients[ae],Q);F++}else if(z.isDirectionalLight){const ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const ce=z.shadow,H=t.get(z);H.shadowIntensity=ce.intensity,H.shadowBias=ce.bias,H.shadowNormalBias=ce.normalBias,H.shadowRadius=ce.radius,H.shadowMapSize=ce.mapSize,r.directionalShadow[y]=H,r.directionalShadowMap[y]=de,r.directionalShadowMatrix[y]=z.shadow.matrix,D++}r.directional[y]=ae,y++}else if(z.isSpotLight){const ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(ne).multiplyScalar(Q),ae.distance=ue,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,r.spot[w]=ae;const ce=z.shadow;if(z.map&&(r.spotLightMap[k]=z.map,k++,ce.updateMatrices(z),z.castShadow&&O++),r.spotLightMatrix[w]=ce.matrix,z.castShadow){const H=t.get(z);H.shadowIntensity=ce.intensity,H.shadowBias=ce.bias,H.shadowNormalBias=ce.normalBias,H.shadowRadius=ce.radius,H.shadowMapSize=ce.mapSize,r.spotShadow[w]=H,r.spotShadowMap[w]=de,C++}w++}else if(z.isRectAreaLight){const ae=e.get(z);ae.color.copy(ne).multiplyScalar(Q),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),r.rectArea[S]=ae,S++}else if(z.isPointLight){const ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){const ce=z.shadow,H=t.get(z);H.shadowIntensity=ce.intensity,H.shadowBias=ce.bias,H.shadowNormalBias=ce.normalBias,H.shadowRadius=ce.radius,H.shadowMapSize=ce.mapSize,H.shadowCameraNear=ce.camera.near,H.shadowCameraFar=ce.camera.far,r.pointShadow[T]=H,r.pointShadowMap[T]=de,r.pointShadowMatrix[T]=z.shadow.matrix,I++}r.point[T]=ae,T++}else if(z.isHemisphereLight){const ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(Q),ae.groundColor.copy(z.groundColor).multiplyScalar(Q),r.hemi[v]=ae,v++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ne.LTC_FLOAT_1,r.rectAreaLTC2=Ne.LTC_FLOAT_2):(r.rectAreaLTC1=Ne.LTC_HALF_1,r.rectAreaLTC2=Ne.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=_,r.ambient[2]=x;const G=r.hash;(G.directionalLength!==y||G.pointLength!==T||G.spotLength!==w||G.rectAreaLength!==S||G.hemiLength!==v||G.numDirectionalShadows!==D||G.numPointShadows!==I||G.numSpotShadows!==C||G.numSpotMaps!==k||G.numLightProbes!==F)&&(r.directional.length=y,r.spot.length=w,r.rectArea.length=S,r.point.length=T,r.hemi.length=v,r.directionalShadow.length=D,r.directionalShadowMap.length=D,r.pointShadow.length=I,r.pointShadowMap.length=I,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=D,r.pointShadowMatrix.length=I,r.spotLightMatrix.length=C+k-O,r.spotLightMap.length=k,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=F,G.directionalLength=y,G.pointLength=T,G.spotLength=w,G.rectAreaLength=S,G.hemiLength=v,G.numDirectionalShadows=D,G.numPointShadows=I,G.numSpotShadows=C,G.numSpotMaps=k,G.numLightProbes=F,r.version=H1++)}function f(p,g){let _=0,x=0,y=0,T=0,w=0;const S=g.matrixWorldInverse;for(let v=0,D=p.length;v<D;v++){const I=p[v];if(I.isDirectionalLight){const C=r.directional[_];C.direction.setFromMatrixPosition(I.matrixWorld),a.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(S),_++}else if(I.isSpotLight){const C=r.spot[y];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(S),C.direction.setFromMatrixPosition(I.matrixWorld),a.setFromMatrixPosition(I.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(S),y++}else if(I.isRectAreaLight){const C=r.rectArea[T];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(S),u.identity(),l.copy(I.matrixWorld),l.premultiply(S),u.extractRotation(l),C.halfWidth.set(I.width*.5,0,0),C.halfHeight.set(0,I.height*.5,0),C.halfWidth.applyMatrix4(u),C.halfHeight.applyMatrix4(u),T++}else if(I.isPointLight){const C=r.point[x];C.position.setFromMatrixPosition(I.matrixWorld),C.position.applyMatrix4(S),x++}else if(I.isHemisphereLight){const C=r.hemi[w];C.direction.setFromMatrixPosition(I.matrixWorld),C.direction.transformDirection(S),w++}}}return{setup:d,setupView:f,state:r}}function og(s){const e=new G1(s),t=[],r=[];function a(g){p.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function d(){e.setup(t)}function f(g){e.setupView(t,g)}const p={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:p,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:u}}function W1(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new og(s),e.set(a,[d])):l>=u.length?(d=new og(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const j1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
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
}`;function q1(s,e,t){let r=new _h;const a=new qe,l=new qe,u=new Xt,d=new my({depthPacking:fx}),f=new gy,p={},g=t.maxTextureSize,_={[wr]:kn,[kn]:wr,[Hi]:Hi},x=new Ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:j1,fragmentShader:X1}),y=x.clone();y.defines.HORIZONTAL_PASS=1;const T=new Xn;T.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new En(T,x),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vg;let v=this.type;this.render=function(O,F,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||O.length===0)return;const P=s.getRenderTarget(),R=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),ne=s.state;ne.setBlending(Er),ne.buffers.color.setClear(1,1,1,1),ne.buffers.depth.setTest(!0),ne.setScissorTest(!1);const Q=v!==Bi&&this.type===Bi,ue=v===Bi&&this.type!==Bi;for(let de=0,ae=O.length;de<ae;de++){const ce=O[de],H=ce.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const oe=H.getFrameExtents();if(a.multiply(oe),l.copy(H.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(l.x=Math.floor(g/oe.x),a.x=l.x*oe.x,H.mapSize.x=l.x),a.y>g&&(l.y=Math.floor(g/oe.y),a.y=l.y*oe.y,H.mapSize.y=l.y)),H.map===null||Q===!0||ue===!0){const N=this.type!==Bi?{minFilter:fi,magFilter:fi}:{};H.map!==null&&H.map.dispose(),H.map=new Qr(a.x,a.y,N),H.map.texture.name=ce.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const se=H.getViewportCount();for(let N=0;N<se;N++){const $=H.getViewport(N);u.set(l.x*$.x,l.y*$.y,l.x*$.z,l.y*$.w),ne.viewport(u),H.updateMatrices(ce,N),r=H.getFrustum(),C(F,G,H.camera,ce,this.type)}H.isPointLightShadow!==!0&&this.type===Bi&&D(H,G),H.needsUpdate=!1}v=this.type,S.needsUpdate=!1,s.setRenderTarget(P,R,z)};function D(O,F){const G=e.update(w);x.defines.VSM_SAMPLES!==O.blurSamples&&(x.defines.VSM_SAMPLES=O.blurSamples,y.defines.VSM_SAMPLES=O.blurSamples,x.needsUpdate=!0,y.needsUpdate=!0),O.mapPass===null&&(O.mapPass=new Qr(a.x,a.y)),x.uniforms.shadow_pass.value=O.map.texture,x.uniforms.resolution.value=O.mapSize,x.uniforms.radius.value=O.radius,s.setRenderTarget(O.mapPass),s.clear(),s.renderBufferDirect(F,null,G,x,w,null),y.uniforms.shadow_pass.value=O.mapPass.texture,y.uniforms.resolution.value=O.mapSize,y.uniforms.radius.value=O.radius,s.setRenderTarget(O.map),s.clear(),s.renderBufferDirect(F,null,G,y,w,null)}function I(O,F,G,P){let R=null;const z=G.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(z!==void 0)R=z;else if(R=G.isPointLight===!0?f:d,s.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const ne=R.uuid,Q=F.uuid;let ue=p[ne];ue===void 0&&(ue={},p[ne]=ue);let de=ue[Q];de===void 0&&(de=R.clone(),ue[Q]=de,F.addEventListener("dispose",k)),R=de}if(R.visible=F.visible,R.wireframe=F.wireframe,P===Bi?R.side=F.shadowSide!==null?F.shadowSide:F.side:R.side=F.shadowSide!==null?F.shadowSide:_[F.side],R.alphaMap=F.alphaMap,R.alphaTest=F.alphaTest,R.map=F.map,R.clipShadows=F.clipShadows,R.clippingPlanes=F.clippingPlanes,R.clipIntersection=F.clipIntersection,R.displacementMap=F.displacementMap,R.displacementScale=F.displacementScale,R.displacementBias=F.displacementBias,R.wireframeLinewidth=F.wireframeLinewidth,R.linewidth=F.linewidth,G.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const ne=s.properties.get(R);ne.light=G}return R}function C(O,F,G,P,R){if(O.visible===!1)return;if(O.layers.test(F.layers)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&R===Bi)&&(!O.frustumCulled||r.intersectsObject(O))){O.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,O.matrixWorld);const Q=e.update(O),ue=O.material;if(Array.isArray(ue)){const de=Q.groups;for(let ae=0,ce=de.length;ae<ce;ae++){const H=de[ae],oe=ue[H.materialIndex];if(oe&&oe.visible){const se=I(O,oe,P,R);O.onBeforeShadow(s,O,F,G,Q,se,H),s.renderBufferDirect(G,null,Q,se,O,H),O.onAfterShadow(s,O,F,G,Q,se,H)}}}else if(ue.visible){const de=I(O,ue,P,R);O.onBeforeShadow(s,O,F,G,Q,de,null),s.renderBufferDirect(G,null,Q,de,O,null),O.onAfterShadow(s,O,F,G,Q,de,null)}}const ne=O.children;for(let Q=0,ue=ne.length;Q<ue;Q++)C(ne[Q],F,G,P,R)}function k(O){O.target.removeEventListener("dispose",k);for(const G in p){const P=p[G],R=O.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}const Y1={[_d]:vd,[xd]:Md,[yd]:Ed,[qs]:Sd,[vd]:_d,[Md]:xd,[Ed]:yd,[Sd]:qs};function $1(s,e){function t(){let j=!1;const Ae=new Xt;let le=null;const pe=new Xt(0,0,0,0);return{setMask:function(Ie){le!==Ie&&!j&&(s.colorMask(Ie,Ie,Ie,Ie),le=Ie)},setLocked:function(Ie){j=Ie},setClear:function(Ie,De,at,It,Zt){Zt===!0&&(Ie*=It,De*=It,at*=It),Ae.set(Ie,De,at,It),pe.equals(Ae)===!1&&(s.clearColor(Ie,De,at,It),pe.copy(Ae))},reset:function(){j=!1,le=null,pe.set(-1,0,0,0)}}}function r(){let j=!1,Ae=!1,le=null,pe=null,Ie=null;return{setReversed:function(De){if(Ae!==De){const at=e.get("EXT_clip_control");Ae?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);const It=Ie;Ie=null,this.setClear(It)}Ae=De},getReversed:function(){return Ae},setTest:function(De){De?me(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(De){le!==De&&!j&&(s.depthMask(De),le=De)},setFunc:function(De){if(Ae&&(De=Y1[De]),pe!==De){switch(De){case _d:s.depthFunc(s.NEVER);break;case vd:s.depthFunc(s.ALWAYS);break;case xd:s.depthFunc(s.LESS);break;case qs:s.depthFunc(s.LEQUAL);break;case yd:s.depthFunc(s.EQUAL);break;case Sd:s.depthFunc(s.GEQUAL);break;case Md:s.depthFunc(s.GREATER);break;case Ed:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=De}},setLocked:function(De){j=De},setClear:function(De){Ie!==De&&(Ae&&(De=1-De),s.clearDepth(De),Ie=De)},reset:function(){j=!1,le=null,pe=null,Ie=null,Ae=!1}}}function a(){let j=!1,Ae=null,le=null,pe=null,Ie=null,De=null,at=null,It=null,Zt=null;return{setTest:function(St){j||(St?me(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(St){Ae!==St&&!j&&(s.stencilMask(St),Ae=St)},setFunc:function(St,bn,Tn){(le!==St||pe!==bn||Ie!==Tn)&&(s.stencilFunc(St,bn,Tn),le=St,pe=bn,Ie=Tn)},setOp:function(St,bn,Tn){(De!==St||at!==bn||It!==Tn)&&(s.stencilOp(St,bn,Tn),De=St,at=bn,It=Tn)},setLocked:function(St){j=St},setClear:function(St){Zt!==St&&(s.clearStencil(St),Zt=St)},reset:function(){j=!1,Ae=null,le=null,pe=null,Ie=null,De=null,at=null,It=null,Zt=null}}}const l=new t,u=new r,d=new a,f=new WeakMap,p=new WeakMap;let g={},_={},x=new WeakMap,y=[],T=null,w=!1,S=null,v=null,D=null,I=null,C=null,k=null,O=null,F=new Tt(0,0,0),G=0,P=!1,R=null,z=null,ne=null,Q=null,ue=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,ce=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(H)[1]),ae=ce>=1):H.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ae=ce>=2);let oe=null,se={};const N=s.getParameter(s.SCISSOR_BOX),$=s.getParameter(s.VIEWPORT),Ce=new Xt().fromArray(N),J=new Xt().fromArray($);function he(j,Ae,le,pe){const Ie=new Uint8Array(4),De=s.createTexture();s.bindTexture(j,De),s.texParameteri(j,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(j,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let at=0;at<le;at++)j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?s.texImage3D(Ae,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(Ae+at,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return De}const xe={};xe[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),xe[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),xe[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),me(s.DEPTH_TEST),u.setFunc(qs),Ke(!1),Ye(nm),me(s.CULL_FACE),V(Er);function me(j){g[j]!==!0&&(s.enable(j),g[j]=!0)}function Re(j){g[j]!==!1&&(s.disable(j),g[j]=!1)}function Le(j,Ae){return _[j]!==Ae?(s.bindFramebuffer(j,Ae),_[j]=Ae,j===s.DRAW_FRAMEBUFFER&&(_[s.FRAMEBUFFER]=Ae),j===s.FRAMEBUFFER&&(_[s.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Je(j,Ae){let le=y,pe=!1;if(j){le=x.get(Ae),le===void 0&&(le=[],x.set(Ae,le));const Ie=j.textures;if(le.length!==Ie.length||le[0]!==s.COLOR_ATTACHMENT0){for(let De=0,at=Ie.length;De<at;De++)le[De]=s.COLOR_ATTACHMENT0+De;le.length=Ie.length,pe=!0}}else le[0]!==s.BACK&&(le[0]=s.BACK,pe=!0);pe&&s.drawBuffers(le)}function Rt(j){return T!==j?(s.useProgram(j),T=j,!0):!1}const mt={[Yr]:s.FUNC_ADD,[z0]:s.FUNC_SUBTRACT,[B0]:s.FUNC_REVERSE_SUBTRACT};mt[H0]=s.MIN,mt[V0]=s.MAX;const bt={[G0]:s.ZERO,[W0]:s.ONE,[j0]:s.SRC_COLOR,[md]:s.SRC_ALPHA,[Z0]:s.SRC_ALPHA_SATURATE,[$0]:s.DST_COLOR,[q0]:s.DST_ALPHA,[X0]:s.ONE_MINUS_SRC_COLOR,[gd]:s.ONE_MINUS_SRC_ALPHA,[K0]:s.ONE_MINUS_DST_COLOR,[Y0]:s.ONE_MINUS_DST_ALPHA,[J0]:s.CONSTANT_COLOR,[Q0]:s.ONE_MINUS_CONSTANT_COLOR,[ex]:s.CONSTANT_ALPHA,[tx]:s.ONE_MINUS_CONSTANT_ALPHA};function V(j,Ae,le,pe,Ie,De,at,It,Zt,St){if(j===Er){w===!0&&(Re(s.BLEND),w=!1);return}if(w===!1&&(me(s.BLEND),w=!0),j!==k0){if(j!==S||St!==P){if((v!==Yr||C!==Yr)&&(s.blendEquation(s.FUNC_ADD),v=Yr,C=Yr),St)switch(j){case Ws:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case im:s.blendFunc(s.ONE,s.ONE);break;case rm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sm:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Ws:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case im:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case rm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sm:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}D=null,I=null,k=null,O=null,F.set(0,0,0),G=0,S=j,P=St}return}Ie=Ie||Ae,De=De||le,at=at||pe,(Ae!==v||Ie!==C)&&(s.blendEquationSeparate(mt[Ae],mt[Ie]),v=Ae,C=Ie),(le!==D||pe!==I||De!==k||at!==O)&&(s.blendFuncSeparate(bt[le],bt[pe],bt[De],bt[at]),D=le,I=pe,k=De,O=at),(It.equals(F)===!1||Zt!==G)&&(s.blendColor(It.r,It.g,It.b,Zt),F.copy(It),G=Zt),S=j,P=!1}function rn(j,Ae){j.side===Hi?Re(s.CULL_FACE):me(s.CULL_FACE);let le=j.side===kn;Ae&&(le=!le),Ke(le),j.blending===Ws&&j.transparent===!1?V(Er):V(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),u.setFunc(j.depthFunc),u.setTest(j.depthTest),u.setMask(j.depthWrite),l.setMask(j.colorWrite);const pe=j.stencilWrite;d.setTest(pe),pe&&(d.setMask(j.stencilWriteMask),d.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),d.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),ct(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?me(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ke(j){R!==j&&(j?s.frontFace(s.CW):s.frontFace(s.CCW),R=j)}function Ye(j){j!==U0?(me(s.CULL_FACE),j!==z&&(j===nm?s.cullFace(s.BACK):j===F0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),z=j}function Ue(j){j!==ne&&(ae&&s.lineWidth(j),ne=j)}function ct(j,Ae,le){j?(me(s.POLYGON_OFFSET_FILL),(Q!==Ae||ue!==le)&&(s.polygonOffset(Ae,le),Q=Ae,ue=le)):Re(s.POLYGON_OFFSET_FILL)}function Ve(j){j?me(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function L(j){j===void 0&&(j=s.TEXTURE0+de-1),oe!==j&&(s.activeTexture(j),oe=j)}function A(j,Ae,le){le===void 0&&(oe===null?le=s.TEXTURE0+de-1:le=oe);let pe=se[le];pe===void 0&&(pe={type:void 0,texture:void 0},se[le]=pe),(pe.type!==j||pe.texture!==Ae)&&(oe!==le&&(s.activeTexture(le),oe=le),s.bindTexture(j,Ae||xe[j]),pe.type=j,pe.texture=Ae)}function te(){const j=se[oe];j!==void 0&&j.type!==void 0&&(s.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function ge(){try{s.compressedTexImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{s.compressedTexImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{s.texSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Be(){try{s.texSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ut(){try{s.texStorage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Me(){try{s.texStorage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ze(){try{s.texImage2D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Qe(){try{s.texImage3D.apply(s,arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function et(j){Ce.equals(j)===!1&&(s.scissor(j.x,j.y,j.z,j.w),Ce.copy(j))}function Fe(j){J.equals(j)===!1&&(s.viewport(j.x,j.y,j.z,j.w),J.copy(j))}function ft(j,Ae){let le=p.get(Ae);le===void 0&&(le=new WeakMap,p.set(Ae,le));let pe=le.get(j);pe===void 0&&(pe=s.getUniformBlockIndex(Ae,j.name),le.set(j,pe))}function ot(j,Ae){const pe=p.get(Ae).get(j);f.get(Ae)!==pe&&(s.uniformBlockBinding(Ae,pe,j.__bindingPointIndex),f.set(Ae,pe))}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},oe=null,se={},_={},x=new WeakMap,y=[],T=null,w=!1,S=null,v=null,D=null,I=null,C=null,k=null,O=null,F=new Tt(0,0,0),G=0,P=!1,R=null,z=null,ne=null,Q=null,ue=null,Ce.set(0,0,s.canvas.width,s.canvas.height),J.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:me,disable:Re,bindFramebuffer:Le,drawBuffers:Je,useProgram:Rt,setBlending:V,setMaterial:rn,setFlipSided:Ke,setCullFace:Ye,setLineWidth:Ue,setPolygonOffset:ct,setScissorTest:Ve,activeTexture:L,bindTexture:A,unbindTexture:te,compressedTexImage2D:ge,compressedTexImage3D:_e,texImage2D:ze,texImage3D:Qe,updateUBOMapping:ft,uniformBlockBinding:ot,texStorage2D:ut,texStorage3D:Me,texSubImage2D:fe,texSubImage3D:Be,compressedTexSubImage2D:Te,compressedTexSubImage3D:be,scissor:et,viewport:Fe,reset:wt}}function K1(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new qe,g=new WeakMap;let _;const x=new WeakMap;let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(L,A){return y?new OffscreenCanvas(L,A):Bl("canvas")}function w(L,A,te){let ge=1;const _e=Ve(L);if((_e.width>te||_e.height>te)&&(ge=te/Math.max(_e.width,_e.height)),ge<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const fe=Math.floor(ge*_e.width),Be=Math.floor(ge*_e.height);_===void 0&&(_=T(fe,Be));const Te=A?T(fe,Be):_;return Te.width=fe,Te.height=Be,Te.getContext("2d").drawImage(L,0,0,fe,Be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+fe+"x"+Be+")."),Te}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),L;return L}function S(L){return L.generateMipmaps}function v(L){s.generateMipmap(L)}function D(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function I(L,A,te,ge,_e=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let fe=A;if(A===s.RED&&(te===s.FLOAT&&(fe=s.R32F),te===s.HALF_FLOAT&&(fe=s.R16F),te===s.UNSIGNED_BYTE&&(fe=s.R8)),A===s.RED_INTEGER&&(te===s.UNSIGNED_BYTE&&(fe=s.R8UI),te===s.UNSIGNED_SHORT&&(fe=s.R16UI),te===s.UNSIGNED_INT&&(fe=s.R32UI),te===s.BYTE&&(fe=s.R8I),te===s.SHORT&&(fe=s.R16I),te===s.INT&&(fe=s.R32I)),A===s.RG&&(te===s.FLOAT&&(fe=s.RG32F),te===s.HALF_FLOAT&&(fe=s.RG16F),te===s.UNSIGNED_BYTE&&(fe=s.RG8)),A===s.RG_INTEGER&&(te===s.UNSIGNED_BYTE&&(fe=s.RG8UI),te===s.UNSIGNED_SHORT&&(fe=s.RG16UI),te===s.UNSIGNED_INT&&(fe=s.RG32UI),te===s.BYTE&&(fe=s.RG8I),te===s.SHORT&&(fe=s.RG16I),te===s.INT&&(fe=s.RG32I)),A===s.RGB_INTEGER&&(te===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),te===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),te===s.UNSIGNED_INT&&(fe=s.RGB32UI),te===s.BYTE&&(fe=s.RGB8I),te===s.SHORT&&(fe=s.RGB16I),te===s.INT&&(fe=s.RGB32I)),A===s.RGBA_INTEGER&&(te===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),te===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),te===s.UNSIGNED_INT&&(fe=s.RGBA32UI),te===s.BYTE&&(fe=s.RGBA8I),te===s.SHORT&&(fe=s.RGBA16I),te===s.INT&&(fe=s.RGBA32I)),A===s.RGB&&te===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),A===s.RGBA){const Be=_e?kl:Ct.getTransfer(ge);te===s.FLOAT&&(fe=s.RGBA32F),te===s.HALF_FLOAT&&(fe=s.RGBA16F),te===s.UNSIGNED_BYTE&&(fe=Be===Pt?s.SRGB8_ALPHA8:s.RGBA8),te===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),te===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function C(L,A){let te;return L?A===null||A===Jr||A===Ks?te=s.DEPTH24_STENCIL8:A===Vi?te=s.DEPTH32F_STENCIL8:A===jo&&(te=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Jr||A===Ks?te=s.DEPTH_COMPONENT24:A===Vi?te=s.DEPTH_COMPONENT32F:A===jo&&(te=s.DEPTH_COMPONENT16),te}function k(L,A){return S(L)===!0||L.isFramebufferTexture&&L.minFilter!==fi&&L.minFilter!==Si?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function O(L){const A=L.target;A.removeEventListener("dispose",O),G(A),A.isVideoTexture&&g.delete(A)}function F(L){const A=L.target;A.removeEventListener("dispose",F),R(A)}function G(L){const A=r.get(L);if(A.__webglInit===void 0)return;const te=L.source,ge=x.get(te);if(ge){const _e=ge[A.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&P(L),Object.keys(ge).length===0&&x.delete(te)}r.remove(L)}function P(L){const A=r.get(L);s.deleteTexture(A.__webglTexture);const te=L.source,ge=x.get(te);delete ge[A.__cacheKey],u.memory.textures--}function R(L){const A=r.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),r.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(A.__webglFramebuffer[ge]))for(let _e=0;_e<A.__webglFramebuffer[ge].length;_e++)s.deleteFramebuffer(A.__webglFramebuffer[ge][_e]);else s.deleteFramebuffer(A.__webglFramebuffer[ge]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ge])}else{if(Array.isArray(A.__webglFramebuffer))for(let ge=0;ge<A.__webglFramebuffer.length;ge++)s.deleteFramebuffer(A.__webglFramebuffer[ge]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ge=0;ge<A.__webglColorRenderbuffer.length;ge++)A.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ge]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const te=L.textures;for(let ge=0,_e=te.length;ge<_e;ge++){const fe=r.get(te[ge]);fe.__webglTexture&&(s.deleteTexture(fe.__webglTexture),u.memory.textures--),r.remove(te[ge])}r.remove(L)}let z=0;function ne(){z=0}function Q(){const L=z;return L>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+a.maxTextures),z+=1,L}function ue(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function de(L,A){const te=r.get(L);if(L.isVideoTexture&&Ue(L),L.isRenderTargetTexture===!1&&L.version>0&&te.__version!==L.version){const ge=L.image;if(ge===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(te,L,A);return}}t.bindTexture(s.TEXTURE_2D,te.__webglTexture,s.TEXTURE0+A)}function ae(L,A){const te=r.get(L);if(L.version>0&&te.__version!==L.version){J(te,L,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,te.__webglTexture,s.TEXTURE0+A)}function ce(L,A){const te=r.get(L);if(L.version>0&&te.__version!==L.version){J(te,L,A);return}t.bindTexture(s.TEXTURE_3D,te.__webglTexture,s.TEXTURE0+A)}function H(L,A){const te=r.get(L);if(L.version>0&&te.__version!==L.version){he(te,L,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,te.__webglTexture,s.TEXTURE0+A)}const oe={[Ad]:s.REPEAT,[Kr]:s.CLAMP_TO_EDGE,[Cd]:s.MIRRORED_REPEAT},se={[fi]:s.NEAREST,[dx]:s.NEAREST_MIPMAP_NEAREST,[rl]:s.NEAREST_MIPMAP_LINEAR,[Si]:s.LINEAR,[Du]:s.LINEAR_MIPMAP_NEAREST,[Zr]:s.LINEAR_MIPMAP_LINEAR},N={[mx]:s.NEVER,[Sx]:s.ALWAYS,[gx]:s.LESS,[Dg]:s.LEQUAL,[_x]:s.EQUAL,[yx]:s.GEQUAL,[vx]:s.GREATER,[xx]:s.NOTEQUAL};function $(L,A){if(A.type===Vi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Si||A.magFilter===Du||A.magFilter===rl||A.magFilter===Zr||A.minFilter===Si||A.minFilter===Du||A.minFilter===rl||A.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,oe[A.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,oe[A.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,oe[A.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,se[A.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,se[A.minFilter]),A.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,N[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===fi||A.minFilter!==rl&&A.minFilter!==Zr||A.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ce(L,A){let te=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",O));const ge=A.source;let _e=x.get(ge);_e===void 0&&(_e={},x.set(ge,_e));const fe=ue(A);if(fe!==L.__cacheKey){_e[fe]===void 0&&(_e[fe]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,te=!0),_e[fe].usedTimes++;const Be=_e[L.__cacheKey];Be!==void 0&&(_e[L.__cacheKey].usedTimes--,Be.usedTimes===0&&P(A)),L.__cacheKey=fe,L.__webglTexture=_e[fe].texture}return te}function J(L,A,te){let ge=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ge=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ge=s.TEXTURE_3D);const _e=Ce(L,A),fe=A.source;t.bindTexture(ge,L.__webglTexture,s.TEXTURE0+te);const Be=r.get(fe);if(fe.version!==Be.__version||_e===!0){t.activeTexture(s.TEXTURE0+te);const Te=Ct.getPrimaries(Ct.workingColorSpace),be=A.colorSpace===Mr?null:Ct.getPrimaries(A.colorSpace),ut=A.colorSpace===Mr||Te===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Me=w(A.image,!1,a.maxTextureSize);Me=ct(A,Me);const ze=l.convert(A.format,A.colorSpace),Qe=l.convert(A.type);let et=I(A.internalFormat,ze,Qe,A.colorSpace,A.isVideoTexture);$(ge,A);let Fe;const ft=A.mipmaps,ot=A.isVideoTexture!==!0,wt=Be.__version===void 0||_e===!0,j=fe.dataReady,Ae=k(A,Me);if(A.isDepthTexture)et=C(A.format===Zs,A.type),wt&&(ot?t.texStorage2D(s.TEXTURE_2D,1,et,Me.width,Me.height):t.texImage2D(s.TEXTURE_2D,0,et,Me.width,Me.height,0,ze,Qe,null));else if(A.isDataTexture)if(ft.length>0){ot&&wt&&t.texStorage2D(s.TEXTURE_2D,Ae,et,ft[0].width,ft[0].height);for(let le=0,pe=ft.length;le<pe;le++)Fe=ft[le],ot?j&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Fe.width,Fe.height,ze,Qe,Fe.data):t.texImage2D(s.TEXTURE_2D,le,et,Fe.width,Fe.height,0,ze,Qe,Fe.data);A.generateMipmaps=!1}else ot?(wt&&t.texStorage2D(s.TEXTURE_2D,Ae,et,Me.width,Me.height),j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Me.width,Me.height,ze,Qe,Me.data)):t.texImage2D(s.TEXTURE_2D,0,et,Me.width,Me.height,0,ze,Qe,Me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ot&&wt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,et,ft[0].width,ft[0].height,Me.depth);for(let le=0,pe=ft.length;le<pe;le++)if(Fe=ft[le],A.format!==hi)if(ze!==null)if(ot){if(j)if(A.layerUpdates.size>0){const Ie=Fm(Fe.width,Fe.height,A.format,A.type);for(const De of A.layerUpdates){const at=Fe.data.subarray(De*Ie/Fe.data.BYTES_PER_ELEMENT,(De+1)*Ie/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,De,Fe.width,Fe.height,1,ze,at)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,Fe.width,Fe.height,Me.depth,ze,Fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,et,Fe.width,Fe.height,Me.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?j&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,Fe.width,Fe.height,Me.depth,ze,Qe,Fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,et,Fe.width,Fe.height,Me.depth,0,ze,Qe,Fe.data)}else{ot&&wt&&t.texStorage2D(s.TEXTURE_2D,Ae,et,ft[0].width,ft[0].height);for(let le=0,pe=ft.length;le<pe;le++)Fe=ft[le],A.format!==hi?ze!==null?ot?j&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,Fe.width,Fe.height,ze,Fe.data):t.compressedTexImage2D(s.TEXTURE_2D,le,et,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?j&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,Fe.width,Fe.height,ze,Qe,Fe.data):t.texImage2D(s.TEXTURE_2D,le,et,Fe.width,Fe.height,0,ze,Qe,Fe.data)}else if(A.isDataArrayTexture)if(ot){if(wt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ae,et,Me.width,Me.height,Me.depth),j)if(A.layerUpdates.size>0){const le=Fm(Me.width,Me.height,A.format,A.type);for(const pe of A.layerUpdates){const Ie=Me.data.subarray(pe*le/Me.data.BYTES_PER_ELEMENT,(pe+1)*le/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,pe,Me.width,Me.height,1,ze,Qe,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,ze,Qe,Me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,et,Me.width,Me.height,Me.depth,0,ze,Qe,Me.data);else if(A.isData3DTexture)ot?(wt&&t.texStorage3D(s.TEXTURE_3D,Ae,et,Me.width,Me.height,Me.depth),j&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,ze,Qe,Me.data)):t.texImage3D(s.TEXTURE_3D,0,et,Me.width,Me.height,Me.depth,0,ze,Qe,Me.data);else if(A.isFramebufferTexture){if(wt)if(ot)t.texStorage2D(s.TEXTURE_2D,Ae,et,Me.width,Me.height);else{let le=Me.width,pe=Me.height;for(let Ie=0;Ie<Ae;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,et,le,pe,0,ze,Qe,null),le>>=1,pe>>=1}}else if(ft.length>0){if(ot&&wt){const le=Ve(ft[0]);t.texStorage2D(s.TEXTURE_2D,Ae,et,le.width,le.height)}for(let le=0,pe=ft.length;le<pe;le++)Fe=ft[le],ot?j&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,ze,Qe,Fe):t.texImage2D(s.TEXTURE_2D,le,et,ze,Qe,Fe);A.generateMipmaps=!1}else if(ot){if(wt){const le=Ve(Me);t.texStorage2D(s.TEXTURE_2D,Ae,et,le.width,le.height)}j&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ze,Qe,Me)}else t.texImage2D(s.TEXTURE_2D,0,et,ze,Qe,Me);S(A)&&v(ge),Be.__version=fe.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function he(L,A,te){if(A.image.length!==6)return;const ge=Ce(L,A),_e=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+te);const fe=r.get(_e);if(_e.version!==fe.__version||ge===!0){t.activeTexture(s.TEXTURE0+te);const Be=Ct.getPrimaries(Ct.workingColorSpace),Te=A.colorSpace===Mr?null:Ct.getPrimaries(A.colorSpace),be=A.colorSpace===Mr||Be===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);const ut=A.isCompressedTexture||A.image[0].isCompressedTexture,Me=A.image[0]&&A.image[0].isDataTexture,ze=[];for(let pe=0;pe<6;pe++)!ut&&!Me?ze[pe]=w(A.image[pe],!0,a.maxCubemapSize):ze[pe]=Me?A.image[pe].image:A.image[pe],ze[pe]=ct(A,ze[pe]);const Qe=ze[0],et=l.convert(A.format,A.colorSpace),Fe=l.convert(A.type),ft=I(A.internalFormat,et,Fe,A.colorSpace),ot=A.isVideoTexture!==!0,wt=fe.__version===void 0||ge===!0,j=_e.dataReady;let Ae=k(A,Qe);$(s.TEXTURE_CUBE_MAP,A);let le;if(ut){ot&&wt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,ft,Qe.width,Qe.height);for(let pe=0;pe<6;pe++){le=ze[pe].mipmaps;for(let Ie=0;Ie<le.length;Ie++){const De=le[Ie];A.format!==hi?et!==null?ot?j&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie,0,0,De.width,De.height,et,De.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie,ft,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie,0,0,De.width,De.height,et,Fe,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie,ft,De.width,De.height,0,et,Fe,De.data)}}}else{if(le=A.mipmaps,ot&&wt){le.length>0&&Ae++;const pe=Ve(ze[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ae,ft,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Me){ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ze[pe].width,ze[pe].height,et,Fe,ze[pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,ze[pe].width,ze[pe].height,0,et,Fe,ze[pe].data);for(let Ie=0;Ie<le.length;Ie++){const at=le[Ie].image[pe].image;ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie+1,0,0,at.width,at.height,et,Fe,at.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie+1,ft,at.width,at.height,0,et,Fe,at.data)}}else{ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,et,Fe,ze[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,et,Fe,ze[pe]);for(let Ie=0;Ie<le.length;Ie++){const De=le[Ie];ot?j&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie+1,0,0,et,Fe,De.image[pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie+1,ft,et,Fe,De.image[pe])}}}S(A)&&v(s.TEXTURE_CUBE_MAP),fe.__version=_e.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function xe(L,A,te,ge,_e,fe){const Be=l.convert(te.format,te.colorSpace),Te=l.convert(te.type),be=I(te.internalFormat,Be,Te,te.colorSpace),ut=r.get(A),Me=r.get(te);if(Me.__renderTarget=A,!ut.__hasExternalTextures){const ze=Math.max(1,A.width>>fe),Qe=Math.max(1,A.height>>fe);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,fe,be,ze,Qe,A.depth,0,Be,Te,null):t.texImage2D(_e,fe,be,ze,Qe,0,Be,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),Ye(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ge,_e,Me.__webglTexture,0,Ke(A)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ge,_e,Me.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(L,A,te){if(s.bindRenderbuffer(s.RENDERBUFFER,L),A.depthBuffer){const ge=A.depthTexture,_e=ge&&ge.isDepthTexture?ge.type:null,fe=C(A.stencilBuffer,_e),Be=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=Ke(A);Ye(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,fe,A.width,A.height):te?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,fe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Be,s.RENDERBUFFER,L)}else{const ge=A.textures;for(let _e=0;_e<ge.length;_e++){const fe=ge[_e],Be=l.convert(fe.format,fe.colorSpace),Te=l.convert(fe.type),be=I(fe.internalFormat,Be,Te,fe.colorSpace),ut=Ke(A);te&&Ye(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ut,be,A.width,A.height):Ye(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ut,be,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,be,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Re(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=r.get(A.depthTexture);ge.__renderTarget=A,(!ge.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),de(A.depthTexture,0);const _e=ge.__webglTexture,fe=Ke(A);if(A.depthTexture.format===js)Ye(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,_e,0);else if(A.depthTexture.format===Zs)Ye(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,_e,0);else throw new Error("Unknown depthTexture format")}function Le(L){const A=r.get(L),te=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const ge=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ge){const _e=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ge.removeEventListener("dispose",_e)};ge.addEventListener("dispose",_e),A.__depthDisposeCallback=_e}A.__boundDepthTexture=ge}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(te)throw new Error("target.depthTexture not supported in Cube render targets");Re(A.__webglFramebuffer,L)}else if(te){A.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ge]),A.__webglDepthbuffer[ge]===void 0)A.__webglDepthbuffer[ge]=s.createRenderbuffer(),me(A.__webglDepthbuffer[ge],L,!1);else{const _e=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer[ge];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),me(A.__webglDepthbuffer,L,!1);else{const ge=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_e=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,_e),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,_e)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Je(L,A,te){const ge=r.get(L);A!==void 0&&xe(ge.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),te!==void 0&&Le(L)}function Rt(L){const A=L.texture,te=r.get(L),ge=r.get(A);L.addEventListener("dispose",F);const _e=L.textures,fe=L.isWebGLCubeRenderTarget===!0,Be=_e.length>1;if(Be||(ge.__webglTexture===void 0&&(ge.__webglTexture=s.createTexture()),ge.__version=A.version,u.memory.textures++),fe){te.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer[Te]=[];for(let be=0;be<A.mipmaps.length;be++)te.__webglFramebuffer[Te][be]=s.createFramebuffer()}else te.__webglFramebuffer[Te]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){te.__webglFramebuffer=[];for(let Te=0;Te<A.mipmaps.length;Te++)te.__webglFramebuffer[Te]=s.createFramebuffer()}else te.__webglFramebuffer=s.createFramebuffer();if(Be)for(let Te=0,be=_e.length;Te<be;Te++){const ut=r.get(_e[Te]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),u.memory.textures++)}if(L.samples>0&&Ye(L)===!1){te.__webglMultisampledFramebuffer=s.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let Te=0;Te<_e.length;Te++){const be=_e[Te];te.__webglColorRenderbuffer[Te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,te.__webglColorRenderbuffer[Te]);const ut=l.convert(be.format,be.colorSpace),Me=l.convert(be.type),ze=I(be.internalFormat,ut,Me,be.colorSpace,L.isXRRenderTarget===!0),Qe=Ke(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Qe,ze,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,te.__webglColorRenderbuffer[Te])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(te.__webglDepthRenderbuffer=s.createRenderbuffer(),me(te.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,ge.__webglTexture),$(s.TEXTURE_CUBE_MAP,A);for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)xe(te.__webglFramebuffer[Te][be],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,be);else xe(te.__webglFramebuffer[Te],L,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);S(A)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Be){for(let Te=0,be=_e.length;Te<be;Te++){const ut=_e[Te],Me=r.get(ut);t.bindTexture(s.TEXTURE_2D,Me.__webglTexture),$(s.TEXTURE_2D,ut),xe(te.__webglFramebuffer,L,ut,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,0),S(ut)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let Te=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,ge.__webglTexture),$(Te,A),A.mipmaps&&A.mipmaps.length>0)for(let be=0;be<A.mipmaps.length;be++)xe(te.__webglFramebuffer[be],L,A,s.COLOR_ATTACHMENT0,Te,be);else xe(te.__webglFramebuffer,L,A,s.COLOR_ATTACHMENT0,Te,0);S(A)&&v(Te),t.unbindTexture()}L.depthBuffer&&Le(L)}function mt(L){const A=L.textures;for(let te=0,ge=A.length;te<ge;te++){const _e=A[te];if(S(_e)){const fe=D(L),Be=r.get(_e).__webglTexture;t.bindTexture(fe,Be),v(fe),t.unbindTexture()}}}const bt=[],V=[];function rn(L){if(L.samples>0){if(Ye(L)===!1){const A=L.textures,te=L.width,ge=L.height;let _e=s.COLOR_BUFFER_BIT;const fe=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Be=r.get(L),Te=A.length>1;if(Te)for(let be=0;be<A.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let be=0;be<A.length;be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),Te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Be.__webglColorRenderbuffer[be]);const ut=r.get(A[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ut,0)}s.blitFramebuffer(0,0,te,ge,0,0,te,ge,_e,s.NEAREST),f===!0&&(bt.length=0,V.length=0,bt.push(s.COLOR_ATTACHMENT0+be),L.depthBuffer&&L.resolveDepthBuffer===!1&&(bt.push(fe),V.push(fe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,V)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Te)for(let be=0;be<A.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,Be.__webglColorRenderbuffer[be]);const ut=r.get(A[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Be.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,ut,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&f){const A=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ke(L){return Math.min(a.maxSamples,L.samples)}function Ye(L){const A=r.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ue(L){const A=u.render.frame;g.get(L)!==A&&(g.set(L,A),L.update())}function ct(L,A){const te=L.colorSpace,ge=L.format,_e=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||te!==Js&&te!==Mr&&(Ct.getTransfer(te)===Pt?(ge!==hi||_e!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",te)),A}function Ve(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=Q,this.resetTextureUnits=ne,this.setTexture2D=de,this.setTexture2DArray=ae,this.setTexture3D=ce,this.setTextureCube=H,this.rebindTextures=Je,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ye}function Z1(s,e){function t(r,a=Mr){let l;const u=Ct.getTransfer(a);if(r===ji)return s.UNSIGNED_BYTE;if(r===uh)return s.UNSIGNED_SHORT_4_4_4_4;if(r===dh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Eg)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===Sg)return s.BYTE;if(r===Mg)return s.SHORT;if(r===jo)return s.UNSIGNED_SHORT;if(r===ch)return s.INT;if(r===Jr)return s.UNSIGNED_INT;if(r===Vi)return s.FLOAT;if(r===Xo)return s.HALF_FLOAT;if(r===Tg)return s.ALPHA;if(r===wg)return s.RGB;if(r===hi)return s.RGBA;if(r===Ag)return s.LUMINANCE;if(r===Cg)return s.LUMINANCE_ALPHA;if(r===js)return s.DEPTH_COMPONENT;if(r===Zs)return s.DEPTH_STENCIL;if(r===Rg)return s.RED;if(r===hh)return s.RED_INTEGER;if(r===bg)return s.RG;if(r===fh)return s.RG_INTEGER;if(r===ph)return s.RGBA_INTEGER;if(r===Pl||r===Nl||r===Dl||r===Ll)if(u===Pt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Pl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Nl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Dl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ll)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Pl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Nl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Dl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ll)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rd||r===bd||r===Pd||r===Nd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Rd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Pd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Dd||r===Ld||r===Id)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Dd||r===Ld)return u===Pt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Id)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ud||r===Fd||r===Od||r===kd||r===zd||r===Bd||r===Hd||r===Vd||r===Gd||r===Wd||r===jd||r===Xd||r===qd||r===Yd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Ud)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Od)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===kd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===zd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Bd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Hd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Vd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Gd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===jd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Xd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===qd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Yd)return u===Pt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Il||r===$d||r===Kd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Il)return u===Pt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$d)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Pg||r===Zd||r===Jd||r===Qd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Il)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Zd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Jd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Qd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ks?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const J1={type:"move"};class ud{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ho,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ho,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ho,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,f=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const w of e.hand.values()){const S=t.getJointPose(w,r),v=this._getHandJoint(p,w);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.rotation,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}const g=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=g.position.distanceTo(_.position),y=.02,T=.005;p.inputState.pinching&&x>y+T?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=y-T&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(J1)))}return d!==null&&(d.visible=a!==null),f!==null&&(f.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Ho;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Q1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eT=`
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

}`;class tT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new zn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!==r.depthNear||t.depthFar!==r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Ar({vertexShader:Q1,fragmentShader:eT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new En(new Yl(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nT extends ts{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",f=1,p=null,g=null,_=null,x=null,y=null,T=null;const w=new tT,S=t.getContextAttributes();let v=null,D=null;const I=[],C=[],k=new qe;let O=null;const F=new ti;F.viewport=new Xt;const G=new ti;G.viewport=new Xt;const P=[F,G],R=new yy;let z=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=I[J];return he===void 0&&(he=new ud,I[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=I[J];return he===void 0&&(he=new ud,I[J]=he),he.getGripSpace()},this.getHand=function(J){let he=I[J];return he===void 0&&(he=new ud,I[J]=he),he.getHandSpace()};function Q(J){const he=C.indexOf(J.inputSource);if(he===-1)return;const xe=I[he];xe!==void 0&&(xe.update(J.inputSource,J.frame,p||u),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function ue(){a.removeEventListener("select",Q),a.removeEventListener("selectstart",Q),a.removeEventListener("selectend",Q),a.removeEventListener("squeeze",Q),a.removeEventListener("squeezestart",Q),a.removeEventListener("squeezeend",Q),a.removeEventListener("end",ue),a.removeEventListener("inputsourceschange",de);for(let J=0;J<I.length;J++){const he=C[J];he!==null&&(C[J]=null,I[J].disconnect(he))}z=null,ne=null,w.reset(),e.setRenderTarget(v),y=null,x=null,_=null,a=null,D=null,Ce.stop(),r.isPresenting=!1,e.setPixelRatio(O),e.setSize(k.width,k.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){d=J,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(J){p=J},this.getBaseLayer=function(){return x!==null?x:y},this.getBinding=function(){return _},this.getFrame=function(){return T},this.getSession=function(){return a},this.setSession=async function(J){if(a=J,a!==null){if(v=e.getRenderTarget(),a.addEventListener("select",Q),a.addEventListener("selectstart",Q),a.addEventListener("selectend",Q),a.addEventListener("squeeze",Q),a.addEventListener("squeezestart",Q),a.addEventListener("squeezeend",Q),a.addEventListener("end",ue),a.addEventListener("inputsourceschange",de),S.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(k),a.enabledFeatures!==void 0&&a.enabledFeatures.includes("layers")){let xe=null,me=null,Re=null;S.depth&&(Re=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=S.stencil?Zs:js,me=S.stencil?Ks:Jr);const Le={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:l};_=new XRWebGLBinding(a,t),x=_.createProjectionLayer(Le),a.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),D=new Qr(x.textureWidth,x.textureHeight,{format:hi,type:ji,depthTexture:new Gg(x.textureWidth,x.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const xe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};y=new XRWebGLLayer(a,t,xe),a.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new Qr(y.framebufferWidth,y.framebufferHeight,{format:hi,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}D.isXRRenderTarget=!0,this.setFoveation(f),p=null,u=await a.requestReferenceSpace(d),Ce.setContext(a),Ce.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function de(J){for(let he=0;he<J.removed.length;he++){const xe=J.removed[he],me=C.indexOf(xe);me>=0&&(C[me]=null,I[me].disconnect(xe))}for(let he=0;he<J.added.length;he++){const xe=J.added[he];let me=C.indexOf(xe);if(me===-1){for(let Le=0;Le<I.length;Le++)if(Le>=C.length){C.push(xe),me=Le;break}else if(C[Le]===null){C[Le]=xe,me=Le;break}if(me===-1)break}const Re=I[me];Re&&Re.connect(xe)}}const ae=new X,ce=new X;function H(J,he,xe){ae.setFromMatrixPosition(he.matrixWorld),ce.setFromMatrixPosition(xe.matrixWorld);const me=ae.distanceTo(ce),Re=he.projectionMatrix.elements,Le=xe.projectionMatrix.elements,Je=Re[14]/(Re[10]-1),Rt=Re[14]/(Re[10]+1),mt=(Re[9]+1)/Re[5],bt=(Re[9]-1)/Re[5],V=(Re[8]-1)/Re[0],rn=(Le[8]+1)/Le[0],Ke=Je*V,Ye=Je*rn,Ue=me/(-V+rn),ct=Ue*-V;if(he.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ct),J.translateZ(Ue),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Re[10]===-1)J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const Ve=Je+Ue,L=Rt+Ue,A=Ke-ct,te=Ye+(me-ct),ge=mt*Rt/L*Ve,_e=bt*Rt/L*Ve;J.projectionMatrix.makePerspective(A,te,ge,_e,Ve,L),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function oe(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(a===null)return;let he=J.near,xe=J.far;w.texture!==null&&(w.depthNear>0&&(he=w.depthNear),w.depthFar>0&&(xe=w.depthFar)),R.near=G.near=F.near=he,R.far=G.far=F.far=xe,(z!==R.near||ne!==R.far)&&(a.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,ne=R.far),F.layers.mask=J.layers.mask|2,G.layers.mask=J.layers.mask|4,R.layers.mask=F.layers.mask|G.layers.mask;const me=J.parent,Re=R.cameras;oe(R,me);for(let Le=0;Le<Re.length;Le++)oe(Re[Le],me);Re.length===2?H(R,F,G):R.projectionMatrix.copy(F.projectionMatrix),se(J,R,me)};function se(J,he,xe){xe===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=eh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(x===null&&y===null))return f},this.setFoveation=function(J){f=J,x!==null&&(x.fixedFoveation=J),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=J)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(R)};let N=null;function $(J,he){if(g=he.getViewerPose(p||u),T=he,g!==null){const xe=g.views;y!==null&&(e.setRenderTargetFramebuffer(D,y.framebuffer),e.setRenderTarget(D));let me=!1;xe.length!==R.cameras.length&&(R.cameras.length=0,me=!0);for(let Le=0;Le<xe.length;Le++){const Je=xe[Le];let Rt=null;if(y!==null)Rt=y.getViewport(Je);else{const bt=_.getViewSubImage(x,Je);Rt=bt.viewport,Le===0&&(e.setRenderTargetTextures(D,bt.colorTexture,x.ignoreDepthValues?void 0:bt.depthStencilTexture),e.setRenderTarget(D))}let mt=P[Le];mt===void 0&&(mt=new ti,mt.layers.enable(Le),mt.viewport=new Xt,P[Le]=mt),mt.matrix.fromArray(Je.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Je.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Le===0&&(R.matrix.copy(mt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),me===!0&&R.cameras.push(mt)}const Re=a.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const Le=_.getDepthInformation(xe[0]);Le&&Le.isValid&&Le.texture&&w.init(e,Le,a.renderState)}}for(let xe=0;xe<I.length;xe++){const me=C[xe],Re=I[xe];me!==null&&Re!==void 0&&Re.update(me,he,p||u)}N&&N(J,he),he.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:he}),T=null}const Ce=new Yg;Ce.setAnimationLoop($),this.setAnimationLoop=function(J){N=J},this.dispose=function(){}}}const Xr=new Ei,iT=new Ot;function rT(s,e){function t(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function r(S,v){v.color.getRGB(S.fogColor.value,zg(s)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function a(S,v,D,I,C){v.isMeshBasicMaterial||v.isMeshLambertMaterial?l(S,v):v.isMeshToonMaterial?(l(S,v),_(S,v)):v.isMeshPhongMaterial?(l(S,v),g(S,v)):v.isMeshStandardMaterial?(l(S,v),x(S,v),v.isMeshPhysicalMaterial&&y(S,v,C)):v.isMeshMatcapMaterial?(l(S,v),T(S,v)):v.isMeshDepthMaterial?l(S,v):v.isMeshDistanceMaterial?(l(S,v),w(S,v)):v.isMeshNormalMaterial?l(S,v):v.isLineBasicMaterial?(u(S,v),v.isLineDashedMaterial&&d(S,v)):v.isPointsMaterial?f(S,v,D,I):v.isSpriteMaterial?p(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function l(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,t(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===kn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,t(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===kn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,t(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,t(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);const D=e.get(v),I=D.envMap,C=D.envMapRotation;I&&(S.envMap.value=I,Xr.copy(C),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),S.envMapRotation.value.setFromMatrix4(iT.makeRotationFromEuler(Xr)),S.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,S.aoMapTransform))}function u(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform))}function d(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function f(S,v,D,I){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*D,S.scale.value=I*.5,v.map&&(S.map.value=v.map,t(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function p(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function g(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function _(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function x(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function y(S,v,D){S.ior.value=v.ior,v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===kn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=v.iridescenceThicknessRange[1],v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=D.texture,S.transmissionSamplerSize.value.set(D.width,D.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,S.specularIntensityMapTransform))}function T(S,v){v.matcap&&(S.matcap.value=v.matcap)}function w(S,v){const D=e.get(v).light;S.referencePosition.value.setFromMatrixPosition(D.matrixWorld),S.nearDistance.value=D.shadow.camera.near,S.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function sT(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(D,I){const C=I.program;r.uniformBlockBinding(D,C)}function p(D,I){let C=a[D.id];C===void 0&&(T(D),C=g(D),a[D.id]=C,D.addEventListener("dispose",S));const k=I.program;r.updateUBOMapping(D,k);const O=e.render.frame;l[D.id]!==O&&(x(D),l[D.id]=O)}function g(D){const I=_();D.__bindingPointIndex=I;const C=s.createBuffer(),k=D.__size,O=D.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,k,O),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,I,C),C}function _(){for(let D=0;D<d;D++)if(u.indexOf(D)===-1)return u.push(D),D;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(D){const I=a[D.id],C=D.uniforms,k=D.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let O=0,F=C.length;O<F;O++){const G=Array.isArray(C[O])?C[O]:[C[O]];for(let P=0,R=G.length;P<R;P++){const z=G[P];if(y(z,O,P,k)===!0){const ne=z.__offset,Q=Array.isArray(z.value)?z.value:[z.value];let ue=0;for(let de=0;de<Q.length;de++){const ae=Q[de],ce=w(ae);typeof ae=="number"||typeof ae=="boolean"?(z.__data[0]=ae,s.bufferSubData(s.UNIFORM_BUFFER,ne+ue,z.__data)):ae.isMatrix3?(z.__data[0]=ae.elements[0],z.__data[1]=ae.elements[1],z.__data[2]=ae.elements[2],z.__data[3]=0,z.__data[4]=ae.elements[3],z.__data[5]=ae.elements[4],z.__data[6]=ae.elements[5],z.__data[7]=0,z.__data[8]=ae.elements[6],z.__data[9]=ae.elements[7],z.__data[10]=ae.elements[8],z.__data[11]=0):(ae.toArray(z.__data,ue),ue+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,ne,z.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function y(D,I,C,k){const O=D.value,F=I+"_"+C;if(k[F]===void 0)return typeof O=="number"||typeof O=="boolean"?k[F]=O:k[F]=O.clone(),!0;{const G=k[F];if(typeof O=="number"||typeof O=="boolean"){if(G!==O)return k[F]=O,!0}else if(G.equals(O)===!1)return G.copy(O),!0}return!1}function T(D){const I=D.uniforms;let C=0;const k=16;for(let F=0,G=I.length;F<G;F++){const P=Array.isArray(I[F])?I[F]:[I[F]];for(let R=0,z=P.length;R<z;R++){const ne=P[R],Q=Array.isArray(ne.value)?ne.value:[ne.value];for(let ue=0,de=Q.length;ue<de;ue++){const ae=Q[ue],ce=w(ae),H=C%k,oe=H%ce.boundary,se=H+oe;C+=oe,se!==0&&k-se<ce.storage&&(C+=k-se),ne.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=C,C+=ce.storage}}}const O=C%k;return O>0&&(C+=k-O),D.__size=C,D.__cache={},this}function w(D){const I={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(I.boundary=4,I.storage=4):D.isVector2?(I.boundary=8,I.storage=8):D.isVector3||D.isColor?(I.boundary=16,I.storage=12):D.isVector4?(I.boundary=16,I.storage=16):D.isMatrix3?(I.boundary=48,I.storage=48):D.isMatrix4?(I.boundary=64,I.storage=64):D.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",D),I}function S(D){const I=D.target;I.removeEventListener("dispose",S);const C=u.indexOf(I.__bindingPointIndex);u.splice(C,1),s.deleteBuffer(a[I.id]),delete a[I.id],delete l[I.id]}function v(){for(const D in a)s.deleteBuffer(a[D]);u=[],a={},l={}}return{bind:f,update:p,dispose:v}}class oT{constructor(e={}){const{canvas:t=Tx(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let y;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=r.getContextAttributes().alpha}else y=u;const T=new Uint32Array(4),w=new Int32Array(4);let S=null,v=null;const D=[],I=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ei,this.toneMapping=Tr,this.toneMappingExposure=1;const C=this;let k=!1,O=0,F=0,G=null,P=-1,R=null;const z=new Xt,ne=new Xt;let Q=null;const ue=new Tt(0);let de=0,ae=t.width,ce=t.height,H=1,oe=null,se=null;const N=new Xt(0,0,ae,ce),$=new Xt(0,0,ae,ce);let Ce=!1;const J=new _h;let he=!1,xe=!1;this.transmissionResolutionScale=1;const me=new Ot,Re=new Ot,Le=new X,Je=new Xt,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function bt(){return G===null?H:1}let V=r;function rn(b,q){return t.getContext(b,q)}try{const b={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${lh}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",De,!1),V===null){const q="webgl2";if(V=rn(q,b),V===null)throw rn(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ke,Ye,Ue,ct,Ve,L,A,te,ge,_e,fe,Be,Te,be,ut,Me,ze,Qe,et,Fe,ft,ot,wt,j;function Ae(){Ke=new mE(V),Ke.init(),ot=new Z1(V,Ke),Ye=new cE(V,Ke,e,ot),Ue=new $1(V,Ke),Ye.reverseDepthBuffer&&x&&Ue.buffers.depth.setReversed(!0),ct=new vE(V),Ve=new F1,L=new K1(V,Ke,Ue,Ve,Ye,ot,ct),A=new dE(C),te=new pE(C),ge=new wy(V),wt=new aE(V,ge),_e=new gE(V,ge,ct,wt),fe=new yE(V,_e,ge,ct),et=new xE(V,Ye,L),Me=new uE(Ve),Be=new U1(C,A,te,Ke,Ye,wt,Me),Te=new rT(C,Ve),be=new k1,ut=new W1(Ke),Qe=new oE(C,A,te,Ue,fe,y,f),ze=new q1(C,fe,Ye),j=new sT(V,ct,Ye,Ue),Fe=new lE(V,Ke,ct),ft=new _E(V,Ke,ct),ct.programs=Be.programs,C.capabilities=Ye,C.extensions=Ke,C.properties=Ve,C.renderLists=be,C.shadowMap=ze,C.state=Ue,C.info=ct}Ae();const le=new nT(C,V);this.xr=le,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const b=Ke.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ke.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(b){b!==void 0&&(H=b,this.setSize(ae,ce,!1))},this.getSize=function(b){return b.set(ae,ce)},this.setSize=function(b,q,ie=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=b,ce=q,t.width=Math.floor(b*H),t.height=Math.floor(q*H),ie===!0&&(t.style.width=b+"px",t.style.height=q+"px"),this.setViewport(0,0,b,q)},this.getDrawingBufferSize=function(b){return b.set(ae*H,ce*H).floor()},this.setDrawingBufferSize=function(b,q,ie){ae=b,ce=q,H=ie,t.width=Math.floor(b*ie),t.height=Math.floor(q*ie),this.setViewport(0,0,b,q)},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(N)},this.setViewport=function(b,q,ie,Z){b.isVector4?N.set(b.x,b.y,b.z,b.w):N.set(b,q,ie,Z),Ue.viewport(z.copy(N).multiplyScalar(H).round())},this.getScissor=function(b){return b.copy($)},this.setScissor=function(b,q,ie,Z){b.isVector4?$.set(b.x,b.y,b.z,b.w):$.set(b,q,ie,Z),Ue.scissor(ne.copy($).multiplyScalar(H).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(b){Ue.setScissorTest(Ce=b)},this.setOpaqueSort=function(b){oe=b},this.setTransparentSort=function(b){se=b},this.getClearColor=function(b){return b.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor.apply(Qe,arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha.apply(Qe,arguments)},this.clear=function(b=!0,q=!0,ie=!0){let Z=0;if(b){let Y=!1;if(G!==null){const Ee=G.texture.format;Y=Ee===ph||Ee===fh||Ee===hh}if(Y){const Ee=G.texture.type,Pe=Ee===ji||Ee===Jr||Ee===jo||Ee===Ks||Ee===uh||Ee===dh,Oe=Qe.getClearColor(),Ge=Qe.getClearAlpha(),rt=Oe.r,it=Oe.g,je=Oe.b;Pe?(T[0]=rt,T[1]=it,T[2]=je,T[3]=Ge,V.clearBufferuiv(V.COLOR,0,T)):(w[0]=rt,w[1]=it,w[2]=je,w[3]=Ge,V.clearBufferiv(V.COLOR,0,w))}else Z|=V.COLOR_BUFFER_BIT}q&&(Z|=V.DEPTH_BUFFER_BIT),ie&&(Z|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Qe.dispose(),be.dispose(),ut.dispose(),Ve.dispose(),A.dispose(),te.dispose(),fe.dispose(),wt.dispose(),j.dispose(),Be.dispose(),le.dispose(),le.removeEventListener("sessionstart",ns),le.removeEventListener("sessionend",qi),Ti.stop()};function pe(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),k=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),k=!1;const b=ct.autoReset,q=ze.enabled,ie=ze.autoUpdate,Z=ze.needsUpdate,Y=ze.type;Ae(),ct.autoReset=b,ze.enabled=q,ze.autoUpdate=ie,ze.needsUpdate=Z,ze.type=Y}function De(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function at(b){const q=b.target;q.removeEventListener("dispose",at),It(q)}function It(b){Zt(b),Ve.remove(b)}function Zt(b){const q=Ve.get(b).programs;q!==void 0&&(q.forEach(function(ie){Be.releaseProgram(ie)}),b.isShaderMaterial&&Be.releaseShaderCache(b))}this.renderBufferDirect=function(b,q,ie,Z,Y,Ee){q===null&&(q=Rt);const Pe=Y.isMesh&&Y.matrixWorld.determinant()<0,Oe=Jo(b,q,ie,Z,Y);Ue.setMaterial(Z,Pe);let Ge=ie.index,rt=1;if(Z.wireframe===!0){if(Ge=_e.getWireframeAttribute(ie),Ge===void 0)return;rt=2}const it=ie.drawRange,je=ie.attributes.position;let xt=it.start*rt,dt=(it.start+it.count)*rt;Ee!==null&&(xt=Math.max(xt,Ee.start*rt),dt=Math.min(dt,(Ee.start+Ee.count)*rt)),Ge!==null?(xt=Math.max(xt,0),dt=Math.min(dt,Ge.count)):je!=null&&(xt=Math.max(xt,0),dt=Math.min(dt,je.count));const Gt=dt-xt;if(Gt<0||Gt===1/0)return;wt.setup(Y,Z,Oe,ie,Ge);let zt,yt=Fe;if(Ge!==null&&(zt=ge.get(Ge),yt=ft,yt.setIndex(zt)),Y.isMesh)Z.wireframe===!0?(Ue.setLineWidth(Z.wireframeLinewidth*bt()),yt.setMode(V.LINES)):yt.setMode(V.TRIANGLES);else if(Y.isLine){let Ze=Z.linewidth;Ze===void 0&&(Ze=1),Ue.setLineWidth(Ze*bt()),Y.isLineSegments?yt.setMode(V.LINES):Y.isLineLoop?yt.setMode(V.LINE_LOOP):yt.setMode(V.LINE_STRIP)}else Y.isPoints?yt.setMode(V.POINTS):Y.isSprite&&yt.setMode(V.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)yt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Ke.get("WEBGL_multi_draw"))yt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ze=Y._multiDrawStarts,Wt=Y._multiDrawCounts,vt=Y._multiDrawCount,mn=Ge?ge.get(Ge).bytesPerElement:1,$i=Ve.get(Z).currentProgram.getUniforms();for(let wn=0;wn<vt;wn++)$i.setValue(V,"_gl_DrawID",wn),yt.render(Ze[wn]/mn,Wt[wn])}else if(Y.isInstancedMesh)yt.renderInstances(xt,Gt,Y.count);else if(ie.isInstancedBufferGeometry){const Ze=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Wt=Math.min(ie.instanceCount,Ze);yt.renderInstances(xt,Gt,Wt)}else yt.render(xt,Gt)};function St(b,q,ie){b.transparent===!0&&b.side===Hi&&b.forceSinglePass===!1?(b.side=kn,b.needsUpdate=!0,is(b,q,ie),b.side=wr,b.needsUpdate=!0,is(b,q,ie),b.side=Hi):is(b,q,ie)}this.compile=function(b,q,ie=null){ie===null&&(ie=b),v=ut.get(ie),v.init(q),I.push(v),ie.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),b!==ie&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(v.pushLight(Y),Y.castShadow&&v.pushShadow(Y))}),v.setupLights();const Z=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ee=Y.material;if(Ee)if(Array.isArray(Ee))for(let Pe=0;Pe<Ee.length;Pe++){const Oe=Ee[Pe];St(Oe,ie,Y),Z.add(Oe)}else St(Ee,ie,Y),Z.add(Ee)}),I.pop(),v=null,Z},this.compileAsync=function(b,q,ie=null){const Z=this.compile(b,q,ie);return new Promise(Y=>{function Ee(){if(Z.forEach(function(Pe){Ve.get(Pe).currentProgram.isReady()&&Z.delete(Pe)}),Z.size===0){Y(b);return}setTimeout(Ee,10)}Ke.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let bn=null;function Tn(b){bn&&bn(b)}function ns(){Ti.stop()}function qi(){Ti.start()}const Ti=new Yg;Ti.setAnimationLoop(Tn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(b){bn=b,le.setAnimationLoop(b),b===null?Ti.stop():Ti.start()},le.addEventListener("sessionstart",ns),le.addEventListener("sessionend",qi),this.render=function(b,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(q),q=le.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,q,G),v=ut.get(b,I.length),v.init(q),I.push(v),Re.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),J.setFromProjectionMatrix(Re),xe=this.localClippingEnabled,he=Me.init(this.clippingPlanes,xe),S=be.get(b,D.length),S.init(),D.push(S),le.enabled===!0&&le.isPresenting===!0){const Ee=C.xr.getDepthSensingMesh();Ee!==null&&wi(Ee,q,-1/0,C.sortObjects)}wi(b,q,0,C.sortObjects),S.finish(),C.sortObjects===!0&&S.sort(oe,se),mt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,mt&&Qe.addToRenderList(S,b),this.info.render.frame++,he===!0&&Me.beginShadows();const ie=v.state.shadowsArray;ze.render(ie,b,q),he===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=S.opaque,Y=S.transmissive;if(v.setupLights(),q.isArrayCamera){const Ee=q.cameras;if(Y.length>0)for(let Pe=0,Oe=Ee.length;Pe<Oe;Pe++){const Ge=Ee[Pe];Rr(Z,Y,b,Ge)}mt&&Qe.render(b);for(let Pe=0,Oe=Ee.length;Pe<Oe;Pe++){const Ge=Ee[Pe];Cr(S,b,Ge,Ge.viewport)}}else Y.length>0&&Rr(Z,Y,b,q),mt&&Qe.render(b),Cr(S,b,q);G!==null&&F===0&&(L.updateMultisampleRenderTarget(G),L.updateRenderTargetMipmap(G)),b.isScene===!0&&b.onAfterRender(C,b,q),wt.resetDefaultState(),P=-1,R=null,I.pop(),I.length>0?(v=I[I.length-1],he===!0&&Me.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,D.pop(),D.length>0?S=D[D.length-1]:S=null};function wi(b,q,ie,Z){if(b.visible===!1)return;if(b.layers.test(q.layers)){if(b.isGroup)ie=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(q);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||J.intersectsSprite(b)){Z&&Je.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Re);const Pe=fe.update(b),Oe=b.material;Oe.visible&&S.push(b,Pe,Oe,ie,Je.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||J.intersectsObject(b))){const Pe=fe.update(b),Oe=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Je.copy(b.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Je.copy(Pe.boundingSphere.center)),Je.applyMatrix4(b.matrixWorld).applyMatrix4(Re)),Array.isArray(Oe)){const Ge=Pe.groups;for(let rt=0,it=Ge.length;rt<it;rt++){const je=Ge[rt],xt=Oe[je.materialIndex];xt&&xt.visible&&S.push(b,Pe,xt,ie,Je.z,je)}}else Oe.visible&&S.push(b,Pe,Oe,ie,Je.z,null)}}const Ee=b.children;for(let Pe=0,Oe=Ee.length;Pe<Oe;Pe++)wi(Ee[Pe],q,ie,Z)}function Cr(b,q,ie,Z){const Y=b.opaque,Ee=b.transmissive,Pe=b.transparent;v.setupLightsView(ie),he===!0&&Me.setGlobalState(C.clippingPlanes,ie),Z&&Ue.viewport(z.copy(Z)),Y.length>0&&Yi(Y,q,ie),Ee.length>0&&Yi(Ee,q,ie),Pe.length>0&&Yi(Pe,q,ie),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Rr(b,q,ie,Z){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Z.id]===void 0&&(v.state.transmissionRenderTarget[Z.id]=new Qr(1,1,{generateMipmaps:!0,type:Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float")?Xo:ji,minFilter:Zr,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const Ee=v.state.transmissionRenderTarget[Z.id],Pe=Z.viewport||z;Ee.setSize(Pe.z*C.transmissionResolutionScale,Pe.w*C.transmissionResolutionScale);const Oe=C.getRenderTarget();C.setRenderTarget(Ee),C.getClearColor(ue),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),mt&&Qe.render(ie);const Ge=C.toneMapping;C.toneMapping=Tr;const rt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),v.setupLightsView(Z),he===!0&&Me.setGlobalState(C.clippingPlanes,Z),Yi(b,ie,Z),L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let je=0,xt=q.length;je<xt;je++){const dt=q[je],Gt=dt.object,zt=dt.geometry,yt=dt.material,Ze=dt.group;if(yt.side===Hi&&Gt.layers.test(Z.layers)){const Wt=yt.side;yt.side=kn,yt.needsUpdate=!0,Ko(Gt,ie,Z,zt,yt,Ze),yt.side=Wt,yt.needsUpdate=!0,it=!0}}it===!0&&(L.updateMultisampleRenderTarget(Ee),L.updateRenderTargetMipmap(Ee))}C.setRenderTarget(Oe),C.setClearColor(ue,de),rt!==void 0&&(Z.viewport=rt),C.toneMapping=Ge}function Yi(b,q,ie){const Z=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,Ee=b.length;Y<Ee;Y++){const Pe=b[Y],Oe=Pe.object,Ge=Pe.geometry,rt=Z===null?Pe.material:Z,it=Pe.group;Oe.layers.test(ie.layers)&&Ko(Oe,q,ie,Ge,rt,it)}}function Ko(b,q,ie,Z,Y,Ee){b.onBeforeRender(C,q,ie,Z,Y,Ee),b.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(C,q,ie,Z,b,Ee),Y.transparent===!0&&Y.side===Hi&&Y.forceSinglePass===!1?(Y.side=kn,Y.needsUpdate=!0,C.renderBufferDirect(ie,q,Z,Y,b,Ee),Y.side=wr,Y.needsUpdate=!0,C.renderBufferDirect(ie,q,Z,Y,b,Ee),Y.side=Hi):C.renderBufferDirect(ie,q,Z,Y,b,Ee),b.onAfterRender(C,q,ie,Z,Y,Ee)}function is(b,q,ie){q.isScene!==!0&&(q=Rt);const Z=Ve.get(b),Y=v.state.lights,Ee=v.state.shadowsArray,Pe=Y.state.version,Oe=Be.getParameters(b,Y.state,Ee,q,ie),Ge=Be.getProgramCacheKey(Oe);let rt=Z.programs;Z.environment=b.isMeshStandardMaterial?q.environment:null,Z.fog=q.fog,Z.envMap=(b.isMeshStandardMaterial?te:A).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?q.environmentRotation:b.envMapRotation,rt===void 0&&(b.addEventListener("dispose",at),rt=new Map,Z.programs=rt);let it=rt.get(Ge);if(it!==void 0){if(Z.currentProgram===it&&Z.lightsStateVersion===Pe)return pi(b,Oe),it}else Oe.uniforms=Be.getUniforms(b),b.onBeforeCompile(Oe,C),it=Be.acquireProgram(Oe,Ge),rt.set(Ge,it),Z.uniforms=Oe.uniforms;const je=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(je.clippingPlanes=Me.uniform),pi(b,Oe),Z.needsLights=Kl(b),Z.lightsStateVersion=Pe,Z.needsLights&&(je.ambientLightColor.value=Y.state.ambient,je.lightProbe.value=Y.state.probe,je.directionalLights.value=Y.state.directional,je.directionalLightShadows.value=Y.state.directionalShadow,je.spotLights.value=Y.state.spot,je.spotLightShadows.value=Y.state.spotShadow,je.rectAreaLights.value=Y.state.rectArea,je.ltc_1.value=Y.state.rectAreaLTC1,je.ltc_2.value=Y.state.rectAreaLTC2,je.pointLights.value=Y.state.point,je.pointLightShadows.value=Y.state.pointShadow,je.hemisphereLights.value=Y.state.hemi,je.directionalShadowMap.value=Y.state.directionalShadowMap,je.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,je.spotShadowMap.value=Y.state.spotShadowMap,je.spotLightMatrix.value=Y.state.spotLightMatrix,je.spotLightMap.value=Y.state.spotLightMap,je.pointShadowMap.value=Y.state.pointShadowMap,je.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.currentProgram=it,Z.uniformsList=null,it}function Zo(b){if(b.uniformsList===null){const q=b.currentProgram.getUniforms();b.uniformsList=Fl.seqWithValue(q.seq,b.uniforms)}return b.uniformsList}function pi(b,q){const ie=Ve.get(b);ie.outputColorSpace=q.outputColorSpace,ie.batching=q.batching,ie.batchingColor=q.batchingColor,ie.instancing=q.instancing,ie.instancingColor=q.instancingColor,ie.instancingMorph=q.instancingMorph,ie.skinning=q.skinning,ie.morphTargets=q.morphTargets,ie.morphNormals=q.morphNormals,ie.morphColors=q.morphColors,ie.morphTargetsCount=q.morphTargetsCount,ie.numClippingPlanes=q.numClippingPlanes,ie.numIntersection=q.numClipIntersection,ie.vertexAlphas=q.vertexAlphas,ie.vertexTangents=q.vertexTangents,ie.toneMapping=q.toneMapping}function Jo(b,q,ie,Z,Y){q.isScene!==!0&&(q=Rt),L.resetTextureUnits();const Ee=q.fog,Pe=Z.isMeshStandardMaterial?q.environment:null,Oe=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Js,Ge=(Z.isMeshStandardMaterial?te:A).get(Z.envMap||Pe),rt=Z.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,it=!!ie.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),je=!!ie.morphAttributes.position,xt=!!ie.morphAttributes.normal,dt=!!ie.morphAttributes.color;let Gt=Tr;Z.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Gt=C.toneMapping);const zt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,yt=zt!==void 0?zt.length:0,Ze=Ve.get(Z),Wt=v.state.lights;if(he===!0&&(xe===!0||b!==R)){const dn=b===R&&Z.id===P;Me.setState(Z,b,dn)}let vt=!1;Z.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Wt.state.version||Ze.outputColorSpace!==Oe||Y.isBatchedMesh&&Ze.batching===!1||!Y.isBatchedMesh&&Ze.batching===!0||Y.isBatchedMesh&&Ze.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ze.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ze.instancing===!1||!Y.isInstancedMesh&&Ze.instancing===!0||Y.isSkinnedMesh&&Ze.skinning===!1||!Y.isSkinnedMesh&&Ze.skinning===!0||Y.isInstancedMesh&&Ze.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ze.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ze.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ze.instancingMorph===!1&&Y.morphTexture!==null||Ze.envMap!==Ge||Z.fog===!0&&Ze.fog!==Ee||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==Me.numPlanes||Ze.numIntersection!==Me.numIntersection)||Ze.vertexAlphas!==rt||Ze.vertexTangents!==it||Ze.morphTargets!==je||Ze.morphNormals!==xt||Ze.morphColors!==dt||Ze.toneMapping!==Gt||Ze.morphTargetsCount!==yt)&&(vt=!0):(vt=!0,Ze.__version=Z.version);let mn=Ze.currentProgram;vt===!0&&(mn=is(Z,q,Y));let $i=!1,wn=!1,Ai=!1;const Dt=mn.getUniforms(),gn=Ze.uniforms;if(Ue.useProgram(mn.program)&&($i=!0,wn=!0,Ai=!0),Z.id!==P&&(P=Z.id,wn=!0),$i||R!==b){Ue.buffers.depth.getReversed()?(me.copy(b.projectionMatrix),Ax(me),Cx(me),Dt.setValue(V,"projectionMatrix",me)):Dt.setValue(V,"projectionMatrix",b.projectionMatrix),Dt.setValue(V,"viewMatrix",b.matrixWorldInverse);const on=Dt.map.cameraPosition;on!==void 0&&on.setValue(V,Le.setFromMatrixPosition(b.matrixWorld)),Ye.logarithmicDepthBuffer&&Dt.setValue(V,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Dt.setValue(V,"isOrthographic",b.isOrthographicCamera===!0),R!==b&&(R=b,wn=!0,Ai=!0)}if(Y.isSkinnedMesh){Dt.setOptional(V,Y,"bindMatrix"),Dt.setOptional(V,Y,"bindMatrixInverse");const dn=Y.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Dt.setValue(V,"boneTexture",dn.boneTexture,L))}Y.isBatchedMesh&&(Dt.setOptional(V,Y,"batchingTexture"),Dt.setValue(V,"batchingTexture",Y._matricesTexture,L),Dt.setOptional(V,Y,"batchingIdTexture"),Dt.setValue(V,"batchingIdTexture",Y._indirectTexture,L),Dt.setOptional(V,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Dt.setValue(V,"batchingColorTexture",Y._colorsTexture,L));const sn=ie.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&et.update(Y,ie,mn),(wn||Ze.receiveShadow!==Y.receiveShadow)&&(Ze.receiveShadow=Y.receiveShadow,Dt.setValue(V,"receiveShadow",Y.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(gn.envMap.value=Ge,gn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&q.environment!==null&&(gn.envMapIntensity.value=q.environmentIntensity),wn&&(Dt.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ze.needsLights&&Qo(gn,Ai),Ee&&Z.fog===!0&&Te.refreshFogUniforms(gn,Ee),Te.refreshMaterialUniforms(gn,Z,H,ce,v.state.transmissionRenderTarget[b.id]),Fl.upload(V,Zo(Ze),gn,L)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Fl.upload(V,Zo(Ze),gn,L),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Dt.setValue(V,"center",Y.center),Dt.setValue(V,"modelViewMatrix",Y.modelViewMatrix),Dt.setValue(V,"normalMatrix",Y.normalMatrix),Dt.setValue(V,"modelMatrix",Y.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const dn=Z.uniformsGroups;for(let on=0,Mt=dn.length;on<Mt;on++){const mi=dn[on];j.update(mi,mn),j.bind(mi,mn)}}return mn}function Qo(b,q){b.ambientLightColor.needsUpdate=q,b.lightProbe.needsUpdate=q,b.directionalLights.needsUpdate=q,b.directionalLightShadows.needsUpdate=q,b.pointLights.needsUpdate=q,b.pointLightShadows.needsUpdate=q,b.spotLights.needsUpdate=q,b.spotLightShadows.needsUpdate=q,b.rectAreaLights.needsUpdate=q,b.hemisphereLights.needsUpdate=q}function Kl(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(b,q,ie){Ve.get(b.texture).__webglTexture=q,Ve.get(b.depthTexture).__webglTexture=ie;const Z=Ve.get(b);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=ie===void 0,Z.__autoAllocateDepthBuffer||Ke.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,q){const ie=Ve.get(b);ie.__webglFramebuffer=q,ie.__useDefaultFramebuffer=q===void 0};const ea=V.createFramebuffer();this.setRenderTarget=function(b,q=0,ie=0){G=b,O=q,F=ie;let Z=!0,Y=null,Ee=!1,Pe=!1;if(b){const Ge=Ve.get(b);if(Ge.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(V.FRAMEBUFFER,null),Z=!1;else if(Ge.__webglFramebuffer===void 0)L.setupRenderTarget(b);else if(Ge.__hasExternalTextures)L.rebindTextures(b,Ve.get(b.texture).__webglTexture,Ve.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const je=b.depthTexture;if(Ge.__boundDepthTexture!==je){if(je!==null&&Ve.has(je)&&(b.width!==je.image.width||b.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(b)}}const rt=b.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Pe=!0);const it=Ve.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(it[q])?Y=it[q][ie]:Y=it[q],Ee=!0):b.samples>0&&L.useMultisampledRTT(b)===!1?Y=Ve.get(b).__webglMultisampledFramebuffer:Array.isArray(it)?Y=it[ie]:Y=it,z.copy(b.viewport),ne.copy(b.scissor),Q=b.scissorTest}else z.copy(N).multiplyScalar(H).floor(),ne.copy($).multiplyScalar(H).floor(),Q=Ce;if(ie!==0&&(Y=ea),Ue.bindFramebuffer(V.FRAMEBUFFER,Y)&&Z&&Ue.drawBuffers(b,Y),Ue.viewport(z),Ue.scissor(ne),Ue.setScissorTest(Q),Ee){const Ge=Ve.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Ge.__webglTexture,ie)}else if(Pe){const Ge=Ve.get(b.texture),rt=q;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.__webglTexture,ie,rt)}else if(b!==null&&ie!==0){const Ge=Ve.get(b.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ge.__webglTexture,ie)}P=-1},this.readRenderTargetPixels=function(b,q,ie,Z,Y,Ee,Pe){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe]),Oe){Ue.bindFramebuffer(V.FRAMEBUFFER,Oe);try{const Ge=b.texture,rt=Ge.format,it=Ge.type;if(!Ye.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=b.width-Z&&ie>=0&&ie<=b.height-Y&&V.readPixels(q,ie,Z,Y,ot.convert(rt),ot.convert(it),Ee)}finally{const Ge=G!==null?Ve.get(G).__webglFramebuffer:null;Ue.bindFramebuffer(V.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,q,ie,Z,Y,Ee,Pe){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ve.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Pe!==void 0&&(Oe=Oe[Pe]),Oe){const Ge=b.texture,rt=Ge.format,it=Ge.type;if(!Ye.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(q>=0&&q<=b.width-Z&&ie>=0&&ie<=b.height-Y){Ue.bindFramebuffer(V.FRAMEBUFFER,Oe);const je=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,je),V.bufferData(V.PIXEL_PACK_BUFFER,Ee.byteLength,V.STREAM_READ),V.readPixels(q,ie,Z,Y,ot.convert(rt),ot.convert(it),0);const xt=G!==null?Ve.get(G).__webglFramebuffer:null;Ue.bindFramebuffer(V.FRAMEBUFFER,xt);const dt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await wx(V,dt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,je),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ee),V.deleteBuffer(je),V.deleteSync(dt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,q=null,ie=0){b.isTexture!==!0&&(Bs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),q=arguments[0]||null,b=arguments[1]);const Z=Math.pow(2,-ie),Y=Math.floor(b.image.width*Z),Ee=Math.floor(b.image.height*Z),Pe=q!==null?q.x:0,Oe=q!==null?q.y:0;L.setTexture2D(b,0),V.copyTexSubImage2D(V.TEXTURE_2D,ie,0,0,Pe,Oe,Y,Ee),Ue.unbindTexture()};const ta=V.createFramebuffer(),na=V.createFramebuffer();this.copyTextureToTexture=function(b,q,ie=null,Z=null,Y=0,Ee=null){b.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1],q=arguments[2],Ee=arguments[3]||0,ie=null),Ee===null&&(Y!==0?(Bs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=Y,Y=0):Ee=0);let Pe,Oe,Ge,rt,it,je,xt,dt,Gt;const zt=b.isCompressedTexture?b.mipmaps[Ee]:b.image;if(ie!==null)Pe=ie.max.x-ie.min.x,Oe=ie.max.y-ie.min.y,Ge=ie.isBox3?ie.max.z-ie.min.z:1,rt=ie.min.x,it=ie.min.y,je=ie.isBox3?ie.min.z:0;else{const sn=Math.pow(2,-Y);Pe=Math.floor(zt.width*sn),Oe=Math.floor(zt.height*sn),b.isDataArrayTexture?Ge=zt.depth:b.isData3DTexture?Ge=Math.floor(zt.depth*sn):Ge=1,rt=0,it=0,je=0}Z!==null?(xt=Z.x,dt=Z.y,Gt=Z.z):(xt=0,dt=0,Gt=0);const yt=ot.convert(q.format),Ze=ot.convert(q.type);let Wt;q.isData3DTexture?(L.setTexture3D(q,0),Wt=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(L.setTexture2DArray(q,0),Wt=V.TEXTURE_2D_ARRAY):(L.setTexture2D(q,0),Wt=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);const vt=V.getParameter(V.UNPACK_ROW_LENGTH),mn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),$i=V.getParameter(V.UNPACK_SKIP_PIXELS),wn=V.getParameter(V.UNPACK_SKIP_ROWS),Ai=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,zt.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,zt.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,rt),V.pixelStorei(V.UNPACK_SKIP_ROWS,it),V.pixelStorei(V.UNPACK_SKIP_IMAGES,je);const Dt=b.isDataArrayTexture||b.isData3DTexture,gn=q.isDataArrayTexture||q.isData3DTexture;if(b.isDepthTexture){const sn=Ve.get(b),dn=Ve.get(q),on=Ve.get(sn.__renderTarget),Mt=Ve.get(dn.__renderTarget);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,on.__webglFramebuffer),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let mi=0;mi<Ge;mi++)Dt&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ve.get(b).__webglTexture,Y,je+mi),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ve.get(q).__webglTexture,Ee,Gt+mi)),V.blitFramebuffer(rt,it,Pe,Oe,xt,dt,Pe,Oe,V.DEPTH_BUFFER_BIT,V.NEAREST);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||Ve.has(b)){const sn=Ve.get(b),dn=Ve.get(q);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,ta),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,na);for(let on=0;on<Ge;on++)Dt?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,sn.__webglTexture,Y,je+on):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,sn.__webglTexture,Y),gn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dn.__webglTexture,Ee,Gt+on):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dn.__webglTexture,Ee),Y!==0?V.blitFramebuffer(rt,it,Pe,Oe,xt,dt,Pe,Oe,V.COLOR_BUFFER_BIT,V.NEAREST):gn?V.copyTexSubImage3D(Wt,Ee,xt,dt,Gt+on,rt,it,Pe,Oe):V.copyTexSubImage2D(Wt,Ee,xt,dt,rt,it,Pe,Oe);Ue.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else gn?b.isDataTexture||b.isData3DTexture?V.texSubImage3D(Wt,Ee,xt,dt,Gt,Pe,Oe,Ge,yt,Ze,zt.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(Wt,Ee,xt,dt,Gt,Pe,Oe,Ge,yt,zt.data):V.texSubImage3D(Wt,Ee,xt,dt,Gt,Pe,Oe,Ge,yt,Ze,zt):b.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ee,xt,dt,Pe,Oe,yt,Ze,zt.data):b.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ee,xt,dt,zt.width,zt.height,yt,zt.data):V.texSubImage2D(V.TEXTURE_2D,Ee,xt,dt,Pe,Oe,yt,Ze,zt);V.pixelStorei(V.UNPACK_ROW_LENGTH,vt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,mn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$i),V.pixelStorei(V.UNPACK_SKIP_ROWS,wn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ai),Ee===0&&q.generateMipmaps&&V.generateMipmap(Wt),Ue.unbindTexture()},this.copyTextureToTexture3D=function(b,q,ie=null,Z=null,Y=0){return b.isTexture!==!0&&(Bs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,Z=arguments[1]||null,b=arguments[2],q=arguments[3],Y=arguments[4]||0),Bs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,q,ie,Z,Y)},this.initRenderTarget=function(b){Ve.get(b).__webglFramebuffer===void 0&&L.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?L.setTextureCube(b,0):b.isData3DTexture?L.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?L.setTexture2DArray(b,0):L.setTexture2D(b,0),Ue.unbindTexture()},this.resetState=function(){O=0,F=0,G=null,Ue.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}const ag={type:"change"},Mh={type:"start"},Qg={type:"end"},Rl=new ql,lg=new Sr,aT=Math.cos(70*Ex.DEG2RAD),en=new X,On=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dd=1e-6;class lT extends Ey{constructor(e,t=null){super(e,t),this.state=Nt.NONE,this.enabled=!0,this.target=new X,this.cursor=new X,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Gs.ROTATE,MIDDLE:Gs.DOLLY,RIGHT:Gs.PAN},this.touches={ONE:Hs.ROTATE,TWO:Hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new X,this._lastQuaternion=new es,this._lastTargetPosition=new X,this._quat=new es().setFromUnitVectors(e.up,new X(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Um,this._sphericalDelta=new Um,this._scale=1,this._panOffset=new X,this._rotateStart=new qe,this._rotateEnd=new qe,this._rotateDelta=new qe,this._panStart=new qe,this._panEnd=new qe,this._panDelta=new qe,this._dollyStart=new qe,this._dollyEnd=new qe,this._dollyDelta=new qe,this._dollyDirection=new X,this._mouse=new qe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uT.bind(this),this._onPointerDown=cT.bind(this),this._onPointerUp=dT.bind(this),this._onContextMenu=vT.bind(this),this._onMouseWheel=pT.bind(this),this._onKeyDown=mT.bind(this),this._onTouchStart=gT.bind(this),this._onTouchMove=_T.bind(this),this._onMouseDown=hT.bind(this),this._onMouseMove=fT.bind(this),this._interceptControlDown=xT.bind(this),this._interceptControlUp=yT.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ag),this.update(),this.state=Nt.NONE}update(e=null){const t=this.object.position;en.copy(t).sub(this.target),en.applyQuaternion(this._quat),this._spherical.setFromVector3(en),this.autoRotate&&this.state===Nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=On:r>Math.PI&&(r-=On),a<-Math.PI?a+=On:a>Math.PI&&(a-=On),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(en.setFromSpherical(this._spherical),en.applyQuaternion(this._quatInverse),t.copy(this.target).add(en),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=en.length();u=this._clampDistance(d*this._scale);const f=d-u;this.object.position.addScaledVector(this._dollyDirection,f),this.object.updateMatrixWorld(),l=!!f}else if(this.object.isOrthographicCamera){const d=new X(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const f=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=f!==this.object.zoom;const p=new X(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),u=en.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Rl.origin.copy(this.object.position),Rl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Rl.direction))<aT?this.object.lookAt(this.target):(lg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Rl.intersectPlane(lg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>dd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dd||this._lastTargetPosition.distanceToSquared(this.target)>dd?(this.dispatchEvent(ag),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?On/60*this.autoRotateSpeed*e:On/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){en.setFromMatrixColumn(t,0),en.multiplyScalar(-e),this._panOffset.add(en)}_panUp(e,t){this.screenSpacePanning===!0?en.setFromMatrixColumn(t,1):(en.setFromMatrixColumn(t,0),en.crossVectors(this.object.up,en)),en.multiplyScalar(e),this._panOffset.add(en)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;en.copy(a).sub(this.target);let l=en.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=a/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-On*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(On*this._rotateDelta.x/t.clientHeight),this._rotateUp(On*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new qe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function cT(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function uT(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function dT(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qg),this.state=Nt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function hT(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Gs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Nt.DOLLY;break;case Gs.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Nt.ROTATE}break;case Gs.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Nt.PAN}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Mh)}function fT(s){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function pT(s){this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE||(s.preventDefault(),this.dispatchEvent(Mh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Qg))}function mT(s){this.enabled!==!1&&this._handleKeyDown(s)}function gT(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Nt.TOUCH_ROTATE;break;case Hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case Hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Nt.TOUCH_DOLLY_PAN;break;case Hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Mh)}function _T(s){switch(this._trackPointer(s),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Nt.NONE}}function vT(s){this.enabled!==!1&&s.preventDefault()}function xT(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function yT(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const bl={A:1096065,T:16007006,G:16096779,C:440020,N:9741240},ST={A:"T",T:"A",G:"C",C:"G",N:"N"};function MT({sequence:s,orfs:e=[],mutations:t=[],selectedOrf:r,focusPositionBp:a}){const l=lt.useRef(null),u=lt.useRef(null),d=lt.useRef(null),f=lt.useRef([]),[p,g]=lt.useState(!0),[_,x]=lt.useState("hybrid"),[y,T]=lt.useState(null),w=r||e[0]||null,S=lt.useMemo(()=>{const C=new Map;return t.forEach(k=>{const O=Number(k.qry_pos||k.ref_pos);O>0&&C.set(O,k)}),C},[t]),v=lt.useMemo(()=>{if(!s)return{seq:"",startBp:1};const C=140;if(s.length<=C)return{seq:s,startBp:1};let k=1;if(a)k=Math.max(1,a-Math.floor(C/2));else if(t.length>0){const F=Number(t[0].qry_pos||t[0].ref_pos||1);k=Math.max(1,F-Math.floor(C/2))}else w&&(k=Math.max(1,Number(w.start_bp)-10));const O=Math.min(k-1,Math.max(0,s.length-C));return{seq:s.slice(O,O+C),startBp:O+1}},[s,w,t,a]);lt.useEffect(()=>{const C=l.current;if(!C||!v.seq)return;const k=C.clientWidth||720,O=C.clientHeight||460,F=new Kx;F.fog=new gh(329745,.015);const G=new ti(46,k/O,.1,300);G.position.set(16,4,24),u.current=G;const P=new oT({antialias:!0,alpha:!0});P.setSize(k,O),P.setPixelRatio(Math.min(window.devicePixelRatio,2)),C.innerHTML="",C.appendChild(P.domElement);const R=new lT(G,P.domElement);R.enableDamping=!0,R.dampingFactor=.06,R.autoRotate=p,R.autoRotateSpeed=1.1,R.minDistance=7,R.maxDistance=68,d.current=R,F.add(new xy(14412542,.65));const z=new Nm(3718648,1.45);z.position.set(18,22,16),F.add(z);const ne=new Nm(9133302,1);ne.position.set(-18,-12,-16),F.add(ne);const Q=new Xn,ue=[];for(let Ke=0;Ke<240;Ke++)ue.push((Math.random()-.5)*90,(Math.random()-.5)*90,(Math.random()-.5)*90);Q.setAttribute("position",new Kt(ue,3)),F.add(new Qx(Q,new Vg({color:3359061,size:.14})));const de=new Ho,ae=v.seq,ce=ae.length,H=.48,oe=Math.PI*2/10.5,se=2.6,N=-((ce-1)*H)/2,$=[],Ce=[],J=[],he=[],xe=new yh(.24,14,14),me=new Vl(.58,.06,10,28),Re=new Vl(se+.52,.03,8,32);for(let Ke=0;Ke<ce;Ke++){const Ye=v.startBp+Ke,Ue=ae[Ke],ct=ST[Ue]||"N",Ve=Ke*oe,L=N+Ke*H,A=Math.cos(Ve)*se,te=Math.sin(Ve)*se,ge=Math.cos(Ve+Math.PI)*se,_e=Math.sin(Ve+Math.PI)*se,fe=new X(A,L,te),Be=new X(ge,L,_e);$.push(fe),Ce.push(Be),he.push({bp:Ye,y:L});const Te=w&&Ye>=Number(w.start_bp)&&Ye<=Number(w.end_bp),be=S.get(Ye);let ut=bl[Ue]||bl.N,Me=bl[ct]||bl.N;_==="region"&&(ut=be?16007006:Te?440020:3359061,Me=be?16478597:Te?3718648:1976635);const ze=new Bo({color:ut,emissive:be?16007006:Te?947344:0,emissiveIntensity:be?.8:Te?.28:0,roughness:.3,metalness:.25}),Qe=new Bo({color:Me,emissive:be?16007006:Te?947344:0,emissiveIntensity:be?.8:Te?.28:0,roughness:.3,metalness:.25}),et=new En(xe,ze);et.position.copy(fe),et.userData={bp:Ye,base:Ue,compBase:ct,inOrf:Te,mutInfo:be},de.add(et),J.push(et);const Fe=new En(xe,Qe);Fe.position.copy(Be),Fe.userData={bp:Ye,base:Ue,compBase:ct,inOrf:Te,mutInfo:be},de.add(Fe),J.push(Fe);const ft=fe.distanceTo(Be),ot=new xh(.065,.065,ft,8),wt=new Bo({color:be?16007006:Te?2282478:4674921,emissive:be?14753096:Te?561586:0,emissiveIntensity:be?.65:Te?.22:0,transparent:!0,opacity:Te||be?.92:.62}),j=new En(ot,wt);if(j.position.copy(fe).add(Be).multiplyScalar(.5),j.quaternion.setFromUnitVectors(new X(0,1,0),Be.clone().sub(fe).normalize()),j.userData={bp:Ye,base:Ue,compBase:ct,inOrf:Te,mutInfo:be},de.add(j),J.push(j),be){const Ae=new En(me,new Hl({color:16007006,transparent:!0,opacity:.9}));Ae.position.set(0,L,0),Ae.rotation.x=Math.PI/2,Ae.scale.setScalar(5.3),Ae.userData={isBeacon:!0,baseScale:5.3},de.add(Ae)}else if(Te&&Ke%6===0){const Ae=new En(Re,new Hl({color:440020,transparent:!0,opacity:.22}));Ae.position.set(0,L,0),Ae.rotation.x=Math.PI/2,de.add(Ae)}}if(f.current=he,$.length>2){const Ke=new nh($),Ye=new nh(Ce),Ue=new Bo({color:3718648,emissive:165063,emissiveIntensity:.25,roughness:.35}),ct=new Bo({color:10980346,emissive:7153881,emissiveIntensity:.25,roughness:.35});de.add(new En(new Gl(Ke,ce*3,.11,8,!1),Ue)),de.add(new En(new Gl(Ye,ce*3,.11,8,!1),ct))}F.add(de);const Le=new My,Je=new qe,Rt=Ke=>{var ct;const Ye=P.domElement.getBoundingClientRect();Je.x=(Ke.clientX-Ye.left)/Ye.width*2-1,Je.y=-((Ke.clientY-Ye.top)/Ye.height)*2+1,Le.setFromCamera(Je,G);const Ue=Le.intersectObjects(J,!1);Ue.length>0&&((ct=Ue[0].object.userData)!=null&&ct.bp)&&T(Ue[0].object.userData)};P.domElement.addEventListener("click",Rt);const mt=()=>{if(!C)return;const Ke=C.clientWidth,Ye=C.clientHeight;G.aspect=Ke/Ye,G.updateProjectionMatrix(),P.setSize(Ke,Ye)};window.addEventListener("resize",mt);let bt=0;const V=new Sy,rn=()=>{bt=requestAnimationFrame(rn);const Ke=V.getElapsedTime();de.children.forEach(Ye=>{var Ue;if((Ue=Ye.userData)!=null&&Ue.isBeacon){const ct=Ye.userData.baseScale+Math.sin(Ke*4.5)*.45;Ye.scale.set(ct,ct,1)}}),R.update(),P.render(F,G)};return rn(),()=>{cancelAnimationFrame(bt),window.removeEventListener("resize",mt),P.domElement.removeEventListener("click",Rt),R.dispose(),P.dispose()}},[v,w,S,_,p]),lt.useEffect(()=>{d.current&&(d.current.autoRotate=p)},[p]);const D=C=>{const k=f.current.find(O=>O.bp>=C);k&&u.current&&d.current&&(d.current.target.set(0,k.y,0),u.current.position.set(11,k.y+2,13),d.current.update())},I=()=>{u.current&&d.current&&(d.current.target.set(0,0,0),u.current.position.set(16,4,24),d.current.update())};return M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsxs("div",{children:[M.jsxs("h3",{className:"panel-title",children:[M.jsx(ah,{size:17,color:"#06b6d4"}),"Interactive DNA Digital Twin (WebGL 3D Helix)"]}),M.jsxs("div",{className:"muted",children:["Rendering bp ",v.startBp,"–",v.startBp+v.seq.length-1," of"," ",s.length," bp • Drag to rotate, scroll to zoom, click any base pair to inspect"]})]}),M.jsxs("div",{style:{display:"flex",gap:"6px",flexWrap:"wrap"},children:[M.jsxs("button",{className:`btn-ghost ${_==="hybrid"?"active":""}`,onClick:()=>x("hybrid"),children:[M.jsx(a0,{size:14})," Base + Region"]}),M.jsxs("button",{className:`btn-ghost ${_==="region"?"active":""}`,onClick:()=>x("region"),children:[M.jsx(Qv,{size:14})," ORF / Mutation Heatmap"]}),M.jsxs("button",{className:`btn-ghost ${p?"active":""}`,onClick:()=>g(C=>!C),children:[M.jsx(v0,{size:14})," ",p?"Spinning":"Paused"]}),M.jsx("button",{className:"btn-ghost",onClick:I,children:"Reset View"})]})]}),M.jsxs("div",{className:"twin-container",children:[M.jsx("div",{ref:l,style:{width:"100%",height:"100%"}}),M.jsxs("div",{className:"twin-overlay-top",children:[M.jsxs("div",{className:"legend-row",style:{background:"rgba(8,13,26,0.8)",padding:"6px 12px",borderRadius:10,border:"1px solid rgba(148,163,184,0.16)"},children:[M.jsxs("span",{children:[M.jsx("span",{className:"legend-dot",style:{background:"#10b981"}}),"A"]}),M.jsxs("span",{children:[M.jsx("span",{className:"legend-dot",style:{background:"#f43f5e"}}),"T"]}),M.jsxs("span",{children:[M.jsx("span",{className:"legend-dot",style:{background:"#f59e0b"}}),"G"]}),M.jsxs("span",{children:[M.jsx("span",{className:"legend-dot",style:{background:"#06b6d4"}}),"C"]}),M.jsxs("span",{children:[M.jsx("span",{className:"legend-dot",style:{background:"#22d3ee"}}),"Highlighted ORF"]}),M.jsxs("span",{children:[M.jsx("span",{className:"legend-dot",style:{background:"#e11d48"}}),"Mutation Beacon"]})]}),M.jsxs("div",{style:{display:"flex",gap:6},children:[w&&M.jsxs("button",{className:"btn-ghost",onClick:()=>D(Number(w.start_bp)),children:[M.jsx(pd,{size:13})," Focus ",w.orf_id]}),t.length>0&&M.jsxs("button",{className:"btn-ghost",style:{borderColor:"rgba(244,63,94,0.45)",color:"#fda4af"},onClick:()=>D(Number(t[0].qry_pos||t[0].ref_pos)),children:[M.jsx(pd,{size:13})," Jump to ",t[0].id]})]})]}),M.jsx("div",{className:"twin-inspector",children:y?M.jsxs(M.Fragment,{children:[M.jsxs("div",{children:[M.jsxs("strong",{className:"mono",style:{color:"#22d3ee"},children:["Position ",y.bp," bp"]})," ","— Pair: ",M.jsxs("span",{className:"mono",children:[y.base," ═ ",y.compBase]})," ","(",y.base==="G"||y.base==="C"?"3 H-bonds":"2 H-bonds",")"]}),M.jsxs("div",{style:{display:"flex",gap:8,alignItems:"center"},children:[y.inOrf&&M.jsxs("span",{className:"pill cyan",children:["Inside ",w==null?void 0:w.orf_id," (",w==null?void 0:w.frame,")"]}),y.mutInfo?M.jsxs("span",{className:"pill danger",children:[y.mutInfo.id,": ",y.mutInfo.hgvs_dna," (",y.mutInfo.aa_change,")"]}):M.jsx("span",{className:"pill live",children:"Wild-type / Concordant"})]})]}):M.jsx("div",{className:"muted",children:"Tip: Click any base-pair sphere or hydrogen bond on the 3D helix to inspect nucleotide pairing, ORF overlap, and mutation status."})})]})]})}function ET({evidence:s}){if(!s)return null;const{detected_gene:e,live_api_connected:t,evidence_count:r,records:a=[]}=s;return M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsxs("div",{children:[M.jsxs("h3",{className:"panel-title",children:[M.jsx(mg,{size:17,color:"#10b981"}),"Evidence-Backed Biological Database Integration"]}),M.jsxs("div",{className:"muted",children:["Detected Locus / Gene: ",M.jsx("strong",{style:{color:"#f1f5f9"},children:e})," • ",r," evidence record(s)"]})]}),M.jsxs("span",{className:`pill ${t?"live":"cyan"}`,children:[M.jsx(w0,{size:13}),t?"Live NCBI / Ensembl / UniProt Connected":"Verified Biological Snapshots + Local Proof"]})]}),M.jsx("div",{className:"evidence-grid",children:a.map((l,u)=>M.jsxs("div",{className:"evidence-card",children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:8},children:[M.jsx("span",{className:"pill cyan",style:{padding:"3px 9px"},children:l.database}),M.jsxs("span",{className:"pill live",style:{padding:"3px 9px"},children:["Conf: ",Math.round(Number(l.confidence||.9)*100),"%"]})]}),M.jsx("div",{className:"mono",style:{fontSize:"0.84rem",fontWeight:600,color:"#38bdf8"},children:l.reference_id}),M.jsx("div",{style:{fontWeight:600,fontSize:"0.86rem"},children:l.title}),M.jsx("div",{className:"muted",style:{fontSize:"0.78rem",lineHeight:1.5,flex:1},children:l.summary}),M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",paddingTop:8,borderTop:"1px solid rgba(148,163,184,0.1)",fontSize:"0.73rem"},children:[M.jsx("span",{className:"muted",children:l.retrieval_mode||l.evidence_type}),l.url&&M.jsxs("a",{href:l.url,target:"_blank",rel:"noreferrer",style:{color:"#22d3ee",textDecoration:"none",display:"inline-flex",alignItems:"center",gap:4,fontWeight:500},children:["Open Record ",M.jsx(s0,{size:12})]})]})]},u))})]})}function cg({items:s}){return M.jsx("div",{style:{display:"flex",flexDirection:"column",gap:12},children:s.map((e,t)=>{const r=Number(e.contribution||0),a=Math.min(100,Math.abs(r)*220),l=r>0,u=r===0?"#64748b":l?"#06b6d4":"#f43f5e";return M.jsxs("div",{style:{background:"#0b1120",border:"1px solid rgba(148,163,184,0.12)",borderRadius:10,padding:11},children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",gap:10,marginBottom:4},children:[M.jsx("strong",{style:{fontSize:"0.84rem"},children:e.feature}),M.jsx("span",{className:"mono",style:{fontSize:"0.8rem",fontWeight:600,color:l?"#22d3ee":r<0?"#fb7185":"#94a3b8"},children:r>=0?`+${r.toFixed(3)}`:r.toFixed(3)})]}),M.jsxs("div",{className:"mono muted",style:{fontSize:"0.74rem",marginBottom:6},children:["Observed: ",e.observed_value]}),M.jsx("div",{className:"xai-bar-track",style:{marginBottom:6},children:M.jsx("div",{className:"xai-bar-fill",style:{width:`${a}%`,background:u}})}),M.jsx("div",{className:"muted",style:{fontSize:"0.77rem",lineHeight:1.45},children:e.explanation})]},t)})})}function TT({xaiReport:s}){var l;if(!s)return null;const{model_architecture:e,coding_potential:t,variant_impact:r,confidence_calibration:a}=s;return M.jsx("div",{style:{display:"flex",flexDirection:"column",gap:16},children:M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsxs("div",{children:[M.jsxs("h3",{className:"panel-title",children:[M.jsx(pg,{size:17,color:"#22d3ee"}),"Explainable AI (XAI) Attribution & Reasoning Audit"]}),M.jsx("div",{className:"muted",children:e})]}),M.jsxs("span",{className:"pill live",children:["Model Confidence: ",Math.round(((a==null?void 0:a.overall_confidence)||.8)*100),"%"]})]}),M.jsxs("div",{style:{display:"grid",gridTemplateColumns:r?"1fr 1fr":"1fr",gap:16},children:[M.jsxs("div",{style:{background:"#10182b",borderRadius:12,padding:14,border:"1px solid rgba(148,163,184,0.14)"},children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[M.jsxs("div",{children:[M.jsx("div",{className:"kpi-label",children:"Coding Potential Score"}),M.jsx("div",{className:"kpi-value",style:{color:"#22d3ee"},children:t.score}),M.jsx("div",{className:"muted",children:t.label})]}),M.jsxs("span",{className:"pill cyan",children:["Base prior: ",t.base_prior]})]}),M.jsx(cg,{items:t.attributions||[]})]}),r&&M.jsxs("div",{style:{background:"#10182b",borderRadius:12,padding:14,border:"1px solid rgba(244,63,94,0.25)"},children:[M.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[M.jsxs("div",{children:[M.jsx("div",{className:"kpi-label",children:"Variant Pathogenicity / Impact Score"}),M.jsx("div",{className:"kpi-value",style:{color:r.overall_risk_score>=.7?"#fb7185":r.overall_risk_score>=.4?"#fbbf24":"#34d399"},children:r.overall_risk_score}),M.jsx("div",{className:"muted",children:r.classification})]}),M.jsxs("span",{className:"pill warn",children:["Prior: ",r.base_prior]})]}),M.jsx(cg,{items:r.attributions||[]}),((l=r.reasoning_steps)==null?void 0:l.length)>0&&M.jsxs("div",{style:{marginTop:14,paddingTop:12,borderTop:"1px solid rgba(148,163,184,0.14)"},children:[M.jsx("div",{className:"kpi-label",style:{marginBottom:8},children:"Step-by-Step Decision Trace"}),r.reasoning_steps.map((u,d)=>M.jsxs("div",{style:{display:"flex",gap:8,fontSize:"0.78rem",marginBottom:6},children:[M.jsx(E0,{size:14,color:"#fb7185",style:{flexShrink:0,marginTop:2}}),M.jsx("span",{children:u})]},d))]})]})]}),M.jsxs("div",{style:{marginTop:14,padding:12,borderRadius:10,background:"rgba(16,185,129,0.07)",border:"1px solid rgba(16,185,129,0.22)"},children:[M.jsx("div",{className:"kpi-label",style:{color:"#34d399",marginBottom:6},children:"Confidence Calibration Factors"}),M.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:14},children:((a==null?void 0:a.factors)||[]).map((u,d)=>M.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:6,fontSize:"0.79rem"},children:[M.jsx(oh,{size:14,color:"#34d399"})," ",u]},d))})]})]})})}const wT={Critical:"danger",High:"danger",Moderate:"warn",Low:"live"};function AT({comparison:s,onFocusPosition:e}){if(!s)return M.jsxs("div",{className:"panel",children:[M.jsx("div",{className:"panel-header",children:M.jsxs("h3",{className:"panel-title",children:[M.jsx(fd,{size:17,color:"#f43f5e"}),"Visual Mutation Explorer"]})}),M.jsx("div",{className:"muted",children:"No reference FASTA sequence was provided. Paste or upload a reference FASTA (or select a curated preset) to align sequences and explore SNPs, insertions, deletions, and protein consequences."})]});const{reference_header:t,alignment_length:r,matches:a,mismatches:l,gaps:u,identity_pct:d,total_mutations:f,mutations:p=[],alignment_blocks:g=[]}=s;return M.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsxs("div",{children:[M.jsxs("h3",{className:"panel-title",children:[M.jsx(fd,{size:17,color:"#f43f5e"}),"Visual Mutation Explorer"]}),M.jsxs("div",{className:"muted",children:["Reference: ",M.jsx("span",{className:"mono",children:t})," • ",r," aligned positions (",a," matches, ",l," SNPs, ",u," gap bases)"]})]}),M.jsxs("div",{style:{display:"flex",gap:8},children:[M.jsxs("span",{className:"pill cyan",children:[d,"% Identity"]}),M.jsxs("span",{className:`pill ${f>0?"danger":"live"}`,children:[f," Variant(s)"]})]})]}),p.length>0?M.jsx("div",{style:{overflowX:"auto"},children:M.jsxs("table",{className:"data-table",children:[M.jsx("thead",{children:M.jsxs("tr",{children:[M.jsx("th",{children:"ID"}),M.jsx("th",{children:"Type"}),M.jsx("th",{children:"HGVS / Pos"}),M.jsx("th",{children:"Codon Change"}),M.jsx("th",{children:"Protein Effect"}),M.jsx("th",{children:"Consequence"}),M.jsx("th",{children:"Severity"}),M.jsx("th",{children:"3D"})]})}),M.jsx("tbody",{children:p.map(_=>M.jsxs("tr",{children:[M.jsx("td",{className:"mono",style:{fontWeight:600},children:_.id}),M.jsx("td",{children:_.type}),M.jsx("td",{className:"mono",style:{color:"#fda4af"},children:_.hgvs_dna}),M.jsx("td",{className:"mono",style:{fontSize:"0.75rem"},children:_.codon_change}),M.jsx("td",{className:"mono",style:{fontWeight:600},children:_.aa_change}),M.jsxs("td",{children:[M.jsx("div",{children:_.consequence}),M.jsx("div",{className:"muted",style:{fontSize:"0.73rem",marginTop:2},children:_.rationale})]}),M.jsx("td",{children:M.jsxs("span",{className:`pill ${wT[_.severity]||"warn"}`,children:[M.jsx(b0,{size:12})," ",_.severity]})}),M.jsx("td",{children:M.jsxs("button",{className:"btn-ghost",onClick:()=>e==null?void 0:e(Number(_.qry_pos||_.ref_pos)),title:"Focus this mutation on the 3D DNA Digital Twin",children:[M.jsx(pd,{size:13})," 3D"]})})]},_.id))})]})}):M.jsx("div",{className:"pill live",children:"100% Sequence Concordance — Zero mutations detected."})]}),M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsx("h3",{className:"panel-title",children:"Pairwise Alignment Diff Track"}),M.jsx("span",{className:"muted",children:"| match • * SNP mismatch • - indel gap"})]}),g.map(_=>M.jsxs("div",{className:"alignment-block",children:[M.jsxs("div",{style:{display:"flex",gap:12},children:[M.jsxs("span",{className:"muted",style:{minWidth:85},children:["REF ",String(_.ref_start).padStart(4," "),":"]}),M.jsx("span",{children:_.ref_seq.split("").map((x,y)=>{const T=_.qry_seq[y],w=x==="-"||T==="-"?"base-gap":x!==T?"base-mut":"";return M.jsx("span",{className:w,children:x},y)})})]}),M.jsxs("div",{style:{display:"flex",gap:12},children:[M.jsx("span",{className:"muted",style:{minWidth:85},children:"MATCH    :"}),M.jsx("span",{className:"base-match",children:_.match_line.split("").map((x,y)=>M.jsx("span",{className:x==="*"?"base-mut":x===" "?"base-gap":"",children:x},y))})]}),M.jsxs("div",{style:{display:"flex",gap:12},children:[M.jsxs("span",{className:"muted",style:{minWidth:85},children:["QRY ",String(_.qry_start).padStart(4," "),":"]}),M.jsx("span",{children:_.qry_seq.split("").map((x,y)=>{const T=_.ref_seq[y],w=x==="-"||T==="-"?"base-gap":x!==T?"base-mut":"";return M.jsx("span",{className:w,children:x},y)})})]})]},_.aln_start))]})]})}const CT=["Summarize the sequence composition, GC% and melting temperature.","Explain the top six-frame ORF and its coding potential score.","Why were the detected mutations flagged by Explainable AI?","Cite the supporting NCBI, Ensembl, and ClinVar evidence IDs."];function RT({analysis:s}){const[e,t]=lt.useState([{role:"assistant",mode:"Grounded Bio-Assistant",text:"Hello! I am grounded directly in your active GeneX AI analysis. Ask me about GC content, six-frame ORFs, mutation pathogenicity, XAI feature attributions, or database citations.",citations:[]}]),[r,a]=lt.useState(""),[l,u]=lt.useState(!1),d=lt.useRef(null);lt.useEffect(()=>{var p,g;t([{role:"assistant",mode:"Grounded Bio-Assistant",text:`Loaded analysis for "${(s==null?void 0:s.header)||"sequence"}" (${((p=s==null?void 0:s.composition)==null?void 0:p.length_bp)||0} bp, GC=${((g=s==null?void 0:s.composition)==null?void 0:g.gc_content_pct)||0}%). Ask any question grounded in these results!`,citations:[]}])},[s==null?void 0:s.header,s==null?void 0:s.full_length_bp]),lt.useEffect(()=>{var p;(p=d.current)==null||p.scrollIntoView({behavior:"smooth"})},[e]);const f=async p=>{const g=(p??r).trim();if(!(!g||!s||l)){t(_=>[..._,{role:"user",text:g}]),p||a(""),u(!0);try{const _=await D0(g,s);t(x=>[...x,{role:"assistant",text:_.answer,mode:_.mode,citations:_.citations||[]}])}catch(_){t(x=>[...x,{role:"assistant",text:`Error querying assistant: ${_.message}`,mode:"Error",citations:[]}])}finally{u(!1)}}};return M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsxs("div",{children:[M.jsxs("h3",{className:"panel-title",children:[M.jsx(fg,{size:17,color:"#22d3ee"}),"AI Research Assistant (Grounded in Sequence Results)"]}),M.jsx("div",{className:"muted",children:"Every answer cites computed ORFs, mutations, XAI attributions, and biological database accessions"})]}),M.jsxs("span",{className:"pill cyan",children:[M.jsx(ah,{size:12})," Strict Grounding"]})]}),M.jsx("div",{className:"quick-chips",children:CT.map(p=>M.jsx("button",{className:"chip-btn",onClick:()=>f(p),disabled:l,children:p},p))}),M.jsxs("div",{className:"chat-box",children:[M.jsxs("div",{className:"chat-messages",children:[e.map((p,g)=>{var _;return M.jsxs("div",{className:`chat-msg ${p.role}`,children:[p.role==="assistant"&&p.mode&&M.jsx("div",{className:"muted",style:{fontSize:"0.7rem",marginBottom:4},children:p.mode}),M.jsx("div",{children:p.text}),((_=p.citations)==null?void 0:_.length)>0&&M.jsx("div",{style:{display:"flex",flexWrap:"wrap",gap:6,marginTop:8},children:p.citations.map((x,y)=>M.jsx("span",{className:"pill cyan",style:{padding:"2px 8px",fontSize:"0.69rem"},children:x},y))})]},g)}),l&&M.jsx("div",{className:"chat-msg assistant muted",children:"Synthesizing grounded biological explanation..."}),M.jsx("div",{ref:d})]}),M.jsxs("form",{onSubmit:p=>{p.preventDefault(),f()},style:{display:"flex",gap:8},children:[M.jsx("input",{className:"text-input",placeholder:"Ask about GC%, ORFs, mutations, XAI scores, or NCBI/ClinVar evidence...",value:r,onChange:p=>a(p.target.value)}),M.jsxs("button",{type:"submit",className:"btn-primary",style:{width:"auto",padding:"10px 18px"},disabled:l||!r.trim(),children:[M.jsx(S0,{size:15})," Ask"]})]})]})]})}function bT({orfAnalysis:s,seqLength:e,selectedOrf:t,onSelectOrf:r}){if(!s)return null;const{frames:a=[],orfs:l=[],total_orfs_detected:u}=s;return M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsxs("div",{children:[M.jsxs("h3",{className:"panel-title",children:[M.jsx(gg,{size:17,color:"#8b5cf6"}),"Six-Frame ORF Detection (+1, +2, +3, -1, -2, -3)"]}),M.jsx("div",{className:"muted",children:"Standard Genetic Code (NCBI Table 1) • Click an ORF to highlight its region on the 3D DNA Digital Twin"})]}),M.jsxs("span",{className:"pill cyan",children:[u," ORF(s) detected"]})]}),M.jsx("div",{style:{background:"#070b16",border:"1px solid rgba(148,163,184,0.14)",borderRadius:12,padding:12,marginBottom:16},children:a.map(d=>{const f=l.filter(p=>p.frame===d.frame);return M.jsxs("div",{style:{display:"grid",gridTemplateColumns:"56px 1fr 110px",alignItems:"center",gap:10,marginBottom:8},children:[M.jsx("span",{className:"mono",style:{fontSize:"0.78rem",fontWeight:600,color:d.strand==="+"?"#22d3ee":"#a78bfa"},children:d.frame}),M.jsx("div",{style:{position:"relative",height:18,background:"rgba(30,41,59,0.5)",borderRadius:6,overflow:"hidden"},children:f.map(p=>{const g=(p.start_bp-1)/Math.max(1,e)*100,_=Math.max(2,(p.end_bp-p.start_bp+1)/Math.max(1,e)*100),x=(t==null?void 0:t.orf_id)===p.orf_id;return M.jsx("button",{onClick:()=>r(p),title:`${p.orf_id} (${p.start_bp}-${p.end_bp} bp, ${p.length_aa} aa)`,style:{position:"absolute",left:`${g}%`,width:`${_}%`,top:2,bottom:2,borderRadius:4,border:x?"1.5px solid #fff":"none",cursor:"pointer",background:d.strand==="+"?"linear-gradient(90deg, #06b6d4, #3b82f6)":"linear-gradient(90deg, #8b5cf6, #ec4899)"}},p.orf_id)})}),M.jsxs("span",{className:"muted mono",style:{fontSize:"0.72rem",textAlign:"right"},children:[d.orf_count," ORF • ",d.stop_codons_count," stop"]})]},d.frame)})}),l.length>0?M.jsx("div",{style:{overflowX:"auto"},children:M.jsxs("table",{className:"data-table",children:[M.jsx("thead",{children:M.jsxs("tr",{children:[M.jsx("th",{children:"ORF"}),M.jsx("th",{children:"Frame"}),M.jsx("th",{children:"Coordinates"}),M.jsx("th",{children:"Length"}),M.jsx("th",{children:"Coding Score"}),M.jsx("th",{children:"Kozak / GC3"}),M.jsx("th",{children:"Protein Preview"})]})}),M.jsx("tbody",{children:l.map(d=>{const f=(t==null?void 0:t.orf_id)===d.orf_id;return M.jsxs("tr",{onClick:()=>r(d),style:{cursor:"pointer",background:f?"rgba(6,182,212,0.12)":void 0},children:[M.jsxs("td",{className:"mono",style:{fontWeight:600,color:"#22d3ee"},children:[d.orf_id,d.rank===1&&M.jsx("span",{className:"pill live",style:{marginLeft:6,padding:"2px 6px",fontSize:"0.66rem"},children:"Top"})]}),M.jsx("td",{className:"mono",children:d.frame}),M.jsxs("td",{className:"mono",children:[d.start_bp,"..",d.end_bp," bp"]}),M.jsxs("td",{className:"mono",children:[d.length_nt," nt / ",M.jsxs("strong",{children:[d.length_aa," aa"]})]}),M.jsx("td",{children:M.jsx("span",{className:"pill cyan",style:{padding:"2px 8px"},children:d.coding_score})}),M.jsxs("td",{className:"mono",style:{fontSize:"0.75rem"},children:["Kozak ",d.kozak_score," • GC3 ",d.gc3_pct,"%"]}),M.jsxs("td",{className:"mono",style:{fontSize:"0.72rem",color:"#cbd5e1",maxWidth:260,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:[M.jsx(Ol,{size:12,style:{marginRight:4,verticalAlign:"-2px"}}),d.protein_sequence]})]},d.orf_id)})})]})}):M.jsx("div",{className:"muted",children:"No ORFs met the minimum length threshold. Try lowering the minimum ORF length."})]})}function PT({fasta:s=""}){const[e,t]=lt.useState("GAATTC"),[r,a]=lt.useState(null),[l,u]=lt.useState(!1),[d,f]=lt.useState(""),[p,g]=lt.useState(!1),_=async()=>{if(s.trim()){u(!0),f("");try{const y=await L0(s,e);a(y)}catch(y){f(y.message||"Could not run sequence tools.")}finally{u(!1)}}};lt.useEffect(()=>{_()},[s]);const x=async()=>{if(r!=null&&r.reverse_complement)try{await navigator.clipboard.writeText(r.reverse_complement),g(!0),setTimeout(()=>g(!1),1500)}catch{f("Clipboard access was blocked by the browser.")}};return M.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[M.jsxs("section",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsxs("h2",{className:"panel-title",children:[M.jsx(Ol,{size:18,color:"#22d3ee"})," Sequence Toolkit"]}),M.jsxs("span",{className:"pill live",children:[(r==null?void 0:r.length_bp)||0," bp loaded"]})]}),M.jsx("p",{className:"muted",style:{marginTop:0},children:"Explore reverse complement, six-frame protein translations, restriction enzyme sites and custom IUPAC motif matches."}),M.jsxs("div",{style:{display:"flex",gap:9,flexWrap:"wrap",alignItems:"end"},children:[M.jsxs("div",{style:{flex:"1 1 220px"},children:[M.jsx("label",{className:"field-label",children:"Custom DNA motif (IUPAC symbols supported)"}),M.jsx("input",{className:"text-input",value:e,onChange:y=>t(y.target.value),placeholder:"e.g. GAATTC or GGNCC"})]}),M.jsxs("button",{className:"btn-primary",onClick:_,disabled:l||!s.trim(),children:[l?M.jsx(g0,{size:15,className:"spin"}):M.jsx(_g,{size:15})," ",l?"Scanning...":"Run toolkit"]})]}),d&&M.jsx("p",{style:{color:"#fda4af",fontSize:"0.82rem"},children:d})]}),r&&M.jsxs(M.Fragment,{children:[M.jsxs("section",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsx("h3",{className:"panel-title",children:"Reverse Complement"}),M.jsxs("button",{className:"btn-ghost",onClick:x,children:[p?M.jsx(oh,{size:14}):M.jsx(t0,{size:14})," ",p?"Copied":"Copy sequence"]})]}),M.jsx("div",{className:"mono",style:{lineHeight:1.8,overflowWrap:"anywhere",color:"#67e8f9",fontSize:"0.82rem"},children:r.reverse_complement})]}),M.jsxs("section",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsx("h3",{className:"panel-title",children:"Restriction Enzyme Map"}),M.jsxs("span",{className:"pill",children:[r.restriction_sites.length," enzyme types found"]})]}),r.restriction_sites.length?M.jsx("div",{style:{overflowX:"auto"},children:M.jsxs("table",{className:"data-table",children:[M.jsx("thead",{children:M.jsxs("tr",{children:[M.jsx("th",{children:"Enzyme"}),M.jsx("th",{children:"Recognition site"}),M.jsx("th",{children:"Hits"}),M.jsx("th",{children:"Positions (1-based)"})]})}),M.jsx("tbody",{children:r.restriction_sites.map(y=>M.jsxs("tr",{children:[M.jsx("td",{children:y.enzyme}),M.jsx("td",{className:"mono",children:y.recognition_site}),M.jsx("td",{children:y.count}),M.jsx("td",{className:"mono",children:y.positions_1based.join(", ")})]},y.enzyme))})]})}):M.jsx("p",{className:"muted",children:"No listed restriction sites were found in this sequence."}),r.custom_motif&&M.jsxs("div",{style:{marginTop:14,padding:12,borderRadius:10,background:"rgba(34,211,238,0.07)",border:"1px solid rgba(34,211,238,0.18)"},children:[M.jsxs("strong",{children:["Custom motif ",r.custom_motif.motif]}),M.jsxs("div",{className:"muted",style:{marginTop:5},children:[r.custom_motif.count," match(es) at: ",r.custom_motif.positions_1based.length?r.custom_motif.positions_1based.join(", "):"none"]})]})]}),M.jsxs("section",{className:"panel",children:[M.jsxs("div",{className:"panel-header",children:[M.jsx("h3",{className:"panel-title",children:"Six-Frame Translation Preview"}),M.jsx("span",{className:"pill",children:"Standard genetic code"})]}),M.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(220px, 1fr))",gap:10},children:r.translations.map(y=>M.jsxs("div",{style:{padding:12,borderRadius:10,background:"rgba(15,23,42,0.7)",border:"1px solid rgba(148,163,184,0.15)"},children:[M.jsxs("div",{style:{color:"#a78bfa",fontWeight:700,marginBottom:7},children:[y.frame," frame"]}),M.jsx("div",{className:"mono",style:{overflowWrap:"anywhere",lineHeight:1.7,fontSize:"0.78rem"},children:y.protein||"—"})]},y.frame))})]}),M.jsx("p",{className:"muted",style:{fontSize:"0.72rem"},children:r.disclaimer})]})]})}const hd=["FASTA Parsing & Validation","Nucleotide Composition & GC Windowing","Six-Frame Translation & ORF Detection","Reference Alignment & Mutation Calling","Explainable AI Attribution","Biological Database Evidence Retrieval"],NT=[{id:"twin",label:"3D Twin & Composition",icon:ah},{id:"orfs",label:"Six-Frame ORFs",icon:gg},{id:"toolkit",label:"Sequence Toolkit",icon:_g},{id:"mutations",label:"Mutation Explorer",icon:fd},{id:"xai",label:"Explainable AI",icon:pg},{id:"evidence",label:"Database Evidence",icon:mg},{id:"assistant",label:"AI Assistant",icon:fg}];function DT(){const[s,e]=lt.useState([]),[t,r]=lt.useState(""),[a,l]=lt.useState(""),[u,d]=lt.useState(""),[f,p]=lt.useState(""),[g,_]=lt.useState(!0),[x,y]=lt.useState(!1),[T,w]=lt.useState(-1),[S,v]=lt.useState(""),[D,I]=lt.useState(null),[C,k]=lt.useState("twin"),[O,F]=lt.useState(null),[G,P]=lt.useState(null),[R,z]=lt.useState(!1);lt.useEffect(()=>{P0().then(N=>{if(e(N),N.length>0){const $=N[0];r($.id),l($.sample_fasta),d($.reference_fasta),p($.gene),ne($.sample_fasta,$.reference_fasta,$.gene,!0)}}).catch(N=>v(N.message))},[]);const ne=async(N=a,$=u,Ce=f,J=g)=>{var xe;v(""),y(!0),w(0);const he=setInterval(()=>{w(me=>me<hd.length-1?me+1:me)},170);try{const me=await N0({sample_fasta:N,reference_fasta:$,gene_hint:Ce,min_orf_nt:30,live_lookup:J});clearInterval(he),w(hd.length),I(me),F(((xe=me.orf_analysis)==null?void 0:xe.top_orf)||null),P(null)}catch(me){clearInterval(he),w(-1),v(me.message||"Analysis failed.")}finally{y(!1)}},Q=N=>{r(N.id),l(N.sample_fasta),d(N.reference_fasta),p(N.gene),ne(N.sample_fasta,N.reference_fasta,N.gene,g)},ue=N=>{if(!N)return;const $=new FileReader;$.onload=Ce=>{var he;const J=String(((he=Ce.target)==null?void 0:he.result)||"");r(""),l(J),p(""),ne(J,u,"",g)},$.readAsText(N)},de=N=>{P(N),k("twin")},ae=N=>{F(N),P(Number(N.start_bp))},ce=D==null?void 0:D.composition,H=D==null?void 0:D.orf_analysis,oe=D==null?void 0:D.comparison,se=D==null?void 0:D.xai_report;return M.jsxs("div",{className:"app-shell",children:[M.jsxs("header",{className:"header-bar",children:[M.jsxs("div",{className:"brand-group",children:[M.jsx("div",{className:"brand-logo",children:M.jsx(Ol,{size:23})}),M.jsxs("div",{children:[M.jsx("h1",{className:"brand-title",children:"GeneX AI"}),M.jsx("p",{className:"brand-sub",children:"Explainable DNA Digital Twin • Six-Frame ORF Engine • Evidence-Backed Mutation Explorer"})]})]}),M.jsxs("div",{className:"status-pills",children:[M.jsxs("span",{className:"pill live",children:[M.jsx(hg,{size:13})," Bioinformatics Engine Ready"]}),M.jsx("span",{className:"pill cyan",children:"3D WebGL Digital Twin"}),M.jsx("span",{className:"pill",children:"NCBI / Ensembl / UniProt / ClinVar"})]})]}),M.jsxs("div",{className:"grid-main",children:[M.jsxs("aside",{style:{display:"flex",flexDirection:"column",gap:16},children:[M.jsxs("div",{className:"panel",children:[M.jsx("div",{className:"panel-header",children:M.jsxs("h2",{className:"panel-title",children:[M.jsx(c0,{size:17,color:"#06b6d4"}),"Sequence & FASTA Input"]})}),M.jsx("div",{className:"muted",style:{marginBottom:8},children:"Quick Demo Presets:"}),M.jsx("div",{className:"preset-grid",children:s.map(N=>M.jsxs("button",{className:`preset-btn ${t===N.id?"active":""}`,onClick:()=>Q(N),children:[M.jsx("span",{className:"gene-tag",children:N.gene}),M.jsx("span",{className:"preset-name",children:N.name.split("(")[0].trim()})]},N.id))}),M.jsxs("label",{className:`dropzone ${R?"dragging":""}`,onDragOver:N=>{N.preventDefault(),z(!0)},onDragLeave:()=>z(!1),onDrop:N=>{var $;N.preventDefault(),z(!1),ue(($=N.dataTransfer.files)==null?void 0:$[0])},children:[M.jsx("input",{type:"file",accept:".fasta,.fa,.fna,.txt",style:{display:"none"},onChange:N=>{var $;return ue(($=N.target.files)==null?void 0:$[0])}}),M.jsxs("div",{style:{fontSize:"0.82rem",fontWeight:600},children:["Drop ",M.jsx("code",{children:".fasta"})," / ",M.jsx("code",{children:".fa"})," file or click to upload"]}),M.jsx("div",{className:"muted",style:{fontSize:"0.73rem",marginTop:2},children:"Processes immediately through all 6 analysis stages"})]}),M.jsxs("div",{style:{marginBottom:10},children:[M.jsxs("label",{className:"field-label",children:[M.jsx("span",{children:"Sample FASTA Sequence"}),M.jsx("button",{type:"button",className:"btn-ghost",style:{padding:"2px 7px",fontSize:"0.7rem"},onClick:()=>{r(""),l("")},children:"Clear"})]}),M.jsx("textarea",{rows:5,className:"fasta-input",placeholder:`>Sample_DNA
ATGCGATCG...`,value:a,onChange:N=>{r(""),l(N.target.value)}})]}),M.jsxs("div",{style:{marginBottom:10},children:[M.jsxs("label",{className:"field-label",children:[M.jsx("span",{children:"Reference FASTA (Optional — for Mutation Explorer)"}),M.jsx("button",{type:"button",className:"btn-ghost",style:{padding:"2px 7px",fontSize:"0.7rem"},onClick:()=>d(""),children:"Clear"})]}),M.jsx("textarea",{rows:4,className:"fasta-input",placeholder:`>Reference_Seq
ATGCGATCG...`,value:u,onChange:N=>d(N.target.value)})]}),M.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr auto",gap:8,marginBottom:12,alignItems:"end"},children:[M.jsxs("div",{children:[M.jsx("label",{className:"field-label",children:"Gene Hint (Optional)"}),M.jsx("input",{className:"text-input",placeholder:"e.g. TP53, HBB, BRCA1",value:f,onChange:N=>p(N.target.value)})]}),M.jsxs("label",{style:{display:"flex",alignItems:"center",gap:6,fontSize:"0.76rem",color:"#94a3b8",paddingBottom:9,cursor:"pointer"},children:[M.jsx("input",{type:"checkbox",checked:g,onChange:N=>_(N.target.checked)}),"Live DB APIs"]})]}),M.jsxs("button",{className:"btn-primary",onClick:()=>ne(),disabled:x||!a.trim(),children:[x?M.jsx(em,{size:17}):M.jsx(p0,{size:16}),x?"Processing DNA Sequence...":"Analyze DNA Sequence"]}),S&&M.jsx("div",{style:{marginTop:10,padding:"9px 11px",borderRadius:9,background:"rgba(244,63,94,0.14)",border:"1px solid rgba(244,63,94,0.4)",color:"#fda4af",fontSize:"0.78rem"},children:S})]}),M.jsxs("div",{className:"panel",children:[M.jsxs("div",{className:"panel-header",style:{marginBottom:6},children:[M.jsx("h3",{className:"panel-title",children:"Pipeline Telemetry"}),D&&M.jsxs("span",{className:"pill live",children:[D.total_duration_ms," ms"]})]}),M.jsx("div",{className:"pipeline-list",children:hd.map((N,$)=>{var Re;const Ce=(Re=D==null?void 0:D.pipeline_steps)==null?void 0:Re[$],J=!x&&(Ce==null?void 0:Ce.status)==="completed",he=!x&&(Ce==null?void 0:Ce.status)==="skipped",xe=x&&$===T,me=x&&$<T;return M.jsxs("div",{className:`pipeline-step ${xe?"running":""}`,children:[M.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[xe?M.jsx(em,{size:14,color:"#22d3ee"}):J||me?M.jsx(oh,{size:14,color:"#10b981"}):M.jsx("span",{style:{width:14,height:14,borderRadius:"50%",border:"1px solid #475569",display:"inline-block"}}),M.jsxs("div",{children:[M.jsx("div",{style:{fontWeight:500},children:N}),Ce&&!x&&M.jsx("div",{className:"muted",style:{fontSize:"0.71rem"},children:Ce.detail})]})]}),Ce&&!x&&M.jsx("span",{className:"mono muted",style:{fontSize:"0.71rem"},children:he?"skip":`${Ce.duration_ms}ms`})]},N)})})]})]}),M.jsx("main",{children:D?M.jsxs(M.Fragment,{children:[M.jsxs("div",{className:"kpi-strip",children:[M.jsxs("div",{className:"kpi-card",children:[M.jsx("div",{className:"kpi-label",children:"Sequence Length"}),M.jsxs("div",{className:"kpi-value",children:[ce.length_bp," bp"]}),M.jsx("div",{className:"kpi-sub",children:D.header.slice(0,34)})]}),M.jsxs("div",{className:"kpi-card",children:[M.jsx("div",{className:"kpi-label",children:"GC Content & Tm"}),M.jsxs("div",{className:"kpi-value",style:{color:"#22d3ee"},children:[ce.gc_content_pct,"%"]}),M.jsxs("div",{className:"kpi-sub",children:["AT: ",ce.at_content_pct,"% • Tm ≈ ",ce.estimated_tm_c," °C"]})]}),M.jsxs("div",{className:"kpi-card",children:[M.jsx("div",{className:"kpi-label",children:"Six-Frame ORFs"}),M.jsx("div",{className:"kpi-value",style:{color:"#a78bfa"},children:H.total_orfs_detected}),M.jsx("div",{className:"kpi-sub",children:H.top_orf?`Top: ${H.top_orf.frame} (${H.top_orf.length_aa} aa)`:"No ORF above threshold"})]}),M.jsxs("div",{className:"kpi-card",children:[M.jsx("div",{className:"kpi-label",children:"Variants Called"}),M.jsx("div",{className:"kpi-value",style:{color:(oe==null?void 0:oe.total_mutations)>0?"#fb7185":"#34d399"},children:oe?oe.total_mutations:"—"}),M.jsx("div",{className:"kpi-sub",children:oe?`${oe.identity_pct}% ref identity`:"Single-seq mode"})]}),M.jsxs("div",{className:"kpi-card",children:[M.jsx("div",{className:"kpi-label",children:"XAI Risk / Coding"}),M.jsx("div",{className:"kpi-value",style:{color:"#fbbf24"},children:se.variant_impact?se.variant_impact.overall_risk_score:se.coding_potential.score}),M.jsx("div",{className:"kpi-sub",children:se.variant_impact?"Variant impact score":se.coding_potential.label})]})]}),M.jsx("div",{className:"tabs-bar",children:NT.map(N=>{const $=N.icon;return M.jsxs("button",{className:`tab-btn ${C===N.id?"active":""}`,onClick:()=>k(N.id),children:[M.jsx($,{size:15}),N.label,N.id==="mutations"&&(oe==null?void 0:oe.total_mutations)>0&&M.jsx("span",{className:"pill danger",style:{padding:"1px 7px",fontSize:"0.7rem"},children:oe.total_mutations})]},N.id)})}),C==="twin"&&M.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[M.jsx(MT,{sequence:D.sequence,orfs:H.orfs,mutations:(oe==null?void 0:oe.mutations)||[],selectedOrf:O,focusPositionBp:G}),M.jsx(I0,{composition:ce})]}),C==="toolkit"&&M.jsx(PT,{fasta:a}),C==="orfs"&&M.jsx(bT,{orfAnalysis:H,seqLength:ce.length_bp,selectedOrf:O,onSelectOrf:ae}),C==="mutations"&&M.jsx(AT,{comparison:oe,onFocusPosition:de}),C==="xai"&&M.jsx(TT,{xaiReport:se}),C==="evidence"&&M.jsx(ET,{evidence:D.evidence}),C==="assistant"&&M.jsx(RT,{analysis:D})]}):M.jsxs("div",{className:"panel",style:{textAlign:"center",padding:60},children:[M.jsx(Ol,{size:40,color:"#06b6d4"}),M.jsx("h2",{style:{marginTop:12},children:"Loading GeneX AI Sequence Engine..."}),M.jsx("p",{className:"muted",children:"Upload a FASTA sequence or pick a preset on the left to begin."})]})})]})]})}Vv.createRoot(document.getElementById("root")).render(M.jsx(Uv.StrictMode,{children:M.jsx(DT,{})}));
