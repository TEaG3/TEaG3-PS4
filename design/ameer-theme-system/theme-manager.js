/* Dependency-free browser theme manager for TEaG3. */
(function(root){"use strict";
const KEY="teag3-ameer-theme-v1",DEFAULT="ameer";
const THEMES=["ameer","cyberpunk","red-dead","last-of-us","horizon","ghost-of-tsushima","assassin-mirage"];
const CUSTOM=["--theme-accent","--theme-accent-2","--theme-bg","--theme-panel"];
const HEX=/^#[0-9a-f]{6}$/i;
function cleanOverrides(value){const out={};if(!value||typeof value!=="object"||Array.isArray(value))return out;CUSTOM.forEach(k=>{const v=value[k];if(typeof v==="string"&&HEX.test(v))out[k]=v});return out}
function read(){try{const x=JSON.parse(root.localStorage.getItem(KEY)||"{}");return x&&typeof x==="object"&&!Array.isArray(x)?x:{}}catch(_){return{}}}
function save(x){try{root.localStorage.setItem(KEY,JSON.stringify(x));return true}catch(_){return false}}
function apply(theme,overrides){if(!root.document)return DEFAULT;const chosen=THEMES.includes(theme)?theme:DEFAULT,valid=cleanOverrides(overrides),el=root.document.documentElement;el.dataset.theme=chosen;CUSTOM.forEach(k=>{el.style.removeProperty(k);if(valid[k])el.style.setProperty(k,valid[k])});if(typeof root.CustomEvent==="function")root.dispatchEvent(new root.CustomEvent("ameer-theme-change",{detail:{theme:chosen,overrides:valid}}));return chosen}
function get(){const x=read();return{theme:THEMES.includes(x.theme)?x.theme:DEFAULT,overrides:cleanOverrides(x.overrides)}}
function set(theme){const x=get(),chosen=THEMES.includes(theme)?theme:DEFAULT;save({theme:chosen,overrides:x.overrides});apply(chosen,x.overrides);return chosen}
function setColor(key,color){if(!CUSTOM.includes(key)||typeof color!=="string"||!HEX.test(color))return false;const x=get();x.overrides[key]=color;save(x);apply(x.theme,x.overrides);return true}
function reset(){save({theme:DEFAULT,overrides:{}});apply(DEFAULT,{});return DEFAULT}
function init(){const x=get();apply(x.theme,x.overrides);return x}
root.AmeerTheme=Object.freeze({themes:THEMES.slice(),defaultTheme:DEFAULT,get,set,setColor,reset,init});
if(root.document){if(root.document.readyState==="loading")root.document.addEventListener("DOMContentLoaded",init,{once:true});else init()}
})(typeof window!=="undefined"?window:this);
