(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();function vg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var ku={exports:{}},Ya={},Bu={exports:{}},Ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var nm;function K_(){if(nm)return Ct;nm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),M=Symbol.iterator;function v(I){return I===null||typeof I!="object"?null:(I=M&&I[M]||I["@@iterator"],typeof I=="function"?I:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,P={};function _(I,Q,we){this.props=I,this.context=Q,this.refs=P,this.updater=we||x}_.prototype.isReactComponent={},_.prototype.setState=function(I,Q){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,Q,"setState")},_.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function g(){}g.prototype=_.prototype;function C(I,Q,we){this.props=I,this.context=Q,this.refs=P,this.updater=we||x}var k=C.prototype=new g;k.constructor=C,w(k,_.prototype),k.isPureReactComponent=!0;var L=Array.isArray,F=Object.prototype.hasOwnProperty,U={current:null},y={key:!0,ref:!0,__self:!0,__source:!0};function b(I,Q,we){var ne,ge={},Me=null,De=null;if(Q!=null)for(ne in Q.ref!==void 0&&(De=Q.ref),Q.key!==void 0&&(Me=""+Q.key),Q)F.call(Q,ne)&&!y.hasOwnProperty(ne)&&(ge[ne]=Q[ne]);var Se=arguments.length-2;if(Se===1)ge.children=we;else if(1<Se){for(var te=Array(Se),Ae=0;Ae<Se;Ae++)te[Ae]=arguments[Ae+2];ge.children=te}if(I&&I.defaultProps)for(ne in Se=I.defaultProps,Se)ge[ne]===void 0&&(ge[ne]=Se[ne]);return{$$typeof:s,type:I,key:Me,ref:De,props:ge,_owner:U.current}}function $(I,Q){return{$$typeof:s,type:I.type,key:Q,ref:I.ref,props:I.props,_owner:I._owner}}function H(I){return typeof I=="object"&&I!==null&&I.$$typeof===s}function j(I){var Q={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(we){return Q[we]})}var ee=/\/+/g;function W(I,Q){return typeof I=="object"&&I!==null&&I.key!=null?j(""+I.key):Q.toString(36)}function O(I,Q,we,ne,ge){var Me=typeof I;(Me==="undefined"||Me==="boolean")&&(I=null);var De=!1;if(I===null)De=!0;else switch(Me){case"string":case"number":De=!0;break;case"object":switch(I.$$typeof){case s:case e:De=!0}}if(De)return De=I,ge=ge(De),I=ne===""?"."+W(De,0):ne,L(ge)?(we="",I!=null&&(we=I.replace(ee,"$&/")+"/"),O(ge,Q,we,"",function(Ae){return Ae})):ge!=null&&(H(ge)&&(ge=$(ge,we+(!ge.key||De&&De.key===ge.key?"":(""+ge.key).replace(ee,"$&/")+"/")+I)),Q.push(ge)),1;if(De=0,ne=ne===""?".":ne+":",L(I))for(var Se=0;Se<I.length;Se++){Me=I[Se];var te=ne+W(Me,Se);De+=O(Me,Q,we,te,ge)}else if(te=v(I),typeof te=="function")for(I=te.call(I),Se=0;!(Me=I.next()).done;)Me=Me.value,te=ne+W(Me,Se++),De+=O(Me,Q,we,te,ge);else if(Me==="object")throw Q=String(I),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.");return De}function ie(I,Q,we){if(I==null)return I;var ne=[],ge=0;return O(I,ne,"","",function(Me){return Q.call(we,Me,ge++)}),ne}function q(I){if(I._status===-1){var Q=I._result;Q=Q(),Q.then(function(we){(I._status===0||I._status===-1)&&(I._status=1,I._result=we)},function(we){(I._status===0||I._status===-1)&&(I._status=2,I._result=we)}),I._status===-1&&(I._status=0,I._result=Q)}if(I._status===1)return I._result.default;throw I._result}var K={current:null},J={transition:null},Y={ReactCurrentDispatcher:K,ReactCurrentBatchConfig:J,ReactCurrentOwner:U};function V(){throw Error("act(...) is not supported in production builds of React.")}return Ct.Children={map:ie,forEach:function(I,Q,we){ie(I,function(){Q.apply(this,arguments)},we)},count:function(I){var Q=0;return ie(I,function(){Q++}),Q},toArray:function(I){return ie(I,function(Q){return Q})||[]},only:function(I){if(!H(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},Ct.Component=_,Ct.Fragment=t,Ct.Profiler=o,Ct.PureComponent=C,Ct.StrictMode=r,Ct.Suspense=p,Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,Ct.act=V,Ct.cloneElement=function(I,Q,we){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var ne=w({},I.props),ge=I.key,Me=I.ref,De=I._owner;if(Q!=null){if(Q.ref!==void 0&&(Me=Q.ref,De=U.current),Q.key!==void 0&&(ge=""+Q.key),I.type&&I.type.defaultProps)var Se=I.type.defaultProps;for(te in Q)F.call(Q,te)&&!y.hasOwnProperty(te)&&(ne[te]=Q[te]===void 0&&Se!==void 0?Se[te]:Q[te])}var te=arguments.length-2;if(te===1)ne.children=we;else if(1<te){Se=Array(te);for(var Ae=0;Ae<te;Ae++)Se[Ae]=arguments[Ae+2];ne.children=Se}return{$$typeof:s,type:I.type,key:ge,ref:Me,props:ne,_owner:De}},Ct.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:l,_context:I},I.Consumer=I},Ct.createElement=b,Ct.createFactory=function(I){var Q=b.bind(null,I);return Q.type=I,Q},Ct.createRef=function(){return{current:null}},Ct.forwardRef=function(I){return{$$typeof:f,render:I}},Ct.isValidElement=H,Ct.lazy=function(I){return{$$typeof:S,_payload:{_status:-1,_result:I},_init:q}},Ct.memo=function(I,Q){return{$$typeof:h,type:I,compare:Q===void 0?null:Q}},Ct.startTransition=function(I){var Q=J.transition;J.transition={};try{I()}finally{J.transition=Q}},Ct.unstable_act=V,Ct.useCallback=function(I,Q){return K.current.useCallback(I,Q)},Ct.useContext=function(I){return K.current.useContext(I)},Ct.useDebugValue=function(){},Ct.useDeferredValue=function(I){return K.current.useDeferredValue(I)},Ct.useEffect=function(I,Q){return K.current.useEffect(I,Q)},Ct.useId=function(){return K.current.useId()},Ct.useImperativeHandle=function(I,Q,we){return K.current.useImperativeHandle(I,Q,we)},Ct.useInsertionEffect=function(I,Q){return K.current.useInsertionEffect(I,Q)},Ct.useLayoutEffect=function(I,Q){return K.current.useLayoutEffect(I,Q)},Ct.useMemo=function(I,Q){return K.current.useMemo(I,Q)},Ct.useReducer=function(I,Q,we){return K.current.useReducer(I,Q,we)},Ct.useRef=function(I){return K.current.useRef(I)},Ct.useState=function(I){return K.current.useState(I)},Ct.useSyncExternalStore=function(I,Q,we){return K.current.useSyncExternalStore(I,Q,we)},Ct.useTransition=function(){return K.current.useTransition()},Ct.version="18.3.1",Ct}var im;function df(){return im||(im=1,Bu.exports=K_()),Bu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rm;function $_(){if(rm)return Ya;rm=1;var s=df(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,p,h){var S,M={},v=null,x=null;h!==void 0&&(v=""+h),p.key!==void 0&&(v=""+p.key),p.ref!==void 0&&(x=p.ref);for(S in p)r.call(p,S)&&!l.hasOwnProperty(S)&&(M[S]=p[S]);if(f&&f.defaultProps)for(S in p=f.defaultProps,p)M[S]===void 0&&(M[S]=p[S]);return{$$typeof:e,type:f,key:v,ref:x,props:M,_owner:o.current}}return Ya.Fragment=t,Ya.jsx=u,Ya.jsxs=u,Ya}var sm;function Z_(){return sm||(sm=1,ku.exports=$_()),ku.exports}var E=Z_(),je=df();const J_=vg(je);var pl={},zu={exports:{}},Qn={},Hu={exports:{}},Gu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var am;function Q_(){return am||(am=1,(function(s){function e(J,Y){var V=J.length;J.push(Y);e:for(;0<V;){var I=V-1>>>1,Q=J[I];if(0<o(Q,Y))J[I]=Y,J[V]=Q,V=I;else break e}}function t(J){return J.length===0?null:J[0]}function r(J){if(J.length===0)return null;var Y=J[0],V=J.pop();if(V!==Y){J[0]=V;e:for(var I=0,Q=J.length,we=Q>>>1;I<we;){var ne=2*(I+1)-1,ge=J[ne],Me=ne+1,De=J[Me];if(0>o(ge,V))Me<Q&&0>o(De,ge)?(J[I]=De,J[Me]=V,I=Me):(J[I]=ge,J[ne]=V,I=ne);else if(Me<Q&&0>o(De,V))J[I]=De,J[Me]=V,I=Me;else break e}}return Y}function o(J,Y){var V=J.sortIndex-Y.sortIndex;return V!==0?V:J.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var p=[],h=[],S=1,M=null,v=3,x=!1,w=!1,P=!1,_=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,C=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function k(J){for(var Y=t(h);Y!==null;){if(Y.callback===null)r(h);else if(Y.startTime<=J)r(h),Y.sortIndex=Y.expirationTime,e(p,Y);else break;Y=t(h)}}function L(J){if(P=!1,k(J),!w)if(t(p)!==null)w=!0,q(F);else{var Y=t(h);Y!==null&&K(L,Y.startTime-J)}}function F(J,Y){w=!1,P&&(P=!1,g(b),b=-1),x=!0;var V=v;try{for(k(Y),M=t(p);M!==null&&(!(M.expirationTime>Y)||J&&!j());){var I=M.callback;if(typeof I=="function"){M.callback=null,v=M.priorityLevel;var Q=I(M.expirationTime<=Y);Y=s.unstable_now(),typeof Q=="function"?M.callback=Q:M===t(p)&&r(p),k(Y)}else r(p);M=t(p)}if(M!==null)var we=!0;else{var ne=t(h);ne!==null&&K(L,ne.startTime-Y),we=!1}return we}finally{M=null,v=V,x=!1}}var U=!1,y=null,b=-1,$=5,H=-1;function j(){return!(s.unstable_now()-H<$)}function ee(){if(y!==null){var J=s.unstable_now();H=J;var Y=!0;try{Y=y(!0,J)}finally{Y?W():(U=!1,y=null)}}else U=!1}var W;if(typeof C=="function")W=function(){C(ee)};else if(typeof MessageChannel<"u"){var O=new MessageChannel,ie=O.port2;O.port1.onmessage=ee,W=function(){ie.postMessage(null)}}else W=function(){_(ee,0)};function q(J){y=J,U||(U=!0,W())}function K(J,Y){b=_(function(){J(s.unstable_now())},Y)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(J){J.callback=null},s.unstable_continueExecution=function(){w||x||(w=!0,q(F))},s.unstable_forceFrameRate=function(J){0>J||125<J?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):$=0<J?Math.floor(1e3/J):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(p)},s.unstable_next=function(J){switch(v){case 1:case 2:case 3:var Y=3;break;default:Y=v}var V=v;v=Y;try{return J()}finally{v=V}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(J,Y){switch(J){case 1:case 2:case 3:case 4:case 5:break;default:J=3}var V=v;v=J;try{return Y()}finally{v=V}},s.unstable_scheduleCallback=function(J,Y,V){var I=s.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?I+V:I):V=I,J){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=V+Q,J={id:S++,callback:Y,priorityLevel:J,startTime:V,expirationTime:Q,sortIndex:-1},V>I?(J.sortIndex=V,e(h,J),t(p)===null&&J===t(h)&&(P?(g(b),b=-1):P=!0,K(L,V-I))):(J.sortIndex=Q,e(p,J),w||x||(w=!0,q(F))),J},s.unstable_shouldYield=j,s.unstable_wrapCallback=function(J){var Y=v;return function(){var V=v;v=Y;try{return J.apply(this,arguments)}finally{v=V}}}})(Gu)),Gu}var om;function ev(){return om||(om=1,Hu.exports=Q_()),Hu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lm;function tv(){if(lm)return Qn;lm=1;var s=df(),e=ev();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,S={},M={};function v(n){return p.call(M,n)?!0:p.call(S,n)?!1:h.test(n)?M[n]=!0:(S[n]=!0,!1)}function x(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,a,c){if(i===null||typeof i>"u"||x(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function P(n,i,a,c,d,m,A){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=A}var _={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){_[n]=new P(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];_[i]=new P(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){_[n]=new P(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){_[n]=new P(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){_[n]=new P(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){_[n]=new P(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){_[n]=new P(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){_[n]=new P(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){_[n]=new P(n,5,!1,n.toLowerCase(),null,!1,!1)});var g=/[\-:]([a-z])/g;function C(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(g,C);_[i]=new P(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(g,C);_[i]=new P(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(g,C);_[i]=new P(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){_[n]=new P(n,1,!1,n.toLowerCase(),null,!1,!1)}),_.xlinkHref=new P("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){_[n]=new P(n,1,!1,n.toLowerCase(),null,!0,!0)});function k(n,i,a,c){var d=_.hasOwnProperty(i)?_[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,a,d,c)&&(a=null),c||d===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,c=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var L=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),U=Symbol.for("react.portal"),y=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),H=Symbol.for("react.provider"),j=Symbol.for("react.context"),ee=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),O=Symbol.for("react.suspense_list"),ie=Symbol.for("react.memo"),q=Symbol.for("react.lazy"),K=Symbol.for("react.offscreen"),J=Symbol.iterator;function Y(n){return n===null||typeof n!="object"?null:(n=J&&n[J]||n["@@iterator"],typeof n=="function"?n:null)}var V=Object.assign,I;function Q(n){if(I===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);I=i&&i[1]||""}return`
`+I+n}var we=!1;function ne(n,i){if(!n||we)return"";we=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(pe){var c=pe}Reflect.construct(n,[],i)}else{try{i.call()}catch(pe){c=pe}n.call(i.prototype)}else{try{throw Error()}catch(pe){c=pe}n()}}catch(pe){if(pe&&c&&typeof pe.stack=="string"){for(var d=pe.stack.split(`
`),m=c.stack.split(`
`),A=d.length-1,z=m.length-1;1<=A&&0<=z&&d[A]!==m[z];)z--;for(;1<=A&&0<=z;A--,z--)if(d[A]!==m[z]){if(A!==1||z!==1)do if(A--,z--,0>z||d[A]!==m[z]){var X=`
`+d[A].replace(" at new "," at ");return n.displayName&&X.includes("<anonymous>")&&(X=X.replace("<anonymous>",n.displayName)),X}while(1<=A&&0<=z);break}}}finally{we=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?Q(n):""}function ge(n){switch(n.tag){case 5:return Q(n.type);case 16:return Q("Lazy");case 13:return Q("Suspense");case 19:return Q("SuspenseList");case 0:case 2:case 15:return n=ne(n.type,!1),n;case 11:return n=ne(n.type.render,!1),n;case 1:return n=ne(n.type,!0),n;default:return""}}function Me(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case y:return"Fragment";case U:return"Portal";case $:return"Profiler";case b:return"StrictMode";case W:return"Suspense";case O:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case j:return(n.displayName||"Context")+".Consumer";case H:return(n._context.displayName||"Context")+".Provider";case ee:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ie:return i=n.displayName||null,i!==null?i:Me(n.type)||"Memo";case q:i=n._payload,n=n._init;try{return Me(n(i))}catch{}}return null}function De(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Me(i);case 8:return i===b?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function te(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ae(n){var i=te(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(A){c=""+A,m.call(this,A)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(A){c=""+A},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Ee(n){n._valueTracker||(n._valueTracker=Ae(n))}function Be(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=te(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Ie(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ke(n,i){var a=i.checked;return V({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function pt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Se(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Mt(n,i){i=i.checked,i!=null&&k(n,"checked",i,!1)}function St(n,i){Mt(n,i);var a=Se(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?un(n,i.type,a):i.hasOwnProperty("defaultValue")&&un(n,i.type,Se(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function At(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function un(n,i,a){(i!=="number"||Ie(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var kt=Array.isArray;function Pt(n,i,a,c){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Se(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function Yt(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return V({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Ve(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(kt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Se(a)}}function N(n,i){var a=Se(i.value),c=Se(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function ct(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function $e(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ft(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?$e(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var xe,lt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(xe=xe||document.createElement("div"),xe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=xe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function ke(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var ze={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},D=["Webkit","ms","Moz","O"];Object.keys(ze).forEach(function(n){D.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),ze[i]=ze[n]})});function T(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||ze.hasOwnProperty(n)&&ze[n]?(""+i).trim():i+"px"}function re(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=T(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,d):n[a]=d}}var Te=V({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function _e(n,i){if(i){if(Te[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ve(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ye=null;function le(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var he=null,Ne=null,B=null;function me(n){if(n=La(n)){if(typeof he!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Co(i),he(n.stateNode,n.type,i))}}function ce(n){Ne?B?B.push(n):B=[n]:Ne=n}function Ue(){if(Ne){var n=Ne,i=B;if(B=Ne=null,me(n),i)for(n=0;n<i.length;n++)me(i[n])}}function Re(n,i){return n(i)}function Fe(){}var it=!1;function gt(n,i,a){if(it)return n(i,a);it=!0;try{return Re(n,i,a)}finally{it=!1,(Ne!==null||B!==null)&&(Fe(),Ue())}}function Pe(n,i){var a=n.stateNode;if(a===null)return null;var c=Co(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var st=!1;if(f)try{var mt={};Object.defineProperty(mt,"passive",{get:function(){st=!0}}),window.addEventListener("test",mt,mt),window.removeEventListener("test",mt,mt)}catch{st=!1}function We(n,i,a,c,d,m,A,z,X){var pe=Array.prototype.slice.call(arguments,3);try{i.apply(a,pe)}catch(Ce){this.onError(Ce)}}var Rt=!1,Wt=null,_n=!1,er=null,Sr={onError:function(n){Rt=!0,Wt=n}};function yr(n,i,a,c,d,m,A,z,X){Rt=!1,Wt=null,We.apply(Sr,arguments)}function Ei(n,i,a,c,d,m,A,z,X){if(yr.apply(this,arguments),Rt){if(Rt){var pe=Wt;Rt=!1,Wt=null}else throw Error(t(198));_n||(_n=!0,er=pe)}}function ni(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Yn(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function fi(n){if(ni(n)!==n)throw Error(t(188))}function tr(n){var i=n.alternate;if(!i){if(i=ni(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return fi(d),n;if(m===c)return fi(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=m;else{for(var A=!1,z=d.child;z;){if(z===a){A=!0,a=d,c=m;break}if(z===c){A=!0,c=d,a=m;break}z=z.sibling}if(!A){for(z=m.child;z;){if(z===a){A=!0,a=m,c=d;break}if(z===c){A=!0,c=m,a=d;break}z=z.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function nr(n){return n=tr(n),n!==null?hi(n):null}function hi(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=hi(n);if(i!==null)return i;n=n.sibling}return null}var Qr=e.unstable_scheduleCallback,Bi=e.unstable_cancelCallback,zi=e.unstable_shouldYield,Es=e.unstable_requestPaint,$t=e.unstable_now,es=e.unstable_getCurrentPriorityLevel,Dt=e.unstable_ImmediatePriority,Ft=e.unstable_UserBlockingPriority,an=e.unstable_NormalPriority,Dn=e.unstable_LowPriority,R=e.unstable_IdlePriority,G=null,de=null;function oe(n){if(de&&typeof de.onCommitFiberRoot=="function")try{de.onCommitFiberRoot(G,n,void 0,(n.current.flags&128)===128)}catch{}}var se=Math.clz32?Math.clz32:He,Ge=Math.log,Ze=Math.LN2;function He(n){return n>>>=0,n===0?32:31-(Ge(n)/Ze|0)|0}var Xe=64,Qe=4194304;function ht(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Et(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,d=n.suspendedLanes,m=n.pingedLanes,A=a&268435455;if(A!==0){var z=A&~d;z!==0?c=ht(z):(m&=A,m!==0&&(c=ht(m)))}else A=a&~d,A!==0?c=ht(A):m!==0&&(c=ht(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-se(i),d=1<<a,c|=n[a],i&=~d;return c}function et(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bt(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var A=31-se(m),z=1<<A,X=d[A];X===-1?((z&a)===0||(z&c)!==0)&&(d[A]=et(z,i)):X<=i&&(n.expiredLanes|=z),m&=~z}}function en(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function jt(){var n=Xe;return Xe<<=1,(Xe&4194240)===0&&(Xe=64),n}function Ht(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function on(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-se(i),n[i]=a}function tt(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-se(a),m=1<<d;i[d]=0,c[d]=-1,n[d]=-1,a&=~m}}function vn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-se(a),d=1<<c;d&i|n[c]&i&&(n[c]|=i),a&=~d}}var at=0;function Hi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var xn,Mr,wi,Gi,Lt,dn=!1,In=[],Bt=null,qt=null,Tn=null,Er=new Map,_a=new Map,wr=[],_0="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Bf(n,i){switch(n){case"focusin":case"focusout":Bt=null;break;case"dragenter":case"dragleave":qt=null;break;case"mouseover":case"mouseout":Tn=null;break;case"pointerover":case"pointerout":Er.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":_a.delete(i.pointerId)}}function va(n,i,a,c,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},i!==null&&(i=La(i),i!==null&&Mr(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function v0(n,i,a,c,d){switch(i){case"focusin":return Bt=va(Bt,n,i,a,c,d),!0;case"dragenter":return qt=va(qt,n,i,a,c,d),!0;case"mouseover":return Tn=va(Tn,n,i,a,c,d),!0;case"pointerover":var m=d.pointerId;return Er.set(m,va(Er.get(m)||null,n,i,a,c,d)),!0;case"gotpointercapture":return m=d.pointerId,_a.set(m,va(_a.get(m)||null,n,i,a,c,d)),!0}return!1}function zf(n){var i=ts(n.target);if(i!==null){var a=ni(i);if(a!==null){if(i=a.tag,i===13){if(i=Yn(a),i!==null){n.blockedOn=i,Lt(n.priority,function(){wi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function mo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=dc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);ye=c,a.target.dispatchEvent(c),ye=null}else return i=La(a),i!==null&&Mr(i),n.blockedOn=a,!1;i.shift()}return!0}function Hf(n,i,a){mo(n)&&a.delete(i)}function x0(){dn=!1,Bt!==null&&mo(Bt)&&(Bt=null),qt!==null&&mo(qt)&&(qt=null),Tn!==null&&mo(Tn)&&(Tn=null),Er.forEach(Hf),_a.forEach(Hf)}function xa(n,i){n.blockedOn===i&&(n.blockedOn=null,dn||(dn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,x0)))}function Sa(n){function i(d){return xa(d,n)}if(0<In.length){xa(In[0],n);for(var a=1;a<In.length;a++){var c=In[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Bt!==null&&xa(Bt,n),qt!==null&&xa(qt,n),Tn!==null&&xa(Tn,n),Er.forEach(i),_a.forEach(i),a=0;a<wr.length;a++)c=wr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<wr.length&&(a=wr[0],a.blockedOn===null);)zf(a),a.blockedOn===null&&wr.shift()}var ws=L.ReactCurrentBatchConfig,go=!0;function S0(n,i,a,c){var d=at,m=ws.transition;ws.transition=null;try{at=1,uc(n,i,a,c)}finally{at=d,ws.transition=m}}function y0(n,i,a,c){var d=at,m=ws.transition;ws.transition=null;try{at=4,uc(n,i,a,c)}finally{at=d,ws.transition=m}}function uc(n,i,a,c){if(go){var d=dc(n,i,a,c);if(d===null)bc(n,i,c,_o,a),Bf(n,c);else if(v0(d,n,i,a,c))c.stopPropagation();else if(Bf(n,c),i&4&&-1<_0.indexOf(n)){for(;d!==null;){var m=La(d);if(m!==null&&xn(m),m=dc(n,i,a,c),m===null&&bc(n,i,c,_o,a),m===d)break;d=m}d!==null&&c.stopPropagation()}else bc(n,i,c,null,a)}}var _o=null;function dc(n,i,a,c){if(_o=null,n=le(c),n=ts(n),n!==null)if(i=ni(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Yn(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return _o=n,null}function Gf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(es()){case Dt:return 1;case Ft:return 4;case an:case Dn:return 16;case R:return 536870912;default:return 16}default:return 16}}var Tr=null,fc=null,vo=null;function Vf(){if(vo)return vo;var n,i=fc,a=i.length,c,d="value"in Tr?Tr.value:Tr.textContent,m=d.length;for(n=0;n<a&&i[n]===d[n];n++);var A=a-n;for(c=1;c<=A&&i[a-c]===d[m-c];c++);return vo=d.slice(n,1<c?1-c:void 0)}function xo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function So(){return!0}function Wf(){return!1}function ii(n){function i(a,c,d,m,A){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=A,this.currentTarget=null;for(var z in n)n.hasOwnProperty(z)&&(a=n[z],this[z]=a?a(m):m[z]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?So:Wf,this.isPropagationStopped=Wf,this}return V(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=So)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=So)},persist:function(){},isPersistent:So}),i}var Ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hc=ii(Ts),ya=V({},Ts,{view:0,detail:0}),M0=ii(ya),pc,mc,Ma,yo=V({},ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_c,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ma&&(Ma&&n.type==="mousemove"?(pc=n.screenX-Ma.screenX,mc=n.screenY-Ma.screenY):mc=pc=0,Ma=n),pc)},movementY:function(n){return"movementY"in n?n.movementY:mc}}),jf=ii(yo),E0=V({},yo,{dataTransfer:0}),w0=ii(E0),T0=V({},ya,{relatedTarget:0}),gc=ii(T0),A0=V({},Ts,{animationName:0,elapsedTime:0,pseudoElement:0}),R0=ii(A0),b0=V({},Ts,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),C0=ii(b0),P0=V({},Ts,{data:0}),Xf=ii(P0),N0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},L0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},D0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function I0(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=D0[n])?!!i[n]:!1}function _c(){return I0}var U0=V({},ya,{key:function(n){if(n.key){var i=N0[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=xo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?L0[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_c,charCode:function(n){return n.type==="keypress"?xo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?xo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),F0=ii(U0),O0=V({},yo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yf=ii(O0),k0=V({},ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_c}),B0=ii(k0),z0=V({},Ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),H0=ii(z0),G0=V({},yo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),V0=ii(G0),W0=[9,13,27,32],vc=f&&"CompositionEvent"in window,Ea=null;f&&"documentMode"in document&&(Ea=document.documentMode);var j0=f&&"TextEvent"in window&&!Ea,qf=f&&(!vc||Ea&&8<Ea&&11>=Ea),Kf=" ",$f=!1;function Zf(n,i){switch(n){case"keyup":return W0.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var As=!1;function X0(n,i){switch(n){case"compositionend":return Jf(i);case"keypress":return i.which!==32?null:($f=!0,Kf);case"textInput":return n=i.data,n===Kf&&$f?null:n;default:return null}}function Y0(n,i){if(As)return n==="compositionend"||!vc&&Zf(n,i)?(n=Vf(),vo=fc=Tr=null,As=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return qf&&i.locale!=="ko"?null:i.data;default:return null}}var q0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!q0[n.type]:i==="textarea"}function eh(n,i,a,c){ce(c),i=Ao(i,"onChange"),0<i.length&&(a=new hc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var wa=null,Ta=null;function K0(n){vh(n,0)}function Mo(n){var i=Ns(n);if(Be(i))return n}function $0(n,i){if(n==="change")return i}var th=!1;if(f){var xc;if(f){var Sc="oninput"in document;if(!Sc){var nh=document.createElement("div");nh.setAttribute("oninput","return;"),Sc=typeof nh.oninput=="function"}xc=Sc}else xc=!1;th=xc&&(!document.documentMode||9<document.documentMode)}function ih(){wa&&(wa.detachEvent("onpropertychange",rh),Ta=wa=null)}function rh(n){if(n.propertyName==="value"&&Mo(Ta)){var i=[];eh(i,Ta,n,le(n)),gt(K0,i)}}function Z0(n,i,a){n==="focusin"?(ih(),wa=i,Ta=a,wa.attachEvent("onpropertychange",rh)):n==="focusout"&&ih()}function J0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Mo(Ta)}function Q0(n,i){if(n==="click")return Mo(i)}function e_(n,i){if(n==="input"||n==="change")return Mo(i)}function t_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Ti=typeof Object.is=="function"?Object.is:t_;function Aa(n,i){if(Ti(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!p.call(i,d)||!Ti(n[d],i[d]))return!1}return!0}function sh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ah(n,i){var a=sh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=sh(a)}}function oh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?oh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function lh(){for(var n=window,i=Ie();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Ie(n.document)}return i}function yc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function n_(n){var i=lh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&oh(a.ownerDocument.documentElement,a)){if(c!==null&&yc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!n.extend&&m>c&&(d=c,c=m,m=d),d=ah(a,m);var A=ah(a,c);d&&A&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(A.node,A.offset)):(i.setEnd(A.node,A.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var i_=f&&"documentMode"in document&&11>=document.documentMode,Rs=null,Mc=null,Ra=null,Ec=!1;function ch(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ec||Rs==null||Rs!==Ie(c)||(c=Rs,"selectionStart"in c&&yc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ra&&Aa(Ra,c)||(Ra=c,c=Ao(Mc,"onSelect"),0<c.length&&(i=new hc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Rs)))}function Eo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var bs={animationend:Eo("Animation","AnimationEnd"),animationiteration:Eo("Animation","AnimationIteration"),animationstart:Eo("Animation","AnimationStart"),transitionend:Eo("Transition","TransitionEnd")},wc={},uh={};f&&(uh=document.createElement("div").style,"AnimationEvent"in window||(delete bs.animationend.animation,delete bs.animationiteration.animation,delete bs.animationstart.animation),"TransitionEvent"in window||delete bs.transitionend.transition);function wo(n){if(wc[n])return wc[n];if(!bs[n])return n;var i=bs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in uh)return wc[n]=i[a];return n}var dh=wo("animationend"),fh=wo("animationiteration"),hh=wo("animationstart"),ph=wo("transitionend"),mh=new Map,gh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ar(n,i){mh.set(n,i),l(i,[n])}for(var Tc=0;Tc<gh.length;Tc++){var Ac=gh[Tc],r_=Ac.toLowerCase(),s_=Ac[0].toUpperCase()+Ac.slice(1);Ar(r_,"on"+s_)}Ar(dh,"onAnimationEnd"),Ar(fh,"onAnimationIteration"),Ar(hh,"onAnimationStart"),Ar("dblclick","onDoubleClick"),Ar("focusin","onFocus"),Ar("focusout","onBlur"),Ar(ph,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ba="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),a_=new Set("cancel close invalid load scroll toggle".split(" ").concat(ba));function _h(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,Ei(c,i,void 0,n),n.currentTarget=null}function vh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],d=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var A=c.length-1;0<=A;A--){var z=c[A],X=z.instance,pe=z.currentTarget;if(z=z.listener,X!==m&&d.isPropagationStopped())break e;_h(d,z,pe),m=X}else for(A=0;A<c.length;A++){if(z=c[A],X=z.instance,pe=z.currentTarget,z=z.listener,X!==m&&d.isPropagationStopped())break e;_h(d,z,pe),m=X}}}if(_n)throw n=er,_n=!1,er=null,n}function Jt(n,i){var a=i[Ic];a===void 0&&(a=i[Ic]=new Set);var c=n+"__bubble";a.has(c)||(xh(i,n,2,!1),a.add(c))}function Rc(n,i,a){var c=0;i&&(c|=4),xh(a,n,c,i)}var To="_reactListening"+Math.random().toString(36).slice(2);function Ca(n){if(!n[To]){n[To]=!0,r.forEach(function(a){a!=="selectionchange"&&(a_.has(a)||Rc(a,!1,n),Rc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[To]||(i[To]=!0,Rc("selectionchange",!1,i))}}function xh(n,i,a,c){switch(Gf(i)){case 1:var d=S0;break;case 4:d=y0;break;default:d=uc}a=d.bind(null,i,a,n),d=void 0,!st||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function bc(n,i,a,c,d){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var A=c.tag;if(A===3||A===4){var z=c.stateNode.containerInfo;if(z===d||z.nodeType===8&&z.parentNode===d)break;if(A===4)for(A=c.return;A!==null;){var X=A.tag;if((X===3||X===4)&&(X=A.stateNode.containerInfo,X===d||X.nodeType===8&&X.parentNode===d))return;A=A.return}for(;z!==null;){if(A=ts(z),A===null)return;if(X=A.tag,X===5||X===6){c=m=A;continue e}z=z.parentNode}}c=c.return}gt(function(){var pe=m,Ce=le(a),Le=[];e:{var be=mh.get(n);if(be!==void 0){var qe=hc,nt=n;switch(n){case"keypress":if(xo(a)===0)break e;case"keydown":case"keyup":qe=F0;break;case"focusin":nt="focus",qe=gc;break;case"focusout":nt="blur",qe=gc;break;case"beforeblur":case"afterblur":qe=gc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":qe=jf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":qe=w0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":qe=B0;break;case dh:case fh:case hh:qe=R0;break;case ph:qe=H0;break;case"scroll":qe=M0;break;case"wheel":qe=V0;break;case"copy":case"cut":case"paste":qe=C0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":qe=Yf}var rt=(i&4)!==0,fn=!rt&&n==="scroll",ue=rt?be!==null?be+"Capture":null:be;rt=[];for(var Z=pe,fe;Z!==null;){fe=Z;var Oe=fe.stateNode;if(fe.tag===5&&Oe!==null&&(fe=Oe,ue!==null&&(Oe=Pe(Z,ue),Oe!=null&&rt.push(Pa(Z,Oe,fe)))),fn)break;Z=Z.return}0<rt.length&&(be=new qe(be,nt,null,a,Ce),Le.push({event:be,listeners:rt}))}}if((i&7)===0){e:{if(be=n==="mouseover"||n==="pointerover",qe=n==="mouseout"||n==="pointerout",be&&a!==ye&&(nt=a.relatedTarget||a.fromElement)&&(ts(nt)||nt[ir]))break e;if((qe||be)&&(be=Ce.window===Ce?Ce:(be=Ce.ownerDocument)?be.defaultView||be.parentWindow:window,qe?(nt=a.relatedTarget||a.toElement,qe=pe,nt=nt?ts(nt):null,nt!==null&&(fn=ni(nt),nt!==fn||nt.tag!==5&&nt.tag!==6)&&(nt=null)):(qe=null,nt=pe),qe!==nt)){if(rt=jf,Oe="onMouseLeave",ue="onMouseEnter",Z="mouse",(n==="pointerout"||n==="pointerover")&&(rt=Yf,Oe="onPointerLeave",ue="onPointerEnter",Z="pointer"),fn=qe==null?be:Ns(qe),fe=nt==null?be:Ns(nt),be=new rt(Oe,Z+"leave",qe,a,Ce),be.target=fn,be.relatedTarget=fe,Oe=null,ts(Ce)===pe&&(rt=new rt(ue,Z+"enter",nt,a,Ce),rt.target=fe,rt.relatedTarget=fn,Oe=rt),fn=Oe,qe&&nt)t:{for(rt=qe,ue=nt,Z=0,fe=rt;fe;fe=Cs(fe))Z++;for(fe=0,Oe=ue;Oe;Oe=Cs(Oe))fe++;for(;0<Z-fe;)rt=Cs(rt),Z--;for(;0<fe-Z;)ue=Cs(ue),fe--;for(;Z--;){if(rt===ue||ue!==null&&rt===ue.alternate)break t;rt=Cs(rt),ue=Cs(ue)}rt=null}else rt=null;qe!==null&&Sh(Le,be,qe,rt,!1),nt!==null&&fn!==null&&Sh(Le,fn,nt,rt,!0)}}e:{if(be=pe?Ns(pe):window,qe=be.nodeName&&be.nodeName.toLowerCase(),qe==="select"||qe==="input"&&be.type==="file")var ot=$0;else if(Qf(be))if(th)ot=e_;else{ot=J0;var ut=Z0}else(qe=be.nodeName)&&qe.toLowerCase()==="input"&&(be.type==="checkbox"||be.type==="radio")&&(ot=Q0);if(ot&&(ot=ot(n,pe))){eh(Le,ot,a,Ce);break e}ut&&ut(n,be,pe),n==="focusout"&&(ut=be._wrapperState)&&ut.controlled&&be.type==="number"&&un(be,"number",be.value)}switch(ut=pe?Ns(pe):window,n){case"focusin":(Qf(ut)||ut.contentEditable==="true")&&(Rs=ut,Mc=pe,Ra=null);break;case"focusout":Ra=Mc=Rs=null;break;case"mousedown":Ec=!0;break;case"contextmenu":case"mouseup":case"dragend":Ec=!1,ch(Le,a,Ce);break;case"selectionchange":if(i_)break;case"keydown":case"keyup":ch(Le,a,Ce)}var dt;if(vc)e:{switch(n){case"compositionstart":var _t="onCompositionStart";break e;case"compositionend":_t="onCompositionEnd";break e;case"compositionupdate":_t="onCompositionUpdate";break e}_t=void 0}else As?Zf(n,a)&&(_t="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(_t="onCompositionStart");_t&&(qf&&a.locale!=="ko"&&(As||_t!=="onCompositionStart"?_t==="onCompositionEnd"&&As&&(dt=Vf()):(Tr=Ce,fc="value"in Tr?Tr.value:Tr.textContent,As=!0)),ut=Ao(pe,_t),0<ut.length&&(_t=new Xf(_t,n,null,a,Ce),Le.push({event:_t,listeners:ut}),dt?_t.data=dt:(dt=Jf(a),dt!==null&&(_t.data=dt)))),(dt=j0?X0(n,a):Y0(n,a))&&(pe=Ao(pe,"onBeforeInput"),0<pe.length&&(Ce=new Xf("onBeforeInput","beforeinput",null,a,Ce),Le.push({event:Ce,listeners:pe}),Ce.data=dt))}vh(Le,i)})}function Pa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ao(n,i){for(var a=i+"Capture",c=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=Pe(n,a),m!=null&&c.unshift(Pa(n,m,d)),m=Pe(n,i),m!=null&&c.push(Pa(n,m,d))),n=n.return}return c}function Cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Sh(n,i,a,c,d){for(var m=i._reactName,A=[];a!==null&&a!==c;){var z=a,X=z.alternate,pe=z.stateNode;if(X!==null&&X===c)break;z.tag===5&&pe!==null&&(z=pe,d?(X=Pe(a,m),X!=null&&A.unshift(Pa(a,X,z))):d||(X=Pe(a,m),X!=null&&A.push(Pa(a,X,z)))),a=a.return}A.length!==0&&n.push({event:i,listeners:A})}var o_=/\r\n?/g,l_=/\u0000|\uFFFD/g;function yh(n){return(typeof n=="string"?n:""+n).replace(o_,`
`).replace(l_,"")}function Ro(n,i,a){if(i=yh(i),yh(n)!==i&&a)throw Error(t(425))}function bo(){}var Cc=null,Pc=null;function Nc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Lc=typeof setTimeout=="function"?setTimeout:void 0,c_=typeof clearTimeout=="function"?clearTimeout:void 0,Mh=typeof Promise=="function"?Promise:void 0,u_=typeof queueMicrotask=="function"?queueMicrotask:typeof Mh<"u"?function(n){return Mh.resolve(null).then(n).catch(d_)}:Lc;function d_(n){setTimeout(function(){throw n})}function Dc(n,i){var a=i,c=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){n.removeChild(d),Sa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);Sa(i)}function Rr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Eh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ps=Math.random().toString(36).slice(2),Vi="__reactFiber$"+Ps,Na="__reactProps$"+Ps,ir="__reactContainer$"+Ps,Ic="__reactEvents$"+Ps,f_="__reactListeners$"+Ps,h_="__reactHandles$"+Ps;function ts(n){var i=n[Vi];if(i)return i;for(var a=n.parentNode;a;){if(i=a[ir]||a[Vi]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Eh(n);n!==null;){if(a=n[Vi])return a;n=Eh(n)}return i}n=a,a=n.parentNode}return null}function La(n){return n=n[Vi]||n[ir],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ns(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Co(n){return n[Na]||null}var Uc=[],Ls=-1;function br(n){return{current:n}}function Qt(n){0>Ls||(n.current=Uc[Ls],Uc[Ls]=null,Ls--)}function Zt(n,i){Ls++,Uc[Ls]=n.current,n.current=i}var Cr={},Un=br(Cr),qn=br(!1),ns=Cr;function Ds(n,i){var a=n.type.contextTypes;if(!a)return Cr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Kn(n){return n=n.childContextTypes,n!=null}function Po(){Qt(qn),Qt(Un)}function wh(n,i,a){if(Un.current!==Cr)throw Error(t(168));Zt(Un,i),Zt(qn,a)}function Th(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,De(n)||"Unknown",d));return V({},a,c)}function No(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Cr,ns=Un.current,Zt(Un,n),Zt(qn,qn.current),!0}function Ah(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Th(n,i,ns),c.__reactInternalMemoizedMergedChildContext=n,Qt(qn),Qt(Un),Zt(Un,n)):Qt(qn),Zt(qn,a)}var rr=null,Lo=!1,Fc=!1;function Rh(n){rr===null?rr=[n]:rr.push(n)}function p_(n){Lo=!0,Rh(n)}function Pr(){if(!Fc&&rr!==null){Fc=!0;var n=0,i=at;try{var a=rr;for(at=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}rr=null,Lo=!1}catch(d){throw rr!==null&&(rr=rr.slice(n+1)),Qr(Dt,Pr),d}finally{at=i,Fc=!1}}return null}var Is=[],Us=0,Do=null,Io=0,pi=[],mi=0,is=null,sr=1,ar="";function rs(n,i){Is[Us++]=Io,Is[Us++]=Do,Do=n,Io=i}function bh(n,i,a){pi[mi++]=sr,pi[mi++]=ar,pi[mi++]=is,is=n;var c=sr;n=ar;var d=32-se(c)-1;c&=~(1<<d),a+=1;var m=32-se(i)+d;if(30<m){var A=d-d%5;m=(c&(1<<A)-1).toString(32),c>>=A,d-=A,sr=1<<32-se(i)+d|a<<d|c,ar=m+n}else sr=1<<m|a<<d|c,ar=n}function Oc(n){n.return!==null&&(rs(n,1),bh(n,1,0))}function kc(n){for(;n===Do;)Do=Is[--Us],Is[Us]=null,Io=Is[--Us],Is[Us]=null;for(;n===is;)is=pi[--mi],pi[mi]=null,ar=pi[--mi],pi[mi]=null,sr=pi[--mi],pi[mi]=null}var ri=null,si=null,tn=!1,Ai=null;function Ch(n,i){var a=xi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Ph(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,ri=n,si=Rr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,ri=n,si=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=is!==null?{id:sr,overflow:ar}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=xi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,ri=n,si=null,!0):!1;default:return!1}}function Bc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function zc(n){if(tn){var i=si;if(i){var a=i;if(!Ph(n,i)){if(Bc(n))throw Error(t(418));i=Rr(a.nextSibling);var c=ri;i&&Ph(n,i)?Ch(c,a):(n.flags=n.flags&-4097|2,tn=!1,ri=n)}}else{if(Bc(n))throw Error(t(418));n.flags=n.flags&-4097|2,tn=!1,ri=n}}}function Nh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ri=n}function Uo(n){if(n!==ri)return!1;if(!tn)return Nh(n),tn=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Nc(n.type,n.memoizedProps)),i&&(i=si)){if(Bc(n))throw Lh(),Error(t(418));for(;i;)Ch(n,i),i=Rr(i.nextSibling)}if(Nh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){si=Rr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}si=null}}else si=ri?Rr(n.stateNode.nextSibling):null;return!0}function Lh(){for(var n=si;n;)n=Rr(n.nextSibling)}function Fs(){si=ri=null,tn=!1}function Hc(n){Ai===null?Ai=[n]:Ai.push(n)}var m_=L.ReactCurrentBatchConfig;function Da(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var d=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(A){var z=d.refs;A===null?delete z[m]:z[m]=A},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Fo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Dh(n){var i=n._init;return i(n._payload)}function Ih(n){function i(ue,Z){if(n){var fe=ue.deletions;fe===null?(ue.deletions=[Z],ue.flags|=16):fe.push(Z)}}function a(ue,Z){if(!n)return null;for(;Z!==null;)i(ue,Z),Z=Z.sibling;return null}function c(ue,Z){for(ue=new Map;Z!==null;)Z.key!==null?ue.set(Z.key,Z):ue.set(Z.index,Z),Z=Z.sibling;return ue}function d(ue,Z){return ue=kr(ue,Z),ue.index=0,ue.sibling=null,ue}function m(ue,Z,fe){return ue.index=fe,n?(fe=ue.alternate,fe!==null?(fe=fe.index,fe<Z?(ue.flags|=2,Z):fe):(ue.flags|=2,Z)):(ue.flags|=1048576,Z)}function A(ue){return n&&ue.alternate===null&&(ue.flags|=2),ue}function z(ue,Z,fe,Oe){return Z===null||Z.tag!==6?(Z=Lu(fe,ue.mode,Oe),Z.return=ue,Z):(Z=d(Z,fe),Z.return=ue,Z)}function X(ue,Z,fe,Oe){var ot=fe.type;return ot===y?Ce(ue,Z,fe.props.children,Oe,fe.key):Z!==null&&(Z.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===q&&Dh(ot)===Z.type)?(Oe=d(Z,fe.props),Oe.ref=Da(ue,Z,fe),Oe.return=ue,Oe):(Oe=al(fe.type,fe.key,fe.props,null,ue.mode,Oe),Oe.ref=Da(ue,Z,fe),Oe.return=ue,Oe)}function pe(ue,Z,fe,Oe){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==fe.containerInfo||Z.stateNode.implementation!==fe.implementation?(Z=Du(fe,ue.mode,Oe),Z.return=ue,Z):(Z=d(Z,fe.children||[]),Z.return=ue,Z)}function Ce(ue,Z,fe,Oe,ot){return Z===null||Z.tag!==7?(Z=fs(fe,ue.mode,Oe,ot),Z.return=ue,Z):(Z=d(Z,fe),Z.return=ue,Z)}function Le(ue,Z,fe){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return Z=Lu(""+Z,ue.mode,fe),Z.return=ue,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case F:return fe=al(Z.type,Z.key,Z.props,null,ue.mode,fe),fe.ref=Da(ue,null,Z),fe.return=ue,fe;case U:return Z=Du(Z,ue.mode,fe),Z.return=ue,Z;case q:var Oe=Z._init;return Le(ue,Oe(Z._payload),fe)}if(kt(Z)||Y(Z))return Z=fs(Z,ue.mode,fe,null),Z.return=ue,Z;Fo(ue,Z)}return null}function be(ue,Z,fe,Oe){var ot=Z!==null?Z.key:null;if(typeof fe=="string"&&fe!==""||typeof fe=="number")return ot!==null?null:z(ue,Z,""+fe,Oe);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case F:return fe.key===ot?X(ue,Z,fe,Oe):null;case U:return fe.key===ot?pe(ue,Z,fe,Oe):null;case q:return ot=fe._init,be(ue,Z,ot(fe._payload),Oe)}if(kt(fe)||Y(fe))return ot!==null?null:Ce(ue,Z,fe,Oe,null);Fo(ue,fe)}return null}function qe(ue,Z,fe,Oe,ot){if(typeof Oe=="string"&&Oe!==""||typeof Oe=="number")return ue=ue.get(fe)||null,z(Z,ue,""+Oe,ot);if(typeof Oe=="object"&&Oe!==null){switch(Oe.$$typeof){case F:return ue=ue.get(Oe.key===null?fe:Oe.key)||null,X(Z,ue,Oe,ot);case U:return ue=ue.get(Oe.key===null?fe:Oe.key)||null,pe(Z,ue,Oe,ot);case q:var ut=Oe._init;return qe(ue,Z,fe,ut(Oe._payload),ot)}if(kt(Oe)||Y(Oe))return ue=ue.get(fe)||null,Ce(Z,ue,Oe,ot,null);Fo(Z,Oe)}return null}function nt(ue,Z,fe,Oe){for(var ot=null,ut=null,dt=Z,_t=Z=0,bn=null;dt!==null&&_t<fe.length;_t++){dt.index>_t?(bn=dt,dt=null):bn=dt.sibling;var zt=be(ue,dt,fe[_t],Oe);if(zt===null){dt===null&&(dt=bn);break}n&&dt&&zt.alternate===null&&i(ue,dt),Z=m(zt,Z,_t),ut===null?ot=zt:ut.sibling=zt,ut=zt,dt=bn}if(_t===fe.length)return a(ue,dt),tn&&rs(ue,_t),ot;if(dt===null){for(;_t<fe.length;_t++)dt=Le(ue,fe[_t],Oe),dt!==null&&(Z=m(dt,Z,_t),ut===null?ot=dt:ut.sibling=dt,ut=dt);return tn&&rs(ue,_t),ot}for(dt=c(ue,dt);_t<fe.length;_t++)bn=qe(dt,ue,_t,fe[_t],Oe),bn!==null&&(n&&bn.alternate!==null&&dt.delete(bn.key===null?_t:bn.key),Z=m(bn,Z,_t),ut===null?ot=bn:ut.sibling=bn,ut=bn);return n&&dt.forEach(function(Br){return i(ue,Br)}),tn&&rs(ue,_t),ot}function rt(ue,Z,fe,Oe){var ot=Y(fe);if(typeof ot!="function")throw Error(t(150));if(fe=ot.call(fe),fe==null)throw Error(t(151));for(var ut=ot=null,dt=Z,_t=Z=0,bn=null,zt=fe.next();dt!==null&&!zt.done;_t++,zt=fe.next()){dt.index>_t?(bn=dt,dt=null):bn=dt.sibling;var Br=be(ue,dt,zt.value,Oe);if(Br===null){dt===null&&(dt=bn);break}n&&dt&&Br.alternate===null&&i(ue,dt),Z=m(Br,Z,_t),ut===null?ot=Br:ut.sibling=Br,ut=Br,dt=bn}if(zt.done)return a(ue,dt),tn&&rs(ue,_t),ot;if(dt===null){for(;!zt.done;_t++,zt=fe.next())zt=Le(ue,zt.value,Oe),zt!==null&&(Z=m(zt,Z,_t),ut===null?ot=zt:ut.sibling=zt,ut=zt);return tn&&rs(ue,_t),ot}for(dt=c(ue,dt);!zt.done;_t++,zt=fe.next())zt=qe(dt,ue,_t,zt.value,Oe),zt!==null&&(n&&zt.alternate!==null&&dt.delete(zt.key===null?_t:zt.key),Z=m(zt,Z,_t),ut===null?ot=zt:ut.sibling=zt,ut=zt);return n&&dt.forEach(function(q_){return i(ue,q_)}),tn&&rs(ue,_t),ot}function fn(ue,Z,fe,Oe){if(typeof fe=="object"&&fe!==null&&fe.type===y&&fe.key===null&&(fe=fe.props.children),typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case F:e:{for(var ot=fe.key,ut=Z;ut!==null;){if(ut.key===ot){if(ot=fe.type,ot===y){if(ut.tag===7){a(ue,ut.sibling),Z=d(ut,fe.props.children),Z.return=ue,ue=Z;break e}}else if(ut.elementType===ot||typeof ot=="object"&&ot!==null&&ot.$$typeof===q&&Dh(ot)===ut.type){a(ue,ut.sibling),Z=d(ut,fe.props),Z.ref=Da(ue,ut,fe),Z.return=ue,ue=Z;break e}a(ue,ut);break}else i(ue,ut);ut=ut.sibling}fe.type===y?(Z=fs(fe.props.children,ue.mode,Oe,fe.key),Z.return=ue,ue=Z):(Oe=al(fe.type,fe.key,fe.props,null,ue.mode,Oe),Oe.ref=Da(ue,Z,fe),Oe.return=ue,ue=Oe)}return A(ue);case U:e:{for(ut=fe.key;Z!==null;){if(Z.key===ut)if(Z.tag===4&&Z.stateNode.containerInfo===fe.containerInfo&&Z.stateNode.implementation===fe.implementation){a(ue,Z.sibling),Z=d(Z,fe.children||[]),Z.return=ue,ue=Z;break e}else{a(ue,Z);break}else i(ue,Z);Z=Z.sibling}Z=Du(fe,ue.mode,Oe),Z.return=ue,ue=Z}return A(ue);case q:return ut=fe._init,fn(ue,Z,ut(fe._payload),Oe)}if(kt(fe))return nt(ue,Z,fe,Oe);if(Y(fe))return rt(ue,Z,fe,Oe);Fo(ue,fe)}return typeof fe=="string"&&fe!==""||typeof fe=="number"?(fe=""+fe,Z!==null&&Z.tag===6?(a(ue,Z.sibling),Z=d(Z,fe),Z.return=ue,ue=Z):(a(ue,Z),Z=Lu(fe,ue.mode,Oe),Z.return=ue,ue=Z),A(ue)):a(ue,Z)}return fn}var Os=Ih(!0),Uh=Ih(!1),Oo=br(null),ko=null,ks=null,Gc=null;function Vc(){Gc=ks=ko=null}function Wc(n){var i=Oo.current;Qt(Oo),n._currentValue=i}function jc(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Bs(n,i){ko=n,Gc=ks=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&($n=!0),n.firstContext=null)}function gi(n){var i=n._currentValue;if(Gc!==n)if(n={context:n,memoizedValue:i,next:null},ks===null){if(ko===null)throw Error(t(308));ks=n,ko.dependencies={lanes:0,firstContext:n}}else ks=ks.next=n;return i}var ss=null;function Xc(n){ss===null?ss=[n]:ss.push(n)}function Fh(n,i,a,c){var d=i.interleaved;return d===null?(a.next=a,Xc(i)):(a.next=d.next,d.next=a),i.interleaved=a,or(n,c)}function or(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Nr=!1;function Yc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Oh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function lr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Lr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Ot&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,or(n,a)}return d=c.interleaved,d===null?(i.next=i,Xc(c)):(i.next=d.next,d.next=i),c.interleaved=i,or(n,a)}function Bo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,vn(n,a)}}function kh(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=A:m=m.next=A,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function zo(n,i,a,c){var d=n.updateQueue;Nr=!1;var m=d.firstBaseUpdate,A=d.lastBaseUpdate,z=d.shared.pending;if(z!==null){d.shared.pending=null;var X=z,pe=X.next;X.next=null,A===null?m=pe:A.next=pe,A=X;var Ce=n.alternate;Ce!==null&&(Ce=Ce.updateQueue,z=Ce.lastBaseUpdate,z!==A&&(z===null?Ce.firstBaseUpdate=pe:z.next=pe,Ce.lastBaseUpdate=X))}if(m!==null){var Le=d.baseState;A=0,Ce=pe=X=null,z=m;do{var be=z.lane,qe=z.eventTime;if((c&be)===be){Ce!==null&&(Ce=Ce.next={eventTime:qe,lane:0,tag:z.tag,payload:z.payload,callback:z.callback,next:null});e:{var nt=n,rt=z;switch(be=i,qe=a,rt.tag){case 1:if(nt=rt.payload,typeof nt=="function"){Le=nt.call(qe,Le,be);break e}Le=nt;break e;case 3:nt.flags=nt.flags&-65537|128;case 0:if(nt=rt.payload,be=typeof nt=="function"?nt.call(qe,Le,be):nt,be==null)break e;Le=V({},Le,be);break e;case 2:Nr=!0}}z.callback!==null&&z.lane!==0&&(n.flags|=64,be=d.effects,be===null?d.effects=[z]:be.push(z))}else qe={eventTime:qe,lane:be,tag:z.tag,payload:z.payload,callback:z.callback,next:null},Ce===null?(pe=Ce=qe,X=Le):Ce=Ce.next=qe,A|=be;if(z=z.next,z===null){if(z=d.shared.pending,z===null)break;be=z,z=be.next,be.next=null,d.lastBaseUpdate=be,d.shared.pending=null}}while(!0);if(Ce===null&&(X=Le),d.baseState=X,d.firstBaseUpdate=pe,d.lastBaseUpdate=Ce,i=d.shared.interleaved,i!==null){d=i;do A|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);ls|=A,n.lanes=A,n.memoizedState=Le}}function Bh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Ia={},Wi=br(Ia),Ua=br(Ia),Fa=br(Ia);function as(n){if(n===Ia)throw Error(t(174));return n}function qc(n,i){switch(Zt(Fa,i),Zt(Ua,n),Zt(Wi,Ia),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ft(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=ft(i,n)}Qt(Wi),Zt(Wi,i)}function zs(){Qt(Wi),Qt(Ua),Qt(Fa)}function zh(n){as(Fa.current);var i=as(Wi.current),a=ft(i,n.type);i!==a&&(Zt(Ua,n),Zt(Wi,a))}function Kc(n){Ua.current===n&&(Qt(Wi),Qt(Ua))}var nn=br(0);function Ho(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var $c=[];function Zc(){for(var n=0;n<$c.length;n++)$c[n]._workInProgressVersionPrimary=null;$c.length=0}var Go=L.ReactCurrentDispatcher,Jc=L.ReactCurrentBatchConfig,os=0,rn=null,Sn=null,An=null,Vo=!1,Oa=!1,ka=0,g_=0;function Fn(){throw Error(t(321))}function Qc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!Ti(n[a],i[a]))return!1;return!0}function eu(n,i,a,c,d,m){if(os=m,rn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Go.current=n===null||n.memoizedState===null?S_:y_,n=a(c,d),Oa){m=0;do{if(Oa=!1,ka=0,25<=m)throw Error(t(301));m+=1,An=Sn=null,i.updateQueue=null,Go.current=M_,n=a(c,d)}while(Oa)}if(Go.current=Xo,i=Sn!==null&&Sn.next!==null,os=0,An=Sn=rn=null,Vo=!1,i)throw Error(t(300));return n}function tu(){var n=ka!==0;return ka=0,n}function ji(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return An===null?rn.memoizedState=An=n:An=An.next=n,An}function _i(){if(Sn===null){var n=rn.alternate;n=n!==null?n.memoizedState:null}else n=Sn.next;var i=An===null?rn.memoizedState:An.next;if(i!==null)An=i,Sn=n;else{if(n===null)throw Error(t(310));Sn=n,n={memoizedState:Sn.memoizedState,baseState:Sn.baseState,baseQueue:Sn.baseQueue,queue:Sn.queue,next:null},An===null?rn.memoizedState=An=n:An=An.next=n}return An}function Ba(n,i){return typeof i=="function"?i(n):i}function nu(n){var i=_i(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=Sn,d=c.baseQueue,m=a.pending;if(m!==null){if(d!==null){var A=d.next;d.next=m.next,m.next=A}c.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,c=c.baseState;var z=A=null,X=null,pe=m;do{var Ce=pe.lane;if((os&Ce)===Ce)X!==null&&(X=X.next={lane:0,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null}),c=pe.hasEagerState?pe.eagerState:n(c,pe.action);else{var Le={lane:Ce,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null};X===null?(z=X=Le,A=c):X=X.next=Le,rn.lanes|=Ce,ls|=Ce}pe=pe.next}while(pe!==null&&pe!==m);X===null?A=c:X.next=z,Ti(c,i.memoizedState)||($n=!0),i.memoizedState=c,i.baseState=A,i.baseQueue=X,a.lastRenderedState=c}if(n=a.interleaved,n!==null){d=n;do m=d.lane,rn.lanes|=m,ls|=m,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function iu(n){var i=_i(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var A=d=d.next;do m=n(m,A.action),A=A.next;while(A!==d);Ti(m,i.memoizedState)||($n=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,c]}function Hh(){}function Gh(n,i){var a=rn,c=_i(),d=i(),m=!Ti(c.memoizedState,d);if(m&&(c.memoizedState=d,$n=!0),c=c.queue,ru(jh.bind(null,a,c,n),[n]),c.getSnapshot!==i||m||An!==null&&An.memoizedState.tag&1){if(a.flags|=2048,za(9,Wh.bind(null,a,c,d,i),void 0,null),Rn===null)throw Error(t(349));(os&30)!==0||Vh(a,i,d)}return d}function Vh(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=rn.updateQueue,i===null?(i={lastEffect:null,stores:null},rn.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Wh(n,i,a,c){i.value=a,i.getSnapshot=c,Xh(i)&&Yh(n)}function jh(n,i,a){return a(function(){Xh(i)&&Yh(n)})}function Xh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!Ti(n,a)}catch{return!0}}function Yh(n){var i=or(n,1);i!==null&&Pi(i,n,1,-1)}function qh(n){var i=ji();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ba,lastRenderedState:n},i.queue=n,n=n.dispatch=x_.bind(null,rn,n),[i.memoizedState,n]}function za(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=rn.updateQueue,i===null?(i={lastEffect:null,stores:null},rn.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function Kh(){return _i().memoizedState}function Wo(n,i,a,c){var d=ji();rn.flags|=n,d.memoizedState=za(1|i,a,void 0,c===void 0?null:c)}function jo(n,i,a,c){var d=_i();c=c===void 0?null:c;var m=void 0;if(Sn!==null){var A=Sn.memoizedState;if(m=A.destroy,c!==null&&Qc(c,A.deps)){d.memoizedState=za(i,a,m,c);return}}rn.flags|=n,d.memoizedState=za(1|i,a,m,c)}function $h(n,i){return Wo(8390656,8,n,i)}function ru(n,i){return jo(2048,8,n,i)}function Zh(n,i){return jo(4,2,n,i)}function Jh(n,i){return jo(4,4,n,i)}function Qh(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function ep(n,i,a){return a=a!=null?a.concat([n]):null,jo(4,4,Qh.bind(null,i,n),a)}function su(){}function tp(n,i){var a=_i();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Qc(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function np(n,i){var a=_i();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&Qc(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function ip(n,i,a){return(os&21)===0?(n.baseState&&(n.baseState=!1,$n=!0),n.memoizedState=a):(Ti(a,i)||(a=jt(),rn.lanes|=a,ls|=a,n.baseState=!0),i)}function __(n,i){var a=at;at=a!==0&&4>a?a:4,n(!0);var c=Jc.transition;Jc.transition={};try{n(!1),i()}finally{at=a,Jc.transition=c}}function rp(){return _i().memoizedState}function v_(n,i,a){var c=Fr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},sp(n))ap(i,a);else if(a=Fh(n,i,a,c),a!==null){var d=Vn();Pi(a,n,c,d),op(a,i,c)}}function x_(n,i,a){var c=Fr(n),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(sp(n))ap(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var A=i.lastRenderedState,z=m(A,a);if(d.hasEagerState=!0,d.eagerState=z,Ti(z,A)){var X=i.interleaved;X===null?(d.next=d,Xc(i)):(d.next=X.next,X.next=d),i.interleaved=d;return}}catch{}finally{}a=Fh(n,i,d,c),a!==null&&(d=Vn(),Pi(a,n,c,d),op(a,i,c))}}function sp(n){var i=n.alternate;return n===rn||i!==null&&i===rn}function ap(n,i){Oa=Vo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function op(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,vn(n,a)}}var Xo={readContext:gi,useCallback:Fn,useContext:Fn,useEffect:Fn,useImperativeHandle:Fn,useInsertionEffect:Fn,useLayoutEffect:Fn,useMemo:Fn,useReducer:Fn,useRef:Fn,useState:Fn,useDebugValue:Fn,useDeferredValue:Fn,useTransition:Fn,useMutableSource:Fn,useSyncExternalStore:Fn,useId:Fn,unstable_isNewReconciler:!1},S_={readContext:gi,useCallback:function(n,i){return ji().memoizedState=[n,i===void 0?null:i],n},useContext:gi,useEffect:$h,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Wo(4194308,4,Qh.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Wo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Wo(4,2,n,i)},useMemo:function(n,i){var a=ji();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=ji();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=v_.bind(null,rn,n),[c.memoizedState,n]},useRef:function(n){var i=ji();return n={current:n},i.memoizedState=n},useState:qh,useDebugValue:su,useDeferredValue:function(n){return ji().memoizedState=n},useTransition:function(){var n=qh(!1),i=n[0];return n=__.bind(null,n[1]),ji().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=rn,d=ji();if(tn){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),Rn===null)throw Error(t(349));(os&30)!==0||Vh(c,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,$h(jh.bind(null,c,m,n),[n]),c.flags|=2048,za(9,Wh.bind(null,c,m,a,i),void 0,null),a},useId:function(){var n=ji(),i=Rn.identifierPrefix;if(tn){var a=ar,c=sr;a=(c&~(1<<32-se(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=ka++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=g_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},y_={readContext:gi,useCallback:tp,useContext:gi,useEffect:ru,useImperativeHandle:ep,useInsertionEffect:Zh,useLayoutEffect:Jh,useMemo:np,useReducer:nu,useRef:Kh,useState:function(){return nu(Ba)},useDebugValue:su,useDeferredValue:function(n){var i=_i();return ip(i,Sn.memoizedState,n)},useTransition:function(){var n=nu(Ba)[0],i=_i().memoizedState;return[n,i]},useMutableSource:Hh,useSyncExternalStore:Gh,useId:rp,unstable_isNewReconciler:!1},M_={readContext:gi,useCallback:tp,useContext:gi,useEffect:ru,useImperativeHandle:ep,useInsertionEffect:Zh,useLayoutEffect:Jh,useMemo:np,useReducer:iu,useRef:Kh,useState:function(){return iu(Ba)},useDebugValue:su,useDeferredValue:function(n){var i=_i();return Sn===null?i.memoizedState=n:ip(i,Sn.memoizedState,n)},useTransition:function(){var n=iu(Ba)[0],i=_i().memoizedState;return[n,i]},useMutableSource:Hh,useSyncExternalStore:Gh,useId:rp,unstable_isNewReconciler:!1};function Ri(n,i){if(n&&n.defaultProps){i=V({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function au(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:V({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Yo={isMounted:function(n){return(n=n._reactInternals)?ni(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Vn(),d=Fr(n),m=lr(c,d);m.payload=i,a!=null&&(m.callback=a),i=Lr(n,m,d),i!==null&&(Pi(i,n,d,c),Bo(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Vn(),d=Fr(n),m=lr(c,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=Lr(n,m,d),i!==null&&(Pi(i,n,d,c),Bo(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Vn(),c=Fr(n),d=lr(a,c);d.tag=2,i!=null&&(d.callback=i),i=Lr(n,d,c),i!==null&&(Pi(i,n,c,a),Bo(i,n,c))}};function lp(n,i,a,c,d,m,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,A):i.prototype&&i.prototype.isPureReactComponent?!Aa(a,c)||!Aa(d,m):!0}function cp(n,i,a){var c=!1,d=Cr,m=i.contextType;return typeof m=="object"&&m!==null?m=gi(m):(d=Kn(i)?ns:Un.current,c=i.contextTypes,m=(c=c!=null)?Ds(n,d):Cr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Yo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function up(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Yo.enqueueReplaceState(i,i.state,null)}function ou(n,i,a,c){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},Yc(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=gi(m):(m=Kn(i)?ns:Un.current,d.context=Ds(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(au(n,i,m,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Yo.enqueueReplaceState(d,d.state,null),zo(n,a,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Hs(n,i){try{var a="",c=i;do a+=ge(c),c=c.return;while(c);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function lu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function cu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var E_=typeof WeakMap=="function"?WeakMap:Map;function dp(n,i,a){a=lr(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){el||(el=!0,wu=c),cu(n,i)},a}function fp(n,i,a){a=lr(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;a.payload=function(){return c(d)},a.callback=function(){cu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){cu(n,i),typeof c!="function"&&(Ir===null?Ir=new Set([this]):Ir.add(this));var A=i.stack;this.componentDidCatch(i.value,{componentStack:A!==null?A:""})}),a}function hp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new E_;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(a)||(d.add(a),n=O_.bind(null,n,i,a),i.then(n,n))}function pp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function mp(n,i,a,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=lr(-1,1),i.tag=2,Lr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var w_=L.ReactCurrentOwner,$n=!1;function Gn(n,i,a,c){i.child=n===null?Uh(i,null,a,c):Os(i,n.child,a,c)}function gp(n,i,a,c,d){a=a.render;var m=i.ref;return Bs(i,d),c=eu(n,i,a,c,m,d),a=tu(),n!==null&&!$n?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,cr(n,i,d)):(tn&&a&&Oc(i),i.flags|=1,Gn(n,i,c,d),i.child)}function _p(n,i,a,c,d){if(n===null){var m=a.type;return typeof m=="function"&&!Nu(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,vp(n,i,m,c,d)):(n=al(a.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var A=m.memoizedProps;if(a=a.compare,a=a!==null?a:Aa,a(A,c)&&n.ref===i.ref)return cr(n,i,d)}return i.flags|=1,n=kr(m,c),n.ref=i.ref,n.return=i,i.child=n}function vp(n,i,a,c,d){if(n!==null){var m=n.memoizedProps;if(Aa(m,c)&&n.ref===i.ref)if($n=!1,i.pendingProps=c=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&($n=!0);else return i.lanes=n.lanes,cr(n,i,d)}return uu(n,i,a,c,d)}function xp(n,i,a){var c=i.pendingProps,d=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Zt(Vs,ai),ai|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Zt(Vs,ai),ai|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:a,Zt(Vs,ai),ai|=c}else m!==null?(c=m.baseLanes|a,i.memoizedState=null):c=a,Zt(Vs,ai),ai|=c;return Gn(n,i,d,a),i.child}function Sp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function uu(n,i,a,c,d){var m=Kn(a)?ns:Un.current;return m=Ds(i,m),Bs(i,d),a=eu(n,i,a,c,m,d),c=tu(),n!==null&&!$n?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,cr(n,i,d)):(tn&&c&&Oc(i),i.flags|=1,Gn(n,i,a,d),i.child)}function yp(n,i,a,c,d){if(Kn(a)){var m=!0;No(i)}else m=!1;if(Bs(i,d),i.stateNode===null)Ko(n,i),cp(i,a,c),ou(i,a,c,d),c=!0;else if(n===null){var A=i.stateNode,z=i.memoizedProps;A.props=z;var X=A.context,pe=a.contextType;typeof pe=="object"&&pe!==null?pe=gi(pe):(pe=Kn(a)?ns:Un.current,pe=Ds(i,pe));var Ce=a.getDerivedStateFromProps,Le=typeof Ce=="function"||typeof A.getSnapshotBeforeUpdate=="function";Le||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(z!==c||X!==pe)&&up(i,A,c,pe),Nr=!1;var be=i.memoizedState;A.state=be,zo(i,c,A,d),X=i.memoizedState,z!==c||be!==X||qn.current||Nr?(typeof Ce=="function"&&(au(i,a,Ce,c),X=i.memoizedState),(z=Nr||lp(i,a,z,c,be,X,pe))?(Le||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(i.flags|=4194308)):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=X),A.props=c,A.state=X,A.context=pe,c=z):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{A=i.stateNode,Oh(n,i),z=i.memoizedProps,pe=i.type===i.elementType?z:Ri(i.type,z),A.props=pe,Le=i.pendingProps,be=A.context,X=a.contextType,typeof X=="object"&&X!==null?X=gi(X):(X=Kn(a)?ns:Un.current,X=Ds(i,X));var qe=a.getDerivedStateFromProps;(Ce=typeof qe=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(z!==Le||be!==X)&&up(i,A,c,X),Nr=!1,be=i.memoizedState,A.state=be,zo(i,c,A,d);var nt=i.memoizedState;z!==Le||be!==nt||qn.current||Nr?(typeof qe=="function"&&(au(i,a,qe,c),nt=i.memoizedState),(pe=Nr||lp(i,a,pe,c,be,nt,X)||!1)?(Ce||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(c,nt,X),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(c,nt,X)),typeof A.componentDidUpdate=="function"&&(i.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof A.componentDidUpdate!="function"||z===n.memoizedProps&&be===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&be===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=nt),A.props=c,A.state=nt,A.context=X,c=pe):(typeof A.componentDidUpdate!="function"||z===n.memoizedProps&&be===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||z===n.memoizedProps&&be===n.memoizedState||(i.flags|=1024),c=!1)}return du(n,i,a,c,m,d)}function du(n,i,a,c,d,m){Sp(n,i);var A=(i.flags&128)!==0;if(!c&&!A)return d&&Ah(i,a,!1),cr(n,i,m);c=i.stateNode,w_.current=i;var z=A&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&A?(i.child=Os(i,n.child,null,m),i.child=Os(i,null,z,m)):Gn(n,i,z,m),i.memoizedState=c.state,d&&Ah(i,a,!0),i.child}function Mp(n){var i=n.stateNode;i.pendingContext?wh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&wh(n,i.context,!1),qc(n,i.containerInfo)}function Ep(n,i,a,c,d){return Fs(),Hc(d),i.flags|=256,Gn(n,i,a,c),i.child}var fu={dehydrated:null,treeContext:null,retryLane:0};function hu(n){return{baseLanes:n,cachePool:null,transitions:null}}function wp(n,i,a){var c=i.pendingProps,d=nn.current,m=!1,A=(i.flags&128)!==0,z;if((z=A)||(z=n!==null&&n.memoizedState===null?!1:(d&2)!==0),z?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Zt(nn,d&1),n===null)return zc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(A=c.children,n=c.fallback,m?(c=i.mode,m=i.child,A={mode:"hidden",children:A},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=A):m=ol(A,c,0,null),n=fs(n,c,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=hu(a),i.memoizedState=fu,n):pu(i,A));if(d=n.memoizedState,d!==null&&(z=d.dehydrated,z!==null))return T_(n,i,A,c,z,d,a);if(m){m=c.fallback,A=i.mode,d=n.child,z=d.sibling;var X={mode:"hidden",children:c.children};return(A&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=X,i.deletions=null):(c=kr(d,X),c.subtreeFlags=d.subtreeFlags&14680064),z!==null?m=kr(z,m):(m=fs(m,A,a,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,A=n.child.memoizedState,A=A===null?hu(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},m.memoizedState=A,m.childLanes=n.childLanes&~a,i.memoizedState=fu,c}return m=n.child,n=m.sibling,c=kr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function pu(n,i){return i=ol({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function qo(n,i,a,c){return c!==null&&Hc(c),Os(i,n.child,null,a),n=pu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function T_(n,i,a,c,d,m,A){if(a)return i.flags&256?(i.flags&=-257,c=lu(Error(t(422))),qo(n,i,A,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,d=i.mode,c=ol({mode:"visible",children:c.children},d,0,null),m=fs(m,d,A,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&Os(i,n.child,null,A),i.child.memoizedState=hu(A),i.memoizedState=fu,m);if((i.mode&1)===0)return qo(n,i,A,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var z=c.dgst;return c=z,m=Error(t(419)),c=lu(m,c,void 0),qo(n,i,A,c)}if(z=(A&n.childLanes)!==0,$n||z){if(c=Rn,c!==null){switch(A&-A){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|A))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,or(n,d),Pi(c,n,d,-1))}return Pu(),c=lu(Error(t(421))),qo(n,i,A,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=k_.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,si=Rr(d.nextSibling),ri=i,tn=!0,Ai=null,n!==null&&(pi[mi++]=sr,pi[mi++]=ar,pi[mi++]=is,sr=n.id,ar=n.overflow,is=i),i=pu(i,c.children),i.flags|=4096,i)}function Tp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),jc(n.return,i,a)}function mu(n,i,a,c,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=d)}function Ap(n,i,a){var c=i.pendingProps,d=c.revealOrder,m=c.tail;if(Gn(n,i,c.children,a),c=nn.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Tp(n,a,i);else if(n.tag===19)Tp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Zt(nn,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Ho(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),mu(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Ho(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}mu(i,!0,a,null,m);break;case"together":mu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ko(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function cr(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),ls|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=kr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=kr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function A_(n,i,a){switch(i.tag){case 3:Mp(i),Fs();break;case 5:zh(i);break;case 1:Kn(i.type)&&No(i);break;case 4:qc(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Zt(Oo,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Zt(nn,nn.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?wp(n,i,a):(Zt(nn,nn.current&1),n=cr(n,i,a),n!==null?n.sibling:null);Zt(nn,nn.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Ap(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Zt(nn,nn.current),c)break;return null;case 22:case 23:return i.lanes=0,xp(n,i,a)}return cr(n,i,a)}var Rp,gu,bp,Cp;Rp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},gu=function(){},bp=function(n,i,a,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,as(Wi.current);var m=null;switch(a){case"input":d=Ke(n,d),c=Ke(n,c),m=[];break;case"select":d=V({},d,{value:void 0}),c=V({},c,{value:void 0}),m=[];break;case"textarea":d=Yt(n,d),c=Yt(n,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=bo)}_e(a,c);var A;a=null;for(pe in d)if(!c.hasOwnProperty(pe)&&d.hasOwnProperty(pe)&&d[pe]!=null)if(pe==="style"){var z=d[pe];for(A in z)z.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else pe!=="dangerouslySetInnerHTML"&&pe!=="children"&&pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&pe!=="autoFocus"&&(o.hasOwnProperty(pe)?m||(m=[]):(m=m||[]).push(pe,null));for(pe in c){var X=c[pe];if(z=d!=null?d[pe]:void 0,c.hasOwnProperty(pe)&&X!==z&&(X!=null||z!=null))if(pe==="style")if(z){for(A in z)!z.hasOwnProperty(A)||X&&X.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in X)X.hasOwnProperty(A)&&z[A]!==X[A]&&(a||(a={}),a[A]=X[A])}else a||(m||(m=[]),m.push(pe,a)),a=X;else pe==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,z=z?z.__html:void 0,X!=null&&z!==X&&(m=m||[]).push(pe,X)):pe==="children"?typeof X!="string"&&typeof X!="number"||(m=m||[]).push(pe,""+X):pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&(o.hasOwnProperty(pe)?(X!=null&&pe==="onScroll"&&Jt("scroll",n),m||z===X||(m=[])):(m=m||[]).push(pe,X))}a&&(m=m||[]).push("style",a);var pe=m;(i.updateQueue=pe)&&(i.flags|=4)}},Cp=function(n,i,a,c){a!==c&&(i.flags|=4)};function Ha(n,i){if(!tn)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function On(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function R_(n,i,a){var c=i.pendingProps;switch(kc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return On(i),null;case 1:return Kn(i.type)&&Po(),On(i),null;case 3:return c=i.stateNode,zs(),Qt(qn),Qt(Un),Zc(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Uo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Ai!==null&&(Ru(Ai),Ai=null))),gu(n,i),On(i),null;case 5:Kc(i);var d=as(Fa.current);if(a=i.type,n!==null&&i.stateNode!=null)bp(n,i,a,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return On(i),null}if(n=as(Wi.current),Uo(i)){c=i.stateNode,a=i.type;var m=i.memoizedProps;switch(c[Vi]=i,c[Na]=m,n=(i.mode&1)!==0,a){case"dialog":Jt("cancel",c),Jt("close",c);break;case"iframe":case"object":case"embed":Jt("load",c);break;case"video":case"audio":for(d=0;d<ba.length;d++)Jt(ba[d],c);break;case"source":Jt("error",c);break;case"img":case"image":case"link":Jt("error",c),Jt("load",c);break;case"details":Jt("toggle",c);break;case"input":pt(c,m),Jt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Jt("invalid",c);break;case"textarea":Ve(c,m),Jt("invalid",c)}_e(a,m),d=null;for(var A in m)if(m.hasOwnProperty(A)){var z=m[A];A==="children"?typeof z=="string"?c.textContent!==z&&(m.suppressHydrationWarning!==!0&&Ro(c.textContent,z,n),d=["children",z]):typeof z=="number"&&c.textContent!==""+z&&(m.suppressHydrationWarning!==!0&&Ro(c.textContent,z,n),d=["children",""+z]):o.hasOwnProperty(A)&&z!=null&&A==="onScroll"&&Jt("scroll",c)}switch(a){case"input":Ee(c),At(c,m,!0);break;case"textarea":Ee(c),ct(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=bo)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{A=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=$e(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=A.createElement(a,{is:c.is}):(n=A.createElement(a),a==="select"&&(A=n,c.multiple?A.multiple=!0:c.size&&(A.size=c.size))):n=A.createElementNS(n,a),n[Vi]=i,n[Na]=c,Rp(n,i,!1,!1),i.stateNode=n;e:{switch(A=ve(a,c),a){case"dialog":Jt("cancel",n),Jt("close",n),d=c;break;case"iframe":case"object":case"embed":Jt("load",n),d=c;break;case"video":case"audio":for(d=0;d<ba.length;d++)Jt(ba[d],n);d=c;break;case"source":Jt("error",n),d=c;break;case"img":case"image":case"link":Jt("error",n),Jt("load",n),d=c;break;case"details":Jt("toggle",n),d=c;break;case"input":pt(n,c),d=Ke(n,c),Jt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=V({},c,{value:void 0}),Jt("invalid",n);break;case"textarea":Ve(n,c),d=Yt(n,c),Jt("invalid",n);break;default:d=c}_e(a,d),z=d;for(m in z)if(z.hasOwnProperty(m)){var X=z[m];m==="style"?re(n,X):m==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,X!=null&&lt(n,X)):m==="children"?typeof X=="string"?(a!=="textarea"||X!=="")&&ke(n,X):typeof X=="number"&&ke(n,""+X):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?X!=null&&m==="onScroll"&&Jt("scroll",n):X!=null&&k(n,m,X,A))}switch(a){case"input":Ee(n),At(n,c,!1);break;case"textarea":Ee(n),ct(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Se(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?Pt(n,!!c.multiple,m,!1):c.defaultValue!=null&&Pt(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=bo)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return On(i),null;case 6:if(n&&i.stateNode!=null)Cp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=as(Fa.current),as(Wi.current),Uo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Vi]=i,(m=c.nodeValue!==a)&&(n=ri,n!==null))switch(n.tag){case 3:Ro(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ro(c.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Vi]=i,i.stateNode=c}return On(i),null;case 13:if(Qt(nn),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(tn&&si!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Lh(),Fs(),i.flags|=98560,m=!1;else if(m=Uo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Vi]=i}else Fs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;On(i),m=!1}else Ai!==null&&(Ru(Ai),Ai=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(nn.current&1)!==0?yn===0&&(yn=3):Pu())),i.updateQueue!==null&&(i.flags|=4),On(i),null);case 4:return zs(),gu(n,i),n===null&&Ca(i.stateNode.containerInfo),On(i),null;case 10:return Wc(i.type._context),On(i),null;case 17:return Kn(i.type)&&Po(),On(i),null;case 19:if(Qt(nn),m=i.memoizedState,m===null)return On(i),null;if(c=(i.flags&128)!==0,A=m.rendering,A===null)if(c)Ha(m,!1);else{if(yn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(A=Ho(n),A!==null){for(i.flags|=128,Ha(m,!1),c=A.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)m=a,n=c,m.flags&=14680066,A=m.alternate,A===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=A.childLanes,m.lanes=A.lanes,m.child=A.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=A.memoizedProps,m.memoizedState=A.memoizedState,m.updateQueue=A.updateQueue,m.type=A.type,n=A.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Zt(nn,nn.current&1|2),i.child}n=n.sibling}m.tail!==null&&$t()>Ws&&(i.flags|=128,c=!0,Ha(m,!1),i.lanes=4194304)}else{if(!c)if(n=Ho(A),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ha(m,!0),m.tail===null&&m.tailMode==="hidden"&&!A.alternate&&!tn)return On(i),null}else 2*$t()-m.renderingStartTime>Ws&&a!==1073741824&&(i.flags|=128,c=!0,Ha(m,!1),i.lanes=4194304);m.isBackwards?(A.sibling=i.child,i.child=A):(a=m.last,a!==null?a.sibling=A:i.child=A,m.last=A)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=$t(),i.sibling=null,a=nn.current,Zt(nn,c?a&1|2:a&1),i):(On(i),null);case 22:case 23:return Cu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(ai&1073741824)!==0&&(On(i),i.subtreeFlags&6&&(i.flags|=8192)):On(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function b_(n,i){switch(kc(i),i.tag){case 1:return Kn(i.type)&&Po(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return zs(),Qt(qn),Qt(Un),Zc(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Kc(i),null;case 13:if(Qt(nn),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Fs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Qt(nn),null;case 4:return zs(),null;case 10:return Wc(i.type._context),null;case 22:case 23:return Cu(),null;case 24:return null;default:return null}}var $o=!1,kn=!1,C_=typeof WeakSet=="function"?WeakSet:Set,Je=null;function Gs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){ln(n,i,c)}else a.current=null}function _u(n,i,a){try{a()}catch(c){ln(n,i,c)}}var Pp=!1;function P_(n,i){if(Cc=go,n=lh(),yc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var A=0,z=-1,X=-1,pe=0,Ce=0,Le=n,be=null;t:for(;;){for(var qe;Le!==a||d!==0&&Le.nodeType!==3||(z=A+d),Le!==m||c!==0&&Le.nodeType!==3||(X=A+c),Le.nodeType===3&&(A+=Le.nodeValue.length),(qe=Le.firstChild)!==null;)be=Le,Le=qe;for(;;){if(Le===n)break t;if(be===a&&++pe===d&&(z=A),be===m&&++Ce===c&&(X=A),(qe=Le.nextSibling)!==null)break;Le=be,be=Le.parentNode}Le=qe}a=z===-1||X===-1?null:{start:z,end:X}}else a=null}a=a||{start:0,end:0}}else a=null;for(Pc={focusedElem:n,selectionRange:a},go=!1,Je=i;Je!==null;)if(i=Je,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Je=n;else for(;Je!==null;){i=Je;try{var nt=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(nt!==null){var rt=nt.memoizedProps,fn=nt.memoizedState,ue=i.stateNode,Z=ue.getSnapshotBeforeUpdate(i.elementType===i.type?rt:Ri(i.type,rt),fn);ue.__reactInternalSnapshotBeforeUpdate=Z}break;case 3:var fe=i.stateNode.containerInfo;fe.nodeType===1?fe.textContent="":fe.nodeType===9&&fe.documentElement&&fe.removeChild(fe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Oe){ln(i,i.return,Oe)}if(n=i.sibling,n!==null){n.return=i.return,Je=n;break}Je=i.return}return nt=Pp,Pp=!1,nt}function Ga(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&_u(i,a,m)}d=d.next}while(d!==c)}}function Zo(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function vu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Np(n){var i=n.alternate;i!==null&&(n.alternate=null,Np(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Vi],delete i[Na],delete i[Ic],delete i[f_],delete i[h_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Lp(n){return n.tag===5||n.tag===3||n.tag===4}function Dp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Lp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function xu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=bo));else if(c!==4&&(n=n.child,n!==null))for(xu(n,i,a),n=n.sibling;n!==null;)xu(n,i,a),n=n.sibling}function Su(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Su(n,i,a),n=n.sibling;n!==null;)Su(n,i,a),n=n.sibling}var Nn=null,bi=!1;function Dr(n,i,a){for(a=a.child;a!==null;)Ip(n,i,a),a=a.sibling}function Ip(n,i,a){if(de&&typeof de.onCommitFiberUnmount=="function")try{de.onCommitFiberUnmount(G,a)}catch{}switch(a.tag){case 5:kn||Gs(a,i);case 6:var c=Nn,d=bi;Nn=null,Dr(n,i,a),Nn=c,bi=d,Nn!==null&&(bi?(n=Nn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Nn.removeChild(a.stateNode));break;case 18:Nn!==null&&(bi?(n=Nn,a=a.stateNode,n.nodeType===8?Dc(n.parentNode,a):n.nodeType===1&&Dc(n,a),Sa(n)):Dc(Nn,a.stateNode));break;case 4:c=Nn,d=bi,Nn=a.stateNode.containerInfo,bi=!0,Dr(n,i,a),Nn=c,bi=d;break;case 0:case 11:case 14:case 15:if(!kn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,A=m.destroy;m=m.tag,A!==void 0&&((m&2)!==0||(m&4)!==0)&&_u(a,i,A),d=d.next}while(d!==c)}Dr(n,i,a);break;case 1:if(!kn&&(Gs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(z){ln(a,i,z)}Dr(n,i,a);break;case 21:Dr(n,i,a);break;case 22:a.mode&1?(kn=(c=kn)||a.memoizedState!==null,Dr(n,i,a),kn=c):Dr(n,i,a);break;default:Dr(n,i,a)}}function Up(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new C_),i.forEach(function(c){var d=B_.bind(null,n,c);a.has(c)||(a.add(c),c.then(d,d))})}}function Ci(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var m=n,A=i,z=A;e:for(;z!==null;){switch(z.tag){case 5:Nn=z.stateNode,bi=!1;break e;case 3:Nn=z.stateNode.containerInfo,bi=!0;break e;case 4:Nn=z.stateNode.containerInfo,bi=!0;break e}z=z.return}if(Nn===null)throw Error(t(160));Ip(m,A,d),Nn=null,bi=!1;var X=d.alternate;X!==null&&(X.return=null),d.return=null}catch(pe){ln(d,i,pe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Fp(i,n),i=i.sibling}function Fp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ci(i,n),Xi(n),c&4){try{Ga(3,n,n.return),Zo(3,n)}catch(rt){ln(n,n.return,rt)}try{Ga(5,n,n.return)}catch(rt){ln(n,n.return,rt)}}break;case 1:Ci(i,n),Xi(n),c&512&&a!==null&&Gs(a,a.return);break;case 5:if(Ci(i,n),Xi(n),c&512&&a!==null&&Gs(a,a.return),n.flags&32){var d=n.stateNode;try{ke(d,"")}catch(rt){ln(n,n.return,rt)}}if(c&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,A=a!==null?a.memoizedProps:m,z=n.type,X=n.updateQueue;if(n.updateQueue=null,X!==null)try{z==="input"&&m.type==="radio"&&m.name!=null&&Mt(d,m),ve(z,A);var pe=ve(z,m);for(A=0;A<X.length;A+=2){var Ce=X[A],Le=X[A+1];Ce==="style"?re(d,Le):Ce==="dangerouslySetInnerHTML"?lt(d,Le):Ce==="children"?ke(d,Le):k(d,Ce,Le,pe)}switch(z){case"input":St(d,m);break;case"textarea":N(d,m);break;case"select":var be=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var qe=m.value;qe!=null?Pt(d,!!m.multiple,qe,!1):be!==!!m.multiple&&(m.defaultValue!=null?Pt(d,!!m.multiple,m.defaultValue,!0):Pt(d,!!m.multiple,m.multiple?[]:"",!1))}d[Na]=m}catch(rt){ln(n,n.return,rt)}}break;case 6:if(Ci(i,n),Xi(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch(rt){ln(n,n.return,rt)}}break;case 3:if(Ci(i,n),Xi(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{Sa(i.containerInfo)}catch(rt){ln(n,n.return,rt)}break;case 4:Ci(i,n),Xi(n);break;case 13:Ci(i,n),Xi(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Eu=$t())),c&4&&Up(n);break;case 22:if(Ce=a!==null&&a.memoizedState!==null,n.mode&1?(kn=(pe=kn)||Ce,Ci(i,n),kn=pe):Ci(i,n),Xi(n),c&8192){if(pe=n.memoizedState!==null,(n.stateNode.isHidden=pe)&&!Ce&&(n.mode&1)!==0)for(Je=n,Ce=n.child;Ce!==null;){for(Le=Je=Ce;Je!==null;){switch(be=Je,qe=be.child,be.tag){case 0:case 11:case 14:case 15:Ga(4,be,be.return);break;case 1:Gs(be,be.return);var nt=be.stateNode;if(typeof nt.componentWillUnmount=="function"){c=be,a=be.return;try{i=c,nt.props=i.memoizedProps,nt.state=i.memoizedState,nt.componentWillUnmount()}catch(rt){ln(c,a,rt)}}break;case 5:Gs(be,be.return);break;case 22:if(be.memoizedState!==null){Bp(Le);continue}}qe!==null?(qe.return=be,Je=qe):Bp(Le)}Ce=Ce.sibling}e:for(Ce=null,Le=n;;){if(Le.tag===5){if(Ce===null){Ce=Le;try{d=Le.stateNode,pe?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(z=Le.stateNode,X=Le.memoizedProps.style,A=X!=null&&X.hasOwnProperty("display")?X.display:null,z.style.display=T("display",A))}catch(rt){ln(n,n.return,rt)}}}else if(Le.tag===6){if(Ce===null)try{Le.stateNode.nodeValue=pe?"":Le.memoizedProps}catch(rt){ln(n,n.return,rt)}}else if((Le.tag!==22&&Le.tag!==23||Le.memoizedState===null||Le===n)&&Le.child!==null){Le.child.return=Le,Le=Le.child;continue}if(Le===n)break e;for(;Le.sibling===null;){if(Le.return===null||Le.return===n)break e;Ce===Le&&(Ce=null),Le=Le.return}Ce===Le&&(Ce=null),Le.sibling.return=Le.return,Le=Le.sibling}}break;case 19:Ci(i,n),Xi(n),c&4&&Up(n);break;case 21:break;default:Ci(i,n),Xi(n)}}function Xi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Lp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(ke(d,""),c.flags&=-33);var m=Dp(n);Su(n,m,d);break;case 3:case 4:var A=c.stateNode.containerInfo,z=Dp(n);xu(n,z,A);break;default:throw Error(t(161))}}catch(X){ln(n,n.return,X)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function N_(n,i,a){Je=n,Op(n)}function Op(n,i,a){for(var c=(n.mode&1)!==0;Je!==null;){var d=Je,m=d.child;if(d.tag===22&&c){var A=d.memoizedState!==null||$o;if(!A){var z=d.alternate,X=z!==null&&z.memoizedState!==null||kn;z=$o;var pe=kn;if($o=A,(kn=X)&&!pe)for(Je=d;Je!==null;)A=Je,X=A.child,A.tag===22&&A.memoizedState!==null?zp(d):X!==null?(X.return=A,Je=X):zp(d);for(;m!==null;)Je=m,Op(m),m=m.sibling;Je=d,$o=z,kn=pe}kp(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,Je=m):kp(n)}}function kp(n){for(;Je!==null;){var i=Je;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:kn||Zo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!kn)if(a===null)c.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:Ri(i.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Bh(i,m,c);break;case 3:var A=i.updateQueue;if(A!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Bh(i,A,a)}break;case 5:var z=i.stateNode;if(a===null&&i.flags&4){a=z;var X=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":X.autoFocus&&a.focus();break;case"img":X.src&&(a.src=X.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var pe=i.alternate;if(pe!==null){var Ce=pe.memoizedState;if(Ce!==null){var Le=Ce.dehydrated;Le!==null&&Sa(Le)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}kn||i.flags&512&&vu(i)}catch(be){ln(i,i.return,be)}}if(i===n){Je=null;break}if(a=i.sibling,a!==null){a.return=i.return,Je=a;break}Je=i.return}}function Bp(n){for(;Je!==null;){var i=Je;if(i===n){Je=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Je=a;break}Je=i.return}}function zp(n){for(;Je!==null;){var i=Je;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Zo(4,i)}catch(X){ln(i,a,X)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(X){ln(i,d,X)}}var m=i.return;try{vu(i)}catch(X){ln(i,m,X)}break;case 5:var A=i.return;try{vu(i)}catch(X){ln(i,A,X)}}}catch(X){ln(i,i.return,X)}if(i===n){Je=null;break}var z=i.sibling;if(z!==null){z.return=i.return,Je=z;break}Je=i.return}}var L_=Math.ceil,Jo=L.ReactCurrentDispatcher,yu=L.ReactCurrentOwner,vi=L.ReactCurrentBatchConfig,Ot=0,Rn=null,hn=null,Ln=0,ai=0,Vs=br(0),yn=0,Va=null,ls=0,Qo=0,Mu=0,Wa=null,Zn=null,Eu=0,Ws=1/0,ur=null,el=!1,wu=null,Ir=null,tl=!1,Ur=null,nl=0,ja=0,Tu=null,il=-1,rl=0;function Vn(){return(Ot&6)!==0?$t():il!==-1?il:il=$t()}function Fr(n){return(n.mode&1)===0?1:(Ot&2)!==0&&Ln!==0?Ln&-Ln:m_.transition!==null?(rl===0&&(rl=jt()),rl):(n=at,n!==0||(n=window.event,n=n===void 0?16:Gf(n.type)),n)}function Pi(n,i,a,c){if(50<ja)throw ja=0,Tu=null,Error(t(185));on(n,a,c),((Ot&2)===0||n!==Rn)&&(n===Rn&&((Ot&2)===0&&(Qo|=a),yn===4&&Or(n,Ln)),Jn(n,c),a===1&&Ot===0&&(i.mode&1)===0&&(Ws=$t()+500,Lo&&Pr()))}function Jn(n,i){var a=n.callbackNode;bt(n,i);var c=Et(n,n===Rn?Ln:0);if(c===0)a!==null&&Bi(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&Bi(a),i===1)n.tag===0?p_(Gp.bind(null,n)):Rh(Gp.bind(null,n)),u_(function(){(Ot&6)===0&&Pr()}),a=null;else{switch(Hi(c)){case 1:a=Dt;break;case 4:a=Ft;break;case 16:a=an;break;case 536870912:a=R;break;default:a=an}a=$p(a,Hp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function Hp(n,i){if(il=-1,rl=0,(Ot&6)!==0)throw Error(t(327));var a=n.callbackNode;if(js()&&n.callbackNode!==a)return null;var c=Et(n,n===Rn?Ln:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=sl(n,c);else{i=c;var d=Ot;Ot|=2;var m=Wp();(Rn!==n||Ln!==i)&&(ur=null,Ws=$t()+500,us(n,i));do try{U_();break}catch(z){Vp(n,z)}while(!0);Vc(),Jo.current=m,Ot=d,hn!==null?i=0:(Rn=null,Ln=0,i=yn)}if(i!==0){if(i===2&&(d=en(n),d!==0&&(c=d,i=Au(n,d))),i===1)throw a=Va,us(n,0),Or(n,c),Jn(n,$t()),a;if(i===6)Or(n,c);else{if(d=n.current.alternate,(c&30)===0&&!D_(d)&&(i=sl(n,c),i===2&&(m=en(n),m!==0&&(c=m,i=Au(n,m))),i===1))throw a=Va,us(n,0),Or(n,c),Jn(n,$t()),a;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:ds(n,Zn,ur);break;case 3:if(Or(n,c),(c&130023424)===c&&(i=Eu+500-$t(),10<i)){if(Et(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){Vn(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Lc(ds.bind(null,n,Zn,ur),i);break}ds(n,Zn,ur);break;case 4:if(Or(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var A=31-se(c);m=1<<A,A=i[A],A>d&&(d=A),c&=~m}if(c=d,c=$t()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*L_(c/1960))-c,10<c){n.timeoutHandle=Lc(ds.bind(null,n,Zn,ur),c);break}ds(n,Zn,ur);break;case 5:ds(n,Zn,ur);break;default:throw Error(t(329))}}}return Jn(n,$t()),n.callbackNode===a?Hp.bind(null,n):null}function Au(n,i){var a=Wa;return n.current.memoizedState.isDehydrated&&(us(n,i).flags|=256),n=sl(n,i),n!==2&&(i=Zn,Zn=a,i!==null&&Ru(i)),n}function Ru(n){Zn===null?Zn=n:Zn.push.apply(Zn,n)}function D_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],m=d.getSnapshot;d=d.value;try{if(!Ti(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Or(n,i){for(i&=~Mu,i&=~Qo,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-se(i),c=1<<a;n[a]=-1,i&=~c}}function Gp(n){if((Ot&6)!==0)throw Error(t(327));js();var i=Et(n,0);if((i&1)===0)return Jn(n,$t()),null;var a=sl(n,i);if(n.tag!==0&&a===2){var c=en(n);c!==0&&(i=c,a=Au(n,c))}if(a===1)throw a=Va,us(n,0),Or(n,i),Jn(n,$t()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,ds(n,Zn,ur),Jn(n,$t()),null}function bu(n,i){var a=Ot;Ot|=1;try{return n(i)}finally{Ot=a,Ot===0&&(Ws=$t()+500,Lo&&Pr())}}function cs(n){Ur!==null&&Ur.tag===0&&(Ot&6)===0&&js();var i=Ot;Ot|=1;var a=vi.transition,c=at;try{if(vi.transition=null,at=1,n)return n()}finally{at=c,vi.transition=a,Ot=i,(Ot&6)===0&&Pr()}}function Cu(){ai=Vs.current,Qt(Vs)}function us(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,c_(a)),hn!==null)for(a=hn.return;a!==null;){var c=a;switch(kc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Po();break;case 3:zs(),Qt(qn),Qt(Un),Zc();break;case 5:Kc(c);break;case 4:zs();break;case 13:Qt(nn);break;case 19:Qt(nn);break;case 10:Wc(c.type._context);break;case 22:case 23:Cu()}a=a.return}if(Rn=n,hn=n=kr(n.current,null),Ln=ai=i,yn=0,Va=null,Mu=Qo=ls=0,Zn=Wa=null,ss!==null){for(i=0;i<ss.length;i++)if(a=ss[i],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,m=a.pending;if(m!==null){var A=m.next;m.next=d,c.next=A}a.pending=c}ss=null}return n}function Vp(n,i){do{var a=hn;try{if(Vc(),Go.current=Xo,Vo){for(var c=rn.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}Vo=!1}if(os=0,An=Sn=rn=null,Oa=!1,ka=0,yu.current=null,a===null||a.return===null){yn=1,Va=i,hn=null;break}e:{var m=n,A=a.return,z=a,X=i;if(i=Ln,z.flags|=32768,X!==null&&typeof X=="object"&&typeof X.then=="function"){var pe=X,Ce=z,Le=Ce.tag;if((Ce.mode&1)===0&&(Le===0||Le===11||Le===15)){var be=Ce.alternate;be?(Ce.updateQueue=be.updateQueue,Ce.memoizedState=be.memoizedState,Ce.lanes=be.lanes):(Ce.updateQueue=null,Ce.memoizedState=null)}var qe=pp(A);if(qe!==null){qe.flags&=-257,mp(qe,A,z,m,i),qe.mode&1&&hp(m,pe,i),i=qe,X=pe;var nt=i.updateQueue;if(nt===null){var rt=new Set;rt.add(X),i.updateQueue=rt}else nt.add(X);break e}else{if((i&1)===0){hp(m,pe,i),Pu();break e}X=Error(t(426))}}else if(tn&&z.mode&1){var fn=pp(A);if(fn!==null){(fn.flags&65536)===0&&(fn.flags|=256),mp(fn,A,z,m,i),Hc(Hs(X,z));break e}}m=X=Hs(X,z),yn!==4&&(yn=2),Wa===null?Wa=[m]:Wa.push(m),m=A;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var ue=dp(m,X,i);kh(m,ue);break e;case 1:z=X;var Z=m.type,fe=m.stateNode;if((m.flags&128)===0&&(typeof Z.getDerivedStateFromError=="function"||fe!==null&&typeof fe.componentDidCatch=="function"&&(Ir===null||!Ir.has(fe)))){m.flags|=65536,i&=-i,m.lanes|=i;var Oe=fp(m,z,i);kh(m,Oe);break e}}m=m.return}while(m!==null)}Xp(a)}catch(ot){i=ot,hn===a&&a!==null&&(hn=a=a.return);continue}break}while(!0)}function Wp(){var n=Jo.current;return Jo.current=Xo,n===null?Xo:n}function Pu(){(yn===0||yn===3||yn===2)&&(yn=4),Rn===null||(ls&268435455)===0&&(Qo&268435455)===0||Or(Rn,Ln)}function sl(n,i){var a=Ot;Ot|=2;var c=Wp();(Rn!==n||Ln!==i)&&(ur=null,us(n,i));do try{I_();break}catch(d){Vp(n,d)}while(!0);if(Vc(),Ot=a,Jo.current=c,hn!==null)throw Error(t(261));return Rn=null,Ln=0,yn}function I_(){for(;hn!==null;)jp(hn)}function U_(){for(;hn!==null&&!zi();)jp(hn)}function jp(n){var i=Kp(n.alternate,n,ai);n.memoizedProps=n.pendingProps,i===null?Xp(n):hn=i,yu.current=null}function Xp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=R_(a,i,ai),a!==null){hn=a;return}}else{if(a=b_(a,i),a!==null){a.flags&=32767,hn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yn=6,hn=null;return}}if(i=i.sibling,i!==null){hn=i;return}hn=i=n}while(i!==null);yn===0&&(yn=5)}function ds(n,i,a){var c=at,d=vi.transition;try{vi.transition=null,at=1,F_(n,i,a,c)}finally{vi.transition=d,at=c}return null}function F_(n,i,a,c){do js();while(Ur!==null);if((Ot&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(tt(n,m),n===Rn&&(hn=Rn=null,Ln=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||tl||(tl=!0,$p(an,function(){return js(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=vi.transition,vi.transition=null;var A=at;at=1;var z=Ot;Ot|=4,yu.current=null,P_(n,a),Fp(a,n),n_(Pc),go=!!Cc,Pc=Cc=null,n.current=a,N_(a),Es(),Ot=z,at=A,vi.transition=m}else n.current=a;if(tl&&(tl=!1,Ur=n,nl=d),m=n.pendingLanes,m===0&&(Ir=null),oe(a.stateNode),Jn(n,$t()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(el)throw el=!1,n=wu,wu=null,n;return(nl&1)!==0&&n.tag!==0&&js(),m=n.pendingLanes,(m&1)!==0?n===Tu?ja++:(ja=0,Tu=n):ja=0,Pr(),null}function js(){if(Ur!==null){var n=Hi(nl),i=vi.transition,a=at;try{if(vi.transition=null,at=16>n?16:n,Ur===null)var c=!1;else{if(n=Ur,Ur=null,nl=0,(Ot&6)!==0)throw Error(t(331));var d=Ot;for(Ot|=4,Je=n.current;Je!==null;){var m=Je,A=m.child;if((Je.flags&16)!==0){var z=m.deletions;if(z!==null){for(var X=0;X<z.length;X++){var pe=z[X];for(Je=pe;Je!==null;){var Ce=Je;switch(Ce.tag){case 0:case 11:case 15:Ga(8,Ce,m)}var Le=Ce.child;if(Le!==null)Le.return=Ce,Je=Le;else for(;Je!==null;){Ce=Je;var be=Ce.sibling,qe=Ce.return;if(Np(Ce),Ce===pe){Je=null;break}if(be!==null){be.return=qe,Je=be;break}Je=qe}}}var nt=m.alternate;if(nt!==null){var rt=nt.child;if(rt!==null){nt.child=null;do{var fn=rt.sibling;rt.sibling=null,rt=fn}while(rt!==null)}}Je=m}}if((m.subtreeFlags&2064)!==0&&A!==null)A.return=m,Je=A;else e:for(;Je!==null;){if(m=Je,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Ga(9,m,m.return)}var ue=m.sibling;if(ue!==null){ue.return=m.return,Je=ue;break e}Je=m.return}}var Z=n.current;for(Je=Z;Je!==null;){A=Je;var fe=A.child;if((A.subtreeFlags&2064)!==0&&fe!==null)fe.return=A,Je=fe;else e:for(A=Z;Je!==null;){if(z=Je,(z.flags&2048)!==0)try{switch(z.tag){case 0:case 11:case 15:Zo(9,z)}}catch(ot){ln(z,z.return,ot)}if(z===A){Je=null;break e}var Oe=z.sibling;if(Oe!==null){Oe.return=z.return,Je=Oe;break e}Je=z.return}}if(Ot=d,Pr(),de&&typeof de.onPostCommitFiberRoot=="function")try{de.onPostCommitFiberRoot(G,n)}catch{}c=!0}return c}finally{at=a,vi.transition=i}}return!1}function Yp(n,i,a){i=Hs(a,i),i=dp(n,i,1),n=Lr(n,i,1),i=Vn(),n!==null&&(on(n,1,i),Jn(n,i))}function ln(n,i,a){if(n.tag===3)Yp(n,n,a);else for(;i!==null;){if(i.tag===3){Yp(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Ir===null||!Ir.has(c))){n=Hs(a,n),n=fp(i,n,1),i=Lr(i,n,1),n=Vn(),i!==null&&(on(i,1,n),Jn(i,n));break}}i=i.return}}function O_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Vn(),n.pingedLanes|=n.suspendedLanes&a,Rn===n&&(Ln&a)===a&&(yn===4||yn===3&&(Ln&130023424)===Ln&&500>$t()-Eu?us(n,0):Mu|=a),Jn(n,i)}function qp(n,i){i===0&&((n.mode&1)===0?i=1:(i=Qe,Qe<<=1,(Qe&130023424)===0&&(Qe=4194304)));var a=Vn();n=or(n,i),n!==null&&(on(n,i,a),Jn(n,a))}function k_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),qp(n,a)}function B_(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),qp(n,a)}var Kp;Kp=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||qn.current)$n=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return $n=!1,A_(n,i,a);$n=(n.flags&131072)!==0}else $n=!1,tn&&(i.flags&1048576)!==0&&bh(i,Io,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Ko(n,i),n=i.pendingProps;var d=Ds(i,Un.current);Bs(i,a),d=eu(null,i,c,n,d,a);var m=tu();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Kn(c)?(m=!0,No(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,Yc(i),d.updater=Yo,i.stateNode=d,d._reactInternals=i,ou(i,c,n,a),i=du(null,i,c,!0,m,a)):(i.tag=0,tn&&m&&Oc(i),Gn(null,i,d,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Ko(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=H_(c),n=Ri(c,n),d){case 0:i=uu(null,i,c,n,a);break e;case 1:i=yp(null,i,c,n,a);break e;case 11:i=gp(null,i,c,n,a);break e;case 14:i=_p(null,i,c,Ri(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Ri(c,d),uu(n,i,c,d,a);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Ri(c,d),yp(n,i,c,d,a);case 3:e:{if(Mp(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,d=m.element,Oh(n,i),zo(i,c,null,a);var A=i.memoizedState;if(c=A.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=Hs(Error(t(423)),i),i=Ep(n,i,c,a,d);break e}else if(c!==d){d=Hs(Error(t(424)),i),i=Ep(n,i,c,a,d);break e}else for(si=Rr(i.stateNode.containerInfo.firstChild),ri=i,tn=!0,Ai=null,a=Uh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Fs(),c===d){i=cr(n,i,a);break e}Gn(n,i,c,a)}i=i.child}return i;case 5:return zh(i),n===null&&zc(i),c=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,A=d.children,Nc(c,d)?A=null:m!==null&&Nc(c,m)&&(i.flags|=32),Sp(n,i),Gn(n,i,A,a),i.child;case 6:return n===null&&zc(i),null;case 13:return wp(n,i,a);case 4:return qc(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Os(i,null,c,a):Gn(n,i,c,a),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Ri(c,d),gp(n,i,c,d,a);case 7:return Gn(n,i,i.pendingProps,a),i.child;case 8:return Gn(n,i,i.pendingProps.children,a),i.child;case 12:return Gn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,m=i.memoizedProps,A=d.value,Zt(Oo,c._currentValue),c._currentValue=A,m!==null)if(Ti(m.value,A)){if(m.children===d.children&&!qn.current){i=cr(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var z=m.dependencies;if(z!==null){A=m.child;for(var X=z.firstContext;X!==null;){if(X.context===c){if(m.tag===1){X=lr(-1,a&-a),X.tag=2;var pe=m.updateQueue;if(pe!==null){pe=pe.shared;var Ce=pe.pending;Ce===null?X.next=X:(X.next=Ce.next,Ce.next=X),pe.pending=X}}m.lanes|=a,X=m.alternate,X!==null&&(X.lanes|=a),jc(m.return,a,i),z.lanes|=a;break}X=X.next}}else if(m.tag===10)A=m.type===i.type?null:m.child;else if(m.tag===18){if(A=m.return,A===null)throw Error(t(341));A.lanes|=a,z=A.alternate,z!==null&&(z.lanes|=a),jc(A,a,i),A=m.sibling}else A=m.child;if(A!==null)A.return=m;else for(A=m;A!==null;){if(A===i){A=null;break}if(m=A.sibling,m!==null){m.return=A.return,A=m;break}A=A.return}m=A}Gn(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,Bs(i,a),d=gi(d),c=c(d),i.flags|=1,Gn(n,i,c,a),i.child;case 14:return c=i.type,d=Ri(c,i.pendingProps),d=Ri(c.type,d),_p(n,i,c,d,a);case 15:return vp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:Ri(c,d),Ko(n,i),i.tag=1,Kn(c)?(n=!0,No(i)):n=!1,Bs(i,a),cp(i,c,d),ou(i,c,d,a),du(null,i,c,!0,n,a);case 19:return Ap(n,i,a);case 22:return xp(n,i,a)}throw Error(t(156,i.tag))};function $p(n,i){return Qr(n,i)}function z_(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function xi(n,i,a,c){return new z_(n,i,a,c)}function Nu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function H_(n){if(typeof n=="function")return Nu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ee)return 11;if(n===ie)return 14}return 2}function kr(n,i){var a=n.alternate;return a===null?(a=xi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function al(n,i,a,c,d,m){var A=2;if(c=n,typeof n=="function")Nu(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case y:return fs(a.children,d,m,i);case b:A=8,d|=8;break;case $:return n=xi(12,a,i,d|2),n.elementType=$,n.lanes=m,n;case W:return n=xi(13,a,i,d),n.elementType=W,n.lanes=m,n;case O:return n=xi(19,a,i,d),n.elementType=O,n.lanes=m,n;case K:return ol(a,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case H:A=10;break e;case j:A=9;break e;case ee:A=11;break e;case ie:A=14;break e;case q:A=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=xi(A,a,i,d),i.elementType=n,i.type=c,i.lanes=m,i}function fs(n,i,a,c){return n=xi(7,n,c,i),n.lanes=a,n}function ol(n,i,a,c){return n=xi(22,n,c,i),n.elementType=K,n.lanes=a,n.stateNode={isHidden:!1},n}function Lu(n,i,a){return n=xi(6,n,null,i),n.lanes=a,n}function Du(n,i,a){return i=xi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function G_(n,i,a,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ht(0),this.expirationTimes=Ht(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ht(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Iu(n,i,a,c,d,m,A,z,X){return n=new G_(n,i,a,z,X),i===1?(i=1,m===!0&&(i|=8)):i=0,m=xi(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yc(m),n}function V_(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:U,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Zp(n){if(!n)return Cr;n=n._reactInternals;e:{if(ni(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Kn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Kn(a))return Th(n,a,i)}return i}function Jp(n,i,a,c,d,m,A,z,X){return n=Iu(a,c,!0,n,d,m,A,z,X),n.context=Zp(null),a=n.current,c=Vn(),d=Fr(a),m=lr(c,d),m.callback=i??null,Lr(a,m,d),n.current.lanes=d,on(n,d,c),Jn(n,c),n}function ll(n,i,a,c){var d=i.current,m=Vn(),A=Fr(d);return a=Zp(a),i.context===null?i.context=a:i.pendingContext=a,i=lr(m,A),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Lr(d,i,A),n!==null&&(Pi(n,d,A,m),Bo(n,d,A)),A}function cl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Qp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Uu(n,i){Qp(n,i),(n=n.alternate)&&Qp(n,i)}function W_(){return null}var em=typeof reportError=="function"?reportError:function(n){console.error(n)};function Fu(n){this._internalRoot=n}ul.prototype.render=Fu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));ll(n,i,null,null)},ul.prototype.unmount=Fu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;cs(function(){ll(null,n,null,null)}),i[ir]=null}};function ul(n){this._internalRoot=n}ul.prototype.unstable_scheduleHydration=function(n){if(n){var i=Gi();n={blockedOn:null,target:n,priority:i};for(var a=0;a<wr.length&&i!==0&&i<wr[a].priority;a++);wr.splice(a,0,n),a===0&&zf(n)}};function Ou(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function dl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function tm(){}function j_(n,i,a,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var pe=cl(A);m.call(pe)}}var A=Jp(i,c,n,0,null,!1,!1,"",tm);return n._reactRootContainer=A,n[ir]=A.current,Ca(n.nodeType===8?n.parentNode:n),cs(),A}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var z=c;c=function(){var pe=cl(X);z.call(pe)}}var X=Iu(n,0,!1,null,null,!1,!1,"",tm);return n._reactRootContainer=X,n[ir]=X.current,Ca(n.nodeType===8?n.parentNode:n),cs(function(){ll(i,X,a,c)}),X}function fl(n,i,a,c,d){var m=a._reactRootContainer;if(m){var A=m;if(typeof d=="function"){var z=d;d=function(){var X=cl(A);z.call(X)}}ll(i,A,n,d)}else A=j_(a,i,n,d,c);return cl(A)}xn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=ht(i.pendingLanes);a!==0&&(vn(i,a|1),Jn(i,$t()),(Ot&6)===0&&(Ws=$t()+500,Pr()))}break;case 13:cs(function(){var c=or(n,1);if(c!==null){var d=Vn();Pi(c,n,1,d)}}),Uu(n,1)}},Mr=function(n){if(n.tag===13){var i=or(n,134217728);if(i!==null){var a=Vn();Pi(i,n,134217728,a)}Uu(n,134217728)}},wi=function(n){if(n.tag===13){var i=Fr(n),a=or(n,i);if(a!==null){var c=Vn();Pi(a,n,i,c)}Uu(n,i)}},Gi=function(){return at},Lt=function(n,i){var a=at;try{return at=n,i()}finally{at=a}},he=function(n,i,a){switch(i){case"input":if(St(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var d=Co(c);if(!d)throw Error(t(90));Be(c),St(c,d)}}}break;case"textarea":N(n,a);break;case"select":i=a.value,i!=null&&Pt(n,!!a.multiple,i,!1)}},Re=bu,Fe=cs;var X_={usingClientEntryPoint:!1,Events:[La,Ns,Co,ce,Ue,bu]},Xa={findFiberByHostInstance:ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Y_={bundleType:Xa.bundleType,version:Xa.version,rendererPackageName:Xa.rendererPackageName,rendererConfig:Xa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:L.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=nr(n),n===null?null:n.stateNode},findFiberByHostInstance:Xa.findFiberByHostInstance||W_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hl.isDisabled&&hl.supportsFiber)try{G=hl.inject(Y_),de=hl}catch{}}return Qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X_,Qn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ou(i))throw Error(t(200));return V_(n,i,null,a)},Qn.createRoot=function(n,i){if(!Ou(n))throw Error(t(299));var a=!1,c="",d=em;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Iu(n,1,!1,null,null,a,!1,c,d),n[ir]=i.current,Ca(n.nodeType===8?n.parentNode:n),new Fu(i)},Qn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=nr(i),n=n===null?null:n.stateNode,n},Qn.flushSync=function(n){return cs(n)},Qn.hydrate=function(n,i,a){if(!dl(i))throw Error(t(200));return fl(null,n,i,!0,a)},Qn.hydrateRoot=function(n,i,a){if(!Ou(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,m="",A=em;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),i=Jp(i,null,n,1,a??null,d,!1,m,A),n[ir]=i.current,Ca(n),c)for(n=0;n<c.length;n++)a=c[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new ul(i)},Qn.render=function(n,i,a){if(!dl(i))throw Error(t(200));return fl(null,n,i,!1,a)},Qn.unmountComponentAtNode=function(n){if(!dl(n))throw Error(t(40));return n._reactRootContainer?(cs(function(){fl(null,null,n,!1,function(){n._reactRootContainer=null,n[ir]=null})}),!0):!1},Qn.unstable_batchedUpdates=bu,Qn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!dl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return fl(n,i,a,!1,c)},Qn.version="18.3.1-next-f1338f8080-20240426",Qn}var cm;function nv(){if(cm)return zu.exports;cm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),zu.exports=tv(),zu.exports}var um;function iv(){if(um)return pl;um=1;var s=nv();return pl.createRoot=s.createRoot,pl.hydrateRoot=s.hydrateRoot,pl}var rv=iv();const sv=vg(rv);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const av=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),xg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var ov={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=je.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:u,...f},p)=>je.createElement("svg",{ref:p,...ov,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:xg("lucide",o),...f},[...u.map(([h,S])=>je.createElement(h,S)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gn=(s,e)=>{const t=je.forwardRef(({className:r,...o},l)=>je.createElement(lv,{ref:l,iconNode:e,className:xg(`lucide-${av(s)}`,r),...o}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=gn("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=gn("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=gn("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sg=gn("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=gn("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=gn("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=gn("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yg=gn("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mg=gn("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ff=gn("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sc=gn("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hf=gn("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pf=gn("SkipForward",[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=gn("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mf=gn("StepForward",[["line",{x1:"6",x2:"6",y1:"4",y2:"20",key:"fy8qot"}],["polygon",{points:"10,4 20,12 10,20",key:"1mc1pf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=gn("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ac=gn("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gf=gn("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=gn("ZoomIn",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=gn("ZoomOut",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]);async function oc(s){const e=await s.json();if(!s.ok){const t=e!=null&&e.line?`Line ${e.line}: ${e.error}`:(e==null?void 0:e.error)||"Request failed";throw new Error(t)}return e}async function vv(){const s=await fetch("/api/presets");return oc(s)}async function xv(s){const e=await fetch("/api/compile-image",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});return oc(e)}async function Sv(s,e,t){const r=await fetch("/api/compile-talim",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({talim_dsl:s,labor_preset:e,pile_yarn_tex:t})});return oc(r)}async function yv(s){const e=await fetch("/api/kpsi-pareto",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)});return oc(e)}const Mv=({bundle:s})=>{const{complexity:e,materials:t,labor:r,reconstruction:o,pareto:l}=s;return E.jsxs("div",{className:"analytics-inner",children:[E.jsxs("section",{className:"metric-section",children:[E.jsx("h3",{children:"Instruction Complexity (C = I / N)"}),E.jsxs("div",{className:"kpi-grid",children:[E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"Total Knots (N)"}),E.jsx("span",{className:"kpi-val",children:e.total_knots.toLocaleString()})]}),E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"Instructions (I)"}),E.jsx("span",{className:"kpi-val",children:e.instruction_count.toLocaleString()})]}),E.jsxs("div",{className:"kpi-box accent",children:[E.jsx("span",{className:"kpi-label",children:"Complexity C = I/N"}),E.jsx("span",{className:"kpi-val",children:e.complexity_index.toFixed(4)})]}),E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"1-Knot Speckles"}),E.jsx("span",{className:"kpi-val",children:e.single_knot_runs.toLocaleString()})]}),E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"Mean Runs / Row"}),E.jsx("span",{className:"kpi-val",children:e.mean_runs_per_row.toFixed(1)})]}),E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"Poras Savings"}),E.jsxs("span",{className:"kpi-val",children:[(e.poras_savings_fraction*100).toFixed(1),"%"]})]})]})]}),o&&E.jsxs("section",{className:"metric-section",children:[E.jsx("h3",{children:"Reconstruction Error & Visual Fidelity"}),E.jsxs("div",{className:"kpi-grid",children:[E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"Mean ΔE2000"}),E.jsx("span",{className:"kpi-val",children:o.mean_delta_e2000.toFixed(2)})]}),E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"95th %ile ΔE"}),E.jsx("span",{className:"kpi-val",children:o.p95_delta_e2000.toFixed(2)})]}),E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"SSIM"}),E.jsx("span",{className:"kpi-val",children:o.ssim.toFixed(3)})]}),E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"PSNR"}),E.jsxs("span",{className:"kpi-val",children:[o.psnr_db.toFixed(1)," dB"]})]})]}),s.target_data_url&&E.jsxs("div",{className:"compare-thumbs",children:[E.jsxs("figure",{children:[E.jsx("img",{src:s.target_data_url,alt:"Resampled Target"}),E.jsxs("figcaption",{children:["Target @ ",e.width,"×",e.height]})]}),E.jsxs("figure",{children:[E.jsx("img",{src:s.reconstructed_data_url,alt:"Optimized Woven Raster"}),E.jsx("figcaption",{children:"Optimized Woven Matrix"})]})]})]}),l&&l.points.length>0&&E.jsxs("section",{className:"metric-section",children:[E.jsx("h3",{children:"Minimum Suitable Knot Density (KPSI Pareto)"}),E.jsxs("div",{className:"pareto-verdict",children:[E.jsxs("span",{className:"rec-badge",children:["Recommended: ",l.recommended_kpsi,"×",l.recommended_kpsi," KPSI"]}),E.jsx("p",{className:"hint",children:l.rationale})]}),E.jsx(Ev,{points:l.points,recommended:l.recommended_kpsi})]}),E.jsxs("section",{className:"metric-section",children:[E.jsxs("h3",{children:["Estimated Labour (",r.profile_name,")"]}),E.jsxs("div",{className:"kpi-grid",children:[E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"Knotting"}),E.jsxs("span",{className:"kpi-val",children:[r.knotting_hours.toFixed(1)," h"]})]}),E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"Color Switches"}),E.jsxs("span",{className:"kpi-val",children:[r.color_switch_hours.toFixed(1)," h"]})]}),E.jsxs("div",{className:"kpi-box",children:[E.jsx("span",{className:"kpi-label",children:"Weft/Beat/Shear"}),E.jsxs("span",{className:"kpi-val",children:[r.weft_beat_shear_hours.toFixed(1)," h"]})]}),E.jsxs("div",{className:"kpi-box accent",children:[E.jsx("span",{className:"kpi-label",children:"Est. Calendar Days"}),E.jsxs("span",{className:"kpi-val",children:[r.estimated_days.toFixed(1)," d"]})]})]})]}),E.jsxs("section",{className:"metric-section",children:[E.jsx("h3",{children:"Colour Distribution & Yarn Consumption"}),E.jsxs("p",{className:"hint",children:["Pile total: ",E.jsxs("strong",{children:[t.total_pile_mass_g.toFixed(1)," g"]})," (",t.total_pile_length_m.toFixed(1)," m) • Warp: ",t.warp_mass_g.toFixed(1)," g • Weft: ",t.weft_mass_g.toFixed(1)," g"]}),E.jsx("div",{className:"color-table-wrap",children:E.jsxs("table",{className:"color-table",children:[E.jsx("thead",{children:E.jsxs("tr",{children:[E.jsx("th",{children:"Shade"}),E.jsx("th",{children:"Diacritic"}),E.jsx("th",{children:"Knots"}),E.jsx("th",{children:"%"}),E.jsx("th",{children:"Mass"})]})}),E.jsx("tbody",{children:t.per_color.map(u=>{const f=s.palette.find(p=>p.code===u.code);return E.jsxs("tr",{children:[E.jsxs("td",{children:[E.jsx("span",{className:"swatch",style:{background:u.hex}})," ",E.jsx("strong",{children:u.code})," ",E.jsx("span",{className:"muted",children:u.kashmiri_name||u.name})]}),E.jsx("td",{className:"mono-small",children:f?`${f.diacritic.mark}:${f.diacritic.position}`:""}),E.jsx("td",{children:u.knot_count.toLocaleString()}),E.jsxs("td",{children:[(u.fraction*100).toFixed(1),"%"]}),E.jsxs("td",{children:[u.estimated_mass_g.toFixed(1)," g"]})]},u.code)})})]})})]})]})},Ev=({points:s,recommended:e})=>{const p=s[0].kpsi,h=s[s.length-1].kpsi,S=x=>34+(x-p)/Math.max(1,h-p)*272,M=x=>14+(1-Math.min(1,Math.max(0,x)))*95,v=s.map((x,w)=>`${w===0?"M":"L"} ${S(x.kpsi).toFixed(1)} ${M(x.ssim).toFixed(1)}`).join(" ");return E.jsxs("svg",{viewBox:"0 0 320 135",className:"pareto-svg",children:[E.jsx("rect",{x:"0",y:"0",width:320,height:135,rx:"6",fill:"#faf5eb",stroke:"#d5c6b0"}),E.jsx("line",{x1:34,y1:14,x2:34,y2:109,stroke:"#9b856b"}),E.jsx("line",{x1:34,y1:109,x2:306,y2:109,stroke:"#9b856b"}),E.jsx("text",{x:30,y:19,fontSize:"8.5",textAnchor:"end",fill:"#5e4328",children:"1.0"}),E.jsx("text",{x:30,y:109,fontSize:"8.5",textAnchor:"end",fill:"#5e4328",children:"0.0"}),E.jsx("text",{x:11,y:123/2,fontSize:"8.5",textAnchor:"middle",fill:"#5e4328",transform:`rotate(-90, 11, ${123/2})`,children:"SSIM"}),E.jsx("path",{d:v,fill:"none",stroke:"#1d3566",strokeWidth:"2.2"}),s.map(x=>{const w=S(x.kpsi),P=M(x.ssim),_=x.kpsi===e;return E.jsxs("g",{children:[E.jsx("circle",{cx:w,cy:P,r:_?5.2:3.4,fill:_?"#a62626":"#1d3566",stroke:"#fff",strokeWidth:"1.2",children:E.jsx("title",{children:`${x.kpsi} KPSI: SSIM=${x.ssim.toFixed(3)}, ΔE=${x.mean_delta_e2000.toFixed(2)}, ${x.total_knots} knots, ${x.estimated_days.toFixed(1)} days`})}),E.jsx("text",{x:w,y:125,fontSize:"8.5",textAnchor:"middle",fill:_?"#a62626":"#5e4328",fontWeight:_?"700":"400",children:x.kpsi})]},x.kpsi)})]})},qa=8,Ka=512,wv=({params:s,presets:e,loading:t,paretoLoading:r,hasUploadedImage:o,onChange:l,onUploadImage:u,onClearUpload:f,onCompile:p,onRunPareto:h})=>{const S=je.useRef(null),[M,v]=je.useState(String(s.width_knots)),[x,w]=je.useState(String(s.height_knots));je.useEffect(()=>{v(String(s.width_knots))},[s.width_knots]),je.useEffect(()=>{w(String(s.height_knots))},[s.height_knots]);const P=(g,C,k)=>{const L=parseInt(C,10),F=Number.isFinite(L)?Math.max(qa,Math.min(Ka,L)):64;k(String(F)),l({[g]:F})},_=g=>{var L;const C=(L=g.target.files)==null?void 0:L[0];if(!C)return;const k=new FileReader;k.onload=()=>{typeof k.result=="string"&&u(k.result,C.name.replace(/\.[^.]+$/,""))},k.readAsDataURL(C)};return E.jsxs("aside",{className:"studio-rail",children:[E.jsxs("section",{className:"panel-card",children:[E.jsxs("div",{className:"panel-header",children:[E.jsx(pv,{size:15}),E.jsx("h2",{children:"1. Design Source"})]}),E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Built-in Patterns & Math Rasters"}),E.jsx("div",{className:"preset-pills",children:((e==null?void 0:e.generators)||[]).map(g=>E.jsx("button",{type:"button",className:!o&&s.preset===g.id?"pill active":"pill",onClick:()=>{f(),l({preset:g.id,title:g.label,use_heritage_palette:g.id==="kashmiri_medallion"})},children:g.label},g.id))})]}),E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Or Upload Any Image (PNG / JPG)"}),E.jsx("input",{ref:S,type:"file",accept:"image/png,image/jpeg,image/webp",onChange:_,style:{display:"none"}}),E.jsxs("div",{className:"row-actions",children:[E.jsxs("button",{type:"button",className:"btn-secondary",onClick:()=>{var g;return(g=S.current)==null?void 0:g.click()},children:[E.jsx(mv,{size:14})," ",o?"Replace Image":"Upload Image"]}),o&&E.jsx("button",{type:"button",className:"btn-ghost",onClick:f,children:"Clear"})]})]})]}),E.jsxs("section",{className:"panel-card",children:[E.jsxs("div",{className:"panel-header",children:[E.jsx(hv,{size:15}),E.jsx("h2",{children:"2. Quantization & Complexity (λ)"})]}),E.jsxs("div",{className:"grid-2",children:[E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Width (knots, up to 512)"}),E.jsx("input",{type:"number",min:qa,max:Ka,value:M,onChange:g=>{const C=g.target.value;v(C);const k=parseInt(C,10);Number.isFinite(k)&&k>=qa&&k<=Ka&&l({width_knots:k})},onBlur:()=>P("width_knots",M,v)})]}),E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Height (knots, up to 512)"}),E.jsx("input",{type:"number",min:qa,max:Ka,value:x,onChange:g=>{const C=g.target.value;w(C);const k=parseInt(C,10);Number.isFinite(k)&&k>=qa&&k<=Ka&&l({height_knots:k})},onBlur:()=>P("height_knots",x,w)})]})]}),E.jsxs("div",{className:"grid-2",children:[E.jsxs("div",{className:"field-group",children:[E.jsxs("label",{children:["Colors (K = ",s.num_colors,")"]}),E.jsx("input",{type:"range",min:2,max:16,value:s.num_colors,onChange:g=>l({num_colors:Number(g.target.value)})})]}),E.jsxs("div",{className:"field-group",children:[E.jsxs("label",{children:["Target KPSI (",s.kpsi,"×",s.kpsi,")"]}),E.jsx("input",{type:"range",min:10,max:26,step:2,value:s.kpsi,onChange:g=>l({kpsi:Number(g.target.value)})})]})]}),E.jsxs("div",{className:"field-group",children:[E.jsxs("div",{className:"label-row",children:[E.jsx("label",{children:"Complexity Penalty λ (Potts DP)"}),E.jsx("span",{className:"mono-badge",children:s.lambda_transition.toFixed(0)})]}),E.jsx("input",{type:"range",min:0,max:400,step:5,value:s.lambda_transition,onChange:g=>l({lambda_transition:Number(g.target.value)})}),E.jsx("p",{className:"hint",children:"λ=0 minimizes raw color error. Raising λ eliminates costly 1-knot switches in low-contrast regions."})]}),E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Image Sampling Mode"}),E.jsxs("select",{value:s.resample_mode,onChange:g=>l({resample_mode:g.target.value}),children:[E.jsx("option",{value:"crisp",children:"Crisp Edges (Seals, Logos, Text, Fractals)"}),E.jsx("option",{value:"area",children:"Smooth Blend (Photographs)"})]})]}),E.jsxs("label",{className:"checkbox-row",children:[E.jsx("input",{type:"checkbox",checked:s.use_heritage_palette,onChange:g=>l({use_heritage_palette:g.target.checked})}),E.jsx("span",{children:"Snap to Kashmiri Heritage Dye Palette"})]}),E.jsxs("label",{className:"checkbox-row",children:[E.jsx("input",{type:"checkbox",checked:s.compress_poras_petth,onChange:g=>l({compress_poras_petth:g.target.checked})}),E.jsx("span",{children:"Compress identical rows (Poras-petth)"})]})]}),E.jsxs("section",{className:"panel-card",children:[E.jsx("div",{className:"panel-header",children:E.jsx("h2",{children:"3. Loom & Craft Rules"})}),E.jsxs("div",{className:"grid-2",children:[E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Knot Type"}),E.jsxs("select",{value:s.knot_type,onChange:g=>l({knot_type:g.target.value}),children:[E.jsx("option",{value:"senneh",children:"Senneh (Persian)"}),E.jsx("option",{value:"ghiordes",children:"Ghiordes (Turkish)"})]})]}),E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Weft Mode"}),E.jsxs("select",{value:s.weft_mode,onChange:g=>l({weft_mode:g.target.value}),children:[E.jsx("option",{value:"double",children:"Double Weft"}),E.jsx("option",{value:"single",children:"Single Weft"})]})]})]}),E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Weaving Execution Order"}),E.jsxs("select",{value:s.execution_mode,onChange:g=>l({execution_mode:g.target.value}),children:[E.jsx("option",{value:"two_weaver_inward",children:"Two Weavers (Outer Edges → Center)"}),E.jsx("option",{value:"single_ltr",children:"Single Weaver (Left → Right)"})]})]}),E.jsxs("div",{className:"grid-2",children:[E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Alch Width"}),E.jsx("input",{type:"number",min:5,max:40,value:s.alch_size,onChange:g=>l({alch_size:Math.max(5,Number(g.target.value)||20)})})]}),E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Pile Height (mm)"}),E.jsx("input",{type:"number",min:2,max:20,step:.5,value:s.pile_height_mm,onChange:g=>l({pile_height_mm:Math.max(2,Number(g.target.value)||6)})})]})]}),E.jsxs("div",{className:"grid-2",children:[E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Labor Profile"}),E.jsxs("select",{value:s.labor_preset,onChange:g=>l({labor_preset:g.target.value}),children:[E.jsx("option",{value:"trainee",children:"1-Yr Trainee"}),E.jsx("option",{value:"artisan",children:"Master Weaver"}),E.jsx("option",{value:"workshop_pair",children:"2-Weaver Team"})]})]}),E.jsxs("div",{className:"field-group",children:[E.jsx("label",{children:"Yarn Tex (g/km)"}),E.jsx("input",{type:"number",min:60,max:600,step:10,value:s.pile_yarn_tex,onChange:g=>l({pile_yarn_tex:Math.max(60,Number(g.target.value)||220)})})]})]}),E.jsxs("div",{className:"stack-actions",children:[E.jsx("button",{type:"button",className:"btn-primary",onClick:p,disabled:t,children:t?"Compiling Talim…":"Compile Design → Talim & Loom"}),E.jsx("button",{type:"button",className:"btn-secondary",onClick:h,disabled:r,children:r?"Sweeping KPSI…":"Find Min Suitable KPSI (Pareto)"})]})]})]})};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _f="187",oa={ROTATE:0,DOLLY:1,PAN:2},aa={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Tv=0,fm=1,Av=2,Hl=1,Eg=2,ro=3,xs=0,ti=1,Mi=2,la=0,ao=1,hm=2,pm=3,mm=4,Rv=5,sa=100,bv=101,Cv=102,Pv=103,Nv=104,Lv=200,Dv=201,Iv=202,Uv=203,wg=204,Tg=205,Fv=206,Ov=207,kv=208,Bv=209,zv=210,Hv=211,Gv=212,Vv=213,Wv=214,yd=0,Md=1,Ed=2,oo=3,wd=4,Td=5,Ad=6,Rd=7,Ag=0,jv=1,Xv=2,vr=0,Rg=1,bg=2,Cg=3,Pg=4,Ng=5,Lg=6,Dg=7,Ig=300,ua=301,lo=302,Vu=303,Wu=304,bd=1e3,_r=1001,Cd=1002,Pn=1003,Yv=1004,ml=1005,Xn=1006,ju=1007,Xr=1008,ui=1009,Ug=1010,Fg=1011,co=1012,vf=1013,Ji=1014,Fi=1015,Qi=1016,xf=1017,Sf=1018,da=1020,Og=35902,kg=35899,Bg=1021,zg=1022,Oi=1023,Kr=1026,Yr=1027,yf=1028,Mf=1029,Ss=1030,Ef=1031,wf=1033,Gl=33776,Vl=33777,Wl=33778,jl=33779,Pd=35840,Nd=35841,Ld=35842,Dd=35843,Id=36196,Ud=37492,Fd=37496,Od=37488,kd=37489,Kl=37490,Bd=37491,zd=37808,Hd=37809,Gd=37810,Vd=37811,Wd=37812,jd=37813,Xd=37814,Yd=37815,qd=37816,Kd=37817,$d=37818,Zd=37819,Jd=37820,Qd=37821,ef=36492,tf=36494,nf=36495,rf=36283,sf=36284,$l=36285,af=36286,qv=3200,of=0,Kv=1,jr="",yi="srgb",Zl="srgb-linear",Jl="linear",Xt="srgb",Xu=7680,$v=519,Zv=512,Jv=513,Qv=514,Hg=515,ex=516,tx=517,Gg=518,Vg=519,nx=35044,gm="300 es",ki=2e3,uo=2001;function ix(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ql(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rx(){const s=Ql("canvas");return s.style.display="block",s}const _m={};function vm(...s){const e="THREE."+s.shift();console.log(e,...s)}function Wg(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function vt(...s){s=Wg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Gt(...s){s=Wg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Xl(...s){const e=s.join(" ");e in _m||(_m[e]=!0,vt(...s))}function sx(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const ax={[yd]:yd,[Ed]:Ad,[wd]:wd,[oo]:Td,[Md]:Md,[Ad]:Ed,[Rd]:Rd,[Td]:oo};class Jr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yl=Math.PI/180,lf=180/Math.PI;function ho(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[r&255]+Bn[r>>8&255]+Bn[r>>16&255]+Bn[r>>24&255]).toLowerCase()}function Nt(s,e,t){return Math.max(e,Math.min(t,s))}function ox(s,e){return(s%e+e)%e}function Yu(s,e,t){return(1-t)*s+t*e}function lx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cx(s,e){if(e.constructor===Float32Array)return s;const t=Tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ux(s,e){if(e.constructor===Float32Array)return s;const t=Tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const dx={DEG2RAD:Yl},Uf=class Uf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Nt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Nt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Uf.prototype.isVector2=!0;let xt=Uf;class $r{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,f){let p=r[o+0],h=r[o+1],S=r[o+2],M=r[o+3],v=l[u+0],x=l[u+1],w=l[u+2],P=l[u+3];if(M!==P||p!==v||h!==x||S!==w){let _=p*v+h*x+S*w+M*P;_<0&&(v=-v,x=-x,w=-w,P=-P,_=-_);let g=1-f;if(_<.9995){const C=Math.acos(_),k=Math.sin(C);g=Math.sin(g*C)/k,f=Math.sin(f*C)/k,p=p*g+v*f,h=h*g+x*f,S=S*g+w*f,M=M*g+P*f}else{p=p*g+v*f,h=h*g+x*f,S=S*g+w*f,M=M*g+P*f;const C=1/Math.sqrt(p*p+h*h+S*S+M*M);p*=C,h*=C,S*=C,M*=C}}e[t]=p,e[t+1]=h,e[t+2]=S,e[t+3]=M}static multiplyQuaternionsFlat(e,t,r,o,l,u){const f=r[o],p=r[o+1],h=r[o+2],S=r[o+3],M=l[u],v=l[u+1],x=l[u+2],w=l[u+3];return e[t]=f*w+S*M+p*x-h*v,e[t+1]=p*w+S*v+h*M-f*x,e[t+2]=h*w+S*x+f*v-p*M,e[t+3]=S*w-f*M-p*v-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,f=Math.cos,p=Math.sin,h=f(r/2),S=f(o/2),M=f(l/2),v=p(r/2),x=p(o/2),w=p(l/2);switch(u){case"XYZ":this._x=v*S*M+h*x*w,this._y=h*x*M-v*S*w,this._z=h*S*w+v*x*M,this._w=h*S*M-v*x*w;break;case"YXZ":this._x=v*S*M+h*x*w,this._y=h*x*M-v*S*w,this._z=h*S*w-v*x*M,this._w=h*S*M+v*x*w;break;case"ZXY":this._x=v*S*M-h*x*w,this._y=h*x*M+v*S*w,this._z=h*S*w+v*x*M,this._w=h*S*M-v*x*w;break;case"ZYX":this._x=v*S*M-h*x*w,this._y=h*x*M+v*S*w,this._z=h*S*w-v*x*M,this._w=h*S*M+v*x*w;break;case"YZX":this._x=v*S*M+h*x*w,this._y=h*x*M+v*S*w,this._z=h*S*w-v*x*M,this._w=h*S*M-v*x*w;break;case"XZY":this._x=v*S*M-h*x*w,this._y=h*x*M-v*S*w,this._z=h*S*w+v*x*M,this._w=h*S*M+v*x*w;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],f=t[5],p=t[9],h=t[2],S=t[6],M=t[10],v=r+f+M;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(S-p)*x,this._y=(l-h)*x,this._z=(u-o)*x}else if(r>f&&r>M){const x=2*Math.sqrt(1+r-f-M);this._w=(S-p)/x,this._x=.25*x,this._y=(o+u)/x,this._z=(l+h)/x}else if(f>M){const x=2*Math.sqrt(1+f-r-M);this._w=(l-h)/x,this._x=(o+u)/x,this._y=.25*x,this._z=(p+S)/x}else{const x=2*Math.sqrt(1+M-r-f);this._w=(u-o)/x,this._x=(l+h)/x,this._y=(p+S)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,f=t._x,p=t._y,h=t._z,S=t._w;return this._x=r*S+u*f+o*h-l*p,this._y=o*S+u*p+l*f-r*h,this._z=l*S+u*h+r*p-o*f,this._w=u*S-r*f-o*p-l*h,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,l=-l,u=-u,f=-f);let p=1-t;if(f<.9995){const h=Math.acos(f),S=Math.sin(h);p=Math.sin(p*h)/S,t=Math.sin(t*h)/S,this._x=this._x*p+r*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+u*t,this._onChangeCallback()}else this._x=this._x*p+r*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ff=class Ff{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,f=e.z,p=e.w,h=2*(u*o-f*r),S=2*(f*t-l*o),M=2*(l*r-u*t);return this.x=t+p*h+u*M-f*S,this.y=r+p*S+f*h-l*M,this.z=o+p*M+l*S-u*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Nt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,f=t.y,p=t.z;return this.x=o*p-l*f,this.y=l*u-r*p,this.z=r*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return qu.copy(this).projectOnVector(e),this.sub(qu)}reflect(e){return this.sub(qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Nt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ff.prototype.isVector3=!0;let ae=Ff;const qu=new ae,xm=new $r,Of=class Of{constructor(e,t,r,o,l,u,f,p,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,p,h)}set(e,t,r,o,l,u,f,p,h){const S=this.elements;return S[0]=e,S[1]=o,S[2]=f,S[3]=t,S[4]=l,S[5]=p,S[6]=r,S[7]=u,S[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[3],p=r[6],h=r[1],S=r[4],M=r[7],v=r[2],x=r[5],w=r[8],P=o[0],_=o[3],g=o[6],C=o[1],k=o[4],L=o[7],F=o[2],U=o[5],y=o[8];return l[0]=u*P+f*C+p*F,l[3]=u*_+f*k+p*U,l[6]=u*g+f*L+p*y,l[1]=h*P+S*C+M*F,l[4]=h*_+S*k+M*U,l[7]=h*g+S*L+M*y,l[2]=v*P+x*C+w*F,l[5]=v*_+x*k+w*U,l[8]=v*g+x*L+w*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],p=e[6],h=e[7],S=e[8];return t*u*S-t*f*h-r*l*S+r*f*p+o*l*h-o*u*p}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],p=e[6],h=e[7],S=e[8],M=S*u-f*h,v=f*p-S*l,x=h*l-u*p,w=t*M+r*v+o*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const P=1/w;return e[0]=M*P,e[1]=(o*h-S*r)*P,e[2]=(f*r-o*u)*P,e[3]=v*P,e[4]=(S*t-o*p)*P,e[5]=(o*l-f*t)*P,e[6]=x*P,e[7]=(r*p-h*t)*P,e[8]=(u*t-r*l)*P,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,f){const p=Math.cos(l),h=Math.sin(l);return this.set(r*p,r*h,-r*(p*u+h*f)+u+e,-o*h,o*p,-o*(-h*u+p*f)+f+t,0,0,1),this}scale(e,t){return Xl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ku.makeScale(e,t)),this}rotate(e){return Xl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ku.makeRotation(-e)),this}translate(e,t){return Xl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ku.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Of.prototype.isMatrix3=!0;let yt=Of;const Ku=new yt,Sm=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ym=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fx(){const s={enabled:!0,workingColorSpace:Zl,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Xt&&(o.r=xr(o.r),o.g=xr(o.g),o.b=xr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Xt&&(o.r=ca(o.r),o.g=ca(o.g),o.b=ca(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===jr?Jl:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[Zl]:{primaries:e,whitePoint:r,transfer:Jl,toXYZ:Sm,fromXYZ:ym,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yi},outputColorSpaceConfig:{drawingBufferColorSpace:yi}},[yi]:{primaries:e,whitePoint:r,transfer:Xt,toXYZ:Sm,fromXYZ:ym,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yi}}}),s}const Ut=fx();function xr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ca(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Xs;class hx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Xs===void 0&&(Xs=Ql("canvas")),Xs.width=e.width,Xs.height=e.height;const o=Xs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Xs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ql("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=xr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(xr(t[r]/255)*255):t[r]=xr(t[r]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let px=0;class Af{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push($u(o[u].image)):l.push($u(o[u]))}else l=$u(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function $u(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}let mx=0;const Zu=new ae;class Hn extends Jr{constructor(e=Hn.DEFAULT_IMAGE,t=Hn.DEFAULT_MAPPING,r=_r,o=_r,l=Xn,u=Xr,f=Oi,p=ui,h=Hn.DEFAULT_ANISOTROPY,S=jr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=ho(),this.name="",this.source=new Af(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=p,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ig)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bd:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case Cd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bd:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case Cd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Ig;Hn.DEFAULT_ANISOTROPY=1;const kf=class kf{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const p=e.elements,h=p[0],S=p[4],M=p[8],v=p[1],x=p[5],w=p[9],P=p[2],_=p[6],g=p[10];if(Math.abs(S-v)<.01&&Math.abs(M-P)<.01&&Math.abs(w-_)<.01){if(Math.abs(S+v)<.1&&Math.abs(M+P)<.1&&Math.abs(w+_)<.1&&Math.abs(h+x+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const k=(h+1)/2,L=(x+1)/2,F=(g+1)/2,U=(S+v)/4,y=(M+P)/4,b=(w+_)/4;return k>L&&k>F?k<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(k),o=U/r,l=y/r):L>F?L<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(L),r=U/o,l=b/o):F<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(F),r=y/l,o=b/l),this.set(r,o,l,t),this}let C=Math.sqrt((_-w)*(_-w)+(M-P)*(M-P)+(v-S)*(v-S));return Math.abs(C)<.001&&(C=1),this.x=(_-w)/C,this.y=(M-P)/C,this.z=(v-S)/C,this.w=Math.acos((h+x+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Nt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kf.prototype.isVector4=!0;let sn=kf;class gx extends Jr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Hn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r,this.textures[o].isData3DTexture!==!0&&(this.textures[o].isArrayTexture=this.textures[o].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Af(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zi extends gx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class jg extends Hn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class _x extends Hn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const rc=class rc{constructor(e,t,r,o,l,u,f,p,h,S,M,v,x,w,P,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,p,h,S,M,v,x,w,P,_)}set(e,t,r,o,l,u,f,p,h,S,M,v,x,w,P,_){const g=this.elements;return g[0]=e,g[4]=t,g[8]=r,g[12]=o,g[1]=l,g[5]=u,g[9]=f,g[13]=p,g[2]=h,g[6]=S,g[10]=M,g[14]=v,g[3]=x,g[7]=w,g[11]=P,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rc().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Ys.setFromMatrixColumn(e,0).length(),l=1/Ys.setFromMatrixColumn(e,1).length(),u=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),f=Math.sin(r),p=Math.cos(o),h=Math.sin(o),S=Math.cos(l),M=Math.sin(l);if(e.order==="XYZ"){const v=u*S,x=u*M,w=f*S,P=f*M;t[0]=p*S,t[4]=-p*M,t[8]=h,t[1]=x+w*h,t[5]=v-P*h,t[9]=-f*p,t[2]=P-v*h,t[6]=w+x*h,t[10]=u*p}else if(e.order==="YXZ"){const v=p*S,x=p*M,w=h*S,P=h*M;t[0]=v+P*f,t[4]=w*f-x,t[8]=u*h,t[1]=u*M,t[5]=u*S,t[9]=-f,t[2]=x*f-w,t[6]=P+v*f,t[10]=u*p}else if(e.order==="ZXY"){const v=p*S,x=p*M,w=h*S,P=h*M;t[0]=v-P*f,t[4]=-u*M,t[8]=w+x*f,t[1]=x+w*f,t[5]=u*S,t[9]=P-v*f,t[2]=-u*h,t[6]=f,t[10]=u*p}else if(e.order==="ZYX"){const v=u*S,x=u*M,w=f*S,P=f*M;t[0]=p*S,t[4]=w*h-x,t[8]=v*h+P,t[1]=p*M,t[5]=P*h+v,t[9]=x*h-w,t[2]=-h,t[6]=f*p,t[10]=u*p}else if(e.order==="YZX"){const v=u*p,x=u*h,w=f*p,P=f*h;t[0]=p*S,t[4]=P-v*M,t[8]=w*M+x,t[1]=M,t[5]=u*S,t[9]=-f*S,t[2]=-h*S,t[6]=x*M+w,t[10]=v-P*M}else if(e.order==="XZY"){const v=u*p,x=u*h,w=f*p,P=f*h;t[0]=p*S,t[4]=-M,t[8]=h*S,t[1]=v*M+P,t[5]=u*S,t[9]=x*M-w,t[2]=w*M-x,t[6]=f*S,t[10]=P*M+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vx,e,xx)}lookAt(e,t,r){const o=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),zr.crossVectors(r,oi),zr.lengthSq()===0&&(Math.abs(r.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),zr.crossVectors(r,oi)),zr.normalize(),gl.crossVectors(oi,zr),o[0]=zr.x,o[4]=gl.x,o[8]=oi.x,o[1]=zr.y,o[5]=gl.y,o[9]=oi.y,o[2]=zr.z,o[6]=gl.z,o[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[4],p=r[8],h=r[12],S=r[1],M=r[5],v=r[9],x=r[13],w=r[2],P=r[6],_=r[10],g=r[14],C=r[3],k=r[7],L=r[11],F=r[15],U=o[0],y=o[4],b=o[8],$=o[12],H=o[1],j=o[5],ee=o[9],W=o[13],O=o[2],ie=o[6],q=o[10],K=o[14],J=o[3],Y=o[7],V=o[11],I=o[15];return l[0]=u*U+f*H+p*O+h*J,l[4]=u*y+f*j+p*ie+h*Y,l[8]=u*b+f*ee+p*q+h*V,l[12]=u*$+f*W+p*K+h*I,l[1]=S*U+M*H+v*O+x*J,l[5]=S*y+M*j+v*ie+x*Y,l[9]=S*b+M*ee+v*q+x*V,l[13]=S*$+M*W+v*K+x*I,l[2]=w*U+P*H+_*O+g*J,l[6]=w*y+P*j+_*ie+g*Y,l[10]=w*b+P*ee+_*q+g*V,l[14]=w*$+P*W+_*K+g*I,l[3]=C*U+k*H+L*O+F*J,l[7]=C*y+k*j+L*ie+F*Y,l[11]=C*b+k*ee+L*q+F*V,l[15]=C*$+k*W+L*K+F*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],f=e[5],p=e[9],h=e[13],S=e[2],M=e[6],v=e[10],x=e[14],w=e[3],P=e[7],_=e[11],g=e[15],C=p*x-h*v,k=f*x-h*M,L=f*v-p*M,F=u*x-h*S,U=u*v-p*S,y=u*M-f*S;return t*(P*C-_*k+g*L)-r*(w*C-_*F+g*U)+o*(w*k-P*F+g*y)-l*(w*L-P*U+_*y)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],f=e[9],p=e[2],h=e[6],S=e[10];return t*(u*S-f*h)-r*(l*S-f*p)+o*(l*h-u*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],p=e[6],h=e[7],S=e[8],M=e[9],v=e[10],x=e[11],w=e[12],P=e[13],_=e[14],g=e[15],C=t*f-r*u,k=t*p-o*u,L=t*h-l*u,F=r*p-o*f,U=r*h-l*f,y=o*h-l*p,b=S*P-M*w,$=S*_-v*w,H=S*g-x*w,j=M*_-v*P,ee=M*g-x*P,W=v*g-x*_,O=C*W-k*ee+L*j+F*H-U*$+y*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ie=1/O;return e[0]=(f*W-p*ee+h*j)*ie,e[1]=(o*ee-r*W-l*j)*ie,e[2]=(P*y-_*U+g*F)*ie,e[3]=(v*U-M*y-x*F)*ie,e[4]=(p*H-u*W-h*$)*ie,e[5]=(t*W-o*H+l*$)*ie,e[6]=(_*L-w*y-g*k)*ie,e[7]=(S*y-v*L+x*k)*ie,e[8]=(u*ee-f*H+h*b)*ie,e[9]=(r*H-t*ee-l*b)*ie,e[10]=(w*U-P*L+g*C)*ie,e[11]=(M*L-S*U-x*C)*ie,e[12]=(f*$-u*j-p*b)*ie,e[13]=(t*j-r*$+o*b)*ie,e[14]=(P*k-w*F-_*C)*ie,e[15]=(S*F-M*k+v*C)*ie,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,f=e.y,p=e.z,h=l*u,S=l*f;return this.set(h*u+r,h*f-o*p,h*p+o*f,0,h*f+o*p,S*f+r,S*p-o*u,0,h*p-o*f,S*p+o*u,l*p*p+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,f=t._z,p=t._w,h=l+l,S=u+u,M=f+f,v=l*h,x=l*S,w=l*M,P=u*S,_=u*M,g=f*M,C=p*h,k=p*S,L=p*M,F=r.x,U=r.y,y=r.z;return o[0]=(1-(P+g))*F,o[1]=(x+L)*F,o[2]=(w-k)*F,o[3]=0,o[4]=(x-L)*U,o[5]=(1-(v+g))*U,o[6]=(_+C)*U,o[7]=0,o[8]=(w+k)*y,o[9]=(_-C)*y,o[10]=(1-(v+P))*y,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=Ys.set(o[0],o[1],o[2]).length();const f=Ys.set(o[4],o[5],o[6]).length(),p=Ys.set(o[8],o[9],o[10]).length();l<0&&(u=-u),Ni.copy(this);const h=1/u,S=1/f,M=1/p;return Ni.elements[0]*=h,Ni.elements[1]*=h,Ni.elements[2]*=h,Ni.elements[4]*=S,Ni.elements[5]*=S,Ni.elements[6]*=S,Ni.elements[8]*=M,Ni.elements[9]*=M,Ni.elements[10]*=M,t.setFromRotationMatrix(Ni),r.x=u,r.y=f,r.z=p,this}makePerspective(e,t,r,o,l,u,f=ki,p=!1){const h=this.elements,S=2*l/(t-e),M=2*l/(r-o),v=(t+e)/(t-e),x=(r+o)/(r-o);let w,P;if(p)w=l/(u-l),P=u*l/(u-l);else if(f===ki)w=-(u+l)/(u-l),P=-2*u*l/(u-l);else if(f===uo)w=-u/(u-l),P=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return h[0]=S,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=M,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=w,h[14]=P,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,o,l,u,f=ki,p=!1){const h=this.elements,S=2/(t-e),M=2/(r-o),v=-(t+e)/(t-e),x=-(r+o)/(r-o);let w,P;if(p)w=1/(u-l),P=u/(u-l);else if(f===ki)w=-2/(u-l),P=-(u+l)/(u-l);else if(f===uo)w=-1/(u-l),P=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return h[0]=S,h[4]=0,h[8]=0,h[12]=v,h[1]=0,h[5]=M,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=w,h[14]=P,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};rc.prototype.isMatrix4=!0;let Kt=rc;const Ys=new ae,Ni=new Kt,vx=new ae(0,0,0),xx=new ae(1,1,1),zr=new ae,gl=new ae,oi=new ae,Mm=new Kt,Em=new $r;class Zr{constructor(e=0,t=0,r=0,o=Zr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],f=o[8],p=o[1],h=o[5],S=o[9],M=o[2],v=o[6],x=o[10];switch(t){case"XYZ":this._y=Math.asin(Nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-S,x),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(f,x),this._z=Math.atan2(p,h)):(this._y=Math.atan2(-M,l),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-M,x),this._z=Math.atan2(-u,h)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-Nt(M,-1,1)),Math.abs(M)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-u,h));break;case"YZX":this._z=Math.asin(Nt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-S,h),this._y=Math.atan2(-M,l)):(this._x=0,this._y=Math.atan2(f,x));break;case"XZY":this._z=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-S,x),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Mm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Em.setFromEuler(this),this.setFromQuaternion(Em,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zr.DEFAULT_ORDER="XYZ";class Xg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Sx=0;const wm=new ae,qs=new $r,dr=new Kt,_l=new ae,$a=new ae,yx=new ae,Mx=new $r,Tm=new ae(1,0,0),Am=new ae(0,1,0),Rm=new ae(0,0,1),bm={type:"added"},Ex={type:"removed"},Ks={type:"childadded",child:null},Ju={type:"childremoved",child:null};class mn extends Jr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const e=new ae,t=new Zr,r=new $r,o=new ae(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Kt},normalMatrix:{value:new yt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.multiply(qs),this}rotateOnWorldAxis(e,t){return qs.setFromAxisAngle(e,t),this.quaternion.premultiply(qs),this}rotateX(e){return this.rotateOnAxis(Tm,e)}rotateY(e){return this.rotateOnAxis(Am,e)}rotateZ(e){return this.rotateOnAxis(Rm,e)}translateOnAxis(e,t){return wm.copy(e).applyQuaternion(this.quaternion),this.position.add(wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tm,e)}translateY(e){return this.translateOnAxis(Am,e)}translateZ(e){return this.translateOnAxis(Rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(dr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?_l.copy(e):_l.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dr.lookAt($a,_l,this.up):dr.lookAt(_l,$a,this.up),this.quaternion.setFromRotationMatrix(dr),o&&(dr.extractRotation(o.matrixWorld),qs.setFromRotationMatrix(dr),this.quaternion.premultiply(qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bm),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ex),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),dr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),dr.multiply(e.parent.matrixWorld)),e.applyMatrix4(dr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bm),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,yx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,Mx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0,r)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let h=0,S=p.length;h<S;h++){const M=p[h];l(e.shapes,M)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,h=this.material.length;p<h;p++)f.push(l(e.materials,this.material[p]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];o.animations.push(l(e.animations,p))}}if(t){const f=u(e.geometries),p=u(e.materials),h=u(e.textures),S=u(e.images),M=u(e.shapes),v=u(e.skeletons),x=u(e.animations),w=u(e.nodes);f.length>0&&(r.geometries=f),p.length>0&&(r.materials=p),h.length>0&&(r.textures=h),S.length>0&&(r.images=S),M.length>0&&(r.shapes=M),v.length>0&&(r.skeletons=v),x.length>0&&(r.animations=x),w.length>0&&(r.nodes=w)}return r.object=o,r;function u(f){const p=[];for(const h in f){const S=f[h];delete S.metadata,p.push(S)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}mn.DEFAULT_UP=new ae(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class _s extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wx={type:"move"};class Qu{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ae,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ae),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ae,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ae,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const f=this._targetRay,p=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){u=!0;for(const P of e.hand.values()){const _=t.getJointPose(P,r),g=this._getHandJoint(h,P);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}const S=h.joints["index-finger-tip"],M=h.joints["thumb-tip"],v=S.position.distanceTo(M.position),x=.02,w=.005;h.inputState.pinching&&v>x+w?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=x-w&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(wx)))}return f!==null&&(f.visible=o!==null),p!==null&&(p.visible=l!==null),h!==null&&(h.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new _s;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const Yg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},vl={h:0,s:0,l:0};function ed(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Tt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=r,Ut.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Ut.workingColorSpace){if(e=ox(e,1),t=Nt(t,0,1),r=Nt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=ed(u,l,e+1/3),this.g=ed(u,l,e),this.b=ed(u,l,e-1/3)}return Ut.colorSpaceToWorking(this,o),this}setStyle(e,t=yi){function r(l){l!==void 0&&parseFloat(l)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yi){const r=Yg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yi){return Ut.workingToColorSpace(zn.copy(this),e),Math.round(Nt(zn.r*255,0,255))*65536+Math.round(Nt(zn.g*255,0,255))*256+Math.round(Nt(zn.b*255,0,255))}getHexString(e=yi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(zn.copy(this),t);const r=zn.r,o=zn.g,l=zn.b,u=Math.max(r,o,l),f=Math.min(r,o,l);let p,h;const S=(f+u)/2;if(f===u)p=0,h=0;else{const M=u-f;switch(h=S<=.5?M/(u+f):M/(2-u-f),u){case r:p=(o-l)/M+(o<l?6:0);break;case o:p=(l-r)/M+2;break;case l:p=(r-o)/M+4;break}p/=6}return e.h=p,e.s=h,e.l=S,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=yi){Ut.workingToColorSpace(zn.copy(this),e);const t=zn.r,r=zn.g,o=zn.b;return e!==yi?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Hr),this.setHSL(Hr.h+e,Hr.s+t,Hr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Hr),e.getHSL(vl);const r=Yu(Hr.h,vl.h,t),o=Yu(Hr.s,vl.s,t),l=Yu(Hr.l,vl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new Tt;Tt.NAMES=Yg;class Rf{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new Tt(e),this.near=t,this.far=r}clone(){return new Rf(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Tx extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zr,this.environmentIntensity=1,this.environmentRotation=new Zr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Li=new ae,fr=new ae,td=new ae,hr=new ae,$s=new ae,Zs=new ae,Cm=new ae,nd=new ae,id=new ae,rd=new ae,sd=new sn,ad=new sn,od=new sn;class Ui{constructor(e=new ae,t=new ae,r=new ae){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Li.subVectors(e,t),o.cross(Li);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Li.subVectors(o,t),fr.subVectors(r,t),td.subVectors(e,t);const u=Li.dot(Li),f=Li.dot(fr),p=Li.dot(td),h=fr.dot(fr),S=fr.dot(td),M=u*h-f*f;if(M===0)return l.set(0,0,0),null;const v=1/M,x=(h*p-f*S)*v,w=(u*S-f*p)*v;return l.set(1-x-w,w,x)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(e,t,r,o,l,u,f,p){return this.getBarycoord(e,t,r,o,hr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,hr.x),p.addScaledVector(u,hr.y),p.addScaledVector(f,hr.z),p)}static getInterpolatedAttribute(e,t,r,o,l,u){return sd.setScalar(0),ad.setScalar(0),od.setScalar(0),sd.fromBufferAttribute(e,t),ad.fromBufferAttribute(e,r),od.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(sd,l.x),u.addScaledVector(ad,l.y),u.addScaledVector(od,l.z),u}static isFrontFacing(e,t,r,o){return Li.subVectors(r,t),fr.subVectors(e,t),Li.cross(fr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),fr.subVectors(this.a,this.b),Li.cross(fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Ui.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,f;$s.subVectors(o,r),Zs.subVectors(l,r),nd.subVectors(e,r);const p=$s.dot(nd),h=Zs.dot(nd);if(p<=0&&h<=0)return t.copy(r);id.subVectors(e,o);const S=$s.dot(id),M=Zs.dot(id);if(S>=0&&M<=S)return t.copy(o);const v=p*M-S*h;if(v<=0&&p>=0&&S<=0&&p-S>0)return u=p/(p-S),t.copy(r).addScaledVector($s,u);rd.subVectors(e,l);const x=$s.dot(rd),w=Zs.dot(rd);if(w>=0&&x<=w)return t.copy(l);const P=x*h-p*w;if(P<=0&&h>=0&&w<=0)return f=h/(h-w),t.copy(r).addScaledVector(Zs,f);const _=S*w-x*M;if(_<=0&&M-S>=0&&x-w>=0)return Cm.subVectors(l,o),f=(M-S)/(M-S+(x-w)),t.copy(o).addScaledVector(Cm,f);const g=1/(_+P+v);return u=P*g,f=v*g,t.copy(r).addScaledVector($s,u).addScaledVector(Zs,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Ms{constructor(e=new ae(1/0,1/0,1/0),t=new ae(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,Di):Di.fromBufferAttribute(l,u),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),xl.copy(r.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Za),Sl.subVectors(this.max,Za),Js.subVectors(e.a,Za),Qs.subVectors(e.b,Za),ea.subVectors(e.c,Za),Gr.subVectors(Qs,Js),Vr.subVectors(ea,Qs),hs.subVectors(Js,ea);let t=[0,-Gr.z,Gr.y,0,-Vr.z,Vr.y,0,-hs.z,hs.y,Gr.z,0,-Gr.x,Vr.z,0,-Vr.x,hs.z,0,-hs.x,-Gr.y,Gr.x,0,-Vr.y,Vr.x,0,-hs.y,hs.x,0];return!ld(t,Js,Qs,ea,Sl)||(t=[1,0,0,0,1,0,0,0,1],!ld(t,Js,Qs,ea,Sl))?!1:(yl.crossVectors(Gr,Vr),t=[yl.x,yl.y,yl.z],ld(t,Js,Qs,ea,Sl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pr=[new ae,new ae,new ae,new ae,new ae,new ae,new ae,new ae],Di=new ae,xl=new Ms,Js=new ae,Qs=new ae,ea=new ae,Gr=new ae,Vr=new ae,hs=new ae,Za=new ae,Sl=new ae,yl=new ae,ps=new ae;function ld(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){ps.fromArray(s,l);const f=o.x*Math.abs(ps.x)+o.y*Math.abs(ps.y)+o.z*Math.abs(ps.z),p=e.dot(ps),h=t.dot(ps),S=r.dot(ps);if(Math.max(-Math.max(p,h,S),Math.min(p,h,S))>f)return!1}return!0}const pn=new ae,Ml=new xt;let Ax=0;class qr extends Jr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ax++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=nx,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?Tf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ux(e,this.array)}}class qg extends qr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class Kg extends qr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class cn extends qr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Rx=new Ms,Ja=new ae,cd=new ae;class pa{constructor(e=new ae,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Rx.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ja.subVectors(e,this.center);const t=Ja.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Ja,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ja.copy(e.center).add(cd)),this.expandByPoint(Ja.copy(e.center).sub(cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let bx=0;const Si=new Kt,ud=new mn,ta=new ae,li=new Ms,Qa=new Ms,Cn=new ae;class di extends Jr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ix(e)?Kg:qg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new yt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,r){return Si.makeTranslation(e,t,r),this.applyMatrix4(Si),this}scale(e,t,r){return Si.makeScale(e,t,r),this.applyMatrix4(Si),this}lookAt(e){return ud.lookAt(e),ud.updateMatrix(),this.applyMatrix4(ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new cn(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ae(-1/0,-1/0,-1/0),new ae(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];li.setFromBufferAttribute(l),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ae,1/0);return}if(e){const r=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];Qa.setFromBufferAttribute(f),this.morphTargetsRelative?(Cn.addVectors(li.min,Qa.min),li.expandByPoint(Cn),Cn.addVectors(li.max,Qa.max),li.expandByPoint(Cn)):(li.expandByPoint(Qa.min),li.expandByPoint(Qa.max))}li.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)Cn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Cn));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],p=this.morphTargetsRelative;for(let h=0,S=f.count;h<S;h++)Cn.fromBufferAttribute(f,h),p&&(ta.fromBufferAttribute(e,h),Cn.add(ta)),o=Math.max(o,r.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new qr(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const f=[],p=[],h=new Uint8Array(r.count);for(let $=0;$<r.count;$++)f[$]=new ae,p[$]=new ae;const S=new ae,M=new ae,v=new ae,x=new xt,w=new xt,P=new xt,_=new ae,g=new ae;function C($,H,j){h[$]=h[H]=h[j]=1,S.fromBufferAttribute(r,$),M.fromBufferAttribute(r,H),v.fromBufferAttribute(r,j),x.fromBufferAttribute(l,$),w.fromBufferAttribute(l,H),P.fromBufferAttribute(l,j),M.sub(S),v.sub(S),w.sub(x),P.sub(x);const ee=1/(w.x*P.y-P.x*w.y);isFinite(ee)&&(_.copy(M).multiplyScalar(P.y).addScaledVector(v,-w.y).multiplyScalar(ee),g.copy(v).multiplyScalar(w.x).addScaledVector(M,-P.x).multiplyScalar(ee),f[$].add(_),f[H].add(_),f[j].add(_),p[$].add(g),p[H].add(g),p[j].add(g))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let $=0,H=k.length;$<H;++$){const j=k[$],ee=j.start,W=j.count;for(let O=ee,ie=ee+W;O<ie;O+=3)C(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const L=new ae,F=new ae,U=new ae,y=new ae;function b($){U.fromBufferAttribute(o,$),y.copy(U);const H=f[$];L.copy(H),L.sub(U.multiplyScalar(U.dot(H))).normalize(),F.crossVectors(y,H);const ee=F.dot(p[$])<0?-1:1;u.setXYZW($,L.x,L.y,L.z,ee)}for(let $=0,H=r.count;$<H;++$)h[$]&&b($);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new qr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,x=r.count;v<x;v++)r.setXYZ(v,0,0,0);const o=new ae,l=new ae,u=new ae,f=new ae,p=new ae,h=new ae,S=new ae,M=new ae;if(e)for(let v=0,x=e.count;v<x;v+=3){const w=e.getX(v+0),P=e.getX(v+1),_=e.getX(v+2);o.fromBufferAttribute(t,w),l.fromBufferAttribute(t,P),u.fromBufferAttribute(t,_),S.subVectors(u,l),M.subVectors(o,l),S.cross(M),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,P),h.fromBufferAttribute(r,_),f.add(S),p.add(S),h.add(S),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(P,p.x,p.y,p.z),r.setXYZ(_,h.x,h.y,h.z)}else for(let v=0,x=t.count;v<x;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),u.fromBufferAttribute(t,v+2),S.subVectors(u,l),M.subVectors(o,l),S.cross(M),r.setXYZ(v+0,S.x,S.y,S.z),r.setXYZ(v+1,S.x,S.y,S.z),r.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(f,p){const h=f.array,S=f.itemSize,M=f.normalized,v=new h.constructor(p.length*S);let x=0,w=0;for(let P=0,_=p.length;P<_;P++){f.isInterleavedBufferAttribute?x=p[P]*f.data.stride+f.offset:x=p[P]*S;for(let g=0;g<S;g++)v[w++]=h[x++]}return new qr(v,S,M)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new di,r=this.index.array,o=this.attributes;for(const f in o){const p=o[f],h=e(p,r);t.setAttribute(f,h)}const l=this.morphAttributes;for(const f in l){const p=[],h=l[f];for(let S=0,M=h.length;S<M;S++){const v=h[S],x=e(v,r);p.push(x)}t.morphAttributes[f]=p}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,p=u.length;f<p;f++){const h=u[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const h in p)p[h]!==void 0&&(e[h]=p[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const p in r){const h=r[p];e.data.attributes[p]=h.toJSON(e.data)}const o={};let l=!1;for(const p in this.morphAttributes){const h=this.morphAttributes[p],S=[];for(let M=0,v=h.length;M<v;M++){const x=h[M];S.push(x.toJSON(e.data))}S.length>0&&(o[p]=S,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const h in o){const S=o[h];this.setAttribute(h,S.clone(t))}const l=e.morphAttributes;for(const h in l){const S=[],M=l[h];for(let v=0,x=M.length;v<x;v++)S.push(M[v].clone(t));this.morphAttributes[h]=S}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let h=0,S=u.length;h<S;h++){const M=u[h];this.addGroup(M.start,M.count,M.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const dd=new ae,Cx=new ae,Px=new yt;class gr{constructor(e=new ae(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=dd.subVectors(r,t).cross(Cx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(dd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Px.getNormalMatrix(e),o=this.coplanarPoint(dd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Nx=0;class ma extends Jr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=ho(),this.name="",this.type="Material",this.blending=ao,this.side=xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wg,this.blendDst=Tg,this.blendEquation=sa,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$v,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xu,this.stencilZFail=Xu,this.stencilZPass=Xu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const f in l){const p=l[f];delete p.metadata,u.push(p)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new gr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new xt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const mr=new ae,fd=new ae,El=new ae,wl=new ae;class bf{constructor(e=new ae,t=new ae(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mr.copy(this.origin).addScaledVector(this.direction,t),mr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){fd.copy(e).add(t).multiplyScalar(.5),El.copy(t).sub(e).normalize(),wl.copy(this.origin).sub(fd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(El),f=wl.dot(this.direction),p=-wl.dot(El),h=wl.lengthSq(),S=Math.abs(1-u*u);let M,v,x,w;if(S>0)if(M=u*p-f,v=u*f-p,w=l*S,M>=0)if(v>=-w)if(v<=w){const P=1/S;M*=P,v*=P,x=M*(M+u*v+2*f)+v*(u*M+v+2*p)+h}else v=l,M=Math.max(0,-(u*v+f)),x=-M*M+v*(v+2*p)+h;else v=-l,M=Math.max(0,-(u*v+f)),x=-M*M+v*(v+2*p)+h;else v<=-w?(M=Math.max(0,-(-u*l+f)),v=M>0?-l:Math.min(Math.max(-l,-p),l),x=-M*M+v*(v+2*p)+h):v<=w?(M=0,v=Math.min(Math.max(-l,-p),l),x=v*(v+2*p)+h):(M=Math.max(0,-(u*l+f)),v=M>0?l:Math.min(Math.max(-l,-p),l),x=-M*M+v*(v+2*p)+h);else v=u>0?-l:l,M=Math.max(0,-(u*v+f)),x=-M*M+v*(v+2*p)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,M),o&&o.copy(fd).addScaledVector(El,v),x}intersectSphere(e,t){if(e.radius<0)return null;mr.subVectors(e.center,this.origin);const r=mr.dot(this.direction),o=mr.dot(mr)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=r-u,p=r+u;return p<0?null:f<0?this.at(p,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,f,p;const h=1/this.direction.x,S=1/this.direction.y,M=1/this.direction.z,v=this.origin;return h>=0?(r=(e.min.x-v.x)*h,o=(e.max.x-v.x)*h):(r=(e.max.x-v.x)*h,o=(e.min.x-v.x)*h),S>=0?(l=(e.min.y-v.y)*S,u=(e.max.y-v.y)*S):(l=(e.max.y-v.y)*S,u=(e.min.y-v.y)*S),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),M>=0?(f=(e.min.z-v.z)*M,p=(e.max.z-v.z)*M):(f=(e.max.z-v.z)*M,p=(e.min.z-v.z)*M),r>p||f>o)||((f>r||r!==r)&&(r=f),(p<o||o!==o)&&(o=p),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,mr)!==null}intersectTriangle(e,t,r,o,l){const u=this.origin,f=this.direction,p=f.x,h=f.y,S=f.z,M=e.x-u.x,v=e.y-u.y,x=e.z-u.z,w=t.x-u.x,P=t.y-u.y,_=t.z-u.z,g=r.x-u.x,C=r.y-u.y,k=r.z-u.z,L=Math.abs(p),F=Math.abs(h),U=Math.abs(S);let y,b,$,H,j,ee,W,O,ie,q,K,J;if(L>=F&&L>=U?($=p,ee=M,ie=w,J=g,p>=0?(y=h,b=S,H=v,j=x,W=P,O=_,q=C,K=k):(y=S,b=h,H=x,j=v,W=_,O=P,q=k,K=C)):F>=U?($=h,ee=v,ie=P,J=C,h>=0?(y=S,b=p,H=x,j=M,W=_,O=w,q=k,K=g):(y=p,b=S,H=M,j=x,W=w,O=_,q=g,K=k)):($=S,ee=x,ie=_,J=k,S>=0?(y=p,b=h,H=M,j=v,W=w,O=P,q=g,K=C):(y=h,b=p,H=v,j=M,W=P,O=w,q=C,K=g)),$===0)return null;const Y=y/$,V=b/$,I=1/$,Q=H-Y*ee,we=j-V*ee,ne=W-Y*ie,ge=O-V*ie,Me=q-Y*J,De=K-V*J,Se=Me*ge-De*ne,te=Q*De-we*Me,Ae=ne*we-ge*Q;if(o){if(Se<0||te<0||Ae<0)return null}else if((Se<0||te<0||Ae<0)&&(Se>0||te>0||Ae>0))return null;const Ee=Se+te+Ae;if(Ee===0)return null;const Be=I*(Se*ee+te*ie+Ae*J);return(Ee>0?Be<0:Be>0)?null:this.at(Be/Ee,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $g extends ma{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zr,this.combine=Ag,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pm=new Kt,ms=new bf,Tl=new pa,Nm=new ae,Al=new ae,Rl=new ae,bl=new ae,hd=new ae,Cl=new ae,Lm=new ae,Pl=new ae;class It extends mn{constructor(e=new di,t=new $g){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(l&&f){Cl.set(0,0,0);for(let p=0,h=l.length;p<h;p++){const S=f[p],M=l[p];S!==0&&(hd.fromBufferAttribute(M,e),u?Cl.addScaledVector(hd,S):Cl.addScaledVector(hd.sub(t),S))}t.add(Cl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Tl.copy(r.boundingSphere),Tl.applyMatrix4(l),ms.copy(e.ray).recast(e.near),!(Tl.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Tl,Nm)===null||ms.origin.distanceToSquared(Nm)>(e.far-e.near)**2))&&(Pm.copy(l).invert(),ms.copy(e.ray).applyMatrix4(Pm),!(r.boundingBox!==null&&ms.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,f=l.index,p=l.attributes.position,h=l.attributes.uv,S=l.attributes.uv1,M=l.attributes.normal,v=l.groups,x=l.drawRange;if(f!==null)if(Array.isArray(u))for(let w=0,P=v.length;w<P;w++){const _=v[w],g=u[_.materialIndex],C=Math.max(_.start,x.start),k=Math.min(f.count,Math.min(_.start+_.count,x.start+x.count));for(let L=C,F=k;L<F;L+=3){const U=f.getX(L),y=f.getX(L+1),b=f.getX(L+2);o=Nl(this,g,e,r,h,S,M,U,y,b),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const w=Math.max(0,x.start),P=Math.min(f.count,x.start+x.count);for(let _=w,g=P;_<g;_+=3){const C=f.getX(_),k=f.getX(_+1),L=f.getX(_+2);o=Nl(this,u,e,r,h,S,M,C,k,L),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(u))for(let w=0,P=v.length;w<P;w++){const _=v[w],g=u[_.materialIndex],C=Math.max(_.start,x.start),k=Math.min(p.count,Math.min(_.start+_.count,x.start+x.count));for(let L=C,F=k;L<F;L+=3){const U=L,y=L+1,b=L+2;o=Nl(this,g,e,r,h,S,M,U,y,b),o&&(o.faceIndex=Math.floor(L/3),o.face.materialIndex=_.materialIndex,t.push(o))}}else{const w=Math.max(0,x.start),P=Math.min(p.count,x.start+x.count);for(let _=w,g=P;_<g;_+=3){const C=_,k=_+1,L=_+2;o=Nl(this,u,e,r,h,S,M,C,k,L),o&&(o.faceIndex=Math.floor(_/3),t.push(o))}}}}function Lx(s,e,t,r,o,l,u,f){let p;if(e.side===ti?p=r.intersectTriangle(u,l,o,!0,f):p=r.intersectTriangle(o,l,u,e.side===xs,f),p===null)return null;Pl.copy(f),Pl.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(Pl);return h<t.near||h>t.far?null:{distance:h,point:Pl.clone(),object:s}}function Nl(s,e,t,r,o,l,u,f,p,h){s.getVertexPosition(f,Al),s.getVertexPosition(p,Rl),s.getVertexPosition(h,bl);const S=Lx(s,e,t,r,Al,Rl,bl,Lm);if(S){const M=new ae;Ui.getBarycoord(Lm,Al,Rl,bl,M),o&&(S.uv=Ui.getInterpolatedAttribute(o,f,p,h,M,new xt)),l&&(S.uv1=Ui.getInterpolatedAttribute(l,f,p,h,M,new xt)),u&&(S.normal=Ui.getInterpolatedAttribute(u,f,p,h,M,new ae),S.normal.dot(r.direction)>0&&S.normal.multiplyScalar(-1));const v={a:f,b:p,c:h,normal:new ae,materialIndex:0};Ui.getNormal(Al,Rl,bl,v.normal),S.face=v,S.barycoord=M}return S}class Cf extends Hn{constructor(e=null,t=1,r=1,o,l,u,f,p,h=Pn,S=Pn,M,v){super(null,u,f,p,h,S,o,l,M,v),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dm extends qr{constructor(e,t,r,o=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const na=new Kt,Im=new Kt,Ll=[],Um=new Ms,Dx=new Kt,eo=new It,to=new pa;class pd extends It{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Dm(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<r;o++)this.setMatrixAt(o,Dx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,na),Um.copy(e.boundingBox).applyMatrix4(na),this.boundingBox.union(Um)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,na),to.copy(e.boundingSphere).applyMatrix4(na),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,o=this.morphTexture.source.data.data,l=r.length+1,u=e*l+1;for(let f=0;f<r.length;f++)r[f]=o[u+f]}raycast(e,t){const r=this.matrixWorld,o=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(r),e.ray.intersectsSphere(to)!==!1))for(let l=0;l<o;l++){this.getMatrixAt(l,na),Im.multiplyMatrices(r,na),eo.matrixWorld=Im,eo.raycast(e,Ll);for(let u=0,f=Ll.length;u<f;u++){const p=Ll[u];p.instanceId=l,p.object=this,t.push(p)}Ll.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Dm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const r=t.morphTargetInfluences,o=r.length+1;this.morphTexture===null&&(this.morphTexture=new Cf(new Float32Array(o*this.count),o,this.count,yf,Fi));const l=this.morphTexture.source.data.data;let u=0;for(let h=0;h<r.length;h++)u+=r[h];const f=this.geometry.morphTargetsRelative?1:1-u,p=o*e;return l[p]=f,l.set(r,p+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const gs=new pa,Ix=new xt(.5,.5),Dl=new ae;class fo{constructor(e=new gr,t=new gr,r=new gr,o=new gr,l=new gr,u=new gr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=ki,r=!1){const o=this.planes,l=e.elements,u=l[0],f=l[1],p=l[2],h=l[3],S=l[4],M=l[5],v=l[6],x=l[7],w=l[8],P=l[9],_=l[10],g=l[11],C=l[12],k=l[13],L=l[14],F=l[15];if(o[0].setComponents(h-u,x-S,g-w,F-C).normalize(),o[1].setComponents(h+u,x+S,g+w,F+C).normalize(),o[2].setComponents(h+f,x+M,g+P,F+k).normalize(),o[3].setComponents(h-f,x-M,g-P,F-k).normalize(),r)o[4].setComponents(p,v,_,L).normalize(),o[5].setComponents(h-p,x-v,g-_,F-L).normalize();else if(o[4].setComponents(h-p,x-v,g-_,F-L).normalize(),t===ki)o[5].setComponents(h+p,x+v,g+_,F+L).normalize();else if(t===uo)o[5].setComponents(p,v,_,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);const t=Ix.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Dl.x=o.normal.x>0?e.max.x:e.min.x,Dl.y=o.normal.y>0?e.max.y:e.min.y,Dl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Fm=new Kt;class Pf{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];Fm.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new fo),r[o].setFromProjectionMatrix(Fm,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new fo),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Pf().copy(this)}}class Zg extends ma{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ec=new ae,tc=new ae,Om=new Kt,no=new bf,Il=new pa,md=new ae,km=new ae;class Ux extends mn{constructor(e=new di,t=new Zg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)ec.fromBufferAttribute(t,o-1),tc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new cn(r,1))}else vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Il.copy(r.boundingSphere),Il.applyMatrix4(o),Il.radius+=l,e.ray.intersectsSphere(Il)===!1)return;Om.copy(o).invert(),no.copy(e.ray).applyMatrix4(Om);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),p=f*f,h=this.isLineSegments?2:1,S=r.index,v=r.attributes.position;if(S!==null){const x=Math.max(0,u.start),w=Math.min(S.count,u.start+u.count);for(let P=x,_=w-1;P<_;P+=h){const g=S.getX(P),C=S.getX(P+1),k=Ul(this,e,no,p,g,C,P);k&&t.push(k)}if(this.isLineLoop){const P=S.getX(w-1),_=S.getX(x),g=Ul(this,e,no,p,P,_,w-1);g&&t.push(g)}}else{const x=Math.max(0,u.start),w=Math.min(v.count,u.start+u.count);for(let P=x,_=w-1;P<_;P+=h){const g=Ul(this,e,no,p,P,P+1,P);g&&t.push(g)}if(this.isLineLoop){const P=Ul(this,e,no,p,w-1,x,w-1);P&&t.push(P)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Ul(s,e,t,r,o,l,u){const f=s.geometry.attributes.position;if(ec.fromBufferAttribute(f,o),tc.fromBufferAttribute(f,l),t.distanceSqToSegment(ec,tc,md,km)>r)return;md.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(md);if(!(h<e.near||h>e.far))return{distance:h,point:km.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}class Jg extends Hn{constructor(e=[],t=ua,r,o,l,u,f,p,h,S){super(e,t,r,o,l,u,f,p,h,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fx extends Hn{constructor(e,t,r,o,l,u,f,p,h){super(e,t,r,o,l,u,f,p,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fa extends Hn{constructor(e,t,r=Ji,o,l,u,f=Pn,p=Pn,h,S=Kr,M=1){if(S!==Kr&&S!==Yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:t,depth:M};super(v,o,l,u,f,p,S,r,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Af(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Qg extends fa{constructor(e,t=Ji,r=ua,o,l,u=Pn,f=Pn,p,h=Kr){const S={width:e,height:e,depth:1},M=[S,S,S,S,S,S];super(e,e,t,r,o,l,u,f,p,h),this.image=M,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class e0 extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ci extends di{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const p=[],h=[],S=[],M=[];let v=0,x=0;w("z","y","x",-1,-1,r,t,e,u,l,0),w("z","y","x",1,-1,r,t,-e,u,l,1),w("x","z","y",1,1,e,r,t,o,u,2),w("x","z","y",1,-1,e,r,-t,o,u,3),w("x","y","z",1,-1,e,t,r,o,l,4),w("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(p),this.setAttribute("position",new cn(h,3)),this.setAttribute("normal",new cn(S,3)),this.setAttribute("uv",new cn(M,2));function w(P,_,g,C,k,L,F,U,y,b,$){const H=L/y,j=F/b,ee=L/2,W=F/2,O=U/2,ie=y+1,q=b+1;let K=0,J=0;const Y=new ae;for(let V=0;V<q;V++){const I=V*j-W;for(let Q=0;Q<ie;Q++){const we=Q*H-ee;Y[P]=we*C,Y[_]=I*k,Y[g]=O,h.push(Y.x,Y.y,Y.z),Y[P]=0,Y[_]=0,Y[g]=U>0?1:-1,S.push(Y.x,Y.y,Y.z),M.push(Q/y),M.push(1-V/b),K+=1}}for(let V=0;V<b;V++)for(let I=0;I<y;I++){const Q=v+I+ie*V,we=v+I+ie*(V+1),ne=v+(I+1)+ie*(V+1),ge=v+(I+1)+ie*V;p.push(Q,we,ge),p.push(we,ne,ge),J+=6}f.addGroup(x,J,$),x+=J,v+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Wn extends di{constructor(e=1,t=1,r=1,o=32,l=1,u=!1,f=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:u,thetaStart:f,thetaLength:p};const h=this;o=Math.floor(o),l=Math.floor(l);const S=[],M=[],v=[],x=[];let w=0;const P=[],_=r/2;let g=0;C(),u===!1&&(e>0&&k(!0),t>0&&k(!1)),this.setIndex(S),this.setAttribute("position",new cn(M,3)),this.setAttribute("normal",new cn(v,3)),this.setAttribute("uv",new cn(x,2));function C(){const L=new ae,F=new ae;let U=0;const y=(t-e)/r;for(let b=0;b<=l;b++){const $=[],H=b/l,j=H*(t-e)+e;for(let ee=0;ee<=o;ee++){const W=ee/o,O=W*p+f,ie=Math.sin(O),q=Math.cos(O);F.x=j*ie,F.y=-H*r+_,F.z=j*q,M.push(F.x,F.y,F.z),L.set(ie,y,q).normalize(),v.push(L.x,L.y,L.z),x.push(W,1-H),$.push(w++)}P.push($)}for(let b=0;b<o;b++)for(let $=0;$<l;$++){const H=P[$][b],j=P[$+1][b],ee=P[$+1][b+1],W=P[$][b+1];(e>0||$!==0)&&(S.push(H,j,W),U+=3),(t>0||$!==l-1)&&(S.push(j,ee,W),U+=3)}h.addGroup(g,U,0),g+=U}function k(L){const F=w,U=new xt,y=new ae;let b=0;const $=L===!0?e:t,H=L===!0?1:-1;for(let ee=1;ee<=o;ee++)M.push(0,_*H,0),v.push(0,H,0),x.push(.5,.5),w++;const j=w;for(let ee=0;ee<=o;ee++){const O=ee/o*p+f,ie=Math.cos(O),q=Math.sin(O);y.x=$*q,y.y=_*H,y.z=$*ie,M.push(y.x,y.y,y.z),v.push(0,H,0),U.x=ie*.5+.5,U.y=q*.5*H+.5,x.push(U.x,U.y),w++}for(let ee=0;ee<o;ee++){const W=F+ee,O=j+ee;L===!0?S.push(O,O+1,W):S.push(O+1,O,W),b+=3}h.addGroup(g,b,L===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vs extends di{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,f=Math.floor(r),p=Math.floor(o),h=f+1,S=p+1,M=e/f,v=t/p,x=[],w=[],P=[],_=[];for(let g=0;g<S;g++){const C=g*v-u;for(let k=0;k<h;k++){const L=k*M-l;w.push(L,-C,0),P.push(0,0,1),_.push(k/f),_.push(1-g/p)}}for(let g=0;g<p;g++)for(let C=0;C<f;C++){const k=C+h*g,L=C+h*(g+1),F=C+1+h*(g+1),U=C+1+h*g;x.push(k,L,U),x.push(L,F,U)}this.setIndex(x),this.setAttribute("position",new cn(w,3)),this.setAttribute("normal",new cn(P,3)),this.setAttribute("uv",new cn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nf extends di{constructor(e=.5,t=1,r=32,o=1,l=0,u=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:u},r=Math.max(3,r),o=Math.max(1,o);const f=[],p=[],h=[],S=[];let M=e;const v=(t-e)/o,x=new ae,w=new xt;for(let P=0;P<=o;P++){for(let _=0;_<=r;_++){const g=l+_/r*u;x.x=M*Math.cos(g),x.y=M*Math.sin(g),p.push(x.x,x.y,x.z),h.push(0,0,1),w.x=(x.x/t+1)/2,w.y=(x.y/t+1)/2,S.push(w.x,w.y)}M+=v}for(let P=0;P<o;P++){const _=P*(r+1);for(let g=0;g<r;g++){const C=g+_,k=C,L=C+r+1,F=C+r+2,U=C+1;f.push(k,L,U),f.push(L,F,U)}}this.setIndex(f),this.setAttribute("position",new cn(p,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nf(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Lf extends di{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,u=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:u,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const p=Math.min(u+f,Math.PI);let h=0;const S=[],M=new ae,v=new ae,x=[],w=[],P=[],_=[];for(let g=0;g<=r;g++){const C=[],k=g/r,L=u+k*f,F=e*Math.cos(L),U=Math.sqrt(e*e-F*F);let y=0;g===0&&u===0?y=.5/t:g===r&&p===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){const $=b/t,H=o+$*l;M.x=-U*Math.cos(H),M.y=F,M.z=U*Math.sin(H),w.push(M.x,M.y,M.z),v.copy(M).normalize(),P.push(v.x,v.y,v.z),_.push($+y,1-k),C.push(h++)}S.push(C)}for(let g=0;g<r;g++)for(let C=0;C<t;C++){const k=S[g][C+1],L=S[g][C],F=S[g+1][C],U=S[g+1][C+1];(g!==0||u>0)&&x.push(k,L,U),(g!==r-1||p<Math.PI)&&x.push(L,F,U)}this.setIndex(x),this.setAttribute("position",new cn(w,3)),this.setAttribute("normal",new cn(P,3)),this.setAttribute("uv",new cn(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class nc extends di{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2,u=0,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l,thetaStart:u,thetaLength:f},r=Math.floor(r),o=Math.floor(o);const p=[],h=[],S=[],M=[],v=new ae,x=new ae,w=new ae;for(let P=0;P<=r;P++){const _=u+P/r*f;for(let g=0;g<=o;g++){const C=g/o*l;x.x=(e+t*Math.cos(_))*Math.cos(C),x.y=(e+t*Math.cos(_))*Math.sin(C),x.z=t*Math.sin(_),h.push(x.x,x.y,x.z),v.x=e*Math.cos(C),v.y=e*Math.sin(C),w.subVectors(x,v).normalize(),S.push(w.x,w.y,w.z),M.push(g/o),M.push(P/r)}}for(let P=1;P<=r;P++)for(let _=1;_<=o;_++){const g=(o+1)*P+_-1,C=(o+1)*(P-1)+_-1,k=(o+1)*(P-1)+_,L=(o+1)*P+_;p.push(g,C,L),p.push(C,k,L)}this.setIndex(p),this.setAttribute("position",new cn(h,3)),this.setAttribute("normal",new cn(S,3)),this.setAttribute("uv",new cn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ha(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Bm(o))o.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Bm(o[0])){const l=[];for(let u=0,f=o.length;u<f;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function jn(s){const e={};for(let t=0;t<s.length;t++){const r=ha(s[t]);for(const o in r)e[o]=r[o]}return e}function Bm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Ox(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function t0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const kx={clone:ha,merge:jn};var Bx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ys extends ma{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bx,this.fragmentShader=zx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=Ox(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new Tt().setHex(o.value);break;case"v2":this.uniforms[r].value=new xt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new ae().fromArray(o.value);break;case"v4":this.uniforms[r].value=new sn().fromArray(o.value);break;case"m3":this.uniforms[r].value=new yt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Kt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Hx extends ys{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Yi extends ma{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=of,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gx extends ma{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Vx extends ma{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class n0 extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Wx extends n0{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const gd=new Kt,zm=new ae,Hm=new ae;class jx{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;zm.setFromMatrixPosition(e.matrixWorld),t.position.copy(zm),Hm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){gd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(gd,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,u=o?o.z/l.x:1,f=o?o.w/l.y:1,p=o?o.x/l.x:0,h=o?o.y/l.y:0;e.coordinateSystem===uo||e.reversedDepth?t.set(.5*u,0,0,.5*u+p,0,.5*f,0,.5*f+h,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+p,0,.5*f,0,.5*f+h,0,0,.5,.5,0,0,0,1),t.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fl=new ae,Ol=new $r,qi=new ae;class i0 extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fl,Ol,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){super.updateWorldMatrix(e,t,r),this.matrixWorld.decompose(Fl,Ol,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Wr=new ae,Gm=new xt,Vm=new xt;class Ii extends i0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lf*2*Math.atan(Math.tan(Yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z),Wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Wr.x,Wr.y).multiplyScalar(-e/Wr.z)}getViewSize(e,t){return this.getViewBounds(e,Gm,Vm),t.subVectors(Vm,Gm)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Yl*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,h=u.fullHeight;l+=u.offsetX*o/p,t-=u.offsetY*r/h,o*=u.width/p,r*=u.height/h}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class r0 extends i0{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,f=o+t,p=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,u=l+h*this.view.width,f-=S*this.view.offsetY,p=f-S*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Xx extends jx{constructor(){super(new r0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wm extends n0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Xx}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ia=-90,ra=1;class cf extends mn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Ii(ia,ra,e,t);o.layers=this.layers,this.add(o);const l=new Ii(ia,ra,e,t);l.layers=this.layers,this.add(l);const u=new Ii(ia,ra,e,t);u.layers=this.layers,this.add(u);const f=new Ii(ia,ra,e,t);f.layers=this.layers,this.add(f);const p=new Ii(ia,ra,e,t);p.layers=this.layers,this.add(p);const h=new Ii(ia,ra,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,f,p]=t;for(const h of t)this.remove(h);if(e===ki)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===uo)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,p,h,S]=this.children,M=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const P=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(r,4,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),r.texture.mipmapsAutoUpdate=P,e.setRenderTarget(r,5,o),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,S),e.setRenderTarget(M,v,x),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class Yx extends Ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class jm{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Nt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class qx extends Jr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Xm(s,e,t,r){const o=Kx(r);switch(t){case Bg:return s*e;case yf:return s*e/o.components*o.byteLength;case Mf:return s*e/o.components*o.byteLength;case Ss:return s*e*2/o.components*o.byteLength;case Ef:return s*e*2/o.components*o.byteLength;case zg:return s*e*3/o.components*o.byteLength;case Oi:return s*e*4/o.components*o.byteLength;case wf:return s*e*4/o.components*o.byteLength;case Gl:case Vl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wl:case jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Nd:case Dd:return Math.max(s,16)*Math.max(e,8)/4;case Pd:case Ld:return Math.max(s,8)*Math.max(e,8)/2;case Id:case Ud:case Od:case kd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fd:case Kl:case Bd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case jd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case qd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Kd:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $d:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ef:case tf:case nf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case rf:case sf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $l:case af:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Kx(s){switch(s){case ui:case Ug:return{byteLength:1,components:1};case co:case Fg:case Qi:return{byteLength:2,components:1};case xf:case Sf:return{byteLength:2,components:4};case Ji:case vf:case Fi:return{byteLength:4,components:1};case Og:case kg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_f}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_f);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function s0(){let s=null,e=!1,t=null,r=null;function o(l,u){r=s.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function $x(s){const e=new WeakMap;function t(f,p){const h=f.array,S=f.usage,M=h.byteLength,v=s.createBuffer();s.bindBuffer(p,v),s.bufferData(p,h,S),f.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=s.HALF_FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:M}}function r(f,p,h){const S=p.array,M=p.updateRanges;if(s.bindBuffer(h,f),M.length===0)s.bufferSubData(h,0,S);else{M.sort((x,w)=>x.start-w.start);let v=0;for(let x=1;x<M.length;x++){const w=M[v],P=M[x];P.start<=w.start+w.count+1?w.count=Math.max(w.count,P.start+P.count-w.start):(++v,M[v]=P)}M.length=v+1;for(let x=0,w=M.length;x<w;x++){const P=M[x];s.bufferSubData(h,P.start*S.BYTES_PER_ELEMENT,S,P.start,P.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(s.deleteBuffer(p.buffer),e.delete(f))}function u(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const S=e.get(f);(!S||S.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const h=e.get(f);if(h===void 0)e.set(f,t(f,p));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,f,p),h.version=f.version}}return{get:o,remove:l,update:u}}var Zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jx=`#ifdef USE_ALPHAHASH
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
#endif`,Qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iS=`#ifdef USE_AOMAP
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
#endif`,rS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sS=`#ifdef USE_BATCHING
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
#endif`,aS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uS=`#ifdef USE_IRIDESCENCE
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
#endif`,dS=`#ifdef USE_BUMPMAP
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
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,SS=`#define PI 3.141592653589793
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
} // validated`,yS=`vec3 transformedNormal = objectNormal;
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
#endif`,MS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ES=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,TS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AS="gl_FragColor = linearToOutputTexel( gl_FragColor );",RS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,PS=`#ifdef USE_ENVMAP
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
#endif`,NS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LS=`#ifdef USE_ENVMAP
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
#endif`,DS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,US=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,OS=`#ifdef USE_GRADIENTMAP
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
}`,kS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,BS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,HS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,GS=`#ifdef USE_ENVMAP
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
#endif`,VS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,WS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YS=`PhysicalMaterial material;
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
#endif`,qS=`uniform sampler2D dfgLUT;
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
}`,KS=`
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
#endif`,$S=`#if defined( RE_IndirectDiffuse )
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
#endif`,ZS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,QS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ay=`#if defined( USE_POINTS_UV )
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
#endif`,oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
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
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`#ifdef USE_MORPHTARGETS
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
#endif`,hy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,my=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xy=`#ifdef USE_NORMALMAP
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
#endif`,Sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,My=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,by=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uy=`float getShadowMask() {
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
}`,Fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,ky=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,By=`#ifdef USE_SKINNING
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
#endif`,zy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wy=`#ifdef USE_TRANSMISSION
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
#endif`,jy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zy=`uniform sampler2D t2D;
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
}`,Jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`uniform float backgroundBlurriness;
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
}`,eM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nM=`#include <common>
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
}`,iM=`#if DEPTH_PACKING == 3200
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
}`,rM=`#define DISTANCE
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
}`,sM=`#define DISTANCE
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
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lM=`uniform float scale;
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
}`,cM=`uniform vec3 diffuse;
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
}`,uM=`#include <common>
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
}`,dM=`uniform vec3 diffuse;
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
}`,fM=`#define LAMBERT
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
}`,hM=`#define LAMBERT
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
}`,pM=`#define MATCAP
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
}`,mM=`#define MATCAP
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
}`,gM=`#define NORMAL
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
}`,_M=`#define NORMAL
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
}`,vM=`#define PHONG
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
}`,xM=`#define PHONG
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
}`,SM=`#define STANDARD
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
}`,yM=`#define STANDARD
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
}`,MM=`#define TOON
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
}`,EM=`#define TOON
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
}`,wM=`uniform float size;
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
}`,TM=`uniform vec3 diffuse;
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
}`,AM=`#include <common>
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
}`,RM=`uniform vec3 color;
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
}`,bM=`uniform float rotation;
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
}`,CM=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Zx,alphahash_pars_fragment:Jx,alphamap_fragment:Qx,alphamap_pars_fragment:eS,alphatest_fragment:tS,alphatest_pars_fragment:nS,aomap_fragment:iS,aomap_pars_fragment:rS,batching_pars_vertex:sS,batching_vertex:aS,begin_vertex:oS,beginnormal_vertex:lS,bsdfs:cS,iridescence_fragment:uS,bumpmap_pars_fragment:dS,clipping_planes_fragment:fS,clipping_planes_pars_fragment:hS,clipping_planes_pars_vertex:pS,clipping_planes_vertex:mS,color_fragment:gS,color_pars_fragment:_S,color_pars_vertex:vS,color_vertex:xS,common:SS,defaultnormal_vertex:yS,displacementmap_pars_vertex:MS,displacementmap_vertex:ES,emissivemap_fragment:wS,emissivemap_pars_fragment:TS,colorspace_fragment:AS,colorspace_pars_fragment:RS,envmap_fragment:bS,envmap_common_pars_fragment:CS,envmap_pars_fragment:PS,envmap_pars_vertex:NS,envmap_physical_pars_fragment:GS,envmap_vertex:LS,fog_vertex:DS,fog_pars_vertex:IS,fog_fragment:US,fog_pars_fragment:FS,gradientmap_pars_fragment:OS,lightmap_pars_fragment:kS,lights_lambert_fragment:BS,lights_lambert_pars_fragment:zS,lights_pars_begin:HS,lights_toon_fragment:VS,lights_toon_pars_fragment:WS,lights_phong_fragment:jS,lights_phong_pars_fragment:XS,lights_physical_fragment:YS,lights_physical_pars_fragment:qS,lights_fragment_begin:KS,lights_fragment_maps:$S,lights_fragment_end:ZS,lightprobes_pars_fragment:JS,logdepthbuf_fragment:QS,logdepthbuf_pars_fragment:ey,logdepthbuf_pars_vertex:ty,logdepthbuf_vertex:ny,map_fragment:iy,map_pars_fragment:ry,map_particle_fragment:sy,map_particle_pars_fragment:ay,metalnessmap_fragment:oy,metalnessmap_pars_fragment:ly,morphinstance_vertex:cy,morphcolor_vertex:uy,morphnormal_vertex:dy,morphtarget_pars_vertex:fy,morphtarget_vertex:hy,normal_fragment_begin:py,normal_fragment_maps:my,normal_pars_fragment:gy,normal_pars_vertex:_y,normal_vertex:vy,normalmap_pars_fragment:xy,clearcoat_normal_fragment_begin:Sy,clearcoat_normal_fragment_maps:yy,clearcoat_pars_fragment:My,iridescence_pars_fragment:Ey,opaque_fragment:wy,packing:Ty,premultiplied_alpha_fragment:Ay,project_vertex:Ry,dithering_fragment:by,dithering_pars_fragment:Cy,roughnessmap_fragment:Py,roughnessmap_pars_fragment:Ny,shadowmap_pars_fragment:Ly,shadowmap_pars_vertex:Dy,shadowmap_vertex:Iy,shadowmask_pars_fragment:Uy,skinbase_vertex:Fy,skinning_pars_vertex:Oy,skinning_vertex:ky,skinnormal_vertex:By,specularmap_fragment:zy,specularmap_pars_fragment:Hy,tonemapping_fragment:Gy,tonemapping_pars_fragment:Vy,transmission_fragment:Wy,transmission_pars_fragment:jy,uv_pars_fragment:Xy,uv_pars_vertex:Yy,uv_vertex:qy,worldpos_vertex:Ky,background_vert:$y,background_frag:Zy,backgroundCube_vert:Jy,backgroundCube_frag:Qy,cube_vert:eM,cube_frag:tM,depth_vert:nM,depth_frag:iM,distance_vert:rM,distance_frag:sM,equirect_vert:aM,equirect_frag:oM,linedashed_vert:lM,linedashed_frag:cM,meshbasic_vert:uM,meshbasic_frag:dM,meshlambert_vert:fM,meshlambert_frag:hM,meshmatcap_vert:pM,meshmatcap_frag:mM,meshnormal_vert:gM,meshnormal_frag:_M,meshphong_vert:vM,meshphong_frag:xM,meshphysical_vert:SM,meshphysical_frag:yM,meshtoon_vert:MM,meshtoon_frag:EM,points_vert:wM,points_frag:TM,shadow_vert:AM,shadow_frag:RM,sprite_vert:bM,sprite_frag:CM},Ye={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},$i={basic:{uniforms:jn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:jn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:jn([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:jn([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:jn([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new Tt(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:jn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:jn([Ye.points,Ye.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:jn([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:jn([Ye.common,Ye.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:jn([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:jn([Ye.sprite,Ye.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distance:{uniforms:jn([Ye.common,Ye.displacementmap,{referencePosition:{value:new ae},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distance_vert,fragmentShader:wt.distance_frag},shadow:{uniforms:jn([Ye.lights,Ye.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};$i.physical={uniforms:jn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};const kl={r:0,b:0,g:0},PM=new Kt,a0=new yt;a0.set(-1,0,0,0,1,0,0,0,1);function NM(s,e,t,r,o,l){const u=new Tt(0);let f=o===!0?0:1,p,h,S=null,M=0,v=null;function x(C){let k=C.isScene===!0?C.background:null;if(k&&k.isTexture){const L=C.backgroundBlurriness>0;k=e.get(k,L)}return k}function w(C){let k=!1;const L=x(C);L===null?_(u,f):L&&L.isColor&&(_(L,1),k=!0);const F=s.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,l):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||k)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function P(C,k){const L=x(k);L&&L.isCubeTexture?(h===void 0&&(h=new It(new ci(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:ha($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(F,U,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=L,h.material.uniforms.backgroundBlurriness.value=k.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(PM.makeRotationFromEuler(k.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(a0),h.material.toneMapped=Ut.getTransfer(L.colorSpace)!==Xt,(S!==L||M!==L.version||v!==s.toneMapping)&&(h.material.needsUpdate=!0,S=L,M=L.version,v=s.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(p===void 0&&(p=new It(new vs(2,2),new ys({name:"BackgroundMaterial",uniforms:ha($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:xs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(p)),p.material.uniforms.t2D.value=L,p.material.uniforms.backgroundIntensity.value=k.backgroundIntensity,p.material.toneMapped=Ut.getTransfer(L.colorSpace)!==Xt,L.matrixAutoUpdate===!0&&L.updateMatrix(),p.material.uniforms.uvTransform.value.copy(L.matrix),(S!==L||M!==L.version||v!==s.toneMapping)&&(p.material.needsUpdate=!0,S=L,M=L.version,v=s.toneMapping),p.layers.enableAll(),C.unshift(p,p.geometry,p.material,0,0,null))}function _(C,k){C.getRGB(kl,t0(s)),t.buffers.color.setClear(kl.r,kl.g,kl.b,k,l)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return u},setClearColor:function(C,k=1){u.set(C),f=k,_(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(C){f=C,_(u,f)},render:w,addToRenderList:P,dispose:g}}function LM(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,u=!1;function f(j,ee,W,O,ie){let q=!1;const K=M(j,O,W,ee);l!==K&&(l=K,h(l.object)),q=x(j,O,W,ie),q&&w(j,O,W,ie),ie!==null&&e.update(ie,s.ELEMENT_ARRAY_BUFFER),(q||u)&&(u=!1,L(j,ee,W,O),ie!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function p(){return s.createVertexArray()}function h(j){return s.bindVertexArray(j)}function S(j){return s.deleteVertexArray(j)}function M(j,ee,W,O){const ie=O.wireframe===!0;let q=r[ee.id];q===void 0&&(q={},r[ee.id]=q);const K=j.isInstancedMesh===!0?j.id:0;let J=q[K];J===void 0&&(J={},q[K]=J);let Y=J[W.id];Y===void 0&&(Y={},J[W.id]=Y);let V=Y[ie];return V===void 0&&(V=v(p()),Y[ie]=V),V}function v(j){const ee=[],W=[],O=[];for(let ie=0;ie<t;ie++)ee[ie]=0,W[ie]=0,O[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ee,enabledAttributes:W,attributeDivisors:O,object:j,attributes:{},index:null}}function x(j,ee,W,O){const ie=l.attributes,q=ee.attributes;let K=0;const J=W.getAttributes();for(const Y in J)if(J[Y].location>=0){const I=ie[Y];let Q=q[Y];if(Q===void 0&&(Y==="instanceMatrix"&&j.instanceMatrix&&(Q=j.instanceMatrix),Y==="instanceColor"&&j.instanceColor&&(Q=j.instanceColor)),I===void 0||I.attribute!==Q||Q&&I.data!==Q.data)return!0;K++}return l.attributesNum!==K||l.index!==O}function w(j,ee,W,O){const ie={},q=ee.attributes;let K=0;const J=W.getAttributes();for(const Y in J)if(J[Y].location>=0){let I=q[Y];I===void 0&&(Y==="instanceMatrix"&&j.instanceMatrix&&(I=j.instanceMatrix),Y==="instanceColor"&&j.instanceColor&&(I=j.instanceColor));const Q={};Q.attribute=I,I&&I.data&&(Q.data=I.data),ie[Y]=Q,K++}l.attributes=ie,l.attributesNum=K,l.index=O}function P(){const j=l.newAttributes;for(let ee=0,W=j.length;ee<W;ee++)j[ee]=0}function _(j){g(j,0)}function g(j,ee){const W=l.newAttributes,O=l.enabledAttributes,ie=l.attributeDivisors;W[j]=1,O[j]===0&&(s.enableVertexAttribArray(j),O[j]=1),ie[j]!==ee&&(s.vertexAttribDivisor(j,ee),ie[j]=ee)}function C(){const j=l.newAttributes,ee=l.enabledAttributes;for(let W=0,O=ee.length;W<O;W++)ee[W]!==j[W]&&(s.disableVertexAttribArray(W),ee[W]=0)}function k(j,ee,W,O,ie,q,K){K===!0?s.vertexAttribIPointer(j,ee,W,ie,q):s.vertexAttribPointer(j,ee,W,O,ie,q)}function L(j,ee,W,O){P();const ie=O.attributes,q=W.getAttributes(),K=ee.defaultAttributeValues;for(const J in q){const Y=q[J];if(Y.location>=0){let V=ie[J];if(V===void 0&&(J==="instanceMatrix"&&j.instanceMatrix&&(V=j.instanceMatrix),J==="instanceColor"&&j.instanceColor&&(V=j.instanceColor)),V!==void 0){const I=V.normalized,Q=V.itemSize,we=e.get(V);if(we===void 0)continue;const ne=we.buffer,ge=we.type,Me=we.bytesPerElement,De=ge===s.INT||ge===s.UNSIGNED_INT||V.gpuType===vf;if(V.isInterleavedBufferAttribute){const Se=V.data,te=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Ae=V.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ee=0;Ee<Y.locationSize;Ee++)g(Y.location+Ee,Se.meshPerAttribute);j.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ee=0;Ee<Y.locationSize;Ee++)_(Y.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let Ee=0;Ee<Y.locationSize;Ee++)k(Y.location+Ee,Q/Y.locationSize,ge,I,te*Me,(Ae+Q/Y.locationSize*Ee)*Me,De)}else{if(V.isInstancedBufferAttribute){for(let Se=0;Se<Y.locationSize;Se++)g(Y.location+Se,V.meshPerAttribute);j.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Se=0;Se<Y.locationSize;Se++)_(Y.location+Se);s.bindBuffer(s.ARRAY_BUFFER,ne);for(let Se=0;Se<Y.locationSize;Se++)k(Y.location+Se,Q/Y.locationSize,ge,I,Q*Me,Q/Y.locationSize*Se*Me,De)}}else if(K!==void 0){const I=K[J];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(Y.location,I);break;case 3:s.vertexAttrib3fv(Y.location,I);break;case 4:s.vertexAttrib4fv(Y.location,I);break;default:s.vertexAttrib1fv(Y.location,I)}}}}C()}function F(){$();for(const j in r){const ee=r[j];for(const W in ee){const O=ee[W];for(const ie in O){const q=O[ie];for(const K in q)S(q[K].object),delete q[K];delete O[ie]}}delete r[j]}}function U(j){if(r[j.id]===void 0)return;const ee=r[j.id];for(const W in ee){const O=ee[W];for(const ie in O){const q=O[ie];for(const K in q)S(q[K].object),delete q[K];delete O[ie]}}delete r[j.id]}function y(j){for(const ee in r){const W=r[ee];for(const O in W){const ie=W[O];if(ie[j.id]===void 0)continue;const q=ie[j.id];for(const K in q)S(q[K].object),delete q[K];delete ie[j.id]}}}function b(j){for(const ee in r){const W=r[ee],O=j.isInstancedMesh===!0?j.id:0,ie=W[O];if(ie!==void 0){for(const q in ie){const K=ie[q];for(const J in K)S(K[J].object),delete K[J];delete ie[q]}delete W[O],Object.keys(W).length===0&&delete r[ee]}}}function $(){H(),u=!0,l!==o&&(l=o,h(l.object))}function H(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:$,resetDefaultState:H,dispose:F,releaseStatesOfGeometry:U,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:P,enableAttribute:_,disableUnusedAttributes:C}}function DM(s,e,t){let r;function o(p){r=p}function l(p,h){s.drawArrays(r,p,h),t.update(h,r,1)}function u(p,h,S){S!==0&&(s.drawArraysInstanced(r,p,h,S),t.update(h,r,S))}function f(p,h,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,p,0,h,0,S);let v=0;for(let x=0;x<S;x++)v+=h[x];t.update(v,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function IM(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(y){return!(y!==Oi&&r.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(y){const b=y===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ui&&y!==Fi&&!b&&r.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function p(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const S=p(h);S!==h&&(vt("WebGLRenderer:",h,"not supported, using",S,"instead."),h=S);const M=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=t.logarithmicDepthBuffer===!0&&M===!1;t.reversedDepthBuffer===!0&&M===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&M===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=s.getParameter(s.MAX_TEXTURE_SIZE),_=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),k=s.getParameter(s.MAX_VARYING_VECTORS),L=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=s.getParameter(s.MAX_SAMPLES),U=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:v,reversedDepthBuffer:M,maxTextures:x,maxVertexTextures:w,maxTextureSize:P,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:C,maxVaryings:k,maxFragmentUniforms:L,maxSamples:F,samples:U}}function UM(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new gr,f=new yt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(M,v){const x=M.length!==0||v||r!==0||o;return o=v,r=M.length,x},this.beginShadows=function(){l=!0,S(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(M,v){t=S(M,v,0)},this.setState=function(M,v,x){const w=M.clippingPlanes,P=M.clipIntersection,_=M.clipShadows,g=s.get(M);if(!o||w===null||w.length===0||l&&!_)l?S(null):h();else{const C=l?0:r,k=C*4;let L=g.clippingState||null;p.value=L,L=S(w,v,k,x);for(let F=0;F!==k;++F)L[F]=t[F];g.clippingState=L,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=C}};function h(){p.value!==t&&(p.value=t,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function S(M,v,x,w){const P=M!==null?M.length:0;let _=null;if(P!==0){if(_=p.value,w!==!0||_===null){const g=x+P*4,C=v.matrixWorldInverse;f.getNormalMatrix(C),(_===null||_.length<g)&&(_=new Float32Array(g));for(let k=0,L=x;k!==P;++k,L+=4)u.copy(M[k]).applyMatrix4(C,f),u.normal.toArray(_,L),_[L+3]=u.constant}p.value=_,p.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,_}}class Df extends Zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Jg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new ci(5,5,5),l=new ys({name:"CubemapFromEquirect",uniforms:ha(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ti,blending:la});l.uniforms.tEquirect.value=t;const u=new It(o,l),f=t.minFilter;return t.minFilter===Xr&&(t.minFilter=Xn),new cf(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}const Ym=256,FM=3,OM=20,o0=256,l0=16,kM=3,BM=new ae,zM=new Tt;class ic{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cf(1,10,null),this._boxMesh=new It(new ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:f=BM}=l,p=this._renderer;this._setSize(u);const h=this._allocateTarget(),S=this._getSourceTarget(!0);t>0&&(S.texture.mipmapsAutoUpdate=!1);const M=p.autoClear,v=p.autoClearColor,x=p.autoClearDepth,w=p.autoClearStencil,P=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,P===null&&(e.background=p.getClearColor(zM));const _=new cf(r,o,S);return _.position.copy(f),_.update(p,e),p.autoClear=M,p.autoClearColor=v,p.autoClearDepth=x,p.autoClearStencil=w,e.background=P,t>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ym,lx(e))}_fromTexture(e,t){e.mapping===ua||e.mapping===lo?this._setSize(e.image.length===0?Ym:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=qm(e,!1,!1),r=Math.log2(e)-FM;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=qm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ua||e.mapping===lo?(this._cubemapMaterial===null&&(this._cubemapMaterial=$m()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Km()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=HM(),this._integrationMaterial=GM());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/l0);for(let u=0;u<=r;u++){const f=ic.lodToRoughness(u,r);if(u>r-kM)l.roughness.value=f,this._renderCube(e,u,this._integrationMaterial);else{const p=f>0?Math.log2(t)+.5*Math.log2(6/(o0*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=p,this._renderCube(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=VM());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._renderCube(e,0,r),o.envMap.value=e.texture,this._renderCube(l,0,r)}}function qm(s,e,t){return new Df(s,{minFilter:Xr,generateMipmaps:e,type:Qi,colorSpace:Zl,depthBuffer:t})}function po(s,e,t){return new ys({name:s,uniforms:e,vertexShader:wt.cube_vert,fragmentShader:t,side:ti,blending:la,depthTest:!1,depthWrite:!1})}function HM(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${o0}u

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
	`)}function GM(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:l0}},`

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
	`)}function VM(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${OM}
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
	`)}function Km(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $m(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function WM(s){let e=new WeakMap,t=new WeakMap,r=null;function o(v,x=!1){return v==null?null:x?u(v):l(v)}function l(v){if(v&&v.isTexture){const x=v.mapping;if(x===Vu||x===Wu)if(e.has(v)){const w=e.get(v).texture;return f(w,v.mapping)}else{const w=v.image;if(w&&w.height>0){const P=new Df(w.height);return P.fromEquirectangularTexture(s,v),e.set(v,P),v.addEventListener("dispose",h),f(P.texture,v.mapping)}else return null}}return v}function u(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const x=v.mapping,w=x===Vu||x===Wu,P=x===ua||x===lo;if(w||P){let _=t.get(v);const g=_!==void 0?_.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==g)return r===null&&(r=new ic(s)),_=w?r.fromEquirectangular(v,_):r.fromCubemap(v,_),_.texture.pmremVersion=v.pmremVersion,t.set(v,_),_.texture;if(_!==void 0)return _.texture;{const C=v.image;return w&&C&&C.height>0||P&&C&&p(C)?(r===null&&(r=new ic(s)),_=w?r.fromEquirectangular(v):r.fromCubemap(v),_.texture.pmremVersion=v.pmremVersion,t.set(v,_),v.addEventListener("dispose",S),_.texture):null}}}return v}function f(v,x){return x===Vu?v.mapping=ua:x===Wu&&(v.mapping=lo),v}function p(v){let x=0;const w=6;for(let P=0;P<w;P++)v[P]!==void 0&&x++;return x===w}function h(v){const x=v.target;x.removeEventListener("dispose",h);const w=e.get(x);w!==void 0&&(e.delete(x),w.dispose())}function S(v){const x=v.target;x.removeEventListener("dispose",S);const w=t.get(x);w!==void 0&&(t.delete(x),w.dispose())}function M(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:M}}function jM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Xl("WebGLRenderer: "+r+" extension not supported."),o}}}function XM(s,e,t,r){const o={},l=new WeakMap,u=new FinalizationRegistry(w=>delete o[w]);function f(w){p(w.target)}function p(w){w.index!==null&&e.remove(w.index);for(const _ in w.attributes)e.remove(w.attributes[_]);w.removeEventListener("dispose",f),delete o[w.id],u.unregister(w);const P=l.get(w);P&&(e.remove(P),l.delete(w)),r.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function h(w,P){return o[P.id]!==void 0||(P.addEventListener("dispose",f),o[P.id]=new WeakRef(P),u.register(P,P.id,P),t.memory.geometries++),P}function S(w){const P=w.attributes;for(const _ in P)e.update(P[_],s.ARRAY_BUFFER)}function M(w){const P=w.index,_=w.attributes.position;let g=0;if(_===void 0)return;const C=P!==null?P.array.length:_.array.length/3-1,k=_.count>=65535?Kg:qg,L=new k(Math.ceil(C/3)*6,1),F=L.array;if(P!==null){const y=P.array;g=P.version;for(let b=0,$=0;b<C;b+=3){const H=y[b+0],j=y[b+1],ee=y[b+2];F[$++]=H,F[$++]=j,F[$++]=j,F[$++]=ee,F[$++]=ee,F[$++]=H}}else{g=_.version;for(let y=0,b=0;y<C;y+=3){const $=y+0,H=y+1,j=y+2;F[b++]=$,F[b++]=H,F[b++]=H,F[b++]=j,F[b++]=j,F[b++]=$}}L.version=g;const U=l.get(w);U&&e.remove(U),l.set(w,L)}function v(w){const P=l.get(w);if(P){const _=w.index;_!==null&&P.version<_.version&&M(w)}else M(w);return l.get(w)}function x(){for(const w in o){const P=o[w].deref();P!==void 0&&p(P)}}return{get:h,update:S,getWireframeAttribute:v,dispose:x}}function YM(s,e,t){let r;function o(M){r=M}let l,u;function f(M){l=M.type,u=M.bytesPerElement}function p(M,v){s.drawElements(r,v,l,M*u),t.update(v,r,1)}function h(M,v,x){x!==0&&(s.drawElementsInstanced(r,v,l,M*u,x),t.update(v,r,x))}function S(M,v,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,v,0,l,M,0,x);let P=0;for(let _=0;_<x;_++)P+=v[_];t.update(P,r,1)}this.setMode=o,this.setIndex=f,this.render=p,this.renderInstances=h,this.renderMultiDraw=S}function qM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:Gt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function KM(s,e,t){const r=new WeakMap,o=new sn;function l(u,f,p){const h=u.morphTargetInfluences,S=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,M=S!==void 0?S.length:0;let v=r.get(f);if(v===void 0||v.count!==M){let H=function(){b.dispose(),r.delete(f),f.removeEventListener("dispose",H)};var x=H;v!==void 0&&v.texture.dispose();const w=f.morphAttributes.position!==void 0,P=f.morphAttributes.normal!==void 0,_=f.morphAttributes.color!==void 0,g=f.morphAttributes.position||[],C=f.morphAttributes.normal||[],k=f.morphAttributes.color||[];let L=0;w===!0&&(L=1),P===!0&&(L=2),_===!0&&(L=3);let F=f.attributes.position.count*L,U=1;F>e.maxTextureSize&&(U=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const y=new Float32Array(F*U*4*M),b=new jg(y,F,U,M);b.type=Fi,b.needsUpdate=!0;const $=L*4;for(let j=0;j<M;j++){const ee=g[j],W=C[j],O=k[j],ie=F*U*4*j;for(let q=0;q<ee.count;q++){const K=q*$;w===!0&&(o.fromBufferAttribute(ee,q),y[ie+K+0]=o.x,y[ie+K+1]=o.y,y[ie+K+2]=o.z,y[ie+K+3]=0),P===!0&&(o.fromBufferAttribute(W,q),y[ie+K+4]=o.x,y[ie+K+5]=o.y,y[ie+K+6]=o.z,y[ie+K+7]=0),_===!0&&(o.fromBufferAttribute(O,q),y[ie+K+8]=o.x,y[ie+K+9]=o.y,y[ie+K+10]=o.z,y[ie+K+11]=O.itemSize===4?o.w:1)}}v={count:M,texture:b,size:new xt(F,U)},r.set(f,v),f.addEventListener("dispose",H)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let w=0;for(let _=0;_<h.length;_++)w+=h[_];const P=f.morphTargetsRelative?1:1-w;p.getUniforms().setValue(s,"morphTargetBaseInfluence",P),p.getUniforms().setValue(s,"morphTargetInfluences",h)}p.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),p.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function $M(s,e,t,r,o){let l=new WeakMap;function u(h){const S=o.render.frame,M=h.geometry,v=e.get(h,M);if(l.get(v)!==S&&(e.update(v),l.set(v,S)),h.isInstancedMesh&&(h.hasEventListener("dispose",p)===!1&&h.addEventListener("dispose",p),l.get(h)!==S&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),l.set(h,S))),h.isSkinnedMesh){const x=h.skeleton;l.get(x)!==S&&(x.update(),l.set(x,S))}return v}function f(){l=new WeakMap}function p(h){const S=h.target;S.removeEventListener("dispose",p),r.releaseStatesOfObject(S),t.remove(S.instanceMatrix),S.instanceColor!==null&&t.remove(S.instanceColor)}return{update:u,dispose:f}}const ZM={[Rg]:"LINEAR_TONE_MAPPING",[bg]:"REINHARD_TONE_MAPPING",[Cg]:"CINEON_TONE_MAPPING",[Pg]:"ACES_FILMIC_TONE_MAPPING",[Lg]:"AGX_TONE_MAPPING",[Dg]:"NEUTRAL_TONE_MAPPING",[Ng]:"CUSTOM_TONE_MAPPING"};function JM(s,e,t,r,o,l){const u=new Zi(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,p=null,h=null;const S=new di;S.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new cn([0,2,0,0,2,0],2));const M=new Hx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),v=new It(S,M),x=new r0(-1,1,1,-1,0,1);let w=null,P=null,_=!1,g,C=null,k=[],L=!1;this.setSize=function(F,U){u.setSize(F,U),f!==null&&f.setSize(F,U),p!==null&&p.setSize(F,U);for(let y=0;y<k.length;y++){const b=k[y];b.setSize&&b.setSize(F,U)}},this.setEffects=function(F){k=F,L=k.length>0&&k[0].isRenderPass===!0;const U=u.width,y=u.height;k.length>0&&f===null&&(f=new Zi(U,y,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),p=new Zi(U,y,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));const b=o===!0&&k.some($=>$.needsDepthTexture===!0);b!==(u.depthTexture!==null)&&(b===!0&&h===null&&(h=new fa(U,y),l===!0&&(h.format=Yr,h.type=da)),u.dispose(),u.depthTexture=b?h:null,u.resolveDepthBuffer=b,u.storeMultisampledDepthBuffer=b);for(let $=0;$<k.length;$++){const H=k[$];H.setSize&&H.setSize(U,y),b&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(h)}},this.begin=function(F,U){if(_||F.toneMapping===vr&&k.length===0)return!1;if(C=U,U!==null){const y=U.width,b=U.height;(u.width!==y||u.height!==b)&&this.setSize(y,b)}return L===!1&&F.setRenderTarget(u),g=F.toneMapping,F.toneMapping=vr,!0},this.hasRenderPass=function(){return L},this.end=function(F,U){F.toneMapping=g,_=!0;let y=u,b=f;for(let $=0;$<k.length;$++){const H=k[$];H.enabled!==!1&&(H.render(F,b,y,U),H.needsSwap!==!1&&(y=b,b=b===f?p:f))}if(w!==F.outputColorSpace||P!==F.toneMapping){w=F.outputColorSpace,P=F.toneMapping,M.defines={},Ut.getTransfer(w)===Xt&&(M.defines.SRGB_TRANSFER="");const $=ZM[P];$&&(M.defines[$]=""),M.needsUpdate=!0}M.uniforms.tDiffuse.value=y.texture,F.setRenderTarget(C),F.render(v,x),C=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),S.dispose(),M.dispose()}}const c0=new Hn,u0=new fa(1,1),d0=new Qg(1),f0=new jg,h0=new _x,p0=new Jg,Zm=[],Jm=[],Qm=new Float32Array(16),eg=new Float32Array(9),tg=new Float32Array(4);function ga(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Zm[o];if(l===void 0&&(l=new Float32Array(o),Zm[o]=l),e!==0){r.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(l,f)}return l}function En(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function wn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function lc(s,e){let t=Jm[e];t===void 0&&(t=new Int32Array(e),Jm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function QM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function eE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;s.uniform2fv(this.addr,e),wn(t,e)}}function tE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;s.uniform3fv(this.addr,e),wn(t,e)}}function nE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;s.uniform4fv(this.addr,e),wn(t,e)}}function iE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(En(t,r))return;tg.set(r),s.uniformMatrix2fv(this.addr,!1,tg),wn(t,r)}}function rE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(En(t,r))return;eg.set(r),s.uniformMatrix3fv(this.addr,!1,eg),wn(t,r)}}function sE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(En(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(En(t,r))return;Qm.set(r),s.uniformMatrix4fv(this.addr,!1,Qm),wn(t,r)}}function aE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function oE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;s.uniform2iv(this.addr,e),wn(t,e)}}function lE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;s.uniform3iv(this.addr,e),wn(t,e)}}function cE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;s.uniform4iv(this.addr,e),wn(t,e)}}function uE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function dE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;s.uniform2uiv(this.addr,e),wn(t,e)}}function fE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;s.uniform3uiv(this.addr,e),wn(t,e)}}function hE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;s.uniform4uiv(this.addr,e),wn(t,e)}}function cc(s){return s.version===0&&(s.compareFunction=Vg,s.needsUpdate=!0),s}function pE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=cc(u0):l=c0,t.setTexture2D(e||l,o)}function mE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||h0,o)}function gE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=cc(d0):l=p0,t.setTextureCube(e||l,o)}function _E(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||f0,o)}function vE(s){switch(s){case 5126:return QM;case 35664:return eE;case 35665:return tE;case 35666:return nE;case 35674:return iE;case 35675:return rE;case 35676:return sE;case 5124:case 35670:return aE;case 35667:case 35671:return oE;case 35668:case 35672:return lE;case 35669:case 35673:return cE;case 5125:return uE;case 36294:return dE;case 36295:return fE;case 36296:return hE;case 35678:case 36198:case 36298:case 36306:case 35682:return pE;case 35679:case 36299:case 36307:return mE;case 35680:case 36300:case 36308:case 36293:return gE;case 36289:case 36303:case 36311:case 36292:return _E}}function xE(s,e){s.uniform1fv(this.addr,e)}function SE(s,e){const t=ga(e,this.size,2);s.uniform2fv(this.addr,t)}function yE(s,e){const t=ga(e,this.size,3);s.uniform3fv(this.addr,t)}function ME(s,e){const t=ga(e,this.size,4);s.uniform4fv(this.addr,t)}function EE(s,e){const t=ga(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function wE(s,e){const t=ga(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function TE(s,e){const t=ga(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function AE(s,e){s.uniform1iv(this.addr,e)}function RE(s,e){s.uniform2iv(this.addr,e)}function bE(s,e){s.uniform3iv(this.addr,e)}function CE(s,e){s.uniform4iv(this.addr,e)}function PE(s,e){s.uniform1uiv(this.addr,e)}function NE(s,e){s.uniform2uiv(this.addr,e)}function LE(s,e){s.uniform3uiv(this.addr,e)}function DE(s,e){s.uniform4uiv(this.addr,e)}function IE(s,e,t){const r=this.cache,o=e.length,l=lc(t,o);En(r,l)||(s.uniform1iv(this.addr,l),wn(r,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=cc(u0):u=c0;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,l[f])}function UE(s,e,t){const r=this.cache,o=e.length,l=lc(t,o);En(r,l)||(s.uniform1iv(this.addr,l),wn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||h0,l[u])}function FE(s,e,t){const r=this.cache,o=e.length,l=lc(t,o);En(r,l)||(s.uniform1iv(this.addr,l),wn(r,l));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=cc(d0):u=p0;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,l[f])}function OE(s,e,t){const r=this.cache,o=e.length,l=lc(t,o);En(r,l)||(s.uniform1iv(this.addr,l),wn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||f0,l[u])}function kE(s){switch(s){case 5126:return xE;case 35664:return SE;case 35665:return yE;case 35666:return ME;case 35674:return EE;case 35675:return wE;case 35676:return TE;case 5124:case 35670:return AE;case 35667:case 35671:return RE;case 35668:case 35672:return bE;case 35669:case 35673:return CE;case 5125:return PE;case 36294:return NE;case 36295:return LE;case 36296:return DE;case 35678:case 36198:case 36298:case 36306:case 35682:return IE;case 35679:case 36299:case 36307:return UE;case 35680:case 36300:case 36308:case 36293:return FE;case 36289:case 36303:case 36311:case 36292:return OE}}class BE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=vE(t.type)}}class zE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kE(t.type)}}class HE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const _d=/(\w+)(\])?(\[|\.)?/g;function ng(s,e){s.seq.push(e),s.map[e.id]=e}function GE(s,e,t){const r=s.name,o=r.length;for(_d.lastIndex=0;;){const l=_d.exec(r),u=_d.lastIndex;let f=l[1];const p=l[2]==="]",h=l[3];if(p&&(f=f|0),h===void 0||h==="["&&u+2===o){ng(t,h===void 0?new BE(f,s,e):new zE(f,s,e));break}else{let M=t.map[f];M===void 0&&(M=new HE(f),ng(t,M)),t=M}}}class ql{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(t,u),p=e.getUniformLocation(t,f.name);GE(f,p,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const f=t[l],p=r[f.id];p.needsUpdate!==!1&&f.setValue(e,p.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function ig(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const VE=37297;let WE=0;function jE(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}const rg=new yt;function XE(s){Ut._getMatrix(rg,Ut.workingColorSpace,s);const e=`mat3( ${rg.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(s)){case Jl:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function sg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const f=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+jE(s.getShaderSource(e),f)}else return l}function YE(s,e){const t=XE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const qE={[Rg]:"Linear",[bg]:"Reinhard",[Cg]:"Cineon",[Pg]:"ACESFilmic",[Lg]:"AgX",[Dg]:"Neutral",[Ng]:"Custom"};function KE(s,e){const t=qE[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Bl=new ae;function $E(){Ut.getLuminanceCoefficients(Bl);const s=Bl.x.toFixed(4),e=Bl.y.toFixed(4),t=Bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ZE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function JE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function QE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function so(s){return s!==""}function ag(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function og(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const e1=/^[ \t]*#include +<([\w\d./]+)>/gm;function uf(s){return s.replace(e1,t1)}function t1(s,e){const t=wt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uf(t)}const n1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lg(s){return s.replace(n1,i1)}function i1(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function cg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}const r1={[Hl]:"SHADOWMAP_TYPE_PCF",[ro]:"SHADOWMAP_TYPE_VSM"};function s1(s){return r1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const a1={[lo]:"ENVMAP_MODE_REFRACTION"};function o1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":a1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const l1={[Ag]:"ENVMAP_BLENDING_MULTIPLY",[jv]:"ENVMAP_BLENDING_MIX",[Xv]:"ENVMAP_BLENDING_ADD"};function c1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":l1[s.combine]||"ENVMAP_BLENDING_NONE"}function u1(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const p=s1(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=o1(t),M=c1(t),v=ZE(t),x=JE(l),w=o.createProgram();let P,_,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(P=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(so).join(`
`),P.length>0&&(P+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(so).join(`
`),_.length>0&&(_+=`
`)):(P=[cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+S:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),_=[cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+S:"",t.envMap?"#define "+M:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vr?"#define TONE_MAPPING":"",t.toneMapping!==vr?wt.tonemapping_pars_fragment:"",t.toneMapping!==vr?KE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,YE("linearToOutputTexel",t.outputColorSpace),$E(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(so).join(`
`)),u=uf(u),u=ag(u,t),u=og(u,t),f=uf(f),f=ag(f,t),f=og(f,t),u=lg(u),f=lg(f),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,P=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,_=["#define varying in",t.glslVersion===gm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const C=g+P+u,k=g+_+f,L=ig(o,o.VERTEX_SHADER,C),F=ig(o,o.FRAGMENT_SHADER,k);o.attachShader(w,L),o.attachShader(w,F),t.index0AttributeName!==void 0?o.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(w,0,"position"),o.linkProgram(w);function U(H){if(s.debug.checkShaderErrors){const j=o.getProgramInfoLog(w)||"",ee=o.getShaderInfoLog(L)||"",W=o.getShaderInfoLog(F)||"",O=j.trim(),ie=ee.trim(),q=W.trim();let K=!0,J=!0;if(o.getProgramParameter(w,o.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,w,L,F);else{const Y=sg(o,L,"vertex"),V=sg(o,F,"fragment");Gt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(w,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+O+`
`+Y+`
`+V)}else O!==""?vt("WebGLProgram: Program Info Log:",O):(ie===""||q==="")&&(J=!1);J&&(H.diagnostics={runnable:K,programLog:O,vertexShader:{log:ie,prefix:P},fragmentShader:{log:q,prefix:_}})}o.deleteShader(L),o.deleteShader(F),y=new ql(o,w),b=QE(o,w)}let y;this.getUniforms=function(){return y===void 0&&U(this),y};let b;this.getAttributes=function(){return b===void 0&&U(this),b};let $=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return $===!1&&($=o.getProgramParameter(w,VE)),$},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=WE++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=L,this.fragmentShader=F,this}let d1=0;class f1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new h1(e),t.set(e,r)),r}}class h1{constructor(e){this.id=d1++,this.code=e,this.usedTimes=0}}function p1(s){return s===Ss||s===Kl||s===$l}function m1(s,e,t,r,o,l){const u=new Xg,f=new f1,p=new Set,h=[],S=new Map,M=r.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return p.add(y),y===0?"uv":`uv${y}`}function w(y,b,$,H,j,ee){const W=H.fog,O=j.geometry,ie=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?H.environment:null,q=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=e.get(y.envMap||ie,q),J=v[y.type];let Y=r.precision;y.precision!==null&&(Y=r.getMaxPrecision(y.precision),Y!==y.precision&&vt("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));const V=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,I=V!==void 0?V.length:0;let Q=0;O.morphAttributes.position!==void 0&&(Q=1),O.morphAttributes.normal!==void 0&&(Q=2),O.morphAttributes.color!==void 0&&(Q=3);let we,ne,ge,Me;if(J){const We=$i[J];we=We.vertexShader,ne=We.fragmentShader}else{we=y.vertexShader,ne=y.fragmentShader;const We=f.getVertexShaderStage(y),Rt=f.getFragmentShaderStage(y);f.update(y,We,Rt),ge=We.id,Me=Rt.id}const De=s.getRenderTarget(),Se=s.state.buffers.depth.getReversed(),te=j.isInstancedMesh===!0,Ae=j.isBatchedMesh===!0,Ee=!!y.map,Be=!!y.matcap,Ie=!!K,Ke=Ie&&K.isPMREMTexture===!0,pt=!!y.aoMap,Mt=!!y.lightMap,St=!!y.bumpMap&&y.wireframe===!1,At=!!y.normalMap,un=!!y.displacementMap,kt=!!y.emissiveMap,Pt=!!y.metalnessMap,Yt=!!y.roughnessMap,Ve=y.anisotropy>0,N=y.clearcoat>0,ct=y.diffuseRoughness>0,$e=y.dispersion>0,ft=y.retroreflectivity>0,xe=y.iridescence>0,lt=y.sheen>0,ke=y.transmission>0,ze=Ve&&!!y.anisotropyMap,D=N&&!!y.clearcoatMap,T=N&&!!y.clearcoatNormalMap,re=N&&!!y.clearcoatRoughnessMap,Te=ct&&!!y.diffuseRoughnessMap,_e=xe&&!!y.iridescenceMap,ve=xe&&!!y.iridescenceThicknessMap,ye=lt&&!!y.sheenColorMap,le=lt&&!!y.sheenRoughnessMap,he=!!y.specularMap,Ne=!!y.specularColorMap,B=!!y.specularIntensityMap,me=ke&&!!y.transmissionMap,ce=ke&&!!y.thicknessMap,Ue=!!y.gradientMap,Re=!!y.alphaMap,Fe=y.alphaTest>0,it=!!y.alphaHash,gt=!!y.extensions;let Pe=vr;y.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(Pe=s.toneMapping);const st=Ke?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,mt={shaderID:J,shaderType:y.type,shaderName:y.name,vertexShader:we,fragmentShader:ne,defines:y.defines,customVertexShaderID:ge,customFragmentShaderID:Me,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:Ae,batchingColor:Ae&&j._colorsTexture!==null,instancing:te,instancingColor:te&&j.instanceColor!==null,instancingMorph:te&&j.morphTexture!==null,outputColorSpace:De===null?s.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ee,matcap:Be,envMap:Ie,envMapMode:Ie&&K.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?st.length-1:null,envMapSize:Ke?st[0].width:null,aoMap:pt,lightMap:Mt,bumpMap:St,normalMap:At,displacementMap:un,emissiveMap:kt,normalMapObjectSpace:At&&y.normalMapType===Kv,normalMapTangentSpace:At&&y.normalMapType===of,packedNormalMap:At&&y.normalMapType===of&&p1(y.normalMap.format),metalnessMap:Pt,roughnessMap:Yt,anisotropy:Ve,anisotropyMap:ze,clearcoat:N,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:re,diffuseRoughness:ct,diffuseRoughnessMap:Te,dispersion:$e,retroreflection:ft,iridescence:xe,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:lt,sheenColorMap:ye,sheenRoughnessMap:le,specularMap:he,specularColorMap:Ne,specularIntensityMap:B,transmission:ke,transmissionMap:me,thicknessMap:ce,gradientMap:Ue,opaque:y.transparent===!1&&y.blending===ao&&y.alphaToCoverage===!1,alphaMap:Re,alphaTest:Fe,alphaHash:it,combine:y.combine,mapUv:Ee&&x(y.map.channel),aoMapUv:pt&&x(y.aoMap.channel),lightMapUv:Mt&&x(y.lightMap.channel),bumpMapUv:St&&x(y.bumpMap.channel),normalMapUv:At&&x(y.normalMap.channel),displacementMapUv:un&&x(y.displacementMap.channel),emissiveMapUv:kt&&x(y.emissiveMap.channel),metalnessMapUv:Pt&&x(y.metalnessMap.channel),roughnessMapUv:Yt&&x(y.roughnessMap.channel),anisotropyMapUv:ze&&x(y.anisotropyMap.channel),clearcoatMapUv:D&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&x(y.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:le&&x(y.sheenRoughnessMap.channel),specularMapUv:he&&x(y.specularMap.channel),specularColorMapUv:Ne&&x(y.specularColorMap.channel),specularIntensityMapUv:B&&x(y.specularIntensityMap.channel),transmissionMapUv:me&&x(y.transmissionMap.channel),thicknessMapUv:ce&&x(y.thicknessMap.channel),alphaMapUv:Re&&x(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(At||Ve),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!O.attributes.uv&&(Ee||Re),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&At===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:M,reversedDepthBuffer:Se,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:ee.filter(We=>We.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&$.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Ee&&y.map.isVideoTexture===!0&&Ut.getTransfer(y.map.colorSpace)===Xt,decodeVideoTextureEmissive:kt&&y.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(y.emissiveMap.colorSpace)===Xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Mi,flipSided:y.side===ti,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:gt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&y.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return mt.vertexUv1s=p.has(1),mt.vertexUv2s=p.has(2),mt.vertexUv3s=p.has(3),p.clear(),mt}function P(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const $ in y.defines)b.push($),b.push(y.defines[$]);return y.isRawShaderMaterial===!1&&(_(b,y),g(b,y),b.push(s.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function _(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){u.disableAll(),b.instancing&&u.enable(0),b.instancingColor&&u.enable(1),b.instancingMorph&&u.enable(2),b.matcap&&u.enable(3),b.envMap&&u.enable(4),b.normalMapObjectSpace&&u.enable(5),b.normalMapTangentSpace&&u.enable(6),b.clearcoat&&u.enable(7),b.iridescence&&u.enable(8),b.alphaTest&&u.enable(9),b.vertexColors&&u.enable(10),b.vertexAlphas&&u.enable(11),b.vertexUv1s&&u.enable(12),b.vertexUv2s&&u.enable(13),b.vertexUv3s&&u.enable(14),b.vertexTangents&&u.enable(15),b.anisotropy&&u.enable(16),b.alphaHash&&u.enable(17),b.batching&&u.enable(18),b.dispersion&&u.enable(19),b.retroreflection&&u.enable(24),b.diffuseRoughness&&u.enable(25),b.batchingColor&&u.enable(20),b.gradientMap&&u.enable(21),b.packedNormalMap&&u.enable(22),b.vertexNormals&&u.enable(23),y.push(u.mask),u.disableAll(),b.fog&&u.enable(0),b.useFog&&u.enable(1),b.flatShading&&u.enable(2),b.logarithmicDepthBuffer&&u.enable(3),b.reversedDepthBuffer&&u.enable(4),b.skinning&&u.enable(5),b.morphTargets&&u.enable(6),b.morphNormals&&u.enable(7),b.morphColors&&u.enable(8),b.premultipliedAlpha&&u.enable(9),b.shadowMapEnabled&&u.enable(10),b.doubleSided&&u.enable(11),b.flipSided&&u.enable(12),b.useDepthPacking&&u.enable(13),b.dithering&&u.enable(14),b.transmission&&u.enable(15),b.sheen&&u.enable(16),b.opaque&&u.enable(17),b.pointsUvs&&u.enable(18),b.decodeVideoTexture&&u.enable(19),b.decodeVideoTextureEmissive&&u.enable(20),b.alphaToCoverage&&u.enable(21),b.numLightProbeGrids>0&&u.enable(22),b.hasPositionAttribute&&u.enable(23),y.push(u.mask)}function C(y){const b=v[y.type];let $;if(b){const H=$i[b];$=kx.clone(H.uniforms)}else $=y.uniforms;return $}function k(y,b){let $=S.get(b);return $!==void 0?++$.usedTimes:($=new u1(s,b,y,o),h.push($),S.set(b,$)),$}function L(y){if(--y.usedTimes===0){const b=h.indexOf(y);h[b]=h[h.length-1],h.pop(),S.delete(y.cacheKey),y.destroy()}}function F(y){f.remove(y)}function U(){f.dispose()}return{getParameters:w,getProgramCacheKey:P,getUniforms:C,acquireProgram:k,releaseProgram:L,releaseShaderCache:F,programs:h,dispose:U}}function g1(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function o(u,f,p){s.get(u)[f]=p}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function _1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function ug(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function dg(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(v){let x=0;return v.isInstancedMesh&&(x+=2),v.isSkinnedMesh&&(x+=1),x}function f(v,x,w,P,_,g){let C=s[e];return C===void 0?(C={id:v.id,object:v,geometry:x,material:w,materialVariant:u(v),groupOrder:P,renderOrder:v.renderOrder,z:_,group:g},s[e]=C):(C.id=v.id,C.object=v,C.geometry=x,C.material=w,C.materialVariant=u(v),C.groupOrder=P,C.renderOrder=v.renderOrder,C.z=_,C.group=g),e++,C}function p(v,x,w,P,_,g,C){C.reversedDepth===!0&&(_=-_);const k=f(v,x,w,P,_,g);w.transmission>0?r.push(k):w.transparent===!0?o.push(k):t.push(k)}function h(v,x,w,P,_,g){const C=f(v,x,w,P,_,g);w.transmission>0?r.unshift(C):w.transparent===!0?o.unshift(C):t.unshift(C)}function S(v,x){t.length>1&&t.sort(v||_1),r.length>1&&r.sort(x||ug),o.length>1&&o.sort(x||ug)}function M(){for(let v=e,x=s.length;v<x;v++){const w=s[v];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:p,unshift:h,finish:M,sort:S}}function v1(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new dg,s.set(r,[u])):o>=l.length?(u=new dg,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function x1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new ae,color:new Tt};break;case"SpotLight":t={position:new ae,direction:new ae,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ae,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ae,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new ae,halfWidth:new ae,halfHeight:new ae};break}return s[e.id]=t,t}}}function S1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let y1=0;function M1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function E1(s){const e=new x1,t=S1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new ae);const o=new ae,l=new Kt,u=new Kt;function f(h){let S=0,M=0,v=0;for(let ee=0;ee<9;ee++)r.probe[ee].set(0,0,0);let x=0,w=0,P=0,_=0,g=0,C=0,k=0,L=0,F=0,U=0,y=0,b=0,$=0,H=0;h.sort(M1);for(let ee=0,W=h.length;ee<W;ee++){const O=h[ee],ie=O.color,q=O.intensity,K=O.distance;let J=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ss?J=O.shadow.map.texture:J=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)S+=ie.r*q,M+=ie.g*q,v+=ie.b*q;else if(O.isLightProbe){for(let Y=0;Y<9;Y++)r.probe[Y].addScaledVector(O.sh.coefficients[Y],q);H++}else if(O.isSunLight){const Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const V=O.shadow,I=t.get(O);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),r.sunShadow[w]=I,r.sunShadowMap[w]=J;const Q=V.getViewportCount();for(let we=0;we<Q;we++)r.sunShadowMatrix[P+we]=V.getMatrix(we),r.sunShadowCascade[P+we]=V._cascadeData[we];P+=Q,w++}r.sun[x]=Y,x++}else if(O.isDirectionalLight){const Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const V=O.shadow,I=t.get(O);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,r.directionalShadow[_]=I,r.directionalShadowMap[_]=J,r.directionalShadowMatrix[_]=O.shadow.matrix,F++}r.directional[_]=Y,_++}else if(O.isSpotLight){const Y=e.get(O);Y.position.setFromMatrixPosition(O.matrixWorld),Y.color.copy(ie).multiplyScalar(q),Y.distance=K,Y.coneCos=Math.cos(O.angle),Y.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),Y.decay=O.decay,r.spot[C]=Y;const V=O.shadow;if(O.map&&(r.spotLightMap[b]=O.map,b++,V.updateMatrices(O),O.castShadow&&$++),r.spotLightMatrix[C]=V.matrix,O.castShadow){const I=t.get(O);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,r.spotShadow[C]=I,r.spotShadowMap[C]=J,y++}C++}else if(O.isRectAreaLight){const Y=e.get(O);Y.color.copy(ie).multiplyScalar(q),Y.halfWidth.set(O.width*.5,0,0),Y.halfHeight.set(0,O.height*.5,0),r.rectArea[k]=Y,k++}else if(O.isPointLight){const Y=e.get(O);if(Y.color.copy(O.color).multiplyScalar(O.intensity),Y.distance=O.distance,Y.decay=O.decay,O.castShadow){const V=O.shadow,I=t.get(O);I.shadowIntensity=V.intensity,I.shadowBias=V.bias,I.shadowNormalBias=V.normalBias,I.shadowRadius=V.radius,I.shadowMapSize=V.mapSize,I.shadowCameraNear=V.camera.near,I.shadowCameraFar=V.camera.far,r.pointShadow[g]=I,r.pointShadowMap[g]=J,r.pointShadowMatrix[g]=O.shadow.matrix,U++}r.point[g]=Y,g++}else if(O.isHemisphereLight){const Y=e.get(O);Y.skyColor.copy(O.color).multiplyScalar(q),Y.groundColor.copy(O.groundColor).multiplyScalar(q),r.hemi[L]=Y,L++}}k>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ye.LTC_FLOAT_1,r.rectAreaLTC2=Ye.LTC_FLOAT_2):(r.rectAreaLTC1=Ye.LTC_HALF_1,r.rectAreaLTC2=Ye.LTC_HALF_2)),r.ambient[0]=S,r.ambient[1]=M,r.ambient[2]=v;const j=r.hash;(j.sunLength!==x||j.directionalLength!==_||j.pointLength!==g||j.spotLength!==C||j.rectAreaLength!==k||j.hemiLength!==L||j.numSunShadows!==w||j.numDirectionalShadows!==F||j.numPointShadows!==U||j.numSpotShadows!==y||j.numSpotMaps!==b||j.numLightProbes!==H)&&(r.sun.length=x,r.directional.length=_,r.spot.length=C,r.rectArea.length=k,r.point.length=g,r.hemi.length=L,r.sunShadow.length=w,r.sunShadowMap.length=w,r.sunShadowMatrix.length=P,r.sunShadowCascade.length=P,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.directionalShadowMatrix.length=F,r.pointShadow.length=U,r.pointShadowMap.length=U,r.pointShadowMatrix.length=U,r.spotShadow.length=y,r.spotShadowMap.length=y,r.spotLightMatrix.length=y+b-$,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=$,r.numLightProbes=H,j.sunLength=x,j.directionalLength=_,j.pointLength=g,j.spotLength=C,j.rectAreaLength=k,j.hemiLength=L,j.numSunShadows=w,j.numDirectionalShadows=F,j.numPointShadows=U,j.numSpotShadows=y,j.numSpotMaps=b,j.numLightProbes=H,r.version=y1++)}function p(h,S){let M=0,v=0,x=0,w=0,P=0,_=0;const g=S.matrixWorldInverse;for(let C=0,k=h.length;C<k;C++){const L=h[C];if(L.isSunLight){const F=r.sun[M];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(g),M++}else if(L.isDirectionalLight){const F=r.directional[v];F.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(g),v++}else if(L.isSpotLight){const F=r.spot[w];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(g),F.direction.setFromMatrixPosition(L.matrixWorld),o.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(g),w++}else if(L.isRectAreaLight){const F=r.rectArea[P];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(g),u.identity(),l.copy(L.matrixWorld),l.premultiply(g),u.extractRotation(l),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),F.halfWidth.applyMatrix4(u),F.halfHeight.applyMatrix4(u),P++}else if(L.isPointLight){const F=r.point[x];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(g),x++}else if(L.isHemisphereLight){const F=r.hemi[_];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(g),_++}}}return{setup:f,setupView:p,state:r}}function fg(s){const e=new E1(s),t=[],r=[],o=[];function l(M){S.camera=M,t.length=0,r.length=0,o.length=0}function u(M){M.isLightProbeGrid?o.push(M):t.push(M)}function f(M){r.push(M)}function p(){e.setup(t),o.sort((M,v)=>M.priority-v.priority||M.id-v.id)}function h(M){e.setupView(t,M)}const S={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:S,setupLights:p,setupLightsView:h,pushLight:u,pushShadow:f}}function w1(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let f;return u===void 0?(f=new fg(s),e.set(o,[f])):l>=u.length?(f=new fg(s),u.push(f)):f=u[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const T1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A1=`uniform sampler2D shadow_pass;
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
}`,R1=[new ae(1,0,0),new ae(-1,0,0),new ae(0,1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1)],b1=[new ae(0,-1,0),new ae(0,-1,0),new ae(0,0,1),new ae(0,0,-1),new ae(0,-1,0),new ae(0,-1,0)],hg=new Kt,io=new ae,vd=new ae;function C1(s,e,t){let r=new fo;const o=new xt,l=new xt,u=new sn,f=new Gx,p=new Vx,h={},S=t.maxTextureSize,M={[xs]:ti,[ti]:xs,[Mi]:Mi},v=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:T1,fragmentShader:A1}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const w=new di;w.setAttribute("position",new qr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const P=new It(w,v),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hl;let g=this.type;this.render=function(U,y,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||U.length===0)return;this.type===Eg&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hl);const $=s.getRenderTarget(),H=s.getActiveCubeFace(),j=s.getActiveMipmapLevel(),ee=s.state;ee.setBlending(la),ee.buffers.depth.getReversed()===!0?ee.buffers.color.setClear(0,0,0,0):ee.buffers.color.setClear(1,1,1,1),ee.buffers.depth.setTest(!0),ee.setScissorTest(!1);const W=g!==this.type;W&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(ie=>ie.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,ie=U.length;O<ie;O++){const q=U[O],K=q.shadow;if(K===void 0){vt("WebGLShadowMap:",q,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;o.copy(K.mapSize);const J=K.getFrameExtents();o.multiply(J),l.copy(K.mapSize),(o.x>S||o.y>S)&&(o.x>S&&(l.x=Math.floor(S/J.x),o.x=l.x*J.x,K.mapSize.x=l.x),o.y>S&&(l.y=Math.floor(S/J.y),o.y=l.y*J.y,K.mapSize.y=l.y));const Y=s.state.buffers.depth.getReversed();if(K.camera._reversedDepth=Y,K.map===null||W===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===ro){if(q.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Zi(o.x,o.y,{format:Ss,type:Qi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),K.map.texture.name=q.name+".shadowMap",K.map.depthTexture=new fa(o.x,o.y,Fi),K.map.depthTexture.name=q.name+".shadowMapDepth",K.map.depthTexture.format=Kr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Pn,K.map.depthTexture.magFilter=Pn}else q.isPointLight?(K.map=new Df(o.x),K.map.depthTexture=new Qg(o.x,Ji)):(K.map=new Zi(o.x,o.y),K.map.depthTexture=new fa(o.x,o.y,Ji)),K.map.depthTexture.name=q.name+".shadowMap",K.map.depthTexture.format=Kr,this.type===Hl?(K.map.depthTexture.compareFunction=Y?Gg:Hg,K.map.depthTexture.minFilter=Xn,K.map.depthTexture.magFilter=Xn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Pn,K.map.depthTexture.magFilter=Pn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==o.x||K.map.height!==o.y)&&K.map.setSize(o.x,o.y);const V=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();q.isPointLight!==!0&&K.updateMatrices(q,b);const I=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:b.layers;for(let Q=0;Q<V;Q++){const we=K.getCamera(Q);if(q.isPointLight){const ne=K.camera,ge=K.matrix,Me=q.distance||ne.far;Me!==ne.far&&(ne.far=Me,ne.updateProjectionMatrix()),io.setFromMatrixPosition(q.matrixWorld),ne.position.copy(io),vd.copy(ne.position),vd.add(R1[Q]),ne.up.copy(b1[Q]),ne.lookAt(vd),ne.updateMatrixWorld(),ge.makeTranslation(-io.x,-io.y,-io.z),hg.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),K._frustum.setFromProjectionMatrix(hg,ne.coordinateSystem,ne.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)s.setRenderTarget(K.map,Q),s.clear();else{Q===0&&(s.setRenderTarget(K.map),s.clear());const ne=K.getViewport(Q);u.set(l.x*ne.x,l.y*ne.y,l.x*ne.z,l.y*ne.w),ee.viewport(u)}r=K.getFrustum(Q),L(y,b,we,q,I,this.type)}K.isPointLightShadow!==!0&&this.type===ro&&C(K,b),K.needsUpdate=!1}g=this.type,_.needsUpdate=!1,s.setRenderTarget($,H,j)};function C(U,y){const b=e.update(P);v.defines.VSM_SAMPLES!==U.blurSamples&&(v.defines.VSM_SAMPLES=U.blurSamples,x.defines.VSM_SAMPLES=U.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),U.mapPass===null?U.mapPass=new Zi(o.x,o.y,{format:Ss,type:Qi}):(U.mapPass.width!==U.map.width||U.mapPass.height!==U.map.height)&&U.mapPass.setSize(U.map.width,U.map.height),v.uniforms.shadow_pass.value=U.map.depthTexture,v.uniforms.resolution.value.set(U.map.width,U.map.height),v.uniforms.radius.value=U.radius,s.setRenderTarget(U.mapPass),s.clear(),s.renderBufferDirect(y,null,b,v,P,null),x.uniforms.shadow_pass.value=U.mapPass.texture,x.uniforms.resolution.value.set(U.map.width,U.map.height),x.uniforms.radius.value=U.radius,s.setRenderTarget(U.map),s.clear(),s.renderBufferDirect(y,null,b,x,P,null)}function k(U,y,b,$){let H=null;const j=b.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(j!==void 0)H=j;else if(H=b.isPointLight===!0?p:f,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const ee=H.uuid,W=y.uuid;let O=h[ee];O===void 0&&(O={},h[ee]=O);let ie=O[W];ie===void 0&&(ie=H.clone(),O[W]=ie,y.addEventListener("dispose",F)),H=ie}if(H.visible=y.visible,H.wireframe=y.wireframe,$===ro?H.side=y.shadowSide!==null?y.shadowSide:y.side:H.side=y.shadowSide!==null?y.shadowSide:M[y.side],H.alphaMap=y.alphaMap,H.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,H.map=y.map,H.clipShadows=y.clipShadows,H.clippingPlanes=y.clippingPlanes,H.clipIntersection=y.clipIntersection,H.displacementMap=y.displacementMap,H.displacementScale=y.displacementScale,H.displacementBias=y.displacementBias,H.wireframeLinewidth=y.wireframeLinewidth,H.linewidth=y.linewidth,b.isPointLight===!0&&H.isMeshDistanceMaterial===!0){const ee=s.properties.get(H);ee.light=b}return H}function L(U,y,b,$,H,j){if(U.visible===!1)return;if(U.layers.test(H)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&j===ro)&&(!U.frustumCulled||U.intersectsFrustum(r))){U.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,U.matrixWorld);const O=e.update(U),ie=U.material;if(Array.isArray(ie)){const q=O.groups;for(let K=0,J=q.length;K<J;K++){const Y=q[K],V=ie[Y.materialIndex];if(V&&V.visible){const I=k(U,V,$,j);U.onBeforeShadow(s,U,y,b,O,I,Y),s.renderBufferDirect(b,null,O,I,U,Y),U.onAfterShadow(s,U,y,b,O,I,Y)}}}else if(ie.visible){const q=k(U,ie,$,j);U.onBeforeShadow(s,U,y,b,O,q,null),s.renderBufferDirect(b,null,O,q,U,null),U.onAfterShadow(s,U,y,b,O,q,null)}}const W=U.children;for(let O=0,ie=W.length;O<ie;O++)L(W[O],y,b,$,H,j)}function F(U){U.target.removeEventListener("dispose",F);for(const b in h){const $=h[b],H=U.target.uuid;H in $&&($[H].dispose(),delete $[H])}}}function P1(s,e){function t(){let B=!1;const me=new sn;let ce=null;const Ue=new sn(0,0,0,0);return{setMask:function(Re){ce!==Re&&!B&&(s.colorMask(Re,Re,Re,Re),ce=Re)},setLocked:function(Re){B=Re},setClear:function(Re,Fe,it,gt,Pe){Pe===!0&&(Re*=gt,Fe*=gt,it*=gt),me.set(Re,Fe,it,gt),Ue.equals(me)===!1&&(s.clearColor(Re,Fe,it,gt),Ue.copy(me))},reset:function(){B=!1,ce=null,Ue.set(-1,0,0,0)}}}function r(){let B=!1,me=!1,ce=null,Ue=null,Re=null;return{setReversed:function(Fe){if(me!==Fe){const it=e.get("EXT_clip_control");Fe?it.clipControlEXT(it.LOWER_LEFT_EXT,it.ZERO_TO_ONE_EXT):it.clipControlEXT(it.LOWER_LEFT_EXT,it.NEGATIVE_ONE_TO_ONE_EXT),me=Fe;const gt=Re;Re=null,this.setClear(gt)}},getReversed:function(){return me},setTest:function(Fe){Fe?Se(s.DEPTH_TEST):te(s.DEPTH_TEST)},setMask:function(Fe){ce!==Fe&&!B&&(s.depthMask(Fe),ce=Fe)},setFunc:function(Fe){if(me&&(Fe=ax[Fe]),Ue!==Fe){switch(Fe){case yd:s.depthFunc(s.NEVER);break;case Md:s.depthFunc(s.ALWAYS);break;case Ed:s.depthFunc(s.LESS);break;case oo:s.depthFunc(s.LEQUAL);break;case wd:s.depthFunc(s.EQUAL);break;case Td:s.depthFunc(s.GEQUAL);break;case Ad:s.depthFunc(s.GREATER);break;case Rd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ue=Fe}},setLocked:function(Fe){B=Fe},setClear:function(Fe){Re!==Fe&&(Re=Fe,me&&(Fe=1-Fe),s.clearDepth(Fe))},reset:function(){B=!1,ce=null,Ue=null,Re=null,me=!1}}}function o(){let B=!1,me=null,ce=null,Ue=null,Re=null,Fe=null,it=null,gt=null,Pe=null;return{setTest:function(st){B||(st?Se(s.STENCIL_TEST):te(s.STENCIL_TEST))},setMask:function(st){me!==st&&!B&&(s.stencilMask(st),me=st)},setFunc:function(st,mt,We){(ce!==st||Ue!==mt||Re!==We)&&(s.stencilFunc(st,mt,We),ce=st,Ue=mt,Re=We)},setOp:function(st,mt,We){(Fe!==st||it!==mt||gt!==We)&&(s.stencilOp(st,mt,We),Fe=st,it=mt,gt=We)},setLocked:function(st){B=st},setClear:function(st){Pe!==st&&(s.clearStencil(st),Pe=st)},reset:function(){B=!1,me=null,ce=null,Ue=null,Re=null,Fe=null,it=null,gt=null,Pe=null}}}const l=new t,u=new r,f=new o;let p={};const h=new WeakMap;let S={},M={},v={},x=new WeakMap,w=[],P=null,_=!1,g=null,C=null,k=null,L=null,F=null,U=null,y=null,b=new Tt(0,0,0),$=0,H=!1,j=null,ee=null,W=null,O=null,ie=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,J=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(Y)[1]),K=J>=1):Y.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),K=J>=2);let V=null,I={};const Q=s.getParameter(s.SCISSOR_BOX),we=s.getParameter(s.VIEWPORT),ne=new sn().fromArray(Q),ge=new sn().fromArray(we);function Me(B,me,ce,Ue){const Re=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(B,Fe),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let it=0;it<ce;it++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(me,0,s.RGBA,1,1,Ue,0,s.RGBA,s.UNSIGNED_BYTE,Re):s.texImage2D(me+it,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Re);return Fe}const De={};De[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),De[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),De[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),Se(s.DEPTH_TEST),u.setFunc(oo),St(!1),At(fm),Se(s.CULL_FACE),pt(la);function Se(B){S[B]!==!0&&(s.enable(B),S[B]=!0)}function te(B){S[B]!==!1&&(s.disable(B),S[B]=!1)}function Ae(B,me){return v[B]!==me?(s.bindFramebuffer(B,me),v[B]=me,B===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=me),B===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=me),!0):!1}function Ee(B,me){let ce=w,Ue=!1;if(B){ce=x.get(me),ce===void 0&&(ce=[],x.set(me,ce));const Re=B.textures;if(ce.length!==Re.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,it=Re.length;Fe<it;Fe++)ce[Fe]=s.COLOR_ATTACHMENT0+Fe;ce.length=Re.length,Ue=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,Ue=!0);Ue&&s.drawBuffers(ce)}function Be(B){return P!==B?(s.useProgram(B),P=B,!0):!1}const Ie={[sa]:s.FUNC_ADD,[bv]:s.FUNC_SUBTRACT,[Cv]:s.FUNC_REVERSE_SUBTRACT};Ie[Pv]=s.MIN,Ie[Nv]=s.MAX;const Ke={[Lv]:s.ZERO,[Dv]:s.ONE,[Iv]:s.SRC_COLOR,[wg]:s.SRC_ALPHA,[zv]:s.SRC_ALPHA_SATURATE,[kv]:s.DST_COLOR,[Fv]:s.DST_ALPHA,[Uv]:s.ONE_MINUS_SRC_COLOR,[Tg]:s.ONE_MINUS_SRC_ALPHA,[Bv]:s.ONE_MINUS_DST_COLOR,[Ov]:s.ONE_MINUS_DST_ALPHA,[Hv]:s.CONSTANT_COLOR,[Gv]:s.ONE_MINUS_CONSTANT_COLOR,[Vv]:s.CONSTANT_ALPHA,[Wv]:s.ONE_MINUS_CONSTANT_ALPHA};function pt(B,me,ce,Ue,Re,Fe,it,gt,Pe,st){if(B===la){_===!0&&(te(s.BLEND),_=!1);return}if(_===!1&&(Se(s.BLEND),_=!0),B!==Rv){if(B!==g||st!==H){if((C!==sa||F!==sa)&&(s.blendEquation(s.FUNC_ADD),C=sa,F=sa),st)switch(B){case ao:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hm:s.blendFunc(s.ONE,s.ONE);break;case pm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Gt("WebGLState: Invalid blending: ",B);break}else switch(B){case ao:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hm:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case pm:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mm:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",B);break}k=null,L=null,U=null,y=null,b.set(0,0,0),$=0,g=B,H=st}return}Re=Re||me,Fe=Fe||ce,it=it||Ue,(me!==C||Re!==F)&&(s.blendEquationSeparate(Ie[me],Ie[Re]),C=me,F=Re),(ce!==k||Ue!==L||Fe!==U||it!==y)&&(s.blendFuncSeparate(Ke[ce],Ke[Ue],Ke[Fe],Ke[it]),k=ce,L=Ue,U=Fe,y=it),(gt.equals(b)===!1||Pe!==$)&&(s.blendColor(gt.r,gt.g,gt.b,Pe),b.copy(gt),$=Pe),g=B,H=!1}function Mt(B,me){B.side===Mi?te(s.CULL_FACE):Se(s.CULL_FACE);let ce=B.side===ti;me&&(ce=!ce),St(ce),B.blending===ao&&B.transparent===!1?pt(la):pt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),l.setMask(B.colorWrite);const Ue=B.stencilWrite;f.setTest(Ue),Ue&&(f.setMask(B.stencilWriteMask),f.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),f.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),kt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):te(s.SAMPLE_ALPHA_TO_COVERAGE)}function St(B){j!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),j=B)}function At(B){B!==Tv?(Se(s.CULL_FACE),B!==ee&&(B===fm?s.cullFace(s.BACK):B===Av?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):te(s.CULL_FACE),ee=B}function un(B){B!==W&&(K&&s.lineWidth(B),W=B)}function kt(B,me,ce){B?(Se(s.POLYGON_OFFSET_FILL),(O!==me||ie!==ce)&&(O=me,ie=ce,u.getReversed()&&(me=-me,ce=-ce),s.polygonOffset(me,ce))):te(s.POLYGON_OFFSET_FILL)}function Pt(B){B?Se(s.SCISSOR_TEST):te(s.SCISSOR_TEST)}function Yt(B){B===void 0&&(B=s.TEXTURE0+q-1),V!==B&&(s.activeTexture(B),V=B)}function Ve(B,me,ce){ce===void 0&&(V===null?ce=s.TEXTURE0+q-1:ce=V);let Ue=I[ce];Ue===void 0&&(Ue={type:void 0,texture:void 0},I[ce]=Ue),(Ue.type!==B||Ue.texture!==me)&&(V!==ce&&(s.activeTexture(ce),V=ce),s.bindTexture(B,me||De[B]),Ue.type=B,Ue.texture=me)}function N(){const B=I[V];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function $e(){try{s.compressedTexImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function ft(){try{s.texSubImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function xe(){try{s.texSubImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function lt(){try{s.compressedTexSubImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function ke(){try{s.compressedTexSubImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function ze(){try{s.texStorage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function D(){try{s.texStorage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function T(){try{s.texImage2D(...arguments)}catch(B){Gt("WebGLState:",B)}}function re(){try{s.texImage3D(...arguments)}catch(B){Gt("WebGLState:",B)}}function Te(B){return M[B]!==void 0?M[B]:s.getParameter(B)}function _e(B,me){M[B]!==me&&(s.pixelStorei(B,me),M[B]=me)}function ve(B){ne.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),ne.copy(B))}function ye(B){ge.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),ge.copy(B))}function le(B,me){let ce=h.get(me);ce===void 0&&(ce=new WeakMap,h.set(me,ce));let Ue=ce.get(B);Ue===void 0&&(Ue=s.getUniformBlockIndex(me,B.name),s.uniformBlockBinding(me,Ue,Ue),ce.set(B,Ue))}function he(B,me,ce){const Re=h.get(me).get(B);p[Re]!==ce&&(s.bindBufferBase(s.UNIFORM_BUFFER,Re,ce),p[Re]=ce)}function Ne(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),S={},M={},V=null,I={},v={},p={},x=new WeakMap,w=[],P=null,_=!1,g=null,C=null,k=null,L=null,F=null,U=null,y=null,b=new Tt(0,0,0),$=0,H=!1,j=null,ee=null,W=null,O=null,ie=null,ne.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:Se,disable:te,bindFramebuffer:Ae,drawBuffers:Ee,useProgram:Be,setBlending:pt,setMaterial:Mt,setFlipSided:St,setCullFace:At,setLineWidth:un,setPolygonOffset:kt,setScissorTest:Pt,activeTexture:Yt,bindTexture:Ve,unbindTexture:N,compressedTexImage2D:ct,compressedTexImage3D:$e,texImage2D:T,texImage3D:re,pixelStorei:_e,getParameter:Te,updateUBOMapping:le,uniformBlockBinding:he,texStorage2D:ze,texStorage3D:D,texSubImage2D:ft,texSubImage3D:xe,compressedTexSubImage2D:lt,compressedTexSubImage3D:ke,scissor:ve,viewport:ye,reset:Ne}}function N1(s,e,t,r,o,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xt,S=new WeakMap,M=new Set;let v;const x=new WeakMap,w=new Set,P=new FinalizationRegistry(D=>w.delete(D));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,T){return _?new OffscreenCanvas(D,T):Ql("canvas")}function C(D,T,re){let Te=1;const _e=ze(D);if((_e.width>re||_e.height>re)&&(Te=re/Math.max(_e.width,_e.height)),Te<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ve=Math.floor(Te*_e.width),ye=Math.floor(Te*_e.height);v===void 0&&(v=g(ve,ye));const le=T?g(ve,ye):v;return le.width=ve,le.height=ye,le.getContext("2d").drawImage(D,0,0,ve,ye),vt("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+ve+"x"+ye+")."),le}else return"data"in D&&vt("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),D;return D}function k(D){return D.generateMipmaps}function L(D){s.generateMipmap(D)}function F(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function U(D,T,re,Te,_e,ve=!1){if(D!==null){if(s[D]!==void 0)return s[D];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ye;Te&&(ye=e.get("EXT_texture_norm16"),ye||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=T;if(T===s.RED&&(re===s.FLOAT&&(le=s.R32F),re===s.HALF_FLOAT&&(le=s.R16F),re===s.UNSIGNED_BYTE&&(le=s.R8),re===s.UNSIGNED_SHORT&&ye&&(le=ye.R16_EXT),re===s.SHORT&&ye&&(le=ye.R16_SNORM_EXT)),T===s.RED_INTEGER&&(re===s.UNSIGNED_BYTE&&(le=s.R8UI),re===s.UNSIGNED_SHORT&&(le=s.R16UI),re===s.UNSIGNED_INT&&(le=s.R32UI),re===s.BYTE&&(le=s.R8I),re===s.SHORT&&(le=s.R16I),re===s.INT&&(le=s.R32I)),T===s.RG&&(re===s.FLOAT&&(le=s.RG32F),re===s.HALF_FLOAT&&(le=s.RG16F),re===s.UNSIGNED_BYTE&&(le=s.RG8),re===s.UNSIGNED_SHORT&&ye&&(le=ye.RG16_EXT),re===s.SHORT&&ye&&(le=ye.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(re===s.UNSIGNED_BYTE&&(le=s.RG8UI),re===s.UNSIGNED_SHORT&&(le=s.RG16UI),re===s.UNSIGNED_INT&&(le=s.RG32UI),re===s.BYTE&&(le=s.RG8I),re===s.SHORT&&(le=s.RG16I),re===s.INT&&(le=s.RG32I)),T===s.RGB_INTEGER&&(re===s.UNSIGNED_BYTE&&(le=s.RGB8UI),re===s.UNSIGNED_SHORT&&(le=s.RGB16UI),re===s.UNSIGNED_INT&&(le=s.RGB32UI),re===s.BYTE&&(le=s.RGB8I),re===s.SHORT&&(le=s.RGB16I),re===s.INT&&(le=s.RGB32I)),T===s.RGBA_INTEGER&&(re===s.UNSIGNED_BYTE&&(le=s.RGBA8UI),re===s.UNSIGNED_SHORT&&(le=s.RGBA16UI),re===s.UNSIGNED_INT&&(le=s.RGBA32UI),re===s.BYTE&&(le=s.RGBA8I),re===s.SHORT&&(le=s.RGBA16I),re===s.INT&&(le=s.RGBA32I)),T===s.RGB&&(re===s.UNSIGNED_SHORT&&ye&&(le=ye.RGB16_EXT),re===s.SHORT&&ye&&(le=ye.RGB16_SNORM_EXT),re===s.UNSIGNED_INT_5_9_9_9_REV&&(le=s.RGB9_E5),re===s.UNSIGNED_INT_10F_11F_11F_REV&&(le=s.R11F_G11F_B10F)),T===s.RGBA){const he=ve?Jl:Ut.getTransfer(_e);re===s.FLOAT&&(le=s.RGBA32F),re===s.HALF_FLOAT&&(le=s.RGBA16F),re===s.UNSIGNED_BYTE&&(le=he===Xt?s.SRGB8_ALPHA8:s.RGBA8),re===s.UNSIGNED_SHORT&&ye&&(le=ye.RGBA16_EXT),re===s.SHORT&&ye&&(le=ye.RGBA16_SNORM_EXT),re===s.UNSIGNED_SHORT_4_4_4_4&&(le=s.RGBA4),re===s.UNSIGNED_SHORT_5_5_5_1&&(le=s.RGB5_A1)}return(le===s.R16F||le===s.R32F||le===s.RG16F||le===s.RG32F||le===s.RGBA16F||le===s.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function y(D,T){let re;return D?T===null||T===Ji||T===da?re=s.DEPTH24_STENCIL8:T===Fi?re=s.DEPTH32F_STENCIL8:T===co&&(re=s.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ji||T===da?re=s.DEPTH_COMPONENT24:T===Fi?re=s.DEPTH_COMPONENT32F:T===co&&(re=s.DEPTH_COMPONENT16),re}function b(D,T){return k(D)===!0||D.isFramebufferTexture&&D.minFilter!==Pn&&D.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function $(D){const T=new WeakRef(D);r.get(D).__ref=T,w.add(T),P.register(D,T,T)}function H(D){const T=r.get(D).__ref;T!==void 0&&(w.delete(T),P.unregister(T))}function j(D){W(D.target)}function ee(D){O(D.target)}function W(D){D.removeEventListener("dispose",j),H(D),q(D),D.isVideoTexture&&S.delete(D),D.isHTMLTexture&&M.delete(D)}function O(D){D.removeEventListener("dispose",ee),H(D),J(D)}function ie(){for(const D of w){const T=D.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):W(T))}w.clear(),M.clear()}function q(D){const T=r.get(D);if(T.__webglInit===void 0)return;const re=D.source,Te=x.get(re);if(Te){const _e=Te[T.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&K(D),Object.keys(Te).length===0&&x.delete(re)}r.remove(D)}function K(D){const T=r.get(D);s.deleteTexture(T.__webglTexture);const re=D.source,Te=x.get(re);delete Te[T.__cacheKey],u.memory.textures--}function J(D){const T=r.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();const re=D.depthTexture;if(re&&re.renderTarget===D&&W(re),D.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(T.__webglFramebuffer[_e]))for(let ve=0;ve<T.__webglFramebuffer[_e].length;ve++)s.deleteFramebuffer(T.__webglFramebuffer[_e][ve]);else s.deleteFramebuffer(T.__webglFramebuffer[_e]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[_e])}else{if(Array.isArray(T.__webglFramebuffer))for(let _e=0;_e<T.__webglFramebuffer.length;_e++)s.deleteFramebuffer(T.__webglFramebuffer[_e]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _e=0;_e<T.__webglColorRenderbuffer.length;_e++)T.__webglColorRenderbuffer[_e]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[_e]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Te=D.textures;for(let _e=0,ve=Te.length;_e<ve;_e++){const ye=r.get(Te[_e]);ye.__webglTexture&&(s.deleteTexture(ye.__webglTexture),u.memory.textures--),r.remove(Te[_e])}r.remove(D)}let Y=0;function V(){Y=0}function I(){return Y}function Q(D){Y=D}function we(){const D=Y;return D>=o.maxTextures&&vt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,D}function ne(D){const T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function ge(D,T){const re=r.get(D);if(D.isVideoTexture&&lt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&re.__version!==D.version){const Te=D.image;if(Te===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(Te.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(re,D,T);return}}else D.isExternalTexture&&(re.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,re.__webglTexture,s.TEXTURE0+T)}function Me(D,T){const re=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&re.__version!==D.version){Mt(re,D,T);return}else D.isExternalTexture&&(re.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,re.__webglTexture,s.TEXTURE0+T)}function De(D,T){const re=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&re.__version!==D.version){Mt(re,D,T);return}t.bindTexture(s.TEXTURE_3D,re.__webglTexture,s.TEXTURE0+T)}function Se(D,T){const re=r.get(D);if(D.version>0&&re.__version!==D.version){St(re,D,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,re.__webglTexture,s.TEXTURE0+T)}const te={[bd]:s.REPEAT,[_r]:s.CLAMP_TO_EDGE,[Cd]:s.MIRRORED_REPEAT},Ae={[Pn]:s.NEAREST,[Yv]:s.NEAREST_MIPMAP_NEAREST,[ml]:s.NEAREST_MIPMAP_LINEAR,[Xn]:s.LINEAR,[ju]:s.LINEAR_MIPMAP_NEAREST,[Xr]:s.LINEAR_MIPMAP_LINEAR},Ee={[Zv]:s.NEVER,[Vg]:s.ALWAYS,[Jv]:s.LESS,[Hg]:s.LEQUAL,[Qv]:s.EQUAL,[Gg]:s.GEQUAL,[ex]:s.GREATER,[tx]:s.NOTEQUAL};function Be(D,T){if(T.type===Fi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===ju||T.magFilter===ml||T.magFilter===Xr||T.minFilter===Xn||T.minFilter===ju||T.minFilter===ml||T.minFilter===Xr)&&vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,te[T.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,te[T.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,te[T.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Ae[T.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Ae[T.minFilter]),T.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pn||T.minFilter!==ml&&T.minFilter!==Xr||T.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Ie(D,T){let re=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",j),$(T));const Te=T.source;let _e=x.get(Te);_e===void 0&&(_e={},x.set(Te,_e));const ve=ne(T);if(ve!==D.__cacheKey){_e[ve]===void 0&&(_e[ve]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,re=!0),_e[ve].usedTimes++;const ye=_e[D.__cacheKey];ye!==void 0&&(_e[D.__cacheKey].usedTimes--,ye.usedTimes===0&&K(T)),D.__cacheKey=ve,D.__webglTexture=_e[ve].texture}return re}function Ke(D,T,re){return Math.floor(Math.floor(D/re)/T)}function pt(D,T,re,Te){const ve=D.updateRanges;if(ve.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,re,Te,T.data);else{ve.sort((B,me)=>B.start-me.start);let ye=0;for(let B=1;B<ve.length;B++){const me=ve[ye],ce=ve[B],Ue=me.start+me.count,Re=Ke(ce.start,T.width,4),Fe=Ke(me.start,T.width,4);ce.start<=Ue+1&&Re===Fe&&Ke(ce.start+ce.count-1,T.width,4)===Re?me.count=Math.max(me.count,ce.start+ce.count-me.start):(++ye,ve[ye]=ce)}ve.length=ye+1;const le=t.getParameter(s.UNPACK_ROW_LENGTH),he=t.getParameter(s.UNPACK_SKIP_PIXELS),Ne=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let B=0,me=ve.length;B<me;B++){const ce=ve[B],Ue=Math.floor(ce.start/4),Re=Math.ceil(ce.count/4),Fe=Ue%T.width,it=Math.floor(Ue/T.width),gt=Re,Pe=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(s.UNPACK_SKIP_ROWS,it),t.texSubImage2D(s.TEXTURE_2D,0,Fe,it,gt,Pe,re,Te,T.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,le),t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ne)}}function Mt(D,T,re){let Te=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Te=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Te=s.TEXTURE_3D);const _e=Ie(D,T),ve=T.source;t.bindTexture(Te,D.__webglTexture,s.TEXTURE0+re);const ye=r.get(ve);if(ve.version!==ye.__version||_e===!0){if(t.activeTexture(s.TEXTURE0+re),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Pe=Ut.getPrimaries(Ut.workingColorSpace),st=T.colorSpace===jr?null:Ut.getPrimaries(T.colorSpace),mt=T.colorSpace===jr||Pe===st?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let he=C(T.image,!1,o.maxTextureSize);he=ke(T,he);const Ne=l.convert(T.format,T.colorSpace),B=l.convert(T.type);let me=U(T.internalFormat,Ne,B,T.normalized,T.colorSpace,T.isVideoTexture);Be(Te,T);let ce;const Ue=T.mipmaps,Re=T.isVideoTexture!==!0,Fe=ye.__version===void 0||_e===!0,it=ve.dataReady,gt=b(T,he);if(T.isDepthTexture)me=y(T.format===Yr,T.type),Fe&&(Re?t.texStorage2D(s.TEXTURE_2D,1,me,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,me,he.width,he.height,0,Ne,B,null));else if(T.isDataTexture)if(Ue.length>0){Re&&Fe&&t.texStorage2D(s.TEXTURE_2D,gt,me,Ue[0].width,Ue[0].height);for(let Pe=0,st=Ue.length;Pe<st;Pe++)ce=Ue[Pe],Re?it&&t.texSubImage2D(s.TEXTURE_2D,Pe,0,0,ce.width,ce.height,Ne,B,ce.data):t.texImage2D(s.TEXTURE_2D,Pe,me,ce.width,ce.height,0,Ne,B,ce.data);T.generateMipmaps=!1}else Re?(Fe&&t.texStorage2D(s.TEXTURE_2D,gt,me,he.width,he.height),it&&pt(T,he,Ne,B)):t.texImage2D(s.TEXTURE_2D,0,me,he.width,he.height,0,Ne,B,he.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,gt,me,Ue[0].width,Ue[0].height,he.depth);for(let Pe=0,st=Ue.length;Pe<st;Pe++)if(ce=Ue[Pe],T.format!==Oi)if(Ne!==null)if(Re){if(it)if(T.layerUpdates.size>0){const mt=Xm(ce.width,ce.height,T.format,T.type);for(const We of T.layerUpdates){const Rt=ce.data.subarray(We*mt/ce.data.BYTES_PER_ELEMENT,(We+1)*mt/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Pe,0,0,We,ce.width,ce.height,1,Ne,Rt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Pe,0,0,0,ce.width,ce.height,he.depth,Ne,ce.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Pe,me,ce.width,ce.height,he.depth,0,ce.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?it&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Pe,0,0,0,ce.width,ce.height,he.depth,Ne,B,ce.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Pe,me,ce.width,ce.height,he.depth,0,Ne,B,ce.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Re&&Fe&&t.texStorage2D(s.TEXTURE_2D,gt,me,Ue[0].width,Ue[0].height);for(let Pe=0,st=Ue.length;Pe<st;Pe++)ce=Ue[Pe],T.format!==Oi?Ne!==null?Re?it&&t.compressedTexSubImage2D(s.TEXTURE_2D,Pe,0,0,ce.width,ce.height,Ne,ce.data):t.compressedTexImage2D(s.TEXTURE_2D,Pe,me,ce.width,ce.height,0,ce.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?it&&t.texSubImage2D(s.TEXTURE_2D,Pe,0,0,ce.width,ce.height,Ne,B,ce.data):t.texImage2D(s.TEXTURE_2D,Pe,me,ce.width,ce.height,0,Ne,B,ce.data)}else if(T.isDataArrayTexture)if(Re){if(Fe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,gt,me,he.width,he.height,he.depth),it)if(T.layerUpdates.size>0){const Pe=Xm(he.width,he.height,T.format,T.type);for(const st of T.layerUpdates){const mt=he.data.subarray(st*Pe/he.data.BYTES_PER_ELEMENT,(st+1)*Pe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,st,he.width,he.height,1,Ne,B,mt)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ne,B,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,me,he.width,he.height,he.depth,0,Ne,B,he.data);else if(T.isData3DTexture)Re?(Fe&&t.texStorage3D(s.TEXTURE_3D,gt,me,he.width,he.height,he.depth),it&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ne,B,he.data)):t.texImage3D(s.TEXTURE_3D,0,me,he.width,he.height,he.depth,0,Ne,B,he.data);else if(T.isFramebufferTexture){if(Fe)if(Re)t.texStorage2D(s.TEXTURE_2D,gt,me,he.width,he.height);else{let Pe=he.width,st=he.height;for(let mt=0;mt<gt;mt++)t.texImage2D(s.TEXTURE_2D,mt,me,Pe,st,0,Ne,B,null),Pe>>=1,st>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){const Pe=s.canvas;if(Pe.hasAttribute("layoutsubtree")||Pe.setAttribute("layoutsubtree","true"),he.parentNode!==Pe){Pe.appendChild(he),M.add(T),Pe.onpaint=st=>{const mt=st.changedElements;for(const We of M)mt.includes(We.image)&&(We.needsUpdate=!0)},Pe.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,he);else{const mt=s.RGBA,We=s.RGBA,Rt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,mt,We,Rt,he)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Re&&Fe){const Pe=ze(Ue[0]);t.texStorage2D(s.TEXTURE_2D,gt,me,Pe.width,Pe.height)}for(let Pe=0,st=Ue.length;Pe<st;Pe++)ce=Ue[Pe],Re?it&&t.texSubImage2D(s.TEXTURE_2D,Pe,0,0,Ne,B,ce):t.texImage2D(s.TEXTURE_2D,Pe,me,Ne,B,ce);T.generateMipmaps=!1}else if(Re){if(Fe){const Pe=ze(he);t.texStorage2D(s.TEXTURE_2D,gt,me,Pe.width,Pe.height)}it&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ne,B,he)}else t.texImage2D(s.TEXTURE_2D,0,me,Ne,B,he);k(T)&&T.mipmapsAutoUpdate===!0&&L(Te),ye.__version=ve.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function St(D,T,re){if(T.image.length!==6)return;const Te=Ie(D,T),_e=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+re);const ve=r.get(_e);if(_e.version!==ve.__version||Te===!0){t.activeTexture(s.TEXTURE0+re);const ye=Ut.getPrimaries(Ut.workingColorSpace),le=T.colorSpace===jr?null:Ut.getPrimaries(T.colorSpace),he=T.colorSpace===jr||ye===le?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Ne=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,me=[];for(let We=0;We<6;We++)!Ne&&!B?me[We]=C(T.image[We],!0,o.maxCubemapSize):me[We]=B?T.image[We].image:T.image[We],me[We]=ke(T,me[We]);const ce=me[0],Ue=l.convert(T.format,T.colorSpace),Re=l.convert(T.type);let Fe=U(T.internalFormat,Ue,Re,T.normalized,T.colorSpace);const it=T.isVideoTexture!==!0,gt=ve.__version===void 0||Te===!0,Pe=_e.dataReady;let st=b(T,ce);Be(s.TEXTURE_CUBE_MAP,T);let mt;if(T.isDepthTexture){if(Fe=y(T.format===Yr,T.type),gt)if(it)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Fe,ce.width,ce.height);else for(let We=0;We<6;We++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Fe,ce.width,ce.height,0,Ue,Re,null)}else if(Ne){it&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,st,Fe,ce.width,ce.height);for(let We=0;We<6;We++){mt=me[We].mipmaps;for(let Rt=0;Rt<mt.length;Rt++){const Wt=mt[Rt];T.format!==Oi?Ue!==null?it?Pe&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Rt,0,0,Wt.width,Wt.height,Ue,Wt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Rt,Fe,Wt.width,Wt.height,0,Wt.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Rt,0,0,Wt.width,Wt.height,Ue,Re,Wt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Rt,Fe,Wt.width,Wt.height,0,Ue,Re,Wt.data)}}}else{if(mt=T.mipmaps,it&&gt){mt.length>0&&st++;const We=ze(me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,st,Fe,We.width,We.height)}for(let We=0;We<6;We++)if(B){it?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,me[We].width,me[We].height,Ue,Re,me[We].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Fe,me[We].width,me[We].height,0,Ue,Re,me[We].data);for(let Rt=0;Rt<mt.length;Rt++){const _n=mt[Rt].image[We].image;it?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Rt+1,0,0,_n.width,_n.height,Ue,Re,_n.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Rt+1,Fe,_n.width,_n.height,0,Ue,Re,_n.data)}}else{it?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,0,0,Ue,Re,me[We]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,0,Fe,Ue,Re,me[We]);for(let Rt=0;Rt<mt.length;Rt++){const Wt=mt[Rt];it?Pe&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Rt+1,0,0,Ue,Re,Wt.image[We]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+We,Rt+1,Fe,Ue,Re,Wt.image[We])}}}k(T)&&T.mipmapsAutoUpdate===!0&&L(s.TEXTURE_CUBE_MAP),ve.__version=_e.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function At(D,T,re,Te,_e,ve){const ye=l.convert(re.format,re.colorSpace),le=l.convert(re.type),he=U(re.internalFormat,ye,le,re.normalized,re.colorSpace),Ne=r.get(T),B=r.get(re);if(B.__renderTarget=T,!Ne.__hasExternalTextures){const me=Math.max(1,T.width>>ve),ce=Math.max(1,T.height>>ve);_e===s.TEXTURE_3D||_e===s.TEXTURE_2D_ARRAY?t.texImage3D(_e,ve,he,me,ce,T.depth,0,ye,le,null):t.texImage2D(_e,ve,he,me,ce,0,ye,le,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),xe(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,_e,B.__webglTexture,0,ft(T)):(_e===s.TEXTURE_2D||_e>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Te,_e,B.__webglTexture,ve),t.bindFramebuffer(s.FRAMEBUFFER,null)}function un(D,T,re){if(s.bindRenderbuffer(s.RENDERBUFFER,D),T.depthBuffer){const Te=T.depthTexture,_e=Te&&Te.isDepthTexture?Te.type:null,ve=y(T.stencilBuffer,_e),ye=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;xe(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft(T),ve,T.width,T.height):re?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft(T),ve,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ve,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,D)}else{const Te=T.textures;for(let _e=0;_e<Te.length;_e++){const ve=Te[_e],ye=l.convert(ve.format,ve.colorSpace),le=l.convert(ve.type),he=U(ve.internalFormat,ye,le,ve.normalized,ve.colorSpace);xe(T)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ft(T),he,T.width,T.height):re?s.renderbufferStorageMultisample(s.RENDERBUFFER,ft(T),he,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,he,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function kt(D,T,re){const Te=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _e=r.get(T.depthTexture);_e.__renderTarget=T;const ve=Te?T.depthTexture.image[0]:T.depthTexture.image;(!_e.__webglTexture||ve.width!==T.width||ve.height!==T.height)&&(ve.width=T.width,ve.height=T.height,T.depthTexture.needsUpdate=!0),Te?Se(T.depthTexture,0):ge(T.depthTexture,0);const ye=_e.__webglTexture,le=ft(T),he=Te?s.TEXTURE_CUBE_MAP_POSITIVE_X+re:s.TEXTURE_2D,Ne=T.depthTexture.format===Yr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Kr)xe(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,he,ye,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,he,ye,0);else if(T.depthTexture.format===Yr)xe(T)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ne,he,ye,0,le):s.framebufferTexture2D(s.FRAMEBUFFER,Ne,he,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(D){const T=r.get(D),re=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){const Te=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Te){const _e=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Te.removeEventListener("dispose",_e)};Te.addEventListener("dispose",_e),T.__depthDisposeCallback=_e}T.__boundDepthTexture=Te}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(re)for(let Te=0;Te<6;Te++)kt(T.__webglFramebuffer[Te],D,Te);else D.texture.mipmaps.length>0?kt(T.__webglFramebuffer[0],D,0):kt(T.__webglFramebuffer,D,0);else if(re){T.__webglDepthbuffer=[];for(let Te=0;Te<6;Te++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Te]),T.__webglDepthbuffer[Te]===void 0)T.__webglDepthbuffer[Te]=s.createRenderbuffer(),un(T.__webglDepthbuffer[Te],D,!1);else{const _e=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer[Te];s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,ve)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),un(T.__webglDepthbuffer,D,!1);else{const _e=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,_e,s.RENDERBUFFER,ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Yt(D,T,re){const Te=r.get(D);T!==void 0&&At(Te.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),re!==void 0&&Pt(D)}function Ve(D){const T=D.texture,re=r.get(D),Te=r.get(T);D.addEventListener("dispose",ee),$(D);const _e=D.textures,ve=D.isWebGLCubeRenderTarget===!0,ye=_e.length>1;if(ye||(Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture()),Te.__version=T.version,u.memory.textures++),ve){re.__webglFramebuffer=[];for(let le=0;le<6;le++)if(T.mipmaps.length>0){re.__webglFramebuffer[le]=[];for(let he=0;he<T.mipmaps.length;he++)re.__webglFramebuffer[le][he]=s.createFramebuffer()}else re.__webglFramebuffer[le]=s.createFramebuffer()}else{if(T.mipmaps.length>0){re.__webglFramebuffer=[];for(let le=0;le<T.mipmaps.length;le++)re.__webglFramebuffer[le]=s.createFramebuffer()}else re.__webglFramebuffer=s.createFramebuffer();if(ye)for(let le=0,he=_e.length;le<he;le++){const Ne=r.get(_e[le]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=s.createTexture(),u.memory.textures++)}if(D.samples>0&&xe(D)===!1){re.__webglMultisampledFramebuffer=s.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let le=0;le<_e.length;le++){const he=_e[le];re.__webglColorRenderbuffer[le]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,re.__webglColorRenderbuffer[le]);const Ne=l.convert(he.format,he.colorSpace),B=l.convert(he.type),me=U(he.internalFormat,Ne,B,he.normalized,he.colorSpace,D.isXRRenderTarget===!0),ce=ft(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,ce,me,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+le,s.RENDERBUFFER,re.__webglColorRenderbuffer[le])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(re.__webglDepthRenderbuffer=s.createRenderbuffer(),un(re.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ve){t.bindTexture(s.TEXTURE_CUBE_MAP,Te.__webglTexture),Be(s.TEXTURE_CUBE_MAP,T);for(let le=0;le<6;le++)if(T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)At(re.__webglFramebuffer[le][he],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,he);else At(re.__webglFramebuffer[le],D,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);k(T)?L(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let le=0,he=_e.length;le<he;le++){const Ne=_e[le],B=r.get(Ne);let me=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(me=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,B.__webglTexture),Be(me,Ne),At(re.__webglFramebuffer,D,Ne,s.COLOR_ATTACHMENT0+le,me,0),k(Ne)&&L(me)}t.unbindTexture()}else{let le=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(le=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,Te.__webglTexture),Be(le,T),T.mipmaps.length>0)for(let he=0;he<T.mipmaps.length;he++)At(re.__webglFramebuffer[he],D,T,s.COLOR_ATTACHMENT0,le,he);else At(re.__webglFramebuffer,D,T,s.COLOR_ATTACHMENT0,le,0);k(T)?L(le):T.mipmaps.length>0&&s.texParameteri(le,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Pt(D)}function N(D){const T=D.textures;for(let re=0,Te=T.length;re<Te;re++){const _e=T[re];if(k(_e)&&_e.mipmapsAutoUpdate===!0){const ve=F(D),ye=r.get(_e).__webglTexture;t.bindTexture(ve,ye),L(ve),t.unbindTexture()}}}const ct=[];function $e(D){if(D.samples>0){if(xe(D)===!1){const T=D.textures,re=D.width,Te=D.height;let _e=s.COLOR_BUFFER_BIT;const ve=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=r.get(D),le=T.length>1;if(le)for(let Ne=0;Ne<T.length;Ne++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ne=0;Ne<T.length;Ne++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(_e|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(_e|=s.STENCIL_BUFFER_BIT)),le){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ne]);const B=r.get(T[Ne]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,B,0)}s.blitFramebuffer(0,0,re,Te,0,0,re,Te,_e,s.NEAREST),p===!0&&(ct.length=0,ct.push(s.COLOR_ATTACHMENT0+Ne),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ct.push(ve),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),le)for(let Ne=0;Ne<T.length;Ne++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ne]);const B=r.get(T[Ne]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ne,s.TEXTURE_2D,B,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&p){const T=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ft(D){return Math.min(o.maxSamples,D.samples)}function xe(D){const T=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(D){const T=u.render.frame;S.get(D)!==T&&(S.set(D,T),D.update())}function ke(D,T){const re=D.colorSpace,Te=D.format,_e=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||re!==Zl&&re!==jr&&(Ut.getTransfer(re)===Xt?(Te!==Oi||_e!==ui)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",re)),T}function ze(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=we,this.resetTextureUnits=V,this.getTextureUnits=I,this.setTextureUnits=Q,this.setTexture2D=ge,this.setTexture2DArray=Me,this.setTexture3D=De,this.setTextureCube=Se,this.rebindTextures=Yt,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=xe,this.dispose=ie}function L1(s,e){function t(r,o=jr){let l;const u=Ut.getTransfer(o);if(r===ui)return s.UNSIGNED_BYTE;if(r===xf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Sf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Og)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===kg)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Ug)return s.BYTE;if(r===Fg)return s.SHORT;if(r===co)return s.UNSIGNED_SHORT;if(r===vf)return s.INT;if(r===Ji)return s.UNSIGNED_INT;if(r===Fi)return s.FLOAT;if(r===Qi)return s.HALF_FLOAT;if(r===Bg)return s.ALPHA;if(r===zg)return s.RGB;if(r===Oi)return s.RGBA;if(r===Kr)return s.DEPTH_COMPONENT;if(r===Yr)return s.DEPTH_STENCIL;if(r===yf)return s.RED;if(r===Mf)return s.RED_INTEGER;if(r===Ss)return s.RG;if(r===Ef)return s.RG_INTEGER;if(r===wf)return s.RGBA_INTEGER;if(r===Gl||r===Vl||r===Wl||r===jl)if(u===Xt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Gl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Vl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Wl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Gl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Vl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Wl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===jl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pd||r===Nd||r===Ld||r===Dd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Pd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ld)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Id||r===Ud||r===Fd||r===Od||r===kd||r===Kl||r===Bd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Id||r===Ud)return u===Xt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Fd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===Od)return l.COMPRESSED_R11_EAC;if(r===kd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===Kl)return l.COMPRESSED_RG11_EAC;if(r===Bd)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===zd||r===Hd||r===Gd||r===Vd||r===Wd||r===jd||r===Xd||r===Yd||r===qd||r===Kd||r===$d||r===Zd||r===Jd||r===Qd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===zd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Gd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Vd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Wd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Xd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Kd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$d)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Jd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Qd)return u===Xt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ef||r===tf||r===nf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===ef)return u===Xt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===tf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===nf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rf||r===sf||r===$l||r===af)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===rf)return l.COMPRESSED_RED_RGTC1_EXT;if(r===sf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===$l)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===af)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===da?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const D1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I1=`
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

}`;class U1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new e0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new ys({vertexShader:D1,fragmentShader:I1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new vs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F1 extends Jr{constructor(e,t){super();const r=this;let o=null,l=1,u=null,f="local-floor",p=1,h=null,S=null,M=null,v=null,x=null,w=null;const P=typeof XRWebGLBinding<"u",_=new U1,g={},C=t.getContextAttributes();let k=null,L=null;const F=[],U=[],y=new xt;let b=null,$=null;const H=new Ii;H.viewport=new sn;const j=new Ii;j.viewport=new sn;const ee=[H,j],W=new Yx;let O=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ge=F[ne];return ge===void 0&&(ge=new Qu,F[ne]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ne){let ge=F[ne];return ge===void 0&&(ge=new Qu,F[ne]=ge),ge.getGripSpace()},this.getHand=function(ne){let ge=F[ne];return ge===void 0&&(ge=new Qu,F[ne]=ge),ge.getHandSpace()};function q(ne){const ge=U.indexOf(ne.inputSource);if(ge===-1)return;const Me=F[ge];Me!==void 0&&(Me.update(ne.inputSource,ne.frame,h||u),Me.dispatchEvent({type:ne.type,data:ne.inputSource}))}function K(){o.removeEventListener("select",q),o.removeEventListener("selectstart",q),o.removeEventListener("selectend",q),o.removeEventListener("squeeze",q),o.removeEventListener("squeezestart",q),o.removeEventListener("squeezeend",q),o.removeEventListener("end",K),o.removeEventListener("inputsourceschange",J);for(let ne=0;ne<F.length;ne++){const ge=U[ne];ge!==null&&(U[ne]=null,F[ne].disconnect(ge))}O=null,ie=null,_.reset();for(const ne in g)delete g[ne];if(e.setRenderTarget(k),x=null,v=null,M=null,o=null,L=null,we.stop(),r.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),$!==null){const ne=$.camera;ne.fov=$.fov,ne.zoom=$.zoom,ne.updateProjectionMatrix(),$=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){l=ne,r.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){f=ne,r.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||u},this.setReferenceSpace=function(ne){h=ne},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return M===null&&P&&(M=new XRWebGLBinding(o,t)),M},this.getFrame=function(){return w},this.getSession=function(){return o},this.setSession=async function(ne){if(o=ne,o!==null){if(k=e.getRenderTarget(),o.addEventListener("select",q),o.addEventListener("selectstart",q),o.addEventListener("selectend",q),o.addEventListener("squeeze",q),o.addEventListener("squeezestart",q),o.addEventListener("squeezeend",q),o.addEventListener("end",K),o.addEventListener("inputsourceschange",J),C.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,De=null,Se=null;C.depth&&(Se=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=C.stencil?Yr:Kr,De=C.stencil?da:Ji);const te={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:l};M=this.getBinding(),v=M.createProjectionLayer(te),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),L=new Zi(v.textureWidth,v.textureHeight,{format:Oi,type:ui,depthTexture:new fa(v.textureWidth,v.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const Me={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(o,t,Me),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),L=new Zi(x.framebufferWidth,x.framebufferHeight,{format:Oi,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),h=null,u=await o.requestReferenceSpace(f),we.setContext(o),we.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function J(ne){for(let ge=0;ge<ne.removed.length;ge++){const Me=ne.removed[ge],De=U.indexOf(Me);De>=0&&(U[De]=null,F[De].disconnect(Me))}for(let ge=0;ge<ne.added.length;ge++){const Me=ne.added[ge];let De=U.indexOf(Me);if(De===-1){for(let te=0;te<F.length;te++)if(te>=U.length){U.push(Me),De=te;break}else if(U[te]===null){U[te]=Me,De=te;break}if(De===-1)break}const Se=F[De];Se&&Se.connect(Me)}}function Y(ne,ge){ge===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ge.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(o===null)return;let ge=ne.near,Me=ne.far;_.texture!==null&&(_.depthNear>0&&(ge=_.depthNear),_.depthFar>0&&(Me=_.depthFar)),W.near=j.near=H.near=ge,W.far=j.far=H.far=Me,(O!==W.near||ie!==W.far)&&(o.updateRenderState({depthNear:W.near,depthFar:W.far}),O=W.near,ie=W.far),W.layers.mask=ne.layers.mask|6,H.layers.mask=W.layers.mask&-5,j.layers.mask=W.layers.mask&-3;const De=ne.parent,Se=W.cameras;Y(W,De);for(let te=0;te<Se.length;te++)Y(Se[te],De);W.projectionMatrix.copy(H.projectionMatrix),W.projectionMatrixInverse.copy(H.projectionMatrixInverse),$===null&&ne.isPerspectiveCamera&&($={camera:ne,fov:ne.fov,zoom:ne.zoom}),V(ne,W,De)};function V(ne,ge,Me){Me===null?ne.matrix.copy(ge.matrixWorld):(ne.matrix.copy(Me.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ge.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ge.projectionMatrix),ne.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=lf*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(v===null&&x===null))return p},this.setFoveation=function(ne){p=ne,v!==null&&(v.fixedFoveation=ne),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ne)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(W)},this.getCameraTexture=function(ne){return g[ne]};let I=null;function Q(ne,ge){if(S=ge.getViewerPose(h||u),w=ge,S!==null){const Me=S.views;x!==null&&(e.setRenderTargetFramebuffer(L,x.framebuffer),e.setRenderTarget(L));let De=!1;Me.length!==W.cameras.length&&(W.cameras.length=0,De=!0);for(let Ee=0;Ee<Me.length;Ee++){const Be=Me[Ee];let Ie=null;if(x!==null)Ie=x.getViewport(Be);else{const pt=M.getViewSubImage(v,Be);Ie=pt.viewport,Ee===0&&(e.setRenderTargetTextures(L,pt.colorTexture,pt.depthStencilTexture),e.setRenderTarget(L))}let Ke=ee[Ee];Ke===void 0&&(Ke=new Ii,Ke.layers.enable(Ee),Ke.viewport=new sn,ee[Ee]=Ke),Ke.matrix.fromArray(Be.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Be.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Ee===0&&(W.matrix.copy(Ke.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),De===!0&&W.cameras.push(Ke)}const Se=o.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&P){M=r.getBinding();const Ee=M.getDepthInformation(Me[0]);Ee&&Ee.isValid&&Ee.texture&&_.init(Ee,o.renderState)}if(Se&&Se.includes("camera-access")&&P){e.state.unbindTexture(),M=r.getBinding();for(let Ee=0;Ee<Me.length;Ee++){const Be=Me[Ee].camera;if(Be){let Ie=g[Be];Ie||(Ie=new e0,g[Be]=Ie);const Ke=M.getCameraImage(Be);Ie.sourceTexture=Ke}}}}for(let Me=0;Me<F.length;Me++){const De=U[Me],Se=F[Me];De!==null&&Se!==void 0&&Se.update(De,ge,h||u)}I&&I(ne,ge),ge.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ge}),w=null}const we=new s0;we.setAnimationLoop(Q),this.setAnimationLoop=function(ne){I=ne},this.dispose=function(){}}}const O1=new Kt,m0=new yt;m0.set(-1,0,0,0,1,0,0,0,1);function k1(s,e){function t(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function r(_,g){g.color.getRGB(_.fogColor.value,t0(s)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function o(_,g,C,k,L){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?l(_,g):g.isMeshLambertMaterial?(l(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(l(_,g),M(_,g)):g.isMeshPhongMaterial?(l(_,g),S(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(l(_,g),v(_,g),g.isMeshPhysicalMaterial&&x(_,g,L)):g.isMeshMatcapMaterial?(l(_,g),w(_,g)):g.isMeshDepthMaterial?l(_,g):g.isMeshDistanceMaterial?(l(_,g),P(_,g)):g.isMeshNormalMaterial?l(_,g):g.isLineBasicMaterial?(u(_,g),g.isLineDashedMaterial&&f(_,g)):g.isPointsMaterial?p(_,g,C,k):g.isSpriteMaterial?h(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function l(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,t(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===ti&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,t(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===ti&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,t(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,t(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);const C=e.get(g),k=C.envMap,L=C.envMapRotation;k&&(_.envMap.value=k,_.envMapRotation.value.setFromMatrix4(O1.makeRotationFromEuler(L)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(m0),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,_.aoMapTransform))}function u(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform))}function f(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function p(_,g,C,k){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*C,_.scale.value=k*.5,g.map&&(_.map.value=g.map,t(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function h(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,t(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,t(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function S(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function M(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function v(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function x(_,g,C){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ti&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=C.texture,_.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,_.specularIntensityMapTransform))}function w(_,g){g.matcap&&(_.matcap.value=g.matcap)}function P(_,g){const C=e.get(g).light;_.referencePosition.value.setFromMatrixPosition(C.matrixWorld),_.nearDistance.value=C.shadow.camera.near,_.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function B1(s,e,t,r){let o={},l={};function u(C,k){const L=k.program;r.uniformBlockBinding(C,L,o[C.id])}function f(C,k){let L=o[C.id];L===void 0&&(w(C),L=p(C),o[C.id]=L,C.addEventListener("dispose",_));const F=k.program;r.updateUBOMapping(C,F);const U=e.render.frame;l[C.id]!==U&&(h(C),l[C.id]=U)}function p(C){const k=s.createBuffer(),L=C.__size,F=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,k),s.bufferData(s.UNIFORM_BUFFER,L,F),s.bindBuffer(s.UNIFORM_BUFFER,null),k}function h(C){const k=o[C.id],L=C.uniforms,F=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,k);for(let U=0,y=L.length;U<y;U++){const b=L[U];if(Array.isArray(b))for(let $=0,H=b.length;$<H;$++)S(b[$],U,$,F);else S(b,U,0,F)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function S(C,k,L,F){if(v(C,k,L,F)===!0){const U=C.__offset,y=C.value;if(Array.isArray(y)){let b=0;for(let $=0;$<y.length;$++){const H=y[$],j=P(H,!0);M(H,C.__data,b),b+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else M(y,C.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}function M(C,k,L){typeof C=="number"||typeof C=="boolean"?k[L]=C:C.isMatrix3?(k[L]=C.elements[0],k[L+1]=C.elements[1],k[L+2]=C.elements[2],k[L+3]=0,k[L+4]=C.elements[3],k[L+5]=C.elements[4],k[L+6]=C.elements[5],k[L+7]=0,k[L+8]=C.elements[6],k[L+9]=C.elements[7],k[L+10]=C.elements[8],k[L+11]=0):ArrayBuffer.isView(C)?k.set(C.subarray(0,k.length-L),L):C.toArray(k,L)}function v(C,k,L,F){const U=C.value,y=k+"_"+L;if(Array.isArray(U)){F[y]===void 0&&(F[y]=[]);const b=F[y];let $=!1;for(let H=0;H<U.length;H++)x(U[H],b,H)===!0&&($=!0);return $}return x(U,F,y)}function x(C,k,L){if(k[L]===void 0)return typeof C=="number"||typeof C=="boolean"?k[L]=C:ArrayBuffer.isView(C)?k[L]=C.slice():k[L]=C.clone(),!0;{const F=k[L];if(typeof C=="number"||typeof C=="boolean"){if(F!==C)return k[L]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(F.equals(C)===!1)return F.copy(C),!0}}return!1}function w(C){const k=C.uniforms;let L=0;const F=16;for(let y=0,b=k.length;y<b;y++){const $=Array.isArray(k[y])?k[y]:[k[y]];for(let H=0,j=$.length;H<j;H++){const ee=$[H],W=Array.isArray(ee.value)?ee.value:[ee.value],O=Array.isArray(k[y])||Array.isArray(ee.value);let ie=L;for(let K=0,J=W.length;K<J;K++){const Y=W[K],V=P(Y,O),I=L%F,Q=I%V.boundary,we=I+Q;L+=Q,we!==0&&F-we<V.storage&&(L+=F-we),K===0&&(ie=L),L+=V.storage}const q=ee.type==="int"?Int32Array:ee.type==="uint"?Uint32Array:Float32Array;ee.__data=new q((L-ie)/Float32Array.BYTES_PER_ELEMENT),ee.__offset=ie}}const U=L%F;return U>0&&(L+=F-U),C.__size=L,C.__cache={},this}function P(C,k){const L={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(L.boundary=4,L.storage=4):C.isVector2?(L.boundary=8,L.storage=8):C.isVector3||C.isColor?(L.boundary=16,L.storage=12):C.isVector4?(L.boundary=16,L.storage=16):C.isMatrix3?(L.boundary=16,L.storage=48):C.isMatrix4?(L.boundary=16,L.storage=64):C.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(L.boundary=16,L.storage=C.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",C),k===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function _(C){const k=C.target;k.removeEventListener("dispose",_),s.deleteBuffer(o[k.id]),delete o[k.id],delete l[k.id]}function g(){for(const C in o)s.deleteBuffer(o[C]);o={},l={}}return{bind:u,update:f,dispose:g}}const z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function H1(){return Ki===null&&(Ki=new Cf(z1,16,16,Ss,Qi),Ki.name="DFG_LUT",Ki.minFilter=Xn,Ki.magFilter=Xn,Ki.wrapS=_r,Ki.wrapT=_r,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class G1{constructor(e={}){const{canvas:t=rx(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:h=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:M=!1,reversedDepthBuffer:v=!1,outputBufferType:x=ui}=e;this.isWebGLRenderer=!0;let w;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=r.getContextAttributes().alpha}else w=u;const P=x,_=new Set([wf,Ef,Mf]),g=new Set([ui,Ji,co,da,xf,Sf]),C=new Uint32Array(4),k=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let F=null,U=null;const y=[],b=[];let $=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const H=this;let j=!1,ee=null,W=null,O=null,ie=null;this._outputColorSpace=yi;let q=0,K=0,J=null,Y=-1,V=null;const I=new sn,Q=new sn;let we=null;const ne=new Tt(0);let ge=0,Me=t.width,De=t.height,Se=1,te=null,Ae=null;const Ee=new sn(0,0,Me,De),Be=new sn(0,0,Me,De);let Ie=!1;const Ke=new fo,pt=new Pf;let Mt=!1,St=!1;const At=new Kt,un=new ae,kt=new sn,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Yt=!1;function Ve(){return J===null?Se:1}let N=r;function ct(R,G){return t.getContext(R,G)}let $e,ft,xe,lt,ke,ze,D,T,re,Te,_e,ve,ye,le,he,Ne,B,me,ce,Ue,Re,Fe,it;try{const R={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:h,powerPreference:S,failIfMajorPerformanceCaveat:M};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_f}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",We,!1),N===null){const G="webgl2";if(N=ct(G,R),N===null)throw ct(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(R){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),Gt("WebGLRenderer: "+R.message),R}function gt(){$e=new jM(N),$e.init(),Re=new L1(N,$e),ft=new IM(N,$e,e,Re),xe=new P1(N,$e),ft.reversedDepthBuffer&&v&&xe.buffers.depth.setReversed(!0),W=N.createFramebuffer(),O=N.createFramebuffer(),ie=N.createFramebuffer(),lt=new qM(N),ke=new g1,ze=new N1(N,$e,xe,ke,ft,Re,lt),D=new WM(H),T=new $x(N),Fe=new LM(N,T),re=new XM(N,T,lt,Fe),Te=new $M(N,re,T,Fe,lt),me=new KM(N,ft,ze),he=new UM(ke),_e=new m1(H,D,$e,ft,Fe,he),ve=new k1(H,ke),ye=new v1,le=new w1($e),B=new NM(H,D,xe,Te,w,p),Ne=new C1(H,Te,ft),it=new B1(N,lt,ft,xe),ce=new DM(N,$e,lt),Ue=new YM(N,$e,lt),lt.programs=_e.programs,H.capabilities=ft,H.extensions=$e,H.properties=ke,H.renderLists=ye,H.shadowMap=Ne,H.state=xe,H.info=lt}P!==ui&&($=new JM(P,t.width,t.height,f,o,l));const Pe=new F1(H,N);this.xr=Pe,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const R=$e.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=$e.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(R){R!==void 0&&(Se=R,this.setSize(Me,De,!1))},this.getSize=function(R){return R.set(Me,De)},this.setSize=function(R,G,de=!0){if(Pe.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=R,De=G,t.width=Math.floor(R*Se),t.height=Math.floor(G*Se),de===!0&&(t.style.width=R+"px",t.style.height=G+"px"),$!==null&&$.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Me*Se,De*Se).floor()},this.setDrawingBufferSize=function(R,G,de){Me=R,De=G,Se=de,t.width=Math.floor(R*de),t.height=Math.floor(G*de),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(P===ui){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}$.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(Ee)},this.setViewport=function(R,G,de,oe){R.isVector4?Ee.set(R.x,R.y,R.z,R.w):Ee.set(R,G,de,oe),xe.viewport(I.copy(Ee).multiplyScalar(Ve()).round())},this.getScissor=function(R){return R.copy(Be)},this.setScissor=function(R,G,de,oe){R.isVector4?Be.set(R.x,R.y,R.z,R.w):Be.set(R,G,de,oe),xe.scissor(Q.copy(Be).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(R){xe.setScissorTest(Ie=R)},this.setOpaqueSort=function(R){te=R},this.setTransparentSort=function(R){Ae=R},this.getClearColor=function(R){return R.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,de=!0){let oe=0;if(R){let se=!1;if(J!==null){const Ge=J.texture.format;se=_.has(Ge)}if(se){const Ge=J.texture.type,Ze=g.has(Ge),He=B.getClearColor(),Xe=B.getClearAlpha(),Qe=He.r,ht=He.g,Et=He.b;Ze?(C[0]=Qe,C[1]=ht,C[2]=Et,C[3]=Xe,N.clearBufferuiv(N.COLOR,0,C)):(k[0]=Qe,k[1]=ht,k[2]=Et,k[3]=Xe,N.clearBufferiv(N.COLOR,0,k))}else oe|=N.COLOR_BUFFER_BIT}G&&(oe|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(oe|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),oe!==0&&N.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),ee=R},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",We,!1),B.dispose(),ye.dispose(),le.dispose(),ze.dispose(),ke.dispose(),D.dispose(),Te.dispose(),re.dispose(),Fe.dispose(),it.dispose(),_e.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",Ei),Pe.removeEventListener("sessionend",ni),Yn.stop()};function st(R){R.preventDefault(),vm("WebGLRenderer: Context Lost."),j=!0}function mt(){vm("WebGLRenderer: Context Restored."),j=!1;const R=lt.autoReset,G=Ne.enabled,de=Ne.autoUpdate,oe=Ne.needsUpdate,se=Ne.type;gt(),lt.autoReset=R,Ne.enabled=G,Ne.autoUpdate=de,Ne.needsUpdate=oe,Ne.type=se}function We(R){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Rt(R){const G=R.target;G.removeEventListener("dispose",Rt),Wt(G)}function Wt(R){_n(R),ke.remove(R)}function _n(R){const G=ke.get(R).programs;G!==void 0&&(G.forEach(function(de){_e.releaseProgram(de)}),R.isShaderMaterial&&_e.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,de,oe,se,Ge){G===null&&(G=Pt);const Ze=se.isMesh&&se.matrixWorld.determinantAffine()<0,He=Dt(R,G,de,oe,se);xe.setMaterial(oe,Ze);let Xe=de.index,Qe=1;if(oe.wireframe===!0){if(Xe=re.getWireframeAttribute(de),Xe===void 0)return;Qe=2}const ht=de.drawRange,Et=de.attributes.position;let et=ht.start*Qe,bt=(ht.start+ht.count)*Qe;Ge!==null&&(et=Math.max(et,Ge.start*Qe),bt=Math.min(bt,(Ge.start+Ge.count)*Qe)),Xe!==null?(et=Math.max(et,0),bt=Math.min(bt,Xe.count)):Et!=null&&(et=Math.max(et,0),bt=Math.min(bt,Et.count));const en=bt-et;if(en<0||en===1/0)return;Fe.setup(se,oe,He,de,Xe);let jt,Ht=ce;if(Xe!==null&&(jt=T.get(Xe),Ht=Ue,Ht.setIndex(jt)),se.isMesh)oe.wireframe===!0?(xe.setLineWidth(oe.wireframeLinewidth*Ve()),Ht.setMode(N.LINES)):Ht.setMode(N.TRIANGLES);else if(se.isLine){let on=oe.linewidth;on===void 0&&(on=1),xe.setLineWidth(on*Ve()),se.isLineSegments?Ht.setMode(N.LINES):se.isLineLoop?Ht.setMode(N.LINE_LOOP):Ht.setMode(N.LINE_STRIP)}else se.isPoints?Ht.setMode(N.POINTS):se.isSprite&&Ht.setMode(N.TRIANGLES);if(se.isBatchedMesh)if($e.get("WEBGL_multi_draw"))Ht.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{const on=se._multiDrawStarts,tt=se._multiDrawCounts,vn=se._multiDrawCount,at=Xe?T.get(Xe).bytesPerElement:1,Hi=ke.get(oe).currentProgram.getUniforms();for(let xn=0;xn<vn;xn++)Hi.setValue(N,"_gl_DrawID",xn),Ht.render(on[xn]/at,tt[xn])}else if(se.isInstancedMesh)Ht.renderInstances(et,en,se.count);else if(de.isInstancedBufferGeometry){const on=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,tt=Math.min(de.instanceCount,on);Ht.renderInstances(et,en,tt)}else Ht.render(et,en)};function er(R,G,de,oe){ee!==null&&R.isNodeMaterial&&ee.setObject(oe,R),Mt===!0&&he.setState(R,de,!1),R.transparent===!0&&R.side===Mi&&R.forceSinglePass===!1?(R.side=ti,R.needsUpdate=!0,zi(R,G,oe),R.side=xs,R.needsUpdate=!0,zi(R,G,oe),R.side=Mi):zi(R,G,oe)}this.compile=function(R,G,de=null){de===null&&(de=R),ee!==null&&ee.renderStart(R,G,de),U=le.get(de),U.init(G),b.push(U),de.traverseVisible(function(se){se.isLight&&se.layers.test(G.layers)&&(U.pushLight(se),se.castShadow&&U.pushShadow(se))}),R!==de&&R.traverseVisible(function(se){se.isLight&&se.layers.test(G.layers)&&(U.pushLight(se),se.castShadow&&U.pushShadow(se))}),U.setupLights(),ee!==null&&ee.updateLights(U.state.lightsArray),St=this.localClippingEnabled,Mt=he.init(this.clippingPlanes,St),Mt===!0&&he.setGlobalState(this.clippingPlanes,G),ee!==null&&Ne.render(U.state.shadowsArray,de,G);const oe=new Set;return R.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;const Ge=se.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){const He=Ge[Ze];er(He,de,G,se),oe.add(He)}else er(Ge,de,G,se),oe.add(Ge)}),U=b.pop(),ee!==null&&ee.renderEnd(),oe},this.compileAsync=function(R,G,de=null){const oe=this.compile(R,G,de);return new Promise(se=>{function Ge(){if(oe.forEach(function(Ze){const Xe=ke.get(Ze).currentProgram;(Xe===void 0||Xe.isReady())&&oe.delete(Ze)}),oe.size===0){se(R);return}setTimeout(Ge,10)}$e.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Sr=null;function yr(R){Sr&&Sr(R)}function Ei(){Yn.stop()}function ni(){Yn.start()}const Yn=new s0;Yn.setAnimationLoop(yr),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(R){Sr=R,Pe.setAnimationLoop(R),R===null?Yn.stop():Yn.start()},Pe.addEventListener("sessionstart",Ei),Pe.addEventListener("sessionend",ni),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;ee!==null&&ee.renderStart(R,G);const de=Pe.enabled===!0&&Pe.isPresenting===!0,oe=$!==null&&(J===null||de)&&$.begin(H,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&($===null||$.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(G),G=Pe.getCamera()),R.isScene===!0&&R.onBeforeRender(H,R,G,J),U=le.get(R,b.length),U.init(G),U.state.textureUnits=ze.getTextureUnits(),b.push(U),At.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?pt.setFromArrayCamera(G):Ke.setFromProjectionMatrix(At,ki,G.reversedDepth),St=this.localClippingEnabled,Mt=he.init(this.clippingPlanes,St),F=ye.get(R,y.length),F.init(),y.push(F),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){const Ze=H.xr.getDepthSensingMesh();Ze!==null&&fi(Ze,G,-1/0,H.sortObjects)}fi(R,G,0,H.sortObjects),F.finish(),ee!==null&&ee.updateLights(U.state.lightsArray),H.sortObjects===!0&&F.sort(te,Ae),Yt=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Yt&&B.addToRenderList(F,R),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&he.beginShadows();const se=U.state.shadowsArray;if(Ne.render(se,R,G),Mt===!0&&he.endShadows(),(oe&&$.hasRenderPass())===!1){const Ze=F.opaque,He=F.transmissive;if(U.setupLights(),G.isArrayCamera){const Xe=G.cameras;if(He.length>0)for(let Qe=0,ht=Xe.length;Qe<ht;Qe++){const Et=Xe[Qe];nr(Ze,He,R,Et)}Yt&&B.render(R);for(let Qe=0,ht=Xe.length;Qe<ht;Qe++){const Et=Xe[Qe];tr(F,R,Et,Et.viewport)}}else He.length>0&&nr(Ze,He,R,G),Yt&&B.render(R),tr(F,R,G)}J!==null&&K===0&&(ze.updateMultisampleRenderTarget(J),ze.updateRenderTargetMipmap(J)),oe&&$.end(H),R.isScene===!0&&R.onAfterRender(H,R,G),Fe.resetDefaultState(),Y=-1,V=null,b.pop(),b.length>0?(U=b[b.length-1],ze.setTextureUnits(U.state.textureUnits),Mt===!0&&he.setGlobalState(H.clippingPlanes,U.state.camera)):U=null,y.pop(),y.length>0?F=y[y.length-1]:F=null,ee!==null&&ee.renderEnd()};function fi(R,G,de,oe){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)de=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)U.pushLight(R),R.castShadow&&U.pushShadow(R);else if(R.isSprite){const Ze=G.isArrayCamera?pt:Ke;if(!R.frustumCulled||R.intersectsFrustum(Ze)){oe&&kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(At);const He=Te.update(R),Xe=R.material;Xe.visible&&F.push(R,He,Xe,de,kt.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){const Ze=G.isArrayCamera?pt:Ke;if(!R.frustumCulled||R.intersectsFrustum(Ze)){const He=Te.update(R),Xe=R.material;if(oe&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),kt.copy(R.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),kt.copy(He.boundingSphere.center)),kt.applyMatrix4(R.matrixWorld).applyMatrix4(At)),Array.isArray(Xe)){const Qe=He.groups;for(let ht=0,Et=Qe.length;ht<Et;ht++){const et=Qe[ht],bt=Xe[et.materialIndex];bt&&bt.visible&&F.push(R,He,bt,de,kt.z,et,G)}}else Xe.visible&&F.push(R,He,Xe,de,kt.z,null,G)}}}const Ge=R.children;for(let Ze=0,He=Ge.length;Ze<He;Ze++)fi(Ge[Ze],G,de,oe)}function tr(R,G,de,oe){const{opaque:se,transmissive:Ge,transparent:Ze}=R;U.setupLightsView(de),Mt===!0&&he.setGlobalState(H.clippingPlanes,de),oe&&xe.viewport(I.copy(oe)),se.length>0&&hi(se,G,de),Ge.length>0&&hi(Ge,G,de),Ze.length>0&&hi(Ze,G,de),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function nr(R,G,de,oe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(U.state.transmissionRenderTarget[oe.id]===void 0){const et=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");U.state.transmissionRenderTarget[oe.id]=new Zi(1,1,{generateMipmaps:!0,type:et?Qi:ui,minFilter:Xr,samples:Math.max(4,ft.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}const Ge=U.state.transmissionRenderTarget[oe.id],Ze=oe.viewport||I;Ge.setSize(Ze.z*H.transmissionResolutionScale,Ze.w*H.transmissionResolutionScale);const He=H.getRenderTarget(),Xe=H.getActiveCubeFace(),Qe=H.getActiveMipmapLevel();H.setRenderTarget(Ge),H.getClearColor(ne),ge=H.getClearAlpha(),ge<1&&H.setClearColor(16777215,.5),H.clear(),Yt&&B.render(de);const ht=H.toneMapping;H.toneMapping=vr;const Et=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),U.setupLightsView(oe),Mt===!0&&he.setGlobalState(H.clippingPlanes,oe),hi(R,de,oe),ze.updateMultisampleRenderTarget(Ge),ze.updateRenderTargetMipmap(Ge),$e.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let bt=0,en=G.length;bt<en;bt++){const jt=G[bt],{object:Ht,geometry:on,material:tt,group:vn}=jt;if(tt.side===Mi&&Ht.layers.test(oe.layers)){const at=tt.side;tt.side=ti,tt.needsUpdate=!0,Qr(Ht,de,oe,on,tt,vn),tt.side=at,tt.needsUpdate=!0,et=!0}}et===!0&&(ze.updateMultisampleRenderTarget(Ge),ze.updateRenderTargetMipmap(Ge))}H.setRenderTarget(He,Xe,Qe),H.setClearColor(ne,ge),Et!==void 0&&(oe.viewport=Et),H.toneMapping=ht}function hi(R,G,de){const oe=G.isScene===!0?G.overrideMaterial:null;for(let se=0,Ge=R.length;se<Ge;se++){const Ze=R[se],{object:He,geometry:Xe,group:Qe}=Ze;let ht=Ze.material;ht.allowOverride===!0&&oe!==null&&(ht=oe),He.layers.test(de.layers)&&Qr(He,G,de,Xe,ht,Qe)}}function Qr(R,G,de,oe,se,Ge){ee!==null&&se.isNodeMaterial&&ee.setObject(R,se),R.onBeforeRender(H,G,de,oe,se,Ge),R.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),se.onBeforeRender(H,G,de,oe,R,Ge),se.transparent===!0&&se.side===Mi&&se.forceSinglePass===!1?(se.side=ti,se.needsUpdate=!0,H.renderBufferDirect(de,G,oe,se,R,Ge),se.side=xs,se.needsUpdate=!0,H.renderBufferDirect(de,G,oe,se,R,Ge),se.side=Mi):H.renderBufferDirect(de,G,oe,se,R,Ge),R.onAfterRender(H,G,de,oe,se,Ge)}function Bi(R){let G=0;for(const de of R)de.texture!==null&&G++;return G}function zi(R,G,de){G.isScene!==!0&&(G=Pt);const oe=ke.get(R),se=U.state.lights,Ge=U.state.shadowsArray,Ze=se.state.version,He=_e.getParameters(R,se.state,Ge,G,de,U.state.lightProbeGridArray),Xe=_e.getProgramCacheKey(He);let Qe=oe.programs;oe.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,oe.fog=G.fog;const ht=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;oe.envMap=D.get(R.envMap||oe.environment,ht),oe.envMapRotation=oe.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",Rt),Qe=new Map,oe.programs=Qe,oe.programVariants=new Map);let Et=Qe.get(Xe);if(Et!==void 0){if(oe.currentProgram===Et&&oe.lightsStateVersion===Ze)return es(R,He),Et}else He.uniforms=_e.getUniforms(R),ee!==null&&R.isNodeMaterial&&ee.build(R,de,He),R.onBeforeCompile(He,H),Et=_e.acquireProgram(He,Xe),Qe.set(Xe,Et),oe.uniforms=He.uniforms;const et=oe.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(et.clippingPlanes=he.uniform),es(R,He),oe.needsLights=an(R),oe.lightsStateVersion=Ze,oe.needsLights&&(et.ambientLightColor.value=se.state.ambient,et.lightProbe.value=se.state.probe,et.sunLights.value=se.state.sun,et.sunLightShadows.value=se.state.sunShadow,et.directionalLights.value=se.state.directional,et.directionalLightShadows.value=se.state.directionalShadow,et.spotLights.value=se.state.spot,et.spotLightShadows.value=se.state.spotShadow,et.rectAreaLights.value=se.state.rectArea,et.ltc_1.value=se.state.rectAreaLTC1,et.ltc_2.value=se.state.rectAreaLTC2,et.pointLights.value=se.state.point,et.pointLightShadows.value=se.state.pointShadow,et.hemisphereLights.value=se.state.hemi,et.sunShadowMatrix.value=se.state.sunShadowMatrix,et.sunShadowCascade.value=se.state.sunShadowCascade,et.directionalShadowMatrix.value=se.state.directionalShadowMatrix,et.spotLightMatrix.value=se.state.spotLightMatrix,et.spotLightMap.value=se.state.spotLightMap,et.pointShadowMatrix.value=se.state.pointShadowMatrix),oe.numLightProbeGrids=Bi(U.state.lightProbeGridArray),oe.currentProgram=Et,oe.uniformsList=null,Et}function Es(R,G,de,oe,se){const Ge=ke.get(R),Ze=Ge.currentProgram.id+","+oe+","+se;let He=Ge.programVariants.get(Ze);return He===void 0?(He=zi(R,G,de),Ge.programVariants.set(Ze,He)):(Ge.currentProgram=He,Ge.uniformsList=null,Ge.outputColorSpace=oe,Ge.toneMapping=se),He}function $t(R){if(R.uniformsList===null){const G=R.currentProgram.getUniforms();R.uniformsList=ql.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function es(R,G){const de=ke.get(R);de.outputColorSpace=G.outputColorSpace,de.batching=G.batching,de.batchingColor=G.batchingColor,de.instancing=G.instancing,de.instancingColor=G.instancingColor,de.instancingMorph=G.instancingMorph,de.skinning=G.skinning,de.morphTargets=G.morphTargets,de.morphNormals=G.morphNormals,de.morphColors=G.morphColors,de.morphTargetsCount=G.morphTargetsCount,de.numClippingPlanes=G.numClippingPlanes,de.numIntersection=G.numClipIntersection,de.vertexAlphas=G.vertexAlphas,de.vertexTangents=G.vertexTangents,de.toneMapping=G.toneMapping}function Dt(R,G,de,oe,se){G.isScene!==!0&&(G=Pt),ze.resetTextureUnits();const Ge=G.fog,Ze=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial?G.environment:null,He=J===null?H.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Ut.workingColorSpace,Xe=oe.isMeshStandardMaterial||oe.isMeshLambertMaterial&&!oe.envMap||oe.isMeshPhongMaterial&&!oe.envMap,Qe=D.get(oe.envMap||Ze,Xe),ht=oe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Et=!!de.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),et=!!de.morphAttributes.position,bt=!!de.morphAttributes.normal,en=!!de.morphAttributes.color;let jt=vr;oe.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(jt=H.toneMapping);const Ht=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,on=Ht!==void 0?Ht.length:0,tt=ke.get(oe),vn=U.state.lights;if(Mt===!0&&(St===!0||R!==V)){const Bt=R===V&&oe.id===Y;he.setState(oe,R,Bt)}let at=!1,Hi=!1;oe.version===tt.__version?tt.needsLights&&tt.lightsStateVersion!==vn.state.version||se.isBatchedMesh&&tt.batching===!1||!se.isBatchedMesh&&tt.batching===!0||se.isBatchedMesh&&tt.batchingColor===!0&&se._colorsTexture===null||se.isBatchedMesh&&tt.batchingColor===!1&&se._colorsTexture!==null||se.isInstancedMesh&&tt.instancing===!1||!se.isInstancedMesh&&tt.instancing===!0||se.isSkinnedMesh&&tt.skinning===!1||!se.isSkinnedMesh&&tt.skinning===!0||se.isInstancedMesh&&tt.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&tt.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&tt.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&tt.instancingMorph===!1&&se.morphTexture!==null||tt.envMap!==Qe||oe.fog===!0&&tt.fog!==Ge||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==he.numPlanes||tt.numIntersection!==he.numIntersection)||tt.vertexAlphas!==ht||tt.vertexTangents!==Et||tt.morphTargets!==et||tt.morphNormals!==bt||tt.morphColors!==en||tt.morphTargetsCount!==on||tt.numLightProbeGrids!==Bi(U.state.lightProbeGridArray)?at=!0:(tt.outputColorSpace!==He||tt.toneMapping!==jt)&&(Hi=!0):(at=!0,tt.__version=oe.version);let xn=tt.currentProgram;(at===!0||Hi===!0)&&(xn=Hi===!0?Es(oe,G,se,He,jt):zi(oe,G,se),ee&&oe.isNodeMaterial&&ee.onUpdateProgram(oe,xn,tt));let Mr=!1,wi=!1,Gi=!1;const Lt=xn.getUniforms(),dn=tt.uniforms;if(xe.useProgram(xn.program)&&(Mr=!0,wi=!0,Gi=!0),oe.id!==Y&&(Y=oe.id,wi=!0),Mr||V!==R){xe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(N,"projectionMatrix",R.projectionMatrix),Lt.setValue(N,"viewMatrix",R.matrixWorldInverse);const qt=Lt.map.cameraPosition;qt!==void 0&&qt.setValue(N,un.setFromMatrixPosition(R.matrixWorld)),ft.logarithmicDepthBuffer&&Lt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Lt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),V!==R&&(V=R,wi=!0,Gi=!0)}if(tt.needsLights&&(vn.state.sunShadowMap.length>0&&Lt.setValue(N,"sunShadowMap",vn.state.sunShadowMap,ze),vn.state.directionalShadowMap.length>0&&Lt.setValue(N,"directionalShadowMap",vn.state.directionalShadowMap,ze),vn.state.spotShadowMap.length>0&&Lt.setValue(N,"spotShadowMap",vn.state.spotShadowMap,ze),vn.state.pointShadowMap.length>0&&Lt.setValue(N,"pointShadowMap",vn.state.pointShadowMap,ze)),se.isSkinnedMesh){Lt.setOptional(N,se,"bindMatrix"),Lt.setOptional(N,se,"bindMatrixInverse");const Bt=se.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Lt.setValue(N,"boneTexture",Bt.boneTexture,ze))}se.isBatchedMesh&&(Lt.setOptional(N,se,"batchingTexture"),Lt.setValue(N,"batchingTexture",se._matricesTexture,ze),Lt.setOptional(N,se,"batchingIdTexture"),Lt.setValue(N,"batchingIdTexture",se._indirectTexture,ze),Lt.setOptional(N,se,"batchingColorTexture"),se._colorsTexture!==null&&Lt.setValue(N,"batchingColorTexture",se._colorsTexture,ze));const In=de.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&me.update(se,de,xn),(wi||tt.receiveShadow!==se.receiveShadow)&&(tt.receiveShadow=se.receiveShadow,Lt.setValue(N,"receiveShadow",se.receiveShadow)),(oe.isMeshStandardMaterial||oe.isMeshLambertMaterial||oe.isMeshPhongMaterial)&&oe.envMap===null&&G.environment!==null&&(dn.envMapIntensity.value=G.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=H1()),wi){if(Lt.setValue(N,"toneMappingExposure",H.toneMappingExposure),tt.needsLights&&Ft(dn,Gi),Ge&&oe.fog===!0&&ve.refreshFogUniforms(dn,Ge),ve.refreshMaterialUniforms(dn,oe,Se,De,U.state.transmissionRenderTarget[R.id]),tt.needsLights&&tt.numLightProbeGrids>0){const Bt=L;let qt=0;for(const Tn of U.state.lightProbeGridArray)Tn.texture!==null&&(Bt.textures[qt]=Tn.texture,Bt.min[qt]=Tn.boundingBox.min,Bt.max[qt]=Tn.boundingBox.max,Bt.resolution[qt]=Tn.resolution,qt++);for(const Tn in Bt)Bt[Tn].length=qt;dn.probesSH.value=Bt.textures,dn.probesMin.value=Bt.min,dn.probesMax.value=Bt.max,dn.probesResolution.value=Bt.resolution}ql.upload(N,$t(tt),dn,ze)}if(oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(ql.upload(N,$t(tt),dn,ze),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Lt.setValue(N,"center",se.center),Lt.setValue(N,"modelViewMatrix",se.modelViewMatrix),Lt.setValue(N,"normalMatrix",se.normalMatrix),Lt.setValue(N,"modelMatrix",se.matrixWorld),oe.uniformsGroups!==void 0){const Bt=oe.uniformsGroups;for(let qt=0,Tn=Bt.length;qt<Tn;qt++){const Er=Bt[qt];it.update(Er,xn),it.bind(Er,xn)}}return xn}function Ft(R,G){R.ambientLightColor.needsUpdate=G,R.lightProbe.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function an(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,G,de){const oe=ke.get(R);oe.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,oe.__autoAllocateDepthBuffer===!1&&(oe.__useRenderToTexture=!1),ke.get(R.texture).__webglTexture=G,ke.get(R.depthTexture).__webglTexture=oe.__autoAllocateDepthBuffer?void 0:de,oe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){const de=ke.get(R);de.__webglFramebuffer=G,de.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,de=0){J=R,q=G,K=de;let oe=null,se=!1,Ge=!1;if(R){const He=ke.get(R);if(He.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(N.FRAMEBUFFER,He.__webglFramebuffer),I.copy(R.viewport),Q.copy(R.scissor),we=R.scissorTest,xe.viewport(I),xe.scissor(Q),xe.setScissorTest(we),Y=-1;return}else if(He.__webglFramebuffer===void 0)ze.setupRenderTarget(R);else if(He.__hasExternalTextures)ze.rebindTextures(R,ke.get(R.texture).__webglTexture,ke.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const ht=R.depthTexture;if(He.__boundDepthTexture!==ht){if(ht!==null&&ke.has(ht)&&(R.width!==ht.image.width||R.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(R)}}const Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ge=!0);const Qe=ke.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[G])?oe=Qe[G][de]:oe=Qe[G],se=!0):R.samples>0&&ze.useMultisampledRTT(R)===!1?oe=ke.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?oe=Qe[de]:oe=Qe,I.copy(R.viewport),Q.copy(R.scissor),we=R.scissorTest}else I.copy(Ee).multiplyScalar(Se).floor(),Q.copy(Be).multiplyScalar(Se).floor(),we=Ie;if(de!==0&&(oe=W),xe.bindFramebuffer(N.FRAMEBUFFER,oe)&&xe.drawBuffers(R,oe),xe.viewport(I),xe.scissor(Q),xe.setScissorTest(we),se){const He=ke.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+G,He.__webglTexture,de)}else if(Ge){const He=G;for(let Xe=0;Xe<R.textures.length;Xe++){const Qe=ke.get(R.textures[Xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Xe,Qe.__webglTexture,de,He)}}else if(R!==null&&de!==0){const He=ke.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,He.__webglTexture,de)}Y=-1};function Dn(R){const G=ke.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=ft.textureFormatReadable(R.format),G.__typeReadable=ft.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,de,oe,se,Ge,Ze,He=0){if(!(R&&R.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze],Array.isArray(Xe)&&(Xe=Xe[0])),Xe){xe.bindFramebuffer(N.FRAMEBUFFER,Xe);try{const Qe=R.textures[He],ht=Qe.format,Et=Qe.type;R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He);const et=Dn(Qe);if(et.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-oe&&de>=0&&de<=R.height-se&&N.readPixels(G,de,oe,se,Re.convert(ht),Re.convert(Et),Ge)}finally{const Qe=J!==null?ke.get(J).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,G,de,oe,se,Ge,Ze,He=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=ke.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze],Array.isArray(Xe)&&(Xe=Xe[0])),Xe)if(G>=0&&G<=R.width-oe&&de>=0&&de<=R.height-se){xe.bindFramebuffer(N.FRAMEBUFFER,Xe);const Qe=R.textures[He],ht=Qe.format,Et=Qe.type;R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He);const et=Dn(Qe);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const bt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.bufferData(N.PIXEL_PACK_BUFFER,Ge.byteLength,N.STREAM_READ),N.readPixels(G,de,oe,se,Re.convert(ht),Re.convert(Et),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const en=J!==null?ke.get(J).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,en);const jt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sx(N,jt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,bt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ge),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(bt),N.deleteSync(jt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,de=0){const oe=Math.pow(2,-de),se=Math.floor(R.image.width*oe),Ge=Math.floor(R.image.height*oe),Ze=G!==null?G.x:0,He=G!==null?G.y:0;ze.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,de,0,0,Ze,He,se,Ge),xe.unbindTexture()},this.copyTextureToTexture=function(R,G,de=null,oe=null,se=0,Ge=0){let Ze,He,Xe,Qe,ht,Et,et,bt,en;const jt=R.isCompressedTexture?R.mipmaps[Ge]:R.image;if(de!==null)Ze=de.max.x-de.min.x,He=de.max.y-de.min.y,Xe=de.isBox3?de.max.z-de.min.z:1,Qe=de.min.x,ht=de.min.y,Et=de.isBox3?de.min.z:0;else{const Lt=Math.pow(2,-se);Ze=Math.floor(jt.width*Lt),He=Math.floor(jt.height*Lt),R.isDataArrayTexture?Xe=jt.depth:R.isData3DTexture?Xe=Math.floor(jt.depth*Lt):Xe=1,Qe=0,ht=0,Et=0}oe!==null?(et=oe.x,bt=oe.y,en=oe.z):(et=0,bt=0,en=0);const Ht=Re.convert(G.format),on=Re.convert(G.type);let tt;G.isData3DTexture?(ze.setTexture3D(G,0),tt=N.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ze.setTexture2DArray(G,0),tt=N.TEXTURE_2D_ARRAY):(ze.setTexture2D(G,0),tt=N.TEXTURE_2D),xe.activeTexture(N.TEXTURE0),xe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,G.flipY),xe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),xe.pixelStorei(N.UNPACK_ALIGNMENT,G.unpackAlignment);const vn=xe.getParameter(N.UNPACK_ROW_LENGTH),at=xe.getParameter(N.UNPACK_IMAGE_HEIGHT),Hi=xe.getParameter(N.UNPACK_SKIP_PIXELS),xn=xe.getParameter(N.UNPACK_SKIP_ROWS),Mr=xe.getParameter(N.UNPACK_SKIP_IMAGES);xe.pixelStorei(N.UNPACK_ROW_LENGTH,jt.width),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,jt.height),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),xe.pixelStorei(N.UNPACK_SKIP_ROWS,ht),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,Et);const wi=R.isDataArrayTexture||R.isData3DTexture,Gi=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){const Lt=ke.get(R),dn=ke.get(G),In=ke.get(Lt.__renderTarget),Bt=ke.get(dn.__renderTarget);xe.bindFramebuffer(N.READ_FRAMEBUFFER,In.__webglFramebuffer),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let qt=0;qt<Xe;qt++)wi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(R).__webglTexture,se,Et+qt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ke.get(G).__webglTexture,Ge,en+qt)),N.blitFramebuffer(Qe,ht,Qe+Ze,ht+He,et,bt,et+Ze,bt+He,N.DEPTH_BUFFER_BIT,N.NEAREST);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(se!==0||R.isRenderTargetTexture||ke.has(R)){const Lt=ke.get(R),dn=ke.get(G);xe.bindFramebuffer(N.READ_FRAMEBUFFER,O),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,ie);for(let In=0;In<Xe;In++)wi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Lt.__webglTexture,se,Et+In):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Lt.__webglTexture,se),Gi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,dn.__webglTexture,Ge,en+In):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dn.__webglTexture,Ge),se!==0?N.blitFramebuffer(Qe,ht,Qe+Ze,ht+He,et,bt,et+Ze,bt+He,N.COLOR_BUFFER_BIT,N.NEAREST):Gi?N.copyTexSubImage3D(tt,Ge,et,bt,en+In,Qe,ht,Ze,He):N.copyTexSubImage2D(tt,Ge,et,bt,Qe,ht,Ze,He);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Gi?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(tt,Ge,et,bt,en,Ze,He,Xe,Ht,on,jt.data):G.isCompressedArrayTexture?N.compressedTexSubImage3D(tt,Ge,et,bt,en,Ze,He,Xe,Ht,jt.data):N.texSubImage3D(tt,Ge,et,bt,en,Ze,He,Xe,Ht,on,jt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ge,et,bt,Ze,He,Ht,on,jt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ge,et,bt,jt.width,jt.height,Ht,jt.data):N.texSubImage2D(N.TEXTURE_2D,Ge,et,bt,Ze,He,Ht,on,jt);xe.pixelStorei(N.UNPACK_ROW_LENGTH,vn),xe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,at),xe.pixelStorei(N.UNPACK_SKIP_PIXELS,Hi),xe.pixelStorei(N.UNPACK_SKIP_ROWS,xn),xe.pixelStorei(N.UNPACK_SKIP_IMAGES,Mr),Ge===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&N.generateMipmap(tt),xe.unbindTexture()},this.initRenderTarget=function(R){ke.get(R).__webglFramebuffer===void 0&&ze.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ze.setTextureCube(R,0):R.isData3DTexture?ze.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ze.setTexture2DArray(R,0):ze.setTexture2D(R,0),xe.unbindTexture()},this.resetState=function(){q=0,K=0,J=null,xe.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}}const pg={type:"change"},If={type:"start"},g0={type:"end"},zl=new bf,mg=new gr,V1=Math.cos(70*dx.DEG2RAD),Mn=new ae,ei=2*Math.PI,Vt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},xd=1e-6;class W1 extends qx{constructor(e,t=null){super(e,t),this.state=Vt.NONE,this.target=new ae,this.cursor=new ae,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oa.ROTATE,MIDDLE:oa.DOLLY,RIGHT:oa.PAN},this.touches={ONE:aa.ROTATE,TWO:aa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new ae,this._lastQuaternion=new $r,this._lastTargetPosition=new ae,this._quat=new $r().setFromUnitVectors(e.up,new ae(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new jm,this._sphericalDelta=new jm,this._scale=1,this._panOffset=new ae,this._rotateStart=new xt,this._rotateEnd=new xt,this._rotateDelta=new xt,this._panStart=new xt,this._panEnd=new xt,this._panDelta=new xt,this._dollyStart=new xt,this._dollyEnd=new xt,this._dollyDelta=new xt,this._dollyDirection=new ae,this._mouse=new xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=X1.bind(this),this._onPointerDown=j1.bind(this),this._onPointerUp=Y1.bind(this),this._onContextMenu=ew.bind(this),this._onMouseWheel=$1.bind(this),this._onKeyDown=Z1.bind(this),this._onTouchStart=J1.bind(this),this._onTouchMove=Q1.bind(this),this._onMouseDown=q1.bind(this),this._onMouseMove=K1.bind(this),this._interceptControlDown=tw.bind(this),this._interceptControlUp=nw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Vt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pg),this.update(),this.state=Vt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Mn.copy(t).sub(this.target),Mn.applyQuaternion(this._quat),this._spherical.setFromVector3(Mn),this.autoRotate&&this.state===Vt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=ei:r>Math.PI&&(r-=ei),o<-Math.PI?o+=ei:o>Math.PI&&(o-=ei),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(Mn.setFromSpherical(this._spherical),Mn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const f=Mn.length();u=this._clampDistance(f*this._scale);const p=f-u;this.object.position.addScaledVector(this._dollyDirection,p),this.object.updateMatrixWorld(),l=!!p}else if(this.object.isOrthographicCamera){const f=new ae(this._mouse.x,this._mouse.y,0);f.unproject(this.object);const p=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=p!==this.object.zoom;const h=new ae(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(f),this.object.updateMatrixWorld(),u=Mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(zl.origin.copy(this.object.position),zl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(zl.direction))<V1?this.object.lookAt(this.target):(mg.setFromNormalAndCoplanarPoint(this.object.up,this.target),zl.intersectPlane(mg,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>xd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>xd||this._lastTargetPosition.distanceToSquared(this.target)>xd?(this.dispatchEvent(pg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ei/60*this.autoRotateSpeed*e:ei/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Mn.setFromMatrixColumn(t,0),Mn.multiplyScalar(-e),this._panOffset.add(Mn)}_panUp(e,t){this.screenSpacePanning===!0?Mn.setFromMatrixColumn(t,1):(Mn.setFromMatrixColumn(t,0),Mn.crossVectors(this.object.up,Mn)),Mn.multiplyScalar(e),this._panOffset.add(Mn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;Mn.copy(o).sub(this.target);let l=Mn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,u=r.width,f=r.height;this._mouse.x=o/u*2-1,this._mouse.y=-(l/f)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/t.clientHeight),this._rotateUp(ei*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ei*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ei*this._rotateDelta.x/t.clientHeight),this._rotateUp(ei*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,f=(e.pageY+t.y)*.5;this._updateZoomParameters(u,f)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new xt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function j1(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function X1(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Y1(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(g0),this.state=Vt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function q1(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case oa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Vt.DOLLY;break;case oa.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Vt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Vt.ROTATE}break;case oa.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Vt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Vt.PAN}break;default:this.state=Vt.NONE}this.state!==Vt.NONE&&this.dispatchEvent(If)}function K1(s){switch(this.state){case Vt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Vt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Vt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function $1(s){this.enabled===!1||this.enableZoom===!1||this.state!==Vt.NONE||(s.preventDefault(),this.dispatchEvent(If),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(g0))}function Z1(s){this.enabled!==!1&&this._handleKeyDown(s)}function J1(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case aa.ROTATE:if(this.enableRotate===!1){this.state=Vt.NONE;break}this._handleTouchStartRotate(s),this.state=Vt.TOUCH_ROTATE;break;case aa.PAN:if(this.enablePan===!1){this.state=Vt.NONE;break}this._handleTouchStartPan(s),this.state=Vt.TOUCH_PAN;break;default:this.state=Vt.NONE}break;case 2:switch(this.touches.TWO){case aa.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Vt.TOUCH_DOLLY_PAN;break;case aa.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Vt.TOUCH_DOLLY_ROTATE;break;default:this.state=Vt.NONE}break;default:this.state=Vt.NONE}this.state!==Vt.NONE&&this.dispatchEvent(If)}function Q1(s){switch(this._trackPointer(s),this.state){case Vt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Vt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Vt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Vt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Vt.NONE}}function ew(s){this.enabled!==!1&&s.preventDefault()}function tw(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nw(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iw(s,e,t,r){if(!s||e===void 0||e<0||e>=s.length)return null;const o=s[e];let l=e;for(;l>0&&s[l-1]===o;)l--;let u=e;for(;u+1<s.length&&s[u+1]===o;)u++;const f=r[o],p=u-l+1,h=e-l+1,S=Math.floor(e/t)+1;let M="";if(u+1<s.length){const v=s[u+1];let x=u+1;for(;x+1<s.length&&s[x+1]===v;)x++;const w=r[v];M=` • Up next: ${x-u} × ${(w==null?void 0:w.kashmiri_name)||(w==null?void 0:w.name)} [${w==null?void 0:w.code}]`}return`Tie ${p} × ${(f==null?void 0:f.kashmiri_name)||(f==null?void 0:f.name)} [${f==null?void 0:f.code}] (${h}/${p}) • Alch #${S}${M}`}const rw=({bundle:s,weaveRow:e,phase:t,knotSubstep:r,rowData:o,knotMatrixRow:l,activeCols:u,palette:f,activeChant:p,playback:h,onSeekRow:S,onSwitch2D:M})=>{const v=je.useRef(null),x=je.useRef(null),[w,P]=je.useState(!1),[_,g]=je.useState(!0),[C,k]=je.useState("left"),[L,F]=je.useState(!1),U=je.useRef(null),y=s.spec.height_knots,b=s.spec.width_knots;je.useEffect(()=>{const W=()=>{!document.fullscreenElement&&w&&P(!1)},O=ie=>{ie.key==="Escape"&&w&&P(!1)};return document.addEventListener("fullscreenchange",W),window.addEventListener("keydown",O),()=>{document.removeEventListener("fullscreenchange",W),window.removeEventListener("keydown",O)}},[w]);const $=()=>{var W,O,ie;w?(document.fullscreenElement&&((ie=document.exitFullscreen)==null||ie.call(document).catch(()=>{})),P(!1)):(P(!0),(O=(W=v.current)==null?void 0:W.requestFullscreen)==null||O.call(W).catch(()=>{}))};je.useEffect(()=>{const W=x.current;if(!W)return;const O=Math.max(320,W.clientWidth),ie=Math.max(320,W.clientHeight),q=new Tx;q.background=new Tt("#ece2d0"),q.fog=new Rf("#ece2d0",9,22);const K=new Ii(42,O/ie,.03,40);K.position.set(1.95,2.15,6.15);const J=new G1({antialias:!0,powerPreference:"high-performance"});J.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),J.setSize(O,ie),J.shadowMap.enabled=!0,J.shadowMap.type=Eg,W.innerHTML="",W.appendChild(J.domElement);const Y=new W1(K,J.domElement);Y.enableDamping=!0,Y.dampingFactor=.1,Y.minDistance=.14,Y.maxDistance=14,Y.target.set(0,1.95,0);const V=new Wx("#fff8eb","#7e6347",1.15);q.add(V);const I=new Wm("#fff6e3",1.45);I.position.set(3.2,5.4,4.2),I.castShadow=!0,I.shadow.mapSize.set(1024,1024),q.add(I);const Q=new Wm("#d6e0f0",.55);Q.position.set(-2.5,2.5,-3.5),q.add(Q);const we=b/Math.max(1,y),ne=2.4,ge=Math.min(3.4,Math.max(1.2,ne*we)),Me=.72,De=Me+ne,Se=ge*.5+.24,te=Me-.18,Ae=De+.26,Ee=Ae+.52,Be=new Yi({color:"#b69872",roughness:.92}),Ie=new It(new vs(24,24),Be);Ie.rotation.x=-Math.PI/2,Ie.receiveShadow=!0,q.add(Ie);const Ke=new Yi({color:"#4f321e",roughness:.78}),pt=new Yi({color:"#684228",roughness:.72}),Mt=new Yi({color:"#34373c",metalness:.75,roughness:.35}),St=new Yi({color:"#efe7d6",roughness:.85}),At=new ci(.16,Ee,.18),un=new ci(.26,.1,.95);for(const Dt of[-1,1]){const Ft=new It(At,Ke);Ft.position.set(Dt*Se,Ee/2,0),Ft.castShadow=!0,Ft.receiveShadow=!0,q.add(Ft);const an=new It(un,Ke);an.position.set(Dt*Se,.05,.05),an.receiveShadow=!0,q.add(an)}const kt=new It(new Wn(.032,.032,Se*2+.3,16),pt);kt.rotation.z=Math.PI/2,kt.position.set(0,Ee-.08,.24),q.add(kt);const Pt=new Wn(.095,.095,Se*2-.06,24),Yt=new It(Pt,pt);Yt.rotation.z=Math.PI/2,Yt.position.set(0,Ae,0),Yt.castShadow=!0,q.add(Yt);const Ve=new It(Pt,pt);Ve.rotation.z=Math.PI/2,Ve.position.set(0,te,0),Ve.castShadow=!0,q.add(Ve);const N=new nc(.028,.008,8,16);for(const Dt of[-1,1]){for(let Dn=0;Dn<6;Dn++){const R=new It(N,Mt);R.position.set(Dt*(Se-.09),Ae+.05+Dn*.042,.06),Dn%2===1&&(R.rotation.y=Math.PI/2),q.add(R)}const Ft=new It(new Wn(.11,.11,.03,12),Mt);Ft.rotation.z=Math.PI/2,Ft.position.set(Dt*(Se+.1),te,0),q.add(Ft);const an=new It(new Wn(.014,.014,.42,10),Mt);an.position.set(Dt*(Se+.12),te+.14,.1),an.rotation.x=.55,q.add(an)}const ct=new It(new ci(ge+.4,.06,.34),pt);ct.position.set(0,.28,.62),ct.castShadow=!0,ct.receiveShadow=!0,q.add(ct);for(const Dt of[-ge*.42,ge*.42]){const Ft=new It(new ci(.09,.28,.3),Ke);Ft.position.set(Dt,.14,.62),q.add(Ft)}const $e=new Yi({color:"#dfd5c3",roughness:.9}),ft=new It(new ci(ge+.02,.12,.032),$e);ft.position.set(0,Me-.06,0),q.add(ft);const xe=new It(new Wn(.118,.118,ge+.04,24),$e);xe.rotation.z=Math.PI/2,xe.position.set(0,te,0),q.add(xe);const lt=new Map,ke=new Lf(.072,16,14),ze=s.palette.length;s.palette.forEach((Dt,Ft)=>{const an=ze===1?0:-ge*.44+Ft/(ze-1)*(ge*.88),Dn=Ee-.26-Ft%2*.09,R=.24,G=new It(new Wn(.004,.004,Ee-.08-Dn,6),St);G.position.set(an,(Ee-.08+Dn)/2,R),q.add(G);const de=new Yi({color:Dt.hex,roughness:.88}),oe=new It(ke,de);oe.scale.set(1,1.15,1),oe.position.set(an,Dn,R),oe.castShadow=!0,q.add(oe),lt.set(Dt.code,new ae(an,Dn-.07,R))});const D=document.createElement("canvas");D.width=256,D.height=512;const T=D.getContext("2d");T&&(T.fillStyle="#ead6b9",T.fillRect(0,0,256,512),T.strokeStyle="#8c6d4e",T.lineWidth=2,T.strokeRect(2,2,252,508),T.fillStyle="#2b1c10",T.font="bold 16px serif",T.fillText("TALIM KUD",76,28),T.font="13px monospace",s.rows.slice(0,24).forEach((Dt,Ft)=>{const an=50+Ft*19;T.strokeStyle="#b89a78",T.beginPath(),T.moveTo(8,an+4),T.lineTo(248,an+4),T.stroke();const Dn=Dt.blocks.map(R=>R.map(G=>G.kind==="run"?`${G.count}${G.color_code}`:G.op).join(" ")).join(" / ");T.fillText(`R${Dt.weave_row+1}: ${Dn.slice(0,24)}`,10,an)}));const re=new Fx(D),Te=new It(new vs(.32,.64),new Yi({map:re,side:Mi,roughness:.85}));Te.position.set(Se-.28,De-.34,.14),Te.rotation.y=-.18,q.add(Te);const _e=.014,ve=De-.25,ye=new It(new Wn(.024,.024,ge+.22,16),pt);ye.rotation.z=Math.PI/2,ye.position.set(0,ve,0),q.add(ye);const le=ge/b,he=ne/y,Ne=Math.max(.0014,Math.min(.005,le*.12)),B=new Wn(Ne,Ne,Ae-Me+.12,6),me=new pd(B,St,b*2),ce=new mn;for(let Dt=0;Dt<b;Dt++){const Ft=-ge/2+(Dt+.5)*le;ce.position.set(Ft-le*.17,(Ae+Me)/2,_e*.4),ce.rotation.set(.012,0,0),ce.updateMatrix(),me.setMatrixAt(Dt*2,ce.matrix),ce.position.set(Ft+le*.17,(Ae+Me)/2,-_e*.4),ce.rotation.set(-.012,0,0),ce.updateMatrix(),me.setMatrixAt(Dt*2+1,ce.matrix)}me.instanceMatrix.needsUpdate=!0,me.frustumCulled=!1,q.add(me);const Ue=new Uint8Array(b*y*4),Re=new Cf(Ue,b,y,Oi);Re.magFilter=Pn,Re.minFilter=Xn,Re.needsUpdate=!0;const Fe=new vs(ge,1),it=new Yi({map:Re,roughness:.92,side:Mi,transparent:!0,alphaTest:.1}),gt=new It(Fe,it);gt.position.set(0,Me,.009),gt.receiveShadow=!0,q.add(gt);const st=b*10,mt=new nc(le*.34,Math.max(.0024,le*.18),8,12),We=new Wn(Math.max(.003,le*.25),Math.max(.0026,le*.22),Math.max(.01,he*.92),8),Rt=new Yi({roughness:.85}),Wt=new pd(mt,Rt,st),_n=new pd(We,Rt,st),er=new Tt("#ffffff");Wt.setColorAt(0,er),_n.setColorAt(0,er),Wt.count=0,_n.count=0,Wt.frustumCulled=!1,_n.frustumCulled=!1,q.add(Wt),q.add(_n);const Sr=new It(new Nf(le*.42,le*.56,20),new $g({color:"#c42b1c",side:Mi}));q.add(Sr);const yr=new It(new Wn(Math.max(.003,he*.25),Math.max(.003,he*.25),ge,8),St);yr.rotation.z=Math.PI/2,yr.visible=!1,q.add(yr);const Ei=new _s,ni=new It(new ci(.24,.032,.035),Mt);ni.position.y=.04,Ei.add(ni);const Yn=new It(new Wn(.014,.016,.2,10),Ke);Yn.position.set(0,.14,.04),Yn.rotation.x=.4,Ei.add(Yn);for(let Dt=-4;Dt<=4;Dt++){const Ft=new It(new Wn(.004,.002,.055,6),Mt);Ft.position.set(Dt*.024,.005,0),Ei.add(Ft)}Ei.visible=!1,q.add(Ei);const fi=new _s,tr=new It(new Wn(.0045,.0055,.055,8),pt);tr.position.set(.025,.035,.022),tr.rotation.z=-.65,tr.rotation.x=.35,fi.add(tr);const nr=new It(new ci(.004,.032,.007),Mt);nr.position.set(.008,.011,.014),nr.rotation.z=-.45,fi.add(nr),fi.visible=!1,q.add(fi);const hi=new _s;for(const Dt of[-1,1]){const Ft=new It(new ci(.18,.012,.008),Mt);Ft.rotation.y=Dt*.18,hi.add(Ft)}hi.visible=!1,q.add(hi);const Qr=new di().setFromPoints([new ae(0,Ee-.3,.24),new ae(0,Me+.5,.14),new ae(0,Me,.02)]),Bi=new Ux(Qr,new Zg({color:"#a62626",linewidth:2}));Bi.visible=!1,Bi.frustumCulled=!1,q.add(Bi),U.current={scene:q,camera:K,renderer:J,controls:Y,carpetTex:Re,carpetMesh:gt,carpetGeo:Fe,warpInst:me,knotCollarInst:Wt,knotTuftInst:_n,activeRing:Sr,weftLine:yr,panjaGroup:Ei,khurpaGroup:fi,shearsGroup:hi,yarnFeedLine:Bi,shedRod:ye,yarnBallPositions:lt,loomDims:{carpetW:ge,carpetH:ne,yBottom:Me,pitchX:le,pitchY:he},lastCamAnchor:null};let zi=0;const Es=()=>{zi=requestAnimationFrame(Es),Y.update(),J.render(q,K)};Es();const $t=()=>{if(!x.current)return;const Dt=Math.max(320,x.current.clientWidth),Ft=Math.max(320,x.current.clientHeight);K.aspect=Dt/Ft,K.updateProjectionMatrix(),J.setSize(Dt,Ft)},es=new ResizeObserver($t);return es.observe(W),()=>{cancelAnimationFrame(zi),es.disconnect(),Y.dispose(),J.dispose(),U.current=null}},[s,b,y]),je.useEffect(()=>{var ft;const W=U.current;if(!W)return;const{carpetTex:O,carpetMesh:ie,knotCollarInst:q,knotTuftInst:K,activeRing:J,weftLine:Y,panjaGroup:V,khurpaGroup:I,shearsGroup:Q,yarnFeedLine:we,yarnBallPositions:ne,controls:ge,camera:Me,loomDims:De}=W,{carpetW:Se,carpetH:te,yBottom:Ae,pitchX:Ee,pitchY:Be}=De,Ie=t==="COMPLETE",pt=Ie?y:Math.max(0,e-10+1),Mt=s.palette.map(xe=>{const lt=xe.hex.replace("#","");return[parseInt(lt.slice(0,2),16)||0,parseInt(lt.slice(2,4),16)||0,parseInt(lt.slice(4,6),16)||0]}),St=O.image.data,At=s.knot_matrix;for(let xe=0;xe<y;xe++){const lt=y-1-xe,ke=xe<pt;for(let ze=0;ze<b;ze++){const D=(xe*b+ze)*4;if(ke){const[T,re,Te]=Mt[At[lt][ze]]||[200,200,200],_e=L?.84:1;St[D]=Math.round(T*_e),St[D+1]=Math.round(re*_e),St[D+2]=Math.round(Te*_e),St[D+3]=255}else St[D+3]=0}}O.needsUpdate=!0,ie.scale.y=te,ie.position.y=Ae+te/2;const un=Math.floor(b/2),kt=xe=>{if(Ie||t!=="KNOTTING")return!0;if(s.spec.execution_mode==="two_weaver_inward"&&b>=2){const lt=Math.min(r+1,un),ke=b-Math.min(r+1,b-un);return xe<lt||xe>=ke}return xe<=r},Pt=new mn,Yt=new Tt;let Ve=0;const N=Ie?y-1:e;for(let xe=pt;xe<=N;xe++){const lt=y-1-xe,ke=Ae+(xe+.5)*Be;for(let ze=0;ze<b;ze++){if(!Ie&&xe===e&&!kt(ze))continue;if(Ve>=q.instanceMatrix.count)break;const D=-Se/2+(ze+.5)*Ee,T=((ft=s.palette[At[lt][ze]])==null?void 0:ft.hex)||"#ccc";Yt.set(T),Pt.position.set(D,ke,.006),Pt.rotation.set(Math.PI/2,0,s.spec.knot_type==="senneh"?.25:0),Pt.scale.set(1,1,1),Pt.updateMatrix(),q.setMatrixAt(Ve,Pt.matrix),q.setColorAt(Ve,Yt),Pt.position.set(D,ke,L?-.01:.014),Pt.rotation.set(Math.PI/2+.18,0,0),Pt.updateMatrix(),K.setMatrixAt(Ve,Pt.matrix),K.setColorAt(Ve,Yt),Ve++}}q.count=Ve,q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),K.count=Ve,K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0);const ct=Ae+(Math.min(e,y-1)+.5)*Be,$e=u.find(xe=>xe.weaver===C)||u[0];if(J.visible=!Ie&&t==="KNOTTING"&&!!$e,Y.visible=!Ie&&(t==="WEFT_PASS_1"||t==="WEFT_PASS_2"),V.visible=!Ie&&t==="BEAT_UP",Q.visible=!Ie&&t==="SHEAR",I.visible=!Ie&&t==="KNOTTING"&&!!$e,we.visible=!Ie&&t==="KNOTTING"&&!!$e,$e&&!Ie&&t==="KNOTTING"){const xe=-Se/2+($e.col+.5)*Ee;J.position.set(xe,ct,L?-.025:.022),I.position.set(xe+Ee*1.6,ct+Be*.4,.02);const lt=ne.get($e.colorCode);if(lt){const ke=f.find(D=>D.code===$e.colorCode);we.material.color.set((ke==null?void 0:ke.hex)||"#a62626");const ze=we.geometry.getAttribute("position");ze.setXYZ(0,lt.x,lt.y,lt.z),ze.setXYZ(1,(lt.x+xe)*.5,(lt.y+ct)*.5-.1,.16),ze.setXYZ(2,xe,ct,.02),ze.needsUpdate=!0}}if(Y.visible&&(Y.position.set(0,ct+Be*.2,.005),Y.material.color.set(t==="WEFT_PASS_1"?"#d5c4a1":"#3a578a")),V.visible){const xe=$e?-Se/2+($e.col+.5)*Ee:0;V.position.set(xe,ct+.04,.045)}if(Q.visible&&Q.position.set(0,ct,.045),_&&!Ie){const xe=$e?$e.col:s.spec.execution_mode==="two_weaver_inward"?Math.floor(C==="left"?b*.25:b*.75):Math.floor(b/2),lt=new ae(-Se/2+(xe+.5)*Ee,ct,0);if(W.lastCamAnchor){const ke=lt.clone().sub(W.lastCamAnchor);Me.position.distanceTo(ge.target)<2.2&&(Me.position.add(ke),ge.target.add(ke))}W.lastCamAnchor=lt}else W.lastCamAnchor=null},[s,e,t,r,u,_,C,L,f,y,b]);const H=W=>{const O=U.current;if(!O)return;const{camera:ie,controls:q,loomDims:K}=O,{carpetW:J,carpetH:Y,yBottom:V,pitchX:I,pitchY:Q}=K,we=V+(Math.min(e,y-1)+.5)*Q,ne=u.find(Me=>Me.weaver===C)||u[0],ge=ne?-J/2+(ne.col+.5)*I:0;W==="workshop"?(q.target.set(0,V+Y*.52,0),ie.position.set(1.95,V+Y*.58,6.15),F(!1)):W==="front"?(q.target.set(0,V+Y*.52,0),ie.position.set(0,V+Y*.52,5.45),F(!1)):W==="side_shed"?(q.target.set(0,we+.25,0),ie.position.set(J*.95,we+.45,1.55)):W==="micro"&&(q.target.set(ge,we,0),ie.position.set(ge+.06,we-.03,L?-.26:.26),g(!0),O.lastCamAnchor=new ae(ge,we,0)),q.update()},j=u[0],ee=je.useMemo(()=>t==="KNOTTING"?iw(l,j==null?void 0:j.col,s.spec.alch_size,f):p,[t,l,j,s.spec.alch_size,f,p]);return E.jsxs("div",{ref:v,className:w?"panel-card loom-stage-card fullscreen":"panel-card loom-stage-card",children:[E.jsxs("div",{className:"loom-toolbar",children:[E.jsxs("div",{children:[E.jsxs("h2",{children:["3D Kashmiri Loom — Kalbaaf Waan (",b,"×",y," knots)"]}),E.jsxs("span",{className:"sub-caption",children:["Drag to orbit 3D loom • Scroll to zoom to warp cylinders • Alch=",s.spec.alch_size]})]}),E.jsxs("div",{className:"row-actions",style:{flexWrap:"wrap"},children:[E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:M,title:"Switch to flat 2D Raster & ΔE Error Heatmap",children:"2D Raster / ΔE"}),E.jsxs("button",{type:"button",className:w?"btn-primary btn-sm":"btn-secondary btn-sm",onClick:$,children:[w?E.jsx(Mg,{size:14}):E.jsx(yg,{size:14}),w?"Exit Full Screen":"Full Screen"]})]})]}),E.jsxs("div",{className:"zoom-controls-bar",children:[E.jsxs("div",{className:"row-actions",style:{flexWrap:"wrap"},children:[E.jsxs("button",{type:"button",className:"btn-secondary btn-sm",onClick:()=>H("workshop"),children:[E.jsx(dv,{size:13})," Workshop 3D"]}),E.jsxs("button",{type:"button",className:"btn-secondary btn-sm",onClick:()=>H("front"),children:[E.jsx(fv,{size:13})," Front Loom"]}),E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:()=>H("side_shed"),children:"Side Shed"}),E.jsxs("button",{type:"button",className:"btn-primary btn-sm",onClick:()=>H("micro"),title:"Zoom directly onto the active warp pair and 3D knot",children:[E.jsx(Sg,{size:13})," Micro Knot"]})]}),E.jsxs("div",{className:"row-actions",style:{flexWrap:"wrap"},children:[E.jsxs("label",{className:"checkbox-row",style:{marginBottom:0},children:[E.jsx("input",{type:"checkbox",checked:_,onChange:W=>g(W.target.checked)}),E.jsx("span",{children:"Follow Weaver"})]}),s.spec.execution_mode==="two_weaver_inward"&&_&&E.jsxs("select",{className:"mini-select",value:C,onChange:W=>k(W.target.value),"aria-label":"Follow weaver side",children:[E.jsx("option",{value:"left",children:"Left (L→R)"}),E.jsx("option",{value:"right",children:"Right (R→L)"})]}),w&&E.jsxs("div",{className:"fs-playback-inline",children:[E.jsxs("button",{type:"button",className:"btn-primary btn-sm",onClick:h.onTogglePlay,children:[h.playing?E.jsx(ff,{size:13}):E.jsx(sc,{size:13}),h.playing?"Pause":h.isComplete?"Replay":"Weave"]}),E.jsxs("button",{type:"button",className:"btn-secondary btn-sm",onClick:h.onStepKnot,disabled:h.isComplete,children:[E.jsx(mf,{size:13})," Knot"]}),E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:h.onStepRun,disabled:h.isComplete,children:"+Run"}),E.jsxs("button",{type:"button",className:"btn-secondary btn-sm",onClick:h.onStepPhase,disabled:h.isComplete,children:[E.jsx(pf,{size:13})," Phase"]}),E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:h.onStepRow,disabled:h.isComplete,children:"Row +1"}),E.jsx("button",{type:"button",className:"btn-ghost btn-sm",onClick:h.onReset,title:"Reset",children:E.jsx(hf,{size:13})}),E.jsx("button",{type:"button",className:h.speakVachun?"btn-primary btn-sm":"btn-ghost btn-sm",onClick:h.onToggleVachun,children:h.speakVachun?E.jsx(ac,{size:13}):E.jsx(gf,{size:13})})]})]})]}),E.jsx("div",{ref:x,className:w?"loom-3d-mount fullscreen-3d":"loom-3d-mount"}),E.jsxs("div",{className:"scrub-bar",children:[E.jsx("span",{className:"mono-small",children:"R1 (Bottom)"}),E.jsx("input",{type:"range",min:0,max:Math.max(0,y-1),value:Math.min(e,y-1),onChange:W=>S(Number(W.target.value))}),E.jsxs("span",{className:"mono-small",children:["R",y," (Top)"]})]}),w&&E.jsxs("div",{className:"fs-instruction-footer",children:[E.jsxs("div",{className:"fs-inst-text",children:[E.jsxs("span",{className:"mono-badge",children:["R",e+1," • ",t]}),E.jsx("span",{children:ee})]}),o&&E.jsx("div",{className:"fs-kud-strip kud-svg-slot",dangerouslySetInnerHTML:{__html:o.row_svg}})]})]})};function Sd(s){const e=Math.min(1,Math.max(0,s/20));return[Math.round(35+215*e),Math.round(165-125*e*e),Math.round(90-65*e)]}function sw(s){const e=s.replace("#","");return[parseInt(e.slice(0,2),16)||0,parseInt(e.slice(2,4),16)||0,parseInt(e.slice(4,6),16)||0]}function aw(s,e,t,r){if(!s||e===void 0||e<0||e>=s.length)return null;const o=s[e];let l=e;for(;l>0&&s[l-1]===o;)l--;let u=e;for(;u+1<s.length&&s[u+1]===o;)u++;const f=r[o],p=u-l+1,h=e-l+1,S=Math.floor(e/t)+1;let M="";if(u+1<s.length){const v=s[u+1];let x=u+1;for(;x+1<s.length&&s[x+1]===v;)x++;const w=r[v];M=` • Up next: ${x-u} × ${(w==null?void 0:w.kashmiri_name)||(w==null?void 0:w.name)} [${w==null?void 0:w.code}]`}return`Tie ${p} × ${(f==null?void 0:f.kashmiri_name)||(f==null?void 0:f.name)} [${f==null?void 0:f.code}] (${h}/${p}) • Alch #${S}${M}`}const ow=({bundle:s,weaveRow:e,phase:t,knotSubstep:r,rowData:o,knotMatrixRow:l,activeCols:u,palette:f,activeChant:p,playback:h,onSeekRow:S,onSwitch3D:M})=>{const v=je.useRef(null),x=je.useRef(null),w=je.useRef(null),P=je.useRef(null),_=je.useRef(null),[g,C]=je.useState(!1),[k,L]=je.useState({w:540,h:440}),[F,U]=je.useState("front_pile"),[y,b]=je.useState(1),[$,H]=je.useState(!0),[j,ee]=je.useState("left"),W=s.spec.height_knots,O=s.spec.width_knots,[ie,q]=je.useState(O/2),[K,J]=je.useState(W/2);je.useEffect(()=>{const Ve=x.current;if(!Ve)return;const N=()=>{const $e=Ve.getBoundingClientRect(),ft=Math.max(320,Math.round($e.width)),xe=g?Math.max(320,Math.round($e.height)):Math.max(360,Math.min(520,Math.round($e.width*.8)));L(lt=>lt.w===ft&&lt.h===xe?lt:{w:ft,h:xe})};N();const ct=new ResizeObserver(N);return ct.observe(Ve),()=>ct.disconnect()},[g]),je.useEffect(()=>{const Ve=()=>{!document.fullscreenElement&&g&&C(!1)},N=ct=>{ct.key==="Escape"&&g&&C(!1)};return document.addEventListener("fullscreenchange",Ve),window.addEventListener("keydown",N),()=>{document.removeEventListener("fullscreenchange",Ve),window.removeEventListener("keydown",N)}},[g]);const Y=()=>{var Ve,N,ct;g?(document.fullscreenElement&&((ct=document.exitFullscreen)==null||ct.call(document).catch(()=>{})),C(!1)):(C(!0),(N=(Ve=v.current)==null?void 0:Ve.requestFullscreen)==null||N.call(Ve).catch(()=>{}))};je.useEffect(()=>{b(1),q(O/2),J(W/2)},[O,W]),je.useEffect(()=>{if(!$||y<=1.01)return;const Ve=t==="COMPLETE"?0:W-1-e;let N=O/2;u.length>0?N=(u.find($e=>$e.weaver===j)||u[0]).col+.5:s.spec.execution_mode==="two_weaver_inward"&&(N=j==="left"?O*.25:O*.75),q(N),J(Ve+.5)},[$,j,y,e,t,u,W,O,s.spec.execution_mode]),je.useEffect(()=>{const Ve=P.current||document.createElement("canvas");Ve.width=O,Ve.height=W;const N=Ve.getContext("2d");if(!N)return;const ct=N.createImageData(O,W),$e=ct.data,ft=s.palette.map(ke=>sw(ke.hex)),xe=s.knot_matrix,lt=s.delta_e_map;for(let ke=0;ke<W;ke++)for(let ze=0;ze<O;ze++){const D=(ke*O+ze)*4;if(F==="error_heatmap"&&lt){const[T,re,Te]=Sd(lt[ke][ze]);$e[D]=T,$e[D+1]=re,$e[D+2]=Te}else{const[T,re,Te]=ft[xe[ke][ze]]||[200,200,200],_e=F==="back_nodes"?.85:1;$e[D]=Math.round(T*_e),$e[D+1]=Math.round(re*_e),$e[D+2]=Math.round(Te*_e)}$e[D+3]=255}N.putImageData(ct,0,0),P.current=Ve},[s,F,W,O]);const V=k.w,I=k.h,Q=16,we=14,ne=28,ge=24,Me=Math.max(100,V-2*(ne+we)),De=Math.max(100,I-2*(ge+Q)),Se=Math.min(Me/O,De/W),te=Se*y,Ae=y<=1.01?O/2:ie,Ee=y<=1.01?W/2:K,Be=V/2-Ae*te,Ie=I/2-Ee*te,Ke=te*O,pt=te*W;je.useEffect(()=>{const Ve=w.current;if(!Ve)return;const N=Ve.getContext("2d");if(!N)return;const ct=window.devicePixelRatio||1;(Ve.width!==V*ct||Ve.height!==I*ct)&&(Ve.width=V*ct,Ve.height=I*ct),N.setTransform(ct,0,0,ct,0,0),N.fillStyle="#efe7d8",N.fillRect(0,0,V,I);const $e=Math.max(0,Math.floor(-Be/te)-1),ft=Math.min(O-1,Math.ceil((V-Be)/te)+1),xe=Math.max(0,Math.floor(-Ie/te)-1),lt=Math.min(W-1,Math.ceil((I-Ie)/te)+1);if(N.fillStyle="#5c3b24",N.fillRect(Be-we,Ie-Q,we,pt+2*Q),N.fillRect(Be+Ke,Ie-Q,we,pt+2*Q),N.fillStyle="#764c2e",N.fillRect(Be-we-4,Ie-Q,Ke+2*we+8,Q),N.fillRect(Be-we-4,Ie+pt,Ke+2*we+8,Q),N.fillStyle="#faf6ee",N.fillRect(Math.max(0,Be),Math.max(0,Ie),Math.min(V,Be+Ke)-Math.max(0,Be),Math.min(I,Ie+pt)-Math.max(0,Ie)),te>=9)for(let ve=$e;ve<=ft;ve++){const ye=Be+ve*te,le=ye+te*.3,he=ye+te*.7;N.strokeStyle="#cbb89d",N.lineWidth=Math.max(1.2,Math.min(3.2,te*.11)),N.beginPath(),N.moveTo(le,Math.max(0,Ie)),N.lineTo(le,Math.min(I,Ie+pt)),N.moveTo(he,Math.max(0,Ie)),N.lineTo(he,Math.min(I,Ie+pt)),N.stroke()}else{N.strokeStyle="rgba(130, 108, 84, 0.35)",N.lineWidth=1;const ve=te>=4?1:Math.max(1,Math.floor(4/Math.max(te,.4)));for(let ye=$e;ye<=ft;ye+=ve){const le=Be+(ye+.5)*te;N.beginPath(),N.moveTo(le,Math.max(0,Ie)),N.lineTo(le,Math.min(I,Ie+pt)),N.stroke()}}const ke=s.spec.alch_size;N.strokeStyle="rgba(142, 46, 34, 0.45)",N.lineWidth=te>=9?1.5:1,N.setLineDash([3,3]);for(let ve=ke;ve<O;ve+=ke){if(ve<$e||ve>ft)continue;const ye=Be+ve*te;N.beginPath(),N.moveTo(ye,Math.max(0,Ie-4)),N.lineTo(ye,Math.min(I,Ie+pt+4)),N.stroke()}N.setLineDash([]);const ze=t==="COMPLETE",D=Math.floor(O/2),T=ve=>{if(ze||t!=="KNOTTING")return!0;if(s.spec.execution_mode==="two_weaver_inward"&&O>=2){const ye=Math.min(r+1,D),le=O-Math.min(r+1,O-D);return ve<ye||ve>=le}return ve<=r},re=s.palette.map(ve=>ve.hex),Te=s.knot_matrix,_e=s.delta_e_map;if(te<5&&P.current){N.imageSmoothingEnabled=!1;const ve=ze?W:e;if(ve>0){const ye=W-ve,le=Ie+ye*te;N.drawImage(P.current,0,ye,O,ve,Be,le,Ke,ve*te)}if(!ze){const ye=W-1-e,le=Ie+ye*te;for(let he=$e;he<=ft;he++){if(!T(he))continue;const Ne=Be+he*te;N.fillStyle=F==="error_heatmap"&&_e?`rgb(${Sd(_e[ye][he]).join(",")})`:re[Te[ye][he]]||"#ccc",N.fillRect(Ne,le,Math.max(1,te+.3),Math.max(1,te+.3))}}}else{const ve=ze?0:Math.max(0,W-1-e),ye=Math.max(xe,ve),le=te>=12&&F!=="error_heatmap";for(let he=ye;he<=lt;he++){const Ne=W-1-he,B=Ie+he*te;for(let me=$e;me<=ft;me++){if(!ze&&Ne===e&&!T(me))continue;const ce=Be+me*te,Ue=Te[he][me];if(F==="error_heatmap"&&_e){N.fillStyle=`rgb(${Sd(_e[he][me]).join(",")})`,N.fillRect(ce,B,te+.25,te+.25);continue}const Re=re[Ue]||"#ccc";le?(N.fillStyle=Re,N.globalAlpha=.24,N.fillRect(ce+.5,B+.5,te-1,te-1),N.globalAlpha=1,F==="back_nodes"?(N.fillStyle="#d9c6a7",N.fillRect(ce+1,B+te*.72,te-2,te*.18),N.fillStyle=Re,N.beginPath(),N.arc(ce+te*.31,B+te*.44,te*.16,0,Math.PI*2),s.spec.knot_type==="ghiordes"&&N.arc(ce+te*.69,B+te*.44,te*.16,0,Math.PI*2),N.fill()):s.spec.knot_type==="senneh"?(N.strokeStyle=Re,N.lineWidth=Math.max(2,te*.22),N.lineCap="round",N.beginPath(),N.arc(ce+te*.32,B+te*.44,te*.19,.2,Math.PI*1.85),N.moveTo(ce+te*.46,B+te*.5),N.lineTo(ce+te*.72,B+te*.38),N.lineTo(ce+te*.64,B+te*.76),N.moveTo(ce+te*.32,B+te*.6),N.lineTo(ce+te*.36,B+te*.8),N.stroke()):(N.strokeStyle=Re,N.lineWidth=Math.max(2,te*.22),N.lineCap="round",N.beginPath(),N.moveTo(ce+te*.42,B+te*.78),N.lineTo(ce+te*.24,B+te*.38),N.lineTo(ce+te*.76,B+te*.38),N.lineTo(ce+te*.58,B+te*.78),N.stroke()),N.strokeStyle="rgba(60,42,26,0.14)",N.lineWidth=.75,N.strokeRect(ce,B,te,te)):(N.fillStyle=Re,N.fillRect(ce,B,te+.25,te+.25),F==="back_nodes"?(N.fillStyle="rgba(0,0,0,0.22)",N.fillRect(ce,B+te*.72,te,te*.25)):(N.fillStyle="rgba(0,0,0,0.10)",N.fillRect(ce,B+te-1,te,1)))}}}if(!ze){const ve=Ie+(W-1-e)*te;N.strokeStyle="#8e2e22",N.lineWidth=te>=10?2:1.4,N.strokeRect(Be-1,ve-.5,Ke+2,Math.max(2,te+1)),t==="WEFT_PASS_1"||t==="WEFT_PASS_2"?(N.strokeStyle=t==="WEFT_PASS_1"?"#c29b61":"#2f4b7c",N.lineWidth=t==="WEFT_PASS_1"?Math.max(2,te*.32):Math.max(1.5,te*.18),N.beginPath(),N.moveTo(Math.max(0,Be),ve+te*.76),N.lineTo(Math.min(V,Be+Ke),ve+te*.76),N.stroke()):t==="BEAT_UP"?(N.fillStyle="rgba(42, 31, 24, 0.85)",N.fillRect(Math.max(0,Be-2),ve-Math.max(5,te*.25),Math.min(V,Ke+4),Math.max(4,te*.22))):t==="SHEAR"&&(N.strokeStyle="#c43e2c",N.lineWidth=2,N.setLineDash([5,3]),N.beginPath(),N.moveTo(Math.max(0,Be-4),ve+te*.45),N.lineTo(Math.min(V,Be+Ke+4),ve+te*.45),N.stroke(),N.setLineDash([]));for(const ye of u){const le=Be+(ye.col+.5)*te;te>=10&&(N.strokeStyle=ye.weaver==="right"?"#1d3566":"#a62626",N.lineWidth=2.2,N.strokeRect(Be+ye.col*te+1,ve+1,te-2,te-2)),N.fillStyle=ye.weaver==="right"?"#1d3566":"#a62626",N.beginPath(),N.moveTo(le,ve-2),N.lineTo(le-5,ve-10),N.lineTo(le+5,ve-10),N.closePath(),N.fill()}}if(s.spec.execution_mode==="two_weaver_inward"&&O>=2){const ve=Be+Math.floor(O/2)*te;N.strokeStyle="rgba(29, 53, 102, 0.45)",N.setLineDash([2,3]),N.beginPath(),N.moveTo(ve,Math.max(0,Ie-8)),N.lineTo(ve,Math.min(I,Ie+pt+8)),N.stroke(),N.setLineDash([])}if(te>=11){N.fillStyle="rgba(37, 27, 20, 0.82)",N.fillRect(0,0,V,20),N.fillStyle="#f6efe3",N.font="600 10px ui-monospace, SFMono-Regular, monospace",N.textAlign="center";const ve=te>=22?1:5;for(let ye=$e;ye<=ft;ye++)if((ye+1)%ve===0||ye===0){const le=Be+(ye+.5)*te;le>18&&le<V-18&&N.fillText(`${ye+1}`,le,13.5)}ze||(N.fillStyle="rgba(142, 46, 34, 0.90)",N.fillRect(4,I-22,146,18),N.fillStyle="#fff",N.textAlign="left",N.fillText(`Active Row R${e+1} (${Math.round(y*10)/10}×)`,9,I-9))}},[s,e,t,r,u,F,W,O,y,Be,Ie,te,Ke,pt,V,I]);const Mt=Ve=>{Ve.preventDefault();const N=Ve.currentTarget.getBoundingClientRect(),ct=(Ve.clientX-N.left)/N.width*V,$e=(Ve.clientY-N.top)/N.height*I,ft=(ct-Be)/te,xe=($e-Ie)/te,lt=Ve.deltaY<0?1.25:.8,ke=Math.max(1,Math.min(32,y*lt)),ze=Se*ke;b(ke),ke<=1.01?(q(O/2),J(W/2)):(H(!1),q(Math.max(0,Math.min(O,ft-(ct-V/2)/ze))),J(Math.max(0,Math.min(W,xe-($e-I/2)/ze))))},St=Ve=>{y<=1.01||(Ve.currentTarget.setPointerCapture(Ve.pointerId),H(!1),_.current={x:Ve.clientX,y:Ve.clientY,camCol:Ae,camRow:Ee})},At=Ve=>{if(!_.current)return;const N=Ve.currentTarget.getBoundingClientRect(),ct=V/N.width,$e=I/N.height,ft=(Ve.clientX-_.current.x)*ct/te,xe=(Ve.clientY-_.current.y)*$e/te;q(Math.max(0,Math.min(O,_.current.camCol-ft))),J(Math.max(0,Math.min(W,_.current.camRow-xe)))},un=()=>{_.current=null},kt=Math.max(4,Math.min(28,22/Se)),Pt=u[0],Yt=je.useMemo(()=>t==="KNOTTING"?aw(l,Pt==null?void 0:Pt.col,s.spec.alch_size,f):p,[t,l,Pt,s.spec.alch_size,f,p]);return E.jsxs("div",{ref:v,className:g?"panel-card loom-stage-card fullscreen":"panel-card loom-stage-card",children:[E.jsxs("div",{className:"loom-toolbar",children:[E.jsxs("div",{children:[E.jsxs("h2",{children:["Virtual Loom (",O,"×",W," knots)"]}),E.jsxs("span",{className:"sub-caption",children:["Wheel/Drag to zoom from whole carpet to individual warp pairs • Alch=",s.spec.alch_size]})]}),E.jsxs("div",{className:"row-actions",style:{flexWrap:"wrap"},children:[E.jsxs("div",{className:"segmented",children:[E.jsx("button",{type:"button",className:F==="front_pile"?"seg active":"seg",onClick:()=>U("front_pile"),children:"Front Pile"}),E.jsx("button",{type:"button",className:F==="back_nodes"?"seg active":"seg",onClick:()=>U("back_nodes"),children:"Back Nodes"}),s.delta_e_map&&E.jsx("button",{type:"button",className:F==="error_heatmap"?"seg active":"seg",onClick:()=>U("error_heatmap"),children:"ΔE Error"})]}),M&&E.jsx("button",{type:"button",className:"btn-primary btn-sm",onClick:M,title:"Return to 3D Kashmiri Loom",children:"3D Real Loom"}),E.jsxs("button",{type:"button",className:g?"btn-primary btn-sm":"btn-secondary btn-sm",onClick:Y,title:g?"Exit Full Screen (Esc)":"Open Loom in Full Screen",children:[g?E.jsx(Mg,{size:14}):E.jsx(yg,{size:14}),g?"Exit Full Screen":"Full Screen"]})]})]}),E.jsxs("div",{className:"zoom-controls-bar",children:[E.jsxs("div",{className:"row-actions",style:{flexWrap:"wrap"},children:[E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:()=>b(Ve=>Math.max(1,Ve/1.4)),disabled:y<=1.01,title:"Zoom out",children:E.jsx(_v,{size:13})}),E.jsxs("span",{className:"mono-badge",children:[y.toFixed(1),"× (",te.toFixed(1),"px/knot)"]}),E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:()=>b(Ve=>Math.min(32,Ve*1.4)),title:"Zoom in to micro warp pairs",children:E.jsx(gv,{size:13})}),E.jsxs("button",{type:"button",className:y>2?"btn-primary btn-sm":"btn-secondary btn-sm",onClick:()=>{b(kt),H(!0)},title:"Zoom directly to individual warp threads & follow active weaver",children:[E.jsx(Sg,{size:13})," Micro Zoom"]}),E.jsx("button",{type:"button",className:"btn-ghost btn-sm",onClick:()=>{b(1),q(O/2),J(W/2)},title:"Fit full loom",children:"Fit"})]}),E.jsxs("div",{className:"row-actions",style:{flexWrap:"wrap"},children:[E.jsxs("label",{className:"checkbox-row",style:{marginBottom:0},children:[E.jsx("input",{type:"checkbox",checked:$,onChange:Ve=>H(Ve.target.checked)}),E.jsx("span",{children:"Follow Weaver"})]}),s.spec.execution_mode==="two_weaver_inward"&&$&&E.jsxs("select",{className:"mini-select",value:j,onChange:Ve=>ee(Ve.target.value),"aria-label":"Follow weaver side",children:[E.jsx("option",{value:"left",children:"Left (L→R)"}),E.jsx("option",{value:"right",children:"Right (R→L)"})]}),g&&E.jsxs("div",{className:"fs-playback-inline",children:[E.jsxs("button",{type:"button",className:"btn-primary btn-sm",onClick:h.onTogglePlay,children:[h.playing?E.jsx(ff,{size:13}):E.jsx(sc,{size:13}),h.playing?"Pause":h.isComplete?"Replay":"Weave"]}),E.jsxs("button",{type:"button",className:"btn-secondary btn-sm",onClick:h.onStepKnot,disabled:h.isComplete,children:[E.jsx(mf,{size:13})," Knot"]}),E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:h.onStepRun,disabled:h.isComplete,children:"+Run"}),E.jsxs("button",{type:"button",className:"btn-secondary btn-sm",onClick:h.onStepPhase,disabled:h.isComplete,children:[E.jsx(pf,{size:13})," Phase"]}),E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:h.onStepRow,disabled:h.isComplete,children:"Row +1"}),E.jsx("button",{type:"button",className:"btn-ghost btn-sm",onClick:h.onReset,title:"Reset",children:E.jsx(hf,{size:13})}),E.jsx("button",{type:"button",className:h.speakVachun?"btn-primary btn-sm":"btn-ghost btn-sm",onClick:h.onToggleVachun,children:h.speakVachun?E.jsx(ac,{size:13}):E.jsx(gf,{size:13})})]})]})]}),E.jsx("div",{ref:x,className:g?"canvas-wrap fullscreen-wrap":"canvas-wrap",children:E.jsx("canvas",{ref:w,className:"loom-canvas",style:{width:`${V}px`,height:`${I}px`,cursor:y>1.01?"grab":"zoom-in"},onWheel:Mt,onPointerDown:St,onPointerMove:At,onPointerUp:un})}),E.jsxs("div",{className:"scrub-bar",children:[E.jsx("span",{className:"mono-small",children:"R1 (Bottom)"}),E.jsx("input",{type:"range",min:0,max:Math.max(0,W-1),value:Math.min(e,W-1),onChange:Ve=>S(Number(Ve.target.value))}),E.jsxs("span",{className:"mono-small",children:["R",W," (Top)"]})]}),g&&E.jsxs("div",{className:"fs-instruction-footer",children:[E.jsxs("div",{className:"fs-inst-text",children:[E.jsxs("span",{className:"mono-badge",children:["R",e+1," • ",t]}),E.jsx("span",{children:Yt})]}),o&&E.jsx("div",{className:"fs-kud-strip kud-svg-slot",dangerouslySetInnerHTML:{__html:o.row_svg}})]})]})},lw={KNOTTING:"Step 1 — Tying Pile Knot",WEFT_PASS_1:"Step 2 — Cushioning Weft Shot (Thick)",WEFT_PASS_2:"Step 3 — Locking Weft Shot (Thin)",BEAT_UP:"Step 4 — Dast-e-Panja Comb Beat-Up",SHEAR:"Step 5 — Meqraz Pile Trimming",COMPLETE:"Carpet Complete"};function cw(s,e,t){if(!s||e<0||e>=s.length)return null;const r=s[e];let o=e;for(;o>0&&s[o-1]===r;)o--;let l=e;for(;l+1<s.length&&s[l+1]===r;)l++;let u=null,f=null;if(l+1<s.length){u=s[l+1];let p=l+1;for(;p+1<s.length&&s[p+1]===u;)p++;f=p-(l+1)+1}return{runColorIdx:r,runLength:l-o+1,knotIndexInRun:e-o+1,alchIndex:Math.floor(e/t)+1,colInAlch:e%t+1,nextColorIdx:u,nextRunLength:f}}const uw=({spec:s,phase:e,weaveRow:t,rowData:r,knotMatrixRow:o,activeCols:l,palette:u,activeChant:f})=>{const p=l[0],h=p&&u.find(x=>x.code===p.colorCode)||u[0],S=(h==null?void 0:h.hex)||"#a62626",M=je.useMemo(()=>e!=="KNOTTING"||!p||!o?null:cw(o,p.col,s.alch_size),[e,p,o,s.alch_size]),v=(M==null?void 0:M.nextColorIdx)!==null&&(M==null?void 0:M.nextColorIdx)!==void 0?u[M.nextColorIdx]:null;return E.jsxs("div",{className:"panel-card micro-card",children:[E.jsxs("div",{className:"micro-header",children:[E.jsxs("div",{children:[E.jsxs("h2",{children:["Follow-Along Instruction HUD: ",lw[e]]}),E.jsxs("span",{className:"sub-caption",children:["Row R",t+1," • ",s.knot_type==="senneh"?"Persian Senneh Knot":"Turkish Ghiordes Knot"," • ",s.weft_mode==="double"?"Double Weft":"Single Weft"]})]}),p&&e==="KNOTTING"&&E.jsxs("div",{className:"active-knot-badge",children:[E.jsx("span",{className:"swatch",style:{background:S}}),E.jsxs("span",{children:["Col ",p.col+1," • Alch ",Math.floor(p.col/s.alch_size)+1," •"," ",(h==null?void 0:h.kashmiri_name)||(h==null?void 0:h.name)," [",p.colorCode,"]"]})]})]}),e==="KNOTTING"&&M&&E.jsxs("div",{className:"follow-hud",children:[E.jsxs("div",{className:"follow-hud-main",children:[E.jsx("span",{className:"swatch-lg",style:{background:S}}),E.jsxs("div",{children:[E.jsxs("div",{className:"follow-title",children:["Tie ",E.jsxs("strong",{children:[M.runLength," × ",(h==null?void 0:h.kashmiri_name)||(h==null?void 0:h.name)]})," ",E.jsx("span",{className:"mono-badge",children:h==null?void 0:h.code}),E.jsxs("span",{className:"mono-badge",style:{marginLeft:6},children:["Knot ",M.knotIndexInRun," / ",M.runLength]})]}),E.jsxs("div",{className:"follow-sub",children:["Alch #",M.alchIndex," (warp pair ",M.colInAlch,"/",s.alch_size,")",v&&M.nextRunLength?E.jsxs("span",{children:[" ","• Up next: ",E.jsxs("strong",{children:[M.nextRunLength," × ",v.kashmiri_name||v.name," [",v.code,"]"]})]}):E.jsx("span",{children:" • Final run before row weft"})]})]})]}),E.jsx("div",{className:"run-progress-track",children:E.jsx("div",{className:"run-progress-fill",style:{width:`${M.knotIndexInRun/M.runLength*100}%`,background:S}})})]}),E.jsxs("div",{className:"micro-body",children:[E.jsxs("div",{className:"micro-grid-split",children:[E.jsxs("svg",{viewBox:"0 0 360 138",className:"micro-svg",role:"img","aria-label":"Micro loom operation",children:[E.jsx("rect",{x:"0",y:"0",width:"360",height:"138",rx:"8",fill:"#fbf7ef",stroke:"#d5c6b0"}),E.jsx("rect",{x:"30",y:"106",width:"300",height:"22",rx:"4",fill:"#d9c6a7",stroke:"#9d8360"}),E.jsx("text",{x:"180",y:"121",textAnchor:"middle",fontSize:"10",fill:"#4f3a25",fontFamily:"monospace",children:"Previously Beaten Row (Fell Line)"}),E.jsx("line",{x1:"140",y1:"14",x2:"140",y2:"110",stroke:"#cbb89d",strokeWidth:"7",strokeLinecap:"round"}),E.jsx("line",{x1:"220",y1:"14",x2:"220",y2:"110",stroke:"#cbb89d",strokeWidth:"7",strokeLinecap:"round"}),E.jsx("text",{x:"140",y:"12",textAnchor:"middle",fontSize:"9.5",fill:"#6b5139",children:"Warp A"}),E.jsx("text",{x:"220",y:"12",textAnchor:"middle",fontSize:"9.5",fill:"#6b5139",children:"Warp B"}),e==="KNOTTING"&&s.knot_type==="senneh"&&E.jsxs("g",{children:[E.jsx("path",{d:"M 118 48 C 118 74, 160 76, 160 62 C 160 48, 122 48, 122 68 C 122 86, 238 86, 238 66 C 238 52, 204 50, 182 82",fill:"none",stroke:S,strokeWidth:"7.5",strokeLinecap:"round"}),E.jsx("line",{x1:"182",y1:"82",x2:"180",y2:"100",stroke:S,strokeWidth:"7.5",strokeLinecap:"round"}),E.jsx("line",{x1:"118",y1:"48",x2:"105",y2:"86",stroke:S,strokeWidth:"7.5",strokeLinecap:"round"}),E.jsx("text",{x:"262",y:"42",fontSize:"10",fill:"#4f3a25",children:"Asymmetrical loop:"}),E.jsx("text",{x:"262",y:"56",fontSize:"10",fill:"#4f3a25",children:"encircles Warp A,"}),E.jsx("text",{x:"262",y:"70",fontSize:"10",fill:"#4f3a25",children:"passes behind B"})]}),e==="KNOTTING"&&s.knot_type==="ghiordes"&&E.jsxs("g",{children:[E.jsx("path",{d:"M 172 90 L 122 62 C 122 44, 158 44, 158 62 L 202 62 C 202 44, 238 44, 238 62 L 188 90",fill:"none",stroke:S,strokeWidth:"7.5",strokeLinecap:"round",strokeLinejoin:"round"}),E.jsx("text",{x:"262",y:"42",fontSize:"10",fill:"#4f3a25",children:"Symmetrical collar:"}),E.jsx("text",{x:"262",y:"56",fontSize:"10",fill:"#4f3a25",children:"both ends emerge"}),E.jsx("text",{x:"262",y:"70",fontSize:"10",fill:"#4f3a25",children:"between A & B"})]}),(e==="WEFT_PASS_1"||e==="WEFT_PASS_2")&&E.jsxs("g",{children:[E.jsx("path",{d:"M 35 78 Q 90 60, 140 78 T 220 78 T 325 78",fill:"none",stroke:e==="WEFT_PASS_1"?"#b38b59":"#2f4b7c",strokeWidth:e==="WEFT_PASS_1"?"8":"4.5",strokeLinecap:"round"}),E.jsx("text",{x:"180",y:"44",textAnchor:"middle",fontSize:"11",fill:"#2a1f18",fontWeight:"600",children:e==="WEFT_PASS_1"?"Weft 1 (Thick/Slack): Cushions knot row":"Weft 2 (Thin/Taut): Locks & staggers warps"})]}),e==="BEAT_UP"&&E.jsxs("g",{children:[E.jsx("rect",{x:"95",y:"24",width:"170",height:"15",rx:"3",fill:"#3a3532"}),[110,128,146,164,182,200,218,236,250].map(x=>E.jsx("rect",{x,y:"39",width:"5",height:"30",rx:"1.5",fill:"#59524d"},x)),E.jsx("path",{d:"M 180 72 L 180 88 M 173 82 L 180 90 L 187 82",stroke:"#8e2e22",strokeWidth:"2.4",fill:"none"}),E.jsx("text",{x:"180",y:"100",textAnchor:"middle",fontSize:"10",fill:"#8e2e22",fontWeight:"600",children:"Dast-e-Panja beating knots + weft onto fell line"})]}),e==="SHEAR"&&E.jsxs("g",{children:[[120,145,175,205,235].map(x=>E.jsx("line",{x1:x,y1:"58",x2:x,y2:"104",stroke:S,strokeWidth:"6",strokeLinecap:"round"},x)),E.jsx("line",{x1:"65",y1:"62",x2:"295",y2:"62",stroke:"#8e2e22",strokeWidth:"2",strokeDasharray:"5,3"}),E.jsxs("text",{x:"180",y:"42",textAnchor:"middle",fontSize:"11",fill:"#8e2e22",fontWeight:"600",children:["Meqraz Shears — Trimming pile to ",s.pile_height_mm," mm"]})]}),e==="COMPLETE"&&E.jsxs("text",{x:"180",y:"68",textAnchor:"middle",fontSize:"13",fill:"#1e6b43",fontWeight:"600",children:["All ",s.height_knots," rows woven & trimmed!"]})]}),r&&E.jsxs("div",{className:"active-row-kud-strip",children:[E.jsxs("span",{className:"mono-small",children:["Active Talim Strip (R",t+1,"):"]}),E.jsx("div",{className:"kud-svg-slot",dangerouslySetInnerHTML:{__html:r.row_svg}})]})]}),E.jsxs("div",{className:"chant-banner",children:[E.jsx("span",{className:"chant-label",children:"Vachun Callout:"}),E.jsx("span",{className:"chant-text",children:f})]})]})]})};function gg(s,e,t="text/plain"){const r=new Blob([e],{type:t}),o=URL.createObjectURL(r),l=document.createElement("a");l.href=o,l.download=s,l.click(),URL.revokeObjectURL(o)}const dw=({bundle:s,activeRow:e,dslError:t,compilingDsl:r,onSelectRow:o,onCompileDsl:l})=>{const[u,f]=je.useState("symbolic_kud"),[p,h]=je.useState(s.talim_dsl),[S,M]=je.useState(0),v=je.useRef(null),x=40,w=Math.max(1,Math.ceil(s.rows.length/x));je.useEffect(()=>{h(s.talim_dsl),M(0)},[s.talim_dsl]),je.useEffect(()=>{const _=Math.floor(e/x);M(_)},[e]),je.useEffect(()=>{u!=="dsl_editor"&&v.current&&v.current.scrollIntoView({block:"nearest",behavior:"smooth"})},[e,u,S]);const P=s.rows.slice(S*x,(S+1)*x);return E.jsxs("div",{className:"talim-panel-inner",children:[E.jsxs("div",{className:"talim-subbar",children:[E.jsxs("div",{className:"segmented",children:[E.jsxs("button",{type:"button",className:u==="symbolic_kud"?"seg active":"seg",onClick:()=>f("symbolic_kud"),children:[E.jsx(cv,{size:13})," Symbolic Kud"]}),E.jsxs("button",{type:"button",className:u==="numeric_chant"?"seg active":"seg",onClick:()=>f("numeric_chant"),children:[E.jsx(ac,{size:13})," Numeric & Vachun"]}),E.jsxs("button",{type:"button",className:u==="dsl_editor"?"seg active":"seg",onClick:()=>f("dsl_editor"),children:[E.jsx(uv,{size:13})," Edit Talim DSL"]})]}),E.jsxs("div",{className:"row-actions",children:[E.jsxs("button",{type:"button",className:"btn-ghost",onClick:()=>gg("design.talim",s.talim_dsl),title:"Download Talim DSL",children:[E.jsx(dm,{size:13})," .talim"]}),E.jsxs("button",{type:"button",className:"btn-ghost",onClick:()=>gg("talim_kud.svg",s.talim_scroll_svg,"image/svg+xml"),title:"Download Authentic Symbolic SVG",children:[E.jsx(dm,{size:13})," .svg"]})]})]}),u==="symbolic_kud"&&E.jsxs("div",{className:"kud-scroll-list",children:[E.jsxs("div",{className:"kud-legend",children:[E.jsx("span",{children:"Read top → bottom • Click any row to jump loom • Hover glyph for count & dye shade"}),w>1&&E.jsxs("div",{className:"kud-pager",children:[E.jsx("button",{type:"button",className:"btn-ghost btn-sm",disabled:S===0,onClick:()=>M(_=>Math.max(0,_-1)),children:"Prev"}),E.jsxs("span",{className:"mono-small",children:["R",S*x+1,"–",Math.min(s.rows.length,(S+1)*x)," / ",s.rows.length]}),E.jsx("button",{type:"button",className:"btn-ghost btn-sm",disabled:S>=w-1,onClick:()=>M(_=>Math.min(w-1,_+1)),children:"Next"})]})]}),P.map(_=>{const g=_.weave_row===e;return E.jsx("button",{ref:g?v:void 0,type:"button",className:g?"kud-row active":"kud-row",onClick:()=>o(_.weave_row),children:E.jsx("div",{className:"kud-svg-slot",dangerouslySetInnerHTML:{__html:_.row_svg}})},_.weave_row)})]}),u==="numeric_chant"&&E.jsxs("div",{className:"chant-scroll-list",children:[w>1&&E.jsxs("div",{className:"kud-pager",style:{marginBottom:6},children:[E.jsx("button",{type:"button",className:"btn-ghost btn-sm",disabled:S===0,onClick:()=>M(_=>Math.max(0,_-1)),children:"Prev"}),E.jsxs("span",{className:"mono-small",children:["R",S*x+1,"–",Math.min(s.rows.length,(S+1)*x)," / ",s.rows.length]}),E.jsx("button",{type:"button",className:"btn-ghost btn-sm",disabled:S>=w-1,onClick:()=>M(_=>Math.min(w-1,_+1)),children:"Next"})]}),P.map(_=>{const g=_.weave_row===e,C=_.repeat_of_prev?"PORAS-PETTH (repeat previous row)":_.blocks.map(k=>k.map(L=>L.kind==="run"?`${L.count}${L.color_code}`:L.op).join(" ")).join(" / ");return E.jsxs("button",{ref:g?v:void 0,type:"button",className:g?"chant-row-item active":"chant-row-item",onClick:()=>o(_.weave_row),children:[E.jsxs("div",{className:"chant-row-top",children:[E.jsxs("span",{className:"mono-badge",children:["R",_.weave_row+1]}),E.jsx("code",{className:"dsl-inline",children:C})]}),E.jsx("div",{className:"chant-row-sub",children:_.full_chant}),_.left_chant&&_.right_chant&&E.jsxs("div",{className:"chant-split",children:[E.jsx("span",{children:_.left_chant}),E.jsx("span",{children:_.right_chant})]})]},_.weave_row)})]}),u==="dsl_editor"&&E.jsxs("div",{className:"dsl-editor-wrap",children:[E.jsxs("p",{className:"hint",children:["Edit or paste any Talim script below (supports ",E.jsx("code",{children:"@size"}),", ",E.jsx("code",{children:"@color"}),","," ",E.jsx("code",{children:"/"})," Alch blocks, and ",E.jsx("code",{children:"PORAS"}),"), then load it directly onto the virtual loom."]}),E.jsx("textarea",{className:"dsl-textarea",value:p,onChange:_=>h(_.target.value),spellCheck:!1}),t&&E.jsx("div",{className:"error-banner",children:t}),E.jsxs("button",{type:"button",className:"btn-primary",disabled:r,onClick:()=>l(p),children:[E.jsx(sc,{size:14})," ",r?"Parsing & Loading…":"Compile Talim & Load onto Loom"]})]})]})},_g={preset:"kashmiri_medallion",image_base64:null,title:"Kashmiri Toranj Medallion",width_knots:48,height_knots:48,kpsi:18,alch_size:20,knot_type:"senneh",weft_mode:"double",execution_mode:"two_weaver_inward",pile_height_mm:6,num_colors:5,lambda_transition:25,compress_poras_petth:!1,use_heritage_palette:!0,labor_preset:"trainee",pile_yarn_tex:220,run_pareto:!0,resample_mode:"crisp"};function fw(){var te;const[s,e]=je.useState(null),[t,r]=je.useState(_g),[o,l]=je.useState(null),[u,f]=je.useState(!1),[p,h]=je.useState(!1),[S,M]=je.useState(null),[v,x]=je.useState(null),[w,P]=je.useState("talim"),[_,g]=je.useState("3d"),[C,k]=je.useState(0),[L,F]=je.useState(0),[U,y]=je.useState(0),[b,$]=je.useState(!1),[H,j]=je.useState(!1),[ee,W]=je.useState("fast"),[O,ie]=je.useState(!1),q=je.useCallback(()=>{j(!1),k(0),F(0),y(0),$(!1)},[]),K=je.useCallback(async Ae=>{const Ee=Ae||t;f(!0),x(null),M(null);try{const Be=await xv(Ee);l(Be),q()}catch(Be){x(Be instanceof Error?Be.message:String(Be))}finally{f(!1)}},[t,q]);je.useEffect(()=>{vv().then(Ae=>e(Ae)).catch(()=>{}),K(_g)},[]);const J=async()=>{h(!0),x(null);try{const Ae=await yv({preset:t.preset,image_base64:t.image_base64,physical_width_inches:t.width_knots/t.kpsi,physical_height_inches:t.height_knots/t.kpsi,num_colors:t.num_colors,lambda_transition:t.lambda_transition,use_heritage_palette:t.use_heritage_palette,labor_preset:t.labor_preset});l(Ee=>Ee&&{...Ee,pareto:Ae}),P("analytics")}catch(Ae){x(Ae instanceof Error?Ae.message:String(Ae))}finally{h(!1)}},Y=async Ae=>{f(!0),M(null);try{const Ee=await Sv(Ae,t.labor_preset,t.pile_yarn_tex);l(Ee),q()}catch(Ee){M(Ee instanceof Error?Ee.message:String(Ee))}finally{f(!1)}},V=je.useMemo(()=>o?o.spec.weft_mode==="double"?["KNOTTING","WEFT_PASS_1","WEFT_PASS_2","BEAT_UP","SHEAR"]:["KNOTTING","WEFT_PASS_1","BEAT_UP","SHEAR"]:["KNOTTING"],[o]),I=b?"COMPLETE":V[L]||"KNOTTING",Q=je.useMemo(()=>{if(!o)return 1;const Ae=o.spec.width_knots;return o.spec.execution_mode==="two_weaver_inward"&&Ae>=2?Math.ceil(Ae/2):Ae},[o]),we=je.useCallback((Ae=1)=>{if(!o||b)return;const Ee=o.spec.height_knots;V[L]==="KNOTTING"?U+Ae<Q?y(Ie=>Ie+Ae):(F(1),y(0)):L+1<V.length?F(Ie=>Ie+1):C+1<Ee?(k(Ie=>Ie+1),F(0),y(0)):($(!0),j(!1))},[o,b,V,L,U,Q,C]),ne=je.useCallback(()=>{if(!o||b)return;const Ae=o.spec.height_knots;L+1<V.length?(F(Ee=>Ee+1),y(0)):C+1<Ae?(k(Ee=>Ee+1),F(0),y(0)):($(!0),j(!1))},[o,b,L,V.length,C]),ge=je.useCallback(()=>{if(!o||b)return;const Ae=o.spec.height_knots;C+1<Ae?(k(Ee=>Ee+1),F(0),y(0)):($(!0),j(!1))},[o,b,C]),Me=je.useCallback(()=>{if(!o||b)return;const Ae=o.spec.height_knots,Ee=o.spec.width_knots;if(V[L]!=="KNOTTING"){ne();return}const Ie=Ae-1-C,Ke=o.knot_matrix[Ie];if(!Ke)return;let pt=U;if(o.spec.execution_mode==="two_weaver_inward"&&Ee>=2){const At=Math.floor(Ee/2);pt=U<At?U:Ee-1-U}const Mt=Ke[pt];let St=1;if(o.spec.execution_mode==="two_weaver_inward"&&Ee>=2){const At=Math.floor(Ee/2);if(U<At)for(;U+St<At&&Ke[U+St]===Mt;)St++;else for(;U+St<Q&&Ke[Ee-1-(U+St)]===Mt;)St++}else for(;U+St<Ee&&Ke[U+St]===Mt;)St++;we(St)},[o,b,V,L,C,U,Q,we,ne]);je.useEffect(()=>{const Ae=Ee=>{var Ie;const Be=(Ie=Ee.target)==null?void 0:Ie.tagName;Be==="INPUT"||Be==="TEXTAREA"||Be==="SELECT"||(Ee.code==="Space"?(Ee.preventDefault(),we(1)):Ee.code==="Enter"&&(Ee.preventDefault(),Me()))};return window.addEventListener("keydown",Ae),()=>window.removeEventListener("keydown",Ae)},[we,Me]),je.useEffect(()=>{if(!H||!o||b)return;const Ae=ee==="knot"?130:ee==="fast"?32:120,Ee=window.setInterval(()=>{ee==="row"?ge():we(ee==="fast"?Math.max(1,Math.floor(Q/8)):1)},Ae);return()=>window.clearInterval(Ee)},[H,o,b,ee,we,ge,Q]),je.useEffect(()=>{var Be;if(!O||!o||b||!("speechSynthesis"in window))return;const Ae=(Be=o.rows[C])==null?void 0:Be.full_chant;if(!Ae)return;window.speechSynthesis.cancel();const Ee=new SpeechSynthesisUtterance(Ae);Ee.rate=1.15,window.speechSynthesis.speak(Ee)},[O,C,o,b]);const De=je.useMemo(()=>{if(!o||I!=="KNOTTING")return[];const Ae=o.spec.height_knots,Ee=o.spec.width_knots,Be=Ae-1-C,Ie=o.palette.map(pt=>pt.code),Ke=o.knot_matrix[Be];if(!Ke)return[];if(o.spec.execution_mode==="two_weaver_inward"&&Ee>=2){const pt=Math.floor(Ee/2),Mt=[];U<pt&&Mt.push({col:U,weaver:"left",colorCode:Ie[Ke[U]]});const St=Ee-1-U;return St>=pt&&Mt.push({col:St,weaver:"right",colorCode:Ie[Ke[St]]}),Mt}return[{col:U,weaver:"single",colorCode:Ie[Ke[U]]}]},[o,I,C,U]),Se=o?b?"Carpet complete — ready for final unmounting & shearing.":((te=o.rows[C])==null?void 0:te.full_chant)||"":"";return E.jsxs("div",{className:"app-shell",children:[E.jsxs("header",{className:"topbar",children:[E.jsxs("div",{className:"brand",children:[E.jsx("span",{className:"brand-mark",children:"ت"}),E.jsxs("div",{children:[E.jsx("h1",{children:"Kashmir Talim Loom Studio"}),E.jsx("span",{className:"brand-sub",children:"Complexity-Aware Carpet Raster Compiler & Closed-Loop Virtual Loom"})]})]}),o&&E.jsxs("div",{className:"playback-bar",children:[E.jsxs("button",{type:"button",className:"btn-primary btn-sm",onClick:()=>{b&&q(),j(Ae=>!Ae)},children:[H?E.jsx(ff,{size:14}):E.jsx(sc,{size:14}),H?"Pause":b?"Replay":"Weave"]}),E.jsxs("button",{type:"button",className:"btn-secondary btn-sm",onClick:()=>we(1),disabled:b,title:"Tie 1 knot (Spacebar)",children:[E.jsx(mf,{size:14})," Knot"]}),E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:Me,disabled:b,title:"Complete current Talim color run (Enter)",children:"+Run"}),E.jsxs("button",{type:"button",className:"btn-secondary btn-sm",onClick:ne,disabled:b,children:[E.jsx(pf,{size:14})," Phase"]}),E.jsx("button",{type:"button",className:"btn-secondary btn-sm",onClick:ge,disabled:b,children:"Row +1"}),E.jsx("button",{type:"button",className:"btn-ghost btn-sm",onClick:q,title:"Reset loom to R1",children:E.jsx(hf,{size:14})}),E.jsxs("select",{className:"speed-select",value:ee,onChange:Ae=>W(Ae.target.value),"aria-label":"Playback speed",children:[E.jsx("option",{value:"knot",children:"1× Knot-by-Knot"}),E.jsx("option",{value:"fast",children:"8× Fast Knotting"}),E.jsx("option",{value:"row",children:"Row-by-Row"})]}),E.jsxs("button",{type:"button",className:O?"btn-primary btn-sm":"btn-ghost btn-sm",onClick:()=>{O&&"speechSynthesis"in window&&window.speechSynthesis.cancel(),ie(Ae=>!Ae)},title:"Toggle spoken Vachun chant",children:[O?E.jsx(ac,{size:14}):E.jsx(gf,{size:14})," Vachun"]})]})]}),v&&E.jsx("div",{className:"error-banner global-err",children:v}),E.jsxs("main",{className:"workspace-grid",children:[E.jsx(wv,{params:t,presets:s,loading:u,paretoLoading:p,hasUploadedImage:!!t.image_base64,onChange:Ae=>r(Ee=>({...Ee,...Ae})),onUploadImage:(Ae,Ee)=>{const Be={...t,image_base64:Ae,title:Ee,use_heritage_palette:!1};r(Be),K(Be)},onClearUpload:()=>r(Ae=>({...Ae,image_base64:null})),onCompile:()=>K(),onRunPareto:J}),E.jsx("section",{className:"center-stage",children:o?E.jsxs(E.Fragment,{children:[E.jsxs("div",{className:"summary-strip",children:[E.jsxs("span",{children:[E.jsx("strong",{children:"N:"})," ",o.complexity.total_knots.toLocaleString()]}),E.jsxs("span",{children:[E.jsx("strong",{children:"I:"})," ",o.complexity.instruction_count.toLocaleString()]}),E.jsxs("span",{children:[E.jsx("strong",{children:"C = I/N:"})," ",o.complexity.complexity_index.toFixed(4)]}),o.reconstruction&&E.jsxs("span",{children:[E.jsx("strong",{children:"ΔE2000:"})," ",o.reconstruction.mean_delta_e2000.toFixed(2)," (SSIM ",o.reconstruction.ssim.toFixed(2),")"]}),E.jsxs("span",{children:[E.jsx("strong",{children:"Est. Time:"})," ",o.labor.estimated_days.toFixed(1)," d"]}),o.pareto&&E.jsxs("span",{className:"pill-highlight",children:["Min KPSI: ",o.pareto.recommended_kpsi,"×",o.pareto.recommended_kpsi]})]}),_==="3d"?E.jsx(rw,{bundle:o,weaveRow:C,phase:I,knotSubstep:U,rowData:o.rows[C],knotMatrixRow:o.knot_matrix[o.spec.height_knots-1-C],activeCols:De,palette:o.palette,activeChant:Se,playback:{playing:H,isComplete:b,speakVachun:O,onTogglePlay:()=>{b&&q(),j(Ae=>!Ae)},onStepKnot:()=>we(1),onStepRun:Me,onStepPhase:ne,onStepRow:ge,onReset:q,onToggleVachun:()=>{O&&"speechSynthesis"in window&&window.speechSynthesis.cancel(),ie(Ae=>!Ae)}},onSeekRow:Ae=>{$(!1),k(Ae),F(0),y(0)},onSwitch2D:()=>g("2d")}):E.jsx(ow,{bundle:o,weaveRow:C,phase:I,knotSubstep:U,rowData:o.rows[C],knotMatrixRow:o.knot_matrix[o.spec.height_knots-1-C],activeCols:De,palette:o.palette,activeChant:Se,playback:{playing:H,isComplete:b,speakVachun:O,onTogglePlay:()=>{b&&q(),j(Ae=>!Ae)},onStepKnot:()=>we(1),onStepRun:Me,onStepPhase:ne,onStepRow:ge,onReset:q,onToggleVachun:()=>{O&&"speechSynthesis"in window&&window.speechSynthesis.cancel(),ie(Ae=>!Ae)}},onSeekRow:Ae=>{$(!1),k(Ae),F(0),y(0)},onSwitch3D:()=>g("3d")}),E.jsx(uw,{spec:o.spec,phase:I,weaveRow:C,knotSubstep:U,rowData:o.rows[C],knotMatrixRow:o.knot_matrix[o.spec.height_knots-1-C],activeCols:De,palette:o.palette,activeChant:Se})]}):E.jsx("div",{className:"panel-card loading-box",children:"Initializing Kashmir Talim Loom…"})}),E.jsxs("section",{className:"right-inspector panel-card",children:[E.jsxs("div",{className:"inspector-tabs",children:[E.jsx("button",{type:"button",className:w==="talim"?"tab active":"tab",onClick:()=>P("talim"),children:"Talim Scroll & Editor"}),E.jsx("button",{type:"button",className:w==="analytics"?"tab active":"tab",onClick:()=>P("analytics"),children:"7-Output Analytics"})]}),o&&w==="talim"&&E.jsx(dw,{bundle:o,activeRow:b?o.spec.height_knots-1:C,dslError:S,compilingDsl:u,onSelectRow:Ae=>{j(!1),$(!1),k(Ae),F(0),y(0)},onCompileDsl:Y}),o&&w==="analytics"&&E.jsx(Mv,{bundle:o})]})]})]})}sv.createRoot(document.getElementById("root")).render(E.jsx(J_.StrictMode,{children:E.jsx(fw,{})}));
