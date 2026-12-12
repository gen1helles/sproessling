'use strict';
// Grundlagen: Hilfsfunktionen, Konstanten, VER, Speicher (localStorage)
const $=id=>document.getElementById(id), VER='v1.14.13';
const cv=$('c'); let cx=cv.getContext('2d');
const T=40, B=16, FACE=10, VW=11*T, VH=17*T; let COLS=11, ROWS=17, RW=COLS*T, RH=ROWS*T;
const OUT='#2b2135', ARROW_SPD=780, TAU=Math.PI*2;
const rand=(a,b)=>a+Math.random()*(b-a), clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const pick=a=>a[(Math.random()*a.length)|0];
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

/* ---------- Speicher ---------- */
let saveLock=false;
const store={get(k,d){try{const v=localStorage.getItem('spr_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){if(saveLock) return; try{localStorage.setItem('spr_'+k,JSON.stringify(v))}catch(e){}}};
var FAIR=false; // true während eines fairen Herausforderungs-Laufs (früher in run/modi.js; muss vor meta/fortschritt.js existieren)
let best=store.get('best',{room:0,wins:0,time:0,gems:0,kills:0,total:0});
let muted=store.get('muted',false), joyMode=store.get('joy2','anchor'), joyX=0, joyY=0;

