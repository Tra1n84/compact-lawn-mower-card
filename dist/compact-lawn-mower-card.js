/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$2=globalThis,e$4=t$2.ShadowRoot&&(void 0===t$2.ShadyCSS||t$2.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$4&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$4=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce(((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1]),t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$4)s.adoptedStyleSheets=o.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet));else for(const e of o){const o=document.createElement("style"),n=t$2.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$4?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$4(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$3,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$3,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b$1={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b$1){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$3(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b$1}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$3(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach((t=>t.hostConnected?.()));}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach((t=>t.hostDisconnected?.()));}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e;const r=h.fromAttribute(s,t.type);this[e]=r??this._$Ej?.get(e)??r,this._$Em=null;}}requestUpdate(t,s,i){if(void 0!==t){const e=this.constructor,h=this[t];if(i??=e.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(e._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach((t=>t.hostUpdate?.())),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach((t=>t.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach((t=>this._$ET(t,this[t]))),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.1");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,i$1=t$1.trustedTypes,s$1=i$1?i$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,e$2="$lit$",h=`lit$${Math.random().toFixed(9).slice(2)}$`,o$2="?"+h,n$1=`<${o$2}>`,r$2=document,l=()=>r$2.createComment(""),c=t=>null===t||"object"!=typeof t&&"function"!=typeof t,a=Array.isArray,u=t=>a(t)||"function"==typeof t?.[Symbol.iterator],d="[ \t\n\f\r]",f=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,v=/-->/g,_=/>/g,m=RegExp(`>|${d}(?:([^\\s"'>=/]+)(${d}*=${d}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),p=/'/g,g=/"/g,$=/^(?:script|style|textarea|title)$/i,y=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),x=y(1),b=y(2),T=Symbol.for("lit-noChange"),E=Symbol.for("lit-nothing"),A=new WeakMap,C=r$2.createTreeWalker(r$2,129);function P(t,i){if(!a(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==s$1?s$1.createHTML(i):i}const V=(t,i)=>{const s=t.length-1,o=[];let r,l=2===i?"<svg>":3===i?"<math>":"",c=f;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,y=0;for(;y<s.length&&(c.lastIndex=y,u=c.exec(s),null!==u);)y=c.lastIndex,c===f?"!--"===u[1]?c=v:void 0!==u[1]?c=_:void 0!==u[2]?($.test(u[2])&&(r=RegExp("</"+u[2],"g")),c=m):void 0!==u[3]&&(c=m):c===m?">"===u[0]?(c=r??f,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?m:'"'===u[3]?g:p):c===g||c===p?c=m:c===v||c===_?c=f:(c=m,r=void 0);const x=c===m&&t[i+1].startsWith("/>")?" ":"";l+=c===f?s+n$1:d>=0?(o.push(a),s.slice(0,d)+e$2+s.slice(d)+h+x):s+h+(-2===d?i:x);}return [P(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),o]};class N{constructor({strings:t,_$litType$:s},n){let r;this.parts=[];let c=0,a=0;const u=t.length-1,d=this.parts,[f,v]=V(t,s);if(this.el=N.createElement(f,n),C.currentNode=this.el.content,2===s||3===s){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=C.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(e$2)){const i=v[a++],s=r.getAttribute(t).split(h),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:c,name:e[2],strings:s,ctor:"."===e[1]?H:"?"===e[1]?I:"@"===e[1]?L:k}),r.removeAttribute(t);}else t.startsWith(h)&&(d.push({type:6,index:c}),r.removeAttribute(t));if($.test(r.tagName)){const t=r.textContent.split(h),s=t.length-1;if(s>0){r.textContent=i$1?i$1.emptyScript:"";for(let i=0;i<s;i++)r.append(t[i],l()),C.nextNode(),d.push({type:2,index:++c});r.append(t[s],l());}}}else if(8===r.nodeType)if(r.data===o$2)d.push({type:2,index:c});else {let t=-1;for(;-1!==(t=r.data.indexOf(h,t+1));)d.push({type:7,index:c}),t+=h.length-1;}c++;}}static createElement(t,i){const s=r$2.createElement("template");return s.innerHTML=t,s}}function S(t,i,s=t,e){if(i===T)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=c(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=S(t,h._$AS(t,i.values),h,e)),i}class M{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??r$2).importNode(i,true);C.currentNode=e;let h=C.nextNode(),o=0,n=0,l=s[0];for(;void 0!==l;){if(o===l.index){let i;2===l.type?i=new R(h,h.nextSibling,this,t):1===l.type?i=new l.ctor(h,l.name,l.strings,this,t):6===l.type&&(i=new z(h,this,t)),this._$AV.push(i),l=s[++n];}o!==l?.index&&(h=C.nextNode(),o++);}return C.currentNode=r$2,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class R{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=E,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=S(this,t,i),c(t)?t===E||null==t||""===t?(this._$AH!==E&&this._$AR(),this._$AH=E):t!==this._$AH&&t!==T&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):u(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==E&&c(this._$AH)?this._$AA.nextSibling.data=t:this.T(r$2.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=N.createElement(P(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new M(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=A.get(t.strings);return void 0===i&&A.set(t.strings,i=new N(t)),i}k(t){a(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new R(this.O(l()),this.O(l()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,i){for(this._$AP?.(false,true,i);t!==this._$AB;){const i=t.nextSibling;t.remove(),t=i;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class k{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=E,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=E;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=S(this,t,i,0),o=!c(t)||t!==this._$AH&&t!==T,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=S(this,e[s+n],i,n),r===T&&(r=this._$AH[n]),o||=!c(r)||r!==this._$AH[n],r===E?t=E:t!==E&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===E?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class H extends k{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===E?void 0:t;}}class I extends k{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==E);}}class L extends k{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=S(this,t,i,0)??E)===T)return;const s=this._$AH,e=t===E&&s!==E||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==E&&(s===E||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){S(this,t);}}const j=t$1.litHtmlPolyfillSupport;j?.(N,R),(t$1.litHtmlVersions??=[]).push("3.3.1");const B=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new R(i.insertBefore(l(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=B(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return T}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.1");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=t=>(e,o)=>{ void 0!==o?o.addInitializer((()=>{customElements.define(t,e);})):customElements.define(t,e);};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r$1=(t=o,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r$1(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(r){return n({...r,state:true,attribute:false})}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e$1=(e,t,c)=>(c.configurable=true,c.enumerable=true,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,c),c);

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function e(e,r){return (n,s,i)=>{const o=t=>t.renderRoot?.querySelector(e)??null;return e$1(n,s,{get(){return o(this)}})}}

/**
 * Apply a theme to an element by setting the CSS variables on it.
 *
 * element: Element to apply theme on.
 * themes: HASS Theme information
 * localTheme: selected theme.
 * updateMeta: boolean if we should update the theme-color meta element.
 */

function computeDomain(entityId) {
    return entityId.substr(0, entityId.indexOf("."));
}

var NumberFormat;
(function (NumberFormat) {
    NumberFormat["language"] = "language";
    NumberFormat["system"] = "system";
    NumberFormat["comma_decimal"] = "comma_decimal";
    NumberFormat["decimal_comma"] = "decimal_comma";
    NumberFormat["space_comma"] = "space_comma";
    NumberFormat["none"] = "none";
})(NumberFormat || (NumberFormat = {}));
var TimeFormat;
(function (TimeFormat) {
    TimeFormat["language"] = "language";
    TimeFormat["system"] = "system";
    TimeFormat["am_pm"] = "12";
    TimeFormat["twenty_four"] = "24";
})(TimeFormat || (TimeFormat = {}));
var TimeZone;
(function (TimeZone) {
    TimeZone["local"] = "local";
    TimeZone["server"] = "server";
})(TimeZone || (TimeZone = {}));
var DateFormat;
(function (DateFormat) {
    DateFormat["language"] = "language";
    DateFormat["system"] = "system";
    DateFormat["DMY"] = "DMY";
    DateFormat["MDY"] = "MDY";
    DateFormat["YMD"] = "YMD";
})(DateFormat || (DateFormat = {}));
var FirstWeekday;
(function (FirstWeekday) {
    FirstWeekday["language"] = "language";
    FirstWeekday["monday"] = "monday";
    FirstWeekday["tuesday"] = "tuesday";
    FirstWeekday["wednesday"] = "wednesday";
    FirstWeekday["thursday"] = "thursday";
    FirstWeekday["friday"] = "friday";
    FirstWeekday["saturday"] = "saturday";
    FirstWeekday["sunday"] = "sunday";
})(FirstWeekday || (FirstWeekday = {}));
/** States that we consider "off". */
const STATES_OFF = ["closed", "locked", "off"];

// Polymer legacy event helpers used courtesy of the Polymer project.
//
// Copyright (c) 2017 The Polymer Authors. All rights reserved.
//
// Redistribution and use in source and binary forms, with or without
// modification, are permitted provided that the following conditions are
// met:
//
//    * Redistributions of source code must retain the above copyright
// notice, this list of conditions and the following disclaimer.
//    * Redistributions in binary form must reproduce the above
// copyright notice, this list of conditions and the following disclaimer
// in the documentation and/or other materials provided with the
// distribution.
//    * Neither the name of Google Inc. nor the names of its
// contributors may be used to endorse or promote products derived from
// this software without specific prior written permission.
//
// THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
// "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
// LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
// A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
// OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
// SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
// LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
// DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
// THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
// (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
// OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
/**
 * Dispatches a custom event with an optional detail value.
 *
 * @param {string} type Name of event type.
 * @param {*=} detail Detail value containing event-specific
 *   payload.
 * @param {{ bubbles: (boolean|undefined),
 *           cancelable: (boolean|undefined),
 *           composed: (boolean|undefined) }=}
 *  options Object specifying options.  These may include:
 *  `bubbles` (boolean, defaults to `true`),
 *  `cancelable` (boolean, defaults to false), and
 *  `node` on which to fire the event (HTMLElement, defaults to `this`).
 * @return {Event} The new event that was fired.
 */
const fireEvent = (node, type, detail, options) => {
    options = options || {};
    // @ts-ignore
    detail = detail === null || detail === undefined ? {} : detail;
    const event = new Event(type, {
        bubbles: options.bubbles === undefined ? true : options.bubbles,
        cancelable: Boolean(options.cancelable),
        composed: options.composed === undefined ? true : options.composed
    });
    event.detail = detail;
    node.dispatchEvent(event);
    return event;
};

const forwardHaptic = (hapticType) => {
    fireEvent(window, "haptic", hapticType);
};

const navigate = (_node, path, replace = false) => {
    if (replace) {
        history.replaceState(null, "", path);
    }
    else {
        history.pushState(null, "", path);
    }
    fireEvent(window, "location-changed", {
        replace
    });
};

const turnOnOffEntity = (hass, entityId, turnOn = true) => {
    const stateDomain = computeDomain(entityId);
    const serviceDomain = stateDomain === "group" ? "homeassistant" : stateDomain;
    let service;
    switch (stateDomain) {
        case "lock":
            service = turnOn ? "unlock" : "lock";
            break;
        case "cover":
            service = turnOn ? "open_cover" : "close_cover";
            break;
        default:
            service = turnOn ? "turn_on" : "turn_off";
    }
    return hass.callService(serviceDomain, service, { entity_id: entityId });
};

const toggleEntity = (hass, entityId) => {
    const turnOn = STATES_OFF.includes(hass.states[entityId].state);
    return turnOnOffEntity(hass, entityId, turnOn);
};

const CARD_NAME = 'Compact Lawn Mower Card';
const CARD_VERSION = '1.7.1';
const DEFAULT_MAP_ZOOM = 18;
const MIN_MAP_ZOOM = 1;
const MAX_MAP_ZOOM = 21;
const MAX_STATIC_MAP_SIZE = 640;
const STATUS_BADGE_GAP = 6;
const STATUS_LABEL_HYSTERESIS = 8;
const STATUS_TEXT_FONT_SIZE = 12;
const STATUS_TEXT_FONT_WEIGHT = 600;
const STATUS_TEXT_LETTER_SPACING = 0.5;
const PROGRESS_DETAIL_FONT_WEIGHT = 500;
const MOWER_COLUMN_WIDTH = 120;
const MIN_SKY_PERCENTAGE = 38;
const MAX_SKY_PERCENTAGE = 62;
const CAMERA_RETRY_INTERVAL = 5000;
const MAP_UPDATE_INTERVAL = 10000;
const CAMERA_LOADING_DELAY = 1000;
// Same refresh as HA's own picture cards
const CAMERA_SNAPSHOT_INTERVAL = 10000;
const CARD_TRANSLATED_STATES = new Set([
    'mowing',
    'docked',
    'charging',
    'paused',
    'returning',
    'error',
    'unavailable',
    'unknown',
]);
const METERS_PER_DEG_LAT = 110574;
const METERS_PER_DEG_LON = 111320;
// The mown lanes are refreshed on this timer while the map is open, and on movement at most this often
const VECTOR_MAP_TRAIL_INTERVAL = 60000;
const VECTOR_MAP_TRAIL_MIN_INTERVAL = 15000;
// The zones are reloaded when the map is opened after this time
const VECTOR_MAP_BASE_TTL = 30 * 60 * 1000;
// get_geojson starts the integration's 5 minute report stream. Renewed well within 2 minutes: before
// a command the integration first waits for a fresh report when the last one is older than that.
const REPORT_STREAM_KEEPALIVE = 90 * 1000;
// Requests closer together than this are skipped, so several cards for one mower ask only once
const REPORT_REQUEST_MIN_GAP = 3000;
// After a zone start the map asks for a report again at these delays, until the mower has switched
const ZONE_START_FOLLOW_UP = [5000, 15000, 30000, 60000];
// Space in px covered by the badges and buttons, kept free when the map is fitted
const VECTOR_MAP_INSETS = { top: 56, right: 8, bottom: 64, left: 8 };
// Positions closer than this in metres count as standing still (heading, "not moving" note)
const VECTOR_MAP_HEADING_MIN_DISTANCE = 0.3;
// A mowing mower that has not moved for this long is flagged on the map
const VECTOR_MAP_STUCK_MINUTES = 5;
// A position report older than this means the stream is off, so standing still cannot be judged
const VECTOR_MAP_REPORT_MAX_AGE = 90000;
// States (after the user's state_map) in which a job is running or interrupted; idle and docked are not
const JOB_STATES = new Set(['mowing', 'paused', 'returning', 'error']);
// Position changes above this distance in metres are not animated (GPS jumps, dock, reconnect)
const VECTOR_MAP_SMOOTH_MAX_DISTANCE = 3;
const IMG_ZOOM_MIN = 0.5;
const IMG_ZOOM_MAX = 8.0;
const IMG_ZOOM_STEP_BUTTON = 0.25;
const IMG_ZOOM_STEP_WHEEL = 0.15;

var mower$7 = {
	start: "Start",
	stop: "Stop",
	dock: "Dock"
};
var status$7 = {
	mowing: "Mowing",
	docked: "Docked",
	charging: "Charging",
	paused: "Paused",
	returning: "Returning to Dock",
	returning_short: "Returning",
	error: "Error",
	unavailable: "Unavailable",
	unknown: "Unknown"
};
var editor$7 = {
	loading: "Loading editor...",
	loading_components: "Loading components...",
	version: "Version",
	entity: "Lawn Mower",
	camera_entity: "Camera Entity (Optional)",
	map_entity: "Map Entity (Optional, Device Tracker)",
	map_image_entity: "Map Image Entity (Optional, Image or Camera)",
	camera_fit_mode: "Camera Fit Mode",
	camera_fit_mode_label: {
		cover: "Cover (fill space, may crop)",
		contain: "Contain (fit inside, may show bars)"
	},
	camera_view: "Camera View on the Card",
	camera_view_label: {
		auto: "Snapshot every 10 seconds",
		live: "Live stream"
	},
	section: {
		main: "Lawn Mower & Camera",
		main_description: "Lawn Mower and optional camera",
		power: "Progress, Battery & Charging",
		power_description: "Optional entities for displaying additional lawn mower information such as battery level, charging status or the current progress",
		options: "Options",
		options_description: "Additional options"
	},
	power: {
		battery_entity: "Battery Entity (Optional)",
		charging_entity: "Charging Entity (Optional, Binary Sensor: On/Off)",
		progress_entity: "Progress Entity (Optional)",
		progress_entity_detected: "Progress Entity (Optional, detected if empty)",
		task_area_entity: "Job Area (Optional)",
		task_area_entity_detected: "Job Area (Optional, detected if empty)",
		remaining_time_entity: "Remaining Time (Optional)",
		remaining_time_entity_detected: "Remaining Time (Optional, detected if empty)"
	},
	options: {
		default_view: "Default View",
		google_maps_api_key: "Google Maps API Key (Optional)",
		use_google_maps: "Use Google Maps (with API Key)",
		enable_map: "Enable Map View",
		map_source: "Map Source",
		map_source_label: {
			gps: "GPS / Map (Device Tracker)",
			image: "Map Image (Image or Camera Entity)",
			mammotion: "Mammotion Map (Zones, Obstacles & Mown Lanes)"
		},
		map_type: "Map Type",
		map_type_label: {
			roadmap: "Roadmap",
			satellite: "Satellite",
			hybrid: "Hybrid"
		},
		default_map_zoom: "Default Map Zoom Level",
		map_image_bg_auto: "Map Background: Detect Automatically",
		map_image_bg_color: "Map Background Color",
		map_show_labels: "Show Zone Names",
		map_show_path: "Show mown lanes",
		map_rotation: "Map Rotation",
		map_path_width: "Width of the mown lanes (m)",
		zone_switches: "Area Switches for Starting (Optional, detected if empty)",
		work_zone_entity: "Current Zone (Optional, detected if empty)",
		error_entity: "Error Message (Optional, detected if empty)",
		map_show_rtk: "Show RTK Base Station",
		map_keep_view: "Remember Zoom & Position",
		map_options_title: "Map",
		color_options_title: "Color",
		model_options_title: "Model",
		mower_model: "Lawn Mower Model",
		badge_text_color: "Badge Text Color",
		badge_icon_color: "Badge Icon Color",
		toggle_active_color: "Active View Toggle Color",
		mower_models: {
			"default": "Default"
		},
		color: {
			sky: "Sky",
			grass: "Grass",
			top: "Top",
			bottom: "Bottom"
		}
	},
	actions: {
		title: "Actions",
		description: "Custom Action Buttons. You can define up to 6 custom actions",
		confirm_reset: "Are you sure you want to reset to the default actions? This will overwrite your current actions",
		reset_to_defaults: "Restore Defaults",
		edit: "Edit Action",
		remove: "Remove Action",
		no_actions_configured: "No actions configured.",
		add: "Add New Action",
		name: "Action Name",
		icon: "Action Icon",
		icon_custom: "Custom Icon",
		icon_custom_helper: "e.g. mdi:robot-mower or mdi:grass",
		config: "Action Configuration",
		save: "Save",
		cancel: "Cancel",
		add_button: "Add Action",
		max_reached: "Maximum number of {MAX_ACTIONS} actions reached. Remove an action to add a new one",
		service: "Service",
		target: "Target",
		target_entity: "Target Entity (Optional)",
		use_custom_target: "Use different target entity",
		using_default_entity: "Using default entity",
		default_entity: "Default Entity",
		no_entity_selected: "no entity selected",
		not_set: "not set",
		service_data: "Service Data",
		service_data_configured: "Configured",
		service_data_none: "None",
		target_mode: "Target",
		target_mode_label: {
			"default": "Default Entity",
			custom: "Custom",
			none: "None"
		},
		target_mode_none_helper: "The service will be called without a target entity.",
		target_none: "None",
		type: "Action Type",
		navigation_path: "Navigation Path",
		url_path: "URL",
		action_type: {
			call_service: "Service",
			navigate: "Navigation",
			url: "URL",
			toggle: "Toggle Entity",
			more_info: "More Info",
			none: "No Action",
			not_configured: "Not Configured"
		}
	},
	state_map: {
		title: "State Mapping",
		description: "Map custom integration states (e.g. edgecut, rain_delayed) to a standard visual behavior",
		add: "Add State Mapping",
		custom_state: "Custom State (e.g. edgecut)",
		behavior: "Behavior",
		no_mappings: "No custom state mappings configured.",
		save: "Save",
		cancel: "Cancel",
		behaviors: {
			mowing: "Mowing",
			paused: "Paused",
			returning: "Returning to Dock",
			error: "Error",
			docked: "Docked"
		}
	}
};
var error$7 = {
	missing_entity: "Please select a Lawn Mower entity",
	loading_components: "Error loading components",
	entity_not_found: "Entity not found.",
	action_failed: "Error executing action"
};
var camera$7 = {
	camera_title: "Camera",
	not_available: "Camera not available",
	not_reachable: "Camera not reachable"
};
var map$7 = {
	not_available: "Map not available",
	no_gps_coordinates: "No GPS data",
	image_not_available: "Map image not available",
	image_unavailable: "Map image unavailable",
	image_load_error: "Failed to load map image",
	vector_load_error: "Could not load the mower map",
	area: "Area",
	vector_empty: "No map data – sync the map in the Mammotion app",
	follow: "Follow mower",
	mow_zone: "Mow",
	cancel: "Cancel",
	zone_not_found: "Zone switch not found",
	not_moving: "Not moving for {n} min"
};
var view$7 = {
	mower: "Lawn Mower",
	camera: "Camera",
	map: "Map"
};
var default_actions$7 = {
	start_mowing: "Start Mowing",
	pause: "Pause",
	return_to_dock: "Return to Dock"
};
var en = {
	mower: mower$7,
	status: status$7,
	editor: editor$7,
	error: error$7,
	camera: camera$7,
	map: map$7,
	view: view$7,
	default_actions: default_actions$7
};

var mower$6 = {
	start: "Start",
	stop: "Stop",
	dock: "Dock"
};
var status$6 = {
	mowing: "Mäht",
	docked: "Angedockt",
	charging: "Lädt",
	paused: "Pausiert",
	returning: "Rückkehr zum Dock",
	returning_short: "Rückkehr",
	error: "Fehler",
	unavailable: "Nicht verfügbar",
	unknown: "Unbekannt"
};
var editor$6 = {
	loading: "Editor wird geladen...",
	loading_components: "Komponenten werden geladen...",
	version: "Version",
	entity: "Mähroboter",
	camera_entity: "Kameraentität (Optional)",
	map_entity: "Kartenentität (Optional, Device Tracker)",
	map_image_entity: "Kartenbild-Entität (Optional, Bild oder Kamera)",
	camera_fit_mode: "Kamera-Anpassung",
	camera_fit_mode_label: {
		cover: "Füllen (Zuschneiden)",
		contain: "Anpassen (mit Rändern)"
	},
	camera_view: "Kameraansicht auf der Karte",
	camera_view_label: {
		auto: "Standbild alle 10 Sekunden",
		live: "Livestream"
	},
	section: {
		main: "Mähroboter & Kamera",
		main_description: "Mähroboter und optionale Kamera",
		power: "Fortschritt, Batterie & Ladung",
		power_description: "Optionale Entitäten zur Anzeige von weiteren Informationen wie den Batteriestand, den Ladestatus oder den aktuellen Fortschritt",
		options: "Optionen",
		options_description: "Zusätzliche Optionen"
	},
	power: {
		battery_entity: "Batterieentität (Optional)",
		charging_entity: "Ladestatus Entität (Optional, Binärsensor: An/Aus)",
		progress_entity: "Fortschritt Entität (Optional)",
		progress_entity_detected: "Fortschritt Entität (Optional, sonst automatisch)",
		task_area_entity: "Auftragsfläche (Optional)",
		task_area_entity_detected: "Auftragsfläche (Optional, sonst automatisch)",
		remaining_time_entity: "Restzeit (Optional)",
		remaining_time_entity_detected: "Restzeit (Optional, sonst automatisch)"
	},
	options: {
		default_view: "Standardansicht",
		google_maps_api_key: "Google Maps API-Schlüssel (Optional)",
		use_google_maps: "Google Maps verwenden (mit API-Schlüssel)",
		enable_map: "Kartenansicht aktivieren",
		map_source: "Kartenquelle",
		map_source_label: {
			gps: "GPS / Karte (Device Tracker)",
			image: "Kartenbild (Bild- oder Kamera-Entität)",
			mammotion: "Mammotion-Karte (Zonen, Hindernisse & Mähspur)"
		},
		map_type: "Kartentyp",
		map_type_label: {
			roadmap: "Straßenkarte",
			satellite: "Satellit",
			hybrid: "Hybrid"
		},
		default_map_zoom: "Standard Zoom-Level der Karte",
		map_image_bg_auto: "Kartenhintergrund automatisch erkennen",
		map_image_bg_color: "Kartenhintergrundfarbe",
		map_show_labels: "Zonennamen anzeigen",
		map_show_path: "Mähspur anzeigen",
		map_rotation: "Kartendrehung",
		map_path_width: "Breite der Mähspur (m)",
		zone_switches: "Bereichs-Schalter zum Starten (Optional, sonst automatisch)",
		work_zone_entity: "Aktueller Bereich (Optional, sonst automatisch)",
		error_entity: "Fehlermeldung (Optional, sonst automatisch)",
		map_show_rtk: "RTK-Basisstation anzeigen",
		map_keep_view: "Zoom & Position merken",
		map_options_title: "Karte",
		color_options_title: "Farben",
		model_options_title: "Modell",
		mower_model: "Mähroboter Modell",
		badge_text_color: "Textfarbe für Badges",
		badge_icon_color: "Icon-Farbe für Badges",
		toggle_active_color: "Farbe für aktive Ansicht-Buttons",
		mower_models: {
			"default": "Standard"
		},
		color: {
			sky: "Himmel",
			grass: "Rasen",
			top: "Oben",
			bottom: "Unten"
		}
	},
	actions: {
		title: "Aktionen",
		description: "Benutzerdefinierte Aktions-Buttons. Du kannst bis zu 6 benutzerdefinierte Aktionen definieren",
		confirm_reset: "Möchten Sie wirklich die Standardaktionen wiederherstellen? Ihre aktuellen Aktionen werden überschrieben",
		reset_to_defaults: "Standard wiederherstellen",
		edit: "Aktion bearbeiten",
		remove: "Aktion entfernen",
		no_actions_configured: "Keine Aktionen konfiguriert.",
		add: "Neue Aktion hinzufügen",
		name: "Aktionsname",
		icon: "Icon",
		icon_custom: "Eigenes Icon",
		icon_custom_helper: "z.B. mdi:robot-mower oder mdi:grass",
		config: "Aktionskonfiguration",
		save: "Speichern",
		cancel: "Abbrechen",
		add_button: "Aktion hinzufügen",
		max_reached: "Maximale Anzahl von {MAX_ACTIONS} Aktionen erreicht. Entferne eine Aktion, um eine neue hinzuzufügen",
		service: "Service",
		target: "Ziel",
		target_entity: "Zielentität (Optional)",
		use_custom_target: "Andere Zielentität verwenden",
		using_default_entity: "Standardentität wird verwendet",
		default_entity: "Standardentität",
		no_entity_selected: "keine Entität ausgewählt",
		not_set: "nicht festgelegt",
		service_data: "Servicedaten",
		service_data_configured: "Konfiguriert",
		service_data_none: "Ohne",
		target_mode: "Zielentität",
		target_mode_label: {
			"default": "Standardentität",
			custom: "Benutzerdefiniert",
			none: "Ohne"
		},
		target_mode_none_helper: "Der Service wird ohne eine Ziel-Entität aufgerufen.",
		target_none: "Ohne",
		type: "Aktionstyp",
		navigation_path: "Navigationspfad",
		url_path: "URL",
		action_type: {
			call_service: "Service",
			navigate: "Navigation",
			url: "URL",
			toggle: "Entität umschalten",
			more_info: "Mehr Informationen",
			none: "Keine Aktion",
			not_configured: "Nicht konfiguriert"
		}
	},
	state_map: {
		title: "Status-Mapping",
		description: "Benutzerdefinierte Status (z.B. edgecut, rain_delayed) auf ein Standardverhalten abbilden",
		add: "Mapping hinzufügen",
		custom_state: "Benutzerdefinierter Status (z.B. edgecut)",
		behavior: "Verhalten",
		no_mappings: "Keine benutzerdefinierten Status-Mappings konfiguriert.",
		save: "Speichern",
		cancel: "Abbrechen",
		behaviors: {
			mowing: "Mäht",
			paused: "Pausiert",
			returning: "Rückkehr zum Dock",
			error: "Fehler",
			docked: "Angedockt"
		}
	}
};
var error$6 = {
	missing_entity: "Bitte wähle eine Mähroboter-Entität",
	loading_components: "Fehler beim Laden der Komponenten",
	entity_not_found: "Entität wurde nicht gefunden.",
	action_failed: "Fehler beim Ausführen der Aktion"
};
var camera$6 = {
	camera_title: "Kamera",
	not_available: "Kamera nicht verfügbar",
	not_reachable: "Kamera nicht erreichbar"
};
var map$6 = {
	not_available: "Karte nicht verfügbar",
	no_gps_coordinates: "Keine GPS-Daten",
	image_not_available: "Kartenbild nicht verfügbar",
	image_unavailable: "Kartenbild nicht erreichbar",
	image_load_error: "Kartenbild konnte nicht geladen werden",
	vector_load_error: "Mäherkarte konnte nicht geladen werden",
	area: "Bereich",
	vector_empty: "Keine Kartendaten – Karte in der Mammotion-App synchronisieren",
	follow: "Mäher folgen",
	mow_zone: "Mähen",
	cancel: "Abbrechen",
	zone_not_found: "Zonen-Schalter nicht gefunden",
	not_moving: "Steht seit {n} min"
};
var view$6 = {
	mower: "Mähroboter",
	camera: "Kamera",
	map: "Karte"
};
var default_actions$6 = {
	start_mowing: "Mähvorgang starten",
	pause: "Pause",
	return_to_dock: "Zurück zur Basis"
};
var de = {
	mower: mower$6,
	status: status$6,
	editor: editor$6,
	error: error$6,
	camera: camera$6,
	map: map$6,
	view: view$6,
	default_actions: default_actions$6
};

var mower$5 = {
	start: "Démarrage",
	stop: "Stop",
	dock: "Station"
};
var status$5 = {
	mowing: "Tonte",
	docked: "Stationnée",
	charging: "En charge",
	paused: "Pause",
	returning: "Retour à la station",
	returning_short: "Retour",
	error: "Erreur",
	unavailable: "Indisponible",
	unknown: "Inconnu"
};
var editor$5 = {
	loading: "Chargement editeur...",
	loading_components: "Chargement composants...",
	version: "Version",
	entity: "Tondeuse",
	camera_entity: "Entité Caméra (Optionnel)",
	map_entity: "Entité carte (Optional, Tracker)",
	map_image_entity: "Entité image de carte (Optionnel, Image ou Caméra)",
	camera_fit_mode: "Mode d'ajustement de la caméra",
	camera_fit_mode_label: {
		cover: "Couverture (remplir l'espace, peut recadrer)",
		contain: "Contient (s'adapte à l'intérieur, peut montrer des barres)"
	},
	camera_view: "Vue caméra sur la carte",
	camera_view_label: {
		auto: "Image fixe toutes les 10 secondes",
		live: "Flux en direct"
	},
	section: {
		main: "Tondeuse & Caméra",
		main_description: "Tondeuse & Caméra optionnelle",
		power: "Progression, batterie et charge",
		power_description: "Entités facultatives pour afficher des informations supplémentaires sur la tondeuse à gazon tel que le niveau de la batterie, l'état de la charge ou la progression actuelle",
		options: "Options",
		options_description: "Options Additionnelles"
	},
	power: {
		battery_entity: "Entité Batterie (Optionel)",
		charging_entity: "Entité Chargement (Optionnel, Capteur Binaire: On/Off)",
		progress_entity: "Entité Progression (Optional)",
		progress_entity_detected: "Entité Progression (Optionnel, détectée si vide)",
		task_area_entity: "Surface de la tâche (Optionnel)",
		task_area_entity_detected: "Surface de la tâche (Optionnel, détectée si vide)",
		remaining_time_entity: "Temps restant (Optionnel)",
		remaining_time_entity_detected: "Temps restant (Optionnel, détecté si vide)"
	},
	options: {
		default_view: "Vue par défaut",
		google_maps_api_key: "Google Maps Clé API (Optionnel)",
		use_google_maps: "Utiliser Google Maps (avec Clé API)",
		enable_map: "Activer l'affichage de la carte",
		map_source: "Source de la carte",
		map_source_label: {
			gps: "GPS / Carte (Device Tracker)",
			image: "Image de carte (Entité Image ou Caméra)",
			mammotion: "Carte Mammotion (Zones, obstacles et bandes tondues)"
		},
		map_type: "Type de carte",
		map_type_label: {
			roadmap: "Feuille de route",
			satellite: "Satellite",
			hybrid: "Hybride"
		},
		default_map_zoom: "Niveau de zoom par défaut de la carte",
		map_image_bg_auto: "Détecter automatiquement le fond de la carte",
		map_image_bg_color: "Couleur de fond de la carte",
		map_show_labels: "Afficher les noms des zones",
		map_show_path: "Afficher les bandes tondues",
		map_rotation: "Rotation de la carte",
		map_path_width: "Largeur des bandes tondues (m)",
		zone_switches: "Interrupteurs de zone pour démarrer (Optionnel, détectés si vide)",
		work_zone_entity: "Zone actuelle (Optionnel, détectée si vide)",
		error_entity: "Message d'erreur (Optionnel, détecté si vide)",
		map_show_rtk: "Afficher la station de base RTK",
		map_keep_view: "Mémoriser le zoom et la position",
		map_options_title: "Carte",
		color_options_title: "Couleur",
		model_options_title: "Modèle",
		mower_model: "Modèle de tondeuse",
		badge_text_color: "Couleur du texte du badge",
		badge_icon_color: "Couleur de l'icône du badge",
		toggle_active_color: "Couleur du bouton de vue actif",
		mower_models: {
			"default": "Defaut"
		},
		color: {
			sky: "Ciel",
			grass: "Herbe",
			top: "Haut",
			bottom: "Bas"
		}
	},
	actions: {
		title: "Actions",
		description: "Boutons d'action personnalisés. Vous pouvez définir jusqu'à six actions personnalisées.",
		confirm_reset: "Voulez-vous vraiment rétablir les actions par défaut ? Vos actions actuelles seront écrasées.",
		reset_to_defaults: "Restaurer les paramètres par défaut",
		edit: "Modifier l'action",
		remove: "Supprimer l'action",
		no_actions_configured: "Pas d'actions configurées.",
		add: "Ajouter une nouvelle action",
		name: "Nom de l'action",
		icon: "Icone de l'action",
		icon_custom: "Icone personnalisée",
		icon_custom_helper: "ex: mdi:robot-mower ou mdi:grass",
		config: "Configuration de l'action",
		save: "Sauvegarder",
		cancel: "Annuler",
		add_button: "Ajouter une action",
		max_reached: "Nombre maximal d'actions ({MAX_ACTIONS}) atteint. Supprimez une action pour en ajouter une nouvelle.",
		service: "Service",
		target: "Cible",
		target_entity: "Entité ciblée (Optionnel)",
		use_custom_target: "Utiliser une entité cible différente",
		using_default_entity: "Utilisation de l'entité par défaut",
		default_entity: "Entité par défaut",
		no_entity_selected: "Pas d'entité selectionnée",
		not_set: "non défini",
		service_data: "Données de service",
		service_data_configured: "Configuré",
		service_data_none: "Aucun",
		target_mode: "Entité Cible",
		target_mode_label: {
			"default": "Entité par défaut",
			custom: "Personnalisée",
			none: "Aucune"
		},
		target_mode_none_helper: "Le service sera appelé sans entité cible.",
		target_none: "Aucune",
		type: "Type d'action",
		navigation_path: "Chemin de navigation",
		url_path: "URL",
		action_type: {
			call_service: "Service",
			navigate: "Navigation",
			url: "URL",
			toggle: "Basculer l'entité",
			more_info: "Plus d'infos",
			none: "Pas d'action",
			not_configured: "Non Configurée"
		}
	},
	state_map: {
		title: "Mappage d'états",
		description: "Associer des états personnalisés (ex. edgecut, rain_delayed) à un comportement visuel standard",
		add: "Ajouter un mappage",
		custom_state: "État personnalisé (ex. edgecut)",
		behavior: "Comportement",
		no_mappings: "Aucun mappage d'état personnalisé configuré.",
		save: "Enregistrer",
		cancel: "Annuler",
		behaviors: {
			mowing: "Tonte",
			paused: "Pause",
			returning: "Retour à la station",
			error: "Erreur",
			docked: "Stationnée"
		}
	}
};
var error$5 = {
	missing_entity: "Veuillez sélectionner une entité Tondeuse à gazon",
	loading_components: "Erreur lors du chargement des composants",
	entity_not_found: "Entité non trouvée.",
	action_failed: "Erreur lors de l'exécution de l'action"
};
var camera$5 = {
	camera_title: "Caméra",
	not_available: "Caméra non disponible",
	not_reachable: "Caméra inaccessible"
};
var map$5 = {
	not_available: "Carte non disponible",
	no_gps_coordinates: "Pas de données GPS",
	image_not_available: "Image de carte non disponible",
	image_unavailable: "Image de carte indisponible",
	image_load_error: "Échec du chargement de l'image de carte",
	vector_load_error: "Impossible de charger la carte de la tondeuse",
	area: "Zone",
	vector_empty: "Aucune donnée de carte – synchronisez la carte dans l'app Mammotion",
	follow: "Suivre la tondeuse",
	mow_zone: "Tondre",
	cancel: "Annuler",
	zone_not_found: "Interrupteur de zone introuvable",
	not_moving: "Immobile depuis {n} min"
};
var view$5 = {
	mower: "Tondeuse",
	camera: "Caméra",
	map: "Carte"
};
var default_actions$5 = {
	start_mowing: "Démarrer la tonte",
	pause: "Pause",
	return_to_dock: "Retour à la station"
};
var fr = {
	mower: mower$5,
	status: status$5,
	editor: editor$5,
	error: error$5,
	camera: camera$5,
	map: map$5,
	view: view$5,
	default_actions: default_actions$5
};

var mower$4 = {
	start: "Iniciar",
	stop: "Detener",
	dock: "Base"
};
var status$4 = {
	mowing: "Cortando",
	docked: "En base",
	charging: "Cargando",
	paused: "Pausado",
	returning: "Volviendo a base",
	returning_short: "Volviendo",
	error: "Error",
	unavailable: "No disponible",
	unknown: "Desconocido"
};
var editor$4 = {
	loading: "Cargando editor...",
	loading_components: "Cargando componentes...",
	version: "Versión",
	entity: "Cortacésped",
	camera_entity: "Entidad de cámara (Opcional)",
	map_entity: "Entidad de mapa (Opcional, Device Tracker)",
	map_image_entity: "Entidad imagen del mapa (Opcional, Imagen o Cámara)",
	camera_fit_mode: "Modo de ajuste de cámara",
	camera_fit_mode_label: {
		cover: "Cubrir (llenar espacio, puede recortar)",
		contain: "Contener (ajustar dentro, puede mostrar barras)"
	},
	camera_view: "Vista de cámara en la tarjeta",
	camera_view_label: {
		auto: "Imagen fija cada 10 segundos",
		live: "Transmisión en vivo"
	},
	section: {
		main: "Cortacésped y cámara",
		main_description: "Cortacésped y cámara opcional",
		power: "Progreso, batería y carga",
		power_description: "Entidades opcionales para mostrar información adicional del cortacésped como nivel de batería, estado de carga o progreso actual",
		options: "Opciones",
		options_description: "Opciones adicionales"
	},
	power: {
		battery_entity: "Entidad de batería (Opcional)",
		charging_entity: "Entidad de carga (Opcional, Sensor binario: On/Off)",
		progress_entity: "Entidad de progreso (Opcional)",
		progress_entity_detected: "Entidad de progreso (Opcional, se detecta si está vacío)",
		task_area_entity: "Área del trabajo (Opcional)",
		task_area_entity_detected: "Área del trabajo (Opcional, se detecta si está vacío)",
		remaining_time_entity: "Tiempo restante (Opcional)",
		remaining_time_entity_detected: "Tiempo restante (Opcional, se detecta si está vacío)"
	},
	options: {
		default_view: "Vista predeterminada",
		google_maps_api_key: "Clave API de Google Maps (Opcional)",
		use_google_maps: "Usar Google Maps (con clave API)",
		enable_map: "Habilitar vista de mapa",
		map_source: "Fuente del mapa",
		map_source_label: {
			gps: "GPS / Mapa (Device Tracker)",
			image: "Imagen del mapa (Entidad Imagen o Cámara)",
			mammotion: "Mapa de Mammotion (Zonas, obstáculos y franjas cortadas)"
		},
		map_type: "Tipo de mapa",
		map_type_label: {
			roadmap: "Mapa de carreteras",
			satellite: "Satélite",
			hybrid: "Híbrido"
		},
		default_map_zoom: "Nivel de zoom predeterminado del mapa",
		map_image_bg_auto: "Detectar automáticamente el fondo del mapa",
		map_image_bg_color: "Color de fondo del mapa",
		map_show_labels: "Mostrar nombres de zonas",
		map_show_path: "Mostrar franjas cortadas",
		map_rotation: "Rotación del mapa",
		map_path_width: "Ancho de las franjas cortadas (m)",
		zone_switches: "Interruptores de zona para iniciar (Opcional, se detectan si está vacío)",
		work_zone_entity: "Zona actual (Opcional, se detecta si está vacío)",
		error_entity: "Mensaje de error (Opcional, se detecta si está vacío)",
		map_show_rtk: "Mostrar estación base RTK",
		map_keep_view: "Recordar zoom y posición",
		map_options_title: "Mapa",
		color_options_title: "Color",
		model_options_title: "Modelo",
		mower_model: "Modelo de cortacésped",
		badge_text_color: "Color del texto de la insignia",
		badge_icon_color: "Color del icono de la insignia",
		toggle_active_color: "Color del botón de vista activo",
		mower_models: {
			"default": "Predeterminado"
		},
		color: {
			sky: "Cielo",
			grass: "Césped",
			top: "Superior",
			bottom: "Inferior"
		}
	},
	actions: {
		title: "Acciones",
		description: "Botones de acción personalizados. Puedes definir hasta 6 acciones personalizadas",
		confirm_reset: "¿Estás seguro de que quieres restablecer las acciones predeterminadas? Esto sobrescribirá tus acciones actuales",
		reset_to_defaults: "Restaurar predeterminados",
		edit: "Editar acción",
		remove: "Eliminar acción",
		no_actions_configured: "No hay acciones configuradas.",
		add: "Añadir nueva acción",
		name: "Nombre de acción",
		icon: "Icono de acción",
		icon_custom: "Icono personalizado",
		icon_custom_helper: "ej. mdi:robot-mower o mdi:grass",
		config: "Configuración de acción",
		save: "Guardar",
		cancel: "Cancelar",
		add_button: "Añadir acción",
		max_reached: "Número máximo de {MAX_ACTIONS} acciones alcanzado. Elimina una acción para añadir una nueva",
		service: "Servicio",
		target: "Objetivo",
		target_entity: "Entidad objetivo (Opcional)",
		use_custom_target: "Usar entidad objetivo diferente",
		using_default_entity: "Usando entidad predeterminada",
		default_entity: "Entidad predeterminada",
		no_entity_selected: "ninguna entidad seleccionada",
		not_set: "no establecido",
		service_data: "Datos del servicio",
		service_data_configured: "Configurado",
		service_data_none: "Ninguno",
		target_mode: "Objetivo",
		target_mode_label: {
			"default": "Entidad predeterminada",
			custom: "Personalizado",
			none: "Ninguno"
		},
		target_mode_none_helper: "El servicio se llamará sin entidad objetivo.",
		target_none: "Ninguno",
		type: "Tipo de acción",
		navigation_path: "Ruta de navegación",
		url_path: "URL",
		action_type: {
			call_service: "Servicio",
			navigate: "Navegación",
			url: "URL",
			toggle: "Alternar entidad",
			more_info: "Más información",
			none: "Sin acción",
			not_configured: "No configurado"
		}
	},
	state_map: {
		title: "Mapeo de estados",
		description: "Asignar estados personalizados (p.ej. edgecut, rain_delayed) a un comportamiento visual estándar",
		add: "Añadir mapeo de estado",
		custom_state: "Estado personalizado (p.ej. edgecut)",
		behavior: "Comportamiento",
		no_mappings: "No hay mapeos de estado personalizados configurados.",
		save: "Guardar",
		cancel: "Cancelar",
		behaviors: {
			mowing: "Cortando",
			paused: "Pausado",
			returning: "Volviendo a base",
			error: "Error",
			docked: "En base"
		}
	}
};
var error$4 = {
	missing_entity: "Por favor selecciona una entidad de cortacésped",
	loading_components: "Error al cargar componentes",
	entity_not_found: "Entidad no encontrada.",
	action_failed: "Error al ejecutar la acción"
};
var camera$4 = {
	camera_title: "Cámara",
	not_available: "Cámara no disponible",
	not_reachable: "Cámara no accesible"
};
var map$4 = {
	not_available: "Mapa no disponible",
	no_gps_coordinates: "Sin datos GPS",
	image_not_available: "Imagen del mapa no disponible",
	image_unavailable: "Imagen del mapa no disponible",
	image_load_error: "Error al cargar la imagen del mapa",
	vector_load_error: "No se pudo cargar el mapa del cortacésped",
	area: "Zona",
	vector_empty: "Sin datos de mapa – sincroniza el mapa en la app de Mammotion",
	follow: "Seguir al cortacésped",
	mow_zone: "Cortar",
	cancel: "Cancelar",
	zone_not_found: "Interruptor de zona no encontrado",
	not_moving: "Detenido desde hace {n} min"
};
var view$4 = {
	mower: "Cortacésped",
	camera: "Cámara",
	map: "Mapa"
};
var default_actions$4 = {
	start_mowing: "Iniciar corte",
	pause: "Pausar",
	return_to_dock: "Volver a base"
};
var es = {
	mower: mower$4,
	status: status$4,
	editor: editor$4,
	error: error$4,
	camera: camera$4,
	map: map$4,
	view: view$4,
	default_actions: default_actions$4
};

var mower$3 = {
	start: "Avvia",
	stop: "Ferma",
	dock: "Base"
};
var status$3 = {
	mowing: "In taglio",
	docked: "In base",
	charging: "In carica",
	paused: "In pausa",
	returning: "Ritorno alla base",
	returning_short: "Ritorno",
	error: "Errore",
	unavailable: "Non disponibile",
	unknown: "Sconosciuto"
};
var editor$3 = {
	loading: "Caricamento editor...",
	loading_components: "Caricamento componenti...",
	version: "Versione",
	entity: "Tagliaerba",
	camera_entity: "Entità telecamera (Opzionale)",
	map_entity: "Entità mappa (Opzionale, Device Tracker)",
	map_image_entity: "Entità immagine mappa (Opzionale, Immagine o Telecamera)",
	camera_fit_mode: "Modalità adattamento telecamera",
	camera_fit_mode_label: {
		cover: "Coprire (riempie lo spazio, può ritagliare)",
		contain: "Contenere (adatta all'interno, può mostrare barre)"
	},
	camera_view: "Vista telecamera sulla scheda",
	camera_view_label: {
		auto: "Immagine fissa ogni 10 secondi",
		live: "Streaming in diretta"
	},
	section: {
		main: "Tagliaerba e telecamera",
		main_description: "Tagliaerba e telecamera opzionale",
		power: "Progresso, batteria e ricarica",
		power_description: "Entità opzionali per visualizzare informazioni aggiuntive del tagliaerba come livello batteria, stato di ricarica o progresso attuale",
		options: "Opzioni",
		options_description: "Opzioni aggiuntive"
	},
	power: {
		battery_entity: "Entità batteria (Opzionale)",
		charging_entity: "Entità ricarica (Opzionale, Sensore binario: On/Off)",
		progress_entity: "Entità progresso (Opzionale)",
		progress_entity_detected: "Entità progresso (Opzionale, rilevata se vuoto)",
		task_area_entity: "Area del lavoro (Opzionale)",
		task_area_entity_detected: "Area del lavoro (Opzionale, rilevata se vuoto)",
		remaining_time_entity: "Tempo rimanente (Opzionale)",
		remaining_time_entity_detected: "Tempo rimanente (Opzionale, rilevato se vuoto)"
	},
	options: {
		default_view: "Vista predefinita",
		google_maps_api_key: "Chiave API Google Maps (Opzionale)",
		use_google_maps: "Usa Google Maps (con chiave API)",
		enable_map: "Abilita vista mappa",
		map_source: "Sorgente mappa",
		map_source_label: {
			gps: "GPS / Mappa (Device Tracker)",
			image: "Immagine mappa (Entità Immagine o Telecamera)",
			mammotion: "Mappa Mammotion (Zone, ostacoli e strisce tagliate)"
		},
		map_type: "Tipo di mappa",
		map_type_label: {
			roadmap: "Mappa stradale",
			satellite: "Satellite",
			hybrid: "Ibrido"
		},
		default_map_zoom: "Livello di zoom predefinito della mappa",
		map_image_bg_auto: "Rileva automaticamente lo sfondo della mappa",
		map_image_bg_color: "Colore di sfondo della mappa",
		map_show_labels: "Mostra nomi delle zone",
		map_show_path: "Mostra strisce tagliate",
		map_rotation: "Rotazione mappa",
		map_path_width: "Larghezza delle strisce tagliate (m)",
		zone_switches: "Interruttori di zona per l'avvio (Opzionale, rilevati se vuoto)",
		work_zone_entity: "Zona attuale (Opzionale, rilevata se vuoto)",
		error_entity: "Messaggio di errore (Opzionale, rilevato se vuoto)",
		map_show_rtk: "Mostra stazione base RTK",
		map_keep_view: "Ricorda zoom e posizione",
		map_options_title: "Mappa",
		color_options_title: "Colore",
		model_options_title: "Modello",
		mower_model: "Modello tagliaerba",
		badge_text_color: "Colore testo badge",
		badge_icon_color: "Colore icona badge",
		toggle_active_color: "Colore pulsante vista attivo",
		mower_models: {
			"default": "Predefinito"
		},
		color: {
			sky: "Cielo",
			grass: "Erba",
			top: "Superiore",
			bottom: "Inferiore"
		}
	},
	actions: {
		title: "Azioni",
		description: "Pulsanti azione personalizzati. Puoi definire fino a 6 azioni personalizzate",
		confirm_reset: "Sei sicuro di voler ripristinare le azioni predefinite? Questo sovrascriverà le tue azioni attuali",
		reset_to_defaults: "Ripristina predefiniti",
		edit: "Modifica azione",
		remove: "Rimuovi azione",
		no_actions_configured: "Nessuna azione configurata.",
		add: "Aggiungi nuova azione",
		name: "Nome azione",
		icon: "Icona azione",
		icon_custom: "Icona personalizzata",
		icon_custom_helper: "es. mdi:robot-mower o mdi:grass",
		config: "Configurazione azione",
		save: "Salva",
		cancel: "Annulla",
		add_button: "Aggiungi azione",
		max_reached: "Numero massimo di {MAX_ACTIONS} azioni raggiunto. Rimuovi un'azione per aggiungerne una nuova",
		service: "Servizio",
		target: "Destinazione",
		target_entity: "Entità destinazione (Opzionale)",
		use_custom_target: "Usa entità destinazione diversa",
		using_default_entity: "Usando entità predefinita",
		default_entity: "Entità predefinita",
		no_entity_selected: "nessuna entità selezionata",
		not_set: "non impostato",
		service_data: "Dati servizio",
		service_data_configured: "Configurato",
		service_data_none: "Nessuno",
		target_mode: "Destinazione",
		target_mode_label: {
			"default": "Entità predefinita",
			custom: "Personalizzato",
			none: "Nessuno"
		},
		target_mode_none_helper: "Il servizio verrà chiamato senza entità destinazione.",
		target_none: "Nessuno",
		type: "Tipo di azione",
		navigation_path: "Percorso di navigazione",
		url_path: "URL",
		action_type: {
			call_service: "Servizio",
			navigate: "Navigazione",
			url: "URL",
			toggle: "Attiva/disattiva entità",
			more_info: "Più informazioni",
			none: "Nessuna azione",
			not_configured: "Non configurato"
		}
	},
	state_map: {
		title: "Mappatura stati",
		description: "Mappa gli stati personalizzati (es. edgecut, rain_delayed) a un comportamento visivo standard",
		add: "Aggiungi mappatura stato",
		custom_state: "Stato personalizzato (es. edgecut)",
		behavior: "Comportamento",
		no_mappings: "Nessuna mappatura stato personalizzata configurata.",
		save: "Salva",
		cancel: "Annulla",
		behaviors: {
			mowing: "In taglio",
			paused: "In pausa",
			returning: "Ritorno alla base",
			error: "Errore",
			docked: "In base"
		}
	}
};
var error$3 = {
	missing_entity: "Seleziona un'entità tagliaerba",
	loading_components: "Errore nel caricamento componenti",
	entity_not_found: "Entità non trovata.",
	action_failed: "Errore nell'esecuzione dell'azione"
};
var camera$3 = {
	camera_title: "Telecamera",
	not_available: "Telecamera non disponibile",
	not_reachable: "Telecamera non raggiungibile"
};
var map$3 = {
	not_available: "Mappa non disponibile",
	no_gps_coordinates: "Nessun dato GPS",
	image_not_available: "Immagine mappa non disponibile",
	image_unavailable: "Immagine mappa non disponibile",
	image_load_error: "Impossibile caricare l'immagine della mappa",
	vector_load_error: "Impossibile caricare la mappa del tagliaerba",
	area: "Zona",
	vector_empty: "Nessun dato mappa – sincronizza la mappa nell'app Mammotion",
	follow: "Segui il tagliaerba",
	mow_zone: "Taglia",
	cancel: "Annulla",
	zone_not_found: "Interruttore di zona non trovato",
	not_moving: "Fermo da {n} min"
};
var view$3 = {
	mower: "Tagliaerba",
	camera: "Telecamera",
	map: "Mappa"
};
var default_actions$3 = {
	start_mowing: "Avvia taglio",
	pause: "Pausa",
	return_to_dock: "Ritorna alla base"
};
var it = {
	mower: mower$3,
	status: status$3,
	editor: editor$3,
	error: error$3,
	camera: camera$3,
	map: map$3,
	view: view$3,
	default_actions: default_actions$3
};

var mower$2 = {
	start: "Start",
	stop: "Stop",
	dock: "Dock"
};
var status$2 = {
	mowing: "Maaien",
	docked: "Gedockt",
	charging: "Opladen",
	paused: "Gepauzeerd",
	returning: "Terugkeren naar dock",
	returning_short: "Terugkeren",
	error: "Fout",
	unavailable: "Niet beschikbaar",
	unknown: "Onbekend"
};
var editor$2 = {
	loading: "Editor laden...",
	loading_components: "Componenten laden...",
	version: "Versie",
	entity: "Grasmaaier",
	camera_entity: "Camera-entiteit (Optioneel)",
	map_entity: "Kaart-entiteit (Optioneel, Device Tracker)",
	map_image_entity: "Kaartafbeelding-entiteit (Optioneel, Afbeelding of Camera)",
	camera_fit_mode: "Camera aanpasmodus",
	camera_fit_mode_label: {
		cover: "Bedekken (ruimte vullen, kan bijsnijden)",
		contain: "Bevatten (binnen passen, kan balken tonen)"
	},
	camera_view: "Cameraweergave op de kaart",
	camera_view_label: {
		auto: "Stilstaand beeld elke 10 seconden",
		live: "Livestream"
	},
	section: {
		main: "Grasmaaier en camera",
		main_description: "Grasmaaier en optionele camera",
		power: "Voortgang, batterij en opladen",
		power_description: "Optionele entiteiten voor het weergeven van aanvullende grasmaaier-informatie zoals batterijniveau, oplaadstatus of huidige voortgang",
		options: "Opties",
		options_description: "Aanvullende opties"
	},
	power: {
		battery_entity: "Batterij-entiteit (Optioneel)",
		charging_entity: "Oplaad-entiteit (Optioneel, Binaire sensor: Aan/Uit)",
		progress_entity: "Voortgang-entiteit (Optioneel)",
		progress_entity_detected: "Voortgang-entiteit (Optioneel, automatisch indien leeg)",
		task_area_entity: "Oppervlakte van de taak (Optioneel)",
		task_area_entity_detected: "Oppervlakte van de taak (Optioneel, automatisch indien leeg)",
		remaining_time_entity: "Resterende tijd (Optioneel)",
		remaining_time_entity_detected: "Resterende tijd (Optioneel, automatisch indien leeg)"
	},
	options: {
		default_view: "Standaardweergave",
		google_maps_api_key: "Google Maps API-sleutel (Optioneel)",
		use_google_maps: "Google Maps gebruiken (met API-sleutel)",
		enable_map: "Kaartweergave inschakelen",
		map_source: "Kaartbron",
		map_source_label: {
			gps: "GPS / Kaart (Device Tracker)",
			image: "Kaartafbeelding (Afbeelding- of Camera-entiteit)",
			mammotion: "Mammotion-kaart (Zones, obstakels en gemaaide banen)"
		},
		map_type: "Kaarttype",
		map_type_label: {
			roadmap: "Wegenkaart",
			satellite: "Satelliet",
			hybrid: "Hybride"
		},
		default_map_zoom: "Standaard zoomniveau van de kaart",
		map_image_bg_auto: "Kaartachtergrond automatisch detecteren",
		map_image_bg_color: "Achtergrondkleur van de kaart",
		map_show_labels: "Zonenamen tonen",
		map_show_path: "Gemaaide banen tonen",
		map_rotation: "Kaartrotatie",
		map_path_width: "Breedte van de gemaaide banen (m)",
		zone_switches: "Zoneschakelaars om te starten (Optioneel, automatisch indien leeg)",
		work_zone_entity: "Huidige zone (Optioneel, automatisch indien leeg)",
		error_entity: "Foutmelding (Optioneel, automatisch indien leeg)",
		map_show_rtk: "RTK-basisstation tonen",
		map_keep_view: "Zoom en positie onthouden",
		map_options_title: "Kaart",
		color_options_title: "Kleur",
		model_options_title: "Model",
		mower_model: "Grasmaaiermodel",
		badge_text_color: "Badge tekstkleur",
		badge_icon_color: "Badge pictogramkleur",
		toggle_active_color: "Kleur actieve weergaveknop",
		mower_models: {
			"default": "Standaard"
		},
		color: {
			sky: "Lucht",
			grass: "Gras",
			top: "Boven",
			bottom: "Onder"
		}
	},
	actions: {
		title: "Acties",
		description: "Aangepaste actieknoppen. Je kunt maximaal 6 aangepaste acties definiëren",
		confirm_reset: "Weet je zeker dat je de standaardacties wilt herstellen? Dit overschrijft je huidige acties",
		reset_to_defaults: "Standaardwaarden herstellen",
		edit: "Actie bewerken",
		remove: "Actie verwijderen",
		no_actions_configured: "Geen acties geconfigureerd.",
		add: "Nieuwe actie toevoegen",
		name: "Actienaam",
		icon: "Actiepictogram",
		icon_custom: "Aangepast pictogram",
		icon_custom_helper: "bijv. mdi:robot-mower of mdi:grass",
		config: "Actieconfiguratie",
		save: "Opslaan",
		cancel: "Annuleren",
		add_button: "Actie toevoegen",
		max_reached: "Maximaal aantal van {MAX_ACTIONS} acties bereikt. Verwijder een actie om een nieuwe toe te voegen",
		service: "Service",
		target: "Doel",
		target_entity: "Doelentiteit (Optioneel)",
		use_custom_target: "Andere doelentiteit gebruiken",
		using_default_entity: "Standaardentiteit gebruiken",
		default_entity: "Standaardentiteit",
		no_entity_selected: "geen entiteit geselecteerd",
		not_set: "niet ingesteld",
		service_data: "Servicegegevens",
		service_data_configured: "Geconfigureerd",
		service_data_none: "Geen",
		target_mode: "Doel",
		target_mode_label: {
			"default": "Standaardentiteit",
			custom: "Aangepast",
			none: "Geen"
		},
		target_mode_none_helper: "De service wordt aangeroepen zonder doelentiteit.",
		target_none: "Geen",
		type: "Actietype",
		navigation_path: "Navigatiepad",
		url_path: "URL",
		action_type: {
			call_service: "Service",
			navigate: "Navigatie",
			url: "URL",
			toggle: "Entiteit schakelen",
			more_info: "Meer info",
			none: "Geen actie",
			not_configured: "Niet geconfigureerd"
		}
	},
	state_map: {
		title: "Statusmapping",
		description: "Aangepaste statussen (bijv. edgecut, rain_delayed) koppelen aan standaard visueel gedrag",
		add: "Statusmapping toevoegen",
		custom_state: "Aangepaste status (bijv. edgecut)",
		behavior: "Gedrag",
		no_mappings: "Geen aangepaste statusmappings geconfigureerd.",
		save: "Opslaan",
		cancel: "Annuleren",
		behaviors: {
			mowing: "Maaien",
			paused: "Gepauzeerd",
			returning: "Terugkeren naar dock",
			error: "Fout",
			docked: "Gedockt"
		}
	}
};
var error$2 = {
	missing_entity: "Selecteer een grasmaaier-entiteit",
	loading_components: "Fout bij laden van componenten",
	entity_not_found: "Entiteit niet gevonden.",
	action_failed: "Fout bij uitvoeren van actie"
};
var camera$2 = {
	camera_title: "Camera",
	not_available: "Camera niet beschikbaar",
	not_reachable: "Camera niet bereikbaar"
};
var map$2 = {
	not_available: "Kaart niet beschikbaar",
	no_gps_coordinates: "Geen GPS-gegevens",
	image_not_available: "Kaartafbeelding niet beschikbaar",
	image_unavailable: "Kaartafbeelding niet beschikbaar",
	image_load_error: "Laden van kaartafbeelding mislukt",
	vector_load_error: "Maaierkaart kon niet worden geladen",
	area: "Zone",
	vector_empty: "Geen kaartgegevens – synchroniseer de kaart in de Mammotion-app",
	follow: "Maaier volgen",
	mow_zone: "Maaien",
	cancel: "Annuleren",
	zone_not_found: "Zoneschakelaar niet gevonden",
	not_moving: "Staat al {n} min stil"
};
var view$2 = {
	mower: "Grasmaaier",
	camera: "Camera",
	map: "Kaart"
};
var default_actions$2 = {
	start_mowing: "Start maaien",
	pause: "Pauzeren",
	return_to_dock: "Terugkeren naar dock"
};
var nl = {
	mower: mower$2,
	status: status$2,
	editor: editor$2,
	error: error$2,
	camera: camera$2,
	map: map$2,
	view: view$2,
	default_actions: default_actions$2
};

var mower$1 = {
	start: "Start",
	stop: "Stop",
	dock: "Stacja"
};
var status$1 = {
	mowing: "Koszenie",
	docked: "W stacji",
	charging: "Ładowanie",
	paused: "Wstrzymano",
	returning: "Powrót do stacji",
	returning_short: "Powrót",
	error: "Błąd",
	unavailable: "Niedostępny",
	unknown: "Nieznany"
};
var editor$1 = {
	loading: "Ładowanie edytora...",
	loading_components: "Ładowanie komponentów...",
	version: "Wersja",
	entity: "Kosiarka",
	camera_entity: "Encja kamery (Opcjonalne)",
	map_entity: "Encja mapy (Opcjonalne, Device Tracker)",
	map_image_entity: "Encja obrazu mapy (Opcjonalne, Obraz lub Kamera)",
	camera_fit_mode: "Tryb dopasowania kamery",
	camera_fit_mode_label: {
		cover: "Wypełnij (wypełnia przestrzeń, może przycinać)",
		contain: "Dopasuj (mieści się wewnątrz, może pokazywać paski)"
	},
	camera_view: "Widok kamery na karcie",
	camera_view_label: {
		auto: "Zdjęcie co 10 sekund",
		live: "Transmisja na żywo"
	},
	section: {
		main: "Kosiarka i kamera",
		main_description: "Kosiarka i opcjonalna kamera",
		power: "Postęp, bateria i ładowanie",
		power_description: "Opcjonalne encje do wyświetlania dodatkowych informacji o kosiarce, takich jak poziom baterii, stan ładowania lub aktualny postęp",
		options: "Opcje",
		options_description: "Dodatkowe opcje"
	},
	power: {
		battery_entity: "Encja baterii (Opcjonalne)",
		charging_entity: "Encja ładowania (Opcjonalne, Czujnik binarny: Wł/Wył)",
		progress_entity: "Encja postępu (Opcjonalne)",
		progress_entity_detected: "Encja postępu (Opcjonalne, wykrywana automatycznie)",
		task_area_entity: "Powierzchnia zadania (Opcjonalne)",
		task_area_entity_detected: "Powierzchnia zadania (Opcjonalne, wykrywana automatycznie)",
		remaining_time_entity: "Pozostały czas (Opcjonalne)",
		remaining_time_entity_detected: "Pozostały czas (Opcjonalne, wykrywany automatycznie)"
	},
	options: {
		default_view: "Widok domyślny",
		google_maps_api_key: "Klucz API Google Maps (Opcjonalne)",
		use_google_maps: "Użyj Google Maps (z kluczem API)",
		enable_map: "Włącz widok mapy",
		map_source: "Źródło mapy",
		map_source_label: {
			gps: "GPS / Mapa (Device Tracker)",
			image: "Obraz mapy (Encja Obrazu lub Kamery)",
			mammotion: "Mapa Mammotion (Strefy, przeszkody i skoszone pasy)"
		},
		map_type: "Typ mapy",
		map_type_label: {
			roadmap: "Mapa drogowa",
			satellite: "Satelita",
			hybrid: "Hybrydowa"
		},
		default_map_zoom: "Domyślny poziom powiększenia mapy",
		map_image_bg_auto: "Automatyczne wykrywanie tła mapy",
		map_image_bg_color: "Kolor tła mapy",
		map_show_labels: "Pokaż nazwy stref",
		map_show_path: "Pokaż skoszone pasy",
		map_rotation: "Obrót mapy",
		map_path_width: "Szerokość skoszonych pasów (m)",
		zone_switches: "Przełączniki stref do uruchamiania (Opcjonalne, wykrywane automatycznie)",
		work_zone_entity: "Bieżąca strefa (Opcjonalne, wykrywana automatycznie)",
		error_entity: "Komunikat błędu (Opcjonalne, wykrywany automatycznie)",
		map_show_rtk: "Pokaż stację bazową RTK",
		map_keep_view: "Zapamiętaj powiększenie i pozycję",
		map_options_title: "Mapa",
		color_options_title: "Kolor",
		model_options_title: "Model",
		mower_model: "Model kosiarki",
		badge_text_color: "Kolor tekstu odznaki",
		badge_icon_color: "Kolor ikony odznaki",
		toggle_active_color: "Kolor aktywnego przycisku widoku",
		mower_models: {
			"default": "Domyślny"
		},
		color: {
			sky: "Niebo",
			grass: "Trawa",
			top: "Góra",
			bottom: "Dół"
		}
	},
	actions: {
		title: "Akcje",
		description: "Niestandardowe przyciski akcji. Możesz zdefiniować do 6 niestandardowych akcji",
		confirm_reset: "Czy na pewno chcesz przywrócić domyślne akcje? To nadpisze twoje obecne akcje",
		reset_to_defaults: "Przywróć domyślne",
		edit: "Edytuj akcję",
		remove: "Usuń akcję",
		no_actions_configured: "Brak skonfigurowanych akcji.",
		add: "Dodaj nową akcję",
		name: "Nazwa akcji",
		icon: "Ikona akcji",
		icon_custom: "Niestandardowa ikona",
		icon_custom_helper: "np. mdi:robot-mower lub mdi:grass",
		config: "Konfiguracja akcji",
		save: "Zapisz",
		cancel: "Anuluj",
		add_button: "Dodaj akcję",
		max_reached: "Osiągnięto maksymalną liczbę {MAX_ACTIONS} akcji. Usuń akcję, aby dodać nową",
		service: "Usługa",
		target: "Cel",
		target_entity: "Encja docelowa (Opcjonalne)",
		use_custom_target: "Użyj innej encji docelowej",
		using_default_entity: "Używanie domyślnej encji",
		default_entity: "Domyślna encja",
		no_entity_selected: "nie wybrano encji",
		not_set: "nie ustawiono",
		service_data: "Dane usługi",
		service_data_configured: "Skonfigurowano",
		service_data_none: "Brak",
		target_mode: "Cel",
		target_mode_label: {
			"default": "Domyślna encja",
			custom: "Niestandardowy",
			none: "Brak"
		},
		target_mode_none_helper: "Usługa zostanie wywołana bez encji docelowej.",
		target_none: "Brak",
		type: "Typ akcji",
		navigation_path: "Ścieżka nawigacji",
		url_path: "URL",
		action_type: {
			call_service: "Usługa",
			navigate: "Nawigacja",
			url: "URL",
			toggle: "Przełącz encję",
			more_info: "Więcej informacji",
			none: "Brak akcji",
			not_configured: "Nie skonfigurowano"
		}
	},
	state_map: {
		title: "Mapowanie stanów",
		description: "Mapuj niestandardowe stany (np. edgecut, rain_delayed) na standardowe zachowanie wizualne",
		add: "Dodaj mapowanie stanu",
		custom_state: "Stan niestandardowy (np. edgecut)",
		behavior: "Zachowanie",
		no_mappings: "Brak skonfigurowanych niestandardowych mapowań stanów.",
		save: "Zapisz",
		cancel: "Anuluj",
		behaviors: {
			mowing: "Koszenie",
			paused: "Wstrzymano",
			returning: "Powrót do stacji",
			error: "Błąd",
			docked: "W stacji"
		}
	}
};
var error$1 = {
	missing_entity: "Wybierz encję kosiarki",
	loading_components: "Błąd ładowania komponentów",
	entity_not_found: "Nie znaleziono encji.",
	action_failed: "Błąd podczas wykonywania akcji"
};
var camera$1 = {
	camera_title: "Kamera",
	not_available: "Kamera niedostępna",
	not_reachable: "Kamera nieosiągalna"
};
var map$1 = {
	not_available: "Mapa niedostępna",
	no_gps_coordinates: "Brak danych GPS",
	image_not_available: "Obraz mapy niedostępny",
	image_unavailable: "Obraz mapy niedostępny",
	image_load_error: "Nie udało się załadować obrazu mapy",
	vector_load_error: "Nie udało się załadować mapy kosiarki",
	area: "Strefa",
	vector_empty: "Brak danych mapy – zsynchronizuj mapę w aplikacji Mammotion",
	follow: "Śledź kosiarkę",
	mow_zone: "Koś",
	cancel: "Anuluj",
	zone_not_found: "Nie znaleziono przełącznika strefy",
	not_moving: "Stoi od {n} min"
};
var view$1 = {
	mower: "Kosiarka",
	camera: "Kamera",
	map: "Mapa"
};
var default_actions$1 = {
	start_mowing: "Rozpocznij koszenie",
	pause: "Wstrzymaj",
	return_to_dock: "Powrót do stacji"
};
var pl = {
	mower: mower$1,
	status: status$1,
	editor: editor$1,
	error: error$1,
	camera: camera$1,
	map: map$1,
	view: view$1,
	default_actions: default_actions$1
};

var mower = {
	start: "Starta",
	stop: "Stoppa",
	dock: "Docka"
};
var status = {
	mowing: "Klipper",
	docked: "Dockad",
	charging: "Laddar",
	paused: "Pausad",
	returning: "Återvänder till docka",
	returning_short: "Återvänder",
	error: "Fel",
	unavailable: "Ej tillgänglig",
	unknown: "Okänd"
};
var editor = {
	loading: "Laddar redigerare...",
	loading_components: "Laddar komponenter...",
	version: "Version",
	entity: "Gräsklippare",
	camera_entity: "Kameraenhet (Valfritt)",
	map_entity: "Kartenhet (Valfritt, Device Tracker)",
	map_image_entity: "Kartbildsenhet (Valfritt, Bild eller Kamera)",
	camera_fit_mode: "Kameraanpassningsläge",
	camera_fit_mode_label: {
		cover: "Täck (fyller utrymme, kan beskära)",
		contain: "Innehåll (passar inuti, kan visa staplar)"
	},
	camera_view: "Kameravy på kortet",
	camera_view_label: {
		auto: "Stillbild var 10:e sekund",
		live: "Livestream"
	},
	section: {
		main: "Gräsklippare och kamera",
		main_description: "Gräsklippare och valfri kamera",
		power: "Framsteg, batteri och laddning",
		power_description: "Valfria enheter för att visa ytterligare gräsklipparinformation som batterinivå, laddningsstatus eller aktuellt framsteg",
		options: "Alternativ",
		options_description: "Ytterligare alternativ"
	},
	power: {
		battery_entity: "Batterienhet (Valfritt)",
		charging_entity: "Laddningsenhet (Valfritt, Binär sensor: På/Av)",
		progress_entity: "Framstegsenhet (Valfritt)",
		progress_entity_detected: "Framstegsenhet (Valfritt, identifieras automatiskt)",
		task_area_entity: "Uppdragets yta (Valfritt)",
		task_area_entity_detected: "Uppdragets yta (Valfritt, identifieras automatiskt)",
		remaining_time_entity: "Återstående tid (Valfritt)",
		remaining_time_entity_detected: "Återstående tid (Valfritt, identifieras automatiskt)"
	},
	options: {
		default_view: "Standardvy",
		google_maps_api_key: "Google Maps API-nyckel (Valfritt)",
		use_google_maps: "Använd Google Maps (med API-nyckel)",
		enable_map: "Aktivera kartvy",
		map_source: "Kartkälla",
		map_source_label: {
			gps: "GPS / Karta (Device Tracker)",
			image: "Kartbild (Bild- eller Kameraenhet)",
			mammotion: "Mammotion-karta (Zoner, hinder och klippta stråk)"
		},
		map_type: "Karttyp",
		map_type_label: {
			roadmap: "Vägkarta",
			satellite: "Satellit",
			hybrid: "Hybrid"
		},
		default_map_zoom: "Standard zoomnivå för kartan",
		map_image_bg_auto: "Identifiera kartbakgrund automatiskt",
		map_image_bg_color: "Kartans bakgrundsfärg",
		map_show_labels: "Visa zonnamn",
		map_show_path: "Visa klippta stråk",
		map_rotation: "Kartrotation",
		map_path_width: "Bredd på klippta stråk (m)",
		zone_switches: "Zonbrytare för start (Valfritt, identifieras automatiskt)",
		work_zone_entity: "Aktuell zon (Valfritt, identifieras automatiskt)",
		error_entity: "Felmeddelande (Valfritt, identifieras automatiskt)",
		map_show_rtk: "Visa RTK-basstation",
		map_keep_view: "Kom ihåg zoom och position",
		map_options_title: "Karta",
		color_options_title: "Färg",
		model_options_title: "Modell",
		mower_model: "Gräsklipparmodell",
		badge_text_color: "Märkets textfärg",
		badge_icon_color: "Märkets ikonfärg",
		toggle_active_color: "Färg för aktiv vyknapp",
		mower_models: {
			"default": "Standard"
		},
		color: {
			sky: "Himmel",
			grass: "Gräs",
			top: "Topp",
			bottom: "Botten"
		}
	},
	actions: {
		title: "Åtgärder",
		description: "Anpassade åtgärdsknappar. Du kan definiera upp till 6 anpassade åtgärder",
		confirm_reset: "Är du säker på att du vill återställa till standardåtgärder? Detta kommer att skriva över dina nuvarande åtgärder",
		reset_to_defaults: "Återställ standardvärden",
		edit: "Redigera åtgärd",
		remove: "Ta bort åtgärd",
		no_actions_configured: "Inga åtgärder konfigurerade.",
		add: "Lägg till ny åtgärd",
		name: "Åtgärdsnamn",
		icon: "Åtgärdsikon",
		icon_custom: "Anpassad ikon",
		icon_custom_helper: "t.ex. mdi:robot-mower eller mdi:grass",
		config: "Åtgärdskonfiguration",
		save: "Spara",
		cancel: "Avbryt",
		add_button: "Lägg till åtgärd",
		max_reached: "Maximalt antal {MAX_ACTIONS} åtgärder uppnått. Ta bort en åtgärd för att lägga till en ny",
		service: "Tjänst",
		target: "Mål",
		target_entity: "Målenhet (Valfritt)",
		use_custom_target: "Använd annan målenhet",
		using_default_entity: "Använder standardenhet",
		default_entity: "Standardenhet",
		no_entity_selected: "ingen enhet vald",
		not_set: "inte inställd",
		service_data: "Tjänstdata",
		service_data_configured: "Konfigurerad",
		service_data_none: "Ingen",
		target_mode: "Mål",
		target_mode_label: {
			"default": "Standardenhet",
			custom: "Anpassad",
			none: "Ingen"
		},
		target_mode_none_helper: "Tjänsten kommer att anropas utan målenhet.",
		target_none: "Ingen",
		type: "Åtgärdstyp",
		navigation_path: "Navigeringssökväg",
		url_path: "URL",
		action_type: {
			call_service: "Tjänst",
			navigate: "Navigering",
			url: "URL",
			toggle: "Växla enhet",
			more_info: "Mer info",
			none: "Ingen åtgärd",
			not_configured: "Inte konfigurerad"
		}
	},
	state_map: {
		title: "Statusmappning",
		description: "Mappa anpassade tillstånd (t.ex. edgecut, rain_delayed) till ett standardvisuellt beteende",
		add: "Lägg till statusmappning",
		custom_state: "Anpassat tillstånd (t.ex. edgecut)",
		behavior: "Beteende",
		no_mappings: "Inga anpassade statusmappningar konfigurerade.",
		save: "Spara",
		cancel: "Avbryt",
		behaviors: {
			mowing: "Klipper",
			paused: "Pausad",
			returning: "Återvänder till docka",
			error: "Fel",
			docked: "Dockad"
		}
	}
};
var error = {
	missing_entity: "Välj en gräsklipparenhet",
	loading_components: "Fel vid laddning av komponenter",
	entity_not_found: "Enhet hittades inte.",
	action_failed: "Fel vid utförande av åtgärd"
};
var camera = {
	camera_title: "Kamera",
	not_available: "Kamera ej tillgänglig",
	not_reachable: "Kamera ej nåbar"
};
var map = {
	not_available: "Karta ej tillgänglig",
	no_gps_coordinates: "Ingen GPS-data",
	image_not_available: "Kartbild ej tillgänglig",
	image_unavailable: "Kartbild ej tillgänglig",
	image_load_error: "Det gick inte att ladda kartbilden",
	vector_load_error: "Det gick inte att ladda klipparens karta",
	area: "Zon",
	vector_empty: "Inga kartdata – synkronisera kartan i Mammotion-appen",
	follow: "Följ klipparen",
	mow_zone: "Klipp",
	cancel: "Avbryt",
	zone_not_found: "Zonbrytaren hittades inte",
	not_moving: "Står still sedan {n} min"
};
var view = {
	mower: "Gräsklippare",
	camera: "Kamera",
	map: "Karta"
};
var default_actions = {
	start_mowing: "Starta klippning",
	pause: "Pausa",
	return_to_dock: "Återvänd till docka"
};
var sv = {
	mower: mower,
	status: status,
	editor: editor,
	error: error,
	camera: camera,
	map: map,
	view: view,
	default_actions: default_actions
};

const languages = {
    en,
    de,
    fr,
    es,
    it,
    nl,
    pl,
    sv,
};
const getLanguage = (hass) => {
    const lang = hass?.locale?.language || hass?.language || localStorage.getItem('selectedLanguage') || navigator.language || 'en';
    return lang.split('-')[0].toLowerCase();
};
const getNestedProperty = (obj, path) => {
    const value = path
        .split('.')
        .reduce((o, i) => (o && typeof o === 'object' ? o[i] : undefined), obj);
    return typeof value === 'string' ? value : undefined;
};
const localize = (key, options = {}) => {
    const { hass, search, replace } = options;
    const lang = getLanguage(hass);
    const source = languages[lang] ?? languages.en;
    let translated = getNestedProperty(source, key);
    if (translated === undefined && lang !== 'en') {
        translated = getNestedProperty(languages.en, key);
    }
    if (translated === undefined) {
        console.warn(`Translation not found for key: ${key}`);
        return key;
    }
    if (search && replace) {
        translated = translated.replace(new RegExp(search, 'g'), replace);
    }
    return translated;
};

const getDefaultActions = (hass) => [
    {
        name: localize('default_actions.start_mowing', { hass }),
        icon: 'mdi:play',
        action: {
            action: 'call-service',
            service: 'lawn_mower.start_mowing',
            target: { entity_id: '{{ entity }}' },
        },
    },
    {
        name: localize('default_actions.pause', { hass }),
        icon: 'mdi:pause',
        action: {
            action: 'call-service',
            service: 'lawn_mower.pause',
            target: { entity_id: '{{ entity }}' },
        },
    },
    {
        name: localize('default_actions.return_to_dock', { hass }),
        icon: 'mdi:home-map-marker',
        action: {
            action: 'call-service',
            service: 'lawn_mower.dock',
            target: { entity_id: '{{ entity }}' },
        },
    },
];

const renderDefaultMower = (state, svgClass, ledColor, batteryColor, ringCircumference, ringStrokeOffset, stationLedColor) => {
    return x `
    <?xml version="1.0" encoding="utf-8"?>
    <svg
      viewBox="0 0 178 100"
      preserveAspectRatio="xMinYMax meet"
      class="mower-svg ${svgClass}"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="mowerBodyGradient" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stop-color="var(--mower-body-highlight, #f5f5f5)" />
          <stop offset="1" stop-color="var(--mower-body-base, #e0e0e0)" />
        </linearGradient>
        <radialGradient id="wheelTireGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0.85" stop-color="var(--wheel-tire-color, #333)" />
          <stop offset="1" stop-color="var(--wheel-tire-edge-color, #222)" />
        </radialGradient>
        <radialGradient id="wheelRimGradient" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="var(--wheel-rim-highlight, #ccc)" />
          <stop offset="1" stop-color="var(--wheel-rim-base, #999)" />
        </radialGradient>
        <linearGradient id="stationBaseGradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#555" />
          <stop offset="0.5" stop-color="#444" />
          <stop offset="1" stop-color="#555" />
        </linearGradient>

        <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.15" />
        </filter>
        <filter id="ledGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="batteryGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <mask id="defaultOutsideBody" x="0" y="0" width="178" height="100" maskUnits="userSpaceOnUse">
          <rect width="178" height="100" fill="white" />
          <path
            d="M 40 61.062 C 37.5 54.359 43.817 41.062 47.567 37.152 C 50.717 33.867 55.551 29.385 63.424 27.649 C 64.719 27.363 69.722 27.218 71.252 27.284 L 81.768 29.71 C 85.08 30.968 88.612 31.873 91.46 32.965 C 95.934 34.68 104.803 37.769 108.243 39.138 C 115.539 42.041 115.714 42.453 121.409 44.848 C 122.997 45.516 131.345 50.246 132.123 50.745 C 137.513 54.202 139.531 55.222 141.426 56.962 C 145.246 60.469 144.215 63.412 144.412 69.769 L 131.515 69.851 L 120 70 L 85 70 L 50 70 L 45 65.531 L 40 61.062 Z"
            fill="black"
          />
        </mask>
      </defs>
      <g transform="translate(0, 10)">
        <g
          class="mower-body body-translate"
          filter="url(#softShadow)"
          transform="matrix(1, 0, 0, 0.99008, 0, 0.872922)"
        >
          <g class="wheel-back" transform="matrix(1, 0, 0, 1, 2, 0)">
            <g class="wheel-rotation" transform-origin="55 70">
              <circle cx="55" cy="70" r="15" fill="url(#wheelTireGradient)" />
              <g class="tire-profile" transform="translate(55, 70)" opacity="0.3">
                <path
                  d="M -10 -10 L -12 -8 L -8 -12 L -10 -10 M 10 10 L 12 8 L 8 12 L 10 10 M -10 10 L -12 8 L -8 12 L -10 10 M 10 -10 L 12 -8 L 8 -12 L 10 -10"
                  stroke="#111"
                  stroke-width="1"
                  fill="none"
                />
              </g>
              <circle cx="55" cy="70" r="7" fill="url(#wheelRimGradient)" />
              <g class="wheel-spokes" transform="translate(55, 70)" stroke="#777" stroke-width="1" opacity="0.7">
                <line x1="0" y1="-6" x2="0" y2="6" />
                <line x1="-4.24" y1="-4.24" x2="4.24" y2="4.24" />
                <line x1="-6" y1="0" x2="6" y2="0" />
                <line x1="-4.24" y1="4.24" x2="4.24" y2="-4.24" />
              </g>
              <circle cx="55" cy="70" r="2" fill="#555" />
            </g>
          </g>
          <g class="wheel-front" transform="matrix(1, 0, 0, 1, 18.293166, 1.063422)">
            <g class="wheel-rotation" transform-origin="110 74">
              <circle cx="110" cy="74" r="10" fill="url(#wheelTireGradient)" />
              <circle cx="110" cy="74" r="5" fill="url(#wheelRimGradient)" />
              <g class="wheel-spokes" transform="translate(110, 74)" stroke="#777" stroke-width="0.8" opacity="0.7">
                <line x1="0" y1="-4" x2="0" y2="4" />
                <line x1="-2.83" y1="-2.83" x2="2.83" y2="2.83" />
                <line x1="-4" y1="0" x2="4" y2="0" />
                <line x1="-2.83" y1="2.83" x2="2.83" y2="-2.83" />
              </g>
              <circle cx="110" cy="74" r="1.5" fill="#555" />
            </g>
          </g>
          <path
            d="M 40 61.062 C 37.5 54.359 43.817 41.062 47.567 37.152 C 50.717 33.867 55.551 29.385 63.424 27.649 C 64.719 27.363 69.722 27.218 71.252 27.284 L 81.768 29.71 C 85.08 30.968 88.612 31.873 91.46 32.965 C 95.934 34.68 104.803 37.769 108.243 39.138 C 115.539 42.041 115.714 42.453 121.409 44.848 C 122.997 45.516 131.345 50.246 132.123 50.745 C 137.513 54.202 139.531 55.222 141.426 56.962 C 145.246 60.469 144.215 63.412 144.412 69.769 L 131.515 69.851 L 120 70 L 85 70 L 50 70 L 45 65.531 L 40 61.062 Z"
            fill="url(#mowerBodyGradient)"
            stroke="#ccc"
            stroke-width="0.5"
          />
          <g class="mower-cuttings" mask="url(#defaultOutsideBody)" aria-hidden="true">
            <path class="grass-clip grass-clip-1" d="M 45 67 q -5 -4 -3 -9" />
            <path class="grass-clip grass-clip-2" d="M 53 69 q -6 3 -7 -4" />
            <path class="grass-clip grass-clip-3" d="M 63 70 q -6 3 -11 -1" />
            <path class="grass-clip grass-clip-4" d="M 76 70 q -4 -5 -11 -1" />
            <path class="grass-clip grass-clip-5" d="M 89 70 q -3 5 -9 3" />
            <path class="grass-clip grass-clip-6" d="M 101 70 q -3 -4 -8 -2" />
          </g>
          <rect
            x="79.317"
            y="56.547"
            width="30.754"
            height="3.655"
            rx="1"
            fill="${ledColor}"
            filter="url(#ledGlow)"
            class="mower-led-strip"
            style="paint-order: fill;"
          />
          <g class="circular-battery-display" transform="matrix(1, 0, 0, 1, 62.883192, 29.151221)">
            <circle cx="0" cy="0" r="10" fill="none" stroke="#333" stroke-width="2.5" opacity="0.3" />
            <circle
              cx="0"
              cy="0"
              r="10"
              fill="none"
              stroke="${batteryColor}"
              stroke-width="3"
              stroke-linecap="round"
              stroke-dasharray="${ringCircumference}"
              stroke-dashoffset="${ringStrokeOffset}"
              transform="rotate(-90)"
              filter="url(#batteryGlow)"
              class="battery-progress-ring"
            />
            <circle cx="0" cy="0" r="7" fill="#ffffff" stroke="#333" stroke-width="1" filter="url(#batteryGlow)" />
            <g transform="scale(0.75)">
              <rect x="-3" y="-2.5" width="6" height="5" rx="0.8" fill="none" stroke="#333" stroke-width="1" />
              <rect x="3" y="-1" width="1.5" height="2" rx="0.3" fill="#333" />
              <rect x="-2.5" y="-2" width="5" height="4" rx="0.5" fill="${batteryColor}" opacity="0.8" />
            </g>
          </g>
          <ellipse cx="87" cy="83" rx="56.319" ry="3" fill="#000" opacity="0.1" filter="blur(1px)" />
        </g>
        <g class="charging-station" filter="url(#softShadow)" transform="matrix(1, 0, 0, 1.091808, 0, -4.724333)">
          <path
            d="M 0 85 L 40 85 L 40 55.652 C 40 51.459 35 51.459 30 51.459 L 10 51.459 C 5 51.459 0 51.459 0 55.652 L 0 85 Z"
            fill="url(#stationBaseGradient)"
            stroke="#222"
            stroke-width="0.5"
          />
          <rect
            x="14.474"
            y="54.581"
            width="10"
            height="3.751"
            fill="${stationLedColor}"
            class="charging-station-led"
          />
        </g>
      </g>
    </svg>
  `;
};

const mowerGraphics = {
    default: renderDefaultMower,
};

const getGraphics = (model = 'default') => {
    return mowerGraphics[model] || mowerGraphics.default;
};
const getAvailableMowerModels = (hass) => {
    return Object.keys(mowerGraphics).map(key => {
        const localizedLabel = localize(`editor.options.mower_models.${key}`, { hass });
        const label = localizedLabel !== `editor.options.mower_models.${key}`
            ? localizedLabel
            : key.charAt(0).toUpperCase() + key.slice(1);
        return { value: key, label };
    });
};

const CACHE_PREFIX = 'clm_map_bg_';
const SAMPLE_MAX_SIZE = 160;
const BORDER_WIDTH = 2;
const QUANTIZE_STEP = 8;
const ALPHA_THRESHOLD = 16;
const RGB_PATTERN = /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/i;
const THEME_BACKGROUND = 'var(--card-background-color)';
const buildImageUrl = (entityId, entityPicture) => {
    if (entityPicture) {
        return entityPicture;
    }
    const domain = entityId.split('.')[0];
    return domain === 'camera' ? `/api/camera_proxy/${entityId}` : `/api/image_proxy/${entityId}`;
};
const readCachedMapBackground = (entityId) => {
    try {
        const stored = localStorage.getItem(`${CACHE_PREFIX}${entityId}`);
        return stored && RGB_PATTERN.test(stored) ? stored : null;
    }
    catch {
        return null;
    }
};
const cacheMapBackground = (entityId, color) => {
    try {
        localStorage.setItem(`${CACHE_PREFIX}${entityId}`, color);
    }
    catch { }
};
const findOpaqueBounds = (data, width, height) => {
    let left = width;
    let top = height;
    let right = -1;
    let bottom = -1;
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            if (data[(y * width + x) * 4 + 3] < ALPHA_THRESHOLD) {
                continue;
            }
            if (x < left)
                left = x;
            if (x > right)
                right = x;
            if (y < top)
                top = y;
            if (y > bottom)
                bottom = y;
        }
    }
    return right < left || bottom < top ? null : { left, top, right, bottom };
};
const detectEdgeColor = (img) => {
    const naturalWidth = img.naturalWidth;
    const naturalHeight = img.naturalHeight;
    if (!naturalWidth || !naturalHeight) {
        return { type: 'unknown' };
    }
    const scale = Math.min(1, SAMPLE_MAX_SIZE / Math.max(naturalWidth, naturalHeight));
    const minSize = BORDER_WIDTH * 2 + 1;
    const width = Math.max(minSize, Math.round(naturalWidth * scale));
    const height = Math.max(minSize, Math.round(naturalHeight * scale));
    let data;
    try {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
            return { type: 'unknown' };
        }
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, width, height);
        data = ctx.getImageData(0, 0, width, height).data;
    }
    catch {
        return { type: 'unknown' };
    }
    const bounds = findOpaqueBounds(data, width, height);
    if (!bounds) {
        return { type: 'transparent' };
    }
    const { left, top, right, bottom } = bounds;
    const innerWidth = right - left + 1;
    const innerHeight = bottom - top + 1;
    const borderX = Math.min(BORDER_WIDTH, Math.ceil(innerWidth / 2));
    const borderY = Math.min(BORDER_WIDTH, Math.ceil(innerHeight / 2));
    const buckets = new Map();
    let opaque = 0;
    let transparent = 0;
    for (let y = top; y <= bottom; y++) {
        const onHorizontalBorder = y < top + borderY || y > bottom - borderY;
        for (let x = left; x <= right; x++) {
            if (!onHorizontalBorder && x >= left + borderX && x <= right - borderX) {
                continue;
            }
            const index = (y * width + x) * 4;
            if (data[index + 3] < ALPHA_THRESHOLD) {
                transparent++;
                continue;
            }
            opaque++;
            const r = data[index];
            const g = data[index + 1];
            const b = data[index + 2];
            const key = ((r / QUANTIZE_STEP) | 0) * 65536 + ((g / QUANTIZE_STEP) | 0) * 256 + ((b / QUANTIZE_STEP) | 0);
            const bucket = buckets.get(key);
            if (bucket) {
                bucket.count++;
                bucket.r += r;
                bucket.g += g;
                bucket.b += b;
            }
            else {
                buckets.set(key, { count: 1, r, g, b });
            }
        }
    }
    if (transparent > opaque) {
        return { type: 'transparent' };
    }
    if (!opaque) {
        return { type: 'unknown' };
    }
    let best;
    for (const bucket of buckets.values()) {
        if (!best || bucket.count > best.count) {
            best = bucket;
        }
    }
    if (!best) {
        return { type: 'unknown' };
    }
    const r = Math.round(best.r / best.count);
    const g = Math.round(best.g / best.count);
    const b = Math.round(best.b / best.count);
    return { type: 'color', value: `rgb(${r}, ${g}, ${b})` };
};
const detectEdgeColorFromUrl = (url) => new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(detectEdgeColor(img));
    img.onerror = () => resolve({ type: 'unknown' });
    img.src = url;
});

/* =================== */
/*    Camera Dialog    */
/* =================== */
const cameraDialogStyles = i$3 `
  ha-adaptive-dialog {
    --dialog-content-padding: 0;
    /* Dialog margin, safe area and header, like HA's own camera more-info */
    --video-max-height: calc(100vh - var(--ha-space-20, 80px) - var(--safe-area-inset-y, 0px) - 68px);
  }

  .stream-container {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 30vh;
    background: #000;
  }

  .stream-container.camera-error {
    align-items: center;
    background: none;
    color: var(--secondary-text-color);
  }

  .stream-container.camera-error ha-icon {
    --mdc-icon-size: 48px;
    margin-bottom: 16px;
    opacity: 0.5;
  }

  ha-camera-stream {
    width: 100%;
    transition: opacity 0.3s ease;
  }

  ha-camera-stream.is-loading {
    opacity: 0;
  }

  .loading-indicator {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1;
  }

  .loader {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 4px solid rgba(var(--rgb-primary-text-color), 0.2);
    border-top-color: var(--primary-color);
    animation: spin 1s linear infinite;
    will-change: transform;
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }
`;
/* =================== */
/*    Card Styles      */
/* =================== */
const compactLawnMowerCardStyles = i$3 `
  :host {
    --tile-color: var(--surface-variant, var(--secondary-background-color));
    --outline-color: var(--outline, rgba(var(--rgb-on-surface), 0.12));
    --badge-box-shadow: rgba(0, 0, 0, 0.16) 0px 10px 36px 0px, rgba(0, 0, 0, 0.06) 0px 0px 0px 1px;
  }

  ha-card {
    display: flex;
    flex-direction: column;
    height: 100%;
    min-height: 220px;
    width: 100%;
    background: var(--ha-card-background, var(--card-background-color, #fff));
    border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
    box-shadow: var(--ha-card-box-shadow, 0 2px 8px 0 rgba(0, 0, 0, 0.08), 0 1px 16px 0 rgba(0, 0, 0, 0.04));
    backdrop-filter: blur(20px);
    border-width: var(--ha-card-border-width, 1px);
    border-style: solid;
    border-color: var(--ha-card-border-color, var(--divider-color, #e0e0e0));
    overflow: hidden;
    transition: all 0.15s cubic-bezier(0.2, 0, 0, 1);
    font-family: var(--mdc-typography-body2-font-family, Roboto);
    position: relative;
    color: var(--primary-text-color);
  }

  .warning {
    padding: 16px;
    color: var(--error-color);
    text-align: center;
  }

  .error-view {
    background: linear-gradient(
      180deg,
      var(--sky-color-top, #b3d4fc) 0%,
      var(--sky-color-bottom, #e8f4ff) 40%,
      var(--grass-color-top, #90c56a) 40%,
      var(--grass-color-bottom, #6aa84f) 100%
    );
  }

  .entity-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    width: 100%;
    box-sizing: border-box;
    text-align: center;
    padding: 16px;
    background: rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(4px);
    border-radius: calc(var(--ha-card-border-radius, var(--ha-border-radius-lg)) - 8px);
  }

  .entity-error ha-icon {
    --mdc-icon-size: 48px;
    margin-bottom: 12px;
    opacity: 0.9;
    color: rgba(255, 255, 255, 0.9);
  }

  .entity-error .error-title {
    font-size: 14px;
    font-weight: 500;
    color: rgba(255, 255, 255, 0.95);
    margin-bottom: 4px;
  }

  .entity-error .error-entity {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.8);
    font-family: var(--code-font-family, monospace);
    background: rgba(255, 255, 255, 0.15);
    padding: 4px 8px;
    border-radius: 4px;
    margin-top: 4px;
  }

  .card-content {
    padding: 8px;
    flex: 1;
    min-width: 0;
    display: grid;
    grid-template-rows: 1fr auto;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    height: 100%;
    position: relative;
    box-sizing: border-box;
    min-height: 0;
  }

  /* =================== */
  /*   Main Display      */
  /* =================== */
  .main-display-area {
    display: grid;
    grid-template-areas: 'display';
    grid-template-rows: 1fr;
    grid-template-columns: 1fr;
    border-radius: calc(var(--ha-card-border-radius, var(--ha-border-radius-lg)) - 8px);
    border: 1px solid var(--outline-color);
    position: relative;
    overflow: hidden;
    min-height: 120px;
    container-type: inline-size;
    container-name: mower-main;
    will-change: transform;
  }

  .mower-display {
    grid-area: display;
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    position: relative;
    overflow: hidden;
    padding: 0px;
    box-sizing: border-box;
    clip-path: inset(0 round calc(var(--ha-card-border-radius, var(--ha-border-radius-lg)) - 8px));
    background: linear-gradient(
      to bottom,
      var(--sky-color-top, rgb(41, 128, 185)) 0%,
      var(--sky-color-bottom, rgb(109, 213, 250)) var(--sky-percentage, 70%),
      var(--grass-color-top, rgb(88, 140, 54)) var(--sky-percentage, 70%),
      var(--grass-color-bottom, rgb(133, 187, 88)) 100%
    );
  }

  .main-display-area.map-view .mower-display,
  .main-display-area.camera-view .mower-display {
    background: none;
  }

  /* =================== */
  /*      Badges         */
  /* =================== */
  .badge-row {
    grid-area: display;
    position: relative;
    z-index: 10;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 8px;
    padding: 8px;
    pointer-events: none;
    overflow: hidden;
  }

  .badge-spacer {
    flex: 0 1 auto;
    min-width: 0;
  }

  .progress-badge {
    flex: 0 1 auto;
    min-width: fit-content;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(20px) saturate(180%);
    border: none;
    border-radius: 12px;
    padding: 6px 10px;
    box-shadow: var(--badge-box-shadow);
    display: flex;
    align-items: center;
    pointer-events: auto;
    gap: 6px;
    height: 38px;
    box-sizing: border-box;
  }

  /* Progress: ring and a soft fill behind the badge, coloured from amber to green */
  .progress-badge {
    position: relative;
    isolation: isolate;
    --progress-color: hsl(var(--progress-hue, 90) 62% 45%);
  }

  .progress-fill {
    position: absolute;
    inset: 0;
    width: var(--progress, 0%);
    z-index: -1;
    overflow: hidden;
    background: linear-gradient(
      90deg,
      hsl(var(--progress-hue, 90) 70% 55% / 0.1),
      hsl(var(--progress-hue, 90) 70% 50% / 0.35)
    );
    transition:
      width 0.8s ease,
      background 0.8s ease;
  }

  /* The stripes move with transform on their own layer, so the badge is not repainted every frame */
  .progress-badge.is-mowing .progress-fill::after {
    content: '';
    position: absolute;
    inset: 0 0 0 -17px;
    background: repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.18) 0 6px, transparent 6px 12px);
    background-size: 17px 17px;
    animation: progress-stripes 1.2s linear infinite;
    will-change: transform;
  }

  @keyframes progress-stripes {
    from {
      transform: translateX(0);
    }
    to {
      transform: translateX(17px);
    }
  }

  .progress-ring {
    width: 22px;
    height: 22px;
    transform: rotate(-90deg);
    flex: none;
  }

  .progress-ring circle {
    fill: none;
    stroke-width: 3;
  }

  .progress-ring-track {
    stroke: rgba(0, 0, 0, 0.12);
  }

  .progress-ring-value {
    stroke: var(--progress-color);
    stroke-linecap: round;
    transition:
      stroke-dashoffset 0.8s ease,
      stroke 0.8s ease;
  }

  .progress-ring-check {
    fill: none;
    stroke: var(--progress-color);
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    transform: rotate(90deg);
    transform-origin: 11px 11px;
  }

  .progress-detail {
    font-weight: 500;
    opacity: 0.8;
  }

  .progress-badge.is-done .progress-text {
    color: var(--progress-color);
  }

  .status-ring {
    flex: 0 1 auto;
    --status-ring-padding-x: 10px;
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(20px) saturate(180%);
    border: none;
    border-radius: 12px;
    box-shadow: var(--badge-box-shadow);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    pointer-events: auto;
    padding: 6px var(--status-ring-padding-x);
    gap: 6px;
    min-width: 0;
    height: 38px;
    box-sizing: border-box;
  }

  .status-ring.icon-only {
    gap: 0;
    padding: 6px;
    aspect-ratio: 1;
    justify-content: center;
  }

  .status-ring.charging {
    border: 1px solid rgba(var(--rgb-success-color), 0.3);
  }

  .view-toggle {
    grid-area: display;
    position: relative;
    z-index: 10;
    display: flex;
    align-items: flex-end;
    justify-content: flex-end;
    padding: 8px;
    gap: 4px;
    pointer-events: none;
  }

  .view-toggle-button {
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.6);
    backdrop-filter: blur(10px) saturate(180%);
    border: none;
    border-radius: var(--ha-card-features-border-radius, var(--ha-border-radius-lg));
    box-shadow: var(--badge-box-shadow);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition:
      background-color 0.2s ease-out,
      transform 0.15s ease-out,
      box-shadow 0.2s ease-out;
    pointer-events: auto;
    color: var(--primary-text-color);
    will-change: background-color, box-shadow;
  }

  /* Touch screens keep :hover on the last tapped element, so the hover look is for mice only */
  @media (hover: hover) {
    .view-toggle-button:hover {
      background: rgba(255, 255, 255, 0.25);
      transform: translateY(-1px) scale(1.02);
      box-shadow:
        0 12px 40px rgba(0, 0, 0, 0.15),
        0 4px 12px rgba(0, 0, 0, 0.08);
    }
  }

  .view-toggle-button:active {
    transform: scale(0.95);
  }

  .view-toggle-button ha-icon {
    --mdc-icon-size: 20px;
    transition: transform 0.15s ease-out;
    will-change: transform;
  }

  .view-toggle-button.active {
    background: color-mix(in srgb, var(--toggle-active-color, var(--primary-color)) 88%, transparent);
    backdrop-filter: blur(4px) saturate(120%);
    color: white;
  }

  .main-display-area.camera-view .progress-badge,
  .main-display-area.camera-view .status-ring,
  .main-display-area.camera-view .view-toggle-button:not(.active) {
    background: rgba(255, 255, 255, 0.85);
  }

  .badge-icon {
    --mdc-icon-size: 22px;
    color: var(--badge-icon-color, var(--primary-text-color));
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .progress-text,
  .status-text {
    font-size: 12px;
    font-weight: 600;
    color: var(--badge-text-color, var(--primary-text-color));
    white-space: nowrap;
    letter-spacing: 0.5px;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  }

  .status-text {
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }

  .status-icon {
    width: 22px;
    height: 22px;
    font-weight: bold;
    flex-shrink: 0;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .status-icon.charging {
    color: var(--success-color, #4caf50);
  }

  /* The solid battery glyph fills its box more than the other status icons and looks larger */
  .status-icon.charging ha-icon {
    transform: scale(0.85);
  }

  .status-icon.mowing {
    color: #e8930f;
  }

  .status-icon.returning {
    color: #1e88e5;
  }

  .status-icon.paused,
  .status-icon.docked {
    color: var(--badge-icon-color, rgb(0, 0, 0));
  }

  .status-icon.error {
    color: #d32f2f;
  }

  .status-ring.mowing .status-text {
    color: #e8930f;
  }

  .status-ring.returning .status-text {
    color: #1e88e5;
  }

  .status-ring.error .status-text {
    color: #d32f2f;
  }

  .status-icon::after {
    content: '';
    position: absolute;
    top: -6px;
    left: -6px;
    width: calc(100% + 12px);
    height: calc(100% + 12px);
    border-radius: 50%;
    opacity: 0;
    will-change: transform, opacity;
    pointer-events: none;
  }

  .status-icon.charging::after,
  .status-icon.mowing::after,
  .status-icon.returning::after,
  .status-icon.error::after {
    animation: pulse-scale 2s ease-out infinite;
  }

  .status-icon.error::after {
    animation-duration: 1s;
  }

  .status-icon.charging::after {
    box-shadow: 0 0 8px 2px rgba(76, 175, 80, 0.7);
  }

  .status-icon.mowing::after {
    box-shadow: 0 0 8px 2px rgba(232, 147, 15, 0.65);
  }

  .status-icon.returning::after {
    box-shadow: 0 0 8px 2px rgba(30, 136, 229, 0.65);
  }

  .status-icon.error::after {
    box-shadow: 0 0 8px 2px rgba(211, 47, 47, 0.6);
  }

  /* =================== */
  /*     Mower SVG       */
  /* =================== */
  .mower-svg {
    width: 90%;
    min-width: 170px;
    max-height: 90%;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
    transition: filter 0.3s cubic-bezier(0.2, 0, 0, 1);
    display: block;
    flex-shrink: 0;
    position: absolute;
    left: 10px;
    bottom: -1%;
    z-index: 1;
    will-change: filter;
  }

  .mower-svg.active {
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1)) drop-shadow(0 0 8px rgba(232, 147, 15, 0.3));
  }

  .mower-svg.charging {
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1)) drop-shadow(0 0 8px rgba(76, 175, 80, 0.3));
  }

  .mower-svg.returning {
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1)) drop-shadow(0 0 8px rgba(30, 136, 229, 0.3));
  }

  .mower-svg.error {
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1)) drop-shadow(0 0 8px rgba(211, 47, 47, 0.3));
  }

  .mower-svg.active .mower-led-strip {
    animation: ledStripActive 2s ease-in-out infinite;
    will-change: opacity;
  }

  .mower-svg.charging-animated .mower-led-strip,
  .mower-svg.charging-animated .charging-station-led {
    animation: ledStripCharging 2s ease-in-out infinite;
    will-change: opacity;
  }

  .mower-svg.returning .mower-led-strip {
    animation: ledStripReturning 2s ease-in-out infinite;
    will-change: opacity;
  }

  .mower-svg.error .mower-led-strip {
    animation: ledStripError 1s ease-in-out infinite;
    will-change: opacity;
  }

  .mower-svg.charging-static .mower-led-strip,
  .mower-svg.charging-static .charging-station-led {
    opacity: 0.8;
  }

  .mower-svg.docked-static .mower-led-strip {
    opacity: 0.8;
  }

  .mower-cuttings {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.8s ease-in-out;
  }

  .grass-clip {
    fill: none;
    stroke: rgba(203, 232, 139, 0.9);
    stroke-width: 1.4;
    stroke-linecap: round;
    transform-box: fill-box;
    transform-origin: center;
  }

  .mower-svg.on-lawn-static.active:not(.returning) .mower-cuttings {
    opacity: 1;
  }

  .mower-svg.on-lawn-static.active:not(.returning) .grass-clip {
    animation: grassClipEject var(--clip-duration, 1.55s) ease-out infinite;
    animation-delay: var(--clip-delay, 0s);
    will-change: transform, opacity;
  }

  .mower-svg.on-lawn-static.active:not(.returning) .grass-clip-1 {
    --clip-x: -18px;
    --clip-y: -11px;
    --clip-rot: -42deg;
    --clip-duration: 1.65s;
    --clip-delay: -0.2s;
  }

  .mower-svg.on-lawn-static.active:not(.returning) .grass-clip-2 {
    --clip-x: -22px;
    --clip-y: -3px;
    --clip-rot: 26deg;
    --clip-duration: 1.9s;
    --clip-delay: -0.8s;
  }

  .mower-svg.on-lawn-static.active:not(.returning) .grass-clip-3 {
    --clip-x: -18px;
    --clip-y: 5px;
    --clip-rot: -18deg;
    --clip-duration: 1.45s;
    --clip-delay: -0.45s;
  }

  .mower-svg.on-lawn-static.active:not(.returning) .grass-clip-4 {
    --clip-x: -15px;
    --clip-y: 8px;
    --clip-rot: 34deg;
    --clip-duration: 1.75s;
    --clip-delay: -1.05s;
  }

  .mower-svg.on-lawn-static.active:not(.returning) .grass-clip-5 {
    --clip-x: -11px;
    --clip-y: 9px;
    --clip-rot: -30deg;
    --clip-duration: 1.6s;
    --clip-delay: -0.6s;
  }

  .mower-svg.on-lawn-static.active:not(.returning) .grass-clip-6 {
    --clip-x: -9px;
    --clip-y: 7px;
    --clip-rot: 22deg;
    --clip-duration: 1.85s;
    --clip-delay: -1.25s;
  }

  .mower-svg.on-lawn-static.active .wheel-back .wheel-rotation {
    animation: rotateWheel 1.5s linear infinite;
    will-change: transform;
  }
  .mower-svg.on-lawn-static.active .wheel-front .wheel-rotation {
    animation: rotateWheel 1s linear infinite;
    will-change: transform;
  }

  .mower-svg.driving-to-dock .wheel-back .wheel-rotation,
  .mower-svg.driving-from-dock .wheel-back .wheel-rotation {
    animation: rotateWheelDriveBack 2s cubic-bezier(0.45, 0, 0.55, 1) forwards;
    will-change: transform;
  }
  .mower-svg.driving-to-dock .wheel-front .wheel-rotation,
  .mower-svg.driving-from-dock .wheel-front .wheel-rotation {
    animation: rotateWheelDriveFront 2s cubic-bezier(0.45, 0, 0.55, 1) forwards;
    will-change: transform;
  }

  .mower-svg.driving-to-dock .mower-body {
    animation: driveToDock 2s linear forwards;
    will-change: transform;
    transition: none;
  }

  .mower-svg.driving-from-dock .mower-body {
    animation: driveFromDock 2s linear forwards;
    will-change: transform;
    transition: none;
  }

  .mower-svg.docked-static:not(.driving-from-dock):not(.driving-to-dock) .mower-body {
    transform: translateX(-20px);
  }

  .mower-svg.charging-static:not(.driving-from-dock):not(.driving-to-dock) .mower-body {
    transform: translateX(-20px);
  }

  .mower-svg.on-lawn-static:not(.driving-from-dock):not(.driving-to-dock) .mower-body {
    transform: translateX(30px);
    transition: transform 0.5s ease-out;
  }

  .mower-svg.on-lawn-static.sleeping:not(.driving-from-dock):not(.driving-to-dock) .mower-body {
    transform: translateX(30px);
    transition: transform 0.5s ease-out;
  }

  .mower-svg.on-lawn-static.active .mower-body {
    transform: translateX(30px);
    animation: BounceOnLawn 3s cubic-bezier(0.45, 0, 0.55, 1) infinite;
    will-change: transform;
    transition: none;
  }

  .mower-svg.on-lawn-static.active.startup .mower-body {
    animation: startupOnLawn 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    will-change: transform;
    transition: none;
  }

  .mower-svg.on-lawn-static.active.startup .wheel-back .wheel-rotation {
    animation: rotateWheelAccel 0.7s cubic-bezier(0.2, 0, 0.8, 1) forwards;
    will-change: transform;
  }
  .mower-svg.on-lawn-static.active.startup .wheel-front .wheel-rotation {
    animation: rotateWheelAccel 0.7s cubic-bezier(0.2, 0, 0.8, 1) forwards;
    will-change: transform;
  }

  .mower-svg.on-lawn-static.pausing .mower-body {
    transform: translateX(30px);
    animation: pauseOnLawn 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    will-change: transform;
    transition: none;
  }

  .mower-svg.on-lawn-static.pausing .wheel-back .wheel-rotation {
    animation: rotateWheelDecel 0.8s cubic-bezier(0.4, 0, 1, 1) forwards;
    will-change: transform;
  }
  .mower-svg.on-lawn-static.pausing .wheel-front .wheel-rotation {
    animation: rotateWheelDecel 0.8s cubic-bezier(0.4, 0, 1, 1) forwards;
    will-change: transform;
  }

  .mower-led-strip {
    transition:
      fill 0.5s ease,
      opacity 0.6s ease;
  }

  .mower-svg.on-lawn-static.active.startup .mower-led-strip {
    animation: ledFadeIn 0.7s ease-out forwards;
    will-change: opacity;
  }

  .mower-svg.on-lawn-static.pausing .mower-led-strip {
    animation: ledFadeOut 0.8s ease-in forwards;
    will-change: opacity;
  }

  .sleep-animation {
    position: absolute;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 15;
    pointer-events: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .sleep-z {
    font-size: 24px;
    font-weight: bold;
    color: var(--primary-text-color);
    opacity: 0;
    animation: sleepZFloat 4s cubic-bezier(0.45, 0, 0.55, 1) infinite;
    will-change: transform, opacity;
  }

  .sleep-z:nth-child(1) {
    animation-delay: 0s;
    font-size: 18px;
  }

  .sleep-z:nth-child(2) {
    animation-delay: 0.8s;
    font-size: 20px;
  }

  .sleep-z:nth-child(3) {
    animation-delay: 2s;
    font-size: 24px;
  }

  .mower-svg.sleeping .mower-led-strip {
    opacity: 0.3;
    animation: sleepBreathe 4s ease-in-out infinite;
    will-change: opacity;
  }

  /* =================== */
  /*    Camera View      */
  /* =================== */
  .camera-in-popup {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    color: var(--primary-text-color);
    background-color: rgba(0, 0, 0, 0.05);
    text-align: center;
    padding: 16px;
    cursor: pointer;
  }

  .camera-in-popup ha-icon {
    --mdc-icon-size: 48px;
    opacity: 0.7;
    color: rgba(255, 255, 255, 0.9);
  }

  .camera-container {
    width: 100%;
    height: 100%;
    overflow: hidden;
    position: relative;
    background-color: #000;
    border-radius: calc(var(--ha-card-border-radius, var(--ha-border-radius-lg)) - 8px);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: default;
  }

  .camera-container.clickable {
    transition: transform 0.15s ease-out;
    cursor: pointer;
  }

  .camera-container.clickable:hover {
    transform: scale(1.02);
  }

  .camera-container:not(.clickable) .camera-overlay {
    transition: opacity 0.4s ease-in-out;
    will-change: opacity;
  }

  .camera-container ha-camera-stream {
    width: 100%;
    height: 100%;
    border-radius: calc(var(--ha-card-border-radius, var(--ha-border-radius-lg)) - 8px);
    overflow: hidden;
    display: flex;
    justify-content: center;
  }

  .camera-container ha-camera-stream.fit-mode-contain {
    align-items: center;
  }

  .camera-container ha-camera-stream.fit-mode-cover {
    align-items: stretch;
  }

  .camera-container .camera-snapshot {
    display: block;
    width: 100%;
    height: 100%;
    border-radius: calc(var(--ha-card-border-radius, var(--ha-border-radius-lg)) - 8px);
  }

  .camera-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    width: 100%;
    box-sizing: border-box;
    color: rgba(255, 255, 255, 0.9);
    text-align: center;
    padding: 16px;
  }

  .camera-error ha-icon {
    --mdc-icon-size: 32px;
    margin-bottom: 8px;
    opacity: 0.5;
  }

  .camera-overlay {
    position: absolute;
    bottom: 12px;
    right: 12px;
    background: rgba(255, 255, 255, 0.6);
    backdrop-filter: blur(20px) saturate(180%);
    box-shadow: var(--badge-box-shadow);
    padding: 4px 8px;
    border-radius: 12px;
    transition:
      background-color 0.15s ease-out,
      transform 0.15s ease-out;
    will-change: background-color;
  }

  .camera-overlay:hover {
    background: rgba(var(--rgb-primary-color), 0.2);
    transform: scale(1.05);
  }

  /* =================== */
  /*     Map View        */
  /* =================== */
  .map-container {
    position: relative;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    background-color: #f0f0f0;
    border-radius: calc(var(--ha-card-border-radius, var(--ha-border-radius-lg)) - 8px);
    overflow: hidden;
    transition: background-color 0.3s ease;
    user-select: none;
    --ha-card-border-radius: 0px;
    --ha-card-box-shadow: none;
  }

  .map-container.pannable {
    cursor: grab;
    background-color: var(--clm-map-bg, #1a1a1a);
  }

  .map-container.pannable:active {
    cursor: grabbing;
  }

  .map-container.is-loading {
    background-color: #000;
  }

  .map-container.pannable.is-loading {
    background-color: var(--clm-map-bg, #000);
  }

  .map-container > hui-map-card {
    display: block;
    height: 100%;
  }

  .map-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    width: 100%;
    box-sizing: border-box;
    color: #5e5e5e;
    text-align: center;
    padding: 16px;
  }

  .map-error ha-icon {
    --mdc-icon-size: 32px;
    margin-bottom: 8px;
    opacity: 0.5;
  }

  .map-image {
    width: 100%;
    height: 100%;
    display: block;
  }

  .map-image-entity {
    object-fit: contain;
    background-color: var(--clm-map-bg, #1a1a1a);
  }

  .map-image-transform-layer {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  /* Vector map (Mammotion GeoJSON) */
  clm-vector-map {
    display: contents;
  }

  .map-container.pannable.vector {
    background-color: var(--clm-vm-bg, var(--secondary-background-color, #e7e9e4));
  }

  .vm-svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: visible;
    /* metres per screen pixel at the current zoom level */
    --vm-px: calc(1 / (var(--clm-ppm, 20) * var(--clm-zoom, 1)));
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .vm-svg path,
  .vm-svg circle {
    fill: none;
  }

  .vm-fixed {
    transform: scale(var(--vm-px));
  }

  .vm-svg path.vm-area {
    fill: var(--clm-vm-area, #46be62);
  }

  .vm-svg path.vm-area-edge {
    stroke: var(--clm-vm-area-edge, #2e8b3e);
    stroke-width: calc(2px * var(--vm-px));
  }

  /* No-go zones are cut out of the lawn like in the Mammotion app */
  .vm-svg path.vm-obstacle {
    fill: var(--clm-vm-obstacle, var(--card-background-color, #fff));
    stroke: var(--clm-vm-area-edge, #2e8b3e);
    stroke-width: calc(2px * var(--vm-px));
  }

  .vm-svg path.vm-dump {
    fill: rgba(18, 184, 134, 0.45);
    stroke: #0ca678;
    stroke-width: calc(1px * var(--vm-px));
  }

  .vm-svg path.vm-other {
    fill: rgba(134, 142, 150, 0.25);
    stroke: #868e96;
    stroke-width: calc(1px * var(--vm-px));
  }

  .vm-svg path.vm-wall {
    stroke: var(--clm-vm-wall, #f59f00);
    stroke-width: calc(3.5px * var(--vm-px));
  }

  .vm-svg path.vm-channel {
    stroke: var(--clm-vm-channel, #a8cf92);
    stroke-width: calc(6px * var(--vm-px));
  }

  .vm-svg path.vm-channel-center {
    stroke: var(--clm-vm-area-edge, #2e8b3e);
    stroke-width: calc(1px * var(--vm-px));
    stroke-dasharray: calc(3px * var(--vm-px)) calc(3px * var(--vm-px));
  }

  .vm-svg path.vm-corridor {
    stroke: #1c7ed6;
    stroke-width: calc(3px * var(--vm-px));
  }

  .vm-svg path.vm-pattern {
    stroke: #7048e8;
    stroke-width: calc(1.5px * var(--vm-px));
  }

  /* Mown lanes: the driven path, as wide as the cutting width (at least 2px on screen) */
  .vm-svg path.vm-trail {
    stroke: var(--clm-vm-mown, #8fe07f);
    stroke-width: max(var(--vm-trail-width, 0.2px), calc(2px * var(--vm-px)));
  }

  .vm-svg circle.vm-dot {
    fill: #1c7ed6;
  }

  .vm-svg circle.vm-station-body {
    fill: #fff;
    stroke: rgba(0, 0, 0, 0.25);
    stroke-width: 1px;
  }

  .vm-svg path.vm-station-icon {
    fill: #5a4eb5;
  }

  /* Zone label: name and size, the zone being mown gets a pill and its progress */
  .vm-label text {
    fill: #fff;
    stroke: rgba(0, 0, 0, 0.55);
    stroke-width: 3px;
    paint-order: stroke;
    text-anchor: middle;
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, sans-serif));
    pointer-events: none;
  }

  .vm-label .vm-label-name {
    font-size: 11px;
    font-weight: 600;
  }

  .vm-label .vm-label-sub {
    font-size: 9px;
    opacity: 0.9;
  }

  .vm-label rect.vm-label-pill {
    fill: rgba(255, 255, 255, 0.95);
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.25));
  }

  .vm-label.active .vm-label-name {
    fill: #1f2328;
    stroke: none;
  }

  .vm-label.active .vm-label-sub {
    font-weight: 600;
    opacity: 1;
  }

  /* Smooth movement between position updates */
  .vm-mower {
    transition: transform 1.2s linear;
  }

  .vm-mower-rotate {
    transition: transform 0.6s ease-out;
  }

  .vm-mower.jump,
  .vm-mower.jump .vm-mower-rotate {
    transition: none;
  }

  /* Pulse while mowing, faster and coloured when there is an alert */
  .vm-svg circle.vm-mower-pulse {
    fill: var(--primary-color);
    opacity: 0;
  }

  .vm-mower.active circle.vm-mower-pulse {
    animation: vm-pulse 2s ease-out infinite;
  }

  .vm-mower.alert-error circle.vm-mower-pulse,
  .vm-mower.alert-warning circle.vm-mower-pulse {
    animation: vm-pulse 1.4s ease-out infinite;
  }

  .vm-mower.alert-error circle.vm-mower-pulse {
    fill: var(--error-color, #db4437);
  }

  .vm-mower.alert-warning circle.vm-mower-pulse {
    fill: var(--warning-color, #ffa600);
  }

  .vm-svg circle.vm-mower-alert-ring {
    stroke-width: 2.5px;
  }

  .alert-error circle.vm-mower-alert-ring {
    stroke: var(--error-color, #db4437);
  }

  .alert-warning circle.vm-mower-alert-ring {
    stroke: var(--warning-color, #ffa600);
  }

  .vm-alert-error rect {
    fill: var(--error-color, #db4437);
  }

  .vm-alert-warning rect {
    fill: var(--warning-color, #ffa600);
  }

  .vm-alert text {
    fill: #fff;
    font-size: 10px;
    font-weight: 600;
    text-anchor: middle;
    font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, sans-serif));
  }

  /* Mower seen from above, like in the Mammotion app */
  .vm-svg rect.vm-mower-body {
    fill: #fff;
    stroke: #3a3f44;
    stroke-width: 1.2px;
    filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
  }

  .vm-svg rect.vm-mower-shell {
    fill: #3a3f44;
  }

  .vm-svg rect.vm-mower-wheel {
    fill: #1f2328;
  }

  .vm-svg circle.vm-mower-front {
    fill: #e03131;
  }

  .vm-svg path.vm-mower-arrow {
    fill: #e03131;
  }

  /* Charging station like in the Mammotion app */
  .vm-svg rect.vm-dock-body {
    fill: #d4d8dc;
    stroke: rgba(0, 0, 0, 0.25);
    stroke-width: 1px;
  }

  .vm-svg circle.vm-dock-badge {
    fill: #1f2328;
  }

  .vm-svg path.vm-dock-bolt {
    fill: #fff;
  }

  @keyframes vm-pulse {
    0% {
      opacity: 0.45;
      transform: scale(1);
    }
    100% {
      opacity: 0;
      transform: scale(2.2);
    }
  }

  .mower-marker {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10;
    color: #ff6b35;
    font-size: 24px;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5));
    background-color: rgba(255, 255, 255, 0.9);
    border-radius: 50%;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .mower-marker ha-icon {
    --mdc-icon-size: 20px;
    color: var(--primary-color);
  }

  .map-controls-wrapper {
    position: absolute;
    bottom: 8px;
    left: 8px;
    z-index: 10;
    display: flex;
    align-items: flex-end;
    gap: 8px;
  }

  .map-controls {
    display: flex;
    flex-direction: column;
    gap: 4px;
    align-items: flex-start;
  }

  /*
   * Same look and behaviour as the view toggle buttons, only smaller, without the backdrop blur and
   * more opaque on hover, as a lighter button would get lost on a busy map image.
   * Over the moving map the blur would be redrawn every frame; mobile WebKit either skips that inside
   * the clipped map (the blur goes stale) or slows down every button on the card.
   */
  .map-control-button {
    width: 26px;
    height: 26px;
    background: rgba(255, 255, 255, 0.6);
    border: none;
    border-radius: var(--ha-card-features-border-radius, var(--ha-border-radius-lg));
    box-shadow: var(--badge-box-shadow);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition:
      background-color 0.2s ease-out,
      transform 0.15s ease-out,
      box-shadow 0.2s ease-out;
    pointer-events: auto;
    color: var(--primary-text-color);
    --mdc-icon-size: 16px;
    will-change: background-color, box-shadow;
  }

  .vm-zone-dialog {
    position: absolute;
    left: 50%;
    bottom: 56px;
    transform: translateX(-50%);
    z-index: 20;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 8px 8px 14px;
    max-width: calc(100% - 24px);
    box-sizing: border-box;
    /* Card colour as frosted glass, so it works on light and dark themes */
    background: color-mix(in srgb, var(--card-background-color, #fff) 85%, transparent);
    backdrop-filter: blur(20px) saturate(180%);
    border-radius: 14px;
    box-shadow: var(--badge-box-shadow);
    color: var(--primary-text-color);
    font-size: 13px;
  }

  .vm-zone-dialog .vm-zone-name {
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .vm-zone-dialog button {
    border: none;
    border-radius: 10px;
    padding: 6px 12px;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
  }

  .vm-zone-dialog .vm-zone-start {
    background: var(--primary-color);
    color: #fff;
  }

  .vm-zone-dialog .vm-zone-cancel {
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
    color: inherit;
  }

  .map-control-button.active {
    background: color-mix(in srgb, var(--toggle-active-color, var(--primary-color)) 88%, transparent);
    color: white;
  }

  /* Touch screens keep :hover on the last tapped element, so the hover look is for mice only */
  @media (hover: hover) {
    .map-control-button:hover {
      background: rgba(255, 255, 255, 0.8);
      transform: translateY(-1px) scale(1.02);
      box-shadow:
        0 12px 40px rgba(0, 0, 0, 0.15),
        0 4px 12px rgba(0, 0, 0, 0.08);
    }
  }

  .map-control-button:active {
    transform: scale(0.95);
  }

  .view-toggle-button,
  .map-control-button {
    -webkit-tap-highlight-color: transparent;
  }

  .map-zoom-control {
    display: flex;
    flex-direction: column;
    background: var(--card-background-color);
    border-radius: 4px;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.22);
    overflow: hidden;
  }

  .map-zoom-button {
    width: 26px;
    height: 26px;
    background: transparent;
    border: none;
    color: var(--primary-text-color);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color 0.15s;
    --mdc-icon-size: 18px;
  }

  .map-zoom-button:hover {
    background: var(--secondary-background-color);
  }

  .map-zoom-button:active {
    background: var(--divider-color);
  }

  .map-zoom-button:disabled {
    opacity: 0.4;
    cursor: default;
  }

  .map-zoom-button--in {
    border-bottom: 1px solid var(--divider-color);
  }

  /* =================== */
  /*  Action Buttons     */
  /* =================== */
  .controls-area {
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px;
    align-items: center;
    min-height: 44px;
  }

  .buttons-section {
    display: flex;
    gap: 4px;
    overflow: hidden;
  }

  .action-button {
    flex: 1;
    padding: 8px 12px;
    border: 1px solid var(--outline-color);
    border-radius: var(--ha-card-features-border-radius, var(--ha-border-radius-lg));
    background: var(--tile-color);
    color: var(--primary-text-color);
    font-size: 12px;
    cursor: pointer;
    transition:
      background-color 0.2s ease-out,
      box-shadow 0.2s ease-out;
    min-height: 40px;
    min-width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    backdrop-filter: blur(10px);
    will-change: background-color, box-shadow;
  }

  .action-button:hover {
    background: color-mix(in srgb, var(--tile-color) 92%, black);
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
  }

  .action-button ha-icon {
    --mdc-icon-size: 20px;
  }

  .action-button.more-button {
    flex-shrink: 0;
    min-width: 40px;
    max-width: 40px;
  }

  @keyframes spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  .action-button.is-pending {
    opacity: 0.7;
    cursor: not-allowed;
    pointer-events: none;
  }

  .action-button.is-pending ha-icon {
    animation: spin 1s linear infinite;
  }

  .action-button.is-success ha-icon {
    color: var(--success-color, #4caf50);
  }

  .action-button.is-error ha-icon {
    color: var(--error-color, #f44336);
  }

  /* =================== */
  /*      Loader         */
  /* =================== */
  .loading-indicator {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(2px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 5;
    transition: all 0.3s ease;
    border-radius: calc(var(--ha-card-border-radius, var(--ha-border-radius-lg)) - 8px);
  }

  .loader {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 4px solid rgba(var(--rgb-primary-text-color), 0.2);
    border-top-color: var(--primary-color);
    animation: spin 1s linear infinite;
    will-change: transform;
  }

  /* =================== */
  /*    Animations       */
  /* =================== */
  @keyframes pulse-scale {
    0% {
      transform: scale(0.7);
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    100% {
      transform: scale(1);
      opacity: 0;
    }
  }

  @keyframes sleepZFloat {
    0% {
      opacity: 0;
      transform: translate3d(0, 10px, 0) scale(0.8);
    }
    25% {
      opacity: 1;
      transform: translate3d(2px, -10px, 0) scale(1);
    }
    75% {
      opacity: 0.5;
      transform: translate3d(-2px, -35px, 0) scale(0.9);
    }
    100% {
      opacity: 0;
      transform: translate3d(0, -50px, 0) scale(0.8);
    }
  }

  @keyframes sleepBreathe {
    0%,
    100% {
      opacity: 0.3;
    }
    50% {
      opacity: 0.6;
    }
  }

  @keyframes rotateWheel {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes grassClipEject {
    0% {
      opacity: 0;
      transform: translate3d(0, 0, 0) rotate(0deg) scale(0.75);
    }
    12% {
      opacity: 0.7;
      transform: translate3d(calc(var(--clip-x) * 0.15), calc(var(--clip-y) * 0.15), 0)
        rotate(calc(var(--clip-rot) * 0.12)) scale(1);
    }
    58% {
      opacity: 0.38;
      transform: translate3d(calc(var(--clip-x) * 0.7), calc(var(--clip-y) * 0.7), 0)
        rotate(calc(var(--clip-rot) * 0.7)) scale(0.85);
    }
    100% {
      opacity: 0;
      transform: translate3d(var(--clip-x), var(--clip-y), 0) rotate(var(--clip-rot)) scale(0.45);
    }
  }

  @keyframes rotateWheelDriveBack {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes rotateWheelDriveFront {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(720deg);
    }
  }

  @keyframes driveToDock {
    0% {
      transform: translate(30px, 0px);
    }
    10% {
      transform: translate(29px, 0px);
    }
    20% {
      transform: translate(26px, 0px);
    }
    30% {
      transform: translate(21px, 0px);
    }
    40% {
      transform: translate(14px, 0px);
    }
    50% {
      transform: translate(5px, 0px);
    }
    60% {
      transform: translate(-4px, 0px);
    }
    70% {
      transform: translate(-11px, 0px);
    }
    80% {
      transform: translate(-16px, 0px);
    }
    90% {
      transform: translate(-19px, 0.3px);
    }
    95% {
      transform: translate(-19.75px, 0.5px);
    }
    100% {
      transform: translate(-20px, 0px);
    }
  }

  @keyframes driveFromDock {
    0% {
      transform: translate(-20px, 0px);
    }
    5% {
      transform: translate(-19.9px, -0.3px);
    }
    10% {
      transform: translate(-19.5px, -0.5px);
    }
    15% {
      transform: translate(-18.5px, -0.5px);
    }
    20% {
      transform: translate(-17px, -0.4px);
    }
    30% {
      transform: translate(-13px, -0.2px);
    }
    40% {
      transform: translate(-8px, 0px);
    }
    50% {
      transform: translate(-1.5px, 0px);
    }
    60% {
      transform: translate(6px, 0px);
    }
    70% {
      transform: translate(14px, 0px);
    }
    80% {
      transform: translate(21.5px, 0px);
    }
    90% {
      transform: translate(27px, 0px);
    }
    100% {
      transform: translate(30px, 0px);
    }
  }

  @keyframes BounceOnLawn {
    0%,
    100% {
      transform: translateX(30px) translateY(0px);
    }
    25% {
      transform: translateX(30px) translateY(-1px);
    }
    50% {
      transform: translateX(30px) translateY(-0.2px);
    }
    75% {
      transform: translateX(30px) translateY(-1.2px);
    }
  }

  @keyframes startupOnLawn {
    0% {
      transform: translateX(30px) translateY(0px);
    }
    20% {
      transform: translateX(30px) translateY(-0.5px);
    }
    45% {
      transform: translateX(30px) translateY(-1.4px);
    }
    65% {
      transform: translateX(30px) translateY(-0.6px);
    }
    85% {
      transform: translateX(30px) translateY(-0.2px);
    }
    100% {
      transform: translateX(30px) translateY(0px);
    }
  }

  @keyframes pauseOnLawn {
    0% {
      transform: translateX(30px) translateY(-0.8px);
    }
    20% {
      transform: translateX(30px) translateY(-1px);
    }
    50% {
      transform: translateX(30px) translateY(-0.4px);
    }
    80% {
      transform: translateX(30px) translateY(-0.1px);
    }
    100% {
      transform: translateX(30px) translateY(0px);
    }
  }

  @keyframes rotateWheelDecel {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes rotateWheelAccel {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes BounceOnLawnMedium {
    0%,
    100% {
      transform: translateX(20px) translateY(0px);
    }
    25% {
      transform: translateX(20px) translateY(-1px);
    }
    50% {
      transform: translateX(20px) translateY(-0.2px);
    }
    75% {
      transform: translateX(20px) translateY(-1.2px);
    }
  }

  @keyframes startupOnLawnMedium {
    0% {
      transform: translateX(20px) translateY(0px);
    }
    20% {
      transform: translateX(20px) translateY(-0.5px);
    }
    45% {
      transform: translateX(20px) translateY(-1.4px);
    }
    65% {
      transform: translateX(20px) translateY(-0.6px);
    }
    85% {
      transform: translateX(20px) translateY(-0.2px);
    }
    100% {
      transform: translateX(20px) translateY(0px);
    }
  }

  @keyframes pauseOnLawnMedium {
    0% {
      transform: translateX(20px) translateY(-0.8px);
    }
    20% {
      transform: translateX(20px) translateY(-1px);
    }
    50% {
      transform: translateX(20px) translateY(-0.4px);
    }
    80% {
      transform: translateX(20px) translateY(-0.1px);
    }
    100% {
      transform: translateX(20px) translateY(0px);
    }
  }

  @keyframes BounceOnLawnSmall {
    0%,
    100% {
      transform: translateX(10px) translateY(0px);
    }
    25% {
      transform: translateX(10px) translateY(-1px);
    }
    50% {
      transform: translateX(10px) translateY(-0.2px);
    }
    75% {
      transform: translateX(10px) translateY(-1.2px);
    }
  }

  @keyframes startupOnLawnSmall {
    0% {
      transform: translateX(10px) translateY(0px);
    }
    20% {
      transform: translateX(10px) translateY(-0.5px);
    }
    45% {
      transform: translateX(10px) translateY(-1.4px);
    }
    65% {
      transform: translateX(10px) translateY(-0.6px);
    }
    85% {
      transform: translateX(10px) translateY(-0.2px);
    }
    100% {
      transform: translateX(10px) translateY(0px);
    }
  }

  @keyframes pauseOnLawnSmall {
    0% {
      transform: translateX(10px) translateY(-0.8px);
    }
    20% {
      transform: translateX(10px) translateY(-1px);
    }
    50% {
      transform: translateX(10px) translateY(-0.4px);
    }
    80% {
      transform: translateX(10px) translateY(-0.1px);
    }
    100% {
      transform: translateX(10px) translateY(0px);
    }
  }

  @keyframes driveToDockMedium {
    0% {
      transform: translate(20px, 0px);
    }
    10% {
      transform: translate(19px, 0px);
    }
    20% {
      transform: translate(17px, 0px);
    }
    30% {
      transform: translate(13px, 0px);
    }
    40% {
      transform: translate(7px, 0px);
    }
    50% {
      transform: translate(0px, 0px);
    }
    60% {
      transform: translate(-7px, 0px);
    }
    70% {
      transform: translate(-13px, 0px);
    }
    80% {
      transform: translate(-17px, 0px);
    }
    90% {
      transform: translate(-19px, 0.3px);
    }
    95% {
      transform: translate(-19.75px, 0.5px);
    }
    100% {
      transform: translate(-20px, 0px);
    }
  }

  @keyframes driveFromDockMedium {
    0% {
      transform: translate(-20px, 0px);
    }
    5% {
      transform: translate(-19.9px, -0.3px);
    }
    10% {
      transform: translate(-19.6px, -0.4px);
    }
    15% {
      transform: translate(-18.8px, -0.4px);
    }
    20% {
      transform: translate(-17.6px, -0.3px);
    }
    30% {
      transform: translate(-14.4px, -0.2px);
    }
    40% {
      transform: translate(-10.4px, 0px);
    }
    50% {
      transform: translate(-5.2px, 0px);
    }
    60% {
      transform: translate(0.8px, 0px);
    }
    70% {
      transform: translate(7.2px, 0px);
    }
    80% {
      transform: translate(13.2px, 0px);
    }
    90% {
      transform: translate(17.6px, 0px);
    }
    100% {
      transform: translate(20px, 0px);
    }
  }

  @keyframes driveToDockSmall {
    0% {
      transform: translate(10px, 0px);
    }
    10% {
      transform: translate(9px, 0px);
    }
    20% {
      transform: translate(8px, 0px);
    }
    30% {
      transform: translate(5px, 0px);
    }
    40% {
      transform: translate(0px, 0px);
    }
    50% {
      transform: translate(-5px, 0px);
    }
    60% {
      transform: translate(-10px, 0px);
    }
    70% {
      transform: translate(-15px, 0px);
    }
    80% {
      transform: translate(-18px, 0px);
    }
    90% {
      transform: translate(-19px, 0.3px);
    }
    95% {
      transform: translate(-19.75px, 0.5px);
    }
    100% {
      transform: translate(-20px, 0px);
    }
  }

  @keyframes driveFromDockSmall {
    0% {
      transform: translate(-20px, 0px);
    }
    5% {
      transform: translate(-19.9px, -0.3px);
    }
    10% {
      transform: translate(-19.7px, -0.4px);
    }
    15% {
      transform: translate(-19.1px, -0.4px);
    }
    20% {
      transform: translate(-18.2px, -0.3px);
    }
    30% {
      transform: translate(-15.8px, -0.2px);
    }
    40% {
      transform: translate(-12.8px, 0px);
    }
    50% {
      transform: translate(-8.9px, 0px);
    }
    60% {
      transform: translate(-4.4px, 0px);
    }
    70% {
      transform: translate(0.4px, 0px);
    }
    80% {
      transform: translate(4.9px, 0px);
    }
    90% {
      transform: translate(8.2px, 0px);
    }
    100% {
      transform: translate(10px, 0px);
    }
  }

  @keyframes ledStripActive {
    0%,
    100% {
      opacity: 0.8;
    }
    50% {
      opacity: 1;
    }
  }

  @keyframes ledStripCharging {
    0%,
    100% {
      opacity: 0.6;
    }
    50% {
      opacity: 1;
    }
  }

  @keyframes ledStripReturning {
    0%,
    100% {
      opacity: 0.7;
    }
    50% {
      opacity: 1;
    }
  }

  @keyframes ledStripError {
    0%,
    100% {
      opacity: 0.5;
    }
    50% {
      opacity: 1;
    }
  }

  @keyframes ledFadeIn {
    0% {
      opacity: 0.3;
    }
    100% {
      opacity: 0.8;
    }
  }

  @keyframes ledFadeOut {
    0% {
      opacity: 1;
    }
    100% {
      opacity: 0.3;
    }
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  /* =================== */
  /*  Responsive Design  */
  /* =================== */
  @container mower-main (max-width: 280px) {
    .mower-svg.on-lawn-static:not(.driving-from-dock):not(.driving-to-dock) .mower-body {
      transform: translateX(20px);
    }

    .mower-svg.on-lawn-static.sleeping:not(.driving-from-dock):not(.driving-to-dock) .mower-body {
      transform: translateX(20px);
    }

    .mower-svg.on-lawn-static.active .mower-body {
      transform: translateX(20px);
      animation: BounceOnLawnMedium 3s cubic-bezier(0.45, 0, 0.55, 1) infinite;
    }

    .mower-svg.on-lawn-static.active.startup .mower-body {
      animation: startupOnLawnMedium 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    .mower-svg.on-lawn-static.pausing .mower-body {
      animation: pauseOnLawnMedium 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    .mower-svg.driving-to-dock .mower-body {
      animation: driveToDockMedium 2s linear forwards;
    }

    .mower-svg.driving-from-dock .mower-body {
      animation: driveFromDockMedium 2s linear forwards;
    }
  }

  @container mower-main (max-width: 175px) {
    .badge-separator {
      display: none;
    }
  }

  @container mower-main (max-width: 200px) {
    .card-content {
      padding: 4px;
      gap: 4px;
    }

    .main-display-area {
      min-height: 80px;
    }

    .badge-row,
    .view-toggle {
      padding: 4px;
    }

    .map-controls-wrapper {
      bottom: 4px;
      left: 4px;
    }

    .progress-badge {
      padding: 6px 10px;
      height: 36px;
    }

    .progress-text {
      font-size: 11px;
    }

    .controls-area {
      grid-template-columns: 1fr;
      gap: 4px;
      min-height: auto;
    }

    .action-button {
      padding: 6px 8px;
      min-height: 34px;
      font-size: 10px;
    }

    .action-button ha-icon {
      --mdc-icon-size: 18px;
    }

    .status-ring {
      height: 36px;
    }

    .view-toggle-button {
      width: 34px;
      height: 36px;
    }

    .view-toggle-button ha-icon {
      --mdc-icon-size: 18px;
    }

    .badge-icon {
      --mdc-icon-size: 20px;
      font-size: 12px;
    }

    .status-icon {
      width: 20px;
      height: 20px;
    }

    .mower-svg.on-lawn-static:not(.driving-from-dock):not(.driving-to-dock) .mower-body {
      transform: translateX(10px);
    }

    .mower-svg.on-lawn-static.sleeping:not(.driving-from-dock):not(.driving-to-dock) .mower-body {
      transform: translateX(10px);
    }

    .mower-svg.on-lawn-static.active .mower-body {
      transform: translateX(10px);
      animation: BounceOnLawnSmall 3s cubic-bezier(0.45, 0, 0.55, 1) infinite;
    }

    .mower-svg.on-lawn-static.active.startup .mower-body {
      animation: startupOnLawnSmall 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    .mower-svg.on-lawn-static.pausing .mower-body {
      animation: pauseOnLawnSmall 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }

    .mower-svg.driving-to-dock .mower-body {
      animation: driveToDockSmall 2s linear forwards;
    }

    .mower-svg.driving-from-dock .mower-body {
      animation: driveFromDockSmall 2s linear forwards;
    }
  }

  @container mower-main (min-width: 300px) and (max-width: 380px) {
    .card-content {
      padding: 6px;
      gap: 6px;
    }

    .main-display-area {
      min-height: 100px;
    }

    .badge-row,
    .view-toggle {
      padding: 6px;
    }

    .map-controls-wrapper {
      bottom: 6px;
      left: 6px;
    }

    .progress-badge {
      padding: 8px 12px;
      gap: 3px;
    }

    .progress-text {
      font-size: 12px;
    }

    .controls-area {
      grid-template-columns: 1fr;
      gap: 6px;
      min-height: auto;
    }

    .action-button {
      padding: 6px 8px;
      min-height: 36px;
      font-size: 10px;
    }

    .action-button ha-icon {
      --mdc-icon-size: 20px;
    }

    .view-toggle-button {
      width: 36px;
      height: 36px;
    }

    .view-toggle-button ha-icon {
      --mdc-icon-size: 20px;
    }

    .badge-icon {
      font-size: 14px;
    }

    .status-icon {
      width: 22px;
      height: 22px;
    }
  }

  @media (max-width: 600px) {
    .buttons-section {
      gap: 2px;
    }

    .action-button {
      padding: 8px;
      min-height: 36px;
      font-size: 11px;
    }

    .action-button ha-icon {
      --mdc-icon-size: 20px;
    }
  }

  @media (max-width: 480px) {
    .camera-container {
      padding: 2px;
    }

    .camera-overlay {
      bottom: 8px;
      right: 8px;
      padding: 2px 6px;
      font-size: 9px;
    }
  }

  @media (min-width: 768px) {
    .status-ring {
      --status-ring-padding-x: 12px;
      padding: 8px var(--status-ring-padding-x);
      gap: 6px;
    }

    .badge-icon {
      --mdc-icon-size: 22px;
      font-size: 15px;
    }

    .status-icon {
      width: 22px;
      height: 22px;
    }

    .status-text {
      font-size: 12px;
    }

    .progress-badge {
      padding: 8px 12px;
    }

    .tile-card-button {
      font-size: 13px;
      padding: 10px 14px;
      min-height: 40px;
    }

    .view-toggle-button {
      width: 36px;
      height: 36px;
    }

    .view-toggle-button ha-icon {
      --mdc-icon-size: 20px;
    }

    .action-button ha-icon {
      --mdc-icon-size: 20px;
    }
  }

  @media (prefers-color-scheme: dark) {
    .camera-container {
      background-color: rgba(var(--rgb-primary-background-color), 0.8);
    }
  }

  /* =================== */
  /*  Performance        */
  /* =================== */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  .mower-svg,
  .status-icon,
  .view-toggle-button,
  .map-control-button,
  .sleep-z,
  .loader,
  .camera-overlay,
  .action-button {
    backface-visibility: hidden;
    perspective: 1000px;
  }
`;
/* =================== */
/*   Editor Styles     */
/* =================== */
const editorStyles = i$3 `
  .card-config {
    padding: 16px;
    overflow: visible;
    min-height: fit-content;
  }

  .card-config.loading {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 120px;
  }

  .loading-text {
    color: var(--secondary-text-color);
    font-style: italic;
  }

  /* =================== */
  /*      Header         */
  /* =================== */
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 16px;
  }

  .card-header .name {
    font-weight: bold;
    font-size: 1.1em;
    color: rgb(86, 159, 66);
  }

  .card-header .version {
    font-size: 0.9em;
    color: var(--secondary-text-color);
  }

  .config-container {
    background: var(--card-background-color, #fff);
    border-radius: 16px;
    border: 1px solid var(--divider-color, #e0e0e0);
    overflow: hidden;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  }

  /* =================== */
  /*     Sections        */
  /* =================== */
  .config-section {
    border-bottom: 1px solid var(--divider-color, #e0e0e0);
  }

  .config-section:last-child {
    border-bottom: none;
  }

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    cursor: pointer;
    transition: background-color 0.2s ease;
    user-select: none;
    will-change: background-color;
  }

  .section-header:hover {
    background: var(--secondary-background-color, #f8f9fa);
  }

  .section-title {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 16px;
    font-weight: 600;
    color: var(--primary-text-color);
  }

  .section-title ha-icon {
    --mdc-icon-size: 20px;
    color: var(--primary-color, #03a9f4);
  }

  .action-count {
    font-size: 0.8em;
    font-weight: 400;
    color: var(--secondary-text-color);
    margin-left: 4px;
  }

  .collapse-icon {
    --mdc-icon-size: 24px;
    color: var(--secondary-text-color);
    transition: transform 0.3s cubic-bezier(0.2, 0, 0, 1);
    will-change: transform;
  }

  .collapse-icon.expanded {
    transform: rotate(180deg);
  }

  .section-content {
    overflow: hidden;
    transition:
      max-height 0.3s cubic-bezier(0.2, 0, 0, 1),
      opacity 0.3s ease;
    will-change: max-height, opacity;
  }

  .section-content.expanded {
    padding: 0 20px 20px 20px;
    max-height: none;
    overflow: visible;
    opacity: 1;
    will-change: auto;
  }

  .section-content.collapsed {
    padding: 0 20px;
    max-height: 0;
    opacity: 0;
  }

  .section-description {
    font-size: 14px;
    color: var(--secondary-text-color);
    margin-bottom: 16px;
    line-height: 1.4;
  }

  .form-group {
    border: 1px solid var(--divider-color);
    padding: 16px;
    border-radius: 12px;
    margin-top: 16px;
  }

  .form-group-title {
    font-weight: 600;
    margin-bottom: 16px;
    color: var(--primary-text-color);
    font-size: 15px;
  }

  .color-group {
    padding-bottom: 16px;
  }

  .separator {
    height: 1px;
    background-color: var(--divider-color);
    margin: 16px -16px;
  }

  .form-group ha-form + .separator + ha-form .form-group-title {
    margin-top: 16px;
  }

  /* =================== */
  /*  Forms & Buttons    */
  /* =================== */
  ha-form {
    width: 100%;
  }

  .form-buttons ha-button,
  .actions-header ha-button {
    --mdc-theme-primary: var(--primary-color);
    --mdc-button-outline-color: transparent;
    --mdc-button-outline-width: 0;
    box-shadow: none;
    border: none;
    padding: 0;
    min-width: 100px;
    height: 40px;
    border-radius: 20px;
    font-weight: bold;
  }

  .add-action-form {
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 20px;
    border: 2px solid var(--primary-color);
    border-radius: 12px;
    margin: 16px 0 24px 0;
    background: var(--card-background-color);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  .add-action-form.hidden {
    display: none;
  }

  .form-header {
    font-weight: 600;
    color: var(--primary-text-color);
    margin-bottom: 8px;
    font-size: 18px;
    padding-left: 12px;
    border-left: 4px solid var(--primary-color);
  }

  .form-section {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .form-section-title {
    font-weight: 500;
    color: var(--primary-text-color);
    font-size: 15px;
    margin-bottom: 4px;
  }

  .form-buttons {
    display: flex;
    gap: 12px;
    margin-top: 16px;
    justify-content: flex-end;
  }

  /* =================== */
  /*     Actions         */
  /* =================== */
  .actions-header {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 16px;
    gap: 8px;
  }

  .action-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px;
    background: var(--secondary-background-color);
    border-radius: 12px;
    margin-bottom: 12px;
    border-left: 4px solid var(--primary-color);
    gap: 12px;
  }

  .action-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    background: linear-gradient(0deg, rgba(84, 179, 122, 1) 0%, rgba(106, 217, 139, 1) 100%);
    border-radius: 12px;
    color: var(--text-primary-color, white);
    flex-shrink: 0;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  }

  .action-icon ha-icon {
    --mdc-icon-size: 24px;
  }

  .action-info {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .action-name {
    font-weight: 600;
    color: var(--primary-text-color);
    font-size: 14px;
    line-height: 1.3;
  }

  .action-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0;
  }

  .action-type-badge {
    display: inline-block;
    padding: 1px 6px;
    border-radius: 4px;
    font-size: 10px;
    font-weight: 600;
    background: var(--primary-color);
    color: var(--text-primary-color, white);
    white-space: nowrap;
    flex-shrink: 0;
  }

  .action-detail {
    color: var(--secondary-text-color);
    font-size: 12px;
    line-height: 1.3;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }

  .action-service-id {
    color: var(--disabled-text-color, #999);
    font-size: 11px;
    line-height: 1.2;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }

  .action-buttons {
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }

  .action-buttons ha-icon-button {
    --mdc-icon-button-size: 42px;
    --mdc-icon-size: 20px;
    height: 42px;
    color: var(--secondary-text-color);
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.1);
    border-radius: 8px;
    --mdc-ripple-border-radius: 8px;
    clip-path: inset(0 round 8px);
    will-change: background-color, color;
  }

  .action-buttons ha-icon-button ha-icon {
    display: flex;
  }

  .action-buttons ha-icon-button:hover {
    background: rgba(var(--rgb-primary-color, 3, 169, 244), 0.2);
    color: var(--primary-color);
  }

  .action-buttons ha-icon-button:nth-child(2):hover {
    background: rgba(var(--rgb-error-color, 244, 67, 54), 0.2);
    color: var(--error-color, #f44336);
  }

  .max-actions-reached {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    background: linear-gradient(135deg, var(--info-color, #2196f3), var(--info-color, #1976d2));
    color: var(--text-primary-color, white);
    border-radius: 12px;
    margin-top: 16px;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 2px 8px rgba(33, 150, 243, 0.3);
  }

  .max-actions-reached ha-icon {
    --mdc-icon-size: 22px;
  }

  .no-actions-text {
    color: var(--secondary-text-color);
    font-style: italic;
    text-align: center;
    margin: 24px 0;
    padding: 32px 20px;
    background: var(--secondary-background-color);
    border-radius: 12px;
    border: 2px dashed var(--divider-color);
  }

  /* =================== */
  /*      Icons          */
  /* =================== */
  .icon-selector {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .icon-preview {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: var(--secondary-background-color);
    border-radius: 8px;
    border: 2px solid var(--primary-color);
  }

  .icon-preview ha-icon {
    --mdc-icon-size: 28px;
    color: var(--primary-color);
  }

  .icon-preview span {
    font-family: 'Roboto Mono', monospace;
    font-size: 14px;
    color: var(--primary-text-color);
    font-weight: 500;
  }

  .icon-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(36px, 1fr));
    gap: 6px;
    padding: 12px;
    background: var(--secondary-background-color);
    border-radius: 8px;
    border: 1px solid var(--divider-color);
    max-height: 400px;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  .icon-option {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    border-radius: 6px;
    cursor: pointer;
    border: 2px solid transparent;
    background: var(--card-background-color);
    transition:
      border-color 0.15s ease,
      transform 0.15s ease;
    will-change: border-color;
  }

  .icon-option.selected {
    border-color: var(--primary-color);
    transform: scale(1.1);
  }

  .icon-option ha-icon {
    --mdc-icon-size: 18px;
    color: var(--primary-text-color);
  }

  .icon-option.selected ha-icon {
    color: var(--primary-color);
  }

  /* =================== */
  /*  Responsive Design  */
  /* =================== */
  @media (max-width: 600px) {
    .action-item {
      padding: 12px;
      gap: 12px;
      min-height: 64px;
    }

    .action-icon {
      width: 40px;
      height: 40px;
    }

    .action-icon ha-icon {
      --mdc-icon-size: 20px;
    }

    .action-buttons ha-icon-button {
      --mdc-icon-button-size: 42px;
      --mdc-icon-size: 20px;
    }

    .icon-grid {
      grid-template-columns: repeat(auto-fit, minmax(32px, 1fr));
      gap: 4px;
    }

    .icon-option {
      width: 32px;
      height: 32px;
    }

    .icon-option ha-icon {
      --mdc-icon-size: 16px;
    }

    .form-buttons {
      flex-direction: column;
    }

    .form-buttons ha-button {
      width: 100%;
    }
  }

  @media (min-width: 768px) {
    .icon-grid {
      max-height: 500px;
    }
  }

  @media (max-height: 600px) {
    .icon-grid {
      max-height: 300px;
    }
  }

  /* =================== */
  /*     Dark Mode       */
  /* =================== */
  @media (prefers-color-scheme: dark) {
    .config-container {
      background: var(--card-background-color, #1e1e1e);
      border-color: var(--divider-color, #333);
    }

    .section-header:hover {
      background: var(--secondary-background-color, #2a2a2a);
    }

    .action-item:hover {
      background: var(--primary-background-color, #252525);
    }

    .add-action-form {
      background: var(--primary-background-color, #1a1a1a);
      border-color: var(--primary-color);
    }

    .max-actions-reached {
      background: linear-gradient(135deg, var(--info-color, #1976d2), var(--info-color, #1565c0));
    }
  }

  /* =================== */
  /*  Performance        */
  /* =================== */
  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }

  .action-item,
  .action-icon,
  .collapse-icon {
    backface-visibility: hidden;
    perspective: 1000px;
  }
`;

// Material Design Icons (Pictogrammers, Apache-2.0)
const ICON_RTK = 'M4.93,4.93C3.12,6.74 2,9.24 2,12C2,14.76 3.12,17.26 4.93,19.07L6.34,17.66C4.89,16.22 4,14.22 4,12C4,9.79 4.89,7.78 6.34,6.34L4.93,4.93M19.07,4.93L17.66,6.34C19.11,7.78 20,9.79 20,12C20,14.22 19.11,16.22 17.66,17.66L19.07,19.07C20.88,17.26 22,14.76 22,12C22,9.24 20.88,6.74 19.07,4.93M7.76,7.76C6.67,8.85 6,10.35 6,12C6,13.65 6.67,15.15 7.76,16.24L9.17,14.83C8.45,14.11 8,13.11 8,12C8,10.89 8.45,9.89 9.17,9.17L7.76,7.76M16.24,7.76L14.83,9.17C15.55,9.89 16,10.89 16,12C16,13.11 15.55,14.11 14.83,14.83L16.24,16.24C17.33,15.15 18,13.65 18,12C18,10.35 17.33,8.85 16.24,7.76M12,10A2,2 0 0,0 10,12A2,2 0 0,0 12,14A2,2 0 0,0 14,12A2,2 0 0,0 12,10Z';
const VIEW_PADDING_RATIO = 0.03;
const VIEW_PADDING_MIN = 0.4;
const OBSTACLE_TYPES = new Set(['obstacle', 'visual_obstacle_zone', 'visual_safety_zone']);
const MAMMOTION_DOMAIN = 'mammotion';
// Kept while the card is alive, so switching views does not reload the map
const baseCache = new Map();
const getCachedBase = (entityId) => baseCache.get(entityId);
const setCachedBase = (entityId, base) => {
    baseCache.set(entityId, { base, at: Date.now() });
};
const normalizeCollection = (value) => {
    if (!value || typeof value !== 'object')
        return null;
    const obj = value;
    if (obj.type === 'FeatureCollection' && Array.isArray(obj.features)) {
        return { type: 'FeatureCollection', features: obj.features.filter((f) => f && f.geometry) };
    }
    if (obj.type === 'Feature' && obj.geometry) {
        return { type: 'FeatureCollection', features: [obj] };
    }
    return null;
};
const fetchGeoJson = async (hass, service, entityId) => {
    const result = await hass.callWS({
        type: 'call_service',
        domain: MAMMOTION_DOMAIN,
        service,
        service_data: { entity_id: entityId },
        return_response: true,
    });
    return normalizeCollection(result?.response);
};
const entityRegistry = (hass) => hass.entities;
// The registry object is replaced when it changes, so results are kept per registry object
const siblingCache = new WeakMap();
const siblingEntities = (hass, entityId, domain) => {
    const registry = entityRegistry(hass);
    const deviceId = registry?.[entityId]?.device_id;
    if (!registry || !deviceId)
        return [];
    let cache = siblingCache.get(registry);
    if (!cache)
        siblingCache.set(registry, (cache = new Map()));
    const key = `${deviceId}|${domain}`;
    let found = cache.get(key);
    if (!found) {
        found = Object.entries(registry).filter(([id, entry]) => id.startsWith(`${domain}.`) && entry.device_id === deviceId);
        cache.set(key, found);
    }
    return found;
};
const isMammotionEntity = (hass, entityId) => !!hass && !!entityId && entityRegistry(hass)?.[entityId]?.platform === MAMMOTION_DOMAIN;
const findSiblingSensor = (hass, entityId, key) => siblingEntities(hass, entityId, 'sensor').find(([, entry]) => entry.translation_key === key)?.[0];
const findSiblingTracker = (hass, entityId) => siblingEntities(hass, entityId, 'device_tracker')[0]?.[0];
const fmt = (n) => (Math.round(n * 100) / 100).toString();
const toPath = (points, closed) => {
    if (points.length === 0)
        return '';
    let d = `M${fmt(points[0][0])} ${fmt(points[0][1])}`;
    for (let i = 1; i < points.length; i++) {
        d += `L${fmt(points[i][0])} ${fmt(points[i][1])}`;
    }
    return closed ? `${d}Z` : d;
};
const displayZoneName = (name, areaWord) => {
    const match = areaWord ? /^area\s*(\d+)$/i.exec(name.trim()) : null;
    return match ? `${areaWord} ${match[1]}` : name;
};
const ringArea = (ring) => {
    let a = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        a += ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
    }
    return a / 2;
};
const ringCentroid = (ring) => {
    const a = ringArea(ring);
    if (Math.abs(a) < 1e-9) {
        const sx = ring.reduce((s, p) => s + p[0], 0);
        const sy = ring.reduce((s, p) => s + p[1], 0);
        return [sx / ring.length, sy / ring.length];
    }
    let cx = 0;
    let cy = 0;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const f = ring[j][0] * ring[i][1] - ring[i][0] * ring[j][1];
        cx += (ring[j][0] + ring[i][0]) * f;
        cy += (ring[j][1] + ring[i][1]) * f;
    }
    return [cx / (6 * a), cy / (6 * a)];
};
const pointInRing = (p, ring) => {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i];
        const [xj, yj] = ring[j];
        if (yi > p[1] !== yj > p[1] && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) {
            inside = !inside;
        }
    }
    return inside;
};
// The centroid of a concave zone can lie outside it, then the middle of the widest span through it is used
const labelPoint = (ring) => {
    const c = ringCentroid(ring);
    if (pointInRing(c, ring))
        return c;
    const y = c[1];
    const xs = [];
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
        const [xi, yi] = ring[i];
        const [xj, yj] = ring[j];
        if (yi > y !== yj > y) {
            xs.push(xi + ((y - yi) * (xj - xi)) / (yj - yi));
        }
    }
    xs.sort((a, b) => a - b);
    let best = c;
    let bestWidth = -1;
    for (let i = 0; i + 1 < xs.length; i += 2) {
        const width = xs[i + 1] - xs[i];
        if (width > bestWidth) {
            bestWidth = width;
            best = [(xs[i] + xs[i + 1]) / 2, y];
        }
    }
    return best;
};
const extendBounds = (b, p) => {
    if (!b)
        return { minX: p[0], minY: p[1], maxX: p[0], maxY: p[1] };
    return {
        minX: Math.min(b.minX, p[0]),
        minY: Math.min(b.minY, p[1]),
        maxX: Math.max(b.maxX, p[0]),
        maxY: Math.max(b.maxY, p[1]),
    };
};
const explode = (geometry, out = { polygons: [], lines: [], points: [] }) => {
    if (!geometry)
        return out;
    const c = geometry.coordinates;
    switch (geometry.type) {
        case 'Point':
            out.points.push(c);
            break;
        case 'MultiPoint':
            out.points.push(...c);
            break;
        case 'LineString':
            out.lines.push(c);
            break;
        case 'MultiLineString':
            out.lines.push(...c);
            break;
        case 'Polygon':
            out.polygons.push(c);
            break;
        case 'MultiPolygon':
            out.polygons.push(...c);
            break;
        case 'GeometryCollection':
            (geometry.geometries ?? []).forEach(g => explode(g, out));
            break;
    }
    return out;
};
const featureType = (f) => String(f.properties?.type_name ?? '').toLowerCase();
const featureTitle = (f) => String(f.properties?.Name ?? f.properties?.title ?? f.properties?.name ?? '');
// Projects the GeoJSON once, rendering only places it in the view
class VectorMapModel {
    constructor(layers, rotation) {
        this.layers = layers;
        this.rotation = rotation;
        this.areas = [];
        this.zones = [];
        this.obstacles = [];
        this.dumps = [];
        this.patterns = [];
        this.others = [];
        this.channels = [];
        this.corridors = [];
        this.walls = [];
        this.labels = [];
        this.markers = [];
        this.trail = '';
        this.trailHead = '';
        this.bounds = null;
        this._clipId = `vm-clip-${Math.random().toString(36).slice(2, 9)}`;
        const origin = VectorMapModel._origin(layers);
        this._lat0 = origin[1];
        this._lon0 = origin[0];
        this._kx = METERS_PER_DEG_LON * Math.cos((this._lat0 * Math.PI) / 180);
        const rad = ((rotation || 0) * Math.PI) / 180;
        this._cos = Math.cos(rad);
        this._sin = Math.sin(rad);
        for (const f of layers.base?.features ?? [])
            this._addBaseFeature(f);
        this._addTrail(layers.trail);
    }
    // x east / y south, rotated clockwise by `rotation`
    project(lon, lat) {
        const x = (lon - this._lon0) * this._kx;
        const y = -(lat - this._lat0) * METERS_PER_DEG_LAT;
        return [x * this._cos - y * this._sin, x * this._sin + y * this._cos];
    }
    static _origin(layers) {
        let minLon = Infinity;
        let minLat = Infinity;
        let maxLon = -Infinity;
        let maxLat = -Infinity;
        const visit = (c) => {
            if (typeof c?.[0] === 'number' && typeof c?.[1] === 'number') {
                minLon = Math.min(minLon, c[0]);
                maxLon = Math.max(maxLon, c[0]);
                minLat = Math.min(minLat, c[1]);
                maxLat = Math.max(maxLat, c[1]);
            }
            else if (Array.isArray(c)) {
                c.forEach(visit);
            }
        };
        for (const f of layers.base?.features ?? []) {
            const parts = explode(f.geometry);
            visit(parts.polygons);
            visit(parts.lines);
            visit(parts.points);
        }
        return Number.isFinite(minLon) ? [(minLon + maxLon) / 2, (minLat + maxLat) / 2] : [0, 0];
    }
    _projectAll(coords) {
        return coords.filter(c => Number.isFinite(c?.[0]) && Number.isFinite(c?.[1])).map(c => this.project(c[0], c[1]));
    }
    _track(points) {
        for (const p of points)
            this.bounds = extendBounds(this.bounds, p);
    }
    _addBaseFeature(f) {
        const type = featureType(f);
        const title = featureTitle(f);
        const parts = explode(f.geometry);
        for (const polygon of parts.polygons) {
            const rings = polygon.map(r => this._projectAll(r)).filter(r => r.length >= 3);
            if (!rings.length)
                continue;
            this._track(rings[0]);
            const d = rings.map(r => toPath(r, true)).join('');
            if (type === 'area') {
                this.areas.push({ d, title });
                const area = Number(f.properties?.area);
                const hash = Number(f.properties?.hash);
                this.zones.push({ name: title, hash: Number.isFinite(hash) ? hash : null, area, rings });
                const [x, y] = labelPoint(rings[0]);
                this.labels.push({ x, y, name: title, sub: area > 0 ? `${Math.round(area)} m²` : '' });
            }
            else if (OBSTACLE_TYPES.has(type)) {
                this.obstacles.push({ d, title });
            }
            else if (type === 'dump') {
                this.dumps.push({ d, title });
            }
            else if (type === 'svg') {
                this.patterns.push({ d, title });
            }
            else {
                this.others.push({ d, title });
            }
        }
        for (const line of parts.lines) {
            const points = this._projectAll(line);
            if (points.length < 2)
                continue;
            this._track(points);
            const d = toPath(points, false);
            if (type === 'virtual_wall')
                this.walls.push(d);
            else if (type === 'path')
                this.channels.push(d);
            else if (type === 'corridor_line')
                this.corridors.push(d);
            else if (type === 'svg')
                this.patterns.push({ d, title });
            else
                this.others.push({ d, title });
        }
        for (const point of parts.points) {
            if (!Number.isFinite(point?.[0]) || !Number.isFinite(point?.[1]))
                continue;
            const [x, y] = this.project(point[0], point[1]);
            this._track([[x, y]]);
            const icon = String(f.properties?.iconImage ?? '').toLowerCase();
            const lower = title.toLowerCase();
            let kind = 'dot';
            if (lower.includes('rtk') || icon.includes('rtk'))
                kind = 'rtk';
            else if (lower === 'dock' || icon.includes('recharge'))
                kind = 'dock';
            this.markers.push({ kind, x, y, title });
        }
    }
    _addTrail(trail) {
        if (!trail)
            return;
        const toLine = (line) => {
            const points = this._projectAll(line);
            if (!points.length)
                return '';
            // A single position is drawn as a dot: zero-length segment with round caps
            return toPath(points.length === 1 ? [points[0], points[0]] : points, false);
        };
        this.trail = trail.lines.map(toLine).join('');
        this.trailHead = trail.head.length >= 2 ? toLine(trail.head) : '';
    }
    viewBox(width, height, insets = { top: 0, right: 0, bottom: 0, left: 0 }) {
        const b = this.bounds ?? { minX: -10, minY: -10, maxX: 10, maxY: 10 };
        let w = Math.max(b.maxX - b.minX, 1);
        let h = Math.max(b.maxY - b.minY, 1);
        const pad = Math.max(VIEW_PADDING_MIN, Math.max(w, h) * VIEW_PADDING_RATIO);
        w += pad * 2;
        h += pad * 2;
        const cx = (b.minX + b.maxX) / 2;
        const cy = (b.minY + b.maxY) / 2;
        if (!(width > 0 && height > 0)) {
            return { x: cx - w / 2, y: cy - h / 2, w, h };
        }
        // Fit the map into the free area between badges and buttons, but never shrink it below half the card
        const top = Math.min(insets.top, height * 0.25);
        const bottom = Math.min(insets.bottom, height * 0.25);
        const left = Math.min(insets.left, width * 0.25);
        const right = Math.min(insets.right, width * 0.25);
        const innerW = width - left - right;
        const innerH = height - top - bottom;
        const ppm = Math.min(innerW / w, innerH / h);
        return {
            x: cx - (left + innerW / 2) / ppm,
            y: cy - (top + innerH / 2) / ppm,
            w: width / ppm,
            h: height / ppm,
        };
    }
    mowerPoint(mower, docked) {
        const dock = docked ? this.markers.find(m => m.kind === 'dock') : undefined;
        if (dock)
            return [dock.x, dock.y];
        return mower ? this.project(mower.lon, mower.lat) : null;
    }
    zoneAt(point) {
        return this.zones.find(z => pointInRing(point, z.rings[0]) && !z.rings.slice(1).some(r => pointInRing(point, r)));
    }
    // Pixels in the unzoomed view, the pan/zoom transform is applied on top
    fromScreen(px, width, height, insets) {
        const vb = this.viewBox(width, height, insets);
        return [vb.x + (px[0] / width) * vb.w, vb.y + (px[1] / height) * vb.h];
    }
    toScreen(point, width, height, insets) {
        const vb = this.viewBox(width, height, insets);
        return [((point[0] - vb.x) / vb.w) * width, ((point[1] - vb.y) / vb.h) * height];
    }
    render(options) {
        const vb = this.viewBox(options.width, options.height, options.insets);
        const ppm = options.width > 0 ? options.width / vb.w : 20;
        // While docked the mower is drawn on the dock instead of its last reported position
        const dock = options.mowerDocked ? this.markers.find(m => m.kind === 'dock') : undefined;
        const mower = this.mowerPoint(options.mower, options.mowerDocked);
        // Heading is clockwise from north, the map itself may be rotated
        const heading = (options.mowerHeading ?? 0) + (this.rotation || 0);
        const activeZone = options.activeZone?.trim().toLowerCase();
        const singleZone = this.labels.length === 1;
        return b `
      <svg
        class="vm-svg"
        viewBox="${fmt(vb.x)} ${fmt(vb.y)} ${fmt(vb.w)} ${fmt(vb.h)}"
        preserveAspectRatio="xMidYMid meet"
        style="--clm-ppm: ${ppm};"
        role="img"
      >
        <defs>
          <clipPath id=${this._clipId}>${this.areas.map(a => b `<path d=${a.d}></path>`)}</clipPath>
        </defs>
        ${this.areas.map(a => b `<path class="vm-area" d=${a.d}><title>${a.title}</title></path>`)}
        ${this.dumps.map(a => b `<path class="vm-dump" d=${a.d}></path>`)}
        ${this.others.map(a => b `<path class="vm-other" d=${a.d}></path>`)}
        ${this.channels.length
            ? b `<path class="vm-channel" d=${this.channels.join('')}></path>
              <path class="vm-channel-center" d=${this.channels.join('')}></path>`
            : E}
        ${this.patterns.map(a => b `<path class="vm-pattern" d=${a.d}></path>`)}
        ${this.corridors.length ? b `<path class="vm-corridor" d=${this.corridors.join('')}></path>` : E}
        ${options.showPath && (this.trail || this.trailHead)
            ? b `<g class="vm-trail-layer" clip-path="url(#${this._clipId})" style="--vm-trail-width: ${fmt(options.pathWidth ?? 0.2)}px">
              ${this.trail ? b `<path class="vm-trail" d=${this.trail}></path>` : E}
              ${this.trailHead ? b `<path class="vm-trail vm-trail-head" d=${this.trailHead}></path>` : E}
            </g>`
            : E}
        ${this.areas.map(a => b `<path class="vm-area-edge" d=${a.d}></path>`)}
        ${this.obstacles.map(o => b `<path class="vm-obstacle" d=${o.d}><title>${o.title}</title></path>`)}
        ${this.walls.length ? b `<path class="vm-wall" d=${this.walls.join('')}></path>` : E}
        ${this.markers.filter(m => m !== dock && (options.showRtk || m.kind !== 'rtk')).map(m => this._renderMarker(m))}
        ${options.showLabels
            ? this.labels
                .filter(l => l.name)
                .map(l => {
                const active = options.activeProgress !== null &&
                    options.activeProgress !== undefined &&
                    (singleZone || (!!activeZone && l.name.trim().toLowerCase() === activeZone));
                const sub = active ? [l.sub, `${options.activeProgress} %`].filter(Boolean).join(' · ') : l.sub;
                const name = displayZoneName(l.name, options.areaWord);
                // The zone being mown gets a pill like in the Mammotion app, the others plain text
                const width = Math.round(16 + name.length * 6.6);
                return b `
                    <g class="vm-label ${active ? 'active' : ''}" transform="translate(${fmt(l.x)} ${fmt(l.y)})">
                      <g class="vm-fixed">
                        ${active
                    ? b `<rect class="vm-label-pill" x=${-width / 2} y="-10" width=${width} height="20" rx="6"></rect>`
                    : E}
                        <text class="vm-label-name" y=${active ? 4 : sub ? -2 : 4}>${name}</text>
                        ${sub ? b `<text class="vm-label-sub" y=${active ? 22 : 11}>${sub}</text>` : E}
                      </g>
                    </g>
                  `;
            })
            : E}
        ${mower
            ? b `
              <g
                class="vm-mower ${options.mowerActive ? 'active' : ''} ${options.mowerJump ? 'jump' : ''} ${options.mowerAlert ? `alert-${options.mowerAlert.level}` : ''}"
                style="transform: translate(${fmt(mower[0])}px, ${fmt(mower[1])}px)"
              >
                <g class="vm-fixed">
                  <circle class="vm-mower-pulse" r="15"></circle>
                  ${options.mowerAlert ? b `<circle class="vm-mower-alert-ring" r="17"></circle>` : E}
                  <g class="vm-mower-rotate" style="transform: rotate(${fmt(heading)}deg)">
                    <rect class="vm-mower-wheel" x="-11.5" y="-10" width="4" height="7" rx="1.5"></rect>
                    <rect class="vm-mower-wheel" x="7.5" y="-10" width="4" height="7" rx="1.5"></rect>
                    <rect class="vm-mower-wheel" x="-11.5" y="4" width="4" height="7" rx="1.5"></rect>
                    <rect class="vm-mower-wheel" x="7.5" y="4" width="4" height="7" rx="1.5"></rect>
                    <rect class="vm-mower-body" x="-8.5" y="-13" width="17" height="26" rx="6"></rect>
                    <rect class="vm-mower-shell" x="-5" y="-5" width="10" height="13" rx="3"></rect>
                    <circle class="vm-mower-front" cx="0" cy="-9.5" r="2"></circle>
                    <path class="vm-mower-arrow" d="M0 -20L4.5 -15H-4.5Z"></path>
                  </g>
                  ${options.mowerAlert ? this._renderAlert(options.mowerAlert) : E}
                </g>
              </g>
            `
            : E}
      </svg>
    `;
    }
    _renderAlert(alert) {
        const width = Math.min(220, alert.text.length * 6.2 + 16);
        return b `
      <g class="vm-alert vm-alert-${alert.level}" transform="translate(0 -26)">
        <rect x=${-width / 2} y="-11" width=${width} height="20" rx="10"></rect>
        <text y="3">${alert.text}</text>
      </g>
    `;
    }
    _renderMarker(m) {
        if (m.kind === 'dot') {
            return b `<g transform="translate(${fmt(m.x)} ${fmt(m.y)})"><circle class="vm-dot vm-fixed" r="3"></circle></g>`;
        }
        if (m.kind === 'dock') {
            return b `
        <g class="vm-station vm-dock" transform="translate(${fmt(m.x)} ${fmt(m.y)})">
          <g class="vm-fixed">
            <title>${m.title}</title>
            <rect class="vm-dock-body" x="-9" y="-12" width="18" height="24" rx="4"></rect>
            <circle class="vm-dock-badge" r="7"></circle>
            <path class="vm-dock-bolt" d="M1 -5L-3.5 1H0L-1 5L3.5 -1H0Z"></path>
          </g>
        </g>
      `;
        }
        return b `
      <g class="vm-station vm-${m.kind}" transform="translate(${fmt(m.x)} ${fmt(m.y)})">
        <g class="vm-fixed">
          <title>${m.title}</title>
          <circle class="vm-station-body" r="10"></circle>
          <path class="vm-station-icon" transform="translate(-7 -7) scale(0.5833)" d=${ICON_RTK}></path>
        </g>
      </g>
    `;
    }
}

// The card only looks these up on a Mammotion mower's device
const DETECTED_JOB_SENSORS = new Set(['progress_entity', 'task_area_entity', 'remaining_time_entity']);
let CompactLawnMowerCardEditor = class CompactLawnMowerCardEditor extends i {
    constructor() {
        super(...arguments);
        this._helpersLoaded = false;
        this._sectionsExpanded = {
            main: true,
            power: false,
            ui: false,
            actions: false,
            state_map: false,
        };
        this._showStateMappingForm = false;
        this._editingStateMappingKey = null;
        this._newStateMappingCustomState = '';
        this._newStateMappingBehavior = 'mowing';
        this._showActionForm = false;
        this._newActionName = '';
        this._newActionIcon = 'mdi:play';
        this._editingActionIndex = null;
        this._newActionType = 'call-service';
        this._newActionService = '';
        this._newActionTarget = '';
        this._newActionServiceData = {};
        this._targetMode = 'default';
        this._newActionNavigationPath = '';
        this._newActionUrlPath = '';
        this._detectedMapBg = null;
        this._serviceTranslationsLoaded = false;
        this._boundComputeLabel = this._computeLabel.bind(this);
        this._boundComputePowerLabel = this._computePowerLabel.bind(this);
        this._boundComputeOptionsLabel = this._computeOptionsLabel.bind(this);
        this._boundComputeActionsLabel = this._computeActionsLabel.bind(this);
        this._boundComputeStateMappingLabel = this._computeStateMappingLabel.bind(this);
        this.MAX_ACTIONS = 6;
        this.MOWER_ICONS = [
            'mdi:play',
            'mdi:pause',
            'mdi:stop',
            'mdi:home-map-marker',
            'mdi:robot-mower',
            'mdi:map-marker',
            'mdi:battery',
            'mdi:map',
            'mdi:cog',
            'mdi:wrench',
            'mdi:refresh',
            'mdi:power',
            'mdi:grass',
            'mdi:leaf',
        ];
        this._infoSchema = [
            { name: 'progress_entity', selector: { entity: { domain: 'sensor' } }, required: false },
            { name: 'battery_entity', selector: { entity: { domain: 'sensor', device_class: 'battery' } }, required: false },
            { name: 'charging_entity', selector: { entity: { domain: ['binary_sensor', 'sensor'] } }, required: false },
            { name: 'task_area_entity', selector: { entity: { domain: 'sensor' } }, required: false },
            { name: 'remaining_time_entity', selector: { entity: { domain: 'sensor' } }, required: false },
        ];
        this._colorOptionsSchema = [
            { name: 'sky_color_top', selector: { color_rgb: {} } },
            { name: 'sky_color_bottom', selector: { color_rgb: {} } },
            { name: 'grass_color_top', selector: { color_rgb: {} } },
            { name: 'grass_color_bottom', selector: { color_rgb: {} } },
        ];
        this._badgeColorOptionsSchema = [
            { name: 'badge_text_color', selector: { color_rgb: {} } },
            { name: 'badge_icon_color', selector: { color_rgb: {} } },
            { name: 'toggle_active_color', selector: { color_rgb: {} } },
        ];
    }
    connectedCallback() {
        super.connectedCallback();
        this._loadHelpers();
        this._resizeObserver = new ResizeObserver(() => {
            this.dispatchEvent(new Event('iron-resize', { bubbles: true, composed: true }));
        });
        this._resizeObserver.observe(this);
    }
    async _loadHelpers() {
        try {
            await window.loadCardHelpers();
            this._helpersLoaded = true;
        }
        catch (e) {
            console.error('Error loading card helpers. The editor may not function correctly.', e);
        }
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this._resizeObserver?.disconnect();
    }
    updated(changedProps) {
        super.updated(changedProps);
        if (changedProps.has('hass') && this.hass && !this._serviceTranslationsLoaded) {
            this._loadServiceTranslations();
        }
        this._ensureMapBackgroundProbe();
    }
    async _loadServiceTranslations() {
        try {
            await this.hass.loadBackendTranslation?.('services');
            this._serviceTranslationsLoaded = true;
            this._cachedServices = undefined;
            this.requestUpdate();
        }
        catch (e) { }
    }
    setConfig(config) {
        if (config.custom_actions === undefined) {
            config = { ...config, custom_actions: getDefaultActions(this.hass) };
        }
        this.config = config;
        this.requestUpdate();
    }
    _ensureMapBackgroundProbe() {
        const entityId = this.config?.map_image_entity;
        if (!entityId || this._mapBgProbedFor === entityId) {
            return;
        }
        const cached = readCachedMapBackground(entityId);
        if (cached) {
            this._mapBgProbedFor = entityId;
            this._detectedMapBg = cached;
            return;
        }
        const entityState = this.hass?.states[entityId];
        if (!entityState) {
            return;
        }
        this._mapBgProbedFor = entityId;
        detectEdgeColorFromUrl(buildImageUrl(entityId, entityState.attributes.entity_picture)).then(result => {
            if (result.type !== 'color' || this.config?.map_image_entity !== entityId) {
                return;
            }
            cacheMapBackground(entityId, result.value);
            this._detectedMapBg = result.value;
        });
    }
    _valueChanged(ev) {
        ev.stopPropagation();
        if (!this.config || !this.hass) {
            return;
        }
        const newConfig = { ...this.config };
        const newValues = ev.detail.value;
        for (const [key, value] of Object.entries(newValues)) {
            if (value === '' || value === null) {
                delete newConfig[key];
            }
            else {
                newConfig[key] = value;
            }
        }
        if (this.config.map_image_bg_auto !== false && newConfig.map_image_bg_auto === false) {
            const detected = this._parseColor(this._detectedMapBg ?? undefined);
            if (detected) {
                newConfig.map_image_bg_color = detected;
            }
        }
        if (newConfig.map_source === 'mammotion' && !isMammotionEntity(this.hass, newConfig.entity)) {
            delete newConfig.map_source;
        }
        const hadAnyMapSource = !!(this.config.map_entity ||
            this.config.map_image_entity ||
            this.config.map_source === 'mammotion');
        const hasAnyMapSourceNow = !!(newConfig.map_entity ||
            newConfig.map_image_entity ||
            newConfig.map_source === 'mammotion');
        if (!hadAnyMapSource && hasAnyMapSourceNow) {
            newConfig.enable_map = true;
        }
        if (hadAnyMapSource && !hasAnyMapSourceNow) {
            newConfig.enable_map = false;
            if (newConfig.default_view === 'map') {
                newConfig.default_view = 'mower';
            }
        }
        if (newConfig.map_source !== 'mammotion') {
            if (this.config.map_entity && !newConfig.map_entity && newConfig.map_image_entity) {
                newConfig.map_source = 'image';
            }
            if (this.config.map_image_entity && !newConfig.map_image_entity && newConfig.map_entity) {
                newConfig.map_source = 'gps';
            }
        }
        if (newConfig.enable_map === false && newConfig.default_view === 'map') {
            newConfig.default_view = 'mower';
        }
        if (!hasAnyMapSourceNow && newConfig.default_view === 'map') {
            newConfig.default_view = 'mower';
        }
        if (!newConfig.camera_entity && newConfig.default_view === 'camera') {
            newConfig.default_view = 'mower';
        }
        this._fireConfigChanged(newConfig);
    }
    _actionFormValueChanged(ev) {
        ev.stopPropagation();
        const { action_name, action_type, action_service, action_target, action_service_data, target_mode, action_navigation_path, action_url_path, } = ev.detail.value;
        this._newActionName = action_name ?? '';
        this._newActionService = action_service ?? '';
        this._newActionTarget = action_target ?? '';
        this._newActionServiceData = action_service_data ?? {};
        this._targetMode = target_mode ?? this._targetMode;
        this._newActionNavigationPath = action_navigation_path ?? '';
        this._newActionUrlPath = action_url_path ?? '';
        if (action_type !== undefined && action_type !== this._newActionType) {
            this._newActionType = action_type;
        }
    }
    _fireConfigChanged(config) {
        this.config = config;
        this.dispatchEvent(new CustomEvent('config-changed', {
            detail: { config },
            bubbles: true,
            composed: true,
        }));
    }
    _toggleSection(section) {
        this._sectionsExpanded = {
            ...this._sectionsExpanded,
            [section]: !this._sectionsExpanded[section],
        };
    }
    _buildActionConfig() {
        switch (this._newActionType) {
            case 'call-service': {
                let target;
                if (this._targetMode === 'custom' && this._newActionTarget.trim()) {
                    target = { entity_id: this._newActionTarget.trim() };
                }
                else if (this._targetMode === 'default') {
                    target = { entity_id: this.config.entity || '{{ entity }}' };
                }
                return {
                    action: 'call-service',
                    service: this._newActionService.trim(),
                    target: target,
                    data: this._newActionServiceData,
                };
            }
            case 'navigate':
                return { action: 'navigate', navigation_path: this._newActionNavigationPath.trim() };
            case 'url':
                return { action: 'url', url_path: this._newActionUrlPath.trim() };
            case 'toggle': {
                const entity = this._targetMode === 'custom' && this._newActionTarget.trim() ? this._newActionTarget.trim() : undefined;
                return { action: 'toggle', entity };
            }
            case 'more-info': {
                const entity = this._targetMode === 'custom' && this._newActionTarget.trim() ? this._newActionTarget.trim() : undefined;
                return { action: 'more-info', entity };
            }
            case 'none':
                return { action: 'none' };
            default:
                return { action: 'none' };
        }
    }
    _isActionFormValid() {
        if (!this._newActionName.trim())
            return false;
        switch (this._newActionType) {
            case 'call-service':
                if (!this._newActionService.trim())
                    return false;
                if (this._targetMode === 'custom' && !this._newActionTarget.trim())
                    return false;
                return true;
            case 'navigate':
                return !!this._newActionNavigationPath.trim();
            case 'url':
                return !!this._newActionUrlPath.trim();
            case 'toggle':
            case 'more-info':
                if (this._targetMode === 'custom' && !this._newActionTarget.trim())
                    return false;
                return true;
            case 'none':
                return true;
            default:
                return false;
        }
    }
    _addAction() {
        if (!this.config || !this._isActionFormValid()) {
            return;
        }
        if (this.config.custom_actions && this.config.custom_actions.length >= this.MAX_ACTIONS) {
            return;
        }
        const newAction = {
            name: this._newActionName.trim(),
            icon: this._newActionIcon,
            action: this._buildActionConfig(),
        };
        const newActions = [...(this.config.custom_actions || []), newAction];
        this._fireConfigChanged({ ...this.config, custom_actions: newActions });
        this._hideActionForm();
    }
    _editAction(index) {
        if (!this.config?.custom_actions?.[index])
            return;
        this._resetActionForm();
        this._editingActionIndex = index;
        const action = this.config.custom_actions[index];
        this._newActionName = action.name;
        this._newActionIcon = action.icon || 'mdi:play';
        this._newActionType = action.action.action || 'call-service';
        switch (action.action.action) {
            case 'call-service': {
                const serviceCall = action.action;
                this._newActionService = serviceCall.service || '';
                const target = serviceCall.target;
                if (!target || (!target.entity_id && !target.device_id && !target.area_id)) {
                    this._targetMode = 'none';
                    this._newActionTarget = '';
                }
                else {
                    const targetEntityId = serviceCall.target?.entity_id || '';
                    const entityIdString = Array.isArray(targetEntityId) ? targetEntityId[0] : targetEntityId;
                    const isDefaultEntity = entityIdString === '{{ entity }}' || entityIdString === this.config.entity;
                    if (isDefaultEntity || !entityIdString) {
                        this._targetMode = 'default';
                        this._newActionTarget = '';
                    }
                    else {
                        this._targetMode = 'custom';
                        this._newActionTarget = entityIdString;
                    }
                }
                this._newActionServiceData = serviceCall.data || serviceCall.service_data || {};
                break;
            }
            case 'navigate':
                this._newActionNavigationPath = action.action.navigation_path || '';
                break;
            case 'url':
                this._newActionUrlPath = action.action.url_path || '';
                break;
            case 'toggle': {
                const entity = action.action.entity;
                if (entity) {
                    this._targetMode = 'custom';
                    this._newActionTarget = entity;
                }
                else {
                    this._targetMode = 'default';
                }
                break;
            }
            case 'more-info': {
                const entity = action.action.entity;
                if (entity) {
                    this._targetMode = 'custom';
                    this._newActionTarget = entity;
                }
                else {
                    this._targetMode = 'default';
                }
                break;
            }
        }
        this._showActionForm = true;
    }
    _saveEditingAction() {
        if (!this.config?.custom_actions || this._editingActionIndex === null || !this._isActionFormValid())
            return;
        const newActions = [...this.config.custom_actions];
        newActions[this._editingActionIndex] = {
            name: this._newActionName.trim(),
            icon: this._newActionIcon,
            action: this._buildActionConfig(),
        };
        this._fireConfigChanged({ ...this.config, custom_actions: newActions });
        this._hideActionForm();
    }
    _resetActionForm() {
        this._editingActionIndex = null;
        this._newActionName = '';
        this._newActionIcon = 'mdi:play';
        this._newActionType = 'call-service';
        this._newActionService = '';
        this._newActionTarget = '';
        this._newActionServiceData = {};
        this._targetMode = 'default';
        this._newActionNavigationPath = '';
        this._newActionUrlPath = '';
    }
    _showAddActionForm() {
        this._resetActionForm();
        this._showActionForm = true;
    }
    _hideActionForm() {
        this._showActionForm = false;
        this._resetActionForm();
    }
    _removeAction(index) {
        if (!this.config?.custom_actions)
            return;
        const newActions = [...this.config.custom_actions];
        newActions.splice(index, 1);
        this._fireConfigChanged({ ...this.config, custom_actions: newActions });
        this._hideActionForm();
    }
    _resetToDefaults() {
        if (!this.config)
            return;
        if (window.confirm(localize('editor.actions.confirm_reset', { hass: this.hass }))) {
            this._fireConfigChanged({
                ...this.config,
                custom_actions: getDefaultActions(this.hass),
            });
            this._hideActionForm();
        }
    }
    get _actionFormSchema() {
        if (!this._showActionForm)
            return [];
        const schema = [
            {
                name: 'action_name',
                selector: { text: {} },
                required: true,
            },
            {
                name: 'action_type',
                selector: {
                    select: {
                        mode: 'dropdown',
                        options: [
                            {
                                value: 'call-service',
                                label: localize('editor.actions.action_type.call_service', { hass: this.hass }),
                            },
                            { value: 'navigate', label: localize('editor.actions.action_type.navigate', { hass: this.hass }) },
                            { value: 'url', label: localize('editor.actions.action_type.url', { hass: this.hass }) },
                            { value: 'toggle', label: localize('editor.actions.action_type.toggle', { hass: this.hass }) },
                            { value: 'more-info', label: localize('editor.actions.action_type.more_info', { hass: this.hass }) },
                            { value: 'none', label: localize('editor.actions.action_type.none', { hass: this.hass }) },
                        ],
                        custom_value: false,
                    },
                },
                required: true,
            },
        ];
        switch (this._newActionType) {
            case 'call-service':
                schema.push({
                    name: 'action_service',
                    selector: {
                        select: {
                            mode: 'dropdown',
                            options: this._getAvailableServices(),
                            custom_value: true,
                        },
                    },
                    required: true,
                }, {
                    name: 'action_service_data',
                    selector: { object: {} },
                    required: false,
                }, {
                    name: 'target_mode',
                    selector: {
                        select: {
                            mode: 'dropdown',
                            options: [
                                {
                                    value: 'default',
                                    label: localize('editor.actions.target_mode_label.default', { hass: this.hass }),
                                },
                                { value: 'custom', label: localize('editor.actions.target_mode_label.custom', { hass: this.hass }) },
                                { value: 'none', label: localize('editor.actions.target_mode_label.none', { hass: this.hass }) },
                            ],
                            custom_value: false,
                        },
                    },
                    required: true,
                });
                if (this._targetMode === 'custom') {
                    schema.push({ name: 'action_target', selector: { entity: {} } });
                }
                break;
            case 'navigate':
                schema.push({
                    name: 'action_navigation_path',
                    selector: { text: {} },
                    required: true,
                });
                break;
            case 'url':
                schema.push({
                    name: 'action_url_path',
                    selector: { text: {} },
                    required: true,
                });
                break;
            case 'toggle':
            case 'more-info':
                schema.push({
                    name: 'target_mode',
                    selector: {
                        select: {
                            mode: 'dropdown',
                            options: [
                                { value: 'default', label: localize('editor.actions.target_mode_label.default', { hass: this.hass }) },
                                { value: 'custom', label: localize('editor.actions.target_mode_label.custom', { hass: this.hass }) },
                            ],
                            custom_value: false,
                        },
                    },
                    required: true,
                });
                if (this._targetMode === 'custom') {
                    schema.push({ name: 'action_target', selector: { entity: {} } });
                }
                break;
        }
        return schema;
    }
    _getServiceFriendlyName(serviceId) {
        if (!this.hass || !serviceId)
            return undefined;
        const [domain, service] = serviceId.split('.', 2);
        if (!domain || !service)
            return undefined;
        const name = this.hass.services?.[domain]?.[service]?.name;
        if (name)
            return name;
        const localized = this.hass.localize?.(`component.${domain}.services.${service}.name`);
        if (localized && localized !== `component.${domain}.services.${service}.name`)
            return localized;
        return undefined;
    }
    _getAvailableServices() {
        if (this._cachedServices && this._cachedServices.hassServices === this.hass.services) {
            return this._cachedServices.services;
        }
        if (!this.hass?.services)
            return [];
        const services = [];
        for (const domain of Object.keys(this.hass.services)) {
            for (const service of Object.keys(this.hass.services[domain])) {
                const fullService = `${domain}.${service}`;
                const friendlyName = this._getServiceFriendlyName(fullService);
                services.push({
                    value: fullService,
                    label: friendlyName ? `${friendlyName} (${fullService})` : fullService,
                });
            }
        }
        const sortedServices = services.sort((a, b) => a.label.localeCompare(b.label));
        this._cachedServices = { services: sortedServices, hassServices: this.hass.services };
        return sortedServices;
    }
    get _actionFormData() {
        return {
            action_name: this._newActionName,
            action_type: this._newActionType,
            action_service: this._newActionService,
            action_target: this._newActionTarget,
            action_service_data: this._newActionServiceData,
            target_mode: this._targetMode,
            action_navigation_path: this._newActionNavigationPath,
            action_url_path: this._newActionUrlPath,
        };
    }
    _getEntityDisplayName(entityId) {
        if (!entityId) {
            const display = localize('editor.actions.target_none', { hass: this.hass });
            return { display: display, tooltip: display, isDefault: true };
        }
        const isDefault = entityId === '{{ entity }}' || entityId === this.config.entity;
        if (entityId === '{{ entity }}') {
            return {
                display: localize('editor.actions.default_entity', { hass: this.hass }),
                tooltip: `${localize('editor.actions.default_entity', { hass: this.hass })} (${this.config.entity || localize('editor.actions.not_set', { hass: this.hass })})`,
                isDefault: true,
            };
        }
        const friendlyName = this.hass?.states[entityId]?.attributes?.friendly_name || entityId;
        return {
            display: friendlyName,
            tooltip: entityId,
            isDefault: isDefault,
        };
    }
    _getActionTypeBadge(actionType) {
        const typeKey = actionType.replace('-', '_');
        return localize(`editor.actions.action_type.${typeKey}`, { hass: this.hass });
    }
    _getActionDetailLine(action) {
        switch (action.action.action) {
            case 'call-service': {
                const serviceCall = action.action;
                if (!serviceCall.service)
                    return localize('editor.actions.action_type.not_configured', { hass: this.hass });
                return this._getServiceFriendlyName(serviceCall.service) || serviceCall.service;
            }
            case 'navigate':
                return action.action.navigation_path || '';
            case 'url':
                return action.action.url_path || '';
            case 'toggle': {
                const entity = action.action.entity;
                return entity
                    ? this._getEntityDisplayName(entity).display
                    : localize('editor.actions.default_entity', { hass: this.hass });
            }
            case 'more-info': {
                const entity = action.action.entity;
                return entity
                    ? this._getEntityDisplayName(entity).display
                    : localize('editor.actions.default_entity', { hass: this.hass });
            }
            case 'none':
                return '';
            default:
                return '';
        }
    }
    _getActionServiceId(action) {
        if (action.action.action !== 'call-service')
            return null;
        const serviceCall = action.action;
        if (!serviceCall.service)
            return null;
        const friendlyName = this._getServiceFriendlyName(serviceCall.service);
        return friendlyName ? serviceCall.service : null;
    }
    _handleIconClick(e) {
        const target = e.target;
        const iconContainer = target.closest('.icon-option');
        if (iconContainer?.dataset.icon) {
            this._newActionIcon = iconContainer.dataset.icon;
        }
    }
    _renderIconSelector() {
        return x `
      <div class="icon-selector">
        <div class="icon-preview">
          <ha-icon icon=${this._newActionIcon}></ha-icon>
          <span>${this._newActionIcon}</span>
        </div>

        <div class="icon-grid" @click=${this._handleIconClick}>
          ${this.MOWER_ICONS.map(icon => x `
              <div
                class="icon-option ${this._newActionIcon === icon ? 'selected' : ''}"
                data-icon=${icon}
                title=${icon}
              >
                <ha-icon icon=${icon}></ha-icon>
              </div>
            `)}
        </div>

        <ha-input
          .label=${localize('editor.actions.icon_custom', { hass: this.hass })}
          .value=${this._newActionIcon}
          @input=${(e) => (this._newActionIcon = e.target.value)}
          .helper=${localize('editor.actions.icon_custom_helper', { hass: this.hass })}
        ></ha-input>
      </div>
    `;
    }
    _getLocalizedLabel(key, fallback) {
        const translation = localize(key, { hass: this.hass });
        return translation === key ? fallback : translation;
    }
    _computeLabel(schema) {
        return this._getLocalizedLabel(`editor.${schema.name}`, schema.name);
    }
    _computePowerLabel(schema) {
        const detected = DETECTED_JOB_SENSORS.has(schema.name) && isMammotionEntity(this.hass, this.config.entity);
        return this._getLocalizedLabel(`editor.power.${schema.name}${detected ? '_detected' : ''}`, schema.name);
    }
    _computeOptionsLabel(schema) {
        if (schema.name.includes('_color_')) {
            const parts = schema.name.split('_');
            const translated = `${localize(`editor.options.color.${parts[0]}`, { hass: this.hass })} (${localize(`editor.options.color.${parts[2]}`, { hass: this.hass })})`;
            return translated;
        }
        if (schema.name === 'badge_text_color') {
            return this._getLocalizedLabel(`editor.options.badge_text_color`, schema.name);
        }
        if (schema.name === 'badge_icon_color') {
            return this._getLocalizedLabel(`editor.options.badge_icon_color`, schema.name);
        }
        if (schema.name === 'toggle_active_color') {
            return this._getLocalizedLabel(`editor.options.toggle_active_color`, schema.name);
        }
        return this._getLocalizedLabel(`editor.options.${schema.name}`, schema.name);
    }
    _computeActionsLabel(schema) {
        switch (schema.name) {
            case 'action_name':
                return localize('editor.actions.name', { hass: this.hass });
            case 'action_type':
                return localize('editor.actions.type', { hass: this.hass });
            case 'action_service':
                return localize('editor.actions.service', { hass: this.hass });
            case 'action_target':
                return localize('editor.actions.target_entity', { hass: this.hass });
            case 'action_service_data':
                return localize('editor.actions.service_data', { hass: this.hass });
            case 'target_mode':
                return localize('editor.actions.target_mode', { hass: this.hass });
            case 'action_navigation_path':
                return localize('editor.actions.navigation_path', { hass: this.hass });
            case 'action_url_path':
                return localize('editor.actions.url_path', { hass: this.hass });
            default:
                return schema.name;
        }
    }
    _computeStateMappingLabel(schema) {
        switch (schema.name) {
            case 'custom_state':
                return localize('editor.state_map.custom_state', { hass: this.hass });
            case 'behavior':
                return localize('editor.state_map.behavior', { hass: this.hass });
            default:
                return schema.name;
        }
    }
    _addStateMapping() {
        this._newStateMappingCustomState = '';
        this._newStateMappingBehavior = 'mowing';
        this._editingStateMappingKey = null;
        this._showStateMappingForm = true;
    }
    _editStateMapping(key) {
        this._editingStateMappingKey = key;
        this._newStateMappingCustomState = key;
        this._newStateMappingBehavior = this.config.state_map?.[key] ?? 'mowing';
        this._showStateMappingForm = true;
    }
    _removeStateMapping(key) {
        const updated = { ...(this.config.state_map ?? {}) };
        delete updated[key];
        this._fireConfigChanged({ ...this.config, state_map: Object.keys(updated).length ? updated : undefined });
    }
    _saveStateMapping() {
        const customState = this._newStateMappingCustomState.trim();
        if (!customState)
            return;
        const updated = { ...(this.config.state_map ?? {}) };
        if (this._editingStateMappingKey && this._editingStateMappingKey !== customState) {
            delete updated[this._editingStateMappingKey];
        }
        updated[customState] = this._newStateMappingBehavior;
        this._showStateMappingForm = false;
        this._editingStateMappingKey = null;
        this._fireConfigChanged({ ...this.config, state_map: updated });
    }
    _cancelStateMapping() {
        this._showStateMappingForm = false;
        this._editingStateMappingKey = null;
    }
    _renderStateMappingSection() {
        const expanded = this._sectionsExpanded.state_map;
        const stateMap = this.config?.state_map ?? {};
        const entries = Object.entries(stateMap);
        const canonicalStates = ['mowing', 'paused', 'returning', 'error', 'docked'];
        const behaviorLabel = (b) => {
            const key = `editor.state_map.behaviors.${b}`;
            const t = localize(key, { hass: this.hass });
            return t !== key ? t : b;
        };
        return x `
      <div class="config-section">
        <div class="section-header" @click=${() => this._toggleSection('state_map')}>
          <div class="section-title">
            <ha-icon icon="mdi:state-machine"></ha-icon>
            ${localize('editor.state_map.title', { hass: this.hass })}
          </div>
          <ha-icon class="collapse-icon ${expanded ? 'expanded' : ''}" icon="mdi:chevron-down"></ha-icon>
        </div>

        <div class="section-content ${expanded ? 'expanded' : 'collapsed'}">
          <div class="section-description">${localize('editor.state_map.description', { hass: this.hass })}</div>

          ${entries.length === 0 && !this._showStateMappingForm
            ? x `<div class="no-actions-text">
                  ${localize('editor.state_map.no_mappings', { hass: this.hass })}
                </div>`
            : ''}
          ${entries.map(([key, behavior]) => x `
              <div class="action-item">
                <div class="action-info">
                  <div class="action-name">${key}</div>
                  <div class="action-meta">→ ${behaviorLabel(behavior)}</div>
                </div>
                <div class="action-buttons">
                  <ha-icon-button @click=${() => this._editStateMapping(key)}>
                    <ha-icon icon="mdi:pencil"></ha-icon>
                  </ha-icon-button>
                  <ha-icon-button @click=${() => this._removeStateMapping(key)}>
                    <ha-icon icon="mdi:close"></ha-icon>
                  </ha-icon-button>
                </div>
              </div>
            `)}

          <div class="add-action-form ${this._showStateMappingForm ? '' : 'hidden'}">
            <ha-form
              .hass=${this.hass}
              .data=${{ custom_state: this._newStateMappingCustomState, behavior: this._newStateMappingBehavior }}
              .schema=${[
            { name: 'custom_state', selector: { text: {} }, required: true },
            {
                name: 'behavior',
                selector: {
                    select: {
                        mode: 'dropdown',
                        options: canonicalStates.map(b => ({ value: b, label: behaviorLabel(b) })),
                        custom_value: false,
                    },
                },
                required: true,
            },
        ]}
              .computeLabel=${this._boundComputeStateMappingLabel}
              @value-changed=${(ev) => {
            ev.stopPropagation();
            const { custom_state, behavior } = ev.detail.value;
            if (custom_state !== undefined)
                this._newStateMappingCustomState = custom_state;
            if (behavior !== undefined)
                this._newStateMappingBehavior = behavior;
        }}
            ></ha-form>
            <div class="form-buttons">
              <ha-button @click=${this._saveStateMapping}>
                ${localize('editor.state_map.save', { hass: this.hass })}
              </ha-button>
              <ha-button @click=${this._cancelStateMapping}>
                ${localize('editor.state_map.cancel', { hass: this.hass })}
              </ha-button>
            </div>
          </div>
          ${!this._showStateMappingForm
            ? x `
                  <div class="actions-header">
                    <ha-button @click=${this._addStateMapping}>
                      ${localize('editor.state_map.add', { hass: this.hass })}
                    </ha-button>
                  </div>
                `
            : ''}
        </div>
      </div>
    `;
    }
    _renderActionsSection() {
        const currentActionCount = this.config?.custom_actions?.length || 0;
        const canAddAction = currentActionCount < this.MAX_ACTIONS;
        return x `
      <div class="config-section">
        <div class="section-header" @click=${() => this._toggleSection('actions')}>
          <div class="section-title">
            <ha-icon icon="mdi:play-box-outline"></ha-icon>
            ${localize('editor.actions.title', { hass: this.hass })}
            <span class="action-count">(${currentActionCount}/${this.MAX_ACTIONS})</span>
          </div>
          <ha-icon class="collapse-icon ${this._sectionsExpanded.actions ? 'expanded' : ''}" icon="mdi:chevron-down">
          </ha-icon>
        </div>

        <div class="section-content ${this._sectionsExpanded.actions ? 'expanded' : 'collapsed'}">
          <div class="section-description">${localize('editor.actions.description', { hass: this.hass })}</div>

          <div class="actions-header">
            <ha-button @click=${this._resetToDefaults}>
              ${localize('editor.actions.reset_to_defaults', { hass: this.hass })}
            </ha-button>
          </div>

          ${this.config.custom_actions && this.config.custom_actions.length > 0
            ? this.config.custom_actions.map((action, index) => {
                const typeBadge = this._getActionTypeBadge(action.action.action);
                const detailLine = this._getActionDetailLine(action);
                const serviceId = this._getActionServiceId(action);
                return x `
                    <div class="action-item">
                      <div class="action-icon">
                        <ha-icon icon=${action.icon || 'mdi:help'}></ha-icon>
                      </div>
                      <div class="action-info">
                        <div class="action-name">${action.name}</div>
                        <div class="action-meta">
                          <span class="action-type-badge">${typeBadge}</span>
                          ${detailLine ? x `<span class="action-detail">${detailLine}</span>` : ''}
                        </div>
                        ${serviceId ? x `<div class="action-service-id">(${serviceId})</div>` : ''}
                      </div>
                      <div class="action-buttons">
                        <ha-icon-button
                          .label=${localize('editor.actions.edit', { hass: this.hass })}
                          @click=${() => this._editAction(index)}
                          .disabled=${this._showActionForm && this._editingActionIndex !== index}
                        >
                          <ha-icon icon="mdi:pencil"></ha-icon>
                        </ha-icon-button>
                        <ha-icon-button
                          .label=${localize('editor.actions.remove', { hass: this.hass })}
                          @click=${() => this._removeAction(index)}
                        >
                          <ha-icon icon="mdi:close"></ha-icon>
                        </ha-icon-button>
                      </div>
                    </div>
                  `;
            })
            : x `<p class="no-actions-text">
                  ${localize('editor.actions.no_actions_configured', { hass: this.hass })}
                </p>`}
          <div class="add-action-form ${this._showActionForm ? '' : 'hidden'}">
            <div class="form-header">
              ${this._editingActionIndex !== null
            ? localize('editor.actions.edit', { hass: this.hass })
            : localize('editor.actions.add', { hass: this.hass })}
            </div>

            <div class="form-section">
              <ha-form
                .hass=${this.hass}
                .data=${this._actionFormData}
                .schema=${this._actionFormSchema}
                .computeLabel=${this._boundComputeActionsLabel}
                @value-changed=${this._actionFormValueChanged}
              ></ha-form>
            </div>

            ${this._targetMode === 'default' && ['call-service', 'toggle', 'more-info'].includes(this._newActionType)
            ? x `
                    <div class="default-target-info form-section">
                      <ha-icon icon="mdi:information-outline"></ha-icon>
                      <span>
                        ${localize('editor.actions.using_default_entity', { hass: this.hass })}:
                        <strong
                          >${this.config.entity
                ? this._getEntityDisplayName(this.config.entity).display
                : localize('editor.actions.no_entity_selected', { hass: this.hass })}</strong
                        >
                      </span>
                    </div>
                  `
            : ''}
            ${this._targetMode === 'none' && this._newActionType === 'call-service'
            ? x `
                    <div class="default-target-info form-section">
                      <ha-icon icon="mdi:information-outline"></ha-icon>
                      <span> ${localize('editor.actions.target_mode_none_helper', { hass: this.hass })} </span>
                    </div>
                  `
            : ''}

            <div class="form-section">
              <div class="form-section-title">${localize('editor.actions.icon', { hass: this.hass })}</div>
              ${this._renderIconSelector()}
            </div>

            <div class="form-buttons">
              ${this._editingActionIndex !== null
            ? x `
                      <ha-button @click=${this._saveEditingAction} .disabled=${!this._isActionFormValid()}>
                        ${localize('editor.actions.save', { hass: this.hass })}
                      </ha-button>
                    `
            : x `
                      <ha-button @click=${this._addAction} .disabled=${!this._isActionFormValid() || !canAddAction}>
                        ${localize('editor.actions.add_button', { hass: this.hass })}
                      </ha-button>
                    `}
              <ha-button @click=${this._hideActionForm}>
                ${localize('editor.actions.cancel', { hass: this.hass })}
              </ha-button>
            </div>
          </div>
          ${!this._showActionForm
            ? x `
                  ${canAddAction
                ? x `
                          <div class="actions-header">
                            <ha-button @click=${this._showAddActionForm}>
                              ${localize('editor.actions.add', { hass: this.hass })}
                            </ha-button>
                          </div>
                        `
                : x `
                          <div class="max-actions-reached">
                            <ha-icon icon="mdi:information-outline"></ha-icon>
                            <span
                              >${localize('editor.actions.max_reached', {
                    hass: this.hass,
                    search: '{MAX_ACTIONS}',
                    replace: String(this.MAX_ACTIONS),
                })}</span
                            >
                          </div>
                        `}
                `
            : ''}
        </div>
      </div>
    `;
    }
    get _mainSchema() {
        return [
            { name: 'entity', selector: { entity: { domain: 'lawn_mower' } } },
            { name: 'camera_entity', selector: { entity: { domain: 'camera' } }, required: false },
            {
                name: 'camera_fit_mode',
                selector: {
                    select: {
                        mode: 'dropdown',
                        options: [
                            { value: 'cover', label: localize('editor.camera_fit_mode_label.cover', { hass: this.hass }) },
                            { value: 'contain', label: localize('editor.camera_fit_mode_label.contain', { hass: this.hass }) },
                        ],
                        custom_value: false,
                    },
                },
                disabled: !this.config.camera_entity,
            },
            {
                name: 'camera_view',
                selector: {
                    select: {
                        mode: 'dropdown',
                        options: [
                            { value: 'auto', label: localize('editor.camera_view_label.auto', { hass: this.hass }) },
                            { value: 'live', label: localize('editor.camera_view_label.live', { hass: this.hass }) },
                        ],
                        custom_value: false,
                    },
                },
                disabled: !this.config.camera_entity,
            },
            { name: 'map_entity', selector: { entity: { domain: 'device_tracker' } }, required: false },
            { name: 'map_image_entity', selector: { entity: { domain: ['image', 'camera'] } }, required: false },
        ];
    }
    get _viewOptionsSchema() {
        const defaultViewOptions = [{ value: 'mower', label: localize('view.mower', { hass: this.hass }) }];
        if (this.config.camera_entity) {
            defaultViewOptions.push({ value: 'camera', label: localize('view.camera', { hass: this.hass }) });
        }
        if (this.config.map_entity || this.config.map_image_entity || this.config.map_source === 'mammotion') {
            defaultViewOptions.push({ value: 'map', label: localize('view.map', { hass: this.hass }) });
        }
        return [
            {
                name: 'default_view',
                selector: {
                    select: {
                        mode: 'dropdown',
                        options: defaultViewOptions,
                    },
                },
            },
        ];
    }
    get _mapOptionsSchema() {
        const hasMapEntity = !!this.config.map_entity;
        const hasImageEntity = !!this.config.map_image_entity;
        const hasMammotion = isMammotionEntity(this.hass, this.config.entity);
        const hasAnyMapSource = hasMapEntity || hasImageEntity || hasMammotion;
        const hasBothSources = hasMapEntity && hasImageEntity;
        const mapIsEnabled = hasAnyMapSource && this.config.enable_map !== false;
        const hasApiKey = !!this.config.google_maps_api_key;
        const useGoogleMaps = !!this.config.use_google_maps;
        const effectiveSource = hasMammotion && this.config.map_source === 'mammotion'
            ? 'mammotion'
            : hasBothSources
                ? this.config.map_source || 'gps'
                : hasMapEntity
                    ? 'gps'
                    : 'image';
        const gpsActive = mapIsEnabled && effectiveSource === 'gps';
        const imageActive = mapIsEnabled && effectiveSource === 'image';
        const vectorActive = mapIsEnabled && effectiveSource === 'mammotion';
        const mapSourceOptions = [];
        if (hasMapEntity) {
            mapSourceOptions.push({
                value: 'gps',
                label: localize('editor.options.map_source_label.gps', { hass: this.hass }),
            });
        }
        if (hasImageEntity) {
            mapSourceOptions.push({
                value: 'image',
                label: localize('editor.options.map_source_label.image', { hass: this.hass }),
            });
        }
        if (hasMammotion) {
            mapSourceOptions.push({
                value: 'mammotion',
                label: localize('editor.options.map_source_label.mammotion', { hass: this.hass }),
            });
        }
        const schema = [
            {
                name: 'enable_map',
                selector: { boolean: {} },
                disabled: !hasAnyMapSource,
            },
            {
                name: 'map_source',
                selector: {
                    select: {
                        mode: 'dropdown',
                        options: mapSourceOptions,
                        custom_value: false,
                    },
                },
                disabled: !mapIsEnabled,
            },
            {
                name: 'google_maps_api_key',
                selector: { text: {} },
                disabled: !gpsActive,
            },
            {
                name: 'use_google_maps',
                selector: { boolean: {} },
                disabled: !gpsActive || !hasApiKey,
            },
            {
                name: 'map_type',
                selector: {
                    select: {
                        mode: 'dropdown',
                        options: [
                            { value: 'roadmap', label: localize('editor.options.map_type_label.roadmap', { hass: this.hass }) },
                            { value: 'satellite', label: localize('editor.options.map_type_label.satellite', { hass: this.hass }) },
                            { value: 'hybrid', label: localize('editor.options.map_type_label.hybrid', { hass: this.hass }) },
                        ],
                        custom_value: false,
                    },
                },
                disabled: !gpsActive || !hasApiKey || !useGoogleMaps,
            },
            {
                name: 'default_map_zoom',
                selector: {
                    number: {
                        min: MIN_MAP_ZOOM,
                        max: MAX_MAP_ZOOM,
                        mode: 'slider',
                        step: 1,
                    },
                },
                disabled: !gpsActive,
            },
            {
                name: 'map_image_bg_auto',
                selector: { boolean: {} },
                disabled: !imageActive,
            },
            {
                name: 'map_image_bg_color',
                selector: { color_rgb: {} },
                disabled: !imageActive || this.config.map_image_bg_auto !== false,
            },
        ];
        if (hasMammotion) {
            schema.push({
                name: 'map_show_labels',
                selector: { boolean: {} },
                disabled: !vectorActive,
            }, {
                name: 'map_show_path',
                selector: { boolean: {} },
                disabled: !vectorActive,
            }, {
                name: 'map_path_width',
                selector: { number: { min: 0.1, max: 1, step: 0.05, mode: 'box', unit_of_measurement: 'm' } },
                disabled: !vectorActive || this.config.map_show_path === false,
            }, {
                name: 'map_show_rtk',
                selector: { boolean: {} },
                disabled: !vectorActive,
            }, {
                name: 'map_keep_view',
                selector: { boolean: {} },
                disabled: !vectorActive,
            }, {
                name: 'map_rotation',
                selector: { number: { min: -180, max: 180, step: 5, mode: 'slider', unit_of_measurement: '°' } },
                disabled: !vectorActive,
            }, {
                name: 'zone_switches',
                selector: { entity: { domain: 'switch', multiple: true } },
                disabled: !vectorActive,
            }, {
                name: 'work_zone_entity',
                selector: { entity: { domain: 'sensor' } },
                disabled: !vectorActive,
            }, {
                name: 'error_entity',
                selector: { entity: { domain: 'sensor' } },
                disabled: !vectorActive,
            });
        }
        return schema;
    }
    get _appearanceOptionsSchema() {
        return [
            {
                name: 'mower_model',
                selector: {
                    select: {
                        mode: 'dropdown',
                        options: getAvailableMowerModels(this.hass),
                    },
                },
            },
        ];
    }
    _parseColor(color) {
        if (Array.isArray(color)) {
            return color;
        }
        if (typeof color === 'string') {
            const rgbMatch = color.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i);
            if (rgbMatch) {
                return [parseInt(rgbMatch[1], 10), parseInt(rgbMatch[2], 10), parseInt(rgbMatch[3], 10)];
            }
        }
        return undefined;
    }
    _getPrimaryColorRgb() {
        if (this._primaryColorRgbCache)
            return this._primaryColorRgbCache;
        const fallback = [3, 169, 244];
        try {
            const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
            if (primaryColor) {
                const parsed = this._parseColor(primaryColor);
                if (parsed) {
                    this._primaryColorRgbCache = parsed;
                    return parsed;
                }
            }
        }
        catch { }
        this._primaryColorRgbCache = fallback;
        return fallback;
    }
    _mapBackgroundSeed() {
        return this._parseColor(this._detectedMapBg ?? undefined) || [26, 26, 26];
    }
    get _mainData() {
        return {
            entity: this.config.entity || '',
            camera_entity: this.config.camera_entity || '',
            camera_fit_mode: this.config.camera_fit_mode || 'cover',
            camera_view: this.config.camera_view || 'auto',
            map_entity: this.config.map_entity || '',
            map_image_entity: this.config.map_image_entity || '',
        };
    }
    get _infoData() {
        return {
            progress_entity: this.config.progress_entity || '',
            battery_entity: this.config.battery_entity || '',
            charging_entity: this.config.charging_entity || '',
            task_area_entity: this.config.task_area_entity || '',
            remaining_time_entity: this.config.remaining_time_entity || '',
        };
    }
    get _optionsData() {
        return {
            default_view: this.config.default_view || 'mower',
            enable_map: this.config.enable_map !== false,
            map_source: this.config.map_source ||
                (this.config.map_image_entity && !this.config.map_entity
                    ? 'image'
                    : this.config.map_entity
                        ? 'gps'
                        : isMammotionEntity(this.hass, this.config.entity)
                            ? ''
                            : 'gps'),
            map_show_labels: this.config.map_show_labels !== false,
            map_show_path: this.config.map_show_path !== false,
            map_path_width: this.config.map_path_width ?? 0.2,
            map_rotation: this.config.map_rotation ?? 0,
            map_show_rtk: this.config.map_show_rtk !== false,
            zone_switches: this.config.zone_switches ?? [],
            work_zone_entity: this.config.work_zone_entity || '',
            error_entity: this.config.error_entity || '',
            map_keep_view: this.config.map_keep_view !== false,
            google_maps_api_key: this.config.google_maps_api_key || '',
            map_type: this.config.map_type || 'hybrid',
            use_google_maps: this.config.use_google_maps === true && !!this.config.google_maps_api_key,
            default_map_zoom: this.config.default_map_zoom ?? DEFAULT_MAP_ZOOM,
            map_image_bg_auto: this.config.map_image_bg_auto !== false,
            map_image_bg_color: this._parseColor(this.config.map_image_bg_color) || this._mapBackgroundSeed(),
            mower_model: this.config.mower_model || 'default',
            sky_color_top: this._parseColor(this.config.sky_color_top) || [41, 128, 185],
            sky_color_bottom: this._parseColor(this.config.sky_color_bottom) || [109, 213, 250],
            grass_color_top: this._parseColor(this.config.grass_color_top) || [65, 150, 8],
            grass_color_bottom: this._parseColor(this.config.grass_color_bottom) || [133, 187, 88],
        };
    }
    get _badgeColorData() {
        return {
            badge_text_color: this._parseColor(this.config.badge_text_color) || [0, 0, 0],
            badge_icon_color: this._parseColor(this.config.badge_icon_color) || [0, 0, 0],
            toggle_active_color: this._parseColor(this.config.toggle_active_color) || this._getPrimaryColorRgb(),
        };
    }
    render() {
        if (!this.hass || !this.config || !this._helpersLoaded) {
            return x `
        <div class="card-config loading">
          <div class="loading-text">${localize('editor.loading', { hass: this.hass })}</div>
        </div>
      `;
        }
        return x `
      <div class="card-config">
        <div class="card-header">
          <div class="name">${CARD_NAME}</div>
          <div class="version">${localize('editor.version', { hass: this.hass })}: ${CARD_VERSION}</div>
        </div>
        <div class="config-container">
          <div class="config-section">
            <div class="section-header" @click=${() => this._toggleSection('main')}>
              <div class="section-title">
                <ha-icon icon="mdi:robot-mower"></ha-icon>
                ${localize('editor.section.main', { hass: this.hass })}
              </div>
              <ha-icon class="collapse-icon ${this._sectionsExpanded.main ? 'expanded' : ''}" icon="mdi:chevron-down">
              </ha-icon>
            </div>

            <div class="section-content ${this._sectionsExpanded.main ? 'expanded' : 'collapsed'}">
              <div class="section-description">${localize('editor.section.main_description', { hass: this.hass })}</div>
              <ha-form
                .hass=${this.hass}
                .data=${this._mainData}
                .schema=${this._mainSchema}
                .computeLabel=${this._boundComputeLabel}
                @value-changed=${this._valueChanged}
              ></ha-form>
            </div>
          </div>

          <div class="config-section">
            <div class="section-header" @click=${() => this._toggleSection('power')}>
              <div class="section-title">
                <ha-icon icon="mdi:battery"></ha-icon>
                ${localize('editor.section.power', { hass: this.hass })}
              </div>
              <ha-icon class="collapse-icon ${this._sectionsExpanded.power ? 'expanded' : ''}" icon="mdi:chevron-down">
              </ha-icon>
            </div>

            <div class="section-content ${this._sectionsExpanded.power ? 'expanded' : 'collapsed'}">
              <div class="section-description">
                ${localize('editor.section.power_description', { hass: this.hass })}
              </div>
              <ha-form
                .hass=${this.hass}
                .data=${this._infoData}
                .schema=${this._infoSchema}
                .computeLabel=${this._boundComputePowerLabel}
                @value-changed=${this._valueChanged}
              ></ha-form>
            </div>
          </div>

          <div class="config-section">
            <div class="section-header" @click=${() => this._toggleSection('ui')}>
              <div class="section-title">
                <ha-icon icon="mdi:view-dashboard"></ha-icon>
                ${localize('editor.section.options', { hass: this.hass })}
              </div>
              <ha-icon class="collapse-icon ${this._sectionsExpanded.ui ? 'expanded' : ''}" icon="mdi:chevron-down">
              </ha-icon>
            </div>

            <div class="section-content ${this._sectionsExpanded.ui ? 'expanded' : 'collapsed'}">
              <div class="section-description">
                ${localize('editor.section.options_description', { hass: this.hass })}
              </div>
              <ha-form
                .hass=${this.hass}
                .data=${this._optionsData}
                .schema=${this._viewOptionsSchema}
                .computeLabel=${this._boundComputeOptionsLabel}
                @value-changed=${this._valueChanged}
              ></ha-form>

              <div class="form-group">
                <div class="form-group-title">${localize('editor.options.map_options_title', { hass: this.hass })}</div>
                <ha-form
                  .hass=${this.hass}
                  .data=${this._optionsData}
                  .schema=${this._mapOptionsSchema}
                  .computeLabel=${this._boundComputeOptionsLabel}
                  @value-changed=${this._valueChanged}
                ></ha-form>
              </div>

              <div class="form-group">
                <div class="form-group-title">
                  ${localize('editor.options.model_options_title', { hass: this.hass })}
                </div>
                <ha-form
                  .hass=${this.hass}
                  .data=${this._optionsData}
                  .schema=${this._appearanceOptionsSchema}
                  .computeLabel=${this._boundComputeOptionsLabel}
                  @value-changed=${this._valueChanged}
                ></ha-form>
              </div>

              <div class="form-group">
                <div class="form-group-title">
                  ${localize('editor.options.color_options_title', { hass: this.hass })}
                </div>
                <ha-form
                  .hass=${this.hass}
                  .data=${this._badgeColorData}
                  .schema=${this._badgeColorOptionsSchema}
                  .computeLabel=${this._boundComputeOptionsLabel}
                  @value-changed=${this._valueChanged}
                ></ha-form>
                <div class="separator"></div>
                <div class="color-group">
                  <ha-form
                    .hass=${this.hass}
                    .data=${this._optionsData}
                    .schema=${this._colorOptionsSchema}
                    .computeLabel=${this._boundComputeOptionsLabel}
                    @value-changed=${this._valueChanged}
                  ></ha-form>
                </div>
              </div>
            </div>
          </div>

          ${this._renderActionsSection()} ${this._renderStateMappingSection()}
        </div>
      </div>
    `;
    }
};
CompactLawnMowerCardEditor.styles = editorStyles;
__decorate([
    n({ attribute: false })
], CompactLawnMowerCardEditor.prototype, "hass", void 0);
__decorate([
    n()
], CompactLawnMowerCardEditor.prototype, "config", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_helpersLoaded", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_sectionsExpanded", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_showStateMappingForm", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_editingStateMappingKey", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newStateMappingCustomState", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newStateMappingBehavior", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_showActionForm", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newActionName", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newActionIcon", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_editingActionIndex", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newActionType", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newActionService", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newActionTarget", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newActionServiceData", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_targetMode", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newActionNavigationPath", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_newActionUrlPath", void 0);
__decorate([
    r()
], CompactLawnMowerCardEditor.prototype, "_detectedMapBg", void 0);
CompactLawnMowerCardEditor = __decorate([
    t('compact-lawn-mower-card-editor')
], CompactLawnMowerCardEditor);

const CAMERA_DIALOG_TAG = 'compact-lawn-mower-camera-dialog';
// HA preloads its more-info dialog, which brings ha-adaptive-dialog, right after the first render
const ADAPTIVE_DIALOG_TIMEOUT = 5000;
// Time for HA to load its camera more-info chunk, which defines ha-camera-player
const CAMERA_PLAYER_TIMEOUT = 3000;
// ha-camera-player (HA 2026.12+) only comes with the camera more-info, older versions fall back to ha-camera-stream
const loadCameraPlayer = async () => {
    if (customElements.get('more-info-camera'))
        return;
    try {
        const helpers = (await window.loadCardHelpers?.());
        helpers?.importMoreInfoControl?.('camera');
        await Promise.race([
            customElements.whenDefined('more-info-camera'),
            new Promise(resolve => setTimeout(resolve, CAMERA_PLAYER_TIMEOUT)),
        ]);
    }
    catch { }
};
const showCameraDialog = async (element, params) => {
    const [defined] = await Promise.all([
        Promise.race([
            customElements.whenDefined('ha-adaptive-dialog').then(() => true),
            new Promise(resolve => setTimeout(() => resolve(false), ADAPTIVE_DIALOG_TIMEOUT)),
        ]),
        loadCameraPlayer(),
    ]);
    if (!defined) {
        console.warn('Compact Lawn Mower Card: ha-adaptive-dialog is not available, cannot open the camera.');
        return false;
    }
    fireEvent(element, 'show-dialog', {
        dialogTag: CAMERA_DIALOG_TAG,
        dialogImport: () => Promise.resolve(),
        dialogParams: params,
    });
    return true;
};
let CameraDialog = class CameraDialog extends i {
    constructor() {
        super(...arguments);
        this._open = false;
        this._isLoading = true;
        this._hasStreamStatus = false;
    }
    showDialog(params) {
        this._params = params;
        this._open = true;
        this._isLoading = true;
        this._hasStreamStatus = false;
        this._clearLoadingTimeout();
        // Fallback for HA versions whose ha-camera-stream does not report its status yet
        this._loadingTimeout = window.setTimeout(() => {
            if (!this._hasStreamStatus) {
                this._isLoading = false;
            }
        }, CAMERA_LOADING_DELAY);
    }
    closeDialog() {
        this._open = false;
        return true;
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this._clearLoadingTimeout();
    }
    _clearLoadingTimeout() {
        if (this._loadingTimeout) {
            clearTimeout(this._loadingTimeout);
            this._loadingTimeout = undefined;
        }
    }
    _dialogClosed() {
        this._clearLoadingTimeout();
        const onClose = this._params?.onClose;
        this._params = undefined;
        fireEvent(this, 'dialog-closed', { dialog: this.localName });
        onClose?.();
    }
    _streamStatusChanged(e) {
        this._hasStreamStatus = true;
        this._isLoading = e.detail.connecting;
    }
    _renderError(icon, key) {
        return x `
      <div class="stream-container camera-error">
        <ha-icon icon=${icon}></ha-icon>
        <span>${localize(key, { hass: this.hass })}</span>
      </div>
    `;
    }
    _renderContent() {
        const stateObj = this.hass?.states[this._params.entityId];
        if (!stateObj) {
            return E;
        }
        if (stateObj.state === 'unavailable') {
            return this._renderError('mdi:camera-off', 'camera.not_available');
        }
        if (!this._params.isReachable()) {
            return this._renderError('mdi:lan-disconnect', 'camera.not_reachable');
        }
        if (customElements.get('ha-camera-player')) {
            return x `<ha-camera-player .stateObj=${stateObj} allow-exoplayer keep-awake></ha-camera-player>`;
        }
        return x `
      <div class="stream-container">
        ${this._isLoading
            ? x `
                <div class="loading-indicator">
                  <div class="loader"></div>
                </div>
              `
            : E}
        <ha-camera-stream
          .hass=${this.hass}
          .stateObj=${stateObj}
          controls
          muted
          class=${this._isLoading ? 'is-loading' : ''}
          @camera-stream-status-changed=${this._streamStatusChanged}
        ></ha-camera-stream>
      </div>
    `;
    }
    render() {
        if (!this._params || !this.hass) {
            return E;
        }
        return x `
      <ha-adaptive-dialog
        .open=${this._open}
        width="large"
        header-title=${localize('camera.camera_title', { hass: this.hass })}
        @closed=${this._dialogClosed}
      >
        ${this._renderContent()}
      </ha-adaptive-dialog>
    `;
    }
};
CameraDialog.styles = cameraDialogStyles;
__decorate([
    n({ attribute: false })
], CameraDialog.prototype, "hass", void 0);
__decorate([
    r()
], CameraDialog.prototype, "_params", void 0);
__decorate([
    r()
], CameraDialog.prototype, "_open", void 0);
__decorate([
    r()
], CameraDialog.prototype, "_isLoading", void 0);
CameraDialog = __decorate([
    t(CAMERA_DIALOG_TAG)
], CameraDialog);

const clampScale = (scale) => Math.max(IMG_ZOOM_MIN, Math.min(IMG_ZOOM_MAX, scale));
const distance = (p1, p2) => Math.hypot(p1.clientX - p2.clientX, p1.clientY - p2.clientY);
class PanZoomController {
    constructor(host, _options) {
        this._options = _options;
        this.scale = 1;
        this.x = 0;
        this.y = 0;
        this.isDragging = false;
        this.isPinching = false;
        this._pointers = new Map();
        this._dragStart = { x: 0, y: 0, translateX: 0, translateY: 0 };
        this._pinchStart = { distance: 0, scale: 1, midX: 0, midY: 0, translateX: 0, translateY: 0 };
        this.onWheel = (e) => {
            if (!e.ctrlKey)
                return;
            e.preventDefault();
            e.stopPropagation();
            this._container = e.currentTarget;
            const rect = this._container.getBoundingClientRect();
            this._zoomAt(1 + (e.deltaY < 0 ? 1 : -1) * IMG_ZOOM_STEP_WHEEL, e.clientX - rect.left, e.clientY - rect.top);
            this.apply();
            this.save();
        };
        this.onPointerDown = (e) => {
            const container = e.currentTarget;
            this._container = container;
            container.setPointerCapture(e.pointerId);
            this._pointers.set(e.pointerId, e);
            if (this._pointers.size === 1) {
                this.isDragging = true;
                this.isPinching = false;
                this._dragStart = { x: e.clientX, y: e.clientY, translateX: this.x, translateY: this.y };
            }
            else if (this._pointers.size === 2) {
                this.isDragging = false;
                this.isPinching = true;
                const [p1, p2] = [...this._pointers.values()];
                const rect = container.getBoundingClientRect();
                this._pinchStart = {
                    distance: distance(p1, p2),
                    scale: this.scale,
                    midX: (p1.clientX + p2.clientX) / 2 - rect.left,
                    midY: (p1.clientY + p2.clientY) / 2 - rect.top,
                    translateX: this.x,
                    translateY: this.y,
                };
            }
        };
        this.onPointerMove = (e) => {
            if (!this._pointers.has(e.pointerId))
                return;
            this._pointers.set(e.pointerId, e);
            if (this.isPinching && this._pointers.size === 2) {
                const [p1, p2] = [...this._pointers.values()];
                const start = this._pinchStart;
                const scale = clampScale(start.scale * (distance(p1, p2) / start.distance));
                const delta = scale / start.scale;
                this.x = start.midX - delta * (start.midX - start.translateX);
                this.y = start.midY - delta * (start.midY - start.translateY);
                this.scale = scale;
                this._constrainPan();
                this.apply();
                return;
            }
            if (this.isDragging) {
                this.x = this._dragStart.translateX + e.clientX - this._dragStart.x;
                this.y = this._dragStart.translateY + e.clientY - this._dragStart.y;
                this._constrainPan();
                this.apply();
            }
        };
        this.onPointerUp = (e) => {
            this._pointers.delete(e.pointerId);
            if (this._pointers.size === 0) {
                this.isDragging = false;
                this.isPinching = false;
                this.save();
            }
            else if (this._pointers.size === 1) {
                this.isPinching = false;
            }
        };
        host.addController(this);
    }
    hostDisconnected() {
        this._pointers.clear();
        this.isDragging = false;
        this.isPinching = false;
    }
    get transformStyle() {
        return `transform: translate(${this.x}px, ${this.y}px) scale(${this.scale}); transform-origin: 0 0; --clm-zoom: ${this.scale};`;
    }
    // Applied to the DOM directly, so dragging and pinching do not re-render the whole card
    apply() {
        const layer = this._options.layer();
        if (!layer)
            return;
        layer.style.transform = `translate(${this.x}px, ${this.y}px) scale(${this.scale})`;
        layer.style.setProperty('--clm-zoom', String(this.scale));
    }
    set(scale, x, y) {
        this.scale = clampScale(scale);
        this.x = x;
        this.y = y;
    }
    reset() {
        this.set(1, 0, 0);
        this.apply();
        this.save();
    }
    save() {
        const key = this._options.storageKey();
        if (!key)
            return;
        try {
            localStorage.setItem(key, JSON.stringify({ scale: this.scale, x: this.x, y: this.y }));
        }
        catch { }
    }
    restore() {
        this.set(1, 0, 0);
        const key = this._options.storageKey();
        if (!key)
            return;
        try {
            const stored = localStorage.getItem(key);
            if (stored) {
                const { scale, x, y } = JSON.parse(stored);
                if (typeof scale === 'number')
                    this.scale = clampScale(scale);
                if (typeof x === 'number')
                    this.x = x;
                if (typeof y === 'number')
                    this.y = y;
            }
        }
        catch { }
    }
    zoomStep(direction) {
        const container = this._options.container();
        if (!container)
            return;
        this._container = container;
        this._zoomAt(direction === 'in' ? 1 + IMG_ZOOM_STEP_BUTTON : 1 - IMG_ZOOM_STEP_BUTTON, container.clientWidth / 2, container.clientHeight / 2);
        this.apply();
        this.save();
    }
    get activePointers() {
        return this._pointers.size;
    }
    _zoomAt(factor, originX, originY) {
        const scale = clampScale(this.scale * factor);
        const actual = scale / this.scale;
        this.x = originX - actual * (originX - this.x);
        this.y = originY - actual * (originY - this.y);
        this.scale = scale;
        this._constrainPan();
    }
    _constrainPan() {
        const container = this._container ?? this._options.container();
        if (!container)
            return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        this.x = Math.max(-(w * this.scale - w * 0.2), Math.min(w * 0.8, this.x));
        this.y = Math.max(-(h * this.scale - h * 0.2), Math.min(h * 0.8, this.y));
    }
}
const stopPropagation = (e) => e.stopPropagation();
const renderZoomControls = (view, onReset, extra = E) => {
    const zoom = (direction) => (e) => {
        e.stopPropagation();
        view.zoomStep(direction);
    };
    return x `<div class="map-controls-wrapper">
    <div class="map-controls">
      <button
        class="map-control-button"
        @pointerdown=${stopPropagation}
        @dblclick=${stopPropagation}
        @click=${zoom('in')}
      >
        <ha-icon icon="mdi:plus"></ha-icon>
      </button>
      <button
        class="map-control-button"
        @pointerdown=${stopPropagation}
        @dblclick=${stopPropagation}
        @click=${zoom('out')}
      >
        <ha-icon icon="mdi:minus"></ha-icon>
      </button>
      <button class="map-control-button" @pointerdown=${stopPropagation} @dblclick=${stopPropagation} @click=${onReset}>
        <ha-icon icon="mdi:fit-to-screen-outline"></ha-icon>
      </button>
      ${extra}
    </div>
  </div>`;
};

// GPS jitter while standing
const MIN_STEP = 0.05;
// Further apart in time the mower could have driven anywhere in between
const MAX_GAP_SECONDS = 20;
// Nothing drives faster than this between two reports
const MAX_SEGMENT_METERS = 10;
const MAX_JOB_AGE = 12 * 60 * 60 * 1000;
// Overlap when fetching new history entries, so none is missed at the boundary
const FETCH_OVERLAP = 5000;
// Same report seen twice (live and from the history) when the times are this close
const SAME_REPORT_MS = 500;
// Metres, x east and y north
const offsetMeters = (a, b) => [
    (b.lon - a.lon) * METERS_PER_DEG_LON * Math.cos((b.lat * Math.PI) / 180),
    (b.lat - a.lat) * METERS_PER_DEG_LAT,
];
const distanceMeters = (a, b) => Math.hypot(...offsetMeters(a, b));
const stateTime = (st) => {
    const seconds = st.lu ?? st.lc;
    return seconds ? seconds * 1000 : undefined;
};
const historyDuring = async (hass, entityId, start, withAttributes) => {
    const result = await hass.callWS({
        type: 'history/history_during_period',
        start_time: new Date(start).toISOString(),
        entity_ids: [entityId],
        minimal_response: !withAttributes,
        no_attributes: !withAttributes,
        significant_changes_only: false,
    });
    return result?.[entityId] ?? [];
};
// `unavailable` and `unknown` are skipped, a restart of the integration does not end a job
const findJobStart = async (hass, mowerEntity, isOnJob) => {
    const earliest = Date.now() - MAX_JOB_AGE;
    const states = await historyDuring(hass, mowerEntity, earliest, false);
    for (let i = states.length - 1; i >= 0; i--) {
        const state = states[i].s;
        if (!isOnJob(state) && state !== 'unavailable' && state !== 'unknown') {
            const next = states[i + 1];
            return (next && stateTime(next)) || Date.now();
        }
    }
    return earliest;
};
class MowTrail {
    constructor(jobStart) {
        this.jobStart = jobStart;
        this.points = [];
        // The integration's own recent line, it often has positions the history does not have yet
        this.head = [];
        this._fetchedUntil = 0;
    }
    async extend(hass, trackerEntity) {
        const from = this._fetchedUntil ? this._fetchedUntil - FETCH_OVERLAP : this.jobStart;
        const states = await historyDuring(hass, trackerEntity, from, true);
        let changed = false;
        for (const st of states) {
            const t = stateTime(st);
            const lat = Number(st.a?.latitude);
            const lon = Number(st.a?.longitude);
            if (!t || !Number.isFinite(lat) || !Number.isFinite(lon) || (lat === 0 && lon === 0))
                continue;
            if (this._push({ lon, lat, t }))
                changed = true;
            // Server time, so the next fetch does not depend on the browser clock
            if (t > this._fetchedUntil)
                this._fetchedUntil = t;
        }
        if (!this._fetchedUntil)
            this._fetchedUntil = this.jobStart;
        return changed;
    }
    // The trail follows the mower between two history fetches
    pushLive(lon, lat, lastUpdated) {
        const t = Date.parse(lastUpdated);
        if (!Number.isFinite(t) || (lat === 0 && lon === 0))
            return false;
        return this._push({ lon, lat, t });
    }
    setHead(line) {
        const same = line.length === this.head.length && line.every((p, i) => p[0] === this.head[i][0] && p[1] === this.head[i][1]);
        if (same)
            return false;
        this.head = line;
        return true;
    }
    // A position without a close neighbour becomes a single-point line, drawn as a dot
    lines() {
        const out = [];
        let current = [];
        let prev;
        for (const p of this.points) {
            const joined = prev && p.t - prev.t <= MAX_GAP_SECONDS * 1000 && distanceMeters(prev, p) <= MAX_SEGMENT_METERS;
            if (!joined && current.length) {
                out.push(current);
                current = [];
            }
            current.push([p.lon, p.lat]);
            prev = p;
        }
        if (current.length)
            out.push(current);
        return out;
    }
    _push(p) {
        // Points arrive almost sorted (live pushes, history fetches with a small overlap), so search from the end
        let index = this.points.length;
        while (index > 0 && this.points[index - 1].t > p.t)
            index--;
        const before = this.points[index - 1];
        const after = this.points[index];
        if ((before && Math.abs(before.t - p.t) < SAME_REPORT_MS) || (after && Math.abs(after.t - p.t) < SAME_REPORT_MS)) {
            return false;
        }
        if (before && distanceMeters(before, p) < MIN_STEP)
            return false;
        this.points.splice(index, 0, p);
        return true;
    }
}
// Kept while the card is alive, so switching views does not start over
const trails = new Map();
const getTrail = (entityId) => trails.get(entityId);
const setTrail = (entityId, trail) => {
    if (trail)
        trails.set(entityId, trail);
    else
        trails.delete(entityId);
};

// 0/0 is the integration's "no fix"
const trackerPosition = (tracker) => {
    const lat = Number(tracker?.attributes?.latitude);
    const lon = Number(tracker?.attributes?.longitude);
    return Number.isFinite(lat) && Number.isFinite(lon) && (lat !== 0 || lon !== 0) ? { lat, lon } : null;
};
const parsePercentage = (value) => {
    const n = parseFloat(String(value ?? '').replace(',', '.'));
    return Number.isFinite(n) ? Math.round(Math.max(0, Math.min(100, n))) : null;
};
// Shared by all cards showing the same mower, so they renew the stream only once
const reportStreamStartedAt = new Map();
let VectorMapView = class VectorMapView extends i {
    constructor() {
        super(...arguments);
        this.charging = false;
        this._layers = { base: null, trail: null };
        this._status = 'loading';
        this._size = { width: 0, height: 0 };
        this._follow = false;
        this._view = new PanZoomController(this, {
            layer: () => this.querySelector('.map-image-transform-layer'),
            container: () => this.querySelector('.map-container'),
            storageKey: () => this.config?.entity && this.config.map_keep_view !== false ? `clm_vec_${this.config.entity}` : undefined,
        });
        this._followUpTimers = [];
        this._baseBusy = false;
        this._trailBusy = false;
        this._trailRefreshedAt = 0;
        this._mowerHeading = null;
        this._lastMovedAt = Date.now();
        this._lastReportAt = 0;
        this._onPointerDown = (e) => {
            this._follow = false;
            this._tapStart = this._view.activePointers === 0 ? { x: e.clientX, y: e.clientY, t: Date.now() } : undefined;
            this._view.onPointerDown(e);
        };
        this._onPointerUp = (e) => {
            const tap = this._tapStart;
            this._tapStart = undefined;
            if (tap &&
                e.type === 'pointerup' &&
                Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 6 &&
                Date.now() - tap.t < 500) {
                this._onZoneTap(e);
            }
            this._view.onPointerUp(e);
        };
        this._onReset = (e) => {
            e.stopPropagation();
            this._follow = false;
            this._view.reset();
        };
        this._toggleFollow = (e) => {
            e.stopPropagation();
            this._follow = !this._follow;
            if (this._follow && this._view.scale < 2) {
                this._view.scale = 2.5;
            }
        };
        // Errors from the integration show up as HA's own toast, so the dialog closes at once
        this._startZone = (e) => {
            e.stopPropagation();
            const dialog = this._zoneDialog;
            this._zoneDialog = undefined;
            if (!dialog)
                return;
            const area = this._zoneSwitch(dialog);
            if (!area) {
                fireEvent(this, 'hass-notification', { message: localize('map.zone_not_found', { hass: this.hass }) });
                return;
            }
            this.hass
                .callService(MAMMOTION_DOMAIN, 'start_mow', { areas: [area] }, { entity_id: this.config.entity })
                .catch(() => undefined);
            this._followUpZoneStart();
        };
    }
    // Rendered into the card's shadow root, so the card styles and their container queries apply
    createRenderRoot() {
        return this;
    }
    connectedCallback() {
        super.connectedCallback();
        if (this.hass && this.config?.entity)
            this._start();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this._stop();
        this._resizeObserver?.disconnect();
        this._observed = undefined;
    }
    willUpdate(changed) {
        if (!this.hass || !this.config?.entity)
            return;
        if (this._entityId !== this.config.entity) {
            this._start();
        }
        else if (changed.has('hass')) {
            if (this._status === 'loading' && !this._layers.base)
                this._fetchBase();
            this._onHassUpdate(changed.get('hass'));
        }
        if (changed.has('hass') || changed.has('config') || changed.has('charging')) {
            this._mowerView = this._computeMowerView();
        }
        if (this._status === 'ready') {
            this._model = this._getModel();
            this._followMower();
        }
    }
    updated() {
        this._observeContainer();
    }
    _start() {
        this._stop();
        const entityId = this.config.entity;
        this._entityId = entityId;
        this._model = undefined;
        this._drawnMower = undefined;
        this._headingFrom = undefined;
        this._mowerHeading = null;
        this._displayHeading = undefined;
        this._view.restore();
        const cached = getCachedBase(entityId);
        const trail = getTrail(entityId);
        if (cached?.base) {
            this._layers = { base: cached.base, trail: trail ? this._trailLayer(trail) : null };
            this._status = cached.base.features.length ? 'ready' : 'empty';
        }
        else {
            this._layers = { base: null, trail: null };
            this._status = 'loading';
        }
        if (!cached?.base || Date.now() - cached.at > VECTOR_MAP_BASE_TTL) {
            this._fetchBase();
        }
        // A trail kept from an earlier visit may belong to a finished job, so its start is checked again
        this._refreshMowTrail(true);
        this._trailTimer = window.setInterval(() => this._refreshMowTrail(), VECTOR_MAP_TRAIL_INTERVAL);
    }
    _stop() {
        if (this._trailTimer) {
            clearInterval(this._trailTimer);
            this._trailTimer = undefined;
        }
        this._clearFollowUps();
        this._entityId = undefined;
    }
    get _behavior() {
        const state = this.hass.states[this.config.entity]?.state ?? '';
        return this._resolveState(state);
    }
    _resolveState(state) {
        return this.config.state_map?.[state] ?? state;
    }
    get _isDocked() {
        return this.charging || this._behavior === 'docked';
    }
    get _isWorking() {
        return !this.charging && JOB_STATES.has(this._behavior);
    }
    _trackerEntity() {
        return this.config.map_entity || findSiblingTracker(this.hass, this.config.entity);
    }
    _mowerSensor(key) {
        const configured = {
            work_area: this.config.work_zone_entity,
            error_1_message: this.config.error_entity,
            progress: this.config.progress_entity,
        }[key];
        const entityId = configured ||
            (isMammotionEntity(this.hass, this.config.entity)
                ? findSiblingSensor(this.hass, this.config.entity, key)
                : undefined);
        const value = entityId ? this.hass.states[entityId]?.state : undefined;
        return value === undefined || value === 'unknown' || value === 'unavailable' ? undefined : value;
    }
    _onHassUpdate(oldHass) {
        this._trackMovement();
        const trackerId = this._trackerEntity();
        const tracker = trackerId ? this.hass.states[trackerId] : undefined;
        if (oldHass && oldHass.states[this.config.entity]?.state !== this.hass.states[this.config.entity]?.state) {
            this._refreshMowTrail();
        }
        else if (tracker && trackerId && oldHass?.states[trackerId] !== tracker) {
            // The history is only read to fill in what was missed between two updates
            this._pushLivePosition(tracker);
            if (Date.now() - this._trailRefreshedAt > VECTOR_MAP_TRAIL_MIN_INTERVAL)
                this._refreshMowTrail();
        }
    }
    _computeMowerView() {
        const trackerId = this._trackerEntity();
        const tracker = trackerId ? this.hass.states[trackerId] : undefined;
        const mower = trackerPosition(tracker);
        const docked = this._isDocked;
        this._updateMowerHeading(mower, docked);
        // Mammotion reports the heading clockwise from north (east = 90); without it the direction of travel is used
        const direction = Number(tracker?.attributes?.direction);
        const heading = Number.isFinite(direction) ? direction : this._mowerHeading;
        const progress = parsePercentage(this._mowerSensor('progress'));
        return {
            mower,
            mowerActive: this._behavior === 'mowing',
            mowerDocked: docked,
            mowerJump: this._isMowerJump(mower, docked),
            mowerHeading: heading === null ? null : this._continuousHeading(heading),
            mowerAlert: this._mowerAlert(),
            activeZone: this._workZone() ?? null,
            activeProgress: this._isWorking ? progress : null,
        };
    }
    async _fetchBase() {
        const entityId = this.config.entity;
        if (this._baseBusy)
            return;
        this._baseBusy = true;
        try {
            const base = await this._requestReport(entityId);
            if (entityId !== this._entityId)
                return;
            this._layers = { ...this._layers, base };
            this._status = base?.features.length ? 'ready' : 'empty';
        }
        catch (err) {
            console.warn('Compact Lawn Mower Card: Failed to load Mammotion map.', err);
            if (!this._layers.base) {
                this._status = 'error';
            }
        }
        finally {
            this._baseBusy = false;
        }
    }
    // The integration reports status and position every few seconds only while its report stream runs.
    // `get_geojson` starts it for five minutes and answers with the zones, which are cached.
    async _requestReport(entityId) {
        reportStreamStartedAt.set(entityId, Date.now());
        const base = await fetchGeoJson(this.hass, 'get_geojson', entityId);
        setCachedBase(entityId, base);
        return base;
    }
    _keepReportStream(entityId, renewAfter = REPORT_STREAM_KEEPALIVE) {
        if (Date.now() - (reportStreamStartedAt.get(entityId) ?? 0) < renewAfter)
            return;
        this._requestReport(entityId).catch(() => undefined);
    }
    // Away from mowing get_geojson brings a single report instead of a stream,
    // so after a zone start the map asks again until the mower has switched
    _followUpZoneStart() {
        const entityId = this.config.entity;
        this._clearFollowUps();
        this._followUpTimers = ZONE_START_FOLLOW_UP.map(delay => window.setTimeout(() => this._keepReportStream(entityId, REPORT_REQUEST_MIN_GAP), delay));
    }
    _clearFollowUps() {
        this._followUpTimers.forEach(timer => clearTimeout(timer));
        this._followUpTimers = [];
    }
    _trailLayer(trail) {
        return { lines: trail.lines(), head: trail.head };
    }
    _pushLivePosition(tracker) {
        const trail = getTrail(this.config.entity);
        const pos = trackerPosition(tracker);
        if (!trail || !pos || !this._isWorking)
            return;
        if (trail.pushLive(pos.lon, pos.lat, tracker.last_updated)) {
            this._layers = { ...this._layers, trail: this._trailLayer(trail) };
        }
    }
    async _refreshMowTrail(verifyStart = false) {
        const entityId = this.config.entity;
        if (this._trailBusy || this.config.map_show_path === false)
            return;
        if (!this._isWorking) {
            setTrail(entityId, undefined);
            if (this._layers.trail)
                this._layers = { ...this._layers, trail: null };
            return;
        }
        this._trailBusy = true;
        this._trailRefreshedAt = Date.now();
        try {
            let trail = getTrail(entityId);
            if (!trail || verifyStart) {
                const start = await findJobStart(this.hass, entityId, state => JOB_STATES.has(this._resolveState(state)));
                if (!trail || Math.abs(trail.jobStart - start) > 1000) {
                    trail = new MowTrail(start);
                    setTrail(entityId, trail);
                }
            }
            // The open map keeps the stream running during a job, otherwise the lanes have gaps
            this._keepReportStream(entityId);
            const trackerId = this._trackerEntity();
            const [head, extended] = await Promise.all([
                fetchGeoJson(this.hass, 'get_mow_progress_geojson', entityId).catch(() => null),
                trackerId ? trail.extend(this.hass, trackerId).catch(() => false) : false,
            ]);
            const line = head?.features.find(f => f.properties?.type_name === 'dynamics_line');
            const headChanged = trail.setHead(line?.geometry?.type === 'LineString' ? line.geometry.coordinates : []);
            if (entityId !== this._entityId || !this._isWorking)
                return;
            if (extended || headChanged || !this._layers.trail) {
                this._layers = { ...this._layers, trail: this._trailLayer(trail) };
            }
        }
        finally {
            this._trailBusy = false;
        }
    }
    // Large position changes are drawn at once, only small steps are animated
    _isMowerJump(pos, docked) {
        const prev = this._drawnMower;
        this._drawnMower = pos ? { ...pos, docked } : undefined;
        if (!prev || !pos || prev.docked !== docked)
            return true;
        return !docked && distanceMeters(prev, pos) > VECTOR_MAP_SMOOTH_MAX_DISTANCE;
    }
    _trackMovement() {
        const trackerId = this._trackerEntity();
        const tracker = trackerId ? this.hass.states[trackerId] : undefined;
        const pos = trackerPosition(tracker);
        const reportAt = tracker ? Date.parse(tracker.last_updated) : NaN;
        if (!pos || !Number.isFinite(reportAt) || reportAt === this._lastReportAt)
            return;
        this._lastReportAt = reportAt;
        const prev = this._lastReportPos;
        const moved = !prev || distanceMeters(prev, pos) >= VECTOR_MAP_HEADING_MIN_DISTANCE;
        if (moved || this._behavior !== 'mowing') {
            this._lastMovedAt = reportAt;
            this._lastReportPos = pos;
        }
    }
    _updateMowerHeading(pos, docked) {
        if (!pos || docked) {
            this._mowerHeading = null;
            this._headingFrom = pos ?? undefined;
            return;
        }
        const from = this._headingFrom;
        if (!from) {
            this._headingFrom = pos;
            return;
        }
        const [dx, dy] = offsetMeters(from, pos);
        if (Math.hypot(dx, dy) < VECTOR_MAP_HEADING_MIN_DISTANCE)
            return;
        this._mowerHeading = (Math.atan2(dx, dy) * 180) / Math.PI;
        this._headingFrom = pos;
    }
    // Keeps the rotation continuous (350° → 10° turns by 20°, not back by 340°) so the transition looks right
    _continuousHeading(heading) {
        const prev = this._displayHeading;
        if (prev === undefined) {
            this._displayHeading = heading;
            return heading;
        }
        let delta = ((((heading - prev) % 360) + 540) % 360) - 180;
        if (Math.abs(delta) < 0.01)
            delta = 0;
        this._displayHeading = prev + delta;
        return this._displayHeading;
    }
    _mowerAlert() {
        if (this._behavior === 'error') {
            const message = this._mowerSensor('error_1_message');
            return { level: 'error', text: message || localize('status.error', { hass: this.hass }) };
        }
        // Standing still is only known while positions keep coming in (the report stream is running)
        if (this._behavior === 'mowing' && Date.now() - this._lastReportAt < VECTOR_MAP_REPORT_MAX_AGE) {
            const minutes = Math.floor((Date.now() - this._lastMovedAt) / 60000);
            if (minutes >= VECTOR_MAP_STUCK_MINUTES) {
                return {
                    level: 'warning',
                    text: localize('map.not_moving', { hass: this.hass }).replace('{n}', String(minutes)),
                };
            }
        }
        return null;
    }
    _workZone() {
        if (!this._isWorking)
            return undefined;
        const current = this._mowerSensor('work_area')?.trim();
        // The sensor also reports "path", "unknown" and "Not working" (its state when the hash is 0)
        return current && !['path', 'unknown', 'not working'].includes(current.toLowerCase()) ? current : undefined;
    }
    // When the integration does not say which zone is being mown, every zone counts as busy
    _isZoneInWork(name) {
        if (!this._isWorking)
            return false;
        const current = this._workZone();
        return !current || current.toLowerCase() === name.trim().toLowerCase();
    }
    _getModel() {
        const rotation = Number(this.config.map_rotation) || 0;
        const model = this._model;
        if (model &&
            model.rotation === rotation &&
            model.layers.base === this._layers.base &&
            model.layers.trail === this._layers.trail) {
            return model;
        }
        return new VectorMapModel(this._layers, rotation);
    }
    _followMower() {
        const view = this._view;
        const { width, height } = this._size;
        if (!this._follow || !this._model || view.isDragging || view.isPinching || !width || !height)
            return;
        const point = this._model.mowerPoint(this._mowerView?.mower, !!this._mowerView?.mowerDocked);
        if (!point)
            return;
        const [x, y] = this._model.toScreen(point, width, height, VECTOR_MAP_INSETS);
        const centerY = (VECTOR_MAP_INSETS.top + height - VECTOR_MAP_INSETS.bottom) / 2;
        view.set(view.scale, width / 2 - view.scale * x, centerY - view.scale * y);
    }
    // The map is fitted to the size of its own container, which can differ from the display area
    _observeContainer() {
        const el = this.querySelector('.map-container.vector');
        if (el === this._observed)
            return;
        this._resizeObserver?.disconnect();
        this._observed = el ?? undefined;
        if (!el)
            return;
        this._resizeObserver ?? (this._resizeObserver = new ResizeObserver(entries => {
            const rect = entries[entries.length - 1].contentRect;
            const width = Math.round(rect.width);
            const height = Math.round(rect.height);
            if (width > 0 && height > 0 && (width !== this._size.width || height !== this._size.height)) {
                this._size = { width, height };
            }
        }));
        this._resizeObserver.observe(el);
    }
    _onZoneTap(e) {
        const model = this._model;
        const container = this.querySelector('.map-container.vector');
        if (!model || !container)
            return;
        const rect = container.getBoundingClientRect();
        const px = [
            (e.clientX - rect.left - this._view.x) / this._view.scale,
            (e.clientY - rect.top - this._view.y) / this._view.scale,
        ];
        const { width, height } = this._size;
        const zone = model.zoneAt(model.fromScreen(px, width, height, VECTOR_MAP_INSETS));
        this._zoneDialog =
            zone && !this._isZoneInWork(zone.name) ? { name: zone.name, hash: zone.hash, area: zone.area } : undefined;
    }
    // Zones are started via the integration's area switches, matched by the zone hash. Hashes above
    // 2^53 lose precision on the way to the browser, then the switch named after the zone is taken.
    _zoneSwitch(zone) {
        // Only switches that surely belong to this mower, a wrong match would start another mower
        const configured = this.config.zone_switches?.filter(Boolean) ?? [];
        const ids = configured.length
            ? configured
            : siblingEntities(this.hass, this.config.entity, 'switch').map(([id]) => id);
        const candidates = ids
            .map(id => ({ id, state: this.hass.states[id] }))
            .filter(c => c.state && c.state.attributes?.hash !== undefined);
        const byHash = candidates.find(c => zone.hash !== null && Number(c.state.attributes.hash) === zone.hash);
        if (byHash)
            return byHash.id;
        const name = zone.name.trim().toLowerCase();
        const byName = candidates.find(c => {
            const friendly = String(c.state.attributes.friendly_name ?? '')
                .trim()
                .toLowerCase();
            return !!name && (friendly === name || friendly.endsWith(` ${name}`));
        });
        if (byName)
            return byName.id;
        // One zone on the map and one configured switch: no ambiguity
        return configured.length === 1 && this._model?.zones.length === 1 ? configured[0] : undefined;
    }
    _renderZoneDialog() {
        const dialog = this._zoneDialog;
        if (!dialog || this._isZoneInWork(dialog.name))
            return E;
        const stop = (e) => e.stopPropagation();
        return x `
      <div class="vm-zone-dialog" @pointerdown=${stop} @pointerup=${stop} @dblclick=${stop}>
        <span class="vm-zone-name"
          >${displayZoneName(dialog.name, localize('map.area', { hass: this.hass }))}${dialog.area > 0 ? ` · ${Math.round(dialog.area)} m²` : ''}</span
        >
        <button class="vm-zone-start" @click=${this._startZone}>
          ${localize('map.mow_zone', { hass: this.hass })}
        </button>
        <button
          class="vm-zone-cancel"
          @click=${(e) => {
            e.stopPropagation();
            this._zoneDialog = undefined;
        }}
        >
          ${localize('map.cancel', { hass: this.hass })}
        </button>
      </div>
    `;
    }
    _renderError(icon, message) {
        return x `
      <div class="map-container">
        <div class="map-error">
          <ha-icon icon=${icon}></ha-icon>
          <span>${message}</span>
        </div>
      </div>
    `;
    }
    render() {
        if (!this.hass || !this.config?.entity)
            return E;
        if (this._status === 'error') {
            return this._renderError('mdi:map-marker-alert-outline', localize('map.vector_load_error', { hass: this.hass }));
        }
        if (this._status === 'empty') {
            return this._renderError('mdi:map-outline', localize('map.vector_empty', { hass: this.hass }));
        }
        const model = this._status === 'ready' ? this._model : undefined;
        return x `
      <div
        class="map-container pannable vector ${model ? '' : 'is-loading'}"
        style="touch-action: none;"
        @wheel=${this._view.onWheel}
        @pointerdown=${this._onPointerDown}
        @pointermove=${this._view.onPointerMove}
        @pointerup=${this._onPointerUp}
        @pointercancel=${this._onPointerUp}
        @dblclick=${this._onReset}
      >
        ${model ? E : x `<div class="loading-indicator"><div class="loader"></div></div>`}
        ${model
            ? x `<div class="map-image-transform-layer" style=${this._view.transformStyle}>
                  ${model.render({
                ...this._size,
                ...this._mowerView,
                mowerActive: !!this._mowerView?.mowerActive,
                mowerDocked: !!this._mowerView?.mowerDocked,
                showLabels: this.config.map_show_labels !== false,
                showPath: this.config.map_show_path !== false,
                showRtk: this.config.map_show_rtk !== false,
                areaWord: localize('map.area', { hass: this.hass }),
                pathWidth: Number(this.config.map_path_width) > 0 ? Number(this.config.map_path_width) : undefined,
                insets: VECTOR_MAP_INSETS,
            })}
                </div>
                ${renderZoomControls(this._view, this._onReset, x `<button
                    class="map-control-button ${this._follow ? 'active' : ''}"
                    aria-label=${localize('map.follow', { hass: this.hass })}
                    @pointerdown=${(e) => e.stopPropagation()}
                    @dblclick=${(e) => e.stopPropagation()}
                    @click=${this._toggleFollow}
                  >
                    <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
                  </button>`)}
                ${this._renderZoneDialog()}`
            : E}
      </div>
    `;
    }
};
__decorate([
    n({ attribute: false })
], VectorMapView.prototype, "hass", void 0);
__decorate([
    n({ attribute: false })
], VectorMapView.prototype, "config", void 0);
__decorate([
    n({ type: Boolean })
], VectorMapView.prototype, "charging", void 0);
__decorate([
    r()
], VectorMapView.prototype, "_layers", void 0);
__decorate([
    r()
], VectorMapView.prototype, "_status", void 0);
__decorate([
    r()
], VectorMapView.prototype, "_size", void 0);
__decorate([
    r()
], VectorMapView.prototype, "_follow", void 0);
__decorate([
    r()
], VectorMapView.prototype, "_zoneDialog", void 0);
VectorMapView = __decorate([
    t('clm-vector-map')
], VectorMapView);

var CompactLawnMowerCard_1;
// MapLibre only adds the zoom buttons as a ctrl-group; attribution and scale use their own classes
const HA_MAP_ZOOM_CONTROL_SELECTOR = '.maplibregl-ctrl-group, .leaflet-control-zoom';
console.groupCollapsed(`%c ${CARD_NAME} %c Version ${CARD_VERSION}`, 'color: white; background:rgb(90, 135, 91); font-weight: bold; padding: 2px 6px;', 'color: rgb(90, 135, 91); font-weight: bold;');
console.log('Github:', 'https://github.com/Tra1n84/compact-lawn-mower-card');
console.groupEnd();
let CompactLawnMowerCard = CompactLawnMowerCard_1 = class CompactLawnMowerCard extends i {
    constructor() {
        super(...arguments);
        this._animationClass = '';
        this._forceCameraRefresh = false;
        this._isCameraLoading = false;
        this._isCameraReachable = true;
        this._isPopupOpen = false;
        this._isMapLoading = false;
        this._isMapImageLoading = false;
        this._mapImageError = false;
        this._mapImageBgColor = null;
        this._imgPanZoom = new PanZoomController(this, {
            layer: () => this.shadowRoot?.querySelector('.map-image-transform-layer'),
            container: () => this.shadowRoot?.querySelector('.map-container'),
            storageKey: () => this._imgTransformKey,
        });
        this._areActionsExpanded = false;
        this._pendingActionName = null;
        this._actionFeedback = null;
        this._feedbackTimeout = null;
        // Counted from the narrowest step, so it keeps its meaning when the progress details come and go
        this._badgeRoom = Number.MAX_SAFE_INTEGER;
        this._viewMode = 'mower';
        this._mapWidth = 0;
        this._mapHeight = 0;
        this._mapZoom = DEFAULT_MAP_ZOOM;
        this._cameraSnapshotTime = Date.now();
        this._isCardVisible = false;
        this._hadValidMower = false;
        this._handleDocumentVisibility = () => this._syncCameraSnapshots();
    }
    connectedCallback() {
        super.connectedCallback();
        this._visibilityObserver = new IntersectionObserver(entries => {
            this._isCardVisible = entries[0]?.isIntersecting ?? false;
            this._syncCameraSnapshots();
        });
        this._visibilityObserver.observe(this);
        document.addEventListener('visibilitychange', this._handleDocumentVisibility);
        this._viewMode = this.config?.default_view ?? 'mower';
        this._imgPanZoom.restore();
        this._restoreMapBackground();
        const useImage = this.config.map_source === 'image' ||
            (!this.config.map_source && !this.config.map_entity && !!this.config.map_image_entity);
        const useHaMap = !this._isVectorMap && !useImage && (!this.config.google_maps_api_key || this.config.use_google_maps === false);
        if (this._viewMode === 'map' && useImage) {
            this._isMapImageLoading = true;
        }
        else if (this._viewMode === 'map' && useHaMap) {
            this._loadMapElement();
        }
        if (this._viewMode === 'camera') {
            this.updateComplete.then(() => this._updateCameraState(true));
        }
        if (this._viewMode === 'mower') {
            this.updateComplete.then(() => {
                this._updateMowerPosition();
                this._setupMowerResizeObserver();
            });
        }
    }
    firstUpdated(_changedProperties) {
        super.firstUpdated(_changedProperties);
        this._mainResizeObserver = new ResizeObserver(() => {
            if (this._mainDisplayArea) {
                const newWidth = Math.round(this._mainDisplayArea.clientWidth);
                const newHeight = Math.round(this._mainDisplayArea.clientHeight);
                if (newWidth > 0 && newHeight > 0 && (this._mapWidth !== newWidth || this._mapHeight !== newHeight)) {
                    this._mapWidth = newWidth;
                    this._mapHeight = newHeight;
                }
            }
            fireEvent(this, 'iron-resize');
        });
        if (this._mainDisplayArea) {
            this._mainResizeObserver.observe(this._mainDisplayArea);
        }
        this._setupBadgeResizeObserver();
        document.fonts?.ready.then(() => this._measureBadgeStep());
        this._applyStyles();
        this.requestUpdate();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this._clearAllTimers();
        this._mainResizeObserver?.disconnect();
        this._mowerResizeObserver?.disconnect();
        this._badgeResizeObserver?.disconnect();
        this._haMapShadowObserver?.disconnect();
        this._haMapShadowObserver = undefined;
        this._visibilityObserver?.disconnect();
        this._visibilityObserver = undefined;
        this._isCardVisible = false;
        document.removeEventListener('visibilitychange', this._handleDocumentVisibility);
    }
    _clearAllTimers() {
        if (this._mapUpdateInterval) {
            clearInterval(this._mapUpdateInterval);
            this._mapUpdateInterval = undefined;
        }
        if (this._cameraUpdateInterval) {
            clearInterval(this._cameraUpdateInterval);
            this._cameraUpdateInterval = undefined;
        }
        this._stopCameraSnapshots();
        if (this._animationTimeout) {
            clearTimeout(this._animationTimeout);
            this._animationTimeout = undefined;
        }
    }
    _setInitialAnimationState(currentState) {
        const onLawnStates = ['mowing', 'paused', 'returning', 'error'];
        const isDocked = this._isCurrentlyDocked(currentState, this.chargingStatus);
        const resolved = this._resolveStateBehavior(currentState);
        if (isDocked) {
            this._animationClass = 'docked';
        }
        else if (onLawnStates.includes(resolved)) {
            this._animationClass = 'on-lawn';
        }
        else {
            this._animationClass = '';
        }
    }
    _updateMowerPosition() {
        if (this._viewMode !== 'mower')
            return;
        const mowerDisplay = this.shadowRoot?.querySelector('.mower-display');
        const mowerSvg = this.shadowRoot?.querySelector('.mower-svg');
        if (!mowerDisplay || !mowerSvg) {
            return;
        }
        const containerWidth = mowerDisplay.clientWidth;
        const containerHeight = mowerDisplay.clientHeight;
        if (containerWidth === 0 || containerHeight === 0) {
            return;
        }
        const estimatedColumns = Math.max(1, Math.floor(containerWidth / MOWER_COLUMN_WIDTH));
        const skyPercentage = Math.max(MIN_SKY_PERCENTAGE, MAX_SKY_PERCENTAGE - estimatedColumns * 2);
        mowerDisplay.style.setProperty('--sky-percentage', `${skyPercentage}%`);
        const mowerHeight = mowerSvg.clientHeight;
        if (mowerHeight === 0)
            return;
        const wheelOffsetFromBottomInSvg = mowerHeight * 0.05;
        const grassHeight = containerHeight * (1 - skyPercentage / 100);
        let verticalPositionFactor = 0.32;
        if (containerWidth < 300) {
            verticalPositionFactor = 0.55;
        }
        else if (containerWidth < 380) {
            verticalPositionFactor = 0.4;
        }
        const desiredWheelPosition = grassHeight * verticalPositionFactor;
        const newBottom = desiredWheelPosition - wheelOffsetFromBottomInSvg;
        mowerSvg.style.bottom = `${newBottom}px`;
    }
    _setupBadgeResizeObserver() {
        if (this._badgeResizeObserver) {
            this._badgeResizeObserver.disconnect();
        }
        if (!this._badgeRow)
            return;
        this._badgeResizeObserver = new ResizeObserver(() => {
            requestAnimationFrame(() => this._measureBadgeStep());
        });
        this._badgeResizeObserver.observe(this._badgeRow);
    }
    _setupMowerResizeObserver() {
        if (this._mowerResizeObserver) {
            this._mowerResizeObserver.disconnect();
        }
        this._mowerResizeObserver = new ResizeObserver(() => {
            requestAnimationFrame(() => this._updateMowerPosition());
        });
        const mowerDisplay = this.shadowRoot?.querySelector('.mower-display');
        if (mowerDisplay) {
            this._mowerResizeObserver.observe(mowerDisplay);
        }
    }
    _updateAnimation(previousState, currentState, wasDocked) {
        const isDocked = this._isCurrentlyDocked(currentState, this.chargingStatus);
        if (this._animationClass === 'driving-from-dock' || this._animationClass === 'driving-to-dock') {
            return;
        }
        if (this._animationTimeout) {
            clearTimeout(this._animationTimeout);
            this._animationTimeout = undefined;
        }
        const mowerBody = this.shadowRoot?.querySelector('.mower-svg .mower-body');
        if (this._mowerBodyAnimEndListener && mowerBody) {
            mowerBody.removeEventListener('animationend', this._mowerBodyAnimEndListener);
            this._mowerBodyAnimEndListener = undefined;
        }
        const onAnimationEnd = () => {
            this._mowerBodyAnimEndListener = undefined;
            if (this._animationTimeout) {
                clearTimeout(this._animationTimeout);
                this._animationTimeout = undefined;
            }
            if (mowerBody) {
                mowerBody.style.willChange = 'auto';
            }
            this._setInitialAnimationState(this.mowerState);
        };
        const makeAnimationEndListener = (expectedAnimationName) => {
            const listener = (e) => {
                if (!e.animationName.startsWith(expectedAnimationName))
                    return;
                if (mowerBody)
                    mowerBody.removeEventListener('animationend', listener);
                onAnimationEnd();
            };
            return listener;
        };
        if (wasDocked && !isDocked) {
            if (this._animationClass !== 'driving-from-dock') {
                if (mowerBody) {
                    const listener = makeAnimationEndListener('driveFromDock');
                    this._mowerBodyAnimEndListener = listener;
                    mowerBody.addEventListener('animationend', listener);
                    mowerBody.style.willChange = 'transform';
                }
                this._animationClass = 'driving-from-dock';
                this._animationTimeout = window.setTimeout(onAnimationEnd, 2500);
            }
            return;
        }
        if (!wasDocked && isDocked) {
            if (this._animationClass !== 'driving-to-dock') {
                if (mowerBody) {
                    const listener = makeAnimationEndListener('driveToDock');
                    this._mowerBodyAnimEndListener = listener;
                    mowerBody.addEventListener('animationend', listener);
                    mowerBody.style.willChange = 'transform';
                }
                this._animationClass = 'driving-to-dock';
                this._animationTimeout = window.setTimeout(onAnimationEnd, 2500);
            }
            return;
        }
        const resolvedCurrent = this._resolveStateBehavior(currentState);
        const resolvedPrevious = this._resolveStateBehavior(previousState);
        const isGoingToPause = resolvedCurrent === 'paused' && (resolvedPrevious === 'mowing' || resolvedPrevious === 'returning');
        if (isGoingToPause && this._animationClass !== 'pausing') {
            if (mowerBody) {
                mowerBody.style.willChange = 'transform';
            }
            this._animationClass = 'pausing';
            this._animationTimeout = window.setTimeout(() => {
                if (mowerBody) {
                    mowerBody.style.willChange = 'auto';
                }
                this._setInitialAnimationState(this.mowerState);
            }, 900);
            return;
        }
        const isStartingFromPause = resolvedCurrent === 'mowing' || resolvedCurrent === 'returning';
        if (resolvedPrevious === 'paused' && isStartingFromPause && this._animationClass !== 'startup') {
            if (mowerBody) {
                mowerBody.style.willChange = 'transform';
            }
            this._animationClass = 'startup';
            this._animationTimeout = window.setTimeout(() => {
                if (mowerBody) {
                    mowerBody.style.willChange = 'auto';
                }
                this._setInitialAnimationState(this.mowerState);
            }, 800);
            return;
        }
        this._setInitialAnimationState(currentState);
    }
    _toCssColor(color) {
        if (typeof color === 'string') {
            return color;
        }
        if (Array.isArray(color) && color.length === 3) {
            return `rgb(${color.join(',')})`;
        }
        return null;
    }
    _applyStyles() {
        const style = this.style;
        style.setProperty('--sky-color-top', this._toCssColor(this.config.sky_color_top));
        style.setProperty('--sky-color-bottom', this._toCssColor(this.config.sky_color_bottom));
        style.setProperty('--grass-color-top', this._toCssColor(this.config.grass_color_top));
        style.setProperty('--grass-color-bottom', this._toCssColor(this.config.grass_color_bottom));
        style.setProperty('--badge-text-color', this._toCssColor(this.config.badge_text_color));
        style.setProperty('--badge-icon-color', this._toCssColor(this.config.badge_icon_color));
        style.setProperty('--toggle-active-color', this._toCssColor(this.config.toggle_active_color));
    }
    willUpdate(changedProperties) {
        if (!this.hass || !this.config?.entity) {
            return;
        }
        if (this.config.custom_actions === undefined) {
            this.config = {
                ...this.config,
                custom_actions: getDefaultActions(this.hass),
            };
        }
        if (this._mapCardElement && changedProperties.has('hass')) {
            this._mapCardElement.hass = this.hass;
        }
        if (changedProperties.has('config')) {
            this._setInitialAnimationState(this.mowerState);
            const oldConfig = changedProperties.get('config');
            if (oldConfig && this.config.default_view !== oldConfig.default_view) {
                this._setViewMode(this.config.default_view || 'mower');
            }
            if (oldConfig) {
                if (this.config.camera_entity !== oldConfig.camera_entity && this._viewMode === 'camera') {
                    if (!this.config.camera_entity) {
                        this._setViewMode('mower');
                    }
                    else {
                        this._updateCameraState(true);
                    }
                }
                if (this.config.enable_map === false && oldConfig.enable_map !== false && this._viewMode === 'map') {
                    this._setViewMode(this.config.default_view || 'mower');
                }
                if (this._viewMode === 'map' &&
                    !this._isVectorMap &&
                    !this.config.map_entity &&
                    !this.config.map_image_entity &&
                    (oldConfig.map_entity || oldConfig.map_image_entity || oldConfig.map_source === 'mammotion')) {
                    this._setViewMode(this.config.default_view || 'mower');
                }
                if (this.config.map_image_entity !== oldConfig.map_image_entity) {
                    this._isMapImageLoading = true;
                    this._mapImageError = false;
                    this._imgPanZoom.restore();
                    this._mapBgDetectedFor = undefined;
                    this._restoreMapBackground();
                }
                if (this.config.map_image_bg_auto !== oldConfig.map_image_bg_auto) {
                    this._mapBgDetectedFor = undefined;
                    this._restoreMapBackground();
                }
                if (this._viewMode === 'map' && !this._isVectorMap && this.config.map_source !== oldConfig.map_source) {
                    const newUseImage = this.config.map_source === 'image' ||
                        (!this.config.map_source && !this.config.map_entity && !!this.config.map_image_entity) ||
                        (this.config.map_source === 'gps' && !this.config.map_entity && !!this.config.map_image_entity);
                    const wasUseImage = oldConfig.map_source === 'image' ||
                        (!oldConfig.map_source && !oldConfig.map_entity && !!oldConfig.map_image_entity) ||
                        (oldConfig.map_source === 'gps' && !oldConfig.map_entity && !!oldConfig.map_image_entity);
                    if (newUseImage) {
                        if (!wasUseImage) {
                            this._isMapImageLoading = true;
                            this._mapImageError = false;
                        }
                    }
                    else if (!this.config.google_maps_api_key || this.config.use_google_maps === false) {
                        this._mapCardElement = undefined;
                        this.updateComplete.then(() => this._loadMapElement());
                    }
                    else {
                        this._isMapLoading = true;
                    }
                }
                const useHaMapNow = !this.config.google_maps_api_key || this.config.use_google_maps === false;
                const useHaMapBefore = !oldConfig.google_maps_api_key || oldConfig.use_google_maps === false;
                if (this._viewMode === 'map' && !this._isVectorMap && useHaMapNow && !useHaMapBefore) {
                    this._mapCardElement = undefined;
                    this.updateComplete.then(() => this._loadMapElement());
                }
                this._applyStyles();
            }
        }
        else if (changedProperties.has('hass')) {
            const oldHass = changedProperties.get('hass');
            if (oldHass) {
                const oldMowerState = oldHass.states[this.config.entity]?.state;
                const newMowerState = this.mowerState;
                const oldChargingStatus = CompactLawnMowerCard_1._getChargingStatus(oldHass, oldMowerState, this.config.charging_entity);
                const newChargingStatus = this.chargingStatus;
                const wasDocked = this._isCurrentlyDocked(oldMowerState, oldChargingStatus);
                const isDocked = this._isCurrentlyDocked(newMowerState, newChargingStatus);
                if (oldMowerState !== newMowerState || wasDocked !== isDocked) {
                    this._updateAnimation(oldMowerState, newMowerState, wasDocked);
                }
                if (this._viewMode === 'camera' && this.config.camera_entity) {
                    const oldCameraState = oldHass.states[this.config.camera_entity]?.state;
                    const newCameraState = this.cameraEntity?.state;
                    if (oldCameraState !== newCameraState) {
                        this._updateCameraState(false);
                    }
                }
            }
            else {
                this._setInitialAnimationState(this.mowerState);
            }
        }
        if (changedProperties.has('_viewMode')) {
            this._setInitialAnimationState(this.mowerState);
        }
    }
    async _checkCameraReachability() {
        if (!this.cameraEntity?.attributes.entity_picture) {
            this._isCameraReachable = true;
            return;
        }
        if (this.cameraEntity.state === 'unavailable') {
            this._isCameraReachable = false;
            return;
        }
        try {
            const imageUrl = this.cameraEntity.attributes.entity_picture;
            const cacheBuster = `&t=${Date.now()}`;
            const urlWithCacheBuster = imageUrl.includes('?') ? `${imageUrl}${cacheBuster}` : `${imageUrl}?${cacheBuster}`;
            const response = await fetch(urlWithCacheBuster);
            this._isCameraReachable = response.ok;
        }
        catch (error) {
            this._isCameraReachable = false;
        }
    }
    updated(changedProperties) {
        super.updated(changedProperties);
        this._syncCameraSnapshots();
        if (changedProperties.has('_viewMode') && this._viewMode === 'mower') {
            this._updateMowerPosition();
            this._setupMowerResizeObserver();
        }
        if (changedProperties.has('_viewMode') && this._viewMode !== 'mower') {
            this._mowerResizeObserver?.disconnect();
        }
        const hasValidMower = !!this.mower;
        if (hasValidMower && !this._hadValidMower && this._viewMode === 'mower') {
            this.updateComplete.then(() => {
                this._updateMowerPosition();
                this._setupMowerResizeObserver();
            });
        }
        this._hadValidMower = hasValidMower;
        if (this._isMapImageLoading && this._viewMode === 'map') {
            const img = this.shadowRoot?.querySelector('.map-image-entity');
            if (img?.complete && img.naturalWidth > 0) {
                this._isMapImageLoading = false;
                this._detectMapBackground(img);
            }
        }
        if (this._viewMode === 'map') {
            this._positionHaMapAttribution();
            this._patchHaMapResizeRedraw();
        }
        this._setupBadgeResizeObserver();
        this._measureBadgeStep();
    }
    _isCurrentlyDocked(state, isCharging) {
        if (isCharging) {
            return true;
        }
        return this._resolveStateBehavior(state) === 'docked';
    }
    _resolveStateBehavior(state) {
        const userMap = this.config?.state_map ?? {};
        return userMap[state] ?? state;
    }
    setConfig(config) {
        if (!config) {
            throw new Error('Invalid configuration');
        }
        this.config = config;
        this._mapZoom = config.default_map_zoom ?? DEFAULT_MAP_ZOOM;
    }
    static getStubConfig(hass, entities) {
        const lawnMowerEntity = entities.find(entity => entity.startsWith('lawn_mower.'));
        const allEntities = Object.keys(hass.states);
        const fallbackEntity = allEntities.find(entity => entity.startsWith('lawn_mower.'));
        return {
            type: 'custom:compact-lawn-mower-card',
            entity: lawnMowerEntity || fallbackEntity || 'lawn_mower.example',
            battery_entity: '',
            charging_entity: '',
            camera_entity: '',
            progress_entity: '',
            default_view: 'mower',
        };
    }
    static async getConfigElement() {
        return document.createElement('compact-lawn-mower-card-editor');
    }
    get mower() {
        if (!this.hass || !this.config?.entity) {
            return undefined;
        }
        const entity = this.hass.states[this.config.entity];
        if (!entity) {
            return undefined;
        }
        return entity;
    }
    _parsePercentage(rawValue) {
        if (rawValue === undefined || rawValue === null || rawValue === '') {
            return '-';
        }
        const numericValue = parseFloat(String(rawValue).replace(',', '.'));
        if (!isNaN(numericValue)) {
            return Math.round(Math.max(0, Math.min(100, numericValue)));
        }
        return '-';
    }
    get mowerState() {
        return this.mower?.state ?? 'unknown';
    }
    get batteryLevel() {
        const mowerAttributes = this.mower?.attributes;
        let rawValue;
        if (mowerAttributes?.battery_level !== undefined && mowerAttributes?.battery_level !== null) {
            rawValue = mowerAttributes.battery_level;
        }
        else if (this.config.battery_entity) {
            const batteryEntity = this.hass?.states[this.config.battery_entity];
            rawValue = batteryEntity ? (batteryEntity.attributes?.battery_level ?? batteryEntity.state) : undefined;
        }
        return this._parsePercentage(rawValue);
    }
    get progressLevel() {
        return this._parsePercentage(this._jobSensor('progress')?.state);
    }
    get chargingStatus() {
        return CompactLawnMowerCard_1._getChargingStatus(this.hass, this.mowerState, this.config.charging_entity);
    }
    get cameraEntity() {
        if (!this.config.camera_entity || !this.hass) {
            return undefined;
        }
        return this.hass.states[this.config.camera_entity];
    }
    get mapImageEntity() {
        if (!this.config.map_image_entity || !this.hass) {
            return undefined;
        }
        return this.hass.states[this.config.map_image_entity];
    }
    async _executeCustomAction(customAction) {
        if (!customAction || !customAction.action || !this.hass) {
            return;
        }
        forwardHaptic('light');
        const action = customAction.action;
        if (action.action === 'call-service' || action.action === 'toggle') {
            if (this._feedbackTimeout)
                clearTimeout(this._feedbackTimeout);
            this._pendingActionName = customAction.name;
            this._actionFeedback = null;
            let feedbackStatus = 'success';
            try {
                if (action.action === 'call-service') {
                    await this._executeServiceCall(action);
                }
                else {
                    await toggleEntity(this.hass, action.entity || this.config.entity);
                }
            }
            catch (error) {
                // Some integrations (Mammotion) report only that the reply went missing; the command itself was sent
                if (error?.translation_key !== 'command_unconfirmed') {
                    console.error('Error executing custom action:', error);
                    this._showError(localize('error.action_failed', { hass: this.hass }) + ': ' + customAction.name);
                    feedbackStatus = 'error';
                }
            }
            this._pendingActionName = null;
            this._actionFeedback = { name: customAction.name, status: feedbackStatus };
            this._feedbackTimeout = setTimeout(() => {
                this._actionFeedback = null;
            }, feedbackStatus === 'error' ? 2500 : 1500);
            return;
        }
        try {
            switch (action.action) {
                case 'navigate':
                    navigate(this, action.navigation_path);
                    break;
                case 'url':
                    window.open(action.url_path, '_blank');
                    break;
                case 'more-info':
                    fireEvent(this, 'hass-more-info', {
                        entityId: action.entity || this.config.entity,
                    });
                    break;
                case 'none':
                    break;
                default:
                    console.warn('Unsupported action type:', action.action);
                    break;
            }
        }
        catch (error) {
            console.error('Error executing custom action:', error);
            this._showError(localize('error.action_failed', { hass: this.hass }) + ': ' + customAction.name);
        }
    }
    _executeServiceCall(action) {
        if (!action.service) {
            return Promise.reject(new Error('No service specified for action'));
        }
        const [domain, service] = action.service.split('.');
        if (!domain || !service) {
            return Promise.reject(new Error(`Invalid service format: ${action.service}`));
        }
        const serviceData = this._processTemplates(action.data || action.service_data || {});
        const target = this._processTemplates(action.target);
        return this.hass.callService(domain, service, serviceData, target);
    }
    _processTemplates(obj) {
        if (typeof obj === 'string') {
            let processedString = obj.replace(/\{\{\s*entity\s*\}\}/g, this.config.entity);
            const trimmed = processedString.trim();
            if (/^[-+]?\d+(\.\d+)?$/.test(trimmed) && !isNaN(parseFloat(trimmed))) {
                return parseFloat(trimmed);
            }
            return processedString;
        }
        if (Array.isArray(obj)) {
            return obj.map(item => this._processTemplates(item));
        }
        if (obj && typeof obj === 'object') {
            const result = {};
            for (const [key, value] of Object.entries(obj)) {
                result[key] = this._processTemplates(value);
            }
            return result;
        }
        return obj;
    }
    _showError(message) {
        fireEvent(this, 'hass-notification', { message });
    }
    _getMowerSVGClass(state) {
        const classes = [];
        const displayState = this._getDisplayStatus(state);
        const behaviorState = displayState === 'charging' ? 'charging' : this._resolveStateBehavior(displayState);
        if (this._animationClass === 'driving-to-dock' || this._animationClass === 'driving-from-dock') {
            classes.push(this._animationClass, 'active');
        }
        else if (this._animationClass === 'startup') {
            classes.push('on-lawn-static', 'active', 'startup');
            if (behaviorState === 'returning') {
                classes.push('returning');
            }
        }
        else if (this._animationClass === 'pausing') {
            classes.push('on-lawn-static', 'pausing');
        }
        else {
            if (behaviorState === 'charging') {
                classes.push('docked-static', 'charging', 'charging-animated');
            }
            else if (behaviorState === 'docked') {
                classes.push('docked-static');
            }
            else if (behaviorState === 'mowing') {
                classes.push('on-lawn-static', 'active');
            }
            else if (behaviorState === 'paused') {
                classes.push('on-lawn-static', 'sleeping');
            }
            else if (behaviorState === 'returning') {
                classes.push('on-lawn-static', 'returning', 'active');
            }
            else if (behaviorState === 'error') {
                classes.push('on-lawn-static', 'error');
            }
        }
        return classes.join(' ');
    }
    _statusClass(state) {
        const resolved = this._resolveStateBehavior(state);
        if (resolved === 'charging')
            return 'charging';
        if (resolved === 'mowing')
            return 'mowing';
        if (resolved === 'paused')
            return 'paused';
        if (resolved === 'error')
            return 'error';
        if (resolved === 'returning')
            return 'returning';
        if (resolved === 'docked')
            return 'docked';
        return '';
    }
    _getDisplayStatus(state, charging) {
        const isCharging = charging === undefined ? this.chargingStatus : charging;
        if (isCharging) {
            return 'charging';
        }
        return state;
    }
    _getTranslatedStatus(state) {
        const stateLower = state.toLowerCase();
        if (CARD_TRANSLATED_STATES.has(stateLower)) {
            const translated = localize(`status.${stateLower}`, { hass: this.hass });
            if (translated !== `status.${stateLower}`)
                return translated;
        }
        if (this.hass && this.config?.entity) {
            const entityEntry = this.hass.entities?.[this.config.entity];
            if (entityEntry) {
                const platform = entityEntry.platform;
                const translationKey = entityEntry.translation_key ?? 'mower';
                const hassTranslated = this.hass.localize(`component.${platform}.entity.lawn_mower.${translationKey}.state.${stateLower}`);
                if (hassTranslated)
                    return hassTranslated;
            }
        }
        const mappedState = this.config?.state_map?.[stateLower];
        if (mappedState && CARD_TRANSLATED_STATES.has(mappedState)) {
            const translated = localize(`status.${mappedState}`, { hass: this.hass });
            if (translated !== `status.${mappedState}`)
                return translated;
        }
        return state.replace(/_/g, ' ').replace(/^\w/, c => c.toUpperCase());
    }
    _getStatusLabelCandidates(state) {
        const full = this._getTranslatedStatus(state);
        if (this._resolveStateBehavior(state).toLowerCase() !== 'returning')
            return [full];
        const short = localize('status.returning_short', { hass: this.hass });
        return short === 'status.returning_short' || short === full ? [full] : [full, short];
    }
    _jobSensor(key) {
        if (!this.hass)
            return undefined;
        const configured = {
            progress: this.config.progress_entity,
            area: this.config.task_area_entity,
            left_time: this.config.remaining_time_entity,
        }[key];
        const entityId = configured ||
            (isMammotionEntity(this.hass, this.config.entity)
                ? findSiblingSensor(this.hass, this.config.entity, key)
                : undefined);
        const entity = entityId ? this.hass.states[entityId] : undefined;
        return entity && entity.state !== 'unknown' && entity.state !== 'unavailable' ? entity : undefined;
    }
    get _isJobRunning() {
        return !this.chargingStatus && JOB_STATES.has(this._resolveStateBehavior(this.mowerState));
    }
    // Mammotion reports the total area of the job, the mown part follows from the progress.
    // TerraMow reports the mown area and keeps the total in a total_area attribute.
    _jobArea() {
        const sensor = this._jobSensor('area');
        const totalAttribute = Number(sensor?.attributes.total_area);
        const total = totalAttribute > 0 ? totalAttribute : Number(sensor?.state);
        if (!(total > 0))
            return '';
        const mown = totalAttribute > 0 ? Number(sensor?.state) : (total * Number(this.progressLevel)) / 100;
        return Number.isFinite(mown) ? `${Math.round(mown)} / ${Math.round(total)} m²` : `${Math.round(total)} m²`;
    }
    _jobTimeLeft() {
        const sensor = this._jobSensor('left_time');
        const factor = { d: 1440, h: 60, s: 1 / 60 }[String(sensor?.attributes.unit_of_measurement)] ?? 1;
        const left = Math.round(Number(sensor?.state) * factor);
        if (!(left > 0))
            return '';
        return left >= 60 ? `${Math.floor(left / 60)} h ${left % 60} min` : `${left} min`;
    }
    // The remaining time is the more useful estimate, so it stays longer than the area
    _progressDetailCandidates() {
        if (this.progressLevel === '-' || !this._isJobRunning)
            return [''];
        const area = this._jobArea();
        const time = this._jobTimeLeft();
        return [...new Set([[area, time].filter(Boolean).join(' · '), time, ''])];
    }
    // The progress details give way before the status label gets shorter
    _badgeSteps() {
        const labels = this._getStatusLabelCandidates(this._getDisplayStatus(this.mowerState));
        const details = this._progressDetailCandidates();
        return [
            ...details.slice(0, -1).map(detail => ({ detail, label: labels[0] })),
            ...labels.map(label => ({ detail: '', label })),
            { detail: '', label: '' },
        ];
    }
    _badgeStep() {
        const steps = this._badgeSteps();
        return steps[Math.max(0, steps.length - 1 - this._badgeRoom)];
    }
    _measureBadgeStep() {
        const row = this._badgeRow;
        const ring = this._statusRing;
        if (!row || !ring)
            return;
        const rowStyle = getComputedStyle(row);
        const available = row.clientWidth - parseFloat(rowStyle.paddingLeft) - parseFloat(rowStyle.paddingRight);
        if (available <= 0)
            return;
        const iconOnlyWidth = this._statusRingChromeWidth(ring);
        if (iconOnlyWidth <= 0)
            return;
        const progressWidth = this._progressBadgeWidth(row, rowStyle);
        const steps = this._badgeSteps();
        const current = Math.min(this._badgeRoom, steps.length - 1);
        let room = 0;
        for (let i = 0; i < steps.length - 1; i++) {
            const stepRoom = steps.length - 1 - i;
            const needed = progressWidth(steps[i].detail) + iconOnlyWidth + this._measureStatusTextWidth(steps[i].label, ring);
            const budget = stepRoom > current ? available - STATUS_LABEL_HYSTERESIS : available;
            if (needed <= budget) {
                room = stepRoom;
                break;
            }
        }
        if (room !== this._badgeRoom)
            this._badgeRoom = room;
    }
    _progressBadgeWidth(row, rowStyle) {
        const badge = row.querySelector('.progress-badge');
        const text = badge?.querySelector('.progress-text');
        if (!badge || !text)
            return () => 0;
        const style = getComputedStyle(text);
        const valueWidth = this._measureTextWidth(`${this.progressLevel}%`, style, style.fontWeight);
        const detailWidth = (detail) => detail ? this._measureTextWidth(` · ${detail}`, style, `${PROGRESS_DETAIL_FONT_WEIGHT}`) : 0;
        const renderedDetail = badge.querySelector('.progress-detail')?.textContent?.replace(/^ · /, '') ?? '';
        const rendered = Math.max(badge.getBoundingClientRect().width, badge.scrollWidth);
        const gap = parseFloat(rowStyle.columnGap || '0');
        const chrome = rendered - valueWidth - detailWidth(renderedDetail) + (Number.isNaN(gap) ? 0 : gap);
        return detail => chrome + valueWidth + detailWidth(detail);
    }
    _renderProgressBadge(progress, detail) {
        const radius = 8;
        const circumference = 2 * Math.PI * radius;
        const mowing = this._resolveStateBehavior(this.mowerState) === 'mowing';
        // Hue runs from amber at the start to lawn green when the job is done
        const hue = Math.round(35 + (progress / 100) * 85);
        const fullDetail = this._progressDetailCandidates()[0];
        return x `
      <div
        class="progress-badge ${mowing ? 'is-mowing' : ''} ${progress >= 100 ? 'is-done' : ''}"
        style="--progress: ${progress}%; --progress-hue: ${hue};"
        title=${fullDetail && fullDetail !== detail ? `${progress}% · ${fullDetail}` : E}
      >
        <div class="progress-fill"></div>
        <svg class="badge-icon progress-ring" viewBox="0 0 22 22" aria-hidden="true">
          <circle class="progress-ring-track" cx="11" cy="11" r=${radius}></circle>
          <circle
            class="progress-ring-value"
            cx="11"
            cy="11"
            r=${radius}
            stroke-dasharray=${circumference}
            stroke-dashoffset=${circumference * (1 - progress / 100)}
          ></circle>
          ${progress >= 100 ? b `<path class="progress-ring-check" d="M7.2 11.3l2.5 2.5 5-5.2"></path>` : E}
        </svg>
        <span class="progress-text"
          >${progress}%${detail ? x `<span class="progress-detail"> · ${detail}</span>` : E}</span
        >
      </div>
    `;
    }
    _statusRingChromeWidth(ring) {
        const style = getComputedStyle(ring);
        const icon = ring.querySelector('.status-icon');
        const iconWidth = icon ? icon.getBoundingClientRect().width : 0;
        const isIconOnly = ring.classList.contains('icon-only');
        const gap = isIconOnly ? STATUS_BADGE_GAP : parseFloat(style.columnGap || '0');
        const labelPaddingX = parseFloat(style.getPropertyValue('--status-ring-padding-x'));
        const sidePadding = isIconOnly && !Number.isNaN(labelPaddingX)
            ? labelPaddingX * 2
            : parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
        return (sidePadding +
            parseFloat(style.borderLeftWidth) +
            parseFloat(style.borderRightWidth) +
            iconWidth +
            (Number.isNaN(gap) ? 0 : gap));
    }
    _measureStatusTextWidth(text, ring) {
        if (!text)
            return 0;
        const probe = ring.querySelector('.status-text');
        const style = getComputedStyle(probe ?? ring);
        const fontSize = probe ? style.fontSize : `${STATUS_TEXT_FONT_SIZE}px`;
        const fontWeight = probe ? style.fontWeight : `${STATUS_TEXT_FONT_WEIGHT}`;
        const spacing = probe ? parseFloat(style.letterSpacing) : STATUS_TEXT_LETTER_SPACING;
        return this._canvasTextWidth(text, `${fontWeight} ${fontSize} ${style.fontFamily}`, fontSize, spacing);
    }
    _measureTextWidth(text, style, fontWeight) {
        const font = `${fontWeight} ${style.fontSize} ${style.fontFamily}`;
        return this._canvasTextWidth(text, font, style.fontSize, parseFloat(style.letterSpacing));
    }
    _canvasTextWidth(text, font, fontSize, spacing) {
        const ctx = CompactLawnMowerCard_1._textMeasureContext();
        if (!ctx)
            return text.length * parseFloat(fontSize) * 0.62;
        ctx.font = font;
        return ctx.measureText(text).width + (Number.isNaN(spacing) ? 0 : spacing * text.length);
    }
    static _textMeasureContext() {
        if (!CompactLawnMowerCard_1._measureCanvas) {
            CompactLawnMowerCard_1._measureCanvas = document.createElement('canvas');
        }
        return CompactLawnMowerCard_1._measureCanvas.getContext('2d');
    }
    _getStatusIcon(state) {
        if (this.chargingStatus)
            return this._chargingIcon();
        const resolved = this._resolveStateBehavior(state);
        if (resolved === 'mowing')
            return 'mdi:robot-mower';
        if (resolved === 'returning')
            return 'mdi:home-import-outline';
        if (resolved === 'error')
            return 'mdi:alert-circle';
        if (resolved === 'paused')
            return 'mdi:pause-circle';
        if (resolved === 'docked')
            return 'mdi:home-circle';
        return 'mdi:robot';
    }
    // MDI has charging batteries in steps of ten, below that only the empty outline
    _chargingIcon() {
        const level = Number(this.batteryLevel);
        if (!Number.isFinite(level) || level < 5)
            return 'mdi:battery-charging-outline';
        return `mdi:battery-charging-${Math.min(100, Math.max(10, Math.round(level / 10) * 10))}`;
    }
    _getLEDColor(state) {
        if (this.chargingStatus)
            return 'rgb(184, 79, 27)';
        const resolved = this._resolveStateBehavior(state);
        if (resolved === 'mowing')
            return '#e8930f';
        if (resolved === 'returning')
            return '#1e88e5';
        if (resolved === 'error')
            return '#d32f2f';
        return 'var(--disabled-text-color, #9e9e9e)';
    }
    _getChargingStationColor(_state) {
        if (this.chargingStatus)
            return 'rgb(184, 79, 27)';
        return 'var(--disabled-text-color)';
    }
    _getBatteryColor(battery) {
        if (battery > 50)
            return 'var(--success-color, #4caf50)';
        if (battery > 20)
            return 'var(--warning-color, #ff9800)';
        return 'var(--error-color, #f44336)';
    }
    _renderSleepAnimation() {
        const state = this.mowerState;
        const resolvedState = this._resolveStateBehavior(state);
        const shouldShowSleep = resolvedState === 'paused' && !this.chargingStatus && this._viewMode === 'mower';
        if (!shouldShowSleep)
            return E;
        return x `
      <div class="sleep-animation">
        <span class="sleep-z">z</span>
        <span class="sleep-z">z</span>
        <span class="sleep-z">Z</span>
      </div>
    `;
    }
    _renderErrorView(containerClass, errorClass, icon, message) {
        return x `
      <div class=${containerClass}>
        <div class=${errorClass}>
          <ha-icon icon=${icon}></ha-icon>
          <span>${message}</span>
        </div>
      </div>
    `;
    }
    _renderMowerDisplay() {
        switch (this._viewMode) {
            case 'camera':
                return this._renderCameraView();
            case 'map':
                return this._renderMapView();
            case 'mower':
            default:
                return this._renderMowerModel();
        }
    }
    _renderCameraView() {
        if (this._isPopupOpen) {
            return x `
        <div class="camera-container camera-in-popup" @click=${this._openCameraPopup}>
          <ha-icon icon="mdi:fullscreen-exit"></ha-icon>
        </div>
      `;
        }
        if (this._forceCameraRefresh) {
            return x `
        <div class="camera-container is-loading">
          <div class="loading-indicator">
            <div class="loader"></div>
          </div>
        </div>
      `;
        }
        if (!this.cameraEntity || this.cameraEntity.state === 'unavailable') {
            return this._renderErrorView('camera-container', 'camera-error', 'mdi:camera-off', localize('camera.not_available', { hass: this.hass }));
        }
        if (!this._isCameraReachable) {
            return this._renderErrorView('camera-container', 'camera-error', 'mdi:lan-disconnect', localize('camera.not_reachable', { hass: this.hass }));
        }
        const fitMode = this.config.camera_fit_mode || 'cover';
        // HA's MJPEG player only sizes its image by width, the tile's ratio lets cover fill the height
        const aspectRatio = this._mapWidth > 0 && this._mapHeight > 0 ? this._mapWidth / this._mapHeight : undefined;
        return x `
      <div
        class="camera-container clickable ${this._isCameraLoading ? 'is-loading' : ''}"
        @click=${this._openCameraPopup}
      >
        ${this._isCameraLoading
            ? x `
                <div class="loading-indicator">
                  <div class="loader"></div>
                </div>
              `
            : ''}
        ${this._isCameraLive
            ? x `
                <ha-camera-stream
                  class="fit-mode-${fitMode}"
                  .hass=${this.hass}
                  .stateObj=${this.cameraEntity}
                  .fitMode=${fitMode}
                  .aspectRatio=${aspectRatio}
                  muted
                  mjpeg-video
                  style="opacity: ${this._isCameraLoading ? 0.3 : 1};"
                ></ha-camera-stream>
              `
            : x `
                <img
                  class="camera-snapshot"
                  src=${this._cameraSnapshotUrl()}
                  alt=""
                  draggable="false"
                  style="object-fit: ${fitMode}; opacity: ${this._isCameraLoading ? 0.3 : 1};"
                  @error=${() => this._updateCameraState(false)}
                />
              `}
        <div class="camera-overlay" style="opacity: ${this._isCameraLoading ? 0 : 1};"></div>
      </div>
    `;
    }
    get _isCameraLive() {
        return this.config.camera_view === 'live';
    }
    _cameraSnapshotUrl() {
        const url = buildImageUrl(this.config.camera_entity, this.cameraEntity?.attributes.entity_picture);
        return `${url}${url.includes('?') ? '&' : '?'}_t=${this._cameraSnapshotTime}`;
    }
    // Only refreshes while someone can see the snapshot, the dialog streams on its own
    _syncCameraSnapshots() {
        const shouldRun = this.isConnected &&
            this._isCardVisible &&
            document.visibilityState === 'visible' &&
            this._viewMode === 'camera' &&
            !this._isCameraLive &&
            !this._isPopupOpen &&
            !!this.cameraEntity &&
            this.cameraEntity.state !== 'unavailable' &&
            this._isCameraReachable;
        if (!shouldRun) {
            this._stopCameraSnapshots();
            return;
        }
        if (this._cameraSnapshotInterval)
            return;
        this._cameraSnapshotTime = Date.now();
        this._cameraSnapshotInterval = window.setInterval(() => {
            this._cameraSnapshotTime = Date.now();
        }, CAMERA_SNAPSHOT_INTERVAL);
    }
    _stopCameraSnapshots() {
        if (this._cameraSnapshotInterval) {
            clearInterval(this._cameraSnapshotInterval);
            this._cameraSnapshotInterval = undefined;
        }
    }
    async _openCameraPopup() {
        if (!this.cameraEntity || !this.config.camera_entity || this._isPopupOpen)
            return;
        this._isPopupOpen = true;
        const shown = await showCameraDialog(this, {
            entityId: this.config.camera_entity,
            isReachable: () => this._isCameraReachable,
            onClose: () => this._closePopup(),
        });
        if (!shown) {
            this._isPopupOpen = false;
        }
    }
    _closePopup() {
        this._isPopupOpen = false;
        // HA also closes dialogs when navigating away, the card may already be gone then
        if (!this.isConnected)
            return;
        this._forceCameraRefresh = true;
        this.updateComplete.then(() => {
            this._forceCameraRefresh = false;
            this._updateCameraState(true);
        });
    }
    _handleMapError() {
        console.error('Compact Lawn Mower Card: Failed to load map image.');
    }
    _getHaMap() {
        return this._mapCardElement?.shadowRoot?.querySelector('ha-map') ?? null;
    }
    _getHaMapShadowRoot() {
        return this._getHaMap()?.shadowRoot ?? null;
    }
    _handleHaMapRecenter(e) {
        e.stopPropagation();
        this._getHaMap()?.fitMap({ unpause_autofit: true });
    }
    // HA 2026.10+ renders with MapLibre and falls back to Leaflet without WebGL2
    _clickHaMapZoom(direction) {
        const selector = `.maplibregl-ctrl-zoom-${direction}, .leaflet-control-zoom-${direction}`;
        this._getHaMapShadowRoot()?.querySelector(selector)?.click();
    }
    _handleHaMapZoomIn(e) {
        e.stopPropagation();
        this._clickHaMapZoom('in');
    }
    _handleHaMapZoomOut(e) {
        e.stopPropagation();
        this._clickHaMapZoom('out');
    }
    _handleZoom(e, direction) {
        e.stopPropagation();
        const delta = direction === 'in' ? 1 : -1;
        this._mapZoom = Math.max(MIN_MAP_ZOOM, Math.min(MAX_MAP_ZOOM, this._mapZoom + delta));
    }
    _handleImgReset(e) {
        e.stopPropagation();
        this._imgPanZoom.reset();
    }
    get _imgTransformKey() {
        return this.config?.map_image_entity ? `clm_img_${this.config.map_image_entity}` : undefined;
    }
    _restoreMapBackground() {
        if (!this.config?.map_image_entity) {
            this._mapImageBgColor = null;
            return;
        }
        this._mapImageBgColor = readCachedMapBackground(this.config.map_image_entity);
    }
    _detectMapBackground(img) {
        const entityId = this.config?.map_image_entity;
        if (!entityId || this.config.map_image_bg_auto === false || this._mapBgDetectedFor === entityId) {
            return;
        }
        this._mapBgDetectedFor = entityId;
        const result = detectEdgeColor(img);
        if (result.type === 'unknown') {
            return;
        }
        if (result.type === 'transparent') {
            this._mapImageBgColor = THEME_BACKGROUND;
            return;
        }
        this._mapImageBgColor = result.value;
        cacheMapBackground(entityId, result.value);
    }
    _resolveMapBackground() {
        if (this.config.map_image_bg_auto === false) {
            return this._toCssColor(this.config.map_image_bg_color);
        }
        return this._mapImageBgColor;
    }
    _renderMowerModel() {
        const state = this.mowerState;
        const battery = Number(this.batteryLevel) || 0;
        const batteryColor = this._getBatteryColor(battery);
        const ringRadius = 10;
        const ringCircumference = 2 * Math.PI * ringRadius;
        const ringStrokeOffset = ringCircumference * (1 - battery / 100);
        const mowerModel = this.config.mower_model || 'default';
        const renderFunction = getGraphics(mowerModel);
        return renderFunction(state, this._getMowerSVGClass(state), this._getLEDColor(state), batteryColor, ringCircumference, ringStrokeOffset, this._getChargingStationColor(state));
    }
    _renderMapImageView() {
        const imageEntity = this.mapImageEntity;
        if (!imageEntity) {
            return this._renderErrorView('map-container', 'map-error', 'mdi:image-off-outline', localize('map.image_not_available', { hass: this.hass }));
        }
        if (imageEntity.state === 'unavailable') {
            return this._renderErrorView('map-container', 'map-error', 'mdi:image-broken-variant', localize('map.image_unavailable', { hass: this.hass }));
        }
        if (this._mapImageError) {
            return this._renderErrorView('map-container', 'map-error', 'mdi:image-broken-variant', localize('map.image_load_error', { hass: this.hass }));
        }
        const imageUrl = buildImageUrl(this.config.map_image_entity, imageEntity.attributes.entity_picture);
        const cacheBustedUrl = imageUrl.includes('?')
            ? `${imageUrl}&_t=${imageEntity.last_updated}`
            : `${imageUrl}?_t=${imageEntity.last_updated}`;
        const backgroundColor = this._resolveMapBackground();
        return x `
      <div
        class="map-container pannable ${this._isMapImageLoading ? 'is-loading' : ''}"
        style="touch-action: none;${backgroundColor ? ` --clm-map-bg: ${backgroundColor};` : ''}"
        @wheel=${this._imgPanZoom.onWheel}
        @pointerdown=${this._imgPanZoom.onPointerDown}
        @pointermove=${this._imgPanZoom.onPointerMove}
        @pointerup=${this._imgPanZoom.onPointerUp}
        @pointercancel=${this._imgPanZoom.onPointerUp}
        @dblclick=${this._handleImgReset}
      >
        ${this._isMapImageLoading ? x `<div class="loading-indicator"><div class="loader"></div></div>` : ''}
        <div class="map-image-transform-layer" style=${this._imgPanZoom.transformStyle}>
          <img
            class="map-image map-image-entity"
            src="${cacheBustedUrl}"
            alt="Mowing Map"
            draggable="false"
            @load=${(e) => {
            this._isMapImageLoading = false;
            this._mapImageError = false;
            this._detectMapBackground(e.target);
        }}
            @error=${() => {
            this._isMapImageLoading = false;
            this._mapImageError = true;
        }}
            style="opacity: ${this._isMapImageLoading ? 0 : 1};"
          />
        </div>
        ${!this._isMapImageLoading ? renderZoomControls(this._imgPanZoom, this._handleImgReset) : E}
      </div>
    `;
    }
    get _isVectorMap() {
        return this.config?.map_source === 'mammotion';
    }
    _renderMapView() {
        if (this._isVectorMap) {
            return x `<clm-vector-map
        .hass=${this.hass}
        .config=${this.config}
        .charging=${this.chargingStatus}
      ></clm-vector-map>`;
        }
        const useImage = this.config.map_source === 'image' ||
            (!this.config.map_source && !this.config.map_entity && !!this.config.map_image_entity) ||
            (this.config.map_source === 'gps' && !this.config.map_entity && !!this.config.map_image_entity);
        if (useImage) {
            return this._renderMapImageView();
        }
        const deviceTracker = this.config.map_entity ? this.hass.states[this.config.map_entity] : null;
        if (!deviceTracker) {
            return this._renderErrorView('map-container', 'map-error', 'mdi:map-marker-off-outline', localize('map.not_available', { hass: this.hass }));
        }
        if (!deviceTracker.attributes.latitude || !deviceTracker.attributes.longitude) {
            return this._renderErrorView('map-container', 'map-error', 'mdi:crosshairs-gps', localize('map.no_gps_coordinates', { hass: this.hass }));
        }
        const lat = deviceTracker.attributes.latitude;
        const lon = deviceTracker.attributes.longitude;
        if (this.config.google_maps_api_key && this.config.use_google_maps) {
            const mapUrl = this._getMapUrl(lat, lon);
            return x `
        <div class="map-container ${this._isMapLoading ? 'is-loading' : ''}">
          ${this._isMapLoading
                ? x `
                  <div class="loading-indicator">
                    <div class="loader"></div>
                  </div>
                `
                : ''}
          <img
            class="map-image"
            src="${mapUrl}"
            alt="Mower Location"
            draggable="false"
            @load=${() => (this._isMapLoading = false)}
            @error=${() => {
                this._isMapLoading = false;
                this._handleMapError();
            }}
            style="opacity: ${this._isMapLoading ? 0 : 1};"
          />
          <div class="mower-marker" style="opacity: ${this._isMapLoading ? 0 : 1};">
            <ha-icon icon="mdi:robot-mower"></ha-icon>
          </div>

          <div
            class="map-controls-wrapper"
            style="opacity: ${this._isMapLoading ? 0 : 1}; pointer-events: ${this._isMapLoading ? 'none' : 'auto'};"
          >
            <div class="map-zoom-control">
              <button
                class="map-zoom-button map-zoom-button--in"
                @click=${(e) => this._handleZoom(e, 'in')}
                .disabled=${this._mapZoom >= MAX_MAP_ZOOM}
              >
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
              <button
                class="map-zoom-button map-zoom-button--out"
                @click=${(e) => this._handleZoom(e, 'out')}
                .disabled=${this._mapZoom <= MIN_MAP_ZOOM}
              >
                <ha-icon icon="mdi:minus"></ha-icon>
              </button>
            </div>
          </div>
        </div>
      `;
        }
        if (!this._mapCardElement) {
            return x `
        <div class="map-container is-loading">
          <div class="loading-indicator"><div class="loader"></div></div>
        </div>
      `;
        }
        return x `
      <div class="map-container">
        ${this._mapCardElement}
        <div class="map-controls-wrapper">
          <div class="map-controls">
            <div class="map-zoom-control">
              <button class="map-zoom-button" @click=${this._handleHaMapRecenter}>
                <ha-icon icon="mdi:image-filter-center-focus"></ha-icon>
              </button>
            </div>
            <div class="map-zoom-control">
              <button class="map-zoom-button map-zoom-button--in" @click=${this._handleHaMapZoomIn}>
                <ha-icon icon="mdi:plus"></ha-icon>
              </button>
              <button class="map-zoom-button map-zoom-button--out" @click=${this._handleHaMapZoomOut}>
                <ha-icon icon="mdi:minus"></ha-icon>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    }
    _getMapUrl(lat, lon) {
        const apiKey = this.config.google_maps_api_key;
        let reqWidth = this._mapWidth;
        let reqHeight = this._mapHeight;
        if (reqWidth <= 0 || reqHeight <= 0) {
            return '';
        }
        if (reqWidth > MAX_STATIC_MAP_SIZE || reqHeight > MAX_STATIC_MAP_SIZE) {
            const ratio = reqWidth > reqHeight ? MAX_STATIC_MAP_SIZE / reqWidth : MAX_STATIC_MAP_SIZE / reqHeight;
            reqWidth = Math.floor(reqWidth * ratio);
            reqHeight = Math.floor(reqHeight * ratio);
        }
        const mapType = this.config.map_type || 'hybrid';
        let styleParams = '';
        if (mapType === 'satellite') {
            styleParams = 'style=feature:all|element:labels|visibility:off&';
        }
        return (`https://maps.googleapis.com/maps/api/staticmap?` +
            `center=${lat},${lon}&` +
            `zoom=${this._mapZoom}&` +
            `size=${reqWidth}x${reqHeight}&` +
            `maptype=${mapType}&` +
            styleParams +
            `key=${apiKey}`);
    }
    _renderViewToggles() {
        const buttons = [];
        buttons.push(x `
      <button
        class="view-toggle-button ${this._viewMode === 'mower' ? 'active' : ''}"
        @click=${() => this._setViewMode('mower')}
        aria-label=${localize('view.mower', { hass: this.hass })}
      >
        <ha-icon icon="mdi:robot-mower"></ha-icon>
      </button>
    `);
        if (this.config.camera_entity && this.cameraEntity) {
            buttons.push(x `
        <button
          class="view-toggle-button ${this._viewMode === 'camera' ? 'active' : ''}"
          @click=${() => this._setViewMode('camera')}
          aria-label=${localize('view.camera', { hass: this.hass })}
        >
          <ha-icon icon="mdi:camera"></ha-icon>
        </button>
      `);
        }
        if ((this.config.map_entity || this.config.map_image_entity || this._isVectorMap) &&
            this.config.enable_map !== false) {
            const useImage = this._isVectorMap ||
                this.config.map_source === 'image' ||
                (!this.config.map_source && !this.config.map_entity && !!this.config.map_image_entity);
            buttons.push(x `
        <button
          class="view-toggle-button ${this._viewMode === 'map' ? 'active' : ''}"
          @click=${() => this._setViewMode('map')}
          aria-label=${localize('view.map', { hass: this.hass })}
        >
          <ha-icon icon="${useImage ? 'mdi:map' : 'mdi:map-marker'}"></ha-icon>
        </button>
      `);
        }
        return x ` <div class="view-toggle">${buttons}</div> `;
    }
    async _setViewMode(mode) {
        if (this._cameraUpdateInterval) {
            clearInterval(this._cameraUpdateInterval);
            this._cameraUpdateInterval = undefined;
        }
        if (this._mapUpdateInterval) {
            clearInterval(this._mapUpdateInterval);
            this._mapUpdateInterval = undefined;
        }
        this._viewMode = mode;
        if (mode === 'camera') {
            this._isPopupOpen = false;
            this._updateCameraState(true);
        }
        else if (mode === 'map' && !this._isVectorMap) {
            const useImage = this.config.map_source === 'image' ||
                (!this.config.map_source && !this.config.map_entity && !!this.config.map_image_entity) ||
                (this.config.map_source === 'gps' && !this.config.map_entity && !!this.config.map_image_entity);
            if (useImage) {
                this._isMapImageLoading = true;
                this._mapImageError = false;
            }
            else {
                const useHaMap = !this.config.google_maps_api_key || this.config.use_google_maps === false;
                if (useHaMap) {
                    this._loadMapElement();
                }
                else {
                    this._isMapLoading = true;
                }
            }
            this._updateMapPosition();
        }
    }
    async _updateCameraState(showLoader = false) {
        if (!this.cameraEntity) {
            this._isCameraReachable = false;
            if (this._cameraUpdateInterval) {
                clearInterval(this._cameraUpdateInterval);
                this._cameraUpdateInterval = undefined;
            }
            return;
        }
        if (showLoader) {
            this._isCameraLoading = true;
            this._isCameraReachable = true;
        }
        await this._checkCameraReachability();
        if (showLoader) {
            setTimeout(() => {
                this._isCameraLoading = false;
            }, CAMERA_LOADING_DELAY);
        }
        if (this._isCameraReachable) {
            if (this._cameraUpdateInterval) {
                clearInterval(this._cameraUpdateInterval);
                this._cameraUpdateInterval = undefined;
            }
        }
        else {
            if (!this._cameraUpdateInterval && this._viewMode === 'camera') {
                this._cameraUpdateInterval = window.setInterval(() => this._updateCameraState(false), CAMERA_RETRY_INTERVAL);
            }
        }
    }
    _updateMapPosition() {
        if (!this.config.map_entity && !this.config.map_image_entity)
            return;
        if (this._viewMode === 'map') {
            this._mapUpdateInterval = window.setInterval(() => {
                if (!this.config.google_maps_api_key || !this.config.use_google_maps || !this.config.map_entity)
                    return;
                const tracker = this.hass?.states[this.config.map_entity];
                const lat = tracker?.attributes?.latitude;
                const lon = tracker?.attributes?.longitude;
                if (lat !== this._lastMapLat || lon !== this._lastMapLon) {
                    this._lastMapLat = lat;
                    this._lastMapLon = lon;
                    this.requestUpdate();
                }
            }, MAP_UPDATE_INTERVAL);
        }
    }
    async _loadMapElement() {
        if (this._mapCardElement) {
            return;
        }
        try {
            const helpers = await window.loadCardHelpers();
            const element = helpers.createCardElement({
                type: 'map',
                entities: [this.config.map_entity],
                default_zoom: this._mapZoom,
                dark_mode: false,
                auto_fit: true,
            });
            element.layout = 'grid';
            if (this.hass) {
                element.hass = this.hass;
            }
            this._mapCardElement = element;
            this.updateComplete.then(() => this._injectHaMapControlStyles());
        }
        catch (e) {
            console.error('Compact Lawn Mower Card: Error loading map card element', e);
        }
    }
    _injectHaMapControlStyles(retries = 20) {
        const el = this._mapCardElement;
        if (!el)
            return;
        if (el.shadowRoot && !el.shadowRoot.querySelector('#clm-card-style')) {
            const cardStyle = document.createElement('style');
            cardStyle.id = 'clm-card-style';
            cardStyle.textContent = `ha-card { height: 100%; } ha-map { flex: 1; min-height: 0; } #buttons { display: none !important; }`;
            el.shadowRoot.appendChild(cardStyle);
        }
        const haMap = el.shadowRoot?.querySelector('ha-map');
        if (!haMap?.shadowRoot) {
            if (retries > 0) {
                setTimeout(() => this._injectHaMapControlStyles(retries - 1), 150);
            }
            return;
        }
        this._applyHaMapStyles(haMap.shadowRoot);
        this._patchHaMapResizeRedraw();
        if (!this._haMapShadowObserver) {
            this._haMapShadowObserver = new MutationObserver(() => {
                this._patchHaMapResizeRedraw();
                const sr = haMap.shadowRoot;
                if (!sr)
                    return;
                if (!sr.querySelector('#clm-leaflet-style')) {
                    this._applyHaMapStyles(sr);
                    return;
                }
                this._hideHaMapZoomControl(sr);
            });
            this._haMapShadowObserver.observe(haMap.shadowRoot, { childList: true, subtree: true });
        }
    }
    _applyHaMapStyles(shadowRoot) {
        shadowRoot.querySelector('#clm-leaflet-style')?.remove();
        const style = document.createElement('style');
        style.id = 'clm-leaflet-style';
        style.textContent =
            `${HA_MAP_ZOOM_CONTROL_SELECTOR} { display: none !important; }` +
                `.maplibregl-ctrl-bottom-right, .leaflet-bottom.leaflet-right { left: var(--clm-attrib-left, 42px) !important; right: auto !important; bottom: var(--clm-attrib-bottom, 8px) !important; max-width: calc(100% - var(--clm-attrib-left, 42px) - 8px); }` +
                `.maplibregl-ctrl-bottom-right .maplibregl-ctrl, .leaflet-bottom.leaflet-right .leaflet-control { margin: 0 !important; }` +
                `.maplibregl-ctrl-bottom-right .maplibregl-ctrl-attrib.maplibregl-compact-show { padding: 2px 8px 2px 28px !important; }` +
                `.maplibregl-ctrl-bottom-right .maplibregl-ctrl-attrib-button { left: 0 !important; right: auto !important; }`;
        shadowRoot.appendChild(style);
        this._hideHaMapZoomControl(shadowRoot);
    }
    // A MapLibre resize leaves the canvas blank until the next frame, so ha-map's white glow flashes through
    _patchHaMapResizeRedraw() {
        const haMap = this._mapCardElement?.shadowRoot?.querySelector('ha-map');
        const map = haMap?._engine?._map;
        if (!map || typeof map.resize !== 'function' || typeof map.redraw !== 'function')
            return;
        if (CompactLawnMowerCard_1._redrawPatchedMaps.has(map))
            return;
        CompactLawnMowerCard_1._redrawPatchedMaps.add(map);
        const resize = map.resize;
        map.resize = function (...args) {
            const result = resize.apply(this, args);
            try {
                this.redraw();
            }
            catch {
                // The style may not be loaded yet; MapLibre then draws on its next frame as before
            }
            return result;
        };
    }
    _positionHaMapAttribution() {
        const container = this._mapCardElement?.parentElement;
        const controls = container?.querySelector(':scope > .map-controls-wrapper');
        if (!container || !controls)
            return;
        const box = container.getBoundingClientRect();
        const ctrl = controls.getBoundingClientRect();
        if (box.width === 0)
            return;
        const gap = 8;
        // Size of MapLibre's collapsed attribution button
        const attribSize = 24;
        const besideLeft = ctrl.right - box.left + gap;
        const firstToggle = this.shadowRoot?.querySelector('.view-toggle-button');
        const fitsBeside = !firstToggle || firstToggle.getBoundingClientRect().left - box.left - (besideLeft + attribSize) >= gap;
        const left = fitsBeside ? besideLeft : ctrl.left - box.left;
        const bottom = fitsBeside ? box.bottom - ctrl.bottom : box.bottom - ctrl.top + 4;
        container.style.setProperty('--clm-attrib-left', `${Math.round(left)}px`);
        container.style.setProperty('--clm-attrib-bottom', `${Math.round(bottom)}px`);
    }
    _hideHaMapZoomControl(shadowRoot) {
        shadowRoot.querySelectorAll(HA_MAP_ZOOM_CONTROL_SELECTOR).forEach(el => {
            if (el.style.display !== 'none') {
                el.style.setProperty('display', 'none', 'important');
            }
        });
    }
    static _getChargingStatus(hass, mowerState, chargingEntityId) {
        if (chargingEntityId) {
            const chargingEntity = hass?.states[chargingEntityId];
            if (chargingEntity?.state) {
                const state = chargingEntity.state.toLowerCase();
                return ['on', 'true', 'charging'].includes(state);
            }
        }
        if (!mowerState) {
            return false;
        }
        const mowerStateLower = mowerState.toLowerCase();
        return ['charging'].includes(mowerStateLower);
    }
    _renderActionButtons() {
        if (!this.config.custom_actions || this.config.custom_actions.length === 0) {
            return E;
        }
        const MAX_VISIBLE_ACTIONS = 3;
        const totalActions = this.config.custom_actions.length;
        const hasMoreActions = totalActions > MAX_VISIBLE_ACTIONS;
        const visibleActions = this._areActionsExpanded
            ? this.config.custom_actions.slice(MAX_VISIBLE_ACTIONS, MAX_VISIBLE_ACTIONS * 2)
            : this.config.custom_actions.slice(0, MAX_VISIBLE_ACTIONS);
        return x `
      ${visibleActions.map(action => {
            const isPending = this._pendingActionName === action.name;
            const feedback = this._actionFeedback?.name === action.name ? this._actionFeedback : null;
            const stateClass = isPending
                ? 'is-pending'
                : feedback?.status === 'success'
                    ? 'is-success'
                    : feedback?.status === 'error'
                        ? 'is-error'
                        : '';
            const icon = isPending
                ? 'mdi:loading'
                : feedback?.status === 'success'
                    ? 'mdi:check'
                    : feedback?.status === 'error'
                        ? 'mdi:close'
                        : action.icon;
            return x `
          <button
            class="action-button ${stateClass}"
            @click=${() => this._executeCustomAction(action)}
            ?disabled=${isPending}
            aria-label=${action.name}
            title=${action.name}
          >
            <ha-icon icon=${icon}></ha-icon>
          </button>
        `;
        })}
      ${hasMoreActions
            ? x `
              <button
                class="action-button more-button ${this._areActionsExpanded ? 'expanded' : ''}"
                @click=${() => this._toggleActionsExpanded()}
                aria-label=${this._areActionsExpanded ? 'Show first actions' : 'Show more actions'}
                title=${this._areActionsExpanded ? 'Show first actions' : 'Show more actions'}
              >
                <ha-icon icon=${this._areActionsExpanded ? 'mdi:chevron-left' : 'mdi:dots-horizontal'}></ha-icon>
              </button>
            `
            : E}
    `;
    }
    _toggleActionsExpanded() {
        this._areActionsExpanded = !this._areActionsExpanded;
    }
    render() {
        const mower = this.mower;
        if (!mower) {
            return x ` <ha-card>
        <div class="card-content">
          <div class="main-display-area error-view">
            <div class="entity-error">
              <ha-icon icon="mdi:robot-mower-outline"></ha-icon>
              <span class="error-title"
                >${this.config.entity
                ? localize('error.entity_not_found', { hass: this.hass })
                : localize('error.missing_entity', { hass: this.hass })}</span
              >
              ${this.config.entity ? x `<span class="error-entity">${this.config.entity}</span>` : E}
            </div>
          </div>
        </div>
      </ha-card>`;
        }
        const isCharging = this.chargingStatus;
        const badgeStep = this._badgeStep();
        return x `
      <ha-card>
        <div class="card-content">
          <div class="main-display-area ${this._viewMode}-view">
            <div class="mower-display">${this._renderMowerDisplay()} ${this._renderSleepAnimation()}</div>

            ${this._renderViewToggles()}

            <div class="badge-row">
              ${this.progressLevel !== '-'
            ? this._renderProgressBadge(Number(this.progressLevel), badgeStep.detail)
            : x `<div class="badge-spacer"></div>`}
              ${(() => {
            const displayStatus = this._getDisplayStatus(this.mowerState);
            const statusClass = this._statusClass(displayStatus);
            const label = badgeStep.label;
            return x `<div
                  class="status-ring ${isCharging ? 'charging' : ''} ${statusClass} ${label ? '' : 'icon-only'}"
                >
                  <div class="badge-icon status-icon ${statusClass}">
                    <ha-icon icon="${this._getStatusIcon(this.mowerState)}"></ha-icon>
                  </div>
                  ${label ? x `<span class="status-text">${label}</span>` : E}
                </div>`;
        })()}
            </div>
          </div>

          ${this.config?.custom_actions && this.config.custom_actions.length > 0
            ? x `
                  <div class="controls-area">
                    <div class="buttons-section ${this._areActionsExpanded ? 'expanded' : ''}">
                      ${this._renderActionButtons()}
                    </div>
                  </div>
                `
            : E}
        </div>
      </ha-card>
    `;
    }
    getCardSize() {
        return 4;
    }
    getGridOptions() {
        return {
            rows: 4,
            columns: 6,
            min_rows: 4,
            max_rows: 6,
            min_columns: 6,
            max_columns: 12,
        };
    }
};
CompactLawnMowerCard._redrawPatchedMaps = new WeakSet();
CompactLawnMowerCard.styles = compactLawnMowerCardStyles;
__decorate([
    n({ attribute: false })
], CompactLawnMowerCard.prototype, "hass", void 0);
__decorate([
    n()
], CompactLawnMowerCard.prototype, "config", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_animationClass", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_forceCameraRefresh", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_isCameraLoading", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_isCameraReachable", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_isPopupOpen", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_isMapLoading", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_isMapImageLoading", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_mapImageError", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_mapImageBgColor", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_areActionsExpanded", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_pendingActionName", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_actionFeedback", void 0);
__decorate([
    e('.main-display-area')
], CompactLawnMowerCard.prototype, "_mainDisplayArea", void 0);
__decorate([
    e('.badge-row')
], CompactLawnMowerCard.prototype, "_badgeRow", void 0);
__decorate([
    e('.status-ring')
], CompactLawnMowerCard.prototype, "_statusRing", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_badgeRoom", void 0);
__decorate([
    n({ attribute: false })
], CompactLawnMowerCard.prototype, "_viewMode", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_mapWidth", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_mapHeight", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_mapZoom", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_cameraSnapshotTime", void 0);
__decorate([
    r()
], CompactLawnMowerCard.prototype, "_mapCardElement", void 0);
CompactLawnMowerCard = CompactLawnMowerCard_1 = __decorate([
    t('compact-lawn-mower-card')
], CompactLawnMowerCard);
if (!window.customCards) {
    window.customCards = [];
}
window.customCards.push({
    type: 'compact-lawn-mower-card',
    name: 'Compact Lawn Mower Card',
    preview: true,
    description: 'A compact, modern and feature-rich custom card for your robotic lawn mower in Home Assistant',
    getEntitySuggestion: (_hass, entityId) => {
        if (entityId.split('.')[0] !== 'lawn_mower') {
            return null;
        }
        return {
            config: {
                type: 'custom:compact-lawn-mower-card',
                entity: entityId,
            },
        };
    },
});

export { CompactLawnMowerCard };
//# sourceMappingURL=compact-lawn-mower-card.js.map
