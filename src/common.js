export const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
export const top=(label,index)=>`<div class="scene-top"><span class="eyebrow">${label}</span><span class="scene-index">${index} / 03</span></div>`;
export const bottom=(hint)=>`<div class="scene-bottom"><p>${hint}</p><button class="enter" type="button">Открыть демо <span aria-hidden="true">↗</span></button></div>`;
export function canvasSize(canvas){const r=canvas.getBoundingClientRect();const d=Math.min(devicePixelRatio||1,2);canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));const ctx=canvas.getContext('2d');ctx?.setTransform(d,0,0,d,0,0);return {ctx,w:r.width,h:r.height}}
